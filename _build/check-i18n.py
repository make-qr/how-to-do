"""Check the translated pages: hreflang pairs, canonical, titles, links, images, structured data and the sitemap.

Usage: python3 _build/check-i18n.py   Run after white-screen.py and site.mjs.
"""
import json, re, sys
import xml.etree.ElementTree as ET
from html import unescape
from pathlib import Path

ROOT, ORIGIN = Path(__file__).resolve().parent.parent, "https://how-to-do.one"
errors, warnings = [], []
page = lambda route: (ROOT / route.strip("/") / "index.html").read_text()
ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9", "x": "http://www.w3.org/1999/xhtml", "i": "http://www.google.com/schemas/sitemap-image/1.1"}
tree = ET.parse(ROOT / "sitemap.xml").getroot()
sitemap = {}
for url in tree.findall("s:url", ns):
    route = url.find("s:loc", ns).text.removeprefix(ORIGIN)
    if route in sitemap: errors.append(f"sitemap lists {route} twice")
    sitemap[route] = {l.get("hreflang"): l.get("href").removeprefix(ORIGIN) for l in url.findall("x:link", ns)}
    if not (ROOT / route.strip("/") / "index.html").exists(): errors.append(f"sitemap: no page for {route}")
    for image in url.findall("i:image/i:loc", ns):
        if not (ROOT / image.text.removeprefix(ORIGIN + "/")).exists(): errors.append(f"sitemap: no image {image.text}")
translated = [r for r, alt in sitemap.items() if alt]
titles, count = {}, 0
for route in translated:
    html = page(route); count += 1
    tags = dict(re.findall(r'<link rel="alternate" hreflang="([^"]+)" href="https://how-to-do\.one([^"]+)"', html))
    if tags != sitemap[route]: errors.append(f"{route}: hreflang differs from sitemap")
    lang = re.search(r'<html lang="([^"]+)"', html).group(1)
    if tags.get(lang) != route: errors.append(f"{route}: no self hreflang for {lang}")
    for code, other in tags.items():
        if code != "x-default" and sitemap.get(other) != sitemap[route]: errors.append(f"{route}: {other} does not link back")
    if f'<link rel="canonical" href="{ORIGIN}{route}">' not in html: errors.append(f"{route}: canonical")
    if len(re.findall(r"<h1[ >]", html)) != 1: errors.append(f"{route}: h1 count")
    title = unescape(re.search(r"<title>(.*?)</title>", html).group(1)); desc = unescape(re.search(r'<meta name="description" content="([^"]*)"', html).group(1))
    if title in titles: errors.append(f"{route}: same title as {titles[title]}")
    titles[title] = route
    if len(title) > 65: warnings.append(f"{route}: title {len(title)} characters")
    if not 70 <= len(desc) <= 165: warnings.append(f"{route}: description {len(desc)} characters")
    for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S): json.loads(block)
    main = re.search(r"<main.*?</main>", html, re.S).group(0)
    for src in re.findall(r"<img(?![^>]*alt=)[^>]*>", html): errors.append(f"{route}: image without alt")
    for href in re.findall(r'(?:href|src)="(/[^"#?]*)', html):
        if not (ROOT / href.strip("/")).exists(): errors.append(f"{route}: broken {href}")
    ids = set(re.findall(r'\bid="([^"]+)"', html))
    for anchor in re.findall(r'href="#([^"]+)"', html):
        if anchor not in ids: errors.append(f"{route}: no anchor #{anchor}")
    if "**" in main or "](@" in main: errors.append(f"{route}: raw markup")
    group = set(sitemap[route].values())
    same = {h for h in re.findall(r'href="(/[^"#?]*)"', main) if h in sitemap and h != route}
    if len(route.strip("/").split("/")) == 2 and lang != "en":
        words = len(re.sub(r"<[^>]+>", " ", main).split())
        if len(same) < 7: errors.append(f"{route}: only {len(same)} internal links")
        if not re.search(r"<strong><em>", main): errors.append(f"{route}: no emphasised keyword")
        if words < 450: warnings.append(f"{route}: {words} words")
print(f"{count} pages with translations, {len(sitemap)} sitemap URLs, {len(errors)} errors, {len(warnings)} warnings")
print(*errors[:40], *warnings[:40], sep="\n")
sys.exit(bool(errors))
