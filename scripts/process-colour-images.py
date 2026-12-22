#!/usr/bin/env python3
"""Prepare the colour board and factory photographs used by the expanded site.

Usage:
    python scripts/process-colour-images.py [path-to-extracted-material-pack]

The input is the extracted copy of 深信大-素材包-20261222.zip. The original ZIP
is not modified. Outputs are re-encoded WebP files under assets/images/colour
and assets/images/factory. Only reviewed photographs without visible source
company logos, nameplates or certificate artwork are mapped here.
"""
from __future__ import annotations

import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = (
    Path(sys.argv[1])
    if len(sys.argv) > 1
    else ROOT / "_work" / "materials" / "深信大-素材包-20261222"
)
OUT_COLOUR = ROOT / "assets" / "images" / "colour"
OUT_FACTORY = ROOT / "assets" / "images" / "factory"

# Destination name -> source path relative to the extracted pack.
BOARD_PHOTOGRAPHS = {
    "red-solder-mask.webp": "06-更多产品实拍/网站参考_PCB_DSC02494.webp",
    "blue-solder-mask.webp": "06-更多产品实拍/网站参考_PCB_DSC02500.webp",
    "gold-on-green-array.webp": "06-更多产品实拍/定制客户提供资料模板_(3)_定制客户提供资料模板_3.主推产品_IMG_0660.webp",
    "amber-flex.webp": "06-更多产品实拍/新版网页_原图_DSC00215.webp",
    "multi-mask-stack.webp": "06-更多产品实拍/新版网页_原图_DSC00231.webp",
    "white-solder-mask.webp": "06-更多产品实拍/网站参考_PCB_DSC02490.webp",
    "black-gold-panel.webp": "06-更多产品实拍/网站参考_PCB_DSC02488.webp",
    "gold-rf-pads.webp": "06-更多产品实拍/新版网页_原图_DSC00203.webp",
    "green-mask-panel.webp": "06-更多产品实拍/网站参考_PCB_DSC02479.webp",
    "high-density-gold.webp": "06-更多产品实拍/定制客户提供资料模板_(3)_定制客户提供资料模板_3.主推产品_IMG_0658.webp",
}

FACTORY_PHOTOGRAPHS = {
    "factory-oven-glow.webp": "07-更多工厂实拍/1_HOME(确认版)_轮播车间图_IMG_6544_-_万能看图王.webp",
    "factory-panel-line.webp": "07-更多工厂实拍/1_HOME(确认版)_轮播车间图_IMG_6672_-_万能看图王.webp",
    "factory-aging-test.webp": "07-更多工厂实拍/1_HOME_轮播车间图_PCBA主要生产流程_PCBA-Aging_Test.webp",
    "factory-array-stack.webp": "07-更多工厂实拍/1_HOME_轮播车间图_PCBA主要生产流程_PCBA-Array.webp",
}


def convert(rel: str, dst: Path) -> None:
    source = SRC / rel
    if not source.exists():
        raise FileNotFoundError(f"Missing source image: {source}")
    with Image.open(source) as image:
        rgb = image.convert("RGB")
        rgb.save(dst, "WEBP", quality=88, method=6)
        print(f"{dst.relative_to(ROOT)}  {image.size[0]}x{image.size[1]}  {dst.stat().st_size:,} bytes")


def main() -> None:
    if not SRC.is_dir():
        raise SystemExit(
            "Extracted material pack not found. Pass its folder as the first argument, "
            "for example: python scripts/process-colour-images.py _work/materials/深信大-素材包-20261222"
        )
    OUT_COLOUR.mkdir(parents=True, exist_ok=True)
    OUT_FACTORY.mkdir(parents=True, exist_ok=True)
    for name, rel in BOARD_PHOTOGRAPHS.items():
        convert(rel, OUT_COLOUR / name)
    for name, rel in FACTORY_PHOTOGRAPHS.items():
        convert(rel, OUT_FACTORY / name)
    print(f"Ready: {len(BOARD_PHOTOGRAPHS)} board photographs + {len(FACTORY_PHOTOGRAPHS)} factory photographs.")


if __name__ == "__main__":
    main()
