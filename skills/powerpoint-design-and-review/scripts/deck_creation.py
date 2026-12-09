"""Create editable PowerPoint slides from a presentation plan."""

from io import BytesIO
from pathlib import Path
import math

from PIL import Image
from pptx import Presentation
from pptx.chart.data import CategoryChartData
from pptx.dml.color import RGBColor
from pptx.enum.chart import XL_CHART_TYPE, XL_LEGEND_POSITION
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, MSO_AUTO_SIZE, PP_ALIGN
from pptx.opc.constants import RELATIONSHIP_TYPE as RT
from pptx.util import Inches, Pt
from xlsxwriter import Workbook


WIDTH, HEIGHT = 13.3333, 7.5
LEFT, RIGHT = 0.67, 12.66
SPAN = RIGHT - LEFT
CHART_TYPES = {
    "bar": XL_CHART_TYPE.BAR_CLUSTERED,
    "column": XL_CHART_TYPE.COLUMN_CLUSTERED,
    "line": XL_CHART_TYPE.LINE_MARKERS,
}
DEFAULT_COLORS = {
    "ink": "17304B", "muted": "465970", "accent": "076766",
    "paper": "FFFFFF", "surface": "EAF3F1", "rule": "CCDAD9",
    "dark": "16324F", "white": "FFFFFF",
}
SERIES_COLORS = ("076766", "4F548A", "A75026", "3C678E")


def rgb(value):
    return RGBColor.from_string(value.lstrip("#").upper())


def label(value, field):
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"{field} must be a nonempty string")
    return value


def items(value, field, minimum, maximum):
    if not isinstance(value, list) or not minimum <= len(value) <= maximum:
        raise ValueError(f"{field} must contain {minimum}–{maximum} entries")
    return value


def decoration(slide, name, left, top, width, height, color):
    shape = slide.shapes.add_shape(
        MSO_SHAPE.RECTANGLE, Inches(left), Inches(top), Inches(width), Inches(height)
    )
    shape.name = f"Decoration | {name}"
    shape.fill.solid()
    shape.fill.fore_color.rgb = rgb(color)
    shape.line.fill.background()
    shape.shadow.inherit = False
    return shape


def style_frame(frame, text, font, size, color, *, bold=False, align=None):
    frame.clear()
    frame.margin_top = frame.margin_bottom = Pt(0)
    frame.margin_left = frame.margin_right = Pt(0)
    frame.word_wrap = True
    frame.auto_size = MSO_AUTO_SIZE.NONE
    frame.vertical_anchor = MSO_ANCHOR.TOP
    paragraph = frame.paragraphs[0]
    paragraph.text = text.replace("\n", "\v")
    paragraph.font.name = font
    paragraph.font.size = Pt(size)
    paragraph.font.bold = bold
    paragraph.font.color.rgb = rgb(color)
    if align is not None:
        paragraph.alignment = align
    return paragraph


def text_box(slide, name, text, left, top, width, height, font, size, color, *, bold=False):
    shape = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(width), Inches(height))
    shape.name = name
    style_frame(shape.text_frame, text, font, size, color, bold=bold)
    return shape


def title_box(slide, kind, title, font, colors):
    dark = kind in {"title", "section"}
    top, height = (2.05, 1.66) if dark else (0.49, 1.07)
    size = {"title": 48, "section": 42}.get(kind, 32)
    shape = slide.shapes.title
    shape.name = f"Title | {kind}"
    shape.left, shape.top = Inches(LEFT), Inches(top)
    shape.width, shape.height = Inches(SPAN if not dark else 11.4), Inches(height)
    style_frame(shape.text_frame, title, font, size, colors["white" if dark else "ink"],
                bold=True, align=PP_ALIGN.LEFT)
    return shape


def describe(shape, description):
    properties = shape._element.xpath(".//p:cNvPr")[0]
    properties.set("descr", description)


def prose(slide, plan, font, colors):
    if "intro" in plan:
        text_box(slide, "Lead", label(plan["intro"], "intro"), LEFT, 1.92, 10.9, 0.73,
                 font, 24, colors["ink"], bold=True)
    start = 2.78 if "intro" in plan else 1.94
    body = items(plan.get("items"), "items", 1, 5)
    height = min(0.87, (6.84 - start) / len(body) - 0.19)
    for index, line in enumerate(body, start=1):
        top = start + (index - 1) * (height + 0.19)
        decoration(slide, "bullet", LEFT + 0.02, top + 0.15, 0.075, 0.075, colors["accent"])
        text_box(slide, f"Body item {index}", label(line, "item"), LEFT + 0.23, top, 11.5, height,
                 font, 21, colors["muted"])


def columns(slide, plan, font, colors):
    panels = items(plan.get("columns"), "columns", 2, 3)
    gap = 0.43
    width = (SPAN - gap * (len(panels) - 1)) / len(panels)
    for index, panel in enumerate(panels, start=1):
        left = LEFT + (index - 1) * (width + gap)
        decoration(slide, "column rule", left, 1.98, width, 0.06, colors["accent"])
        text_box(slide, f"Column {index} heading", label(panel.get("heading"), "column heading"),
                 left, 2.23, width, 0.75, font, 23, colors["ink"], bold=True)
        body = items(panel.get("items"), "column items", 1, 4)
        box_height = min(0.88, 3.4 / len(body) - 0.15)
        for n, line in enumerate(body, start=1):
            text_box(slide, f"Column {index} item {n}", label(line, "column item"),
                     left, 3.17 + (n - 1) * (box_height + 0.19), width, box_height,
                     font, 18, colors["muted"])


def metrics(slide, plan, font, colors):
    values = items(plan.get("metrics"), "metrics", 2, 4)
    gap = 0.25
    width = (SPAN - gap * (len(values) - 1)) / len(values)
    for index, metric in enumerate(values, start=1):
        left = LEFT + (index - 1) * (width + gap)
        decoration(slide, "metric backplate", left, 2.19, width, 3.67, colors["surface"])
        text_box(slide, f"Metric {index} label", label(metric.get("label"), "metric label"),
                 left + 0.21, 2.49, width - 0.42, 0.75, font, 18, colors["ink"], bold=True)
        text_box(slide, f"Metric {index} value", label(metric.get("value"), "metric value"),
                 left + 0.21, 3.43, width - 0.42, 0.72, font, 32, colors["accent"], bold=True)
        if "detail" in metric:
            text_box(slide, f"Metric {index} context", label(metric["detail"], "metric detail"),
                     left + 0.21, 4.48, width - 0.42, 1.14, font, 16, colors["muted"])


def process(slide, plan, font, colors):
    steps = items(plan.get("steps"), "steps", 2, 4)
    gap = 0.38
    width = (SPAN - gap * (len(steps) - 1)) / len(steps)
    if "takeaway" in plan:
        text_box(slide, "Takeaway", label(plan["takeaway"], "takeaway"), LEFT, 1.86, SPAN, 0.46,
                 font, 20, colors["muted"])
    decoration(slide, "process line", LEFT, 2.5, SPAN, 0.035, colors["rule"])
    for index, step in enumerate(steps, start=1):
        left = LEFT + (index - 1) * (width + gap)
        decoration(slide, f"step {index} marker", left, 2.44, 0.155, 0.155, colors["accent"])
        text_box(slide, f"Step {index} heading", label(step.get("heading"), "step heading"),
                 left, 2.83, width, 0.94, font, 23, colors["ink"], bold=True)
        text_box(slide, f"Step {index} description", label(step.get("body"), "step body"),
                 left, 3.97, width, 2.05, font, 18, colors["muted"])
    if "feedback" in plan:
        feedback = plan["feedback"]
        origin, target = feedback.get("from"), feedback.get("to")
        if type(origin) is not int or type(target) is not int or not 1 <= target < origin <= len(steps):
            raise ValueError("feedback must connect a later step to an earlier step")
        start = LEFT + (target - 1) * (width + gap) + width / 2
        distance = (origin - target) * (width + gap)
        arrow = slide.shapes.add_shape(MSO_SHAPE.LEFT_ARROW, Inches(start), Inches(6.09),
                                       Inches(distance), Inches(0.22))
        arrow.name = "Decoration | feedback arrow"
        arrow.fill.solid()
        arrow.fill.fore_color.rgb = rgb(colors["accent"])
        arrow.line.fill.background()
        arrow.shadow.inherit = False
        text_box(slide, "Example label | feedback", label(feedback.get("label"), "feedback label"),
                 LEFT, 6.39, SPAN, 0.38, font, 18, colors["ink"])


def prompt_comparison(slide, plan, font, colors):
    example = plan["example"]
    weak = label(example.get("weak"), "example.weak")
    parts = items(example.get("parts"), "example.parts", 2, 4)
    gap = 0.46
    weak_width = 4.0
    improved_left = LEFT + weak_width + gap
    improved_width = SPAN - weak_width - gap
    decoration(slide, "weak prompt panel", LEFT, 2.0, weak_width, 4.38, colors["surface"])
    text_box(slide, "Example label | weak", "Weak instruction", LEFT + 0.25, 2.26,
             weak_width - 0.5, 0.46, font, 22, colors["ink"], bold=True)
    text_box(slide, "Weak prompt text", weak, LEFT + 0.25, 2.94,
             weak_width - 0.5, 2.9, font, 23, colors["ink"])
    text_box(slide, "Example label | improved", "Improved instruction", improved_left, 2.26,
             improved_width, 0.46, font, 22, colors["ink"], bold=True)
    row_height = min(1.23, 3.48 / len(parts))
    for index, part in enumerate(parts):
        top = 2.89 + index * row_height
        text_box(slide, f"Example label | part {index + 1}", label(part.get("label"), "example part label"),
                 improved_left, top, 1.75, row_height - 0.20, font, 18, colors["accent"], bold=True)
        text_box(slide, f"Improved prompt part {index + 1}", label(part.get("text"), "example part text"),
                 improved_left + 1.91, top, improved_width - 1.91, row_height - 0.20,
                 font, 20, colors["ink"])
    if "takeaway" in plan:
        text_box(slide, "Takeaway", label(plan["takeaway"], "takeaway"), LEFT, 6.55, SPAN, 0.35,
                 font, 18, colors["muted"])


class LiteralCategoryChartData(CategoryChartData):
    """Embed a single-level ChartData workbook without interpreting label text."""

    @property
    def xlsx_blob(self):
        output = BytesIO()
        with Workbook(output, {"in_memory": True}) as workbook:
            worksheet = workbook.add_worksheet("Sheet1")
            for row, category in enumerate(self.categories, start=1):
                worksheet.write_string(row, 0, category.label)
            for column, series in enumerate(self, start=1):
                worksheet.write_string(0, column, series.name)
                for row, value in enumerate(series.values, start=1):
                    worksheet.write_number(row, column, value)
        return output.getvalue()


def chart_slide(slide, plan, font, colors):
    model = plan["chart"]
    kind = model.get("type")
    if kind not in CHART_TYPES:
        raise ValueError("chart.type must be bar, column or line")
    categories = items(model.get("categories"), "chart.categories", 2, 12)
    data = LiteralCategoryChartData()
    data.categories = [label(name, "category") for name in categories]
    series = items(model.get("series"), "chart.series", 1, 4)
    for row in series:
        values = items(row.get("values"), "series values", len(categories), len(categories))
        if any(isinstance(value, bool) or not isinstance(value, (int, float))
               or not math.isfinite(value) for value in values):
            raise ValueError("series values must be finite numbers")
        data.add_series(label(row.get("name"), "series name"), values)

    units = label(model.get("units"), "chart units")
    title = label(model.get("title"), "chart title")
    frame = slide.shapes.add_chart(CHART_TYPES[kind], Inches(LEFT), Inches(1.83),
                                   Inches(SPAN), Inches(4.95), data)
    frame.name = "Editable data chart"
    describe(frame, label(model.get("alt"), "chart.alt"))
    chart = frame.chart
    chart.font.name, chart.font.size = font, Pt(13)
    chart.has_title = True
    style_frame(chart.chart_title.text_frame, f"{title} ({units})", font, 18, colors["ink"], bold=True)
    for axis in (chart.category_axis, chart.value_axis):
        axis.tick_labels.font.name = font
        axis.tick_labels.font.size = Pt(13)
        axis.tick_labels.font.color.rgb = rgb(colors["ink"])
    if kind in {"bar", "column"}:
        low, high = min(v for row in series for v in row["values"]), max(v for row in series for v in row["values"])
        if low >= 0:
            chart.value_axis.minimum_scale = 0
        if high <= 0:
            chart.value_axis.maximum_scale = 0 if low < 0 else 1
    if "number_format" in model:
        chart.value_axis.tick_labels.number_format = label(model["number_format"], "chart number format")
    chart.has_legend = len(series) > 1
    if chart.has_legend:
        chart.legend.position = XL_LEGEND_POSITION.BOTTOM
        chart.legend.include_in_layout = False
        chart.legend.font.name, chart.legend.font.size = font, Pt(13)
    for index, entry in enumerate(chart.series):
        if kind == "line":
            entry.format.line.color.rgb = rgb(SERIES_COLORS[index])
            entry.format.line.width = Pt(2.25)
        else:
            entry.format.fill.solid()
            entry.format.fill.fore_color.rgb = rgb(SERIES_COLORS[index])


def table_slide(slide, plan, font, colors):
    model = plan["table"]
    headers = items(model.get("headers"), "table headers", 2, 6)
    rows = items(model.get("rows"), "table rows", 1, 8)
    for row in rows:
        items(row, "table row", len(headers), len(headers))
    height = min(4.84, 0.65 * (len(rows) + 1))
    frame = slide.shapes.add_table(len(rows) + 1, len(headers), Inches(LEFT), Inches(1.88),
                                   Inches(SPAN), Inches(height))
    frame.name = "Editable data table"
    if "alt" in model:
        describe(frame, label(model["alt"], "table.alt"))
    table = frame.table
    table.first_row = True
    table.horz_banding = False
    if "widths" in model:
        parts = items(model["widths"], "table widths", len(headers), len(headers))
        if any(isinstance(n, bool) or not isinstance(n, (int, float)) or not math.isfinite(n)
               or n <= 0 for n in parts):
            raise ValueError("table.widths must contain positive numbers")
        for index, part in enumerate(parts):
            table.columns[index].width = Inches(SPAN * part / sum(parts))
    for row_index, row in enumerate([headers, *rows]):
        for col_index, value in enumerate(row):
            if not isinstance(value, (str, int, float)) or isinstance(value, bool):
                raise ValueError("table cells must be strings or numbers")
            if row_index == 0:
                label(value, "table header")
            cell = table.cell(row_index, col_index)
            cell.fill.solid()
            cell.fill.fore_color.rgb = rgb(colors["dark" if row_index == 0 else
                                                  ("surface" if row_index % 2 else "paper")])
            cell.margin_left = cell.margin_right = Pt(8)
            cell.margin_top = cell.margin_bottom = Pt(5)
            cell.vertical_anchor = MSO_ANCHOR.MIDDLE
            style_frame(cell.text_frame, str(value), font, (15 if len(rows) >= 6 else 17),
                        colors["white" if row_index == 0 else "ink"], bold=row_index == 0)


def image_slide(slide, plan, font, colors, plan_dir):
    model = plan["image"]
    relative_path = Path(label(model.get("path"), "image.path"))
    path = (plan_dir / relative_path).resolve()
    if relative_path.is_absolute() or not path.is_relative_to(plan_dir):
        raise ValueError("image.path must be relative and inside the input plan directory")
    if path.suffix.lower() not in {".png", ".jpg", ".jpeg"}:
        raise ValueError("image must be PNG or JPEG")
    with Image.open(path) as picture:
        image_width, image_height = picture.size
    scale = min(7.84 / image_width, 4.8 / image_height)
    width, height = image_width * scale, image_height * scale
    shape = slide.shapes.add_picture(str(path), Inches(LEFT + (7.84 - width) / 2),
                                     Inches(1.9 + (4.8 - height) / 2), Inches(width), Inches(height))
    shape.name = "Content image"
    describe(shape, label(model.get("alt"), "image.alt"))
    text_box(slide, "Image explanation", label(model.get("body"), "image.body"),
             8.81, 2.21, 3.85, 3.75, font, 22, colors["ink"])


LAYOUTS = {"title", "section", "text", "columns", "metrics", "process", "chart", "table", "image",
           "prompt-comparison"}
CONTENT_BUILDERS = {
    "text": prose, "columns": columns, "metrics": metrics, "process": process,
    "chart": chart_slide, "table": table_slide, "prompt-comparison": prompt_comparison,
}


def create_deck(model, plan_dir):
    font = label(model.get("font", "Arial"), "font")
    colors = DEFAULT_COLORS | model.get("palette", {})
    for key in colors:
        if key not in DEFAULT_COLORS:
            raise ValueError(f"unknown palette key: {key}")
        rgb(colors[key])
    slides = items(model.get("slides"), "slides", 1, 80)
    deck = Presentation()
    # The default presentation template ships a device-specific printer blob
    # and a template thumbnail. Neither belongs in a newly created deck.
    for relationship_id, relationship in list(deck.part.rels.items()):
        if relationship.reltype == RT.PRINTER_SETTINGS:
            deck.part.drop_rel(relationship_id)
    package = deck.part.package
    for relationship_id, relationship in list(package._rels.items()):
        if relationship.reltype == RT.THUMBNAIL:
            package.drop_rel(relationship_id)
    deck.slide_width, deck.slide_height = Inches(WIDTH), Inches(HEIGHT)
    deck.core_properties.title = label(model.get("title", slides[0].get("title")), "deck title")
    deck.core_properties.author = deck.core_properties.last_modified_by = ""
    for index, plan in enumerate(slides, start=1):
        try:
            kind = plan.get("layout")
            if kind not in LAYOUTS:
                raise ValueError(f"layout must be one of {', '.join(sorted(LAYOUTS))}")
            title = label(plan.get("title"), "title")
            slide = deck.slides.add_slide(deck.slide_layouts[5])
            dark = kind in {"title", "section"}
            slide.background.fill.solid()
            slide.background.fill.fore_color.rgb = rgb(colors["dark" if dark else "paper"])
            title_box(slide, kind, title, font, colors)
            if dark:
                decoration(slide, "opening rule", LEFT, 1.7, 1.25, 0.06, colors["rule"])
                if "subtitle" in plan:
                    text_box(slide, "Subtitle", label(plan["subtitle"], "subtitle"), LEFT, 4.1,
                             10.75, 1.23, font, 24, colors["white"])
            else:
                decoration(slide, "heading rule", LEFT, 1.64, SPAN, 0.018, colors["rule"])
                if kind == "image":
                    image_slide(slide, plan, font, colors, plan_dir)
                else:
                    CONTENT_BUILDERS[kind](slide, plan, font, colors)
            if "footer" in plan:
                text_box(slide, "Source footer", label(plan["footer"], "footer"), LEFT, 6.98,
                         SPAN, 0.33, font, 11, colors["white" if dark else "muted"])
            if "notes" in plan:
                notes = label(plan["notes"], "notes")
                slide.notes_slide.notes_text_frame.text = notes
        except (AttributeError, KeyError, TypeError, ValueError) as error:
            raise ValueError(f"slide {index}: {error}") from error
    return deck
