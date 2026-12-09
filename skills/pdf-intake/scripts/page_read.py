"""Read positioned native and OCR text from one physical PDF page."""
from dataclasses import dataclass, field
import math


@dataclass(frozen=True)
class Word:
    text: str
    x0: float
    x1: float
    top: float
    bottom: float
    score: float | None = None


@dataclass
class PageRead:
    page: int
    text_lines: list[list[Word]] = field(default_factory=list)
    ocr_lines: list[list[Word]] = field(default_factory=list)
    ocr_attempted: bool = False
    issues: list[tuple[str, str]] = field(default_factory=list)

    @property
    def method(self):
        if self.text_lines and self.ocr_attempted:
            return "PDF text + OCR"
        if self.ocr_attempted:
            return "OCR"
        return "PDF text"


def rows(words):
    """Group tokens by their vertical centers, then read each row left to right."""
    current = []
    center = 0.0
    for word in sorted(words, key=lambda item: (item.top + item.bottom, item.x0)):
        midpoint = (word.top + word.bottom) / 2
        if current and abs(midpoint - center) > max(3, (word.bottom - word.top) * .28):
            yield sorted(current, key=lambda item: item.x0)
            current = []
        if not current:
            center = midpoint
        current.append(word)
    if current:
        yield sorted(current, key=lambda item: item.x0)


def image_covers_page(page):
    physical_area = max(page.width * page.height, 1)
    image_area = sum(
        max(0, min(image["x1"], page.bbox[2]) - max(image["x0"], page.bbox[0]))
        * max(0, min(image["bottom"], page.bbox[3]) - max(image["top"], page.bbox[1]))
        for image in page.images
    )
    return image_area >= physical_area * .2


def read_ocr(page, language, threshold, result):
    try:
        import pytesseract
    except ImportError:
        result.issues.append(("OCR unavailable", "The pytesseract package is unavailable."))
        return

    resolution = min(280, max(1, int(3000 * 72 / max(page.width, page.height))))
    try:
        image = page.to_image(resolution=resolution, antialias=True).original
    except Exception as error:
        result.issues.append(("Page rasterization failed", type(error).__name__))
        return

    try:
        data = pytesseract.image_to_data(
            image, lang=language, config="--psm 11",
            output_type=pytesseract.Output.DICT, timeout=20,
        )
    except pytesseract.TesseractNotFoundError:
        result.issues.append(("OCR unavailable", "The Tesseract command is unavailable."))
        return
    except pytesseract.TesseractError:
        result.issues.append(("OCR failed", "Check the selected language data and page quality."))
        return
    except (OSError, RuntimeError) as error:
        result.issues.append(("OCR failed", type(error).__name__))
        return

    sx, sy = page.width / image.width, page.height / image.height
    words = []
    for i, token in enumerate(data["text"]):
        if not token.strip():
            continue
        score = float(data["conf"][i])
        score = score if math.isfinite(score) and 0 <= score <= 100 else None
        x, y = data["left"][i], data["top"][i]
        words.append(Word(token, x * sx, (x + data["width"][i]) * sx, y * sy,
                          (y + data["height"][i]) * sy, score))
    result.ocr_lines = list(rows(words))
    if not words:
        issue = "OCR found no readable text" if result.text_lines else "Blank or unreadable page"
        result.issues.append((issue, "Inspect the physical page to distinguish an intentional blank from unreadable content."))
        return
    low = sum(word.score is None or word.score < threshold for word in words)
    if low:
        result.issues.append((
            "Low OCR text on page",
            f"{low} of {len(words)} recognized words scored below {threshold:g} or had no score. Inspect important content on this page.",
        ))


def read_page(page, language, threshold, force_ocr):
    result = PageRead(page.page_number)
    try:
        if any(str(annotation["data"].get("Subtype")) in {"/'Redact'", "/Redact"} for annotation in page.annots or []):
            result.issues.append(("Redaction annotation", "Use an approved final copy with redactions applied before intake."))
            return result
        native = [
            Word(item["text"], item["x0"], item["x1"], item["top"], item["bottom"])
            for item in page.extract_words()
        ]
        result.text_lines = list(rows(native))
        sparse = sum(any(character.isalnum() for character in word.text) for word in native) < 10
        use_ocr = force_ocr or not native or image_covers_page(page) or (sparse and bool(page.images))
    except Exception as error:
        result.issues.append(("PDF text inspection failed", type(error).__name__))
        use_ocr = True
    if use_ocr:
        result.ocr_attempted = True
        read_ocr(page, language, threshold, result)
    return result
