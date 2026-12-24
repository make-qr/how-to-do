"""Make the WebP sizes the pages use from assets/img/*.jpg. Run after adding a photo."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image

SRC = Path(__file__).resolve().parent.parent / "assets" / "img"

def make(path):
    with Image.open(path) as photo:
        photo = photo.convert("RGB")
        for width, quality in ((480, 72), (1200, 76)):
            out = SRC / f"{path.stem}-{width}.webp"
            if out.exists() and out.stat().st_mtime >= path.stat().st_mtime:
                continue
            # Cards and heroes crop to landscape, so tall photos are cropped to 3:2 first.
            w, h = photo.size
            target = min(h, round(w / 1.5))
            top = (h - target) // 2
            photo.crop((0, top, w, top + target)).resize(
                (width, round(width * target / w)), Image.LANCZOS
            ).save(out, "WEBP", quality=quality, method=5)

if __name__ == "__main__":
    files = sorted(SRC.glob("*.jpg"))
    with ThreadPoolExecutor(4) as pool:
        list(pool.map(make, files))
    print(f"{len(files)} photos ready")
