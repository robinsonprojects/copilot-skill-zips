"""Inspect Word layout markup and make narrowly scoped document.xml repairs."""
import hashlib
import re
from collections import Counter
from copy import deepcopy
from functools import cached_property
from zipfile import ZipFile

from lxml import etree

W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
WP = "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"
R = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
NS = {"w": W, "wp": WP, "r": R}
DOCUMENT = "word/document.xml"
FALSE = {"false", "0", "off"}
LEVELS = {f"heading{level}": level for level in range(1, 10)}
SEVERITIES = {"high": 0, "medium": 1, "low": 2}
MAX_XML_BYTES = 32 * 1024 * 1024


def wt(tag):
    return f"{{{W}}}{tag}"


def xp(node, path):
    return node.xpath(path, namespaces=NS)


def first(node, path):
    matches = xp(node, path) if node is not None else []
    return matches[0] if matches else None


def attr(node, name, default=None):
    return node.get(wt(name), default) if node is not None else default


def number(node, name, default=None):
    try:
        return int(attr(node, name))
    except (TypeError, ValueError):
        return default


def flag(node):
    return node is not None and attr(node, "val", "true").lower() not in FALSE


def parse_xml(data):
    parser = etree.XMLParser(resolve_entities=False, no_network=True)
    root = etree.fromstring(data, parser=parser)
    if root.getroottree().docinfo.doctype:
        raise ValueError("Document XML contains an unsupported document type declaration")
    return root


def archive_xml(archive, name, required=False):
    if name not in archive.namelist() and not required:
        return None
    info = archive.getinfo(name)
    if info.file_size > MAX_XML_BYTES:
        raise ValueError(f"{name} exceeds the supported XML size")
    return parse_xml(archive.read(info))


HYPERLINK_TYPES = {
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
    "http://purl.oclc.org/ooxml/officeDocument/relationships/hyperlink",
}
EXTERNAL_FIELD = re.compile(
    r"^\s*(?:INCLUDETEXT|INCLUDEPICTURE|DDEAUTO|DDE|LINK|RD|DATABASE|IMPORT)\b", re.IGNORECASE
)


def external_field_present(root):
    if any(EXTERNAL_FIELD.match(attr(field, "instr", "")) for field in xp(root, ".//w:fldSimple")):
        return True
    fields = []
    for node in root.iter(wt("fldChar"), wt("instrText")):
        if node.tag == wt("fldChar"):
            action = attr(node, "fldCharType")
            if action == "begin":
                fields.append([])
            elif action in {"separate", "end"} and fields:
                instruction = fields[-1]
                if instruction is not None and EXTERNAL_FIELD.match("".join(instruction)):
                    return True
                if action == "end":
                    fields.pop()
                else:
                    fields[-1] = None
        elif fields and fields[-1] is not None:
            fields[-1].append(node.text or "")
        elif EXTERNAL_FIELD.match(node.text or ""):
            return True
    return any(field is not None and EXTERNAL_FIELD.match("".join(field)) for field in fields)


def render_restrictions(path):
    reasons = set()
    with ZipFile(path) as archive:
        for name in archive.namelist():
            lower = name.lower()
            if lower.endswith(("vbaproject.bin", "vbadata.xml")) or any(
                marker in f"/{lower}" for marker in ("/activex/", "/embeddings/")
            ):
                reasons.add("active or embedded document objects")
            try:
                if lower.endswith(".rels"):
                    relationships = archive_xml(archive, name)
                    if any(
                        relationship.get("TargetMode", "").lower() == "external"
                        and relationship.get("Type") not in HYPERLINK_TYPES
                        for relationship in relationships
                    ):
                        reasons.add("external relationships other than ordinary hyperlinks")
                if lower.startswith("word/") and lower.endswith(".xml"):
                    part = archive_xml(archive, name)
                    if xp(part, ".//w:altChunk | .//w:object | .//w:control"):
                        reasons.add("active or embedded document objects")
                    if external_field_present(part):
                        reasons.add("document fields that can request external content")
            except (OSError, ValueError, etree.LxmlError):
                reasons.add("a document part could not be screened for offline preview")
    return sorted(reasons)


def xml_text(node):
    return "".join(xp(node, ".//w:t/text()"))


def paragraph_style(node):
    return attr(first(node, "w:pPr/w:pStyle"), "val")


def is_empty_paragraph(node):
    return (
        node.tag == wt("p") and not xml_text(node).strip()
        and not xp(node, ".//w:br | .//w:drawing | .//w:object | .//w:pict | .//w:fldChar | .//w:instrText | w:pPr/w:sectPr | w:pPr/w:pageBreakBefore")
    )


class Styles:
    def __init__(self, root):
        self.root = root
        self.styles = {attr(style, "styleId"): style for style in xp(root, "./w:style")} if root is not None else {}
        self.normal = next((
            key for key, style in self.styles.items()
            if attr(style, "type") == "paragraph" and attr(style, "default") in ("1", "true", "on")
        ), "Normal")

    def lineage(self, paragraph):
        style_id = paragraph_style(paragraph) or self.normal
        seen = set()
        while style_id and style_id not in seen:
            seen.add(style_id)
            if style_id not in self.styles:
                break
            style = self.styles[style_id]
            yield style_id, style
            style_id = attr(first(style, "w:basedOn"), "val")

    def property(self, paragraph, path):
        direct = first(paragraph, f"w:pPr/{path}")
        if direct is not None:
            return direct
        for _, style in self.lineage(paragraph):
            source = first(style, f"w:pPr/{path}")
            if source is not None:
                return source
        return first(self.root, f"w:docDefaults/w:pPrDefault/w:pPr/{path}")

    def heading_level(self, paragraph):
        outline = self.property(paragraph, "w:outlineLvl")
        if outline is not None:
            level = number(outline, "val")
            return level + 1 if level is not None and 0 <= level <= 8 else None
        for style_id, style in self.lineage(paragraph):
            style_name = attr(first(style, "w:name"), "val", "")
            for name in (style_id, style_name):
                key = name.lower().replace(" ", "")
                if key in LEVELS:
                    return LEVELS[key]
        style_id = paragraph_style(paragraph)
        return LEVELS.get(style_id.lower().replace(" ", "")) if style_id else None


class WordSource:
    def __init__(self, path):
        self.path = path
        with ZipFile(path) as archive:
            names = archive.namelist()
            if len(names) != len(set(names)):
                raise ValueError("DOCX contains duplicate package member names")
            self.root = archive_xml(archive, DOCUMENT, required=True)
            self.styles = Styles(archive_xml(archive, "word/styles.xml"))
            self.core = archive_xml(archive, "docProps/core.xml")
            self.settings = archive_xml(archive, "word/settings.xml")
            self.package_members = set(names)
            self.ancillary = [
                (name, archive_xml(archive, name))
                for name in names if re.fullmatch(r"word/(?:header\d+|footer\d+|footnotes|endnotes)\.xml", name)
            ]
            self.signed = any(name.lower().startswith("_xmlsignatures/") for name in names)
        self.body = first(self.root, "w:body")
        if self.body is None:
            raise ValueError("DOCX has no supported Word body")
        self.blocks = [child for child in self.body if child.tag != wt("sectPr")]
        self.tables = [block for block in self.blocks if block.tag == wt("tbl")]
        last_section = first(self.body, "w:sectPr")
        self.section_by_block = {}
        for block in reversed(self.blocks):
            direct_section = first(block, "w:pPr/w:sectPr")
            if direct_section is not None:
                last_section = direct_section
            self.section_by_block[block] = last_section
        self.locations = {}
        counts = Counter()
        for position, block in enumerate(self.blocks, 1):
            kind = {wt("p"): "paragraph", wt("tbl"): "table"}.get(block.tag, "other")
            counts[kind] += 1
            self.locations[block] = {"part": DOCUMENT, "body_block": position, "kind": kind, "index": counts[kind]}

    @cached_property
    def preview_restrictions(self):
        return render_restrictions(self.path)

    @property
    def headings(self):
        return [
            (block, level) for block in self.blocks if block.tag == wt("p")
            and (level := self.styles.heading_level(block)) is not None
        ]


def issue(code, severity, location, message, action, evidence=None):
    record = {
        "code": code, "severity": severity, "location": location, "message": message,
        "action": action, "evidence_kind": "structural",
    }
    if evidence:
        record["evidence"] = evidence
    return record


def flow_audit(source):
    styles = source.styles
    heading_levels = dict(source.headings)
    previous_level = 0
    blanks = []
    findings = []
    for index, block in enumerate(source.blocks):
        where = source.locations[block]
        if is_empty_paragraph(block):
            blanks.append(where)
            continue
        if len(blanks) >= 3:
            findings.append(issue("blank_paragraph_run", "medium", blanks[0],
                "Consecutive blank body paragraphs can create a gap or a blank page.",
                "Check the intended whitespace before replacing blanks with paragraph spacing.",
                {"count": len(blanks)}))
        blanks.clear()
        if block.tag != wt("p"):
            continue
        if block in heading_levels:
            level = heading_levels[block]
            if level > previous_level + 1:
                findings.append(issue("heading_level_skip", "medium", where,
                    "The outline jumps over a level.",
                    "Confirm the intended hierarchy before choosing a different heading style.",
                    {"level": level, "previous_level": previous_level}))
            previous_level = level
            if not flag(styles.property(block, "w:keepNext")):
                findings.append(issue("heading_keep_next_off", "medium", where,
                    "The heading can break away from the following block.",
                    "Enable Keep with next and verify the resulting page layout."))
            if index == len(source.blocks) - 1:
                findings.append(issue("heading_at_document_end", "medium", where,
                    "The last body block is a heading.",
                    "Confirm whether the following content is missing."))
            if index + 1 < len(source.blocks) and has_page_boundary(source.blocks[index + 1], styles):
                findings.append(issue("break_after_heading", "high", where,
                    "The next body block requests a page or section break.",
                    "Check whether the break intentionally separates the heading from its content."))
        if paragraph_style(block) == "Caption" and index + 1 < len(source.blocks):
            following = source.blocks[index + 1]
            has_exhibit = following.tag == wt("tbl") or bool(xp(following, ".//w:drawing | .//w:pict"))
            if has_exhibit and not flag(styles.property(block, "w:keepNext")):
                findings.append(issue("caption_keep_next_off", "medium", where,
                    "A caption preceding an exhibit can be separated from it.",
                    "Keep the caption with the following exhibit and verify placement."))
        widow = styles.property(block, "w:widowControl")
        if widow is not None and not flag(widow) and xml_text(block).strip():
            findings.append(issue("widow_control_off", "low", where,
                "Widow and orphan control is explicitly disabled.",
                "Check whether an isolated line appears at the page boundary."))
        spacing = first(block, "w:pPr/w:spacing")
        spacing_twips = max(number(spacing, "before", 0), number(spacing, "after", 0))
        if spacing_twips >= 720:
            findings.append(issue("large_direct_spacing", "low", where,
                "Direct paragraph spacing is at least 36 points.",
                "Inspect the gap and retain it if it is intentional.",
                {"maximum_points": spacing_twips / 20}))
    if len(blanks) >= 3:
        findings.append(issue("blank_paragraph_run", "medium", blanks[0],
            "Consecutive blank body paragraphs at the end can add a trailing page.",
            "Inspect the last page before removing intentional blanks.", {"count": len(blanks)}))
    if source.blocks and not source.headings and sum(
        bool(xml_text(xp_block).strip()) for xp_block in source.blocks
    ) >= 8:
        findings.append(issue("no_body_outline", "low", {"part": DOCUMENT},
            "The document has no recognized body heading levels.",
            "Use semantic headings for sections that readers need to navigate."))
    return findings


def has_page_boundary(block, styles):
    if block.tag != wt("p"):
        return False
    section_type = first(block, "w:pPr/w:sectPr/w:type")
    section = first(block, "w:pPr/w:sectPr")
    return bool(
        xp(block, ".//w:br[@w:type='page']")
        or flag(styles.property(block, "w:pageBreakBefore"))
        or (section is not None and attr(section_type, "val", "nextPage") != "continuous")
    )


def page_width(section):
    width = number(first(section, "w:pgSz"), "w")
    margins = first(section, "w:pgMar")
    if width is None or margins is None:
        return None
    usable = width - sum(number(margins, edge, 0) for edge in ("left", "right", "gutter"))
    columns = first(section, "w:cols")
    if columns is not None and number(columns, "num", 1) > 1:
        return None
    return usable if usable > 0 else None


def table_dimensions(table):
    grid = xp(table, "w:tblGrid/w:gridCol")
    widths = [number(column, "w", 0) for column in grid]
    props = first(table, "w:tblPr")
    preferred = first(props, "w:tblW")
    indent_node = first(props, "w:tblInd")
    indent = number(indent_node, "w", 0) if attr(indent_node, "type") == "dxa" else 0
    preferred_twips = number(preferred, "w", 0) if attr(preferred, "type") == "dxa" else 0
    row_widths = []
    for row in xp(table, "w:tr"):
        row_widths.append(sum(
            number(cell_width, "w", 0) for cell_width in xp(row, "w:tc/w:tcPr/w:tcW")
            if attr(cell_width, "type") == "dxa"
        ))
    return widths, max(sum(widths), preferred_twips, *row_widths, 0) + max(indent, 0), indent


def table_audit(source):
    findings = []
    for table in source.tables:
        where = source.locations[table]
        section = source.section_by_block[table]
        available = page_width(section)
        _, declared, _ = table_dimensions(table)
        if available is not None and declared > available + 20:
            fixed = attr(first(table, "w:tblPr/w:tblLayout"), "type") == "fixed"
            findings.append(issue("table_width_exceeds_body", "high" if fixed else "medium", where,
                "Declared table widths exceed the inferred single-column body width.",
                "Check right-edge clipping, wrapping, and column priorities in a render.",
                {"declared_twips": declared, "body_twips": available, "fixed_layout": fixed}))
        rows = xp(table, "w:tr")
        if len(rows) > 1 and not flag(first(rows[0], "w:trPr/w:tblHeader")):
            later_headers = sum(flag(first(row, "w:trPr/w:tblHeader")) for row in rows[1:])
            if len(rows) >= 4 or later_headers:
                findings.append(issue("table_repeat_header_missing", "medium", where,
                    "The first row is not configured to repeat on later pages.",
                    "Confirm it contains column headings before marking it as a repeating header.",
                    {"rows": len(rows), "later_header_rows": later_headers}))
        if rows and flag(first(rows[0], "w:trPr/w:tblHeader")):
            blank_cells = sum(
                not xml_text(cell).strip() and not xp(cell, ".//w:drawing | .//w:pict")
                for cell in xp(rows[0], "w:tc")
            )
            if blank_cells:
                findings.append(issue("table_blank_header_cell", "medium", where,
                    "A repeated header row has one or more empty header cells.",
                    "Read the column structure and confirm each data column has a meaningful label.",
                    {"blank_cells": blank_cells}))
        merged = bool(xp(table, ".//w:gridSpan | .//w:vMerge | .//w:hMerge"))
        nested = bool(xp(table, ".//w:tbl"))
        if merged or nested:
            findings.append(issue("complex_table_structure", "low", where,
                "The table has merged cells or a nested table.",
                "Check header associations, reading order, and layout manually.",
                {"merged_cells": merged, "nested_table": nested}))
        exact_rows = [
            index for index, row in enumerate(rows, 1)
            if xp(row, "w:trPr/w:trHeight[@w:hRule='exact']")
        ]
        if exact_rows:
            findings.append(issue("table_exact_row_height", "medium", where,
                "One or more rows have a fixed height.",
                "Inspect the longest cells for clipped text and use minimum height if appropriate.",
                {"rows": exact_rows}))
    return findings


def accessibility_audit(source):
    findings = []
    if source.core is None or not "".join(source.core.xpath("./*[local-name()='title']/text()")).strip():
        findings.append(issue("document_title_property_missing", "low", {"part": "docProps/core.xml"},
            "The document title property is empty.", "Add an accurate title in the document properties."))
    language = first(source.styles.root, "w:docDefaults/w:rPrDefault/w:rPr/w:lang")
    normal_lang = first(source.styles.styles.get(source.styles.normal), "w:rPr/w:lang")
    if not (attr(normal_lang, "val") or attr(language, "val")):
        findings.append(issue("default_language_missing", "low", {"part": "word/styles.xml"},
            "No body default language was found.", "Set the appropriate proofing language in Word."))
    for part, root in [(DOCUMENT, source.root), *source.ancillary]:
        for index, drawing in enumerate(xp(root, ".//wp:docPr"), 1):
            if any(drawing.get(attribute, "").strip() for attribute in ("descr", "title")):
                continue
            decorative = drawing.xpath("./*[local-name()='extLst']/*/*[local-name()='decorative'][@val='1' or @val='true']")
            if not decorative:
                findings.append(issue("drawing_alt_text_unset", "medium",
                    {"part": part, "kind": "drawing", "index": index},
                    "A drawing has no detected alternative text or decorative flag.",
                    "Inspect the drawing and add a description or mark it decorative as appropriate."))
        for index, link in enumerate(xp(root, ".//w:hyperlink"), 1):
            link_text = " ".join(xml_text(link).split()).lower()
            if not link_text or link_text in {"click here", "here", "learn more", "read more", "more"}:
                findings.append(issue("generic_link_text", "low", {"part": part, "kind": "hyperlink", "index": index},
                    "A hyperlink has empty or generic visible text.",
                    "Use link text that identifies the destination or purpose."))
    return findings


def audit(source):
    findings = flow_audit(source) + table_audit(source) + accessibility_audit(source)
    findings.sort(key=lambda record: (SEVERITIES[record["severity"]],
        record["location"].get("body_block", 0), record["code"]))
    body_counts = Counter(location["kind"] for location in source.locations.values())
    body_counts["headings"] = len(source.headings)
    return {
        "schema_version": 1, "document": source.path.name, "status": "structural_review",
        "counts": dict(body_counts), "severity_counts": dict(Counter(item["severity"] for item in findings)),
        "findings": findings,
        "preview_preflight": {"status": "skip_render", "detections": source.preview_restrictions}
            if source.preview_restrictions else {"status": "no_restrictions_detected"},
        "coverage": {
            "structural": "Main-body paragraphs and tables, section geometry, selected styles and metadata, and DrawingML/link probes in supported text parts.",
            "manual": ["Word pagination and true overflow", "Contrast and graphic meaning",
                "Complex reading order and accessibility conformance", "Content accuracy and intent"],
        },
    }


def set_ordered_property(parent, tag, next_tags, **attributes):
    child = first(parent, f"w:{tag}")
    if child is None:
        child = etree.Element(wt(tag))
        following = next((node for node in parent if node.tag in {wt(name) for name in next_tags}), None)
        if following is None:
            parent.append(child)
        else:
            following.addprevious(child)
    for name, value in attributes.items():
        child.set(wt(name), str(value))
    return child


def ensure_child(parent, tag):
    node = first(parent, f"w:{tag}")
    if node is None:
        node = etree.Element(wt(tag))
        parent.insert(0, node)
    return node


PARAGRAPH_AFTER_KEEP_NEXT = (
    "keepLines", "pageBreakBefore", "framePr", "widowControl", "numPr", "suppressLineNumbers",
    "pBdr", "shd", "tabs", "suppressAutoHyphens", "kinsoku", "wordWrap", "overflowPunct",
    "topLinePunct", "autoSpaceDE", "autoSpaceDN", "bidi", "adjustRightInd", "snapToGrid",
    "spacing", "ind", "contextualSpacing", "mirrorIndents", "suppressOverlap", "jc",
    "textDirection", "textAlignment", "textboxTightWrap", "outlineLvl", "divId", "cnfStyle",
    "rPr", "sectPr", "pPrChange",
)


def safe_keep_scope(source, index):
    block = source.blocks[index]
    if has_page_boundary(block, source.styles) or xp(block, "w:pPr/w:pPrChange | .//w:ins | .//w:del"):
        return False
    for following in source.blocks[index + 1:]:
        if has_page_boundary(following, source.styles):
            return False
        if not is_empty_paragraph(following):
            return following.tag in (wt("p"), wt("tbl"))
    return False


def prepare_repairs(source, header_tables, fit_tables):
    protections = xp(source.settings, "w:documentProtection") if source.settings is not None else []
    if source.signed or any(attr(node, "enforcement", "").lower() in ("1", "true", "on") for node in protections):
        raise ValueError("Repair requires an unsigned, unprotected Word document")
    changes, deferred = [], []
    headings = dict(source.headings)
    for index, paragraph in enumerate(source.blocks):
        if paragraph.tag != wt("p") or flag(source.styles.property(paragraph, "w:keepNext")):
            continue
        caption = paragraph_style(paragraph) == "Caption" and index + 1 < len(source.blocks)
        if caption:
            following = source.blocks[index + 1]
            caption = following.tag == wt("tbl") or bool(xp(following, ".//w:drawing | .//w:pict"))
        if paragraph not in headings and not caption:
            continue
        where = source.locations[paragraph]
        if not safe_keep_scope(source, index):
            deferred.append({"code": "keep_next_requires_review", "location": where,
                             "reason": "A page boundary, prior markup change, or missing following content needs human review."})
            continue
        props = ensure_child(paragraph, "pPr")
        set_ordered_property(props, "keepNext", PARAGRAPH_AFTER_KEEP_NEXT, val="1")
        changes.append({"code": "enabled_keep_next", "location": where})
    for index in sorted(set(header_tables)):
        table = get_table(source, index)
        rows = xp(table, "w:tr")
        cells = xp(rows[0], "w:tc") if rows else []
        if len(rows) < 2 or not cells or any(not xml_text(cell).strip() for cell in cells):
            raise ValueError(f"Table {index} needs at least two rows and a first row of nonempty text labels")
        if xp(rows[0], "w:trPr/w:trPrChange"):
            raise ValueError(f"Table {index} first row has existing tracked row property changes")
        if flag(first(rows[0], "w:trPr/w:tblHeader")):
            continue
        props = ensure_child(rows[0], "trPr")
        set_ordered_property(props, "tblHeader", ("tblCellSpacing", "jc", "hidden", "ins", "del", "trPrChange"), val="1")
        changes.append({"code": "enabled_repeat_header", "location": source.locations[table]})
    for index in sorted(set(fit_tables)):
        table = get_table(source, index)
        details = fit_simple_table(source, table, index)
        if details is not None:
            changes.append({"code": "fit_fixed_table_width", "location": source.locations[table], **details})
    return changes, deferred


def get_table(source, index):
    if not 1 <= index <= len(source.tables):
        raise ValueError(f"Table number {index} is outside the range 1 to {len(source.tables)}")
    return source.tables[index - 1]


def fit_simple_table(source, table, index):
    widths, declared, indent = table_dimensions(table)
    available = page_width(source.section_by_block[table])
    props = first(table, "w:tblPr")
    rows = xp(table, "w:tr")
    grid = xp(table, "w:tblGrid/w:gridCol")
    unsupported = ".//w:tbl | .//w:gridSpan | .//w:hMerge | .//w:vMerge | .//w:tblGridChange | .//w:tblPrChange | .//w:tcPrChange"
    if (
        available is None or not widths or min(widths) <= 0 or not rows or xp(table, unsupported)
        or attr(first(props, "w:tblLayout"), "type") != "fixed"
        or attr(first(props, "w:tblInd"), "type", "dxa") not in ("dxa", "nil")
        or first(props, "w:tblpPr") is not None or first(props, "w:tblCellSpacing") is not None
        or attr(first(props, "w:tblW"), "type", "auto") not in ("auto", "dxa", "nil")
    ):
        raise ValueError(f"Table {index} needs manual width review because it is not a simple inline fixed-width table")
    cell_widths = []
    for row in rows:
        cells = xp(row, "w:tc")
        if len(cells) != len(grid) or xp(row, "w:trPr/w:gridBefore | w:trPr/w:gridAfter"):
            raise ValueError(f"Table {index} has an uneven cell grid")
        properties = [first(cell, "w:tcPr/w:tcW") for cell in cells]
        if any(prop is None or attr(prop, "type") != "dxa" for prop in properties):
            raise ValueError(f"Table {index} requires direct cell widths in twips")
        if any(abs(number(prop, "w", 0) - width) > 5 for prop, width in zip(properties, widths)):
            raise ValueError(f"Table {index} has cell-specific widths that need manual review")
        cell_widths.append(properties)
    if declared <= available + 20:
        return None
    target = available - max(indent, 0)
    grid_width = sum(widths)
    boundaries = [0]
    running = 0
    for width in widths:
        running += width
        boundaries.append(round(target * running / grid_width))
    adjusted = [right - left for left, right in zip(boundaries, boundaries[1:])]
    if min(adjusted) < 500:
        raise ValueError(f"Table {index} would have a column narrower than 0.35 inches after fitting")
    for column, width in zip(grid, adjusted):
        column.set(wt("w"), str(width))
    for widths_in_row in cell_widths:
        for cell_width, width in zip(widths_in_row, adjusted):
            cell_width.set(wt("w"), str(width))
    existing_width = first(props, "w:tblW")
    if existing_width is None:
        existing_width = etree.Element(wt("tblW"))
        preceding = [child for child in props if child.tag in {wt("tblStyle"), wt("tblpPr"), wt("tblOverlap"), wt("bidiVisual"), wt("tblStyleRowBandSize"), wt("tblStyleColBandSize")}]
        props.insert(len(preceding), existing_width)
    existing_width.set(wt("w"), str(target))
    existing_width.set(wt("type"), "dxa")
    return {"before_twips": declared, "after_twips": target + max(indent, 0)}


def nonlayout_signature(root):
    """Hash document.xml with just the explicitly allowed layout properties removed."""
    copy = deepcopy(root)
    for path in (
        "w:body/w:p/w:pPr/w:keepNext", "w:body/w:tbl/w:tblPr/w:tblW",
        "w:body/w:tbl/w:tr/w:trPr/w:tblHeader", "w:body/w:tbl/w:tr/w:tc/w:tcPr/w:tcW",
    ):
        for element in xp(copy, path):
            parent = element.getparent()
            parent.remove(element)
            if len(parent) == 0 and not parent.attrib and not (parent.text or "").strip():
                parent.getparent().remove(parent)
    for element in xp(copy, "w:body/w:tbl/w:tblGrid/w:gridCol"):
        element.attrib.pop(wt("w"), None)
    return hashlib.sha256(etree.tostring(copy, method="c14n")).hexdigest()
