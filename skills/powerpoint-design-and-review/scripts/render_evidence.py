"""Match editable slide text to extractable PDF words without claiming visual approval."""

from dataclasses import dataclass
import re
import shutil
import subprocess
from render_tools import trusted_tool
import unicodedata
from xml.etree import ElementTree

from deck_audit import Box, SlideFindings, TEXT_ROLES, inventory, reading_role, visible_title


@dataclass(frozen=True)
class Word:
    tokens: tuple
    line: int
    box: Box


@dataclass(frozen=True)
class Page:
    bounds: Box
    words: tuple


def tokens(text):
    normalized = unicodedata.normalize("NFKC", text).casefold()
    return tuple(re.findall(r"[^\W_]+", normalized))


def read_pdf(pdf):
    program = trusted_tool("pdftotext")
    if not program:
        return None, "pdftotext_unavailable"
    try:
        result = subprocess.run([program, "-bbox-layout", str(pdf.resolve()), "-"], shell=False, stdin=subprocess.DEVNULL, capture_output=True,
                                timeout=60, check=True)
        root = ElementTree.fromstring(result.stdout)
        pages = []
        for node in root.findall(".//{*}page"):
            page = Box(0, 0, float(node.get("width")), float(node.get("height")))
            words = []
            for line, row in enumerate(node.findall(".//{*}line"), 1):
                for word in row.findall("{*}word"):
                    left, top, right, bottom = [float(word.get(name)) for name in ("xMin", "yMin", "xMax", "yMax")]
                    value = tokens("".join(word.itertext()))
                    if value:
                        words.append(Word(value, line, Box(left, top, right - left, bottom - top)))
            pages.append(Page(page, tuple(words)))
        return (pages, None) if pages else (None, "no_pdf_pages")
    except (OSError, subprocess.SubprocessError, ElementTree.ParseError, TypeError, ValueError):
        return None, "pdf_text_extraction_failed"


def near_edge_count(page):
    return sum(min(word.box.x, word.box.y, page.bounds.w - word.box.right,
                   page.bounds.h - word.box.bottom) < 2.5 for word in page.words)


def page_summaries(pages):
    return [{"pdf_page": i, "extractable_word_count": len(page.words),
             "extractable_words_near_page_edge": near_edge_count(page)}
            for i, page in enumerate(pages or (), 1)]


def match_words(text, box, page):
    desired = tokens(text)
    if not desired:
        return "no_match", []
    # Keep visual line order inside the frame neighborhood. Font ascent and overflow
    # can place rendered words slightly outside the authored PowerPoint frame.
    selected = []
    for word in page.words:
        x = word.box.x + word.box.w / 2
        y = word.box.y + word.box.h / 2
        if box.x - 14 <= x <= box.right + 24 and box.y - 20 <= y <= box.bottom + 30:
            selected.extend((token, word) for token in word.tokens)
    observed = tuple(token for token, _ in selected)
    matches = [n for n in range(len(observed) - len(desired) + 1)
               if observed[n:n + len(desired)] == desired]
    if len(matches) == 1:
        start = matches[0]
        return "matched", [word for _, word in selected[start:start + len(desired)]]
    if not matches and len(desired) >= 5:
        prefix = [n for n in range(len(observed) - 2) if observed[n:n + 3] == desired[:3]]
        if len(prefix) == 1:
            start = prefix[0]
            length = 0
            for wanted, actual in zip(desired, observed[start:]):
                if wanted != actual:
                    break
                length += 1
            if length >= 4:
                return "partial", [word for _, word in selected[start:start + length]]
    return "no_match", []


def slide_evidence(slide, index, page, slide_bounds, report):
    objects = inventory(slide)
    title = visible_title(objects, slide_bounds)
    findings = SlideFindings(index, report["findings"])
    counts = {"slide": index, "eligible_frames": 0, "matched_frames": 0,
              "partial_frames": 0, "unmatched_frames": 0, "title_line_count": None}
    horizontal, vertical = page.bounds.w / slide_bounds.w, page.bounds.h / slide_bounds.h
    for obj in objects:
        if obj.role not in TEXT_ROLES - {"ornament", "footer"} or not obj.bounds or obj.shape.rotation:
            continue
        counts["eligible_frames"] += 1
        bounds = obj.bounds
        box = Box(bounds.x * horizontal, bounds.y * vertical, bounds.w * horizontal, bounds.h * vertical)
        status, words = match_words(obj.shape.text_frame.text, box, page)
        role = reading_role(obj, title, slide_bounds)
        if status == "partial":
            counts["partial_frames"] += 1
            findings.add("RENDER_TEXT_INCOMPLETE_REVIEW", "medium", "render",
                         "Only a prefix matched the PDF text. Inspect for clipping or a PDF extraction difference.",
                         [obj], reading_role=role, matched_tokens=len(words))
        elif status == "no_match":
            counts["unmatched_frames"] += 1
        else:
            counts["matched_frames"] += 1
            lines = len({word.line for word in words})
            if role == "title":
                counts["title_line_count"] = lines
                if lines > 1 and obj.title_layout not in {"title", "section", "cover"}:
                    findings.add("RENDER_TITLE_WRAP", "medium", "render",
                                 "The visible body-slide title matched text on multiple rendered lines.",
                                 [obj], rendered_lines=lines,
                                 title_basis="placeholder" if obj.role == "title" else "inferred")
            if (max(word.box.x + word.box.w / 2 for word in words) > box.right + 6
                    or max(word.box.y + word.box.h / 2 for word in words) > box.bottom + 10):
                findings.add("RENDER_TEXT_OUTSIDE_FRAME_REVIEW", "medium", "render",
                             "Matched words extend beyond the authored frame. Confirm the intended placement visually.",
                             [obj], reading_role=role, rendered_lines=lines)
    edge = near_edge_count(page)
    if edge:
        findings.add("RENDER_EDGE_TEXT_REVIEW", "medium", "render",
                     "Extractable text sits near a rendered slide edge. Inspect clipping and placement.",
                     extractable_words=edge, within_pt=2.5)
    return counts


def inspect_rendered_text(report, deck, pdf, source):
    result = {"source": source, "status": "unavailable"}
    pages, reason = read_pdf(pdf)
    if pages is None:
        return result | {"reason": reason}
    result["pdf_text_evidence"] = page_summaries(pages)
    size = report["slide_size_pt"]
    slide_bounds = Box(0, 0, *size)
    if (len(pages) != report["slide_count"] or any(slide["hidden"] for slide in report["slides"])
            or any(not page.bounds.w or not page.bounds.h or
                   abs((page.bounds.w / page.bounds.h) / (size[0] / size[1]) - 1) > 0.02
                   for page in pages)):
        return result | {"reason": "slide_page_mapping_unverified"}
    slides = [slide_evidence(slide, index, page, slide_bounds, report)
              for index, (slide, page) in enumerate(zip(deck.slides, pages), 1)]
    verified_slides = slides
    if source == "supplied_pdf":
        # A same-sized PDF is not sufficient to establish the page mapping.
        # Keep only findings from pages with a matched title and make the gap explicit.
        mapped = {row["slide"] for row in slides if row["title_line_count"] is not None}
        report["findings"][:] = [row for row in report["findings"]
                                 if row["evidence"] != "render" or row["slide"] in mapped]
        for row in slides:
            row["page_match"] = "title_matched" if row["slide"] in mapped else "unverified"
        result["pages_with_matched_titles"] = len(mapped)
        verified_slides = [row for row in slides if row["slide"] in mapped]
        if not mapped:
            return result | {"reason": "no_supplied_pdf_page_titles_matched", "slides": slides}
    totals = {key: sum(row[key] for row in verified_slides) for key in (
        "eligible_frames", "matched_frames", "partial_frames", "unmatched_frames"
    )}
    if totals["matched_frames"]:
        incomplete = (len(verified_slides) != len(slides) or totals["partial_frames"]
                      or totals["unmatched_frames"])
        result["status"] = "partial" if incomplete else "checked"
    else:
        result["reason"] = "no_editable_text_matched"
    return result | {"slides": slides, "coverage": totals}
