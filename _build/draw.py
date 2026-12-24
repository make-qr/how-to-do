"""Draw the guide illustrations as assets/img/<name>.jpg (1200x800), then run images.py.

Usage: python _build/draw.py [name ...]   Needs Chrome or Edge.
These are simplified drawings, never copies of a real screen, and pages label them as illustrations.
"""
import subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image

OUT = Path(__file__).resolve().parent.parent / "assets" / "img"
BROWSER = next(p for p in (r"C:\Program Files\Google\Chrome\Application\chrome.exe",
                           r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe") if Path(p).exists())

CSS = """*{box-sizing:border-box;margin:0}body{width:1200px;height:800px;overflow:hidden;font-family:'Segoe UI',sans-serif;
background:#dcebfb;color:#10233c;position:relative}
.step{position:absolute;right:-60px;bottom:-60px;width:620px;height:420px;border:54px solid #c7ddf6;border-radius:60px}
.phone{position:absolute;left:390px;top:60px;width:420px;height:860px;background:#fff;border:14px solid #10233c;border-radius:58px;padding:52px 26px;box-shadow:0 24px 60px rgba(16,35,60,.25)}
.phone:before{content:'';position:absolute;top:14px;left:135px;width:120px;height:26px;border-radius:20px;background:#10233c}
h1{font-size:30px;text-align:center;margin:14px 0 22px}.row{display:flex;align-items:center;justify-content:space-between;
font-size:23px;padding:19px 18px;border-radius:14px;background:#f0f5fb;margin-bottom:12px}.row small{color:#8398b1;font-size:28px;line-height:1}
.hot{background:#fff;outline:5px solid #ffb21f;font-weight:600}.dim{color:#7f93ab}
.sw{width:66px;height:38px;border-radius:20px;background:#b9c5d3;position:relative;flex:none}.sw:after{content:'';position:absolute;width:30px;height:30px;top:4px;left:4px;border-radius:50%;background:#fff}
.on{background:#2fae5d}.on:after{left:32px}.b{max-width:78%;padding:15px 20px;border-radius:24px;font-size:22px;margin-bottom:14px;line-height:1.3}
.me{background:#2fae5d;color:#fff;margin-left:auto}.them{background:#e6ebf1}.c{text-align:center}
.av{border-radius:50%;display:flex;align-items:center;justify-content:center}.abs{position:absolute}"""
CHEVRON = "<small>›</small>"
PERSON = '<svg viewBox="0 0 24 24" width="58%" fill="#fff"><circle cx="12" cy="8" r="4.500"/><path d="M3.500 21a8.500 8.500 0 0 1 17 0z"/></svg>'
GEAR = '<svg viewBox="0 0 24 24" width="34" fill="none" stroke="#10233c" stroke-width="2.200"><circle cx="12" cy="12" r="3.500"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.800 2.800M16.200 16.200L19 19M19 5l-2.800 2.800M7.800 16.200L5 19" stroke-linecap="round"/></svg>'
LOCK = '<svg viewBox="0 0 24 24" width="%s" style="vertical-align:-3px" fill="none" stroke="%s" stroke-width="2.400"><rect x="4.500" y="11" width="15" height="10" rx="2.500" fill="%s"/><path d="%s" stroke-linecap="round"/></svg>'
SHUT, OPEN = "M8 11V7.500a4 4 0 0 1 8 0V11", "M8 11V6.500a4 4 0 0 1 7.700-1.500"

def row(text, end=CHEVRON, cls=""):
    return f'<div class="row {cls}"><span>{text}</span>{end}</div>'
def switch(on): return f'<span class="sw {"on" if on else ""}"></span>'
def phone(body, style=""): return f'<div class="step"></div><div class="phone" style="{style}">{body}</div>'
def avatar(x, y, size, color):
    return f'<div class="av abs" style="left:{x}px;top:{y}px;width:{size}px;height:{size}px;background:{color}">{PERSON}</div>'

PICTURES = {
    "turn-off-mutual-friends-snapchat": '<div class="step"></div><svg class="abs" width="1200" height="800" fill="none" stroke="#8fb3dc" stroke-width="7" stroke-dasharray="4 18" stroke-linecap="round"><path d="M330 340L600 215L870 340M330 340L600 400L870 340"/></svg>'
        + avatar(220, 230, 220, "#1558b0") + avatar(760, 230, 220, "#1558b0") + avatar(540, 155, 120, "#8fa6c0") + avatar(540, 340, 120, "#8fa6c0")
        + '<div class="row abs hot" style="left:330px;top:530px;width:540px;font-size:32px;padding:26px 30px">Mutual friends' + switch(False) + "</div>",
    "snap-mutual-settings": phone(f'<div class="hot abs" style="right:26px;top:58px;border-radius:50%;padding:12px;line-height:0">{GEAR}</div><div class="av" style="width:150px;height:150px;background:#1558b0;margin:50px auto 14px">{PERSON}</div><h1>Your profile</h1>' + row("My Story") + row("Friends") + row("Snap Map")),
    "snap-mutual-toggle": phone("<h1>Mutual Friends</h1>" + row("Show Mutual Friends", switch(False), "hot") + '<p class="dim" style="font-size:20px;padding:4px 10px 24px;line-height:1.4">When this is off, shared friends don’t show between you and other people.</p>' + row("See Me in Find Friends") + row("See My Location")),
    "change-siri-name": phone('<div class="av" style="width:250px;height:250px;margin:170px auto 40px;background:conic-gradient(#5ac8fa,#7a5cff,#ff5fa2,#ffb21f,#5ac8fa);filter:blur(1px)"><div style="width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.55)"></div></div><p class="c dim" style="font-size:26px">Listening…</p>', "left:640px")
        + '<div class="abs" style="left:110px;top:270px;background:#1558b0;color:#fff;border-radius:44px 44px 10px 44px;padding:46px 54px;font-size:60px;font-weight:650">“Hey Jarvis”</div>',
    "siri-vocal-shortcuts": phone("<h1>Accessibility</h1>" + '<p class="dim" style="font-size:19px;margin:0 8px 10px">SPEECH</p>' + row("Live Speech") + row("Personal Voice") + row("Vocal Shortcuts", CHEVRON, "hot") + '<p class="dim" style="font-size:19px;margin:22px 8px 10px">GENERAL</p>' + row("Siri") + row("Guided Access")),
    "siri-new-name": phone('<h1 style="margin-top:50px">Say “Jarvis”</h1><p class="c dim" style="font-size:23px">Time 2 of 3</p><div style="display:flex;gap:14px;align-items:center;justify-content:center;height:230px">' + "".join(f'<i style="width:16px;height:{h}px;border-radius:9px;background:#1558b0"></i>' for h in (46, 96, 160, 210, 130, 180, 90, 50)) + "</div>" + '<div style="display:flex;gap:18px;justify-content:center">' + "".join(f'<i style="width:26px;height:26px;border-radius:50%;background:{c}"></i>' for c in ("#2fae5d", "#ffb21f", "#cfd9e5")) + "</div>"),
    "turn-off-encrypted-messages-iphone": phone('<div style="height:110px"></div><div class="b them">Dinner at 7?</div><div class="b me">See you there</div><div class="b them">Great, bring Sam</div><div class="b me">Will do</div>', "left:170px")
        + '<div class="abs av" style="left:680px;top:190px;width:400px;height:400px;background:#1558b0">' + LOCK % ("54%", "#fff", "#ffb21f", OPEN) + "</div>",
    "imessage-encrypted-label": phone('<h1 style="margin-bottom:6px">Sam</h1><p class="hot c" style="font-size:20px;border-radius:14px;padding:10px;margin:0 20px 26px">' + LOCK % ("22", "#10233c", "none", SHUT) + ' Encrypted</p><div class="b them">Are we still on for Friday?</div><div class="b me">Yes, 6 pm works</div><div class="b them">Perfect, see you then</div><div class="b me">Sending the address</div>'),
    "imessage-rcs-toggle": phone("<h1>RCS Messaging</h1>" + row("RCS Messaging", switch(True)) + row("End-to-End<br>Encryption (Beta)", switch(False), "hot") + row("RCS Business<br>Messages", switch(True))),
}

def draw(name):
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
        page, shot = Path(folder, "p.html"), Path(folder, "p.png")
        page.write_text(f"<!DOCTYPE html><meta charset=utf-8><style>{CSS}</style>{PICTURES[name]}", encoding="utf-8")
        subprocess.run([BROWSER, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--user-data-dir={folder}/u",
                        "--window-size=1200,1000", f"--screenshot={shot}", page.as_uri()], check=True, capture_output=True, timeout=60)
        with Image.open(shot) as image:
            image.convert("RGB").crop((0, 0, 1200, 800)).save(OUT / f"{name}.jpg", quality=90)

if __name__ == "__main__":
    names = sys.argv[1:] or list(PICTURES)
    with ThreadPoolExecutor(3) as pool:
        list(pool.map(draw, names))
    print(f"{len(names)} illustrations drawn")
