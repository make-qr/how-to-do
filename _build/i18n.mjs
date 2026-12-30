// Translated pages. Content lives in _build/i18n/<code>.mjs; this file renders it.
// Text fields accept **bold**, *italic*, ***both*** and [link text](@key) links to a page in the same language.
import { readFileSync } from "node:fs";
import { toolVideo, toolVideoSchema } from "./tool-videos.mjs";
import es from "./i18n/es.mjs";
import pt from "./i18n/pt.mjs";
import fr from "./i18n/fr.mjs";
import de from "./i18n/de.mjs";
import it from "./i18n/it.mjs";
import pl from "./i18n/pl.mjs";

const origin = "https://how-to-do.one";
const updated = "2026-12-29";
export const langs = [es, pt, fr, de, it, pl];

// One entry per translated topic: English route, hero image, sources, and figures used by step number.
const support = "https://support.apple.com/";
export const topics = {
  white: { en: "/whitescreen/", image: "white-screen-online", tool: "screen", color: "#FFFFFF" },
  pixel: { en: "/whitescreen/dead-pixel-test/", image: "dead-pixel-test", tool: "test", color: "#FFFFFF" },
  ruler: { en: "/tools/online-ruler/", image: "online-ruler", tool: "ruler", sources: () => [["IEC · ISO/IEC 7810", "https://webstore.iec.ch/en/publication/11595"]] },
  tie: { en: "/guide/how-to-tie-a-tie/", image: "how-to-tie-a-tie", minutes: 5, sources: () => [["The Art of Manliness · How to Tie a Tie", "https://www.artofmanliness.com/style/ties/how-to-tie-a-tie/"], ["Paul Fredrick · How to Tie a Tie", "https://paulfredrick.com/pages/how-to-tie-a-tie"]] },
  windows: { en: "/guide/screenshot-windows/", image: "windows-screenshot-shortcuts", minutes: 6, sources: (l) => [["Microsoft Support · Snipping Tool", `https://support.microsoft.com/${l.region}/windows/use-snipping-tool-to-capture-screenshots-00246869-1843-655f-f220-97299b865f6b`]] },
  mac: { en: "/guide/screenshot-mac/", image: "mac-screenshot-shortcuts", minutes: 6, sources: (l) => [["Apple Support · Mac", `${support}${l.region}/102646`]] },
  chromebook: { en: "/guide/screenshot-chromebook/", image: "chromebook-screenshot-keys", minutes: 5, sources: (l) => [["Google · Chromebook Help", `https://support.google.com/chromebook/answer/10474268?hl=${l.google}`]] },
  iphone: { en: "/guide/full-page-screenshot-iphone/", image: "iphone-full-page-screenshot", minutes: 5, sources: (l) => [["Apple Support · iPhone", `${support}${l.region}/guide/iphone/iphc872c0115/ios`]] }
};
const keys = Object.keys(topics);

// English source strings of the interactive tools, in the order the translations use.
export const rulerText = ["Units", "inch", "Calibrate", "Full screen", "Exit", "Rotate", "Drag on the ruler to measure",
  "Estimated scale. Calibrate before measuring.", "Pinch zoom detected. Return to 100% before measuring.", "Calibrated with a reference. Verify with another known length.", "Scale set from the screen diagonal. Verify the actual size.", "{d} screen detected. Verify with a known length.",
  "Calibrate your ruler", "Use a known physical size for a better match. No card information or camera is needed.", "Reset scale", "Use a standard card or known length", "Place a card or another object against the display. Match the highlighted bar to a known edge, then save.",
  "Reference", "Standard card – long edge (85.60 mm)", "Standard card – short edge (53.98 mm)", "Custom length", "Known length (mm)", "Match this edge", "Adjust the match", "Reduce reference width", "Increase reference width", "Save reference calibration",
  "Enter screen diagonal", "Use the display diagonal from your device's specifications. Set browser zoom to 100% first.", "Screen diagonal (inches)", "Apply diagonal estimate", "Calibration is saved only in this browser. Check it again after changing monitor, zoom or device.", "Reported screen: {s} logical pixels.",
  "Reference calibration saved. Verify it with another known length.", "Diagonal estimate saved. Check it against a known physical length.", "This scale is outside the supported range. Check the reference or diagonal and try again.", "Return to normal page zoom before saving calibration.", "Saved calibration removed.", "Display or zoom changed. Verify calibration before measuring.",
  "Enter a length from 10 to 300 mm.", "If your object does not fit, choose a shorter reference.", "Align both ends of the bar with the physical reference.", "Enter a screen diagonal between 2 and 150 inches."];
export const studioText = ["Screen preview", "Open fullscreen", "Click to go fullscreen", "Press Esc to exit", "Download PNG", "Reset", "Copy link", "Screen settings", "Quick colors", "Custom color (HEX)", "Color dimmer", "Changes the digital color only, not the device brightness.", "Auto-close timer", "No timer", "Keep screen awake", "PNG resolution", "Phone", "Device screen", "Custom dimensions", "Width in pixels", "Height in pixels", "Previous", "Next", "Close", "Field {n} of {m}", "Custom field", "White, black, red, green, blue, gray. Change manually, no flashing.",
  "White", "Black", "Red", "Green", "Blue", "Yellow", "Orange", "Pink", "Purple", "Gray",
  "Your browser did not allow screen wake lock. Check your device sleep settings.", "Timer finished. Screen closed.", "Fullscreen is not supported here; the color fills the browser window.", "Browser fullscreen is unavailable; the color fills the window.", "Enter a six-digit HEX color such as #FFFFFF.", "Link copied.", "Copy the page URL from your address bar.", "Settings reset.", "Choose up to 7680 pixels per side and 33.2 megapixels total.", "PNG could not be generated; choose a smaller size.", "Cannot generate this image. Try a smaller resolution.", "PNG created: {w} × {h} pixels."];
const uiKeys = ["home", "skip", "quick", "contents", "points", "faq", "sources", "related", "updated", "tip", "min", "language", "about", "privacy", "tools", "shots", "howto"];

for (const l of langs) {
  if (l.ruler.length !== rulerText.length || l.studio.length !== studioText.length) throw new Error(`Tool text count in ${l.code}: ruler ${l.ruler.length}/${rulerText.length}, studio ${l.studio.length}/${studioText.length}`);
  for (const k of uiKeys) if (!l.ui[k]) throw new Error(`Missing ui.${k} in ${l.code}`);
  for (const k of keys) for (const f of ["slug", "short", "title", "h1", "desc", "lede", "alt", "answer", "intro", "points", "steps", "sections", "faqs"]) if (!l.pages[k]?.[f]) throw new Error(`Missing ${k}.${f} in ${l.code}`);
}

const esc = (s) => String(s).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
export const markup = (s) => s.replace(/\*\*\*([^*]+)\*\*\*/g, "<strong><em>$1</em></strong>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\*([^*]+)\*/g, "<em>$1</em>");
export const plainText = (s) => s.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1").replace(/\*+/g, "");
const json = (v) => JSON.stringify(v).replaceAll("<", "\\u003c");

const hub = (l) => `/${l.path}/`;
const route = (l, key) => `/${l.path}/${l.pages[key].slug}/`;
export const i18nRoutes = langs.flatMap((l) => [hub(l), ...keys.map((k) => route(l, k))]);
const find = (r) => { for (const l of langs) { if (r === hub(l)) return { l }; for (const key of keys) if (r === route(l, key)) return { l, key }; } };

// Every language version of a route as [hreflang, route, language name]. Empty when it is not translated.
export function alternates(r) {
  const at = find(r);
  if (at && !at.key) return langs.map((l) => [l.lang, hub(l), l.name]);
  const key = at?.key || keys.find((k) => topics[k].en === r);
  return key ? [["en", topics[key].en, "English"], ...langs.map((l) => [l.lang, route(l, key), l.name])] : [];
}
export const alternateTags = (r) => {
  const list = alternates(r), en = list.find(([code]) => code === "en");
  return [...list, ...(en ? [["x-default", en[1]]] : [])].map(([code, path]) => `<link rel="alternate" hreflang="${code}" href="${origin}${path}">`);
};
export const languageNav = (r, label = "Languages") => {
  const list = alternates(r);
  return list.length ? `<nav class="langs" aria-label="${esc(label)}">${list.map(([code, path, name]) => `<a href="${path}" hreflang="${code}" lang="${code}"${path === r ? ' aria-current="page"' : ""}>${name}</a>`).join("")}</nav>` : "";
};
export const topicImage = (r) => { const at = find(r); const key = at?.key || keys.find((k) => topics[k].en === r); return key && `/assets/img/${topics[key].image}.jpg`; };
export const stepFigures = (r) => { const at = find(r); return at?.key ? at.l.pages[at.key].steps.flatMap((s) => (s[2] ? [`/assets/img/${s[2]}.jpg`] : [])) : []; };

const picture = (src, alt, eager) => `<img src="/assets/img/${src}-1200.webp" srcset="/assets/img/${src}-480.webp 480w, /assets/img/${src}-1200.webp 1200w" sizes="(max-width: 760px) 100vw, 720px" width="1200" height="800" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
const translator = (list, source) => (text) => { const i = source.indexOf(text); if (i < 0) throw new Error(`Unknown tool text: ${text}`); return list[i]; };
const dictionary = (list, source) => json(Object.fromEntries(source.map((s, i) => [s, list[i]])));

function rulerTool(l) {
  const t = (s) => esc(translator(l.ruler, rulerText)(s));
  return `<section id="ruler-workspace" class="ruler-workspace" aria-label="${esc(l.pages.ruler.short)}">
      <canvas id="ruler-canvas" tabindex="0" role="img" aria-label="${esc(l.pages.ruler.short)}. ${t("Drag on the ruler to measure")}"></canvas>
      <div class="ruler-toolbar"><div class="ruler-segment" role="group" aria-label="${t("Units")}"><button type="button" data-unit="cm" aria-pressed="true">cm</button><button type="button" data-unit="in" aria-pressed="false">${t("inch")}</button></div>
        <button type="button" id="focus-calibration">${t("Calibrate")}</button><button type="button" id="fullscreen-ruler">${t("Full screen")}</button><button type="button" id="rotate-ruler" aria-pressed="false">${t("Rotate")}</button></div>
      <p class="ruler-readout"><output id="value-main">0.00 cm</output> <output id="value-alt">0.000 in</output><span id="ruler-hint">${t("Drag on the ruler to measure")}</span></p>
    </section>`;
}
function rulerCalibration(l) {
  const t = (s) => esc(translator(l.ruler, rulerText)(s));
  return `<p class="ruler-status" id="scale-status" role="status">${t("Estimated scale. Calibrate before measuring.")}</p>
    <section class="ruler-calibration" id="calibration" aria-labelledby="calibration-title">
      <div class="ruler-cal-intro"><div><h2 id="calibration-title">${t("Calibrate your ruler")}</h2><p>${t("Use a known physical size for a better match. No card information or camera is needed.")}</p></div><button type="button" id="reset-calibration">${t("Reset scale")}</button></div>
      <div class="ruler-cal-grid"><div class="ruler-cal-card">
          <h3>${t("Use a standard card or known length")}</h3><p>${t("Place a card or another object against the display. Match the highlighted bar to a known edge, then save.")}</p>
          <label for="reference-type">${t("Reference")}</label><select id="reference-type"><option value="85.6">${t("Standard card – long edge (85.60 mm)")}</option><option value="53.98">${t("Standard card – short edge (53.98 mm)")}</option><option value="custom">${t("Custom length")}</option></select>
          <div id="custom-reference" hidden><label for="reference-mm">${t("Known length (mm)")}</label><input id="reference-mm" type="number" min="10" max="300" step="0.01" value="50"></div>
          <div id="calibration-track" class="calibration-track"><div id="reference-bar"><span>${t("Match this edge")}</span></div></div>
          <label for="reference-px">${t("Adjust the match")}</label><div class="ruler-adjust"><button type="button" id="ref-minus" aria-label="${t("Reduce reference width")}">−</button><input id="reference-px" type="range" min="10" max="800" step="0.5" value="323.5"><button type="button" id="ref-plus" aria-label="${t("Increase reference width")}">+</button></div>
          <p id="reference-warning" class="ruler-small" aria-live="polite"></p><button type="button" class="ruler-primary" id="save-reference">${t("Save reference calibration")}</button>
        </div><div class="ruler-cal-card">
          <h3>${t("Enter screen diagonal")}</h3><p>${t("Use the display diagonal from your device's specifications. Set browser zoom to 100% first.")}</p>
          <label for="diagonal-in">${t("Screen diagonal (inches)")}</label><input type="number" id="diagonal-in" min="2" max="150" step="0.1" placeholder="15.6">
          <p class="ruler-small" id="reported-screen"></p><button type="button" class="ruler-primary" id="save-diagonal">${t("Apply diagonal estimate")}</button>
        </div></div><p id="calibration-message" class="ruler-small" role="status"></p><p class="ruler-small">${t("Calibration is saved only in this browser. Check it again after changing monitor, zoom or device.")}</p>
    </section>`;
}
function studioTool(l, { color, tool }) {
  const t = (s) => esc(translator(l.studio, studioText)(s));
  const colors = [["White", "#FFFFFF"], ["Black", "#000000"], ["Red", "#FF0000"], ["Green", "#00FF00"], ["Blue", "#0000FF"], ["Yellow", "#FFFF00"], ["Orange", "#FFA500"], ["Pink", "#FFC0CB"], ["Purple", "#800080"], ["Gray", "#808080"]];
  const sizes = [["1920x1080", "Full HD"], ["1280x720", "HD"], ["2560x1440", "QHD"], ["3840x2160", "4K"], ["7680x4320", "8K"], ["1080x1920", t("Phone")]];
  return `<div class="workspace"><section class="panel" aria-label="${t("Screen preview")}"><div class="paneltop"><b>${t("Screen preview")}</b><span id="current">${color}</span></div><button id="preview" class="preview" style="--color:${color}" aria-label="${t("Open fullscreen")}"><span class="hint"><span class="icon" aria-hidden="true">⛶</span>${t("Click to go fullscreen")}<small>${t("Press Esc to exit")}</small></span></button><div class="actions"><button id="fullscreen" class="primary">⛶ &nbsp; ${t("Open fullscreen")}</button><button id="download" class="secondary">${t("Download PNG")}</button><button id="reset" class="secondary">${t("Reset")}</button><button id="share" class="secondary">${t("Copy link")}</button></div><p id="status" class="status" role="status"></p></section>
    <aside class="panel" aria-label="${t("Screen settings")}"><div class="paneltop"><b>${t("Screen settings")}</b></div><div class="settings"><div class="field"><span class="label">${t("Quick colors")}</span><div class="swatches">${colors.map(([n, c]) => `<button type="button" class="swatch" data-color="${c}" style="background:${c}" aria-label="${t(n)}" aria-pressed="false" title="${t(n)}"></button>`).join("")}</div></div>
      <div class="field"><label class="label" for="hex">${t("Custom color (HEX)")}</label><div class="row"><input type="color" id="picker" aria-label="${t("Custom color (HEX)")}" value="${color}"><input id="hex" class="hex" maxlength="7" value="${color}"></div></div>
      ${tool === "test" ? `<div class="field"><span id="testcounter" class="label"></span><div class="row"><button id="prev-field" class="secondary">${t("Previous")}</button><button id="next-field" class="secondary">${t("Next")}</button></div><p class="help">${t("White, black, red, green, blue, gray. Change manually, no flashing.")}</p></div>` : ""}
      <div class="field"><div class="row"><label class="label" for="brightness">${t("Color dimmer")}</label><output id="brightness-value">100%</output></div><input id="brightness" type="range" min="5" max="100" value="100"><p class="help">${t("Changes the digital color only, not the device brightness.")}</p></div>
      <div class="field"><label class="label" for="timer">${t("Auto-close timer")}</label><select id="timer" style="width:100%"><option value="0">${t("No timer")}</option>${[1, 5, 10, 15, 30].map((n) => `<option value="${n}">${n} min</option>`).join("")}</select><label class="toggle" style="margin-top:12px"><input type="checkbox" id="awake"> ${t("Keep screen awake")}</label></div>
      <div class="field"><label for="resolution" class="label">${t("PNG resolution")}</label><select id="resolution" style="width:100%">${sizes.map(([v, n]) => `<option value="${v}">${v.replace("x", " × ")} (${n})</option>`).join("")}<option value="device">${t("Device screen")}</option><option value="custom">${t("Custom dimensions")}</option></select><div class="customdims" id="customdims" hidden><input type="number" id="width" aria-label="${t("Width in pixels")}" value="1920" min="1" max="7680"><input type="number" id="height" aria-label="${t("Height in pixels")}" value="1080" min="1" max="7680"></div></div></div></aside></div>`;
}
const studioOverlay = (l, color) => {
  const t = (s) => esc(translator(l.studio, studioText)(s));
  return `<div id="overlay" class="overlay" hidden tabindex="-1" aria-label="${t("Open fullscreen")}"><div class="overlaybar"><button id="prev" aria-label="${t("Previous")}">◀</button><span id="overlay-color">${color}</span><button id="next" aria-label="${t("Next")}">▶</button><span id="countdown"></span><button id="close-screen">${t("Close")} · Esc</button></div></div>`;
};

export function renderI18n(r) {
  const { l, key } = find(r);
  const ui = l.ui, topic = topics[key], p = key ? l.pages[key] : { ...l.hub, title: l.hub.title };
  const url = origin + r;
  const rich = (s) => markup(esc(s)).replace(/\[([^\]]+)\]\(@(\w+)\)/g, (_, text, k) => { if (!topics[k]) throw new Error(`Bad link @${k} in ${r}`); return `<a href="${route(l, k)}">${text}</a>`; });
  const paras = (v) => [v].flat().filter(Boolean).map((x) => `<p>${rich(x)}</p>`).join("");
  const cards = (list) => `<div class="i18n-cards">${list.map((k) => `<a href="${route(l, k)}">${picture(topics[k].image, "")}<strong>${esc(l.pages[k].short)}</strong><span>${esc(l.pages[k].desc)}</span></a>`).join("")}</div>`;
  const screen = topic?.tool === "screen" || topic?.tool === "test";
  const publisher = { "@id": `${origin}/#organization` };
  const graph = [
    { "@type": "Organization", "@id": publisher["@id"], name: "how-to-do", url: `${origin}/`, logo: { "@type": "ImageObject", url: `${origin}/assets/brand/icon-512.png`, width: 512, height: 512 } },
    { "@type": "WebSite", "@id": `${origin}/#website`, name: "how-to-do", url: `${origin}/`, publisher }
  ];
  const image = topic ? `${origin}/assets/img/${topic.image}.jpg` : `${origin}/assets/brand/og.png`;
  const base = { url, name: p.h1, description: p.desc, inLanguage: l.lang, isPartOf: { "@id": `${origin}/#website` }, publisher, image };
  let body;
  if (!key) {
    graph.push({ "@type": "CollectionPage", "@id": `${url}#page`, ...base, mainEntity: { "@type": "ItemList", itemListElement: keys.map((k, i) => ({ "@type": "ListItem", position: i + 1, name: l.pages[k].h1, url: origin + route(l, k) })) } });
    body = `<div class="i18n"><h1 class="page-title">${esc(p.h1)}</h1><p class="lede">${rich(p.lede)}</p><h2>${esc(ui.tools)}</h2>${cards(["white", "pixel", "ruler"])}<h2>${esc(ui.shots)}</h2>${cards(["windows", "mac", "chromebook", "iphone"])}<h2>${esc(ui.howto)}</h2>${cards(["tie"])}</div>`;
  } else {
    const parts = topic.tool ? {} : { totalTime: `PT${topic.minutes}M` };
    if (topic.tool) graph.push({ "@type": "WebApplication", "@id": `${url}#application`, ...base, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", browserRequirements: "JavaScript", isAccessibleForFree: true, offers: { "@type": "Offer", price: 0, priceCurrency: "USD" } }, ...toolVideoSchema(topic.en, url));
    else graph.push({ "@type": "Article", "@id": `${url}#article`, ...base, headline: p.h1, dateModified: updated, datePublished: updated, author: publisher, mainEntityOfPage: url, citation: topic.sources(l).map(([, u]) => u) });
    graph.push(
      { "@type": "HowTo", "@id": `${url}#howto`, name: p.h1, description: plainText(p.answer), inLanguage: l.lang, image, ...parts, step: p.steps.map(([h, text, src], i) => ({ "@type": "HowToStep", position: i + 1, name: h, text: plainText([text].flat().join(" ")), url: `${url}#step-${i + 1}`, ...(src && { image: `${origin}/assets/img/${src}.jpg` }) })) },
      { "@type": "FAQPage", "@id": `${url}#faq`, inLanguage: l.lang, mainEntity: p.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plainText(a) } })) },
      { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [[ui.home, hub(l)], [p.short, r]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: origin + path })) });
    const crumbs = `<nav class="crumbs" aria-label="Breadcrumb"><a href="${hub(l)}">${esc(ui.home)}</a><span>/</span><span aria-current="page">${esc(p.short)}</span></nav>`;
    const heading = `<h1 class="page-title">${esc(p.h1)}</h1><p class="lede">${rich(p.lede)}</p>`;
    const meta = `<p class="i18n-meta">${esc(ui.updated)}: <time datetime="${updated}">${new Date(updated + "T00:00:00Z").toLocaleDateString(l.lang, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>${topic.minutes ? ` · ${topic.minutes} ${esc(ui.min)}` : ""}</p>`;
    const table = (t, label) => `<div class="table-wrap" tabindex="0" role="region" aria-label="${esc(label)}"><table><thead><tr>${t[0].map((c) => `<th scope="col">${rich(c)}</th>`).join("")}</tr></thead><tbody>${t.slice(1).map(([a, ...b]) => `<tr><th scope="row">${rich(a)}</th>${b.map((c) => `<td>${rich(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    const article = `<section class="i18n-quick" id="quick"><h2>${esc(ui.quick)}</h2><p>${rich(p.answer)}</p></section>
      <figure>${picture(topic.image, p.alt, !topic.tool)}<figcaption>${esc(p.alt)}</figcaption></figure>${toolVideo(topic.en, ui.video)}
      <nav class="i18n-toc" aria-label="${esc(ui.contents)}"><strong>${esc(ui.contents)}</strong><ol>${p.steps.map(([h], i) => `<li><a href="#step-${i + 1}">${esc(h)}</a></li>`).join("")}${p.sections.map((s, i) => `<li><a href="#more-${i + 1}">${esc(s.h)}</a></li>`).join("")}<li><a href="#faq">${esc(ui.faq)}</a></li></ol></nav>
      ${paras(p.intro)}
      <h2>${esc(ui.points)}</h2><ul>${p.points.map((x) => `<li>${rich(x)}</li>`).join("")}</ul>
      ${p.steps.map(([h, text, src, alt], i) => `<section id="step-${i + 1}"><h2><span class="n">${i + 1}</span>${esc(h)}</h2>${paras(text)}${src ? `<figure>${picture(src, alt)}<figcaption>${esc(alt)}</figcaption></figure>` : ""}</section>`).join("\n      ")}
      ${p.tip ? `<p class="i18n-tip"><strong>${esc(ui.tip)}:</strong> ${rich(p.tip)}</p>` : ""}
      ${p.sections.map((s, i) => `<section id="more-${i + 1}"><h2>${esc(s.h)}</h2>${paras(s.p)}${s.list ? `<ul>${s.list.map((x) => `<li>${rich(x)}</li>`).join("")}</ul>` : ""}${s.table ? table(s.table, s.h) : ""}</section>`).join("\n      ")}
      <section id="faq"><h2>${esc(ui.faq)}</h2>${p.faqs.map(([q, a]) => `<details><summary><h3>${esc(q)}</h3></summary><p>${rich(a)}</p></details>`).join("")}</section>
      ${topic.sources ? `<h2>${esc(ui.sources)}</h2><ul>${topic.sources(l).map(([n, u]) => `<li><a href="${u}">${esc(n)}</a></li>`).join("")}</ul>` : ""}
      <h2>${esc(ui.related)}</h2>${cards(keys.filter((k) => k !== key))}`;
    if (topic.tool === "ruler") body = `<div class="ruler-page" id="ruler-page" data-direction="horizontal">${rulerTool(l)}<div class="i18n-head">${crumbs}${heading}</div>${rulerCalibration(l)}<article class="i18n">${meta}${article}</article></div><script type="application/json" id="tool-text">${dictionary(l.ruler, rulerText)}</script>`;
    else if (screen) body = `<div class="wrap">${crumbs}<div class="i18n-head">${heading}</div>${studioTool(l, topic)}<article class="i18n">${meta}${article}</article></div>${studioOverlay(l, topic.color)}<script type="application/json" id="tool-text">${dictionary(l.studio, studioText)}</script>`;
    else body = `<article class="i18n">${crumbs}${heading}${meta}${article}</article>`;
  }
  const css = [...(topic?.tool === "ruler" ? ["/tools/online-ruler/ruler.css?v=5"] : []), screen ? "/whitescreen/css/studio.css?v=3" : "/css/site.css?v=12", "/css/i18n.css?v=3"];
  const meta = (n, v, a = "property") => `<meta ${a}="${n}" content="${esc(v)}">`;
  return `<!DOCTYPE html>
<html lang="${l.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.desc)}">
  <meta name="theme-color" content="#eef4fb">
  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="canonical" href="${url}">
  ${alternateTags(r).join("\n  ")}
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  ${[meta("og:site_name", "how-to-do"), meta("og:type", key && !topic.tool ? "article" : "website"), meta("og:locale", l.locale), ...alternates(r).filter(([c]) => c !== l.lang).map(([c]) => meta("og:locale:alternate", c === "en" ? "en_US" : langs.find((x) => x.lang === c).locale)), meta("og:url", url), meta("og:title", p.title), meta("og:description", p.desc), meta("og:image", image), meta("og:image:alt", p.alt || p.h1), meta("og:image:width", "1200"), meta("og:image:height", topic ? "800" : "630"), meta("twitter:card", "summary_large_image", "name")].join("\n  ")}
  ${css.map((h) => `<link rel="stylesheet" href="${h}">`).join("\n  ")}
  ${topic?.tool === "ruler" ? '<script defer src="/tools/online-ruler/ruler.js?v=5"></script>' : screen ? '<script defer src="/whitescreen/js/studio.js?v=3"></script>' : ""}
  <script type="application/ld+json">${json({ "@context": "https://schema.org", "@graph": graph })}</script>
  ${screen ? "" : `<script>try{var e=localStorage.getItem("theme-preference")||"system";document.documentElement.dataset.theme="dark"===e||"light"!==e&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch(e){}</script>`}
</head>
<body${screen ? ` data-color="${topic.color}" data-mode="${topic.tool === "test" ? "test" : "color"}"` : ""}>
  <a class="skip i18n-skip" href="#app">${esc(ui.skip)}</a>
  <header class="${topic?.tool === "ruler" ? "site-header " : ""}i18n-header"><a class="i18n-logo" href="${hub(l)}"><img src="/favicon.svg" width="28" height="28" alt=""> how-to-do</a><nav aria-label="${esc(ui.tools)}">${["white", "ruler", "windows", "mac", "tie"].map((k) => `<a href="${route(l, k)}"${k === key ? ' aria-current="page"' : ""}>${esc(l.pages[k].nav || l.pages[k].short)}</a>`).join("")}</nav></header>
  <main id="app">${body}</main>
  <footer class="i18n-footer">${languageNav(r, ui.language)}<p><a href="/about/" hreflang="en">${esc(ui.about)}</a> · <a href="/privacy/" hreflang="en">${esc(ui.privacy)}</a> · <a href="/" hreflang="en">how-to-do.one</a></p></footer>
</body>
</html>
`;
}

export function i18nSitemap() {
  const row = (r) => `  <url><loc>${origin}${r}</loc><lastmod>${updated}</lastmod>${alternates(r).length ? sitemapLinks(r) : ""}${[topicImage(r), ...stepFigures(r)].filter(Boolean).map((src) => `<image:image><image:loc>${origin}${src}</image:loc></image:image>`).join("")}</url>`;
  return i18nRoutes.map(row);
}
export function sitemapLinks(r) {
  const list = alternates(r), en = list.find(([c]) => c === "en");
  return [...list, ...(en ? [["x-default", en[1]]] : [])].map(([c, path]) => `<xhtml:link rel="alternate" hreflang="${c}" href="${origin}${path}"/>`).join("");
}
export const i18nLlms = () => ["## Translations", "", ...langs.flatMap((l) => [`### ${l.name}`, "", ...keys.map((k) => `- [${l.pages[k].h1}](${origin}${route(l, k)}): ${l.pages[k].desc}`), ""])];
