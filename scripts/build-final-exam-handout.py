#!/usr/bin/env python3
"""Build the landscape product-card handout from src/lib/final-exam-products.ts."""

import re
from io import BytesIO
from pathlib import Path

from PIL import Image as PILImage
from reportlab.lib.colors import HexColor, white
from reportlab.lib.pagesizes import letter, landscape
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph, Table, TableStyle

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src" / "lib" / "final-exam-products.ts"
IMAGES = ROOT / "public" / "images" / "final-exam"
OUTPUT = ROOT / "public" / "documents" / "final-exam-product-cards.pdf"

LABELS = [
    "Purpose",
    "Purchasers and users",
    "What it senses",
    "What it learns",
    "How it responds",
    "Power and connectivity",
    "Data and records",
]

PAGE = landscape(letter)
PAGE_WIDTH, PAGE_HEIGHT = PAGE
MARGIN = 22
GUTTER = 14
PRINT_DPI = 150

INK = HexColor("#1f2937")
MUTED = HexColor("#6b7280")
LINE = HexColor("#e5e7eb")
LABEL_BG = HexColor("#f3f4f6")


def unescape(value: str) -> str:
    return value.replace("\\'", "'").replace('\\"', '"')


def quoted_strings(block: str) -> list[str]:
    return [unescape(match) for match in re.findall(r"'((?:\\'|[^'])*)'", block)]


def load_products() -> tuple[str, list[dict]]:
    source = SOURCE.read_text()
    disclaimer_match = re.search(
        r"PRODUCT_DISCLAIMER\s*=\s*'((?:\\'|[^'])*)'",
        source,
    )
    if not disclaimer_match:
        raise SystemExit("Could not find PRODUCT_DISCLAIMER")
    disclaimer = unescape(disclaimer_match.group(1))

    products = []
    pattern = re.compile(
        r"product\(\s*'((?:\\'|[^'])*)'\s*,\s*'((?:\\'|[^'])*)'\s*,\s*'((?:\\'|[^'])*)'\s*,\s*\[(.*?)\]\s*\)",
        re.S,
    )
    for match in pattern.finditer(source):
        texts = quoted_strings(match.group(4))
        if len(texts) != len(LABELS):
            raise SystemExit(f"{match.group(2)} has {len(texts)} fields, expected {len(LABELS)}")
        products.append(
            {
                "name": unescape(match.group(2)),
                "image": unescape(match.group(3)),
                "texts": texts,
            }
        )
    if len(products) != 18:
        raise SystemExit(f"Expected 18 products, found {len(products)}")
    return disclaimer, products


def xml_escape(value: str) -> str:
    return value.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def italic_markup(value: str) -> str:
    parts = re.split(r"(\*\*[^*]+\*\*)", value)
    rendered = []
    for part in parts:
        if part.startswith("**") and part.endswith("**"):
            rendered.append(f"<i>{xml_escape(part[2:-2])}</i>")
        else:
            rendered.append(xml_escape(part))
    return "".join(rendered)


def styles() -> dict[str, ParagraphStyle]:
    return {
        "title": ParagraphStyle(
            "ProductTitle",
            fontName="Times-Bold",
            fontSize=18,
            leading=22,
            textColor=INK,
            spaceAfter=0,
        ),
        "label": ParagraphStyle(
            "FieldLabel",
            fontName="Times-Bold",
            fontSize=9,
            leading=12,
            textColor=INK,
        ),
        "body": ParagraphStyle(
            "FieldBody",
            fontName="Times-Roman",
            fontSize=9.5,
            leading=12.5,
            textColor=INK,
        ),
        "disclaimer": ParagraphStyle(
            "Disclaimer",
            fontName="Times-Italic",
            fontSize=8,
            leading=10.5,
            textColor=MUTED,
        ),
    }


def prepared_image(path: Path, max_width_pt: float, max_height_pt: float) -> ImageReader:
    """Resize to print resolution and embed as JPEG instead of the source PNG."""
    with PILImage.open(path) as image:
        image = image.convert("RGB")
        max_pixels = (
            int(max_width_pt / 72 * PRINT_DPI),
            int(max_height_pt / 72 * PRINT_DPI),
        )
        image.thumbnail(max_pixels, PILImage.Resampling.LANCZOS)
        buffer = BytesIO()
        image.save(buffer, format="JPEG", quality=80, optimize=True)
        buffer.seek(0)
        return ImageReader(buffer)


def draw_product(pdf: canvas.Canvas, product: dict, disclaimer: str, style: dict[str, ParagraphStyle]) -> None:
    image_path = IMAGES / product["image"]
    if not image_path.exists():
        raise SystemExit(f"Missing image: {image_path}")

    mid = PAGE_WIDTH / 2
    image_box_width = mid - MARGIN - GUTTER
    image_box_height = PAGE_HEIGHT - (MARGIN * 2)
    pixel_width, pixel_height = 1122, 1402
    scale = min(image_box_width / pixel_width, image_box_height / pixel_height)
    drawn_width = pixel_width * scale
    drawn_height = pixel_height * scale
    image_x = MARGIN + (image_box_width - drawn_width) / 2
    image_y = MARGIN + (image_box_height - drawn_height) / 2
    pdf.drawImage(
        prepared_image(image_path, image_box_width, image_box_height),
        image_x,
        image_y,
        width=drawn_width,
        height=drawn_height,
        preserveAspectRatio=True,
        anchor="c",
        mask="auto",
    )

    pdf.setStrokeColor(LINE)
    pdf.setLineWidth(0.6)
    pdf.line(mid, MARGIN, mid, PAGE_HEIGHT - MARGIN)

    content_width = PAGE_WIDTH - mid - GUTTER - MARGIN
    content_x = mid + GUTTER
    cursor = PAGE_HEIGHT - MARGIN

    title = Paragraph(xml_escape(product["name"]), style["title"])
    _, title_height = title.wrap(content_width, 40)
    cursor -= title_height
    title.drawOn(pdf, content_x, cursor)
    cursor -= 12

    rows = [
        [
            Paragraph(xml_escape(label), style["label"]),
            Paragraph(italic_markup(text), style["body"]),
        ]
        for label, text in zip(LABELS, product["texts"])
    ]
    label_width = 108
    table = Table(rows, colWidths=[label_width, content_width - label_width])
    table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (0, -1), LABEL_BG),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 6),
                ("RIGHTPADDING", (0, 0), (-1, -1), 6),
                ("TOPPADDING", (0, 0), (-1, -1), 5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
                ("GRID", (0, 0), (-1, -1), 0.4, LINE),
                ("BACKGROUND", (1, 0), (1, -1), white),
            ]
        )
    )
    _, table_height = table.wrap(content_width, cursor - MARGIN)
    cursor -= table_height
    if cursor < MARGIN + 36:
        raise SystemExit(f"{product['name']} table overflows the page")
    table.drawOn(pdf, content_x, cursor)

    note = Paragraph(xml_escape(disclaimer), style["disclaimer"])
    _, note_height = note.wrap(content_width, 40)
    note.drawOn(pdf, content_x, cursor - 10 - note_height)
    pdf.showPage()


def main() -> None:
    disclaimer, products = load_products()
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    pdf = canvas.Canvas(str(OUTPUT), pagesize=PAGE)
    pdf.setTitle("Final exam product cards")
    style = styles()
    for product in products:
        draw_product(pdf, product, disclaimer, style)
    pdf.save()
    print(f"Wrote {OUTPUT} ({len(products)} pages)")


if __name__ == "__main__":
    main()
