"""Build editable Word briefs, reports, and procedures from explicit content."""
from urllib.parse import urlsplit

from docx import Document
from docx.enum.style import WD_STYLE_TYPE
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.opc.constants import RELATIONSHIP_TYPE
from docx.shared import Inches, Pt, RGBColor

PROFILES = {
    "brief": {"accent": "173B50", "title": 22, "heading": 15},
    "report": {"accent": "243B67", "title": 23, "heading": 16},
    "procedure": {"accent": "225044", "title": 21, "heading": 15},
}
PAGE_SIZES = {"letter": (8.5, 11), "a4": (8.27, 11.69)}


def element(tag, **attributes):
    node = OxmlElement(f"w:{tag}")
    for name, value in attributes.items():
        node.set(qn(f"w:{name}"), str(value))
    return node


def add_element(parent, tag, **attributes):
    node = element(tag, **attributes)
    parent.append(node)
    return node


def required_text(value, location):
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"{location} must be nonempty text")
    return value


def add_runs(paragraph, value, location):
    if isinstance(value, str):
        paragraph.add_run(required_text(value, location))
        return
    if not isinstance(value, list) or not value:
        raise ValueError(f"{location} must be text or a nonempty array of runs")
    for index, spec in enumerate(value, 1):
        where = f"{location} run {index}"
        if not isinstance(spec, dict) or set(spec) - {"text", "bold", "italic", "link"}:
            raise ValueError(f"{where} contains unsupported fields")
        content = required_text(spec.get("text"), where)
        link = spec.get("link")
        if link is not None:
            parts = urlsplit(required_text(link, f"{where} link"))
            if parts.scheme not in {"https", "http", "mailto"} or (
                parts.scheme in {"https", "http"} and
                (not parts.hostname or parts.username or parts.password)
            ) or (parts.scheme == "mailto" and not parts.path):
                raise ValueError(f"{where} must use an HTTP, HTTPS, or mailto link")
        run = paragraph.add_run(content)
        for mark in ("bold", "italic"):
            if mark in spec:
                if not isinstance(spec[mark], bool):
                    raise ValueError(f"{where} {mark} must be true or false")
                setattr(run, mark, spec[mark])
        if link is not None:
            run.style = "Hyperlink"
            relationship = paragraph.part.relate_to(
                link, RELATIONSHIP_TYPE.HYPERLINK, is_external=True
            )
            hyperlink = OxmlElement("w:hyperlink")
            hyperlink.set(qn("r:id"), relationship)
            paragraph._p.append(hyperlink)
            hyperlink.append(run._r)


def style_document(document, profile, language):
    styles = document.styles
    normal = styles["Normal"]
    for style in [normal, styles["Title"], styles["Subtitle"], styles["Caption"]] + [
        styles[f"Heading {index}"] for index in range(1, 10)
    ]:
        style.font.name = "Times New Roman"
        rpr = style.element.get_or_add_rPr()
        if rpr.rFonts is not None:
            for name in ("asciiTheme", "hAnsiTheme", "eastAsiaTheme", "cstheme", "csTheme"):
                rpr.rFonts.attrib.pop(qn(f"w:{name}"), None)
        style.font.color.rgb = RGBColor.from_string("202631")
    add_element(normal.element.get_or_add_rPr(), "lang", val=language)
    normal.font.size = Pt(12)
    normal.paragraph_format.space_after = Pt(7)
    normal.paragraph_format.line_spacing = 1.13
    normal.paragraph_format.widow_control = True
    title = styles["Title"]
    title.font.size = Pt(profile["title"])
    title.font.bold = True
    title.font.color.rgb = RGBColor.from_string(profile["accent"])
    title.paragraph_format.space_after = Pt(9)
    title.paragraph_format.keep_with_next = True
    title.paragraph_format.keep_together = True
    for border in title.element.xpath("./w:pPr/w:pBdr"):
        border.getparent().remove(border)
    subtitle = styles["Subtitle"]
    subtitle.font.size = Pt(13)
    subtitle.font.italic = False
    subtitle.paragraph_format.space_after = Pt(12)
    subtitle.paragraph_format.keep_with_next = True
    for level in range(1, 10):
        heading = styles[f"Heading {level}"]
        heading.font.size = Pt(max(12, profile["heading"] - (level - 1) * 2))
        heading.font.bold = True
        heading.font.italic = False
        heading.font.color.rgb = RGBColor.from_string(profile["accent"])
        heading.paragraph_format.space_before = Pt(14 if level == 1 else 10)
        heading.paragraph_format.space_after = Pt(5)
        heading.paragraph_format.keep_with_next = True
        heading.paragraph_format.keep_together = True
    caption = styles["Caption"]
    caption.font.size = Pt(10.5)
    caption.font.italic = False
    caption.paragraph_format.space_before = Pt(8)
    caption.paragraph_format.space_after = Pt(4)
    caption.paragraph_format.keep_with_next = True
    for name, font_size in (("Word Design Table Body", 11), ("Word Design Table Header", 11)):
        style = styles.add_style(name, WD_STYLE_TYPE.PARAGRAPH)
        style.base_style = normal
        style.font.size = Pt(font_size)
        style.paragraph_format.space_after = Pt(0)
        style.paragraph_format.line_spacing = 1.08
    header = styles["Word Design Table Header"]
    header.font.bold = True
    header.font.color.rgb = RGBColor.from_string("FFFFFF")
    header.paragraph_format.keep_with_next = True
    if "Hyperlink" not in styles:
        styles.add_style("Hyperlink", WD_STYLE_TYPE.CHARACTER)
    styles["Hyperlink"].font.color.rgb = RGBColor.from_string("204A83")
    styles["Hyperlink"].font.underline = True


def configure_page(document, page):
    if not isinstance(page, dict) or set(page) - {"size", "orientation", "margin_in", "numbers"}:
        raise ValueError("page supports size, orientation, margin_in, and numbers")
    size = page.get("size", "letter")
    orientation = page.get("orientation", "portrait")
    margin = page.get("margin_in", 1)
    numbers = page.get("numbers", True)
    if not isinstance(size, str) or size not in PAGE_SIZES:
        raise ValueError("page.size must be letter or a4")
    if orientation not in ("portrait", "landscape"):
        raise ValueError("page.orientation must be portrait or landscape")
    if type(margin) not in (int, float) or not 0.55 <= margin <= 1.5:
        raise ValueError("page.margin_in must be a number from 0.55 to 1.5")
    if not isinstance(numbers, bool):
        raise ValueError("page.numbers must be true or false")
    section = document.sections[0]
    width, height = PAGE_SIZES[size]
    if orientation == "landscape":
        from docx.enum.section import WD_ORIENT
        section.orientation = WD_ORIENT.LANDSCAPE
        width, height = height, width
    section.page_width, section.page_height = Inches(width), Inches(height)
    section.left_margin = section.right_margin = Inches(margin)
    section.top_margin = section.bottom_margin = Inches(margin)
    if numbers:
        footer = section.footer.paragraphs[0]
        footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
        footer.paragraph_format.space_after = Pt(0)
        run = footer.add_run()
        run.font.size = Pt(10)
        add_element(run._r, "fldChar", fldCharType="begin")
        instruction = add_element(run._r, "instrText")
        instruction.set("{http://www.w3.org/XML/1998/namespace}space", "preserve")
        instruction.text = " PAGE "
        add_element(run._r, "fldChar", fldCharType="separate")
        add_element(run._r, "t").text = "1"
        add_element(run._r, "fldChar", fldCharType="end")
    return section.page_width - section.left_margin - section.right_margin


def add_list(document, block, location):
    items = block.get("items")
    if not isinstance(items, list) or not items:
        raise ValueError(f"{location}.items must be a nonempty array")
    numbered = block.get("numbered", False)
    if not isinstance(numbered, bool):
        raise ValueError(f"{location}.numbered must be true or false")
    style = document.styles["List Number" if numbered else "List Bullet"]
    numbering = document.part.numbering_part.element
    style_num_id = style.element.pPr.numPr.numId.val
    abstract_id = numbering.num_having_numId(style_num_id).abstractNumId.val
    instance = numbering.add_num(abstract_id)
    if numbered:
        instance.add_lvlOverride(ilvl=0).add_startOverride(1)
    for index, item in enumerate(items, 1):
        paragraph = document.add_paragraph(style=style)
        paragraph_parms = paragraph._p.get_or_add_pPr().get_or_add_numPr()
        paragraph_parms.get_or_add_ilvl().val = 0
        paragraph_parms.get_or_add_numId().val = instance.numId
        paragraph.paragraph_format.space_after = Pt(4)
        add_runs(paragraph, item, f"{location}.items[{index}]")


def table_fractions(block, columns):
    widths = block.get("widths")
    if widths is None:
        return [1 / columns] * columns
    if not isinstance(widths, list) or len(widths) != columns or any(
        type(width) not in (int, float) or not 0 < width <= 1000 for width in widths
    ):
        raise ValueError("table widths must have one positive weight per column")
    return [width / sum(widths) for width in widths]


def cell_text(cell, value, style, location):
    paragraph = cell.paragraphs[0]
    paragraph.style = style
    if value is None or value == "":
        return paragraph
    if type(value) in (int, float):
        value = str(value)
    add_runs(paragraph, value, location)
    return paragraph


def add_table(document, block, width, accent, location):
    headers, rows = block.get("headers"), block.get("rows")
    if not isinstance(headers, list) or not 2 <= len(headers) <= 10:
        raise ValueError(f"{location}.headers must have between 2 and 10 text labels")
    labels = [required_text(value, f"{location} header") for value in headers]
    if len(set(label.strip().casefold() for label in labels)) != len(labels):
        raise ValueError(f"{location} header labels must be distinct")
    if not isinstance(rows, list) or not rows:
        raise ValueError(f"{location}.rows must have at least one data row")
    if any(not isinstance(row, list) or len(row) != len(headers) for row in rows):
        raise ValueError(f"{location} rows must have the same column count as headers")
    numeric = block.get("numeric_columns", [])
    if not isinstance(numeric, list) or any(
        type(column) is not int or not 1 <= column <= len(headers) for column in numeric
    ):
        raise ValueError(f"{location}.numeric_columns must contain 1-based column numbers")
    fractions = table_fractions(block, len(headers))
    if "caption" in block:
        caption = document.add_paragraph(style="Caption")
        add_runs(caption, block["caption"], f"{location}.caption")
    table = document.add_table(rows=1, cols=len(labels))
    table.style = "Table Grid"
    table.autofit = False
    tbl_pr = table._tbl.tblPr
    table_width = tbl_pr.find(qn("w:tblW"))
    table_width.set(qn("w:type"), "dxa")
    table_width.set(qn("w:w"), str(round(width / 635)))
    border = element("tblBorders")
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        add_element(border, edge, val="single", sz="4", color="D8DFE6")
    tbl_pr.insert_element_before(border, "w:tblLayout", "w:tblCellMar")
    margins = element("tblCellMar")
    for edge in ("top", "bottom", "left", "right"):
        add_element(margins, edge, w="90", type="dxa")
    tbl_pr.insert_element_before(margins, "w:tblLook")
    for column, fraction in zip(table.columns, fractions):
        column.width = round(width * fraction)
    header_row = table.rows[0]
    header_row._tr.get_or_add_trPr().append(element("cantSplit"))
    header_row._tr.get_or_add_trPr().append(element("tblHeader"))
    for index, (cell, label) in enumerate(zip(header_row.cells, labels), 1):
        paragraph = cell_text(cell, label, "Word Design Table Header", location)
        cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
        cell._tc.get_or_add_tcPr().insert_element_before(element("shd", fill=accent, val="clear"), "w:vAlign")
        if index in numeric:
            paragraph.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    for row_number, values in enumerate(rows, 1):
        row = table.add_row()
        for index, (cell, value) in enumerate(zip(row.cells, values), 1):
            paragraph = cell_text(cell, value, "Word Design Table Body", f"{location} row {row_number}, column {index}")
            cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.TOP
            if row_number % 2 == 0:
                cell._tc.get_or_add_tcPr().insert_element_before(element("shd", fill="F2F5F8", val="clear"), "w:vAlign")
            if index in numeric:
                paragraph.alignment = WD_ALIGN_PARAGRAPH.RIGHT


BLOCK_FIELDS = {
    "heading": {"level", "text"},
    "paragraph": {"text"},
    "list": {"items", "numbered"},
    "table": {"caption", "headers", "rows", "widths", "numeric_columns"},
    "page_break": set(),
}


def create_document(config):
    if not isinstance(config, dict):
        raise ValueError("input must be an object")
    unknown = set(config) - {"title", "subtitle", "profile", "language", "author", "page", "blocks"}
    if unknown:
        raise ValueError(f"unsupported top-level fields: {', '.join(sorted(unknown))}")
    profile_name = config.get("profile", "report")
    if not isinstance(profile_name, str) or profile_name not in PROFILES:
        raise ValueError("profile must be brief, report, or procedure")
    profile = PROFILES[profile_name]
    title = required_text(config.get("title"), "title")
    language = required_text(config.get("language", "en-US"), "language")
    blocks = config.get("blocks")
    if not isinstance(blocks, list) or not blocks:
        raise ValueError("blocks must be a nonempty array")
    document = Document()
    document.core_properties.title = title
    document.core_properties.language = language
    document.core_properties.author = required_text(config["author"], "author") if "author" in config else ""
    document.core_properties.keywords = ""
    document.core_properties.comments = ""
    document.core_properties.last_modified_by = ""
    style_document(document, profile, language)
    content_width = configure_page(document, config.get("page", {}))
    document.add_paragraph(title, "Title")
    if "subtitle" in config:
        add_runs(document.add_paragraph(style="Subtitle"), config["subtitle"], "subtitle")
    previous_level = 0
    previous_kind = None
    for index, block in enumerate(blocks, 1):
        location = f"block {index}"
        kind = block.get("type") if isinstance(block, dict) else None
        if not isinstance(kind, str) or kind not in BLOCK_FIELDS:
            raise ValueError(f"{location} has an unsupported block type")
        if set(block) - BLOCK_FIELDS[kind] - {"type"}:
            raise ValueError(f"{location} contains unsupported fields for {kind}")
        if kind == "heading":
            level = block.get("level", 1)
            if type(level) is not int or not 1 <= level <= 9 or level > previous_level + 1:
                raise ValueError(f"{location} heading must be in sequence from level 1 through 9")
            add_runs(document.add_paragraph(style=f"Heading {level}"), block.get("text"), f"{location}.text")
            previous_level = level
        elif kind == "paragraph":
            add_runs(document.add_paragraph(), block.get("text"), f"{location}.text")
        elif kind == "list":
            add_list(document, block, location)
        elif kind == "table":
            add_table(document, block, content_width, profile["accent"], location)
        elif kind == "page_break":
            if previous_kind in (None, "heading", "page_break") or index == len(blocks):
                raise ValueError(f"{location} page break needs content before and after it")
            document.add_page_break()
        previous_kind = kind
    if previous_kind == "heading":
        raise ValueError("the final heading needs content beneath it")
    return document
