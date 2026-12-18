#!/usr/bin/env python3
"""
Deterministically generate web-optimized brand assets:
1. assets/web/webp/...  — strict mirror of assets/wordmarks & assets/mascots in WebP (preserving full Alpha)
2. assets/web/icons/... — favicon.ico (16/32/48), favicon-16x16.png, favicon-32x32.png,
                          apple-touch-icon.png (180x180), icon-192.png, icon-512.png (from 3D Adai mint avatar),
                          and 1200x630 og-brand-card.png (3D Adai primary hero + Daimaoegg peeking partner).
"""

from __future__ import annotations

import math
import os
import shutil
import sys
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS_DIR = ROOT / "assets"
WEB_DIR = ASSETS_DIR / "web"
WEBP_DIR = WEB_DIR / "webp"
ICONS_DIR = WEB_DIR / "icons"

SOURCE_SUBDIRS = ("wordmarks", "mascots")
IMAGE_EXTS = {".png", ".jpg", ".jpeg"}


def load_font(
    candidates: list[tuple[str, int]], size: int
) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for path, index in candidates:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size, index=index)
            except Exception:
                continue
    return ImageFont.load_default()


def build_webp_mirrors() -> tuple[int, int, int]:
    """Mirror assets/wordmarks and assets/mascots to assets/web/webp/*.webp."""
    if WEBP_DIR.exists():
        shutil.rmtree(WEBP_DIR)
    WEBP_DIR.mkdir(parents=True, exist_ok=True)

    count = 0
    src_bytes = 0
    dst_bytes = 0

    for subdir in SOURCE_SUBDIRS:
        base = ASSETS_DIR / subdir
        for src in sorted(base.rglob("*")):
            if not src.is_file() or src.suffix.lower() not in IMAGE_EXTS:
                continue
            rel = src.relative_to(ASSETS_DIR)
            dst = (WEBP_DIR / rel).with_suffix(".webp")
            dst.parent.mkdir(parents=True, exist_ok=True)

            with Image.open(src) as im:
                has_alpha = im.mode in ("RGBA", "LA") or (
                    im.mode == "P" and "transparency" in im.info
                )
                converted = im.convert("RGBA" if has_alpha else "RGB")
                save_kwargs: dict[str, object] = {
                    "format": "WEBP",
                    "quality": 82,
                    "method": 6,
                }
                if has_alpha:
                    save_kwargs["alpha_quality"] = 92
                converted.save(dst, **save_kwargs)

            src_bytes += src.stat().st_size
            dst_bytes += dst.stat().st_size
            count += 1

    return count, src_bytes, dst_bytes


def crop_head_zoom(im: Image.Image, zoom: float) -> Image.Image:
    """Gentle upward-biased head zoom crop for tiny 16/32/48px favicons."""
    if zoom <= 1.0:
        return im.copy()
    w, h = im.size
    nw = int(round(w / zoom))
    nh = int(round(h / zoom))
    left = (w - nw) // 2
    top = int(round((h - nh) * 0.24))  # focus crisply on 3D Adai's face & glasses
    return im.crop((left, top, left + nw, top + nh))


def apply_rounded_mask(im: Image.Image, radius_ratio: float) -> Image.Image:
    rgba = im.convert("RGBA")
    w, h = rgba.size
    r = max(1, int(round(min(w, h) * radius_ratio)))
    mask = Image.new("L", (w, h), 0)
    draw = ImageDraw.Draw(mask)
    draw.rounded_rectangle((0, 0, w - 1, h - 1), radius=r, fill=255)
    out = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    out.paste(rgba, (0, 0), mask)
    return out


def build_icons() -> None:
    if ICONS_DIR.exists():
        shutil.rmtree(ICONS_DIR)
    ICONS_DIR.mkdir(parents=True, exist_ok=True)

    # Primary brand avatar: 3D Adai mint studio avatar (512x512)
    avatar_mint_path = ASSETS_DIR / "mascots" / "adai" / "adai-3d-avatar-mint.png"

    with Image.open(avatar_mint_path) as raw:
        base_rgb = raw.convert("RGB")

        # Gentle face zoom + rounded corners for tiny browser tab favicons
        favicon_src = crop_head_zoom(base_rgb, 1.24)
        favicon_48 = apply_rounded_mask(
            favicon_src.resize((48, 48), Image.Resampling.LANCZOS), 0.22
        )
        favicon_32 = apply_rounded_mask(
            favicon_src.resize((32, 32), Image.Resampling.LANCZOS), 0.22
        )
        favicon_16 = apply_rounded_mask(
            favicon_src.resize((16, 16), Image.Resampling.LANCZOS), 0.20
        )

        favicon_16.save(ICONS_DIR / "favicon-16x16.png", format="PNG", optimize=True)
        favicon_32.save(ICONS_DIR / "favicon-32x32.png", format="PNG", optimize=True)

        favicon_48.save(
            ICONS_DIR / "favicon.ico",
            format="ICO",
            sizes=[(16, 16), (32, 32), (48, 48)],
            append_images=[favicon_32, favicon_16],
        )

        # Full-bleed square icons (opaque RGB per Apple HIG & PWA manifest standard)
        apple_180 = base_rgb.resize((180, 180), Image.Resampling.LANCZOS)
        apple_180.save(ICONS_DIR / "apple-touch-icon.png", format="PNG", optimize=True)

        icon_192 = base_rgb.resize((192, 192), Image.Resampling.LANCZOS)
        icon_192.save(ICONS_DIR / "icon-192.png", format="PNG", optimize=True)

        icon_512 = base_rgb.resize((512, 512), Image.Resampling.LANCZOS)
        icon_512.save(ICONS_DIR / "icon-512.png", format="PNG", optimize=True)


def add_radial_glow(
    canvas: Image.Image,
    cx: float,
    cy: float,
    radius: float,
    color_rgb: tuple[int, int, int],
    max_alpha: float,
) -> Image.Image:
    w, h = canvas.size
    sw, sh = w // 4, h // 4
    scx, scy, sr = cx / 4.0, cy / 4.0, radius / 4.0
    glow_small = Image.new("RGBA", (sw, sh), (0, 0, 0, 0))
    px = glow_small.load()
    r_col, g_col, b_col = color_rgb
    for y in range(sh):
        dy = y - scy
        dy2 = dy * dy
        for x in range(sw):
            dx = x - scx
            d = math.sqrt(dx * dx + dy2)
            if d < sr:
                t = 1.0 - (d / sr)
                a = int(round(max_alpha * 255 * (t * t)))
                if a > 0:
                    px[x, y] = (r_col, g_col, b_col, a)
    glow = glow_small.resize((w, h), Image.Resampling.BICUBIC)
    return Image.alpha_composite(canvas, glow)


def make_drop_shadow(
    rgba: Image.Image, offset: tuple[int, int], blur: int, color: tuple[int, int, int, int]
) -> Image.Image:
    alpha = rgba.getchannel("A")
    shadow_layer = Image.new("RGBA", rgba.size, color)
    shadow_layer.putalpha(
        ImageChops.multiply(
            alpha,
            Image.new("L", rgba.size, color[3]),
        )
    )
    pad = blur * 3 + max(abs(offset[0]), abs(offset[1]))
    padded = Image.new("RGBA", (rgba.width + pad * 2, rgba.height + pad * 2), (0, 0, 0, 0))
    padded.paste(shadow_layer, (pad + offset[0], pad + offset[1]))
    padded = padded.filter(ImageFilter.GaussianBlur(blur))
    padded.paste(rgba, (pad, pad), rgba)
    return padded


def pill_radius(x0: int, y0: int, x1: int, y1: int) -> int:
    return max(1, min(x1 - x0, y1 - y0) // 2)


def build_og_card() -> None:
    """Generate 1200x630 Open Graph card: 3D Adai hero + Daimaoegg peeking partner (2x supersampled)."""
    S = 2
    W, H = 1200 * S, 630 * S
    # Warm paper #F5F7F4
    canvas = Image.new("RGBA", (W, H), (245, 247, 244, 255))

    # Ambient jade & warm gold glows
    canvas = add_radial_glow(canvas, W * 0.84, H * 0.14, 540 * S, (13, 122, 111), 0.16)
    canvas = add_radial_glow(canvas, W * 0.12, H * 0.94, 460 * S, (242, 201, 76), 0.18)
    canvas = add_radial_glow(canvas, W * 0.78, H * 0.56, 320 * S, (43, 181, 164), 0.12)

    # Subtle 42px architectural grid
    grid = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(grid)
    grid_color = (17, 26, 23, 12)
    step = 42 * S
    for x in range(0, W, step):
        gd.line([(x, 0), (x, H)], fill=grid_color, width=S)
    for y in range(0, H, step):
        gd.line([(0, y), (W, y)], fill=grid_color, width=S)
    canvas = Image.alpha_composite(canvas, grid)

    # Top jade + gold accent bar
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    od.rectangle((0, 0, W, 8 * S), fill=(13, 122, 111, 255))
    od.rectangle((W - 220 * S, 0, W, 8 * S), fill=(242, 201, 76, 255))

    # Right showcase pedestal card for Dual-IP (3D Adai main + Daimaoegg peeking partner)
    card_x0, card_y0, card_x1, card_y1 = 748 * S, 62 * S, 1140 * S, 568 * S
    card_r = 36 * S
    card_shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    csd = ImageDraw.Draw(card_shadow)
    csd.rounded_rectangle(
        (card_x0, card_y0 + 14 * S, card_x1, card_y1 + 14 * S),
        radius=card_r,
        fill=(16, 26, 24, 24),
    )
    card_shadow = card_shadow.filter(ImageFilter.GaussianBlur(24 * S))
    canvas = Image.alpha_composite(canvas, card_shadow)

    # Build card interior layer so characters clip cleanly to the card's rounded bottom corners
    card_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    cd = ImageDraw.Draw(card_layer)
    cd.rounded_rectangle(
        (card_x0, card_y0, card_x1, card_y1),
        radius=card_r,
        fill=(255, 255, 255, 242),
    )
    card_cx = (card_x0 + card_x1) // 2 - 22 * S
    card_cy = (card_y0 + card_y1) // 2 + 10 * S
    r_inner = 152 * S
    r_outer = 172 * S
    cd.ellipse(
        (card_cx - r_inner, card_cy - r_inner, card_cx + r_inner, card_cy + r_inner),
        fill=(227, 243, 240, 224),
    )
    cd.ellipse(
        (card_cx - r_outer, card_cy - r_outer, card_cx + r_outer, card_cy + r_outer),
        outline=(43, 181, 164, 92),
        width=2 * S,
    )

    # 1) Primary IP: 3D Adai (thumbs-up bust, tall & flush to card bottom)
    adai_path = ASSETS_DIR / "mascots" / "adai" / "poses" / "thumbs-up-bust.png"
    with Image.open(adai_path) as a_raw:
        adai = a_raw.convert("RGBA")
        adai_h = 468 * S
        adai_w = int(round(adai.width * (adai_h / adai.height)))
        adai = adai.resize((adai_w, adai_h), Image.Resampling.LANCZOS)
        adai_shadow = make_drop_shadow(
            adai, offset=(-4 * S, 10 * S), blur=16 * S, color=(16, 26, 24, 44)
        )
        pad = (adai_shadow.width - adai.width) // 2
        ax = card_x0 + 38 * S - pad
        ay = card_y1 - adai_h + 6 * S - pad
        card_layer.alpha_composite(adai_shadow, (ax, ay))

    # 2) Partner IP: Daimaoegg peeking up playfully at bottom-right corner
    egg_path = ASSETS_DIR / "mascots" / "daimaoegg" / "poses" / "peek-bust.png"
    with Image.open(egg_path) as e_raw:
        egg = e_raw.convert("RGBA")
        egg_h = 192 * S
        egg_w = int(round(egg.width * (egg_h / egg.height)))
        egg = egg.resize((egg_w, egg_h), Image.Resampling.LANCZOS)
        egg_shadow = make_drop_shadow(
            egg, offset=(0, 8 * S), blur=14 * S, color=(16, 26, 24, 52)
        )
        epad = (egg_shadow.width - egg.width) // 2
        ex = card_x1 - egg_w - 14 * S - epad
        ey = card_y1 - egg_h + 14 * S - epad
        card_layer.alpha_composite(egg_shadow, (ex, ey))

    # Clip card interior strictly to rounded card boundary
    clip_mask = Image.new("L", (W, H), 0)
    ImageDraw.Draw(clip_mask).rounded_rectangle(
        (card_x0, card_y0, card_x1, card_y1), radius=card_r, fill=255
    )
    clipped_card = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    clipped_card.paste(card_layer, (0, 0), clip_mask)

    # Crisp jade border on top of clipped card
    ImageDraw.Draw(overlay).rounded_rectangle(
        (card_x0, card_y0, card_x1, card_y1),
        radius=card_r,
        outline=(13, 122, 111, 56),
        width=2 * S,
    )

    canvas = Image.alpha_composite(canvas, clipped_card)
    canvas = Image.alpha_composite(canvas, overlay)

    # Hand-brush wordmark top-left
    wordmark_path = ASSETS_DIR / "wordmarks" / "adai-corner-light.png"
    with Image.open(wordmark_path) as wm_raw:
        wm = wm_raw.convert("RGBA")
        wm_w = 248 * S
        wm_h = int(round(wm.height * (wm_w / wm.width)))
        wm = wm.resize((wm_w, wm_h), Image.Resampling.LANCZOS)
        canvas.alpha_composite(wm, (68 * S, 54 * S))

    serif_candidates = [
        ("/System/Library/Fonts/Supplemental/Songti.ttc", 0),
        ("/System/Library/Fonts/Supplemental/Songti.ttc", 1),
        ("/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc", 0),
    ]
    sans_bold_candidates = [
        ("/System/Library/Fonts/Hiragino Sans GB.ttc", 2),
        ("/System/Library/Fonts/STHeiti Medium.ttc", 1),
        ("/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc", 0),
    ]
    sans_reg_candidates = [
        ("/System/Library/Fonts/Hiragino Sans GB.ttc", 0),
        ("/System/Library/Fonts/STHeiti Light.ttc", 1),
        ("/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc", 0),
    ]
    mono_candidates = [
        ("/System/Library/Fonts/SFNSMono.ttf", 0),
        ("/System/Library/Fonts/Menlo.ttc", 0),
        ("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 0),
    ]

    font_pill = load_font(sans_bold_candidates, 19 * S)
    font_h1 = load_font(serif_candidates, 78 * S)
    font_sub = load_font(sans_reg_candidates, 25 * S)
    font_domain = load_font(mono_candidates, 19 * S)
    font_handle = load_font(sans_bold_candidates, 19 * S)

    draw_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(draw_layer)

    # Eyebrow pill next to wordmark
    pill_text = "一句废话都不多"
    pb = d.textbbox((0, 0), pill_text, font=font_pill)
    pw, ph = pb[2] - pb[0], pb[3] - pb[1]
    px0, py0 = 342 * S, 76 * S
    px1, py1 = px0 + pw + 36 * S, py0 + 40 * S
    d.rounded_rectangle(
        (px0, py0, px1, py1),
        radius=pill_radius(px0, py0, px1, py1),
        fill=(227, 243, 240, 255),
        outline=(13, 122, 111, 82),
        width=int(1.5 * S),
    )
    d.text(
        (px0 + 18 * S, py0 + (40 * S - ph) // 2 - pb[1]),
        pill_text,
        font=font_pill,
        fill=(13, 122, 111, 255),
    )

    # Main 2-line display headline
    h1_line1 = "复杂的事，"
    h1_line2 = "一句说清"
    tx = 72 * S
    ty1 = 186 * S
    d.text((tx, ty1), h1_line1, font=font_h1, fill=(17, 26, 23, 255))

    ty2 = 290 * S
    l2_bbox = d.textbbox((tx, ty2), h1_line2, font=font_h1)
    bar_pad_x = 10 * S
    d.rounded_rectangle(
        (l2_bbox[0] - bar_pad_x, l2_bbox[3] - 28 * S, l2_bbox[2] + bar_pad_x, l2_bbox[3] + 4 * S),
        radius=10 * S,
        fill=(242, 201, 76, 238),
    )
    d.text((tx, ty2), h1_line2, font=font_h1, fill=(17, 26, 23, 255))

    # Subtitle
    sub_text = "AI 实战工作流 · 笔记 / Skill / 实战包"
    d.text((tx + 2 * S, 418 * S), sub_text, font=font_sub, fill=(82, 99, 93, 255))

    # Bottom brand strip: dark ink pill (knowledge.ymstar.cn) + secondary handle pill (@阿呆不废话)
    cap_x0, cap_y0 = tx, 496 * S
    cap_h = 52 * S
    domain_text = "knowledge.ymstar.cn"
    db = d.textbbox((0, 0), domain_text, font=font_domain)
    dw, dh = db[2] - db[0], db[3] - db[1]
    cap_w = dw + 66 * S
    cap_x1, cap_y1 = cap_x0 + cap_w, cap_y0 + cap_h
    d.rounded_rectangle(
        (cap_x0, cap_y0, cap_x1, cap_y1),
        radius=pill_radius(cap_x0, cap_y0, cap_x1, cap_y1),
        fill=(17, 26, 23, 255),
    )
    dot_r = 6 * S
    dot_cx = cap_x0 + 26 * S
    dot_cy = cap_y0 + cap_h // 2
    d.ellipse(
        (dot_cx - dot_r, dot_cy - dot_r, dot_cx + dot_r, dot_cy + dot_r),
        fill=(43, 181, 164, 255),
    )
    d.text(
        (cap_x0 + 44 * S, cap_y0 + (cap_h - dh) // 2 - db[1] - S),
        domain_text,
        font=font_domain,
        fill=(255, 255, 255, 255),
    )

    tag_text = "@阿呆不废话"
    tb = d.textbbox((0, 0), tag_text, font=font_handle)
    tw, th = tb[2] - tb[0], tb[3] - tb[1]
    tag_x0 = cap_x1 + 14 * S
    tag_x1 = tag_x0 + tw + 38 * S
    d.rounded_rectangle(
        (tag_x0, cap_y0, tag_x1, cap_y1),
        radius=pill_radius(tag_x0, cap_y0, tag_x1, cap_y1),
        fill=(255, 255, 255, 240),
        outline=(17, 26, 23, 28),
        width=int(1.5 * S),
    )
    d.text(
        (tag_x0 + 19 * S, cap_y0 + (cap_h - th) // 2 - tb[1]),
        tag_text,
        font=font_handle,
        fill=(47, 64, 58, 255),
    )

    canvas = Image.alpha_composite(canvas, draw_layer)

    final = canvas.convert("RGB").resize((1200, 630), Image.Resampling.LANCZOS)
    out_path = ICONS_DIR / "og-brand-card.png"
    final.save(out_path, format="PNG", optimize=True)


def main() -> int:
    count, src_bytes, dst_bytes = build_webp_mirrors()
    reduction = (1.0 - dst_bytes / src_bytes) * 100.0 if src_bytes else 0.0
    print(
        f"[web:webp] {count} files | "
        f"{src_bytes / 1024 / 1024:.2f} MB -> {dst_bytes / 1024 / 1024:.2f} MB "
        f"(-{reduction:.1f}%)"
    )

    build_icons()
    build_og_card()
    icons = sorted(p.name for p in ICONS_DIR.iterdir() if p.is_file())
    print(f"[web:icons] generated {len(icons)} files: {', '.join(icons)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
