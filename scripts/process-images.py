#!/usr/bin/env python3
"""Prepare clean, web-ready product cutouts and logo-free factory crops.

Usage:
    python scripts/process-images.py [path-to-extracted-material-pack]

Requires Pillow + numpy. Source zip stays untouched. Product backgrounds are
removed by flood-filling only white regions connected to the image border, so
light components inside a board are preserved. Factory photos are cropped to
remove display/nameplate branding and logos.
"""
from __future__ import annotations

import sys
from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "_work" / "materials" / "深信大-素材包-20261222"
OUT_PRODUCTS = ROOT / "assets" / "images" / "products"
OUT_FACTORY = ROOT / "assets" / "images" / "factory"
QA = ROOT / "_work" / "processed-preview"
for folder in (OUT_PRODUCTS, OUT_FACTORY, QA):
    folder.mkdir(parents=True, exist_ok=True)

PRODUCTS = {
    "industrial-controller": "01-工业控制/图片/AN87C196CA18工业控制绿板.jpg",
    "motor-driver": "01-工业控制/图片/RoboTiCan-TCR2电机驱动板VNH2SP30.jpg",
    "rs485-interface": "01-工业控制/图片/RS485通信接口绿板裸板.jpg",
    "arm-cellular-board": "01-工业控制/图片/TI-AM3359与SIM900A黑工控板.jpg",
    "cellular-iot-node": "02-通信与物联网/图片/GSM-A6与STM32物联网绿板.jpg",
    "gps-telemetry": "02-通信与物联网/图片/带GPS与SD卡槽通信模块PCB.jpg",
    "antenna-array": "02-通信与物联网/图片/四单元微带贴片天线阵列.jpg",
    "audio-amplifier": "03-消费电子与音频/图片/AudioScape-760-v2音频板侧视.jpg",
    "octagonal-led-board": "03-消费电子与音频/图片/黑色八边形曼陀罗图案开发板.jpg",
    "optical-dac-board": "04-通用PCB工艺/图片/Darell-Tan光转模拟转换器pcb-v1.jpg",
    "five-mask-set": "04-通用PCB工艺/图片/五色阻焊同款裸板扇形展示.jpg",
    "flex-interconnect": "04-通用PCB工艺/图片/橙色异形FPC软板.jpg",
    "rigid-flex-board": "04-通用PCB工艺/图片/绿板软硬结合板FPC互联.jpg",
    "multilayer-stack": "04-通用PCB工艺/图片/一摞绿色裸板侧视.jpg",
}


def connected_background(candidate: np.ndarray) -> np.ndarray:
    """Return a boolean mask of candidate background pixels connected to the border."""
    h, w = candidate.shape
    seen = np.zeros((h, w), dtype=bool)
    q: deque[tuple[int, int]] = deque()
    for x in range(w):
        for y in (0, h - 1):
            if candidate[y, x] and not seen[y, x]:
                seen[y, x] = True
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if candidate[y, x] and not seen[y, x]:
                seen[y, x] = True
                q.append((x, y))
    while q:
        x, y = q.popleft()
        if x > 0 and candidate[y, x - 1] and not seen[y, x - 1]:
            seen[y, x - 1] = True; q.append((x - 1, y))
        if x + 1 < w and candidate[y, x + 1] and not seen[y, x + 1]:
            seen[y, x + 1] = True; q.append((x + 1, y))
        if y > 0 and candidate[y - 1, x] and not seen[y - 1, x]:
            seen[y - 1, x] = True; q.append((x, y - 1))
        if y + 1 < h and candidate[y + 1, x] and not seen[y + 1, x]:
            seen[y + 1, x] = True; q.append((x, y + 1))
    return seen


def make_cutout(src: Path, dst: Path) -> tuple[int, int]:
    img = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    img.thumbnail((1500, 1500), Image.Resampling.LANCZOS)
    arr = np.asarray(img).astype(np.int16)
    lo = arr.min(axis=2)
    hi = arr.max(axis=2)
    # Neutral, near-white candidates; flood fill only removes those connected to the border.
    candidate = (lo >= 196) & ((hi - lo) <= 32)
    bg = connected_background(candidate)
    alpha = np.where(bg, 0, 255).astype(np.uint8)
    alpha_img = Image.fromarray(alpha, "L").filter(ImageFilter.GaussianBlur(0.55))
    alpha_arr = np.asarray(alpha_img).copy()
    alpha_arr[alpha_arr < 16] = 0
    alpha_arr[alpha_arr > 240] = 255
    rgba = Image.fromarray(np.dstack([np.asarray(img), alpha_arr]), "RGBA")
    bbox = Image.fromarray(alpha_arr, "L").point(lambda p: 255 if p > 16 else 0).getbbox()
    if bbox:
        l, t, r, b = bbox
        pad = 14
        bbox = (max(0, l - pad), max(0, t - pad), min(rgba.width, r + pad), min(rgba.height, b + pad))
        rgba = rgba.crop(bbox)
    # Limit to a crisp 1100 px master for cards, dialogs and hero use.
    rgba.thumbnail((1100, 1100), Image.Resampling.LANCZOS)
    rgba.save(dst, "WEBP", quality=91, method=6)
    return rgba.size


def make_photo(src: Path, dst: Path, crop: tuple[int, int, int, int] | None = None, max_size: tuple[int, int] | None = None, quality: int = 84) -> tuple[int, int]:
    img = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    if crop:
        img = img.crop(crop)
    if max_size:
        img.thumbnail(max_size, Image.Resampling.LANCZOS)
    img.save(dst, "JPEG", quality=quality, optimize=True, progressive=True)
    return img.size


sizes: dict[str, tuple[int, int]] = {}
for name, rel in PRODUCTS.items():
    src = SRC / rel
    if not src.exists():
        raise FileNotFoundError(src)
    sizes[name] = make_cutout(src, OUT_PRODUCTS / f"{name}.webp")
    print(f"cutout {name}: {sizes[name]}")

# Factory imagery: only clean crops with brand nameplates / screens / logos outside frame.
company = SRC / "05-公司-工厂-认证" / "图片"
make_photo(company / "GKG-G5贴片产线与Dell控制台.jpg", OUT_FACTORY / "factory-line-tall.jpg", crop=(2350, 120, 3600, 2140), max_size=(1100, 1800))
make_photo(company / "GKG-G5贴片产线与Dell控制台.jpg", OUT_FACTORY / "factory-line-wide.jpg", crop=(2250, 1120, 3648, 2432), max_size=(1500, 1400))
make_photo(company / "GKG与YS24贴片产线双人工位.jpg", OUT_FACTORY / "factory-operator.jpg", crop=(430, 0, 801, 565), max_size=(540, 830))
print("factory crops ready; no original logo files were used")

# Internal QA sheet — not part of the website.
tile_w, tile_h, label_h, cols = 360, 270, 28, 4
names = list(PRODUCTS)
rows = (len(names) + cols - 1) // cols
sheet = Image.new("RGB", (cols * (tile_w + 14) + 14, rows * (tile_h + label_h + 14) + 14), "#e9f0ed")
draw = ImageDraw.Draw(sheet)
for i, name in enumerate(names):
    im = Image.open(OUT_PRODUCTS / f"{name}.webp").convert("RGBA")
    im.thumbnail((tile_w - 24, tile_h - 24), Image.Resampling.LANCZOS)
    tile = Image.new("RGBA", (tile_w, tile_h), [(223, 230, 242, 255), (245, 234, 220, 255), (24, 51, 44, 255), (243, 246, 243, 255)][i % 4])
    tile.alpha_composite(im, ((tile_w - im.width) // 2, (tile_h - im.height) // 2))
    x = 14 + (i % cols) * (tile_w + 14)
    y = 14 + (i // cols) * (tile_h + label_h + 14)
    sheet.paste(tile.convert("RGB"), (x, y))
    draw.text((x + 4, y + tile_h + 6), name, fill="#101820")
sheet.save(QA / "cutout-sheet.jpg", quality=88)
print("QA sheet:", QA / "cutout-sheet.jpg")
