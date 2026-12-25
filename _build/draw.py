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

def disc(size, color, inside="", style=""):
    return f'<div class="av" style="width:{size}px;height:{size}px;background:{color};color:#fff;font-size:{size // 2}px;flex:none;{style}">{inside}</div>'
def tiles(colors, pick=-1):
    return '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">' + "".join(
        f'<div class="{"hot" if i == pick else ""}" style="height:120px;border-radius:14px;background:{c};display:flex;align-items:center;justify-content:center;font-size:54px">{face}</div>'
        for i, (c, face) in enumerate(colors)) + "</div>"
REACTIONS = [("#ffe3a8", "👏"), ("#cfe4fb", "😂"), ("#d8f1df", "🎉"), ("#f8d7e4", "🤯")]
KEYBOARD = '<div style="margin:0 -26px;padding:16px 14px;background:#d4dbe4;display:grid;grid-template-columns:repeat(8,1fr);gap:9px">' + '<i style="height:44px;border-radius:7px;background:#fff"></i>' * 24 + "</div>"

def window(body):
    dots = "".join(f'<i style="width:20px;height:20px;border-radius:50%;background:{c}"></i>' for c in ("#ff6b5e", "#ffbd2e", "#2fae5d"))
    return f'<div class="step"></div><div class="abs" style="left:170px;top:90px;width:860px;height:620px;border-radius:26px;background:#fff;overflow:hidden;box-shadow:0 24px 60px #10233c26"><div style="display:flex;gap:12px;padding:24px 28px;background:#10233c">{dots}</div><div style="padding:34px 44px;font-size:28px">{body}</div></div>'
def button(text, cls="", color="#1558b0"):
    return f'<b class="{cls}" style="padding:12px 26px;border-radius:12px;color:{color}">{text}</b>'
def glass(solid):
    fill = "#fff" if solid else "#ffffff4d"
    edge = "#ffffff00" if solid else "#ffffffb3"
    panel = lambda h: f'<div style="height:{h}px;border-radius:24px;margin-bottom:18px;background:{fill};border:3px solid {edge};padding:18px"><i style="display:block;width:55%;height:14px;border-radius:7px;background:#10233c{"" if solid else "80"}"></i></div>'
    return f'<div class="abs" style="left:{690 if solid else 190}px;top:90px;width:320px;height:620px;border-radius:52px;border:14px solid #10233c;background:linear-gradient(150deg,#7a5cff,#2f8be6 45%,#ffb21f);padding:60px 20px 0">{panel(110)}{panel(110)}{panel(170)}</div>'

PICTURES = {
    "delete-x-history": '<div class="step"></div><svg class="abs" style="left:150px;top:220px" width="330" height="330" viewBox="0 0 24 24" fill="none" stroke="#1558b0" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.500" fill="#fff"/><path d="M12 6.500V12l3.800 2.400"/></svg><b class="abs" style="left:515px;top:290px;font-size:110px;color:#8fb3dc;font-weight:400">→</b><svg class="abs" style="left:690px;top:190px" width="380" height="380" viewBox="0 0 24 24" fill="none" stroke="#10233c" stroke-width="1.400" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l-1 13H7z" fill="#fff"/><path d="M4.500 8h15M9.500 8V5.500h5V8" stroke="#ffb21f" stroke-width="1.800"/><path d="M10 11.500v6M14 11.500v6"/></svg>',
    "x-clear-searches": phone('<div class="row" style="margin-top:20px;border-radius:30px"><span class="dim">Search</span><small>⌕</small></div><div style="display:flex;justify-content:space-between;align-items:center;padding:14px 10px 20px;font-size:25px"><b>Recent searches</b><b class="hot av" style="width:50px;height:50px;font-size:26px">✕</b></div>' + row("weather today") + row("football scores") + row("pasta recipe") + row("train times")),
    "x-history-videos": phone('<h1>History</h1><div style="display:flex;justify-content:space-between;font-size:18px;padding:0 4px 20px"><span class="dim">Bookmarks</span><span class="dim">Likes</span><b style="border-bottom:5px solid #1558b0;padding-bottom:6px">Videos</b><span class="dim">Articles</span></div><div style="height:180px;border-radius:18px;background:#10233c;display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" width="70" fill="#fff"><path d="M7 4.500v15l13-7.500z"/></svg></div><div class="row hot" style="margin:18px 0 22px;color:#c0392b;font-size:22px">Remove from history</div><div style="height:180px;border-radius:18px;background:#8fa6c0"></div>'),
    "x-delete-grok-chats": phone('<h1>Grok</h1><p class="dim" style="font-size:19px;margin:0 8px 10px">DATA SHARING</p>' + row("Allow training", switch(False)) + row("Personalize Grok", switch(False)) + '<p class="dim" style="font-size:19px;margin:26px 8px 10px">YOUR CHATS</p>' + '<div class="row hot" style="color:#c0392b">Delete Conversation<br>History</div>'),
    "remove-open-to-work-linkedin": '<div class="step"></div>' + avatar(180, 220, 310, "#1558b0") + '<div class="abs" style="left:168px;top:208px;width:334px;height:334px;border-radius:50%;border:26px solid #2fae5d"></div><b class="abs" style="left:215px;top:560px;width:240px;text-align:center;font-size:30px;color:#1d7a41">#OpenToWork</b><b class="abs" style="left:560px;top:300px;font-size:110px;color:#8fb3dc;font-weight:400">→</b>' + avatar(720, 220, 310, "#1558b0"),
    "linkedin-open-box": window(f'<div style="display:flex;gap:30px;align-items:center;margin-bottom:34px">{disc(150, "#1558b0", PERSON, "outline:12px solid #2fae5d")}<div><b style="font-size:36px">Your name</b><p class="dim">Your headline</p></div></div><div style="background:#eaf6ee;border-radius:20px;padding:28px 30px;display:flex;justify-content:space-between;align-items:center"><div><b>Open to work</b><p class="dim" style="font-size:24px">Your job titles</p></div><span class="hot" style="width:76px;height:76px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" width="38" fill="none" stroke="#10233c" stroke-width="2.200" stroke-linejoin="round"><path d="M4 20l1-4.500L16 4.500l3.500 3.500-11 11z"/></svg></span></div>'),
    "linkedin-open-delete": window('<b style="font-size:34px">Edit job preferences</b><div style="height:24px"></div>' + row("Job titles") + row("Locations") + row("Who can see this") + '<div style="display:flex;justify-content:space-between;margin-top:30px">' + button("Delete from profile", "hot", "#c0392b") + '<b style="padding:12px 34px;border-radius:30px;background:#1558b0;color:#fff">Save</b></div>'),
    "remove-yahoo-search-chrome": window('<div style="border:4px solid #d4dbe4;border-radius:44px;padding:20px 32px;margin-bottom:40px" class="dim">Search the web</div><div style="display:grid;gap:22px"><div style="display:flex;justify-content:space-between;align-items:center;background:#fdecea;border-radius:20px;padding:28px 32px"><s>Unwanted search engine</s><b style="color:#c0392b;font-size:44px;line-height:1">✕</b></div><div class="hot" style="display:flex;justify-content:space-between;align-items:center;background:#eaf6ee;border-radius:20px;padding:28px 32px"><b>The one you chose</b><b style="color:#1d7a41;font-size:40px;line-height:1">✓</b></div></div>'),
    "chrome-search-engine": window('<b style="font-size:34px">Settings</b><p class="dim" style="margin:8px 0 26px">Search engine</p><div class="row" style="font-size:28px;padding:22px 28px"><span>Search engine used in the address bar</span></div><div class="row" style="font-size:28px;padding:18px 28px"><b>Yahoo</b>' + button("Change", "hot") + "</div>" + '<div class="row" style="font-size:28px;padding:22px 28px"><span>Manage search engines and site search</span><small>›</small></div>'),
    "chrome-extensions": window('<b style="font-size:34px">Extensions</b><div style="height:26px"></div><div class="row" style="font-size:28px;padding:26px 28px">Password manager' + switch(True) + '</div><div class="row hot" style="font-size:28px;padding:26px 28px">Search Helper (unknown)<b style="color:#c0392b">Remove</b></div><div class="row" style="font-size:28px;padding:26px 28px">Ad blocker' + switch(True) + "</div>"),
    "remove-liquid-glass-iphone": '<div class="step"></div>' + glass(False) + '<b class="abs" style="left:545px;top:320px;font-size:110px;color:#8fb3dc;font-weight:400">→</b>' + glass(True),
    "liquid-glass-slider": phone('<h1>Liquid Glass</h1><div style="height:210px;border-radius:26px;margin:14px 0 30px;background:linear-gradient(150deg,#7a5cff,#2f8be6 50%,#ffb21f);display:flex;align-items:center;justify-content:center"><div style="width:76%;padding:26px;border-radius:22px;background:#ffffffd9;font-size:22px;font-weight:600;text-align:center">Notification</div></div><div class="hot" style="border-radius:20px;padding:34px 24px"><div style="height:10px;border-radius:5px;background:linear-gradient(90deg,#1558b0 82%,#d4dbe4 82%);position:relative"><i style="position:absolute;left:76%;top:-15px;width:40px;height:40px;border-radius:50%;background:#fff;border:3px solid #1558b0"></i></div></div><div class="dim" style="display:flex;justify-content:space-between;font-size:20px;padding:14px 8px"><span>Clear</span><span>Tinted</span></div>'),
    "liquid-glass-reduce": phone('<h1 style="font-size:27px">Display &amp; Text Size</h1>' + row("Bold Text", switch(False)) + row("Larger Text") + row("Reduce Transparency", switch(True), "hot") + row("Increase Contrast", switch(False)) + row("Color Filters")),
    "add-highlights-tiktok": phone(f'<div style="margin:36px auto 10px;width:130px">{disc(130, "#1558b0", PERSON)}</div><h1>Your profile</h1><div style="display:flex;gap:20px;justify-content:center">' + "".join(f'<div class="c" style="font-size:19px">{disc(98, color, icon, ring)}<p style="margin-top:8px">{name}</p></div>' for color, icon, name, ring in (("#ffb21f", "★", "Best of", "outline:5px solid #ffb21f;outline-offset:5px"), ("#2fae5d", "?", "Q&amp;A", ""), ("#7a5cff", "✈", "Travel", ""))) + "</div>"),
    "tiktok-highlights-create": phone(f'<div style="margin:36px auto 10px;width:140px">{disc(140, "#1558b0", PERSON)}</div><h1>Your profile</h1>' + row("Create Story Highlights", "<small>+</small>", "hot") + tiles([("#e6ebf1", ""), ("#e6ebf1", "")])),
    "tiktok-highlights-name": phone(f'<h1>New Highlight</h1><div style="margin:10px auto 14px;width:190px">{disc(190, "#ffb21f", "★")}</div><p class="c dim" style="font-size:21px;margin-bottom:26px">Choose a cover</p>' + row("Best of 2026", "", "hot") + '<div class="row" style="background:#1558b0;color:#fff;justify-content:center;font-weight:600">Publish</div>'),
    "gifs-youtube-comments": '<div class="step"></div><div class="abs" style="left:250px;top:110px;width:700px;height:300px;border-radius:26px;background:#10233c;display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" width="120" fill="#fff"><path d="M7 4.500v15l13-7.500z"/></svg></div><div class="abs" style="left:250px;top:440px;width:700px;background:#fff;border-radius:26px;padding:26px;display:flex;gap:24px;align-items:center">' + disc(84, "#1558b0", PERSON) + '<div class="av" style="width:230px;height:150px;border-radius:18px;background:#ffe3a8;font-size:80px">👏</div><b style="font-size:34px;border:4px solid #ffb21f;border-radius:12px;padding:6px 18px">GIF</b></div>',
    "youtube-gif-button": phone('<div style="height:190px;margin:0 -26px 20px;background:#10233c;display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" width="70" fill="#fff"><path d="M7 4.500v15l13-7.500z"/></svg></div><p style="font-size:23px;font-weight:600;margin-bottom:14px">Comments</p><div class="b them" style="font-size:19px">Great video!</div><div class="row" style="margin-top:40px"><span class="dim">Add a comment…</span><b class="hot" style="padding:6px 14px;border-radius:10px">GIF</b></div>' + KEYBOARD),
    "youtube-gif-picker": phone('<h1>Choose a GIF</h1><div class="row"><span>applause</span><small>⌕</small></div>' + tiles(REACTIONS + [("#e3dcfb", "🙌"), ("#dfe8f1", "👍")], 0)),
    "turn-off-active-status-tiktok": '<div class="step"></div>' + avatar(190, 210, 300, "#1558b0") + '<i class="abs" style="left:400px;top:420px;width:84px;height:84px;border-radius:50%;background:#2fae5d;border:10px solid #dcebfb"></i><b class="abs" style="left:545px;top:300px;font-size:110px;color:#8fb3dc;font-weight:400">→</b>' + avatar(710, 210, 300, "#1558b0") + '<i class="abs" style="left:920px;top:420px;width:84px;height:84px;border-radius:50%;background:#b9c5d3;border:10px solid #dcebfb"></i><div class="row abs hot" style="left:350px;top:550px;width:500px;font-size:32px;padding:24px 30px">Activity status' + switch(False) + "</div>",
    "tiktok-active-menu": phone('<h1 style="font-size:27px">Settings and privacy</h1>' + row("Account") + row("Privacy") + row("Security") + row("Notifications") + row("Direct messages", CHEVRON, "hot") + row("Language")),
    "tiktok-active-off": phone('<h1>Activity status</h1><p class="dim" style="font-size:20px;padding:0 10px 20px;line-height:1.4">Who can see when you’re active</p>' + row("Friends", '<i style="width:32px;height:32px;border-radius:50%;border:3px solid #b9c5d3"></i>') + row("No one", '<i style="width:32px;height:32px;border-radius:50%;border:10px solid #1558b0"></i>', "hot")),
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
