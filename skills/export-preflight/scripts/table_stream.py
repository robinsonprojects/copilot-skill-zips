"""Stream tabular CSV records or one visible XLSX worksheet."""
from contextlib import contextmanager
import csv
from dataclasses import dataclass
from pathlib import Path
import re
from zipfile import ZipFile

MAX_FILE_BYTES = 30 * 1024**2
MAX_EXPANDED_BYTES = 320 * 1024**2
MAX_COLUMNS = 256
MAX_LOGICAL_ROWS = 1_100_000
MAX_HEADER_ROW = 1000
INVALID_TEXT = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]")
BAD_CELL = object()


@dataclass
class Table:
    sheet: str | None
    headers: list[str]
    records: object
    rectangular: bool


def header_names(values, rectangular):
    names = list(values)
    if not rectangular:
        while names and names[-1] is None:
            names.pop()
    if not 1 <= len(names) <= MAX_COLUMNS:
        raise ValueError(f"Use between 1 and {MAX_COLUMNS} named columns.")
    if any(not isinstance(item, str) or not 1 <= len(item.strip()) <= 160 or INVALID_TEXT.search(item)
           for item in names):
        raise ValueError("Use a single row of nonblank text headers.")
    if len(set(name.strip().casefold() for name in names)) != len(names):
        raise ValueError("Use unique column headers, ignoring case and outside whitespace.")
    return names


def cell_values(cells):
    return tuple(BAD_CELL if cell.data_type in {"f", "e"} else cell.value for cell in cells)


def check_archive(path):
    with ZipFile(path) as archive:
        members = archive.infolist()
        names = {member.filename for member in members}
        if (len(members) > 1800 or len(members) != len(names)
                or sum(member.file_size for member in members) > MAX_EXPANDED_BYTES
                or any(member.flag_bits & 1 for member in members)):
            raise ValueError("Use an unencrypted XLSX within the expanded-size and package limits.")


@contextmanager
def read_table(path: Path, sheet, header_row):
    if path.suffix.lower() not in {".csv", ".xlsx"} or not path.is_file():
        raise ValueError("Supply one readable CSV or XLSX.")
    if path.stat().st_size > MAX_FILE_BYTES:
        raise ValueError("The input exceeds this skill's 30 MiB file budget.")
    if not 1 <= header_row <= MAX_HEADER_ROW:
        raise ValueError("The header row must be between 1 and 1000.")
    if path.suffix.lower() == ".csv":
        if sheet is not None:
            raise ValueError("Worksheet selection applies to XLSX only.")
        csv.field_size_limit(32767)
        with path.open(encoding="utf-8-sig", newline="") as source:
            reader = csv.reader(source, strict=True)
            for _ in range(header_row - 1):
                next(reader, None)
            headers = header_names(next(reader, []), rectangular=True)
            yield Table(None, headers, enumerate(reader, header_row + 1), True)
        return

    from openpyxl import load_workbook

    check_archive(path)
    workbook = load_workbook(path, read_only=True, data_only=False, keep_links=False)
    try:
        visible = [item for item in workbook.worksheets if item.sheet_state == "visible"]
        chosen = next((item for item in visible if item.title == sheet), None)
        if sheet is None and len(visible) == 1:
            chosen = visible[0]
        if chosen is None:
            raise ValueError("Choose an existing visible worksheet explicitly.")
        # Some exporters write stale range metadata. Read through the worksheet part itself.
        # Reject hidden Excel content before emitting any record. Sheet dimensions may be stale.
        from xml.sax import make_parser
        from xml.sax.handler import ContentHandler
        class Visibility(ContentHandler):
            def startElement(self, name, attrs):
                tag = name.split(":")[-1]
                if ((tag in ("row", "col") and attrs.get("hidden", "0").lower() not in ("0", "false"))
                    or (tag == "sheetFormatPr" and attrs.get("zeroHeight", "0").lower() not in ("0", "false"))):
                    raise ValueError("Hidden rows or columns require a visible-only source.")
        parser = make_parser()
        parser.setContentHandler(Visibility())
        with ZipFile(path) as package, package.open(chosen._worksheet_path) as stream:
            parser.parse(stream)
        chosen.reset_dimensions()
        cells = chosen.iter_rows(min_row=header_row, values_only=False)
        try:
            headers = header_names(cell_values(next(cells, ())), rectangular=False)
            yield Table(chosen.title, headers, enumerate(map(cell_values, cells), header_row + 1), False)
        finally:
            cells.close()
    finally:
        workbook.close()
