from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps


ROOT = Path(__file__).resolve().parent
SOURCES = ROOT / "source-assets"
OUTPUT = ROOT / "scenes"
WIDTH, HEIGHT = 1920, 1080
GOLD = (246, 190, 45)
PALE_GOLD = (255, 225, 148)
WHITE = (255, 255, 255)
BLACK = (5, 6, 8)
FONT_DIR = Path("C:/Windows/Fonts")
FONT_REGULAR = FONT_DIR / "arial.ttf"
FONT_BOLD = FONT_DIR / "arialbd.ttf"


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(FONT_BOLD if bold else FONT_REGULAR), size)


def load(name: str) -> Image.Image:
    return Image.open(SOURCES / name).convert("RGB")


def cover(image: Image.Image, size: tuple[int, int]) -> Image.Image:
    return ImageOps.fit(image, size, method=Image.Resampling.LANCZOS)


def darken(image: Image.Image, opacity: int = 105) -> Image.Image:
    overlay = Image.new("RGBA", image.size, (0, 0, 0, opacity))
    return Image.alpha_composite(image.convert("RGBA"), overlay).convert("RGB")


def add_brand_label(draw: ImageDraw.ImageDraw) -> None:
    draw.rounded_rectangle((92, 70, 635, 122), radius=20, fill=(0, 0, 0, 155), outline=GOLD, width=2)
    draw.text((118, 82), "SUCU MEDIA GROUP  |  BUSINESS SPOTLIGHT", font=font(23, True), fill=PALE_GOLD)


def add_business_title(image: Image.Image, title: str, support: str) -> Image.Image:
    result = darken(image, 95)
    draw = ImageDraw.Draw(result, "RGBA")
    add_brand_label(draw)
    draw.rounded_rectangle((90, 690, 1830, 965), radius=26, fill=(0, 0, 0, 180))
    draw.rectangle((90, 690, 102, 965), fill=GOLD)
    draw.text((145, 735), title, font=font(72, True), fill=GOLD)
    draw.text((150, 835), support, font=font(42), fill=WHITE)
    return result


def make_intro() -> Image.Image:
    image = cover(load("sucu-media-group-logo.png"), (WIDTH, HEIGHT))
    image = darken(image, 28)
    draw = ImageDraw.Draw(image, "RGBA")
    draw.rounded_rectangle((490, 85, 1430, 205), radius=24, fill=(0, 0, 0, 168), outline=GOLD, width=2)
    draw.text((960, 145), "MORE THAN RADIO...", font=font(65, True), fill=GOLD, anchor="mm")
    return image


def make_radio() -> Image.Image:
    return add_business_title(cover(load("radio-on-air.jpg"), (WIDTH, HEIGHT)), "SUCU RADIO SA", "THE HOME OF DREAMERS")


def make_tour() -> Image.Image:
    left = cover(load("tour-vic-falls-bridge.jpg"), (WIDTH // 2, HEIGHT))
    right = cover(load("hello-africa-wildlife.jpg"), (WIDTH // 2, HEIGHT))
    image = Image.new("RGB", (WIDTH, HEIGHT))
    image.paste(left, (0, 0))
    image.paste(right, (WIDTH // 2, 0))
    return add_business_title(image, "HELLO AFRICA TOUR", "DISCOVER. EXPLORE. EXPERIENCE.")


def make_agriculture_illustration() -> Image.Image:
    image = Image.new("RGB", (WIDTH, HEIGHT))
    draw = ImageDraw.Draw(image)
    for y in range(HEIGHT):
        blend = y / HEIGHT
        top = (21, 33, 39)
        bottom = (188, 132, 47)
        color = tuple(int(top[i] * (1 - blend) + bottom[i] * blend) for i in range(3))
        draw.line((0, y, WIDTH, y), fill=color)

    draw.ellipse((1370, 125, 1615, 370), fill=(255, 219, 133), outline=PALE_GOLD, width=4)
    draw.polygon([(0, 515), (430, 380), (865, 520), (1290, 375), (1920, 510), (1920, 1080), (0, 1080)], fill=(37, 91, 48))
    draw.polygon([(0, 650), (470, 470), (950, 650), (1410, 455), (1920, 635), (1920, 1080), (0, 1080)], fill=(53, 121, 55))
    draw.polygon([(0, 770), (420, 590), (860, 760), (1325, 570), (1920, 760), (1920, 1080), (0, 1080)], fill=(91, 145, 51))
    draw.polygon([(0, 900), (430, 715), (900, 875), (1400, 690), (1920, 900), (1920, 1080), (0, 1080)], fill=(135, 157, 56))

    horizon = (960, 480)
    for x in range(-600, WIDTH + 800, 115):
        draw.line((horizon[0], horizon[1], x, HEIGHT), fill=(231, 190, 74), width=4)
    for y in range(640, 1080, 95):
        draw.arc((-250, y - 230, WIDTH + 250, y + 330), 195, 345, fill=(190, 177, 69), width=3)

    layer = image.convert("RGBA")
    overlay = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    overlay_draw = ImageDraw.Draw(overlay)
    overlay_draw.rectangle((0, 0, 930, HEIGHT), fill=(0, 0, 0, 128))
    image = Image.alpha_composite(layer, overlay).convert("RGB")
    draw = ImageDraw.Draw(image, "RGBA")
    add_brand_label(draw)
    draw.rounded_rectangle((90, 690, 1160, 965), radius=26, fill=(0, 0, 0, 180))
    draw.rectangle((90, 690, 102, 965), fill=GOLD)
    draw.text((145, 735), "SUCU AGRILINK", font=font(72, True), fill=GOLD)
    draw.text((150, 835), "GROWING OPPORTUNITIES.", font=font(42), fill=WHITE)
    draw.rounded_rectangle((1610, 1010, 1840, 1055), radius=14, fill=(0, 0, 0, 170))
    draw.text((1725, 1033), "ILLUSTRATIVE ARTWORK", font=font(18, True), fill=PALE_GOLD, anchor="mm")
    return image


def make_essence() -> Image.Image:
    image = Image.new("RGB", (WIDTH, HEIGHT))
    draw = ImageDraw.Draw(image)
    for x in range(WIDTH):
        blend = x / WIDTH
        color = tuple(int(BLACK[i] * (1 - blend) + (74, 47, 21)[i] * blend) for i in range(3))
        draw.line((x, 0, x, HEIGHT), fill=color)

    draw.ellipse((910, 180, 1610, 880), outline=(222, 164, 64, 46), width=3)
    draw.ellipse((1000, 270, 1530, 800), outline=(255, 221, 151, 34), width=2)
    portrait = cover(load("campaign-gold-portrait.jpg"), (470, 705))
    image.paste(portrait, (1330, 185))
    draw = ImageDraw.Draw(image, "RGBA")
    draw.rounded_rectangle((1315, 170, 1815, 905), radius=24, outline=GOLD, width=5)
    draw.rounded_rectangle((90, 70, 635, 122), radius=20, fill=(0, 0, 0, 155), outline=GOLD, width=2)
    draw.text((118, 82), "SUCU MEDIA GROUP  |  BUSINESS SPOTLIGHT", font=font(23, True), fill=PALE_GOLD)
    draw.text((110, 345), "SUCU ESSENCE", font=font(72, True), fill=GOLD)
    draw.text((115, 450), "A TOUCH OF EXCELLENCE.", font=font(42), fill=WHITE)
    draw.line((115, 540, 690, 540), fill=GOLD, width=4)
    draw.text((115, 580), "INSPIRED BY THE AFRICAN MOON", font=font(27, True), fill=PALE_GOLD)
    return image


def make_finale() -> Image.Image:
    image = Image.new("RGB", (WIDTH, HEIGHT), BLACK)
    draw = ImageDraw.Draw(image, "RGBA")
    draw.ellipse((510, -430, 1410, 470), outline=(222, 164, 64, 50), width=3)
    logo = cover(load("sucu-media-group-logo.png"), (500, 281))
    image.paste(logo, (710, 18))
    draw = ImageDraw.Draw(image, "RGBA")
    draw.text((WIDTH // 2, 330), "FOUR BRANDS. ONE VISION.", font=font(62, True), fill=GOLD, anchor="mm")
    brands = [
        ("SUCU RADIO SA", (240, 430, 890, 570)),
        ("HELLO AFRICA TOUR", (1030, 430, 1680, 570)),
        ("SUCU AGRILINK", (240, 605, 890, 745)),
        ("SUCU ESSENCE", (1030, 605, 1680, 745)),
    ]
    for label, box in brands:
        draw.rounded_rectangle(box, radius=22, fill=(29, 27, 24, 235), outline=GOLD, width=3)
        draw.text(((box[0] + box[2]) // 2, (box[1] + box[3]) // 2), label, font=font(34, True), fill=WHITE, anchor="mm")
    draw.text((WIDTH // 2, 835), "POWERING VOICES. CONNECTING COMMUNITIES.", font=font(37, True), fill=PALE_GOLD, anchor="mm")
    draw.text((WIDTH // 2, 890), "CHANGING LIVES.", font=font(37, True), fill=PALE_GOLD, anchor="mm")
    draw.text((WIDTH // 2, 1010), "sucumediagroup.co.za", font=font(30, True), fill=GOLD, anchor="mm")
    return image


def main() -> None:
    OUTPUT.mkdir(parents=True, exist_ok=True)
    scenes = [
        ("scene-01-introduction.png", make_intro()),
        ("scene-02-sucu-radio-sa.png", make_radio()),
        ("scene-03-hello-africa-tour.png", make_tour()),
        ("scene-04-sucu-agrilink-illustration.png", make_agriculture_illustration()),
        ("scene-05-sucu-essence.png", make_essence()),
        ("scene-06-four-brands-one-vision.png", make_finale()),
    ]
    for filename, image in scenes:
        image.save(OUTPUT / filename, format="PNG", optimize=True)

    cell_width, cell_height = 640, 360
    contact_sheet = Image.new("RGB", (cell_width * 3, cell_height * 2), BLACK)
    for index, (filename, _) in enumerate(scenes):
        thumbnail = Image.open(OUTPUT / filename).resize((cell_width, cell_height), Image.Resampling.LANCZOS)
        contact_sheet.paste(thumbnail, ((index % 3) * cell_width, (index // 3) * cell_height))
    contact_sheet.save(OUTPUT / "storyboard-contact-sheet.jpg", quality=90, optimize=True)


if __name__ == "__main__":
    main()
