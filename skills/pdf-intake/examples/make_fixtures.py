"""Generate fictional digital-text, scan-only, and mixed PDF intake fixtures."""
from argparse import ArgumentParser
from io import BytesIO
from pathlib import Path

import pdfplumber
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen.canvas import Canvas

LETTER = (612, 792)


def raster_sample(lines):
    vector = BytesIO()
    canvas = Canvas(vector, pagesize=LETTER, invariant=True)
    canvas.setFillColorRGB(.07, .1, .15)
    canvas.setFont("Helvetica", 19)
    for i, line in enumerate(lines):
        canvas.drawString(48, 722 - i * 38, line)
    canvas.showPage()
    canvas.save()
    vector.seek(0)
    with pdfplumber.open(vector) as pdf:
        image = pdf.pages[0].to_image(resolution=200, antialias=True).original
    return ImageReader(image)


def make_text_sample(folder):
    pdf = Canvas(str(folder / "fictional-text-intake.pdf"), pagesize=LETTER, invariant=True)
    pdf.setTitle("Fictional service intake, digital text")
    lines = (
        "FICTIONAL SERVICE INTAKE", "Case ID: 000817", "Request title: =SUM(10,20)",
        "Received: 2026-12-02", "Units: 8", "Status: Ready",
    )
    for i, line in enumerate(lines):
        pdf.drawString(68, 720 - i * 30, line)
    pdf.drawString(365, 570, "Room: Oak")
    pdf.showPage()
    pdf.drawString(68, 720, "FICTIONAL QA ADDENDUM")
    pdf.drawString(68, 685, "Status: On hold")
    pdf.drawString(68, 650, "Reference code: TEXT-915")
    pdf.showPage()
    pdf.save()


def make_scan_sample(folder):
    pdf = Canvas(str(folder / "fictional-scan-intake.pdf"), pagesize=LETTER, invariant=True)
    pdf.setTitle("Fictional service intake, scan and mixed pages")
    scan = raster_sample((
        "FICTIONAL SERVICE INTAKE", "Case number: 003246", "Request title: Supply cart",
        "Received: 2026-12-03", "Units: 12", "Status: Ready", "Reference code:",
    ))
    pdf.drawImage(scan, 0, 0, width=612, height=792)
    pdf.showPage()
    addendum = raster_sample(("FICTIONAL ROOM ADDENDUM", "Room: Birch"))
    pdf.drawImage(addendum, 25, 170, width=562, height=575)
    pdf.drawString(68, 748, "DIGITAL ANNOTATION FOR THE SCANNED ADDENDUM")
    pdf.drawString(68, 92, "Digitally appended note: supplied by a fictional service desk.")
    pdf.showPage()
    pdf.showPage()
    pdf.save()


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--output-dir", required=True, type=Path)
    args = parser.parse_args()
    try:
        args.output_dir.mkdir()
        make_text_sample(args.output_dir)
        make_scan_sample(args.output_dir)
    except (OSError, ValueError) as error:
        parser.exit(2, f"Could not create the fictional samples: {error}\n")
    print("Created fictional-text-intake.pdf and fictional-scan-intake.pdf.")


if __name__ == "__main__":
    main()
