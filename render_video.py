from PIL import Image, ImageDraw, ImageFont, ImageFilter
from pathlib import Path
import math

ROOT = Path('/home/ubuntu/relayai/video_assets')
OUT = ROOT / 'frames'
OUT.mkdir(exist_ok=True)
W, H = 1440, 810
FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
FONT_BOLD = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'

scenes = [
    ('scene01_title.png', '0-root.png', (0, 0, 1440, 810), 'PROBLEM', 'Relay AI', 'From fine print to your next three moves.'),
    ('scene02_start.png', '0-root.png', (0, 0, 1440, 810), 'START', 'Paste it. Relay the signal.', None),
    ('scene03_overview.png', '1-demo_overview.png', (0, 0, 1440, 810), 'OVERVIEW', 'A clearer brief, in seconds.', None),
    ('scene04_actions.png', '2-demo_actions.png', (0, 335, 1440, 810), 'NEXT MOVES', 'Three moves, in order.', None),
    ('scene05_evidence.png', '3-demo_evidence.png', (0, 325, 1440, 810), 'EVIDENCE', 'Check the source.', None),
    ('scene06_hybrid.png', '1-demo_overview.png', (0, 0, 1440, 810), 'HYBRID AI', 'Hybrid by design.', None),
    ('scene07_end.png', '1-demo_overview.png', (0, 0, 1440, 810), 'BUILDHYBRIDAI 2026', 'Built for clarity.', 'Current build shown in Demo Mode'),
]


def fit_crop(im, box):
    x, y, w, h = box
    crop = im.crop((x, y, x+w, y+h))
    if crop.size != (W, H):
        crop = crop.resize((W, H), Image.Resampling.LANCZOS)
    return crop.convert('RGBA')


def rounded(draw, xy, radius, fill):
    draw.rounded_rectangle(xy, radius=radius, fill=fill)


def make_scene(name, source, box, kicker, title, subtitle):
    im = Image.open(ROOT / source)
    base = fit_crop(im, box)
    # Subtle dark veil for title/caption readability while keeping the real UI visible.
    overlay = Image.new('RGBA', (W, H), (7, 28, 28, 0))
    od = ImageDraw.Draw(overlay)
    for y in range(H):
        alpha = int(160 * max(0, (y - H * 0.54) / (H * 0.46)) ** 1.15)
        od.line((0, y, W, y), fill=(5, 23, 24, alpha))
    base = Image.alpha_composite(base, overlay)
    d = ImageDraw.Draw(base)
    small = ImageFont.truetype(FONT_BOLD, 21)
    title_font = ImageFont.truetype(FONT_BOLD, 51 if name != 'scene01_title.png' else 78)
    sub_font = ImageFont.truetype(FONT, 28)
    pill_font = ImageFont.truetype(FONT_BOLD, 17)
    # Kicker
    d.text((70, 58), kicker, font=small, fill=(85, 204, 190, 255), spacing=3)
    d.line((70, 95, 230, 95), fill=(85, 204, 190, 230), width=3)
    if name == 'scene01_title.png':
        boxw = 720
        rounded(d, (70, 500, 70 + boxw, 665), 20, (5, 24, 25, 210))
        d.text((105, 535), title, font=title_font, fill=(247, 248, 240, 255))
        d.text((108, 590), subtitle or '', font=sub_font, fill=(210, 229, 222, 255))
    elif name == 'scene07_end.png':
        rounded(d, (70, 475, 950, 665), 20, (5, 24, 25, 220))
        d.text((105, 515), title, font=title_font, fill=(247, 248, 240, 255))
        d.text((108, 590), subtitle or '', font=sub_font, fill=(210, 229, 222, 255))
        d.text((108, 635), 'relay / hybrid clarity tool', font=pill_font, fill=(119, 221, 205, 255))
    else:
        rounded(d, (70, 520, 960, 650), 18, (5, 24, 25, 210))
        d.text((105, 555), title, font=title_font, fill=(247, 248, 240, 255))
    # Persistent small disclosure for the result scenes.
    if name in {'scene03_overview.png', 'scene04_actions.png', 'scene05_evidence.png', 'scene06_hybrid.png'}:
        rounded(d, (1110, 58, 1370, 105), 20, (84, 52, 112, 220))
        d.text((1140, 72), 'DEMO MODE', font=pill_font, fill=(246, 236, 255, 255))
    base.convert('RGB').save(OUT / name, quality=95)

for args in scenes:
    make_scene(*args)
print(f'created {len(scenes)} scene frames in {OUT}')
