"""Extract requested PDF fields with physical-page evidence and an Excel review queue."""
from argparse import ArgumentParser
from dataclasses import dataclass
from datetime import date
import json
from collections import defaultdict
from decimal import Decimal, InvalidOperation
from pathlib import Path
import re
import sys
from unicodedata import normalize

import pdfplumber

from intake_workbook import write_workbook
from page_read import read_page

MAX_BYTES = 25_000_000
MAX_PAGES = 60
MAX_CANDIDATES = 100
METADATA_HEADERS = {"document id", "source pdf", "status of intake", "reviewer note"}
FAILURE_ISSUES = {
    "PDF text inspection failed", "Redaction annotation", "OCR unavailable",
    "Page rasterization failed", "OCR failed", "Blank or unreadable page",
    "OCR found no readable text",
}


def norm(text):
    return " ".join(normalize("NFKC", text).split()).casefold()


def read_json(path):
    with path.open("rb") as handle:
        content = handle.read(250_001)
    if len(content) > 250_000:
        raise ValueError("Use a JSON configuration under 250 KB.")
    return json.loads(content)


@dataclass(frozen=True)
class Field:
    name: str
    aliases: tuple[str, ...]
    kind: str
    required: bool


@dataclass(frozen=True)
class Candidate:
    page: int
    method: str
    raw: str
    score: float | None
    text: str


def normalized_label(label):
    return norm(label).rstrip(":").strip()


def load_fields(path):
    data = read_json(path)
    if not isinstance(data, dict) or set(data) != {"fields"}:
        raise ValueError("Use a JSON object with a fields list.")
    fields = data["fields"]
    if not isinstance(fields, list) or not 1 <= len(fields) <= 40:
        raise ValueError("Define 1 to 40 requested fields.")
    names, owners, results = set(METADATA_HEADERS), {}, []
    for item in fields:
        if not isinstance(item, dict) or set(item) - {"name", "aliases", "type", "required"}:
            raise ValueError("Each field accepts name, aliases, type, and required.")
        name, aliases = item.get("name"), item.get("aliases", [])
        kind, required = item.get("type", "text"), item.get("required", True)
        if (not isinstance(name, str) or not 1 <= len(name.strip()) <= 80
                or not isinstance(aliases, list) or len(aliases) > 12
                or kind not in ("text", "integer", "decimal", "iso-date") or type(required) is not bool):
            raise ValueError("Check field names, aliases, types, and Boolean required flags.")
        if norm(name) in names:
            raise ValueError("Use unique field names distinct from the workbook's system columns.")
        names.add(norm(name))
        labels = set()
        for label in [name, *aliases]:
            if not isinstance(label, str) or not 1 <= len(label.strip()) <= 100 or not normalized_label(label):
                raise ValueError("Use nonempty plain-text field labels up to 100 characters.")
            clean = normalized_label(label)
            if ":" in clean or "=" in clean:
                raise ValueError("Keep delimiter characters out of field labels.")
            if clean in owners and owners[clean] != name:
                raise ValueError("A field label cannot be shared by multiple fields.")
            owners[clean] = name
            labels.add(clean)
        results.append(Field(name.strip(), tuple(sorted(labels)), kind, required))
    return results


def cells(line):
    parts = []
    for word in line:
        if not parts or word.x0 - parts[-1][-1].x1 > max(15, (word.bottom - word.top) * 1.55):
            parts.append([])
        parts[-1].append(word)
    return parts


def text(words):
    return " ".join(word.text for word in words)


def match_cell(cell, owners, pattern):
    value = text(cell)
    display = normalize("NFKC", value)
    match = pattern.match(display)
    if match:
        separator = next(i for i, character in enumerate(value) if normalize("NFKC", character) in {":", "="})
        return owners[normalized_label(match["label"])], value[separator + 1:].strip()
    exact = owners.get(normalized_label(display))
    return (exact, "") if exact else (None, "")


def match_fields(lines, page, method, owners, pattern):
    for line in lines:
        spans = cells(line)
        matched = [match_cell(span, owners, pattern) for span in spans]
        for i, (name, raw) in enumerate(matched):
            if name is None:
                continue
            words = spans[i]
            if (not raw and i + 1 < len(spans) and matched[i + 1][0] is None
                    and spans[i + 1][0].x0 - words[-1].x1 <= 180):
                next_text = text(spans[i + 1]).strip()
                if not re.match(r"[^:]{1,45}:\s", next_text) and not next_text.endswith(":"):
                    raw = next_text
                    words = [*words, *spans[i + 1]]
            scores = [word.score for word in words]
            score = min(scores) if method == "OCR" and all(s is not None for s in scores) else None
            yield name, Candidate(page, method, raw, score, text(words)[:500])


def typed_value(raw, kind):
    if len(raw) > 600:
        raise ValueError("Long field requires layout review.")
    if kind == "text":
        return raw
    if kind == "iso-date":
        if not re.fullmatch(r"[0-9]{4}-[0-9]{2}-[0-9]{2}", raw):
            raise ValueError("Expected an ISO date.")
        return date.fromisoformat(raw)
    if not re.fullmatch(r"-?(?:0|[1-9][0-9]*)(?:\.[0-9]+)?", raw):
        raise ValueError("Expected a plain number.")
    if kind == "integer" and "." in raw:
        raise ValueError("Expected an integer.")
    value = Decimal(raw)
    if len(value.as_tuple().digits) > 15:
        raise ValueError("Use text for precision beyond Excel's 15 digits.")
    return int(value) if kind == "integer" else value


def field_result(field, found, threshold):
    if not found:
        items = [(None, "Required field not found", "Check for a different label, unsupported layout, or unreadable source page.")] if field.required else []
        return None, [], items

    usable, marked, issues = [], [], []
    for candidate in found:
        state, detail = "", ""
        if not candidate.raw:
            state, detail = "Blank value", "Inspect the named field on this page. The label was visible but the value was empty."
        elif candidate.method == "Page observation":
            state, detail = "Layout needs confirmation", "Confirm this reading against the source and enter it in Records only after review."
        elif candidate.method == "OCR" and (candidate.score is None or candidate.score < threshold):
            state, detail = "Low OCR score", "Read the source page and confirm the characters. Use the original scan or a clearer copy."
        else:
            try:
                usable.append((candidate, typed_value(candidate.raw, field.kind)))
            except (InvalidOperation, ValueError):
                state, detail = "Invalid value format", f"Confirm this reading using the field's {field.kind} format. Excel numbers are limited to 15 digits."
        if state:
            issues.append((candidate, state, detail))
        marked.append(state)

    values = set()
    for candidate in found:
        if candidate.raw:
            try:
                canonical = typed_value(candidate.raw, field.kind)
            except (InvalidOperation, ValueError):
                canonical = candidate.raw
            values.add(canonical)
    if len(values) > 1:
        for candidate in found:
            if candidate.raw:
                issues.append((candidate, "Conflicting readings", "Compare all cited occurrences. Confirm which value applies; the record was left blank."))
        return None, ["Conflict" if candidate.raw else state for candidate, state in zip(found, marked)], issues
    if not usable:
        return None, marked, issues

    selected, value = min(usable, key=lambda pair: (pair[0].method != "PDF text", pair[0].page))
    outcomes = [state or ("Selected" if candidate is selected else "Corroborated")
                for candidate, state in zip(found, marked)]
    return value, outcomes, issues


def read_document(path, source, scope, threshold, language, force_ocr, remaining):
    indexed, page_rows, issues, consumed = defaultdict(list), [], [], 0
    prefix = (source, path.name)
    examined = {}
    try:
        if not path.is_file() or path.stat().st_size > MAX_BYTES:
            return indexed, page_rows, [(*prefix, None, None, "PDF outside input limit", None, None,
                                       "Choose an available PDF no larger than 25 MB.", None)], consumed, {}
        with pdfplumber.open(path, raise_unicode_errors=False) as pdf:
            count = len(pdf.pages)
            if count > remaining or count == 0:
                return indexed, page_rows, [(*prefix, None, None, "PDF outside page limit", None, None,
                    f"File has {count} pages. This run has {remaining} physical pages remaining. Use bounded batches.",
                    None)], consumed, {}
            if not pdf.doc.is_extractable:
                return indexed, page_rows, [(*prefix, None, None, "Text extraction restricted", None, None,
                                            "Use an authorized extractable copy.", None)], consumed, {}
            for page in pdf.pages:
                consumed += 1
                try:
                    read = read_page(page, language, threshold, force_ocr)
                except Exception as error:
                    read = None
                    issues.append((*prefix, None, page.page_number, "Page could not be inspected",
                                   None, None, type(error).__name__, None))
                    page_rows.append((*prefix, page.page_number, "Unavailable", 0, 0, "Page could not be inspected"))
                finally:
                    page.close()
                if read is None:
                    continue
                methods = {"PDF text": read.text_lines, "OCR": read.ocr_lines}
                examined[page.page_number] = [text(line) for lines in methods.values() for line in lines]
                for method, lines in methods.items():
                    for name, candidate in match_fields(lines, read.page, method, *scope):
                        if len(indexed[name]) <= MAX_CANDIDATES:
                            indexed[name].append(candidate)
                page_rows.append((*prefix, read.page, read.method,
                                  sum(map(len, read.text_lines)), sum(map(len, read.ocr_lines)),
                                  ", ".join(issue for issue, _ in read.issues) or "Read"))
                for issue, detail in read.issues:
                    issues.append((*prefix, None, read.page, issue, None, None, detail, None))
    except Exception as error:
        issues.append((*prefix, None, None, "PDF could not be opened" if not consumed else "PDF inspection ended early",
                       None, None, type(error).__name__, None))
    return indexed, page_rows, issues, consumed, examined


def load_observations(path, names, document_count):
    if path is None:
        return {}
    items = read_json(path)
    if not isinstance(items, list) or len(items) > 200:
        raise ValueError("Provide a JSON observations list of up to 200 readings.")
    observations = defaultdict(list)
    keys = {"document", "field", "page", "quote", "value"}
    for item in items:
        if not isinstance(item, dict) or set(item) != keys:
            raise ValueError("Each observation needs document, field, page, quote and value.")
        document, field, page, quote, value = (item[name] for name in ("document", "field", "page", "quote", "value"))
        if (type(document) is not int or not 1 <= document <= document_count
                or not isinstance(field, str) or field not in names or type(page) is not int or not 1 <= page <= MAX_PAGES
                or not isinstance(quote, str) or not 1 <= len(quote.strip()) <= 500
                or not isinstance(value, str) or not 1 <= len(value.strip()) <= 300):
            raise ValueError("Use a valid document order, exact field name, physical page, and short literal quote and value.")
        observations[document].append((field, page, quote, value))
    return observations


def assemble(args, fields):
    owners = {label: field.name for field in fields for label in field.aliases}
    labels = [re.escape(label).replace(r"\ ", r"\s+") for label in sorted(owners, key=lambda v: (-len(v), v))]
    pattern = re.compile(r"^(?P<label>" + "|".join(labels) + r")\s*[:=]", flags=re.I)
    observations = load_observations(args.observations, {item.name for item in fields}, len(args.pdf))
    records, evidence, review, pages = [], [], [], []
    total_pages = 0
    for index, path in enumerate(args.pdf, 1):
        previous_review_count = len(review)
        source = f"D{index:02d}"
        prefix = (source, path.name)
        matches, page_rows, issues, consumed, examined = read_document(
            path, source, (owners, pattern), args.min_ocr_confidence, args.ocr_language,
            args.ocr_all, MAX_PAGES - total_pages,
        )
        total_pages += consumed
        pages.extend(page_rows)
        review.extend(issues)
        failed = any(issue[3] is None or issue[4] in FAILURE_ISSUES | {"Page could not be inspected"} for issue in issues)
        for name, page, quote, value in observations.get(index, []):
            normalized_quote, normalized_value = norm(quote), norm(value)
            complete_value = re.search(r"(?<!\w)" + re.escape(normalized_value) + r"(?!\w)", normalized_quote)
            quote_pattern = r"(?<!\w)" + re.escape(normalized_quote) + r"(?!\w)"
            if complete_value and any(re.search(quote_pattern, norm(line)) for line in examined.get(page, [])):
                matches[name].append(Candidate(page, "Page observation", value, None, quote))
            else:
                review.append((*prefix, name, None, "Observation could not be anchored", None, None,
                               f"Verify the exact quote and value on proposed PDF page {page}.", None))

        values = []
        for field in fields:
            found = matches[field.name]
            value, outcomes, field_issues = field_result(field, found[:MAX_CANDIDATES], args.min_ocr_confidence)
            if len(found) > MAX_CANDIDATES:
                value = None
                outcomes = ["Too many occurrences"] * MAX_CANDIDATES
                field_issues.append((None, "Too many field occurrences", "Narrow to the applicable record or page range."))
            values.append(value)
            for candidate, state in zip(found, outcomes):
                evidence.append((*prefix, field.name, candidate.page, candidate.method, candidate.raw or None,
                                 candidate.score, state, candidate.text))
            for candidate, issue, detail in field_issues:
                review.append((*prefix, field.name, candidate.page if candidate else None, issue,
                               candidate.raw if candidate else None, candidate.score if candidate else None, detail, None))
        status = "Incomplete PDF review" if failed else ("Review needed" if len(review) > previous_review_count else "Extracted")
        records.append((*prefix, status, None, *values))
    return records, evidence, review, pages


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--pdf", action="append", type=Path, required=True)
    parser.add_argument("--schema", type=Path, required=True)
    parser.add_argument("--observations", type=Path)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--ocr-language", default="eng")
    parser.add_argument("--min-ocr-confidence", type=float, default=85)
    parser.add_argument("--ocr-all", action="store_true")
    args = parser.parse_args()
    try:
        if not 1 <= len(args.pdf) <= 10 or any(pdf.suffix.lower() != ".pdf" for pdf in args.pdf):
            raise ValueError("Choose 1 to 10 PDF files.")
        if len({item.resolve() for item in args.pdf}) != len(args.pdf):
            raise ValueError("Supply each physical PDF only once.")
        if args.output.suffix.lower() != ".xlsx" or args.output.exists() or args.output.is_symlink():
            raise ValueError("Choose a fresh .xlsx output path.")
        if not re.fullmatch(r"[a-z]{3}(?:_[A-Za-z]{2,12})?(?:\+[a-z]{3}(?:_[A-Za-z]{2,12})?){0,2}", args.ocr_language):
            raise ValueError("Choose a valid Tesseract language code such as eng or eng+spa.")
        if not 0 <= args.min_ocr_confidence <= 100:
            raise ValueError("The minimum OCR confidence must be between 0 and 100.")
        fields = load_fields(args.schema)
        records, evidence, review, pages = assemble(args, fields)
        write_workbook(args.output, fields, records, evidence, review, pages,
                       args.min_ocr_confidence, args.ocr_language)
    except (OSError, ValueError) as error:
        parser.exit(2, f"PDF intake could not complete: {error}\n")
    print(json.dumps({"documents": len(records), "pages": len(pages),
                      "evidence_rows": len(evidence), "review_items": len(review)}))


if __name__ == "__main__":
    main()
