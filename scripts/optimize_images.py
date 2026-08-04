import os
from PIL import Image

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def process(src, dest_dir, basename, widths, quality=80):
    os.makedirs(dest_dir, exist_ok=True)
    img = Image.open(src).convert("RGB")
    ow, oh = img.size
    outputs = []
    for w in widths:
        if w > ow:
            w = ow
        h = round(oh * (w / ow))
        resized = img.resize((w, h), Image.LANCZOS)
        jpg_path = os.path.join(dest_dir, f"{basename}-{w}.jpg")
        webp_path = os.path.join(dest_dir, f"{basename}-{w}.webp")
        resized.save(jpg_path, "JPEG", quality=quality, optimize=True, progressive=True)
        resized.save(webp_path, "WEBP", quality=quality, method=6)
        outputs.append((w, jpg_path, webp_path))
    return outputs

jobs = [
    ("Mohr_IT_Hero_Referenz.png", "assets/hero", "hero", [640, 960, 1280, 1600, 1920, 2400], 82),
    ("assets/images/blueprint-closeup.jpg", "assets/images", "blueprint-closeup", [480, 800, 1200, 1600], 78),
    ("assets/images/team-construction-plans.jpg", "assets/images", "team-construction-plans", [480, 800, 1200, 1600], 78),
    ("assets/images/konstanz-imperia.jpg", "assets/images", "konstanz-imperia", [480, 800, 1200, 1600], 78),
    ("assets/images/invoice-review.jpg", "assets/images", "invoice-review", [480, 800, 1200, 1600], 78),
    ("assets/images/warehouse-scanning.jpg", "assets/images", "warehouse-scanning", [480, 800, 1200, 1600], 78),
]

for src, dest, base, widths, q in jobs:
    src_path = os.path.join(BASE, src)
    dest_path = os.path.join(BASE, dest)
    outs = process(src_path, dest_path, base, widths, q)
    print(f"{base}: {[w for w,_,_ in outs]}")

# Favicon: crop the distinctive "it" mark from the logo (verified crop box) and pad to a square
logo = Image.open(os.path.join(BASE, "assets/logo/mohr-it-logo-original.png")).convert("RGBA")
mark = logo.crop((705, 0, 900, 262))
mw, mh = mark.size
pad = int(mh * 0.18)
size = mh + pad * 2
canvas = Image.new("RGBA", (size, size), (255, 255, 255, 0))
canvas.paste(mark, ((size - mw) // 2, pad), mark)
for px in [16, 32, 48, 512]:
    canvas.resize((px, px), Image.LANCZOS).save(os.path.join(BASE, "assets/icons", f"favicon-{px}.png"))

# apple-touch-icon needs an opaque background (iOS does not honour transparency well)
apple_bg = Image.new("RGBA", (size, size), (255, 255, 255, 255))
apple_bg.paste(canvas, (0, 0), canvas)
apple_bg.convert("RGB").resize((180, 180), Image.LANCZOS).save(os.path.join(BASE, "assets/icons", "apple-touch-icon.png"))
print("favicons done")
