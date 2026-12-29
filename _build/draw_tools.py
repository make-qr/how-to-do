"""Draw the language-neutral illustrations for the tool and screenshot pages, then run images.py.

Usage: python3 _build/draw_tools.py [name ...]   Needs Chrome or Chromium.
The drawings carry key labels and numbers only, so every translation can share them.
"""
import shutil, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image

OUT = Path(__file__).resolve().parent.parent / "assets" / "img"
BROWSER = next(filter(None, map(shutil.which, ("google-chrome", "chromium", "chromium-browser"))))
CSS = """*{box-sizing:border-box;margin:0}body{width:1200px;height:800px;overflow:hidden;font-family:Lato,'Segoe UI',sans-serif;background:#dcebfb;color:#10233c;position:relative}
.bg{position:absolute;right:-60px;bottom:-60px;width:620px;height:420px;border:54px solid #c7ddf6;border-radius:60px}.abs{position:absolute}
.key{display:inline-flex;align-items:center;justify-content:center;height:104px;min-width:104px;padding:0 26px;border-radius:20px;background:#fff;border:3px solid #10233c;border-bottom-width:11px;font-size:36px;font-weight:700}
.hot{background:#ffc24b}.row{display:flex;align-items:center;gap:20px;font-size:44px;font-weight:700}"""
WIN = '<svg width="46" viewBox="0 0 20 20" fill="#1558b0"><path d="M0 0h9v9H0zM11 0h9v9h-9zM0 11h9v9H0zM11 11h9v9h-9z"/></svg>'
SHOW = '<svg width="58" viewBox="0 0 30 20" fill="none" stroke="#10233c" stroke-width="2.6"><path d="M2 2h18v16H2zM24 2v16M29 2v16"/></svg>'
CAM = '<svg width="58" viewBox="0 0 30 22" fill="none" stroke="#10233c" stroke-width="2.6"><path d="M2 5h6l3-3h8l3 3h6v15H2z"/><circle cx="15" cy="12" r="5"/></svg>'
key = lambda t, c="": f'<span class="key {c}">{t}</span>'
def combo(y, *keys, pic=""):
    return f'<div class="row abs" style="left:90px;top:{y}px">{"<span>+</span>".join(keys)}</div><div class="abs" style="right:90px;top:{y-8}px">{pic}</div>'
def thumb(kind):
    sel = {"area": 'left:60px;top:26px;width:92px;height:56px', "full": 'left:0;top:0;width:100%;height:100%', "win": 'left:28px;top:20px;width:112px;height:72px'}[kind]
    return f'<div style="position:relative;width:200px;height:120px;border:8px solid #10233c;border-radius:14px;background:#9cc4ef;overflow:hidden"><i class="abs" style="left:28px;top:20px;width:112px;height:72px;background:#fff;border-radius:6px"></i><i class="abs" style="{sel};border:5px dashed #e2470f;background:#ffc24b55"></i></div>'
def ticks(n, gap, up):
    return "".join(f'<i class="abs" style="left:{i*gap}px;{"bottom" if up else "top"}:0;width:3px;height:{70 if i%10==0 else 50 if i%5==0 else 32}px;background:#10233c"></i>' + (f'<b class="abs" style="left:{i*gap-20}px;width:43px;text-align:center;{"bottom" if up else "top"}:78px;font-size:34px">{i//10}</b>' if i % 10 == 0 and i else "") for i in range(n))
def monitor(inside, bg="#fff"):
    return f'<div class="bg"></div><div class="abs" style="left:190px;top:90px;width:820px;height:510px;border:22px solid #10233c;border-radius:30px;background:{bg};overflow:hidden;box-shadow:0 0 90px #fff">{inside}</div><div class="abs" style="left:540px;top:600px;width:120px;height:76px;background:#10233c"></div><div class="abs" style="left:430px;top:670px;width:340px;height:24px;border-radius:12px;background:#10233c"></div>'
CURSOR = '<svg class="abs" style="left:%dpx;top:%dpx" width="74" viewBox="0 0 24 24" fill="#10233c" stroke="#fff" stroke-width="1.5"><path d="M4 2l15 11-7 1-3 7z"/></svg>'
LINES = "".join(f'<i style="display:block;height:13px;width:{w}%;margin-bottom:13px;border-radius:7px;background:#b7c6d8"></i>' for w in (92, 80, 88, 60))
PHOTO = '<div style="height:110px;border-radius:12px;background:linear-gradient(160deg,#8ec5ff 55%,#2fae5d 56%);margin-bottom:18px"></div>'
PICTURES = {
 "online-ruler": '<div class="bg"></div><div class="abs" style="left:70px;top:130px;width:1060px;height:190px;background:#fff9e9;border:4px solid #10233c;border-radius:16px;overflow:hidden">' + f'<div class="abs" style="left:20px;right:0;bottom:0;height:130px">{ticks(103,10.1,True)}</div></div>'
   '<div class="abs" style="left:92px;top:350px;width:865px;height:330px;border-radius:26px;background:linear-gradient(120deg,#1558b0,#4d8fe0);box-shadow:0 20px 50px #10233c40"><i class="abs" style="left:70px;top:90px;width:110px;height:80px;border-radius:14px;background:#ffc24b"></i><i class="abs" style="left:70px;top:235px;width:420px;height:24px;border-radius:12px;background:#ffffff80"></i></div>'
   '<i class="abs" style="left:92px;top:130px;height:560px;border-left:6px dashed #e2470f"></i><i class="abs" style="left:952px;top:130px;height:560px;border-left:6px dashed #e2470f"></i>',
 "white-screen-online": monitor('<div class="abs" style="left:0;right:0;bottom:26px;display:flex;justify-content:center;gap:16px">' + "".join(f'<i style="width:54px;height:54px;border-radius:50%;border:4px solid #10233c;background:{c}"></i>' for c in ("#fff","#000","#f00","#0c0","#00f","#ff0","#808080")) + '</div><svg class="abs" style="left:330px;top:140px" width="120" viewBox="0 0 24 24" fill="none" stroke="#1558b0" stroke-width="2.4" stroke-linecap="round"><path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/></svg>' + CURSOR % (440, 230)),
 "dead-pixel-test": monitor("".join(f'<i class="abs" style="left:{i%3*259}px;top:{i//3*233}px;width:259px;height:233px;background:{c}"></i>' for i, c in enumerate(("#fff","#000","#f00","#0c0","#00f","#808080"))) + '<i class="abs" style="left:640px;top:100px;width:9px;height:9px;background:#fff"></i>')
   + '<div class="abs" style="left:760px;top:120px;width:230px;height:230px;border-radius:50%;border:16px solid #ffc24b;background:repeating-linear-gradient(0deg,#0004 0 3px,transparent 3px 40px),repeating-linear-gradient(90deg,#0004 0 3px,#f00 3px 40px);overflow:hidden"><i class="abs" style="left:83px;top:83px;width:37px;height:37px;background:#111"></i></div><i class="abs" style="left:950px;top:325px;width:150px;height:34px;border-radius:17px;background:#10233c;transform:rotate(45deg);transform-origin:0 50%"></i>',
 "windows-screenshot-shortcuts": '<div class="bg"></div>' + combo(110, key(WIN), key("Shift"), key("S", "hot"), pic=thumb("area")) + combo(340, key(WIN), key("PrtSc", "hot"), pic=thumb("full")) + combo(570, key("Alt"), key("PrtSc", "hot"), pic=thumb("win")),
 "chromebook-screenshot-keys": '<div class="bg"></div>' + combo(110, key(CAM, "hot"), pic=thumb("area")) + combo(340, key("Ctrl"), key(SHOW, "hot"), pic=thumb("full")) + combo(570, key("Ctrl"), key("Shift"), key(SHOW, "hot"), pic=thumb("area")),
 "iphone-full-page-screenshot": '<div class="bg"></div><div class="abs" style="left:190px;top:110px;width:330px;height:640px;background:#fff;border:14px solid #10233c;border-radius:54px;padding:70px 24px;overflow:hidden">' + (PHOTO + LINES) * 3 + '</div><i class="abs" style="left:176px;top:250px;width:14px;height:70px;background:#e2470f;border-radius:7px"></i><i class="abs" style="left:520px;top:290px;width:14px;height:100px;background:#e2470f;border-radius:7px"></i><div class="row abs" style="left:575px;top:370px;font-size:90px;color:#1558b0">➜</div><div class="abs" style="left:720px;top:40px;width:270px;height:720px;background:#fff;border:6px dashed #e2470f;border-radius:14px;padding:22px;overflow:hidden">' + (PHOTO + LINES) * 3 + '</div>',
}
def draw(name):
    with tempfile.TemporaryDirectory() as tmp:
        page, png = Path(tmp) / "p.html", Path(tmp) / "p.png"
        page.write_text(f"<!doctype html><meta charset=utf-8><style>{CSS}</style>{PICTURES[name]}")
        subprocess.run([BROWSER, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--user-data-dir={tmp}/u", "--window-size=1200,900", f"--screenshot={png}", page.as_uri()], check=True, capture_output=True, timeout=50)
        Image.open(png).convert("RGB").crop((0, 0, 1200, 800)).save(OUT / f"{name}.jpg", quality=88, optimize=True)
    return name
if __name__ == "__main__":
    with ThreadPoolExecutor(3) as pool:
        print(*pool.map(draw, sys.argv[1:] or PICTURES))
