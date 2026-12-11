"""Validate the checker's aggregate counts and build a pooled rate dashboard."""
from decimal import Decimal, ROUND_HALF_UP
from io import BytesIO
import json
from xlsxwriter import Workbook

COUNTS = ("known_met", "known_eligible", "unknown_outcomes")


def unique(pairs):
    data = dict(pairs)
    if len(data) != len(pairs):
        raise ValueError("Duplicate field or group.")
    return data


def check(row):
    if not isinstance(row, dict) or set(row) != {*COUNTS, "status", "rate_percent"}:
        raise ValueError("Invalid rate fields.")
    m, e, u = [row[k] for k in COUNTS]
    if any(type(v) is not int or not 0 <= v <= 100000 for v in (m,e,u)) or m + u > e:
        raise ValueError("Inconsistent counts.")
    review = u or row["status"] == "review required"
    status = "review required" if review else "ready" if e else "zero denominator"
    rate = str((Decimal(100)*m/e).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)) if status == "ready" else None
    if row["status"] != status or row["rate_percent"] != rate:
        raise ValueError("Status or rate disagrees with counts.")


def read_rates(path):
    if path.suffix.lower() != ".json" or path.stat().st_size > 1000000:
        raise ValueError("Choose KPI JSON up to 1 MB.")
    data = json.loads(path.read_text(encoding="utf-8"), object_pairs_hook=unique)
    if (not isinstance(data, dict) or set(data) != {"format", "overall", "groups"}
            or data["format"] != "kpi-rate-v1"):
        raise ValueError("Use the KPI checker's dashboard output.")
    groups, total = data["groups"], data["overall"]
    if not isinstance(groups, dict) or not 1 <= len(groups) <= 24:
        raise ValueError("Supply 1 to 24 groups.")
    check(total)
    for name, row in groups.items():
        if not name.strip() or len(name) > 120 or not name.isprintable():
            raise ValueError("Use short, printable group labels.")
        check(row)
    if (any(sum(g[k] for g in groups.values()) != total[k] for k in COUNTS)
            or any(g["status"] == "review required" for g in groups.values())
            != (total["status"] == "review required")):
        raise ValueError("Group counts or flags disagree with the overall result.")
    return groups, total


def write_rates(path, output):
    groups, total = read_rates(path)
    buf = BytesIO()
    with Workbook(buf, {"in_memory": True, "strings_to_urls": False, "strings_to_formulas": False}) as book:
        sheet = book.add_worksheet("Dashboard")
        sheet.hide_gridlines(2)
        sheet.freeze_panes(6, 1)
        head = book.add_format({"bold": True, "bg_color": "#174969", "font_color": "white"})
        pct = book.add_format({"num_format": "0.00%", "bold": True, "font_color": "#155B74"})
        edit = book.add_format({"bg_color": "#EDF6FC"})
        label = book.add_format({"text_wrap": True, "valign": "vcenter"})
        for col, width in enumerate([34, 13, 13, 13, 23, 14, 22]):
            sheet.set_column(col, col, width)
        sheet.merge_range("A1:G1", "KPI   /   Met among eligible records", head)
        sheet.write_row("A2", ["Overall", "Met", "Eligible", "Unknown", "Status", "Rate"])
        sheet.write("A3", "All groups")
        end = 6 + len(groups)
        for col, key in zip("BCD", COUNTS):
            sheet.write_formula(col+"3", f"=SUM({col}7:{col}{end})", None, total[key])
        sheet.write_formula("E3", f'=IF(COUNTIF(E7:E{end},"review required"),"review required",IF(C3=0,"zero denominator","ready"))', None, total["status"])
        sheet.merge_range("A4:G4", "Blue cells contain known counts. Recheck the source to resolve flagged groups or change membership.")
        sheet.merge_range("A5:G5", "Rates divide total met by total eligible. A dash means the rate is unavailable. The chart shows counts only.")
        sheet.write_row("A6", ["Group", "Met", "Eligible", "Unknown", "Status", "Rate", "Source status"], head)
        for i, (name, row) in enumerate(groups.items(), 7):
            sheet.set_row(i-1, 70 if len(name)>30 else 22)
            sheet.write_string(f"A{i}", name, label)
            for col, key in zip("BCD", COUNTS):
                sheet.write_number(f"{col}{i}", row[key], edit)
            sheet.write_string(f"G{i}", row["status"])
            formula = (f'=IFERROR(IF(OR(G{i}="review required",D{i}<>0,COUNT(B{i}:D{i})<>3,'
                       f'MIN(B{i}:D{i})<0,B{i}>C{i},INT(B{i})<>B{i},INT(C{i})<>C{i}),'
                       f'"review required",IF(C{i}=0,"zero denominator","ready")),"review required")')
            sheet.write_formula(f"E{i}", formula, None, row["status"])
        for i, row in [(3, total), *enumerate(groups.values(), 7)]:
            cached = row["known_met"]/row["known_eligible"] if row["status"] == "ready" else "-"
            sheet.write_formula(f"F{i}", f'=IF(E{i}="ready",B{i}/C{i},"-")', pct, cached)
        chart = book.add_chart({"type": "bar"})
        for col, title, color in [(2,"Known eligible","#A6CADC"), (1,"Known met","#176388")]:
            chart.add_series({"name": title, "categories": ["Dashboard", 6, 0, end-1, 0],
                              "values": ["Dashboard", 6, col, end-1, col], "fill": {"color": color}})
        chart.set_title({"name": "Known counts by group"})
        chart.set_size({"width": 740, "height": max(300, 50*len(groups))})
        chart.set_legend({"position": "bottom"})
        sheet.insert_chart(end+1, 0, chart)
    with output.open("xb") as target:
        target.write(buf.getvalue())
    return {"groups": len(groups), "overall": total}
