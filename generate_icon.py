from PIL import Image, ImageDraw
import math
import os

OUTPUT_DIR = r"C:\Users\USER-PC\Desktop\appintoss-project\app-logos"
SIZE = 512
CORNER_RADIUS = 110


def create_rounded_mask(size, radius):
    mask = Image.new('L', (size, size), 0)
    draw = ImageDraw.Draw(mask)
    draw.rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=255)
    return mask


def draw_gradient(draw, size, color_top, color_bottom):
    for y in range(size):
        ratio = y / size
        r = int(color_top[0] + (color_bottom[0] - color_top[0]) * ratio)
        g = int(color_top[1] + (color_bottom[1] - color_top[1]) * ratio)
        b = int(color_top[2] + (color_bottom[2] - color_top[2]) * ratio)
        draw.line([(0, y), (size, y)], fill=(r, g, b))


def create_reaction_test_icon():
    """번개손: clean bold lightning bolt on deep purple."""
    bg = Image.new('RGB', (SIZE, SIZE))
    bg_draw = ImageDraw.Draw(bg)
    # Deep purple → bright purple gradient
    draw_gradient(bg_draw, SIZE, (38, 8, 110), (124, 58, 237))

    bg_img = Image.new('RGBA', (SIZE, SIZE))
    bg_img.paste(bg, (0, 0))
    draw = ImageDraw.Draw(bg_img)

    # === Bold Lightning Bolt (solid white, no inner highlight) ===
    # Z-shaped classic bolt, wider and bolder
    bolt = [
        (300, 50),     # top-right
        (160, 250),    # left mid
        (240, 250),    # notch left
        (185, 465),    # bottom-left
        (360, 215),    # right mid
        (278, 215),    # notch right
    ]

    # Drop shadow
    shadow = [(x + 6, y + 6) for x, y in bolt]
    draw.polygon(shadow, fill=(20, 0, 60, 90))

    # Main bolt (solid white)
    draw.polygon(bolt, fill=(255, 255, 255, 255))

    # === Tiny sparkles scattered on background ===
    sparkles = [
        (85, 120, 4), (420, 100, 3), (70, 300, 3),
        (445, 280, 4), (400, 420, 3), (105, 440, 3),
        (350, 50, 3), (60, 200, 3), (455, 380, 3),
    ]
    for sx, sy, sr in sparkles:
        draw.line([(sx - sr, sy), (sx + sr, sy)], fill=(255, 255, 255, 90), width=1)
        draw.line([(sx, sy - sr), (sx, sy + sr)], fill=(255, 255, 255, 90), width=1)

    # No rounded mask — platform handles corner rounding
    path_512 = os.path.join(OUTPUT_DIR, "reaction-test.png")
    bg_img.save(path_512)
    print(f"OK: {path_512}")

    output_600 = bg_img.resize((600, 600), Image.LANCZOS)
    path_600 = os.path.join(OUTPUT_DIR, "reaction-test-600.png")
    output_600.save(path_600)
    print(f"OK: {path_600}")


create_reaction_test_icon()
