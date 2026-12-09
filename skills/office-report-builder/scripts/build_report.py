"""Render a validated report to one editable, offline Office file."""

import argparse
from datetime import date
import json
import os
from pathlib import Path
import re
import sys
from tempfile import TemporaryDirectory
from unicodedata import category, east_asian_width
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

EXTENSION = {"word": ".docx", "excel": ".xlsx", "powerpoint": ".pptx"}
LIBRARY = {"word": "python-docx", "excel": "openpyxl", "powerpoint": "python-pptx"}
MAX_BYTES = 512 * 1024
MAX_SLIDES = 50
ID_PATTERN = re.compile(r"[A-Za-z][A-Za-z0-9_-]{0,15}\Z")
DATE_PATTERN = re.compile(r"\d{4}-\d{2}-\d{2}\Z", re.ASCII)
BAD_XML = re.compile(r"[\x00-\x09\x0b-\x1f\ud800-\udfff\ufffe\uffff]")
EVIDENCE = {"supported": "Supported", "inference": "Inference", "unresolved": "Unresolved"}
NAVY, TEAL, INK, MUTED = "132B46", "116B67", "172F4A", "486078"
BLUE_TINT, WHITE = "EEF5F9", "FFFFFF"


def unique_object(pairs):
    values = {}
    for key, value in pairs:
        if key in values:
            raise ValueError("A JSON object contains a duplicate key.")
        values[key] = value
    return values


def fields(value, path, allowed, required):
    if not isinstance(value, dict):
        raise ValueError(f"{path} must be an object.")
    if value.keys() - allowed:
        raise ValueError(f"{path} contains an unknown field. See the input contract.")
    missing = required - value.keys()
    if missing:
        raise ValueError(f"{path} is missing: {', '.join(sorted(missing))}.")


def plain(value, path, max_chars, max_lines=1):
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"{path} must be nonempty text.")
    if len(value) > max_chars or value.count("\n") + 1 > max_lines:
        raise ValueError(f"{path} exceeds {max_chars} characters or {max_lines} lines.")
    if BAD_XML.search(value):
        raise ValueError(f"{path} contains a control character. Use LF for paragraph breaks.")
    return value


def optional_text(record, key, path, max_chars, max_lines=1):
    if key in record:
        plain(record[key], f"{path}.{key}", max_chars, max_lines)


def record_id(value, path):
    if not isinstance(value, str) or not ID_PATTERN.fullmatch(value):
        raise ValueError(f"{path} must be an ID of 1–16 letters, digits, underscores or hyphens, starting with a letter.")


def references(record, key, path, known):
    values = record.get(key, [])
    if not isinstance(values, list) or len(values) > 8:
        raise ValueError(f"{path}.{key} must be an array of at most eight IDs.")
    seen = set()
    for value in values:
        record_id(value, f"{path}.{key}")
        if value in seen or value not in known:
            raise ValueError(f"{path}.{key} contains a duplicate or unknown ID.")
        seen.add(value)


def records(report, key, maximum, allowed, required):
    values = report.get(key, [])
    if not isinstance(values, list) or len(values) > maximum:
        raise ValueError(f"{key} must be an array of at most {maximum} objects.")
    ids = set()
    for rownum, row in enumerate(values):
        path = f"{key}[{rownum}]"
        fields(row, path, allowed | {"id"}, required | {"id"})
        record_id(row["id"], f"{path}.id")
        if row["id"].casefold() in ids:
            raise ValueError(f"{path}.id is duplicated in {key}.")
        ids.add(row["id"].casefold())
        yield path, row


def iso_date(value, path):
    if not isinstance(value, str) or not DATE_PATTERN.fullmatch(value):
        raise ValueError(f"{path} must be a valid date in YYYY-MM-DD format.")
    try:
        result = date.fromisoformat(value)
    except ValueError:
        raise ValueError(f"{path} must be a valid date in YYYY-MM-DD format.") from None
    if result.year < 1900:
        raise ValueError(f"{path} must be on or after 1900-01-01 for Excel compatibility.")
    return result


def read_report(path):
    with path.open("rb") as stream:
        data = stream.read(MAX_BYTES + 1)
    if len(data) > MAX_BYTES:
        raise ValueError("The JSON input exceeds 512 KiB.")
    report = json.loads(data.decode("utf-8"), object_pairs_hook=unique_object)
    fields(report, "report", {"title", "as_of", "summary", "decision", "sources", "findings", "actions"}, {"title"})
    plain(report["title"], "title", 100)
    optional_text(report, "summary", "report", 1200, 12)
    optional_text(report, "decision", "report", 500, 6)
    if "as_of" in report:
        iso_date(report["as_of"], "as_of")

    source_ids = set()
    for item_path, source in records(report, "sources", 80, {"title", "locator"}, {"title"}):
        plain(source["title"], f"{item_path}.title", 150)
        optional_text(source, "locator", item_path, 300, 3)
        source_ids.add(source["id"])

    finding_ids = set()
    for item_path, finding in records(
        report, "findings", 100, {"title", "detail", "evidence", "source_ids", "qualification"},
        {"title", "detail", "evidence"},
    ):
        plain(finding["title"], f"{item_path}.title", 100)
        plain(finding["detail"], f"{item_path}.detail", 900, 10)
        optional_text(finding, "qualification", item_path, 350, 5)
        evidence = finding["evidence"]
        if not isinstance(evidence, str) or evidence not in EVIDENCE:
            raise ValueError(f"{item_path}.evidence must be supported, inference or unresolved.")
        references(finding, "source_ids", item_path, source_ids)
        if evidence == "supported" and not finding.get("source_ids"):
            raise ValueError(f"{item_path} is supported and requires at least one source ID.")
        finding_ids.add(finding["id"])

    for item_path, action in records(
        report, "actions", 200, {"task", "owner", "due", "status", "finding_ids", "notes"}, {"task"},
    ):
        plain(action["task"], f"{item_path}.task", 400, 5)
        optional_text(action, "owner", item_path, 70)
        optional_text(action, "status", item_path, 40)
        optional_text(action, "notes", item_path, 400, 5)
        if "due" in action:
            iso_date(action["due"], f"{item_path}.due")
        references(action, "finding_ids", item_path, finding_ids)

    if not any(report.get(key) for key in ("summary", "decision", "findings", "actions")):
        raise ValueError("Add a summary, decision, finding or action.")
    return report


def id_list(record, key):
    return ", ".join(record.get(key, []))


def finding_context(finding):
    context = [("Evidence status", EVIDENCE[finding["evidence"]])]
    if finding.get("source_ids"):
        context.append(("Sources", id_list(finding, "source_ids")))
    if "qualification" in finding:
        context.append(("Qualification", finding["qualification"]))
    return context


def action_context(action):
    context = [
        ("Owner", action.get("owner", "Unassigned")),
        ("Due", action.get("due", "Unscheduled")),
        ("Status", action.get("status", "Unspecified")),
    ]
    if action.get("finding_ids"):
        context.append(("Findings", id_list(action, "finding_ids")))
    if "notes" in action:
        context.append(("Notes", action["notes"]))
    return context


def build_word(report, output):
    from docx import Document
    from docx.oxml.ns import qn
    from docx.shared import Inches, Pt, RGBColor

    doc = Document()
    section = doc.sections[0]
    section.page_width, section.page_height = Inches(8.5), Inches(11)
    section.top_margin = section.bottom_margin = Inches(1)
    section.left_margin = section.right_margin = Inches(1)
    doc.core_properties.title = report["title"]
    doc.core_properties.author = ""
    doc.core_properties.last_modified_by = ""
    doc.core_properties.comments = ""

    for style_name, size, bold in (("Normal", 12, False), ("Title", 19, True),
                                   ("Heading 1", 15, True), ("Heading 2", 12, True)):
        style = doc.styles[style_name]
        style.font.name, style.font.size, style.font.bold = "Times New Roman", Pt(size), bold
        style.font.color.rgb = RGBColor(0, 0, 0)
        fonts = style.element.get_or_add_rPr().rFonts
        for attr in ("asciiTheme", "hAnsiTheme", "eastAsiaTheme", "cstheme", "csTheme"):
            fonts.attrib.pop(qn(f"w:{attr}"), None)
        for attr in ("eastAsia", "cs"):
            fonts.set(qn(f"w:{attr}"), "Times New Roman")
        style.paragraph_format.line_spacing = 1.1
        style.paragraph_format.space_before = Pt(0 if style_name in ("Normal", "Title") else 12)
        style.paragraph_format.space_after = Pt(6)
    for border in doc.styles["Title"].element.xpath("./w:pPr/w:pBdr/w:bottom"):
        border.set(qn("w:val"), "nil")

    def label_values(values):
        paragraph = doc.add_paragraph()
        for index, (label, value) in enumerate(values):
            if index:
                paragraph.add_run().add_break()
            paragraph.add_run(label + " — ").bold = True
            paragraph.add_run(value)
        paragraph.paragraph_format.keep_together = True

    doc.add_heading(report["title"], level=0)
    if "as_of" in report:
        doc.add_paragraph("As of " + report["as_of"])
    for field, label in (("summary", "Summary"), ("decision", "Decision")):
        if field in report:
            doc.add_heading(label, level=1)
            doc.add_paragraph(report[field])
    if report.get("findings"):
        doc.add_heading("Findings", level=1)
        for finding in report["findings"]:
            doc.add_heading(f'{finding["id"]} — {finding["title"]}', level=2)
            detail = doc.add_paragraph(finding["detail"])
            detail.paragraph_format.keep_with_next = True
            label_values(finding_context(finding))
    if report.get("actions"):
        doc.add_heading("Actions", level=1)
        for action in report["actions"]:
            doc.add_heading(f'{action["id"]} — {action["task"]}', level=2)
            label_values(action_context(action))
    if report.get("sources"):
        doc.add_heading("Sources", level=1)
        for source in report["sources"]:
            paragraph = doc.add_paragraph()
            paragraph.paragraph_format.keep_together = True
            paragraph.add_run(f'{source["id"]} — ').bold = True
            paragraph.add_run(source["title"])
            if "locator" in source:
                paragraph.add_run("\n" + source["locator"])
    doc.save(output)


def character_units(character):
    if category(character) in ("Mn", "Me", "Cf"):
        return 0
    if east_asian_width(character) in ("W", "F"):
        return 2
    if character in "MW@%Qwm":
        return 1.55
    if character in ' .,:;il!|\'"`':
        return 0.6
    return 1


def wrapped_lines(text, width):
    """Estimate line breaks, preserving whitespace and all source characters."""
    for paragraph in text.split("\n"):
        start, used, last_space = 0, 0, 0
        for index, character in enumerate(paragraph):
            used += character_units(character)
            if character.isspace():
                last_space = index + 1
            if used > width:
                end = last_space if last_space > start else index
                yield paragraph[start:end]
                start = end
                used = sum(character_units(c) for c in paragraph[start:index + 1])
        yield paragraph[start:]


def build_excel(report, output):
    from openpyxl import Workbook
    from openpyxl.styles import Alignment, Font, PatternFill
    from openpyxl.utils import get_column_letter
    from openpyxl.worksheet.table import Table, TableStyleInfo

    workbook = Workbook()
    workbook.remove(workbook.active)
    workbook.properties.title = report["title"]
    workbook.properties.creator = ""
    workbook.properties.lastModifiedBy = ""
    workbook.iso_dates = True

    def cell(sheet, row, column, value, size=11, bold=False, color=INK):
        result = sheet.cell(row, column, value)
        if isinstance(value, str):
            # Excel's inference treats formula-shaped text and error tokens as active values.
            result.data_type = "s"
        if isinstance(value, date):
            result.number_format = "yyyy-mm-dd"
        result.font = Font(name="Arial", size=size, bold=bold, color=color)
        result.alignment = Alignment(horizontal="left", vertical="top", wrap_text=True)
        return result

    def fit_row(sheet, row, values, widths):
        lines = max(
            (len(list(wrapped_lines(value, max(8, int(width * 0.86)))))
             for value, width in zip(values, widths) if isinstance(value, str)),
            default=1,
        )
        if lines > 25:
            raise ValueError(f"{sheet.title} row {row} exceeds readable Excel row height. Reflow its text into shorter records.")
        sheet.row_dimensions[row].height = max(22, 15 * lines + 7)

    def create_sheet(name, widths, title):
        sheet = workbook.create_sheet(name)
        sheet.sheet_view.showGridLines = False
        sheet.sheet_properties.pageSetUpPr.fitToPage = True
        sheet.page_setup.orientation = "landscape"
        sheet.page_setup.paperSize = sheet.PAPERSIZE_LETTER
        sheet.page_setup.fitToWidth = 1
        sheet.page_setup.fitToHeight = 0
        sheet.page_margins.left = sheet.page_margins.right = 0.3
        for column, width in enumerate(widths, 1):
            sheet.column_dimensions[get_column_letter(column)].width = width
        sheet.merge_cells(start_row=1, start_column=1, end_row=1, end_column=len(widths))
        title_cell = cell(sheet, 1, 1, title, size=17, bold=True, color=WHITE)
        title_cell.fill = PatternFill("solid", fgColor=NAVY)
        title_cell.alignment = Alignment(vertical="center", wrap_text=True, indent=1)
        title_lines = len(list(wrapped_lines(title, int(sum(widths) * 0.5))))
        sheet.row_dimensions[1].height = max(33, title_lines * 24 + 8)
        sheet.row_dimensions[2].height = 9
        return sheet

    def table_sheet(name, columns, rows):
        widths = [width for _, width in columns]
        sheet = create_sheet(name, widths, name)
        sheet.freeze_panes = "C4" if name == "Actions" else "B4"
        for column, (heading, _) in enumerate(columns, 1):
            result = cell(sheet, 3, column, heading, bold=True, color=WHITE)
            result.fill = PatternFill("solid", fgColor=TEAL)
        sheet.row_dimensions[3].height = 24
        sheet.print_title_rows = "1:3"
        for rownum, values in enumerate(rows, 4):
            for column, value in enumerate(values, 1):
                result = cell(sheet, rownum, column, value, bold=column == 1)
                if rownum % 2 == 0:
                    result.fill = PatternFill("solid", fgColor=BLUE_TINT)
            fit_row(sheet, rownum, values, widths)
        last_column = get_column_letter(len(widths))
        table = Table(displayName=f"Report{name}", ref=f"A3:{last_column}{sheet.max_row}")
        table.tableStyleInfo = TableStyleInfo(name="TableStyleMedium2", showRowStripes=True)
        sheet.add_table(table)
        sheet.print_area = f"A1:{last_column}{sheet.max_row}"

    if report.get("actions"):
        table_sheet(
            "Actions",
            [("ID", 20), ("Action", 55), ("Owner", 22), ("Due date", 14), ("Status", 16),
             ("Finding IDs", 20), ("Notes", 37)],
            [
                (item["id"], item["task"], item.get("owner"),
                 iso_date(item["due"], "action due date") if "due" in item else None,
                 item.get("status"), id_list(item, "finding_ids") or None, item.get("notes"))
                for item in report["actions"]
            ],
        )
    if report.get("findings"):
        table_sheet(
            "Findings",
            [("ID", 20), ("Finding", 34), ("Detail", 60), ("Evidence", 16), ("Source IDs", 20), ("Qualification", 39)],
            [
                (item["id"], item["title"], item["detail"], EVIDENCE[item["evidence"]],
                 id_list(item, "source_ids") or None, item.get("qualification"))
                for item in report["findings"]
            ],
        )
    overview_widths = (20, 88)
    overview = create_sheet("Overview", overview_widths, report["title"])
    for rownum, (label, value) in enumerate(
        [(label, report[field]) for field, label in
         (("as_of", "As of"), ("summary", "Summary"), ("decision", "Decision")) if field in report],
        3,
    ):
        label_cell = cell(overview, rownum, 1, label, bold=True)
        label_cell.fill = PatternFill("solid", fgColor=BLUE_TINT)
        cell(overview, rownum, 2, iso_date(value, "as_of") if label == "As of" else value)
        fit_row(overview, rownum, (label, value), overview_widths)
    overview.print_area = f"A1:B{overview.max_row}"
    if report.get("sources"):
        table_sheet(
            "Sources",
            [("ID", 20), ("Source", 44), ("Locator", 68)],
            [(item["id"], item["title"], item.get("locator")) for item in report["sources"]],
        )
    workbook.save(output)


def build_powerpoint(report, output):
    from pptx import Presentation
    from pptx.dml.color import RGBColor
    from pptx.enum.shapes import MSO_SHAPE
    from pptx.enum.text import MSO_ANCHOR, MSO_AUTO_SIZE, PP_ALIGN
    from pptx.util import Inches, Pt

    presentation = Presentation()
    presentation.slide_width = Inches(13 + 1 / 3)
    presentation.slide_height = Inches(7.5)
    presentation.core_properties.title = report["title"]
    presentation.core_properties.author = ""
    presentation.core_properties.last_modified_by = ""
    presentation.core_properties.comments = ""

    def style_text(shape, value, size, color, bold=False, line_height=None):
        frame = shape.text_frame
        frame.clear()
        frame.word_wrap = True
        frame.auto_size = MSO_AUTO_SIZE.NONE
        frame.margin_left = frame.margin_right = frame.margin_top = frame.margin_bottom = 0
        frame.vertical_anchor = MSO_ANCHOR.TOP
        paragraph = frame.paragraphs[0]
        paragraph.alignment = PP_ALIGN.LEFT
        for index, line in enumerate(value.split("\n")):
            if index:
                paragraph.add_line_break()
            paragraph.add_run().text = line
        paragraph.font.name = "Arial"
        paragraph.font.size = Pt(size)
        paragraph.font.color.rgb = RGBColor.from_string(color)
        paragraph.font.bold = bold
        paragraph.space_before = paragraph.space_after = Pt(0)
        paragraph.line_spacing = Pt(line_height or size * 1.2)

    def text_box(slide, role, value, x, y, width, height, size, color=INK, bold=False, line_height=None):
        shape = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(width), Inches(height))
        shape.name = role
        style_text(shape, value, size, color, bold, line_height)

    def add_slide(background):
        if len(presentation.slides) == MAX_SLIDES:
            raise ValueError(f"The deck exceeds {MAX_SLIDES} slides. Use a smaller scope or request a Word brief.")
        slide = presentation.slides.add_slide(presentation.slide_layouts[5])
        slide.background.fill.solid()
        slide.background.fill.fore_color.rgb = RGBColor.from_string(background)
        return slide

    def title_box(slide, title, y, size, color, width, line_height, height):
        shape = slide.shapes.title
        shape.left, shape.top = Inches(0.85), Inches(y)
        shape.width, shape.height = Inches(width), Inches(height)
        style_text(shape, title, size, color, True, line_height)

    def section(slide, label):
        stripe = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, Inches(0.14), presentation.slide_height)
        stripe.fill.solid()
        stripe.fill.fore_color.rgb = RGBColor.from_string(TEAL)
        stripe.line.fill.background()
        text_box(slide, "Section", label, 0.85, 0.44, 11.6, 0.32, 15, TEAL, True)
        text_box(slide, "Slide number", str(len(presentation.slides)), 12.2, 7.02, 0.45, 0.24, 12, MUTED)

    cover = add_slide(NAVY)
    cover_title = "\n".join(wrapped_lines(report["title"], 31))
    title_height = max(2.7, (cover_title.count("\n") + 1) * 52 / 72 + 0.25)
    if title_height > 5:
        raise ValueError("title is too wide for the PowerPoint cover. Shorten the title without losing its subject.")
    accent = cover.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.85), Inches(1.18), Inches(0.9), Inches(0.07))
    accent.fill.solid()
    accent.fill.fore_color.rgb = RGBColor.from_string("59D5C8")
    accent.line.fill.background()
    title_box(cover, cover_title, 1.52, 44, WHITE, 11.6, 52, title_height)
    if "as_of" in report:
        text_box(cover, "Report date", "As of " + report["as_of"], 0.85, 6.75, 11.6, 0.35, 18, WHITE)

    def content_pages(label, title, blocks):
        title_lines = list(wrapped_lines(title, 46))
        if len(title_lines) > 5:
            raise ValueError("A PowerPoint heading is too long. Shorten its title or choose a Word brief.")
        title_display = "\n".join(title_lines)
        body_top = 1.0 + len(title_lines) * 39 / 72 + 0.3
        body_limit = 6.78
        line_height = 25
        slide = None
        y = body_limit
        part = 0
        for field_name, text in blocks:
            lines = list(wrapped_lines(text, 64))
            first = True
            while lines:
                field_height = 0.31 if field_name else 0
                available = int((body_limit - y - field_height - 0.18) * 72 / line_height)
                if available < min(2, len(lines)):
                    part += 1
                    slide = add_slide(WHITE)
                    section(slide, label if part == 1 else label + " continued")
                    title_box(slide, title_display, 0.93, 32, INK, 11.6, 39, body_top - 0.93)
                    y = body_top
                    available = int((body_limit - y - field_height - 0.18) * 72 / line_height)
                if field_name:
                    caption = field_name if first else field_name + " continued"
                    text_box(slide, "Field label", caption, 0.85, y, 11.6, field_height, 15, TEAL, True)
                    y += field_height
                chunk, lines = lines[:available], lines[available:]
                height = len(chunk) * line_height / 72 + 0.13
                text_box(slide, field_name or "Body text", "\n".join(chunk), 0.85, y, 11.6,
                         height, 20, line_height=line_height)
                y += height + 0.16
                first = False

    def context_blocks(items, expanded_label):
        inline = [f"{label} — {value}" for label, value in items if label != expanded_label]
        return [("", "\n".join(inline))] + [item for item in items if item[0] == expanded_label]

    for field, heading in (("summary", "Summary"), ("decision", "Decision")):
        if field in report:
            content_pages("Report overview", heading, [("", report[field])])
    for finding in report.get("findings", []):
        content_pages("Finding " + finding["id"], finding["title"],
                      [("", finding["detail"])] + context_blocks(finding_context(finding), "Qualification"))
    for action in report.get("actions", []):
        task = action["task"]
        if len(task) <= 100 and "\n" not in task:
            title, blocks = task, []
        else:
            title, blocks = "Action details", [("Task", task)]
        content_pages("Action " + action["id"], title, blocks + context_blocks(action_context(action), "Notes"))
    sources = [(source["id"], source["title"] + ("\n" + source["locator"] if "locator" in source else ""))
               for source in report.get("sources", [])]
    if sources:
        content_pages("Evidence references", "Sources", sources)
    presentation.save(output)


def stable_package(raw, result):
    """Fix OOXML and ZIP timestamps so repeat builds in the same runtime match."""
    with ZipFile(raw) as original, ZipFile(result, "w", ZIP_DEFLATED) as output:
        for name in sorted(original.namelist()):
            data = original.read(name)
            if name == "docProps/core.xml":
                # The authoring libraries use these standard prefixes in their generated metadata.
                data = re.sub(
                    rb"(<dcterms:(?:created|modified)\b[^>]*>)[^<]*(</dcterms:(?:created|modified)>)",
                    rb"\g<1>2000-01-01T00:00:00Z\g<2>",
                    data,
                )
            entry = ZipInfo(name, (2000, 1, 1, 0, 0, 0))
            entry.compress_type = ZIP_DEFLATED
            output.writestr(entry, data)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, required=True, help="UTF-8 report JSON")
    parser.add_argument("--format", choices=EXTENSION, required=True)
    outputs = parser.add_mutually_exclusive_group(required=True)
    outputs.add_argument("--output", type=Path, help="New Office filename in an existing directory")
    outputs.add_argument("--check-only", action="store_true", help="Check JSON and selected format without keeping a file")
    args = parser.parse_args()
    expected = EXTENSION[args.format]
    try:
        report = read_report(args.input)
        if args.output:
            if args.output.suffix.lower() != expected:
                raise ValueError(f"Choose an output filename ending in {expected}.")
            if not args.output.parent.is_dir():
                raise ValueError("Choose an existing output directory.")
            if os.path.lexists(args.output):
                raise FileExistsError
        builder = {"word": build_word, "excel": build_excel, "powerpoint": build_powerpoint}[args.format]
        with TemporaryDirectory(prefix="office-report-", dir=args.output.parent if args.output else None) as folder:
            raw = Path(folder) / ("draft" + expected)
            builder(report, raw)
            if args.output:
                result = Path(folder) / ("report" + expected)
                stable_package(raw, result)
                # Publish an already complete file without overwriting a concurrent output.
                os.link(result, args.output)
    except ModuleNotFoundError:
        parser.exit(2, f"Error: the {args.format} exporter requires {LIBRARY[args.format]} in this runtime.\n")
    except FileExistsError:
        parser.exit(2, "Error: the output already exists. Choose a new output filename.\n")
    except (json.JSONDecodeError, UnicodeDecodeError, RecursionError):
        parser.exit(2, "Error: input must be a valid UTF-8 JSON object.\n")
    except ValueError as error:
        parser.exit(2, f"Error: {error}\n")
    except OSError as error:
        parser.exit(2, f"Error: a file operation failed ({error.strerror}). Check the paths and permissions.\n")
    print(f"Created {args.output.name}" if args.output else f"Valid {args.format} report input")


if __name__ == "__main__":
    main()
