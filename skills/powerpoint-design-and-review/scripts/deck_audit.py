"""Inspect native slide objects and report evidence and review candidates."""

from collections import Counter
from dataclasses import dataclass
from functools import lru_cache
from pathlib import Path
import math
import re
import shutil
import subprocess
from render_tools import trusted_tool

from PIL import ImageFont
from pptx.enum.dml import MSO_COLOR_TYPE, MSO_FILL_TYPE
from pptx.enum.shapes import MSO_SHAPE_TYPE, PP_PLACEHOLDER
from pptx.enum.text import MSO_AUTO_SIZE
from pptx.util import Pt


@dataclass(frozen=True)
class Box:
    x: float
    y: float
    w: float
    h: float

    @property
    def right(self):
        return self.x + self.w

    @property
    def bottom(self):
        return self.y + self.h

    @property
    def area(self):
        return max(0, self.w) * max(0, self.h)

    def as_list(self):
        return [round(n, 2) for n in (self.x, self.y, self.w, self.h)]

    def contains(self, other, epsilon=1):
        return (self.x - epsilon <= other.x and self.y - epsilon <= other.y
                and self.right + epsilon >= other.right and self.bottom + epsilon >= other.bottom)

    def intersect(self, other):
        left, top = max(self.x, other.x), max(self.y, other.y)
        return Box(left, top, min(self.right, other.right) - left, min(self.bottom, other.bottom) - top)


@dataclass
class Object:
    shape: object
    position: int
    role: str
    bounds: Box | None
    title_layout: str = ""


TEXT_ROLES = {"title", "takeaway", "text", "step", "example_label", "footer", "ornament"}
PROFILES = ("general", "live-training")
TRAINING_MINIMUMS = {"title": 30, "takeaway": 18, "text": 20, "step": 18, "example_label": 18}


def pt(length):
    return None if length is None else length / 12700


def box_for(shape):
    if any(value is None for value in (shape.left, shape.top, shape.width, shape.height)):
        return None
    angle = float(shape.rotation or 0)
    x, y, w, h = [pt(value) for value in (shape.left, shape.top, shape.width, shape.height)]
    if math.isclose(angle % 360, 0, abs_tol=0.01):
        return Box(x, y, w, h)
    angle = math.radians(angle)
    outer_w = abs(w * math.cos(angle)) + abs(h * math.sin(angle))
    outer_h = abs(w * math.sin(angle)) + abs(h * math.cos(angle))
    return Box(x + (w - outer_w) / 2, y + (h - outer_h) / 2, outer_w, outer_h)


def properties(shape):
    matches = shape._element.xpath(".//p:cNvPr")
    return matches[0] if matches else None


def is_hidden(shape):
    props = properties(shape)
    return props is not None and props.get("hidden") in {"1", "true"}


def is_marked_decorative(shape):
    props = properties(shape)
    if props is None:
        return False
    return any(element.tag.rsplit("}", 1)[-1] == "decorative" and element.get("val") in {"1", "true"}
               for element in props.iter())


def kind_for(shape):
    if shape.shape_type == MSO_SHAPE_TYPE.GROUP:
        return "group"
    if shape.has_chart:
        return "chart"
    if shape.has_table:
        return "table"
    if shape.shape_type in (MSO_SHAPE_TYPE.PICTURE, MSO_SHAPE_TYPE.LINKED_PICTURE):
        return "picture"
    if shape.has_text_frame and shape.text_frame.text.strip():
        if shape.is_placeholder and shape.placeholder_format.type in {
            PP_PLACEHOLDER.TITLE, PP_PLACEHOLDER.CENTER_TITLE, PP_PLACEHOLDER.VERTICAL_TITLE
        }:
            return "title"
        if shape.name == "Source footer" or (shape.is_placeholder and
                shape.placeholder_format.type in {PP_PLACEHOLDER.SLIDE_NUMBER, PP_PLACEHOLDER.FOOTER}):
            return "footer"
        if shape.name in {"Lead", "Subtitle", "Takeaway"}:
            return "takeaway"
        if re.fullmatch(r"Step \d+ (?:heading|description)", shape.name):
            return "step"
        if shape.name.startswith("Example label |"):
            return "example_label"
        if shape.text_frame.text.strip() in {"“", "”", "‘", "’", '"'}:
            return "ornament"
        return "text"
    return "decoration" if shape.shape_type in {
        MSO_SHAPE_TYPE.AUTO_SHAPE, MSO_SHAPE_TYPE.LINE, MSO_SHAPE_TYPE.FREEFORM
    } else "unclassified"


def inventory(slide):
    result = []
    for position, shape in enumerate(slide.shapes):
        if is_hidden(shape):
            continue
        role = kind_for(shape)
        title_layout = shape.name.partition("Title | ")[2] if role == "title" else ""
        if not title_layout and role == "title" and shape.is_placeholder:
            if shape.placeholder_format.type == PP_PLACEHOLDER.CENTER_TITLE:
                title_layout = "cover"
        result.append(Object(shape, position, role, box_for(shape), title_layout))
    return result


def visible_title(objects, page):
    """Find a native title or a conservative geometric title candidate."""
    native = [obj for obj in objects if obj.role == "title"]
    if native:
        return native[0]
    candidates = []
    for obj in objects:
        if obj.role != "text" or not obj.bounds or obj.shape.rotation:
            continue
        box = obj.bounds
        text = obj.shape.text_frame.text
        size = object_size(obj)
        if (box.y < page.h * 0.16 and box.w >= page.w * 0.28 and size >= 22
                and 1 <= len(text.split()) <= 18):
            candidates.append((size, -box.y, -obj.position, obj))
    return max(candidates)[-1] if candidates else None


def object_size(obj):
    return max((size for paragraph in obj.shape.text_frame.paragraphs
                for size, *_ in text_styles(paragraph) if size is not None), default=0)


def reading_role(obj, title, page):
    if obj is title:
        return "title"
    if obj.role != "text" or not obj.bounds:
        return obj.role
    box = obj.bounds
    if (title and title.bounds and title.bounds.y < box.y < page.h * 0.25
            and abs(box.x - title.bounds.x) <= 24 and object_size(obj) < object_size(title)):
        return "takeaway"
    if box.w < page.w * 0.30 and box.y > page.h * 0.64 and re.match(r"^\s*\d+[.)]\s", obj.shape.text_frame.text):
        return "step"
    return "text"


class SlideFindings:
    def __init__(self, index, shared):
        self.index = index
        self.shared = shared

    def add(self, code, severity, confidence, message, objects=(), **measurements):
        self.shared.append({
            "slide": self.index,
            "code": code,
            "severity": severity,
            "evidence": confidence,
            "message": message,
            "objects": [
                {"id": obj.shape.shape_id, "name": obj.shape.name, "role": obj.role,
                 "box_pt": obj.bounds.as_list() if obj.bounds else None}
                for obj in objects
            ],
            "measurements": measurements,
        })


def opaque_color(color):
    if color.type != MSO_COLOR_TYPE.RGB:
        return None
    # Direct RGB with an OOXML transform can change the displayed color.
    element = color._color._xClr
    if len(element):
        return None
    return tuple(color.rgb)


def solid_fill(fill):
    return opaque_color(fill.fore_color) if fill.type == MSO_FILL_TYPE.SOLID else None


def text_background(slide, obj, objects):
    shape = obj.shape
    if shape.fill.type == MSO_FILL_TYPE.SOLID:
        return solid_fill(shape.fill)
    if shape.fill.type not in (None, MSO_FILL_TYPE.BACKGROUND):
        return None
    if obj.bounds is None:
        return None
    for earlier in reversed(objects[:objects.index(obj)]):
        if earlier.bounds and earlier.bounds.intersect(obj.bounds).area:
            if earlier.role == "decoration" and earlier.bounds.contains(obj.bounds, epsilon=0):
                return solid_fill(earlier.shape.fill) if hasattr(earlier.shape, "fill") else None
            return None
    return solid_fill(slide.background.fill)


def luminance(rgb):
    def linear(component):
        level = component / 255
        return level / 12.92 if level <= 0.04045 else ((level + 0.055) / 1.055) ** 2.4

    return sum(w * linear(c) for w, c in zip((0.2126, 0.7152, 0.0722), rgb))


def contrast_ratio(foreground, background):
    brighter, darker = sorted((luminance(foreground), luminance(background)), reverse=True)
    return (brighter + 0.05) / (darker + 0.05)


def text_styles(paragraph):
    styles = []
    for run in paragraph.runs:
        if not run.text.strip():
            continue
        explicit = run.font
        default = paragraph.font
        color = opaque_color(explicit.color)
        if explicit.color.type is None:
            color = opaque_color(default.color)
        size = pt(explicit.size if explicit.size is not None else default.size)
        bold = explicit.bold if explicit.bold is not None else default.bold
        italic = explicit.italic if explicit.italic is not None else default.italic
        styles.append((size, explicit.name or default.name, bool(bold), bool(italic), color))
    return styles


@lru_cache(maxsize=100)
def font_path(family, bold, italic):
    if not family or any(ch in family for ch in "/\\\n\r:"):
        return None
    qualifiers = (" Bold" if bold else "") + (" Italic" if italic else "")
    for root in (Path("/System/Library/Fonts/Supplemental"), Path("/Library/Fonts")):
        for extension in (".ttf", ".otf"):
            candidate = root / (family + qualifiers + extension)
            if candidate.is_file():
                return str(candidate)
    command = trusted_tool("fc-match")
    if command:
        style = ("Bold Italic" if bold and italic else "Bold" if bold else "Italic" if italic else "Regular")
        try:
            outcome = subprocess.run([command, "-f", "%{family}\n%{file}", "--", f"{family}:style={style}"],
                                     shell=False, stdin=subprocess.DEVNULL, capture_output=True, text=True, timeout=3, check=True)
            names, path = outcome.stdout.split("\n", 1)
            if family.casefold() in {n.strip().casefold() for n in names.split(",")} and Path(path).is_file():
                return path
        except (OSError, ValueError, subprocess.SubprocessError):
            pass
    return None


def frame_fit(frame, dimensions, paragraphs, margins=None):
    """Estimate fit only for simple horizontal text with locally resolved fonts."""
    body = frame._txBody.bodyPr
    if body.get("vert") not in (None, "horz") or body.get("numCol") not in (None, "1"):
        return None
    width, height = dimensions
    left, top, right, bottom = margins or [pt(v) for v in (
        frame.margin_left, frame.margin_top, frame.margin_right, frame.margin_bottom
    )]
    width -= left + right
    height -= top + bottom
    if width <= 0 or height <= 0:
        return {"width_pt": round(width, 1), "height_pt": round(height, 1),
                "estimate_width_pt": None, "estimate_height_pt": None, "over_width": False,
                "over_height": True, "line_count": None}

    row_height = 0
    max_width = 0
    total_height = 0
    line_total = 0
    for paragraph, styles in paragraphs:
        if not paragraph.text.strip():
            if paragraph.font.size is None:
                return None
            total_height += pt(paragraph.font.size) * 1.17
            line_total += 1
            continue
        if not styles or any(style[0] is None or style[0] <= 0 for style in styles):
            return None
        fonts = []
        for size, family, bold, italic, _ in set(styles):
            path = font_path(family, bold, italic)
            if not path:
                return None
            try:
                fonts.append(ImageFont.truetype(path, max(1, round(size * 4))))
            except (OSError, ValueError):
                return None
        size = max(style[0] for style in styles)
        row_height = max(size * 1.12, max(sum(font.getmetrics()) / 4 for font in fonts))

        def text_width(value):
            return max(font.getlength(value) / 4 for font in fonts)

        limit = max(0, width - paragraph.level * size)
        count = 0
        for line in paragraph.text.split("\v"):
            if frame.word_wrap is False:
                max_width = max(max_width, text_width(line))
                count += 1
                continue
            current = ""
            for word in line.split():
                candidate = f"{current} {word}" if current else word
                if current and text_width(candidate) > limit:
                    max_width = max(max_width, text_width(current))
                    count += 1
                    current = word
                else:
                    current = candidate
            max_width = max(max_width, text_width(current))
            count += 1
        spacing = paragraph.line_spacing
        if isinstance(spacing, float):
            row_height *= spacing
        elif spacing is not None:
            row_height = pt(spacing)
        total_height += count * row_height + (pt(paragraph.space_before) or 0) + (pt(paragraph.space_after) or 0)
        line_total += count

    return {
        "width_pt": round(width, 1), "height_pt": round(height, 1),
        "estimate_width_pt": round(max_width, 1), "estimate_height_pt": round(total_height, 1),
        "over_width": max_width > width + 2,
        "over_height": total_height > height + 2,
        "line_count": line_total,
    }


def check_frame(frame, obj, findings, coverage, *, background=None, dimensions=None, cell=None,
                margins=None, profile="general", reading=None):
    paragraphs = [(paragraph, text_styles(paragraph)) for paragraph in frame.paragraphs]
    styles = [style for _, styles in paragraphs for style in styles]
    explicit_sizes = [style[0] for style in styles if style[0] is not None]
    min_size = min(explicit_sizes, default=None)
    role = reading or obj.role
    threshold = 10 if role == "footer" else 14
    if profile == "live-training" and not cell:
        threshold = TRAINING_MINIMUMS.get(role, threshold)
    extra = {"reading_role": role}
    if cell:
        extra["cell"] = cell
    if min_size is not None and min_size < threshold and role != "ornament":
        findings.add("SMALL_TEXT", "medium", "direct",
                     "An explicit size is below the review threshold for this placement.", [obj],
                     minimum_pt=round(min_size, 1), threshold_pt=threshold, **extra)
    coverage["text_frames"] += 1
    if background is None:
        coverage["contrast_background_unresolved"] += 1
    elif not styles or not all(style[4] for style in styles):
        coverage["contrast_foreground_partial_or_unresolved"] += 1
    else:
        coverage["frames_with_complete_contrast"] += 1
    if background is not None:
        observed = [(contrast_ratio(style[4], background), style[0], style[2]) for style in styles if style[4]]
        if observed:
            coverage["frames_with_observed_contrast"] += 1
        issues = []
        for ratio, size, bold in observed:
            # Without size proof the run cannot be classified as large text.
            target = 3 if size is not None and (size >= 18 or (bold and size >= 14)) else 4.5
            if ratio < target:
                issues.append((ratio, target))
        if issues:
            ratio, target = min(issues, key=lambda pair: pair[0] / pair[1])
            findings.add("LOW_OBSERVED_CONTRAST", "medium", "direct",
                         "Observable opaque colors fall below the screening ratio for the text size.",
                         [obj], ratio=round(ratio, 2), screening_ratio=target, **extra)
    if dimensions is None or obj.shape.rotation:
        coverage["font_fit_geometry_unavailable"] += 1
        return
    if not styles or any(not style[0] or not style[1] for style in styles):
        coverage["font_fit_font_metadata_unresolved"] += 1
        return
    if any(not font_path(family, bold, italic) for _, family, bold, italic, _ in styles):
        coverage["font_fit_exact_font_unavailable"] += 1
        return
    estimates = frame_fit(frame, dimensions, paragraphs, margins)
    if estimates is None:
        coverage["font_fit_layout_unsupported"] += 1
        return
    coverage["frames_with_font_fit_estimate"] += 1
    automatic_fit = frame.auto_size in (MSO_AUTO_SIZE.TEXT_TO_FIT_SHAPE, MSO_AUTO_SIZE.SHAPE_TO_FIT_TEXT)
    if estimates["over_height"] or estimates["over_width"]:
        findings.add("TEXT_FIT_RISK", "medium" if automatic_fit else "high", "estimate",
                     "Estimated text exceeds its box. Inspect clipping, spill or automatic shrinking in the render.",
                     [obj], auto_fit=automatic_fit, **estimates, **extra)


def check_chart(obj, findings):
    chart = obj.shape.chart
    try:
        axis_formats = [chart.category_axis.tick_labels.font, chart.value_axis.tick_labels.font]
    except (AttributeError, ValueError):
        axis_formats = []
    if chart.has_legend:
        axis_formats.append(chart.legend.font)
    sizes = [pt(font.size) for font in axis_formats if font.size is not None]
    if sizes and min(sizes) < 11:
        findings.add("SMALL_CHART_LABELS", "medium", "direct", "Explicit chart text is below 11 pt.",
                     [obj], minimum_pt=round(min(sizes), 1))
    title = chart.chart_title.text_frame.text.strip() if chart.has_title and chart.chart_title.has_text_frame else ""
    if not title:
        findings.add("CHART_CONTEXT_REVIEW", "medium", "review",
                     "No embedded chart title was observed. Check nearby measure, units and period.", [obj])
    try:
        count = len(chart.plots[0].categories)
    except (AttributeError, IndexError, ValueError):
        return
    if count >= 9 or len(chart.series) >= 5:
        findings.add("CHART_DENSITY_REVIEW", "medium", "review",
                     "Check category labels, series differentiation and readability at presentation size.", [obj],
                     categories=count, series=len(chart.series))


def check_table(obj, findings, coverage):
    table = obj.shape.table
    if not table.first_row or any(not table.cell(0, i).text.strip() for i in range(len(table.columns))):
        findings.add("TABLE_HEADER_REVIEW", "medium", "direct",
                     "The first-row flag is off or a header cell is empty. Verify header semantics in PowerPoint.", [obj])
    if len(table.rows) > 10 or len(table.columns) > 6:
        findings.add("TABLE_DENSITY_REVIEW", "medium", "review",
                     "Verify header-to-cell relationships and scanability at presentation size.", [obj],
                     rows=len(table.rows), columns=len(table.columns))
    for row_index, row in enumerate(table.rows):
        for column_index, cell in enumerate(row.cells):
            if not cell.text.strip() or cell.is_spanned:
                continue
            width = sum(pt(table.columns[i].width) for i in range(column_index, column_index + cell.span_width))
            height = sum(pt(table.rows[i].height) for i in range(row_index, row_index + cell.span_height))
            check_frame(cell.text_frame, obj, findings, coverage, background=solid_fill(cell.fill),
                        dimensions=(width, height), cell=[row_index + 1, column_index + 1],
                        margins=[pt(v) for v in (cell.margin_left, cell.margin_top,
                                                cell.margin_right, cell.margin_bottom)])


def check_pairs(objects, findings, coverage, page):
    content = TEXT_ROLES | {"chart", "table", "picture", "group", "unclassified"}
    close = []
    for index, first in enumerate(objects):
        if not first.bounds:
            continue
        for second in objects[index + 1:]:
            if not second.bounds:
                continue
            outer, inner = first.bounds, second.bounds
            intersection = outer.intersect(inner)
            if first.role not in content and second.role not in content:
                continue
            if first.role == "decoration" and outer.contains(inner) and first.position < second.position:
                coverage["background_containment_pairs"] += 1
                continue
            if (first.role == "picture" and outer.intersect(page).area >= page.area * 0.95
                    and outer.contains(inner) and second.role != "picture"):
                coverage["full_slide_background_pairs"] += 1
                continue
            if intersection.w >= 4 and intersection.h >= 4 and intersection.area > 60:
                fraction = intersection.area / min(outer.area, inner.area)
                if fraction < 0.06:
                    continue
                if "ornament" in {first.role, second.role}:
                    coverage["ornament_overlap_candidates"] += 1
                    continue
                two_text = first.role in TEXT_ROLES and second.role in TEXT_ROLES
                findings.add("OVERLAP_REVIEW", "high" if two_text and fraction >= 0.15 else "medium", "review",
                             "Objects share substantial space. Inspect visible ink, stacking and overlay intent.",
                             [first, second], smaller_box_covered_pct=round(fraction * 100, 1),
                             intersection_pt=intersection.as_list())
            elif first.role in content and second.role in content:
                gap = None
                if intersection.w >= min(outer.w, inner.w) / 2 and -11 <= intersection.h < 0:
                    gap = -intersection.h
                if intersection.h >= min(outer.h, inner.h) / 2 and -11 <= intersection.w < 0:
                    gap = -intersection.w
                if gap is not None:
                    close.append((gap, first, second))
    if len(close) >= 3:
        gap, first, second = min(close, key=lambda row: row[0])
        findings.add("CROWDING_REVIEW", "medium", "review",
                     "Several content boxes have tight gaps. Check how edges and reading order feel in the render.",
                     [first, second], near_pairs=len(close), smallest_gap_pt=round(gap, 1))


def check_a11y(obj, findings):
    shape = obj.shape
    if obj.role not in {"chart", "picture"} or is_marked_decorative(shape):
        return
    props = properties(shape)
    description = props.get("descr", "").strip() if props is not None else ""
    if not description:
        findings.add("ALT_TEXT_REVIEW", "medium", "direct",
                     "No explicit alt description was observed. Verify purpose and provide meaningful alt text if needed.",
                     [obj])


def audit_deck(deck, profile="general"):
    if profile not in PROFILES:
        raise ValueError(f"profile must be one of {', '.join(PROFILES)}")
    page = Box(0, 0, pt(deck.slide_width), pt(deck.slide_height))
    all_findings, slides = [], []
    total_coverage = Counter()
    titles = []
    for index, slide in enumerate(deck.slides, start=1):
        findings = SlideFindings(index, all_findings)
        objects = inventory(slide)
        coverage = Counter()
        total_titles = [obj for obj in objects if obj.role == "title"]
        candidate = visible_title(objects, page)
        if not total_titles:
            findings.add("NATIVE_TITLE_REVIEW", "medium", "review",
                         "No populated native title placeholder was found. Verify visible title and reading order.",
                         [candidate] if candidate else [])
        elif len(total_titles) > 1:
            findings.add("MULTIPLE_TITLE_REVIEW", "medium", "review",
                         "Several native titles were found. Verify the slide's single entry point.", total_titles)
        else:
            title = total_titles[0]
            if any(obj.position < title.position and obj.role not in {"decoration", "unclassified"}
                   for obj in objects):
                findings.add("READING_ORDER_REVIEW", "medium", "review",
                             "Content precedes the title in object order. Verify PowerPoint's Reading Order pane.", [title])
            if title.bounds and title.title_layout not in {"title", "section", "cover"}:
                titles.append((index, slide.slide_layout.name, title, object_size(title) or None))
        is_prompt = candidate and re.search(r"\b(?:prompt|instruction)\b",
                                            candidate.shape.text_frame.text, re.IGNORECASE)
        visible_words = 0
        for obj in objects:
            if obj.bounds and not page.contains(obj.bounds):
                ratio = obj.bounds.intersect(page).area / max(1e-6, obj.bounds.area)
                findings.add("OFF_SLIDE_BOUNDS", "high" if obj.role in TEXT_ROLES else "medium",
                             "direct" if not obj.shape.rotation else "estimate",
                             "The object bounds extend beyond the slide. Check intended bleed or missing content.",
                             [obj], inside_pct=round(ratio * 100, 1))
            if obj.role in TEXT_ROLES:
                frame = obj.shape.text_frame
                words = len(frame.text.split())
                role = reading_role(obj, candidate, page)
                visible_words += words
                check_frame(obj.shape.text_frame, obj, findings, coverage,
                            background=text_background(slide, obj, objects),
                            dimensions=(obj.bounds.w, obj.bounds.h) if obj.bounds else None,
                            profile=profile, reading=role)
                if (profile == "live-training" and is_prompt and role == "text" and words >= 28
                        and len([p for p in frame.paragraphs if p.text.strip()]) == 1
                        and obj.bounds and obj.bounds.w < page.w * 0.48):
                    findings.add("PROMPT_DENSITY_REVIEW", "medium", "review",
                                 "The example is a long paragraph in a narrow column. Check presentation readability and label the instructional parts.",
                                 [obj], words=words, column_width_pt=round(obj.bounds.w, 1))
            if obj.role == "chart":
                check_chart(obj, findings)
            if obj.role == "table":
                check_table(obj, findings, coverage)
            check_a11y(obj, findings)
            coverage[f"objects_{obj.role}"] += 1
        if visible_words >= 85:
            findings.add("SLIDE_DENSITY_REVIEW", "medium", "review",
                         "The slide has substantial prose. Check whether its claim and evidence scan at audience size.",
                         words_in_text_boxes=visible_words)
        check_pairs(objects, findings, coverage, page)
        total_coverage.update(coverage)
        slides.append({
            "slide": index,
            "layout": slide.slide_layout.name,
            "hidden": slide._element.get("show") in {"false", "0"},
            "visible_title_basis": "placeholder" if total_titles else "inferred" if candidate else "unresolved",
            "coverage": dict(sorted(coverage.items())),
        })
    check_title_rhythm(titles, all_findings)
    return {
        "slide_size_pt": page.as_list()[2:],
        "slide_count": len(slides),
        "profile": profile,
        "slides": slides,
        "coverage": dict(sorted(total_coverage.items())),
        "checks": check_coverage(total_coverage),
        "findings": all_findings,
        "limits": [
            "Geometry uses slide-level objects and rotated bounding box estimates. It excludes master or layout art, group children and animation states.",
            "Fit uses resolved local fonts and simple spacing. Inherited fonts, effect transforms, glyph fallback, advanced shaping, indents and renderer autofit may differ.",
            "Contrast samples direct opaque RGB only. Theme colors, effects, other layers, gradients and photographic regions need visual review.",
            "Overlap and crowding identify geometric candidates. Review intended overlays, background plates, edge bleeds and areas of visible ink.",
            "Chart internals, reading order, decorative intent and table accessibility require inspection in PowerPoint. A finding-free audit is not an accessibility conformance result.",
        ],
    }


def check_coverage(counts):
    return {
        "font_fit": {
            "eligible": counts["text_frames"],
            "checked": counts["frames_with_font_fit_estimate"],
            "skipped_by_reason": {key.removeprefix("font_fit_"): value
                                  for key, value in sorted(counts.items()) if key.startswith("font_fit_")},
        },
        "contrast": {
            "eligible": counts["text_frames"],
            "fully_observed": counts["frames_with_complete_contrast"],
            "any_observed": counts["frames_with_observed_contrast"],
            "unresolved_by_reason": {key.removeprefix("contrast_"): value
                                     for key, value in sorted(counts.items()) if key.startswith("contrast_")},
        },
    }


def check_title_rhythm(titles, all_findings):
    # Compare consecutive comparable layouts, using the first pair as the start of a register.
    for previous, current in zip(titles, titles[1:]):
        _, earlier_layout, earlier, earlier_size = previous
        index, layout, title, size = current
        if earlier_layout != layout:
            continue
        x_shift = abs(earlier.bounds.x - title.bounds.x)
        y_shift = abs(earlier.bounds.y - title.bounds.y)
        size_shift = abs(size - earlier_size) if size is not None and earlier_size is not None else None
        if x_shift > 18 or y_shift > 16 or (size_shift is not None and size_shift > 7):
            SlideFindings(index, all_findings).add(
                "TITLE_RHYTHM_REVIEW", "medium", "review",
                "The title register changes between comparable layouts. Check for an intentional change in hierarchy.",
                [title], compared_with_slide=previous[0], x_shift_pt=round(x_shift, 1),
                y_shift_pt=round(y_shift, 1), size_shift_pt=round(size_shift, 1) if size_shift is not None else None,
            )
