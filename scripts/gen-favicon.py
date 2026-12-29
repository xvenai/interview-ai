# -*- coding: utf-8 -*-
"""生成站点图标 public/favicon.ico（对应 4.10 打包发布 · 1.网站图标）
品牌色与 App.vue 中 --van-primary-color 保持一致：#fa6d1d
用法: python scripts/gen-favicon.py
"""
import os
import sys

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "favicon.ico")
BRAND = (250, 109, 29, 255)  # #fa6d1d
SIZE = 256
GLYPH = "面"

FONT_CANDIDATES = [
    r"C:\Windows\Fonts\msyh.ttc",
    r"C:\Windows\Fonts\msyhbd.ttc",
    r"C:\Windows\Fonts\simhei.ttf",
    r"C:\Windows\Fonts\simsun.ttc",
]


def load_font(px: int):
    for p in FONT_CANDIDATES:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, px)
            except OSError:
                continue
    return ImageFont.load_default()


def rounded_mask(size: int, radius: int) -> Image.Image:
    m = Image.new("L", (size, size), 0)
    d = ImageDraw.Draw(m)
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=255)
    return m


def build() -> Image.Image:
    img = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    layer = Image.new("RGBA", (SIZE, SIZE), BRAND)
    img.paste(layer, (0, 0), rounded_mask(SIZE, SIZE // 5))

    draw = ImageDraw.Draw(img)
    font = load_font(int(SIZE * 0.62))
    bbox = draw.textbbox((0, 0), GLYPH, font=font)
    w, h = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text(
        ((SIZE - w) / 2 - bbox[0], (SIZE - h) / 2 - bbox[1]),
        GLYPH,
        font=font,
        fill=(255, 255, 255, 255),
    )
    return img


def main() -> int:
    img = build()
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    # 多尺寸内嵌，浏览器 16/32 与桌面快捷方式 48/64 都清晰
    sizes = [16, 24, 32, 48, 64, 128, 256]
    img.save(OUT, format="ICO", sizes=[(s, s) for s in sizes])
    png = os.path.join(ROOT, "public", "favicon.png")
    img.save(png, format="PNG")
    print(f"OK -> {OUT} ({os.path.getsize(OUT)} bytes), {png} ({os.path.getsize(png)} bytes)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
