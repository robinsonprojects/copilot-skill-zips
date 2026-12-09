"""Command-line entry point for native Word creation, audit, repair, and preview."""
import argparse
import hashlib
import json
import math
import os
import shutil
import subprocess
from render_tools import trusted_tool
import sys
from pathlib import Path
from tempfile import NamedTemporaryFile, TemporaryDirectory
from zipfile import BadZipFile, ZipFile

from lxml import etree

from inspect_document import (
    DOCUMENT, WordSource, audit, nonlayout_signature, number, prepare_repairs, xml_text,
)


def executable(*names):
    return next((match for name in names if (match := trusted_tool(name))), None)


def require_input(path, suffix):
    if path.suffix.lower() != suffix or not path.is_file():
        raise ValueError(f"Input must be an existing {suffix} file")


def require_new(path, suffix=None):
    if suffix and path.suffix.lower() != suffix:
        raise ValueError(f"Output must use the {suffix} extension")
    if path.exists() or path.is_symlink():
        raise ValueError(f"Output already exists: {path.name}")
    path.parent.mkdir(parents=True, exist_ok=True)


def atomic_output(path, write):
    with NamedTemporaryFile(prefix=".word-design-", dir=path.parent, delete=False) as stage:
        staged_path = Path(stage.name)
    try:
        write(staged_path)
        # Link a finished file into place without racing to overwrite another writer.
        os.link(staged_path, path)
    finally:
        staged_path.unlink(missing_ok=True)


def write_json(path, data):
    atomic_output(path, lambda stage: stage.write_text(
        json.dumps(data, indent=2, ensure_ascii=False, allow_nan=False) + "\n", encoding="utf-8"
    ))


def sha256(path):
    with path.open("rb") as handle:
        return hashlib.file_digest(handle, "sha256").hexdigest()


def member_hash(archive, name):
    with archive.open(name) as handle:
        return hashlib.file_digest(handle, "sha256").hexdigest()


def save_modified(source_path, output_path, data):
    with ZipFile(source_path) as source, ZipFile(output_path, "w") as output:
        output.comment = source.comment
        for info in source.infolist():
            if info.filename == DOCUMENT:
                output.writestr(info, data)
            else:
                with source.open(info) as reader, output.open(info, "w") as writer:
                    shutil.copyfileobj(reader, writer)


def verify_repair(original, output, expected_signature):
    updated = WordSource(output)
    if nonlayout_signature(updated.root) != expected_signature:
        raise ValueError("Content preservation check failed for document.xml")
    with ZipFile(original) as before, ZipFile(output) as after:
        if before.namelist() != after.namelist():
            raise ValueError("Repair changed package membership")
        changed = [name for name in before.namelist() if member_hash(before, name) != member_hash(after, name)]
    if any(name != DOCUMENT for name in changed):
        raise ValueError("Repair changed an archive member outside document.xml")
    return updated, changed


def norm(text):
    return " ".join(text.split()).casefold()


def poppler_layout(pdf, tool):
    result = subprocess.run(
        [tool, "-enc", "UTF-8", "-bbox-layout", str(pdf.resolve()), "-"],
        shell=False, stdin=subprocess.DEVNULL, capture_output=True, check=True, timeout=60,
    )
    root = etree.fromstring(result.stdout, parser=etree.XMLParser(resolve_entities=False, no_network=True))
    return [
        (float(page.get("height")), [
            (float(line.get("yMin")), " ".join("".join(word.itertext()) for word in line))
            for line in page.xpath(".//*[local-name()='line']")
        ])
        for page in root.xpath(".//*[local-name()='page']")
    ]


def pymupdf_layout(pdf, fitz):
    pages = []
    with fitz.open(pdf) as document:
        for page in document:
            lines = [
                (line["bbox"][1], "".join(span["text"] for span in line["spans"]))
                for block in page.get_text("dict", flags=fitz.TEXTFLAGS_TEXT)["blocks"]
                for line in block.get("lines", [])
            ]
            pages.append((page.rect.height, lines))
    return pages


def render_observations(source, page_lines):
    result = []
    heading_locations = {}
    for heading, _ in source.headings:
        text = norm(xml_text(heading))
        if len(text) >= 8:
            heading_locations.setdefault(text, []).append(source.locations[heading])
    sections = source.body.xpath(
        "./*[local-name()='sectPr'] | ./*[local-name()='p']/*[local-name()='pPr']/*[local-name()='sectPr']"
    )
    # Page text outside a conservative body band is excluded because many footers contain page fields.
    # Multiple sections can change page margins, so geometry-based observations stay manual there.
    if len(sections) != 1:
        return result
    section = sections[0]
    margins = section.xpath("./*[local-name()='pgMar']")
    if len(margins) != 1:
        return result
    top = max(0, number(margins[0], "top", 720) / 20 - 3)
    bottom = max(0, number(margins[0], "bottom", 720) / 20 - 3)
    for page_number, (height, lines) in enumerate(page_lines, 1):
        body = sorted((y, text) for y, text in lines if top <= y <= height - bottom)
        if not body:
            result.append({
                "code": "render_no_body_text_detected", "page": page_number,
                "detail": "No searchable text in the inferred body band. Inspect for a blank or image-only page.",
            })
        elif len(body) > 1:
            candidates = [norm(" ".join(line[1] for line in body[-count:])) for count in (1, 2, 3) if len(body) >= count]
            for text in candidates:
                locations = heading_locations.get(text, [])
                if len(locations) == 1:
                    result.append({
                        "code": "render_heading_last_body_text", "page": page_number, "location": locations[0],
                        "detail": "A unique heading matches the last searchable line or lines in the inferred body. Inspect what follows visually.",
                    })
                    break
    return result


def render(source, directory):
    restrictions = source.preview_restrictions
    if restrictions:
        return {"status": "skipped", "reason": "Offline render preflight", "detections": restrictions}
    soffice = executable("soffice", "libreoffice")
    if soffice is None:
        return {"status": "unavailable", "reason": "LibreOffice was not found on PATH"}
    directory.mkdir(parents=True)
    pdf = directory / f"{source.path.stem}.pdf"
    pdftoppm, pdftotext = executable("pdftoppm"), executable("pdftotext")
    try:
        import fitz
    except ImportError:
        fitz = None
    try:
        with TemporaryDirectory(prefix="word-render-") as work:
            profile = (Path(work) / "profile").as_uri()
            subprocess.run([
                soffice, f"-env:UserInstallation={profile}", "--headless", "--convert-to",
                "pdf:writer_pdf_Export", "--outdir", str(directory.resolve()), str(source.path.resolve()),
            ], shell=False, stdin=subprocess.DEVNULL, capture_output=True, timeout=120, check=True)
    except (OSError, subprocess.SubprocessError) as error:
        return {"status": "failed", "reason": f"LibreOffice conversion did not complete ({type(error).__name__})"}
    if not pdf.is_file() or not pdf.stat().st_size:
        return {"status": "failed", "reason": "LibreOffice produced no usable PDF"}
    result = {"status": "rendered_pdf", "renderer": "LibreOffice", "pdf": pdf.name}
    pages = None
    try:
        if pdftotext:
            pages = poppler_layout(pdf, pdftotext)
            result["text_probe"] = "Poppler pdftotext"
        elif fitz is not None:
            pages = pymupdf_layout(pdf, fitz)
            result["text_probe"] = "PyMuPDF"
        if pages is not None:
            result["page_count"] = len(pages)
            result["observations"] = render_observations(source, pages)
    except (OSError, subprocess.SubprocessError, etree.XMLSyntaxError, ValueError, RuntimeError) as error:
        result["text_probe_error"] = type(error).__name__
    try:
        if pdftoppm:
            subprocess.run([pdftoppm, "-r", "140", "-png", str(pdf.resolve()), str(directory.resolve() / "page")],
                shell=False, stdin=subprocess.DEVNULL, capture_output=True, check=True, timeout=120)
        elif fitz is not None:
            with fitz.open(pdf) as preview:
                for index, page in enumerate(preview, 1):
                    page.get_pixmap(dpi=140).save(directory / f"page-{index:03d}.png")
        images = sorted(directory.glob("page-*.png"))
        if images:
            result["status"] = "rendered_images"
            result["images"] = [path.name for path in images]
            result.setdefault("page_count", len(images))
    except (OSError, subprocess.SubprocessError, RuntimeError) as error:
        result["image_error"] = type(error).__name__
    result["coverage"] = "Local PDF export and optional text-position probes. Visual inspection and Microsoft Word pagination require separate verification."
    return result


def create(args):
    require_input(args.input, ".json")
    require_new(args.output, ".docx")
    from build_document import create_document
    payload = json.loads(args.input.read_text(encoding="utf-8-sig"), parse_constant=reject_constant, parse_float=finite_float)
    document = create_document(payload)
    atomic_output(args.output, document.save)
    source = WordSource(args.output)
    summary = {"operation": "create", "output": args.output.name, "structural_review": audit(source)}
    if args.render_dir is not None:
        summary["render"] = render(source, args.render_dir)
    return summary


def finite_float(value):
    result = float(value)
    if not math.isfinite(result):
        reject_constant(value)
    return result


def reject_constant(value):
    raise ValueError(f"JSON contains a non-finite numeric constant: {value}")


def inspect(args):
    require_input(args.input, ".docx")
    require_new(args.report, ".json")
    source = WordSource(args.input)
    result = audit(source)
    if args.render_dir is not None:
        result["render"] = render(source, args.render_dir)
    write_json(args.report, result)
    return {"operation": "audit", "report": args.report.name, "findings": len(result["findings"]),
            **({"render": result["render"]} if "render" in result else {})}


def repair(args):
    require_input(args.input, ".docx")
    require_new(args.output, ".docx")
    require_new(args.report, ".json")
    checksum = sha256(args.input)
    source = WordSource(args.input)
    before = audit(source)
    signature = nonlayout_signature(source.root)
    changes, deferred = prepare_repairs(source, args.header_table, args.fit_table)
    data = etree.tostring(source.root, encoding="UTF-8", xml_declaration=True, standalone=True)

    def save_and_verify(staged_path):
        if changes:
            save_modified(args.input, staged_path, data)
        else:
            shutil.copyfile(args.input, staged_path)
        _, modified_members = verify_repair(args.input, staged_path, signature)
        if sha256(args.input) != checksum:
            raise ValueError("Source document changed during repair")
        return modified_members

    changed_members = []

    def stage(staged_path):
        changed_members.extend(save_and_verify(staged_path))

    atomic_output(args.output, stage)
    output = WordSource(args.output)
    result = {
        "schema_version": 1, "status": "repaired_copy", "output": args.output.name,
        "changes": changes, "deferred": deferred, "before": before, "after": audit(output),
        "preservation": {
            "input_sha256": checksum, "input_unchanged_at_validation": True,
            "changed_archive_members": changed_members,
            "unaltered_document_xml_excluding_supported_layout_properties": True,
            "all_other_package_member_payloads_identical": True,
        },
    }
    if args.render_dir is not None:
        result["render"] = {
            "before": render(source, args.render_dir / "before"),
            "after": render(output, args.render_dir / "after"),
        }
    write_json(args.report, result)
    return {"operation": "repair", "output": args.output.name, "report": args.report.name,
            "changes": len(changes), "deferred": len(deferred),
            **({"render": result["render"]} if "render" in result else {})}


def render_only(args):
    require_input(args.input, ".docx")
    return {"operation": "render", **render(WordSource(args.input), args.render_dir)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    for name, handler in (("create", create), ("audit", inspect), ("repair", repair), ("render", render_only)):
        command = commands.add_parser(name)
        command.add_argument("--input", type=Path, required=True)
        command.add_argument("--render-dir", type=Path, required=name == "render")
        if name in ("create", "repair"):
            command.add_argument("--output", type=Path, required=True)
        if name in ("audit", "repair"):
            command.add_argument("--report", type=Path, required=True)
        if name == "repair":
            command.add_argument("--header-table", type=int, action="append", default=[],
                help="Identify a 1-based body table whose first row is a confirmed header. Repeatable.")
            command.add_argument("--fit-table", type=int, action="append", default=[],
                help="Proportionally resize a 1-based, overwide simple fixed table. Repeatable.")
        command.set_defaults(handler=handler)
    args = parser.parse_args()
    try:
        if args.render_dir is not None:
            require_new(args.render_dir)
            used = [getattr(args, key, None) for key in ("output", "report")]
            if any(path and (args.render_dir.resolve() == path.resolve() or
                    args.render_dir.resolve() in path.resolve().parents) for path in used):
                raise ValueError("Render directory must be separate from the output and report paths")
        result = args.handler(args)
        print(json.dumps(result, ensure_ascii=False, allow_nan=False))
        if args.command == "render" and result["status"] not in ("rendered_pdf", "rendered_images"):
            return 2
    except (ValueError, OSError, KeyError, ImportError, BadZipFile, etree.LxmlError) as error:
        print(f"Word Design and Review: {error}", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
