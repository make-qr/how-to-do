# -*- coding: utf-8 -*-
"""Generate the local white-screen site."""
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parent

LANGS = [
    ("en", "English"), ("de", "Deutsch"), ("fr", "Français"), ("es", "Español"),
    ("uk", "Українська"), ("pl", "Polski"), ("it", "Italiano"), ("tr", "Türkçe"),
    ("pt", "Português"), ("sv", "Svenska"), ("ja", "日本語"), ("ms", "Malay"),
    ("ko", "한국어"), ("vi", "Tiếng Việt"),
]

COLORS = [
    ("", "White Screen", "#FFFFFF", "white"),
    ("black-screen", "Black Screen", "#000000", "black"),
    ("red-screen", "Red Screen", "#FF0000", "red"),
    ("green-screen", "Green Screen", "#00FF00", "green"),
    ("blue-screen", "Blue Screen", "#0000FF", "blue"),
    ("yellow-screen", "Yellow Screen", "#FFE14A", "yellow"),
    ("orange-screen", "Orange Screen", "#FF8A00", "orange"),
    ("pink-screen", "Pink Screen", "#F7C1D0", "pink"),
    ("grey-screen", "Grey Screen", "#8E8E8E", "grey"),
    ("purple-screen", "Purple Screen", "#7A3FF2", "purple"),
]

LEFT_COLORS = ["yellow-screen", "orange-screen", "pink-screen", "grey-screen", "purple-screen", "zoom-lighting", "ring-light"]
BOTTOM = ["", "black-screen", "red-screen", "green-screen", "blue-screen"]

PRANKS = [
    ("blue-screen-of-death-windows", "Death Screen XP", "#0000aa"),
    ("blue-screen-of-death-windows-10", "Death Screen 10", "#0078d7"),
    ("broken-screen", "Broken Screen", "#9bb7d4"),
    ("radar-screen", "Radar Screen", "#063"),
    ("hacker-simulator", "Hacker Simulator", "#021"),
    ("hacker-screen", "Hacker Typer", "#030"),
    ("fake-video-call", "Video Call", "#222"),
    ("fake-zoom-call", "Zoom Call", "#0e71eb"),
    ("fake-teams-call", "Teams Call", "#5b5fc7"),
    ("fake-slack-huddle", "Slack Huddle", "#3f0e40"),
    ("windows-xp-boot-screen", "XP Boot", "#111"),
    ("extensions/fly-on-the-screen", "Fly", "#333"),
]
UPDATES = [
    ("fake-windows-10-update-screen", "Windows 10", "#0078d7"),
    ("fake-windows-11-update-screen", "Windows 11", "#0c1b2a"),
    ("fake-windows-xp-update-screen", "Windows XP", "#245edb"),
    ("fake-mac-os-x-update-screen", "Mac OS X", "#111"),
    ("fake-ubuntu-22-04-update-screen", "Ubuntu 22.04", "#2c001e"),
    ("fake-chrome-os-update-screen", "Chrome OS", "#f1f3f4"),
    ("fake-android-update", "Android", "#111"),
]
SAVERS = [
    ("dvd-screensaver", "DVD", "#111"),
    ("flip-clock-screensaver", "Flip Clock", "#111"),
    ("motivational-quote-screensaver", "Quotes", "#222"),
    ("no-signal-smpte-color-bars-screensaver", "No signal", "#c0c000"),
    ("matrix-screensaver", "Matrix", "#030"),
    ("fireplace-screen", "Fireplace", "#3a1204"),
    ("waves-screen", "Waves", "#0b3a5a"),
    ("white-noise", "White Noise", "#888"),
    ("pink-noise", "Pink Noise", "#c48"),
    ("brown-noise", "Brown Noise", "#643"),
    ("countdown-timer", "Countdown", "#111"),
    ("stopwatch", "Stopwatch", "#111"),
    ("qr-code-screensaver", "QR Code", "#fff"),
]


def href(from_slug, to_slug):
    start = from_slug if from_slug else "."
    target = "index.html" if not to_slug else to_slug + "/index.html"
    return os.path.relpath(target, start).replace("\\", "/")


def asset(from_slug, path):
    start = from_slug if from_slug else "."
    return os.path.relpath(path, start).replace("\\", "/")


def esc(s):
    return (s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;"))


def chip(slug, label, color, current, here):
    mark = " current" if slug == current else ""
    return f'<a class="{mark.strip()}" href="{href(here, slug)}"><span class="chip" style="background:{color}"></span>{esc(label)}</a>'


def tiles(items, here, current):
    bits = []
    for slug, label, color in items:
        mark = " current" if slug == current else ""
        fg = "#111" if color.lower() in ("#fff", "#ffffff", "#f1f3f4", "#ffe14a") else "#fff"
        bits.append(
            f'<div class="tile{mark}"><a href="{href(here, slug)}">'
            f'<div class="tile-color" style="background:{color};color:{fg}"></div>'
            f'<div>{esc(label)}</div></a></div>'
        )
    return "".join(bits)


def header(here, nav):
    links = [("colors", "Colors", ""), ("pranks", "Pranks", "hacker-screen"),
             ("updates", "Fake updates", "fake-windows-10-update-screen"),
             ("savers", "Screensavers", "dvd-screensaver")]
    nav_html = "".join(
        f'<a href="{href(here, slug)}" data-i18n="{key}" class="{"active" if key == nav else ""}">{label}</a>'
        for key, label, slug in links
    )
    langs = "".join(f'<button type="button" data-lang="{code}">{name}</button>' for code, name in LANGS)
    return f'''<header class="header">
      <a class="logo" href="{href(here, "")}">WS</a>
      <a class="rating" href="{href(here, "contact-us")}" title="Local feedback">★ 8.4</a>
      <nav class="nav">{nav_html}</nav>
      <div class="header-actions">
        <button class="share-btn" id="share-btn" type="button" data-i18n="share">Share</button>
        <span class="share-status" id="share-status" hidden data-i18n="copied">Copied</span>
        <div class="lang"><button class="lang-btn" id="lang-btn" type="button">English</button><div class="lang-menu">{langs}</div></div>
      </div>
    </header>'''


def footer(here):
    return f'''<footer class="footer">
      <nav>
        <a href="{href(here, "calcs/combination-sum-calculator")}">Combination Sum Calculator</a>
        <a href="{href(here, "calcs/money-weight-calculator")}">Money Weight Calculator</a>
        <a href="{href(here, "privacy-policy")}" data-i18n="privacy">Privacy policy</a>
        <a href="{href(here, "terms-and-conditions")}" data-i18n="terms">Terms &amp; conditions</a>
        <a href="{href(here, "contact-us")}" data-i18n="contact">Contact us</a>
      </nav>
      <div class="themes" role="group" aria-label="Theme">
        <button type="button" data-theme="light" aria-label="Light theme">Light</button>
        <button type="button" data-theme="system" aria-label="Follow system theme">System</button>
        <button type="button" data-theme="dark" aria-label="Dark theme">Dark</button>
      </div>
    </footer>
    <dialog id="popup-warning"><h2>Please allow pop-ups</h2><p>The browser blocked the extra window. Allow pop-ups for this site, then try Open on all screens again.</p><button class="solid" type="button">OK, got it</button></dialog>'''


def uses_html(items):
    blocks = "".join(f'<article class="use"><h2>{esc(t)}</h2><p>{esc(p)}</p></article>' for t, p in items)
    return f'<section class="uses"><p class="section-label">People use this for</p><div class="uses-grid">{blocks}</div></section>'


def faq_html(items):
    if not items:
        return ""
    blocks = "".join(f'<article class="faq-item"><h3>{esc(q)}</h3><p>{esc(a)}</p></article>' for q, a in items)
    return f'<section class="faq"><h2>FAQ</h2>{blocks}</section>'


def rail_for(group, here, current):
    if group == "colors":
        items = []
        for slug, title, color, _ in COLORS:
            if slug in LEFT_COLORS or slug == "zoom-lighting":
                items.append((slug, title.replace(" Screen", ""), color))
        items = [
            ("yellow-screen", "Yellow Screen", "#FFE14A"),
            ("orange-screen", "Orange Screen", "#FF8A00"),
            ("pink-screen", "Pink Screen", "#F7C1D0"),
            ("grey-screen", "Grey Screen", "#8E8E8E"),
            ("purple-screen", "Purple Screen", "#7A3FF2"),
            ("zoom-lighting", "Zoom Light", "#F3D7B5"),
            ("ring-light", "Ring Light", "#F6E2C8"),
        ]
        return "".join(chip(s, l, c, current, here) for s, l, c in items)
    if group == "pranks":
        pick = [p for p in PRANKS if p[0] in ("hacker-screen", "blue-screen-of-death-windows-10", "fake-zoom-call", "fake-teams-call", "fake-slack-huddle")]
        return "".join(chip(s, l, c, current, here) for s, l, c in pick)
    if group == "updates":
        pick = [p for p in UPDATES if p[0] in ("fake-android-update", "fake-windows-11-update-screen")] + [("windows-xp-boot-screen", "XP Boot Screen", "#111")]
        return "".join(chip(s, l, c, current, here) for s, l, c in pick)
    pick = [p for p in SAVERS if p[0] in ("white-noise", "brown-noise", "pink-noise", "qr-code-screensaver", "countdown-timer", "stopwatch")]
    return "".join(chip(s, l, c, current, here) for s, l, c in pick)


def galleries(here, current):
    return f'''
      <p class="section-label">Prank screens</p><div class="tiles">{tiles(PRANKS, here, current)}</div>
      <p class="section-label">Fake update screens</p><div class="tiles">{tiles(UPDATES, here, current)}</div>
      <p class="section-label">Screensaver screens</p><div class="tiles">{tiles(SAVERS, here, current)}</div>
    '''


def swatches(here, current):
    bits = []
    for slug, title, color, _ in COLORS:
        if slug not in BOTTOM and slug != "":
            if slug not in ("", "black-screen", "red-screen", "green-screen", "blue-screen"):
                continue
        if slug not in ("", "black-screen", "red-screen", "green-screen", "blue-screen"):
            continue
        mark = " current" if slug == current else ""
        bits.append(
            f'<div class="swatch{mark}"><a href="{href(here, slug)}"><div class="swatch-color" style="background:{color}"></div><div>{esc(title)}</div></a></div>'
        )
    return f'<div class="swatches">{"".join(bits)}</div>'


def page(slug, title, desc, h1, nav, group, kind, attrs, use, faq=None, video=False, tools=True):
    attr = " ".join(f'data-{k}="{esc(v)}"' for k, v in attrs.items())
    css = asset(slug, "css/site.css") + "?v=4"
    js_shell = asset(slug, "js/shell.js") + "?v=4"
    js_engine = asset(slug, "js/engine.js") + "?v=4"
    icon = asset(slug, "favicon.svg")
    video_html = ""
    if video:
        video_html = '''<section class="video-wrap"><h2>White screen video</h2>
          <button class="video-face" id="yt-play" type="button" data-video="IIpDkAdxQqU">Play the one-hour white screen</button></section>'''
    tool_html = ""
    if tools:
        tool_html = f'''
        <div class="stage-row">
          <aside class="rail">{rail_for(group, slug, slug)}</aside>
          <div class="preview" id="preview"><div id="live"></div></div>
          <aside class="side" id="side"></aside>
        </div>
        <div class="actions">
          <button class="ghost" id="open-all" type="button" data-i18n="open">Open on all screens</button>
          <button class="ghost" id="close-all" type="button" hidden data-i18n="close">Close on all screens</button>
        </div>
        <form class="rate" id="rate"><span data-i18n="rate">Rate this tool</span>
          <span class="stars">{"".join(f'<button type="button" data-star="{i}" aria-label="{i} stars">★</button>' for i in range(1, 6))}</span>
          <button class="solid" type="submit" data-i18n="send">Send</button>
          <span class="rate-thanks" hidden data-i18n="thanks">Thanks!</span>
        </form>
        {swatches(slug, slug)}
        {galleries(slug, slug)}
        <div id="extra"></div>
        '''
    html = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<meta name="theme-color" content="#eef4fb">
<link rel="icon" href="{icon}">
<link rel="stylesheet" href="{css}">
<script>!function(){{try{{var e=localStorage.getItem("theme-preference")||"system",t="dark"===e||"light"!==e&&matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.setAttribute("data-theme",t?"dark":"light");var m=document.querySelector('meta[name="theme-color"]');m&&m.setAttribute("content",t?"#0c1830":"#eef4fb")}}catch(e){{document.documentElement.setAttribute("data-theme","dark")}}}}()</script>
</head>
<body data-kind="{kind}" {attr}>
{header(slug, nav)}
<main>
  <h1>{esc(h1)}</h1>
  {tool_html}
  {video_html}
  {uses_html(use)}
  {faq_html(faq or [])}
</main>
{footer(slug)}
<script src="{js_shell}"></script>
<script src="{js_engine}"></script>
</body>
</html>
'''
    out = ROOT / "index.html" if not slug else ROOT / slug / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html, encoding="utf-8")
    print(out.relative_to(ROOT))


def legal(slug, title, h1, body):
    css = asset(slug, "css/site.css") + "?v=4"
    icon = asset(slug, "favicon.svg")
    html = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<link rel="icon" href="{icon}">
<link rel="stylesheet" href="{css}">
<script>!function(){{try{{var e=localStorage.getItem("theme-preference")||"system",t="dark"===e||"light"!==e&&matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.setAttribute("data-theme",t?"dark":"light");var m=document.querySelector('meta[name="theme-color"]');m&&m.setAttribute("content",t?"#0c1830":"#eef4fb")}}catch(e){{document.documentElement.setAttribute("data-theme","dark")}}}}()</script>
</head>
<body data-kind="legal">
{header(slug, "")}
<main class="legal"><h1>{esc(h1)}</h1>{body}</main>
{footer(slug)}
<script src="{asset(slug, "js/shell.js") + "?v=4"}"></script>
</body>
</html>
'''
    out = ROOT / slug / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html, encoding="utf-8")
    print(out.relative_to(ROOT))


FAQ_COLOR = [
    ("Is fullscreen really blank?", "Click the preview or press F. The browser chrome hides and you get a solid page. Esc brings the controls back."),
    ("Does this use the camera?", "Color screens do not. Only Ring Light asks for the camera, and that picture stays in the browser."),
    ("Can I check a monitor with this?", "A flat color makes stuck and dead pixels easier to see. It is a quick look, not a lab instrument."),
    ("Can I download the color?", "Yes. Pick a size, including phone 1080×1920, and save a PNG of the color currently on screen."),
]


def main():
    for slug, title, color, name in COLORS:
        label = title.replace(" Screen", "")
        page(
            slug,
            f"{title} · Full screen",
            f"Open a full-screen {label.lower()} page in the browser. Use it as light, a blank backdrop, or a flat color for checking a display.",
            title,
            "colors",
            "colors",
            "color",
            {"color": color, "label": label},
            [
                (f"{label} as a light", "A laptop or phone at full brightness is enough to read, fill a face on a call, or trace a drawing."),
                (f"{label} to check a display", "Dust, fingerprints, and stuck pixels show up against one flat color."),
                ("A blank page", "Hide menus and leave a quiet screen on a second monitor."),
            ],
            FAQ_COLOR,
            video=(slug == ""),
        )
    page("zoom-lighting", "Zoom Lighting — webcam fill light",
         "Turn a spare screen into a fill light. Drag the Kelvin slider from warm to daylight.",
         "Zoom Lighting", "colors", "colors", "zoom", {},
         [("Fill light for a call", "Park this page on a second screen beside your face."),
          ("Match the room", "Warmer Kelvin for evening, cooler for daylight."),
          ("No extra lamp", "The panel backlight is the lamp.")])
    page("ring-light", "Ring Light — makeup mirror",
         "A ring of light around your camera preview. Thickness and color temperature stay in the browser.",
         "Ring Light", "colors", "colors", "ring", {},
         [("Makeup mirror", "The ring sits around a mirrored camera preview."),
          ("Selfie fill", "Warmer light for evening, cooler for daylight."),
          ("Private preview", "The camera stream is not uploaded.")])
    page("broken-screen", "Fake Broken Screen",
         "A full-screen glass crack for a harmless prank.",
         "Fake Broken Screen", "pranks", "pranks", "broken", {},
         [("A quick scare", "Leave it fullscreen on an unattended laptop, then reveal the joke."),
          ("A shot for a video", "Use the crack as a browser source."),
          ("A new pattern", "Generate another crack without reloading.")])
    page("radar-screen", "Fake Radar Screen",
         "A sweeping radar dial drawn in the browser.",
         "Fake Radar Screen", "pranks", "pranks", "radar", {},
         [("A control-room look", "Fullscreen it behind a desk or a stream."),
          ("A prop", "The sweep and blips are drawn locally."),
          ("Restart", "Clear the blips and let new ones appear.")])
    page("hacker-simulator", "Hacker Simulator",
         "A self-running fake console with a log, a packet list, and a network sketch.",
         "Hacker Simulator", "pranks", "pranks", "hacksim", {},
         [("Hands-free backdrop", "The log scrolls without typing."),
          ("A stream background", "Fullscreen the green console."),
          ("Not a real scan", "No packets leave the browser.")])
    page("hacker-screen", "Hacker Typer",
         "Every key prints the next characters of a made-up source file.",
         "Hacker Typer", "pranks", "pranks", "typer", {},
         [("Type anything", "The keys do not matter; the file advances."),
          ("Speed", "One to sixteen characters per key."),
          ("Safe text", "The page never runs the text as code.")])
    page("fake-video-call", "Fake Video Call",
         "A meeting grid with names, a clock, and a leave button. Nothing is recorded.",
         "Fake Video Call", "pranks", "pranks", "call", {"call": "generic"},
         [("Look busy", "A dark grid of people reads as a call from across the room."),
          ("Change the room", "Add or remove tiles and edit your name."),
          ("Leave", "The hang-up button shows a rejoin screen.")])
    page("fake-zoom-call", "Fake Zoom Call",
         "A blue-accent meeting grid for a harmless prank. Nothing is recorded.",
         "Fake Zoom Call", "pranks", "pranks", "call", {"call": "zoom"},
         [("Gallery tiles", "A speaking outline moves between people."),
          ("No account", "There is no meeting link and no sign-in."),
          ("Leave and rejoin", "The red button ends the picture, not a real call.")])
    page("fake-teams-call", "Fake Teams Call",
         "Rounded tiles and a purple speaking glow. Nothing is recorded.",
         "Fake Teams Call", "pranks", "pranks", "call", {"call": "teams"},
         [("A familiar pill bar", "Mic, camera, and leave sit in a rounded bar."),
          ("Initials", "Each tile shows a colored monogram."),
          ("Not signed in", "No workplace account is used.")])
    page("fake-slack-huddle", "Fake Slack Huddle",
         "A sidebar and a row of avatar bubbles. Nothing is recorded.",
         "Fake Slack Huddle", "pranks", "pranks", "call", {"call": "slack"},
         [("Huddle bubbles", "One bubble glows as if someone is talking."),
          ("A timer", "The huddle clock counts up."),
          ("Local only", "No workspace is contacted.")])
    page("blue-screen-of-death-windows", "Fake Blue Screen of Death",
         "A classic blue stop screen for a prank. The computer is not crashed.",
         "Fake Blue Screen of Death", "pranks", "pranks", "bsod", {"bsod": "xp"},
         [("The old blue page", "White monospace text on blue."),
          ("A lunch-break joke", "Leave it fullscreen, then press Esc."),
          ("Still just a tab", "Closing the tab returns the desktop.")])
    page("blue-screen-of-death-windows-10", "Fake Blue Screen of Death 10",
         "A modern sad-face blue screen whose percent climbs. The PC is not restarting.",
         "Fake Blue Screen of Death 10", "pranks", "pranks", "bsod", {"bsod": "win10"},
         [("A climbing percent", "Set how many minutes the count should take."),
          ("A stop code on screen", "The text is a picture, not a crash dump."),
          ("Esc exits", "The browser, not the PC, leaves the screen.")])
    page("windows-xp-boot-screen", "Windows XP Boot Screen",
         "A black boot screen whose blocks slide forever.",
         "Windows XP Boot Screen", "updates", "updates", "xpboot", {},
         [("Looks stuck", "The blocks never finish."),
          ("Nostalgia", "Fullscreen it on a TV."),
          ("Not booting", "The operating system is untouched.")])
    for slug, label, os in [
        ("fake-windows-10-update-screen", "Windows 10 Fake Update", "win10"),
        ("fake-windows-11-update-screen", "Windows 11 Fake Update", "win11"),
        ("fake-windows-xp-update-screen", "Windows XP Fake Update", "xp"),
        ("fake-mac-os-x-update-screen", "Fake Mac Update", "mac"),
        ("fake-ubuntu-22-04-update-screen", "Ubuntu 22.04 Fake Update", "ubuntu"),
        ("fake-chrome-os-update-screen", "ChromeOS Fake Update", "chrome"),
        ("fake-android-update", "Android Fake Update", "android"),
    ]:
        page(slug, label, "A browser-only picture of a system update. Nothing is installed.",
             label, "updates", "updates", "update", {"os": os},
             [("A patient prank", "Set the minutes and the starting percent."),
              ("A video prop", "Record the screen; the device is not updating."),
              ("Restart the animation", "The restart button begins the count again.")])
    page("dvd-screensaver", "DVD Screensaver",
         "A bouncing DVD logo that changes color and counts corner hits.",
         "DVD Screensaver", "savers", "savers", "dvd", {},
         [("Wait for the corner", "The counter scores a hit when the logo lands in a corner."),
          ("Speed and size", "Tune both before you go fullscreen."),
          ("It does not loop a video", "The path is drawn live.")])
    page("flip-clock-screensaver", "Flip Clock",
         "A fullscreen split-flap clock using this device's time.",
         "Flip Clock", "savers", "savers", "flip", {},
         [("A desk clock", "Fullscreen it on a spare monitor."),
          ("12 or 24 hour", "The toggle is remembered in this browser."),
          ("No install", "It runs as a page.")])
    page("motivational-quote-screensaver", "Quote Screensaver",
         "A quiet full-screen line. Use a built-in line or write your own.",
         "Quote Screensaver", "savers", "savers", "quotes", {},
         [("A rotating line", "The page advances every few seconds."),
          ("Your own sentence", "It is saved only in this browser."),
          ("Readable type", "Drag the size, then go fullscreen.")])
    page("no-signal-smpte-color-bars-screensaver", "No Signal",
         "Color bars with a NO SIGNAL plate for a prank or a rough cable glance.",
         "No Signal", "savers", "savers", "bars", {},
         [("A dead-TV prank", "Fullscreen it on a television browser."),
          ("A stream break", "Switch to this tab when you step away."),
          ("A rough check", "Missing bars hint at a cable, not a calibrated signal.")])
    page("matrix-screensaver", "Matrix Screensaver",
         "Falling green glyphs. Change size and speed.",
         "Matrix Screensaver", "savers", "savers", "matrix", {},
         [("A dark backdrop", "Fullscreen the rain."),
          ("Size and speed", "Both sliders apply immediately."),
          ("A visual break", "Leave it running between tasks.")])
    page("fireplace-screen", "Fireplace",
         "A drawn fire for a dim second screen.",
         "Fireplace", "savers", "savers", "scene", {"scene": "fire"},
         [("A quiet glow", "Use it while music plays."),
          ("Download a frame", "Save the current fire as a PNG."),
          ("Fullscreen", "Press F or click the preview.")])
    page("waves-screen", "Waves",
         "Slow waves for a dim second screen.",
         "Waves", "savers", "savers", "scene", {"scene": "waves"},
         [("Something to rest on", "Leave it on a side monitor."),
          ("Download a frame", "Save the current waves as a PNG."),
          ("Fullscreen", "Press F or click the preview.")])
    for slug, title, mode in [("white-noise", "White Noise", "white"), ("pink-noise", "Pink Noise", "pink"), ("brown-noise", "Brown Noise", "brown")]:
        page(slug, title, f"Play {mode} noise with television static. Audio is generated in the browser.",
             title, "savers", "savers", "noise", {"noise": mode},
             [("Mask the room", "Press play, then go fullscreen."),
              ("See the sound", "The green bars move while audio runs."),
              ("Stay local", "No file is downloaded and nothing is uploaded.")])
    page("countdown-timer", "Countdown Timer",
         "A flip-clock countdown with pomodoro presets.",
         "Countdown Timer", "savers", "savers", "countdown", {},
         [("25 minutes", "The pomodoro preset is one click."),
          ("Pause and reset", "The buttons sit beside the preview and in the page."),
          ("A soft beep", "The tab chimes when the timer hits zero.")])
    page("stopwatch", "Stopwatch",
         "A fullscreen flip-clock stopwatch.",
         "Stopwatch", "savers", "savers", "stopwatch", {},
         [("A room clock", "Readable from across a class or a gym."),
          ("Start, pause, reset", "The tenths digit keeps the beat."),
          ("No account", "The time lives only in this tab.")])
    page("qr-code-screensaver", "QR Code on Screen",
         "Draw a large QR from a URL or a line of text and caption it.",
         "QR Code on Screen", "savers", "savers", "qr", {},
         [("A hallway screen", "Paste a link, add a caption, go fullscreen."),
          ("Update it live", "Editing the text redraws the code."),
          ("Drawn here", "The modules are generated in the browser.")])
    page("extensions/fly-on-the-screen", "Fly on the Screen",
         "A fly that wanders this page and darts away from the pointer.",
         "Fly on the Screen", "pranks", "pranks", "fly", {},
         [("Move the mouse", "The fly flees, then wanders again."),
          ("More flies", "The slider adds up to eight."),
          ("On this page", "This copy runs in the page instead of a browser add-on.")])
    page("calcs/combination-sum-calculator", "Combination Sum Calculator",
         "Find combinations from your list that add up to a target. Each number is used at most once.",
         "Combination Sum Calculator", "colors", "colors", "combo", {},
         [("A target sum", "Type the total and a list of numbers."),
          ("Each number once", "The search treats the list as a set of entries."),
          ("A cap", "Very long lists are trimmed so the page stays responsive.")])
    page("calcs/money-weight-calculator", "Money Weight Calculator",
         "See how much a sum in $100 bills weighs and how the stacks compare with a person.",
         "Money Weight Calculator", "colors", "colors", "money", {},
         [("A headline figure", "Type 1m, 1b, or 1t."),
          ("Weight and volume", "Each bill is taken as about 1 gram, 156×66×0.11 mm."),
          ("Save the picture", "Download or copy the drawing.")])
    legal("privacy-policy", "Privacy policy", "Privacy policy", """
      <p>This copy runs in your browser. Theme, language, ratings, quote text, and a few tool settings are stored in localStorage on this device.</p>
      <p>Ring Light uses the camera only after you press start. The picture is shown on the page and is not uploaded.</p>
      <p>Noise tools generate sound locally. The page does not run ads or analytics.</p>
      <h2>Contact</h2>
      <p>Use the contact page. The form does not send mail; it only confirms on this device.</p>
    """)
    legal("terms-and-conditions", "Terms and conditions", "Terms and conditions", """
      <p>These pages are a local recreation of a screen-tool site for personal use. Prank screens are pictures. They do not update, restart, or damage a computer.</p>
      <p>Do not use a fake update, crash screen, or call to deceive someone in a way that could cause harm. Reveal the joke.</p>
      <p>Downloaded PNGs are generated on your machine from the color or frame on screen.</p>
      <h2>Names</h2>
      <p>Operating-system and meeting layouts are approximate so the prank reads at a glance. They are not products of those companies.</p>
    """)
    legal("contact-us", "Contact", "Contact", """
      <form class="card" id="contact-form">
        <label class="field">Name<input class="wide" name="name" required></label>
        <label class="field">Note<textarea class="wide" name="note" rows="5" required></textarea></label>
        <button class="solid" type="submit">Save on this device</button>
        <p class="small" id="contact-note" hidden>Saved in this browser. Nothing was emailed.</p>
      </form>
      <script>
        document.getElementById("contact-form").addEventListener("submit", function (e) {
          e.preventDefault();
          var data = new FormData(e.target);
          localStorage.setItem("ws-contact", JSON.stringify({name: data.get("name"), note: data.get("note"), at: Date.now()}));
          document.getElementById("contact-note").hidden = false;
        });
      </script>
    """)


if __name__ == "__main__":
    main()
    # Refresh integrated color controls and metadata after legacy tools.
    import subprocess, sys
    subprocess.run([sys.executable, str(ROOT.parent / "_build" / "white-screen.py")], check=True)
