"""Create, audit, conservatively repair or render an editable PowerPoint file."""

import argparse
from collections import Counter
from hashlib import sha256
import json
import os
from pathlib import Path
import shutil
import subprocess
from render_tools import trusted_tool
import sys
import tempfile
import xml.etree.ElementTree as ElementTree
import zipfile

from lxml import etree
from pptx import Presentation
from pptx.enum.shapes import MSO_SHAPE_TYPE
from pptx.enum.text import MSO_AUTO_SIZE
from pptx.util import Pt

from deck_audit import Box, PROFILES, audit_deck, inventory, pt
from deck_creation import create_deck
from render_evidence import inspect_rendered_text, page_summaries, read_pdf


SKILL_VERSION = "1.1.0"
PML = "http://schemas.openxmlformats.org/presentationml/2006/main"
DML = "http://schemas.openxmlformats.org/drawingml/2006/main"


def write_artifact(destination, writer):
    """Finish a file beside its destination, then move it into place."""
    destination.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=destination.parent) as work:
        temporary = Path(work) / destination.name
        writer(temporary)
        os.link(temporary, destination)


def write_json(destination, contents):
    write_artifact(destination, lambda path: path.write_text(
        json.dumps(contents, indent=2, ensure_ascii=False, allow_nan=False) + "\n", encoding="utf-8"
    ))


def find_program(*names):
    return next((path for name in names if (path := trusted_tool(name))), None)


def file_identity(path):
    digest = sha256()
    with path.open("rb") as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(block)
    return {"filename": path.name, "sha256": digest.hexdigest()}


def execution_record(command, source, artifact):
    return {"skill": "powerpoint-design-and-review", "skill_version": SKILL_VERSION,
            "operation": command, "input": source, "deck": file_identity(artifact),
            "authoring_path": "bundled_builder" if command == "create" else "not_established"}


def render_blocker(presentation):
    """Avoid loading linked or active Office content in the preview renderer."""
    active_markers = ("vbaproject", "activex", "oleobject", "/customui/", "macrosheet")
    active_relationships = {"oleobject", "activexcontrol", "control", "vbaproject", "vbadata"}
    with zipfile.ZipFile(presentation) as archive:
        for name in archive.namelist():
            if any(marker in name.lower() for marker in active_markers):
                return "The package contains macro, ActiveX, custom UI or OLE parts."
            if not name.endswith(".rels"):
                continue
            root = ElementTree.fromstring(archive.read(name))
            for relationship in root.findall("{*}Relationship"):
                kind = relationship.get("Type", "").rsplit("/", 1)[-1].lower()
                if kind in active_relationships:
                    return "The package contains an active Office relationship."
                if relationship.get("TargetMode", "").lower() == "external" and kind != "hyperlink":
                    return "The package references an external resource other than a clickable hyperlink."
    return None


def render_presentation(presentation, directory, slide_count, *, include_text=True):
    try:
        blocker = render_blocker(presentation)
    except (OSError, zipfile.BadZipFile, ElementTree.ParseError):
        blocker = "PowerPoint package relationships could not be inspected."
    if blocker:
        return {"status": "skipped", "detail": blocker}
    office = find_program("soffice", "libreoffice")
    poppler = find_program("pdftoppm")
    if not office or not poppler:
        return {"status": "unavailable", "detail": "LibreOffice and Poppler's pdftoppm are required to render."}
    try:
        with tempfile.TemporaryDirectory(prefix="powerpoint-render-") as work:
            work_dir = Path(work)
            pdf = work_dir / f"{presentation.stem}.pdf"
            profile = (work_dir / "lo-profile").as_uri()
            result = subprocess.run([office, f"-env:UserInstallation={profile}", "--headless",
                                     "--convert-to", "pdf", "--outdir", work, str(presentation.resolve())],
                                    shell=False, stdin=subprocess.DEVNULL, capture_output=True, text=True, check=False, timeout=120)
            if result.returncode or not pdf.is_file():
                return {"status": "failed", "detail": "LibreOffice did not produce a PDF."}
            result = subprocess.run([poppler, "-scale-to", "1440", "-png", str(pdf.resolve()), str(work_dir / "page")],
                                    shell=False, stdin=subprocess.DEVNULL, capture_output=True, text=True, check=False, timeout=120)
            images = sorted(work_dir.glob("page-*.png"), key=lambda path: int(path.stem.split("-")[-1]))
            if result.returncode or not images:
                return {"status": "failed", "detail": "Poppler did not produce slide images."}
            output_names = ["slides.pdf", *[f"slide-{index:02}.png" for index in range(1, len(images) + 1)]]
            directory.mkdir(parents=True, exist_ok=True)
            if any((directory / name).exists() or (directory / name).is_symlink() for name in output_names):
                return {"status": "failed", "detail": "Use a fresh render directory to avoid replacing previews."}
            materials = [pdf, *images]
            for source, name in zip(materials, output_names):
                write_artifact(directory / name, lambda destination: shutil.copyfile(source, destination))
            report = {"status": "rendered", "renderer": "LibreOffice + Poppler", "page_count": len(images),
                      "page_count_matches": len(images) == slide_count, "files": output_names,
                      "detail": "Inspect preview images. PDF text extraction and renderer pagination do not prove PowerPoint fidelity."}
            if include_text:
                pages, _ = read_pdf(pdf)
                report["pdf_text_evidence"] = page_summaries(pages)
            return report
    except (OSError, subprocess.SubprocessError, ValueError) as error:
        return {"status": "failed", "detail": f"Renderer could not complete ({type(error).__name__})."}


def attach_render(report, deck, pptx, directory, reference_pdf=None):
    report["render"] = (render_presentation(pptx, directory, report["slide_count"], include_text=False) if directory
                        else {"status": "not_requested"})
    render = report["render"]
    if reference_pdf:
        evidence = inspect_rendered_text(report, deck, reference_pdf, "supplied_pdf")
        evidence["file"] = file_identity(reference_pdf)
    elif render["status"] == "rendered":
        evidence = inspect_rendered_text(report, deck, directory / "slides.pdf", "local_preview")
        render["pdf_text_evidence"] = evidence.get("pdf_text_evidence", [])
    else:
        evidence = {"status": "unavailable", "reason": render["status"]}
    report["rendered_text_checks"] = evidence
    report["visual_inspection"] = "requires_separate_slide_review"
    return summarize(report)


def summarize(report):
    order = {"high": 0, "medium": 1, "low": 2}
    report["findings"].sort(key=lambda finding: (order[finding["severity"]], finding["slide"]))
    report["finding_counts"] = dict(sorted(Counter(row["code"] for row in report["findings"]).items()))
    return report


def eligible_movement(obj, page, objects, blocked):
    shape, box = obj.shape, obj.bounds
    if (shape.shape_type != MSO_SHAPE_TYPE.TEXT_BOX or obj.role not in {"text", "footer"}
            or box is None or box.area <= 0 or shape.rotation or shape.shape_id in blocked
            or shape.text_frame.auto_size not in (None, MSO_AUTO_SIZE.NONE)):
        return None
    if page.contains(box):
        return None
    target_x = min(max(5, box.x), page.w - box.w - 5)
    target_y = min(max(5, box.y), page.h - box.h - 5)
    target = Box(target_x, target_y, box.w, box.h)
    if not page.contains(target, epsilon=0) or max(abs(target_x - box.x), abs(target_y - box.y)) > 24:
        return None

    # Exempt a backplate only when it contains the box at both positions.
    for other in objects:
        if obj is other or other.bounds is None:
            continue
        bounds = other.bounds
        if (other.role == "decoration" and other.position < obj.position
                and bounds.contains(box, epsilon=0) and bounds.contains(target, epsilon=0)):
            continue
        if bounds.intersect(box).area > 1 or bounds.intersect(target).area > 1:
            return None
    return target


def slide_changes(deck, report):
    page = Box(0, 0, *report["slide_size_pt"])
    for index, slide in enumerate(deck.slides, start=1):
        if slide._element.xpath("./p:timing") or slide._element.get("show") in {"false", "0"}:
            continue
        objects = inventory(slide)
        blocked = {
            obj["id"] for finding in report["findings"] if finding["slide"] == index
            and finding["code"] == "TEXT_FIT_RISK" for obj in finding["objects"]
        }
        selected = []
        for obj in objects:
            target = eligible_movement(obj, page, objects, blocked)
            if target is None:
                continue
            if any(existing.intersect(target).area > 1 for _, _, existing, _ in selected):
                continue
            position = obj.shape._element.xpath("./p:spPr/a:xfrm/a:off")
            if not position:
                continue
            selected.append((index, obj, target, str(slide.part.partname).lstrip("/")))
        yield from selected


def repair_file(source, output, deck, before):
    changes = list(slide_changes(deck, before))
    parts = {}
    manifest = []
    with zipfile.ZipFile(source) as archive:
        signed = any(name.lower().lstrip("/").startswith("_xmlsignatures/") for name in archive.namelist())
        if signed:
            changes = []
        for slide, obj, target, part in changes:
            if part not in parts:
                parser = etree.XMLParser(resolve_entities=False, no_network=True)
                parts[part] = etree.fromstring(archive.read(part), parser)
            root = parts[part]
            shapes = root.xpath(
                "./p:cSld/p:spTree/p:sp[p:nvSpPr/p:cNvPr/@id=$shape_id]/p:spPr/a:xfrm/a:off",
                namespaces={"p": PML, "a": DML}, shape_id=str(obj.shape.shape_id)
            )
            if len(shapes) != 1:
                continue
            shapes[0].set("x", str(Pt(target.x)))
            shapes[0].set("y", str(Pt(target.y)))
            manifest.append({"slide": slide, "id": obj.shape.shape_id, "name": obj.shape.name,
                             "action": "move_isolated_text_box", "before_pt": obj.bounds.as_list(),
                             "after_pt": target.as_list()})
        if manifest:
            def patch(destination):
                with zipfile.ZipFile(destination, "w") as repaired:
                    repaired.comment = archive.comment
                    for item in archive.infolist():
                        data = (etree.tostring(parts[item.filename], encoding="UTF-8",
                                               xml_declaration=True, standalone=True)
                                if item.filename in parts else archive.read(item))
                        repaired.writestr(item, data)

            write_artifact(output, patch)
        else:
            write_artifact(output, lambda destination: shutil.copyfile(source, destination))
    return manifest, signed


def validate_paths(args):
    paths = [args.input]
    if hasattr(args, "output") and args.output is not None:
        paths.append(args.output)
    if hasattr(args, "report") and args.report is not None:
        paths.append(args.report)
    if args.input.suffix.lower() != (".json" if args.command == "create" else ".pptx"):
        raise ValueError("create requires a JSON input. Office operations require a .pptx file.")
    if getattr(args, "output", None) and args.output.suffix.lower() != ".pptx":
        raise ValueError("output must use the .pptx extension")
    if getattr(args, "report", None) and args.report.suffix.lower() != ".json":
        raise ValueError("report must use the .json extension")
    reference_pdf = getattr(args, "reference_pdf", None)
    if reference_pdf and (reference_pdf.suffix.lower() != ".pdf" or not reference_pdf.is_file()
                          or reference_pdf in paths or args.render_dir is not None):
        raise ValueError("provide a separate existing PDF, without --render-dir")
    if len(set(paths)) != len(paths):
        raise ValueError("input, output and report must use distinct paths")
    if any(path.exists() or path.is_symlink() for path in paths[1:]):
        raise ValueError("choose fresh output and report files")
    for outer in paths:
        if any(other.is_relative_to(outer) for other in paths if other != outer):
            raise ValueError("input, output and report cannot be nested within one another")
    if args.render_dir is not None and any(
        path.is_relative_to(args.render_dir) or args.render_dir.is_relative_to(path) for path in paths
    ):
        raise ValueError("use a render subdirectory that does not contain inputs or other outputs")


def make_parser():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)

    def path(value):
        return Path(value).expanduser().resolve()

    definitions = {
        "create": "Build a native editable PowerPoint deck from a JSON plan.",
        "audit": "Inspect an existing PPTX and write findings as JSON.",
        "repair": "Copy the deck and move only eligible isolated off-slide text boxes.",
        "render": "Render a PPTX to a PDF and slide images via LibreOffice and Poppler.",
    }
    for command, description in definitions.items():
        operation = commands.add_parser(command, help=description, description=description)
        operation.add_argument("--input", type=path, required=True)
        operation.add_argument("--render-dir", type=path, required=command == "render")
        if command in {"create", "repair"}:
            operation.add_argument("--output", type=path, required=True)
        if command != "render":
            operation.add_argument("--report", type=path, required=command != "create")
            operation.add_argument("--profile", choices=PROFILES)
        if command == "audit":
            operation.add_argument("--reference-pdf", type=path,
                                   help="Inspect text in a PDF exported from this same deck.")
    return parser


def main(argv=None):
    parser = make_parser()
    args = parser.parse_args(argv)
    try:
        validate_paths(args)
        input_identity = file_identity(args.input)
        if args.command == "create":
            model = json.loads(args.input.read_text(encoding="utf-8"))
            if not isinstance(model, dict):
                raise ValueError("the presentation plan must be a JSON object")
            profile = args.profile or model.get("profile", "general")
            if profile not in PROFILES:
                raise ValueError(f"profile must be one of {', '.join(PROFILES)}")
            deck = create_deck(model, args.input.parent)
            write_artifact(args.output, lambda destination: deck.save(str(destination)))
            if args.report or args.render_dir:
                saved = Presentation(str(args.output))
                report = attach_render(audit_deck(saved, profile), saved, args.output, args.render_dir)
                report["execution"] = execution_record(args.command, input_identity, args.output)
                if args.report:
                    write_json(args.report, report)
                else:
                    print(json.dumps(report["render"]))
            return 0

        deck = Presentation(str(args.input))
        if args.command == "render":
            result = render_presentation(args.input, args.render_dir, len(deck.slides))
            result["execution"] = execution_record(args.command, input_identity, args.input)
            print(json.dumps(result))
            return 0 if result["status"] == "rendered" else 1

        profile = args.profile or "general"
        report = audit_deck(deck, profile)
        artifact = args.input
        if args.command == "repair":
            # Reopen the output so the post-repair audit reflects the saved file.
            actions, signed = repair_file(args.input, args.output, deck, report)
            artifact = args.output
            saved = Presentation(str(artifact))
            after = audit_deck(saved, profile)
            after["repair"] = {"actions": actions, "signed_input_copied_without_edits": signed,
                               "before_finding_counts": summarize(report)["finding_counts"]}
            report = attach_render(after, saved, artifact, args.render_dir)
        else:
            report = attach_render(report, deck, artifact, args.render_dir, args.reference_pdf)
        report["execution"] = execution_record(args.command, input_identity, artifact)
        write_json(args.report, report)
        return 0
    except (OSError, ValueError, TypeError, AttributeError, KeyError, zipfile.BadZipFile) as error:
        print(f"PowerPoint operation failed: {error}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
