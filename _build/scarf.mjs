// The interactive 3D lessons on the scarf and knot guides. Step texts come from the guides and also feed the HowTo data.
import { readFileSync } from "node:fs";
export const scarfRoute = "/guide/how-to-tie-a-scarf/";
const img = "/assets/img/";
// `section` is the heading of the matching section in js/long.js. The Parisian knot is the guide's own numbered steps.
const scarfStyles = [
  { id: "parisian-knot", name: "Parisian knot", kind: "Long scarf", level: "Easy", color: "Pine", alt: "Green scarf tied in a Parisian knot, with both ends through the loop" },
  { id: "once-around", name: "Once around", kind: "Long scarf", level: "Easy", color: "Cinnamon", section: "How to wrap a scarf once around", alt: "Orange scarf wrapped once around the neck with both ends in front" },
  { id: "classic-drape", name: "Classic drape", kind: "Long scarf", level: "Easy", color: "Denim", section: "How to do a classic drape", alt: "Blue scarf draped around the neck with two even ends in front" },
  { id: "shoulder-toss", name: "Shoulder toss", kind: "Long scarf", level: "Easy", color: "Honey", section: "How to do a shoulder toss", alt: "Yellow scarf with one end over the opposite shoulder" },
  { id: "reverse-drape", name: "Reverse drape", kind: "Long scarf", level: "Easy", color: "Oat", section: "How to do a reverse drape", alt: "Beige scarf across the front of the neck with both ends behind" },
  { id: "overhand-knot", name: "Overhand knot", kind: "Long scarf", level: "Medium", color: "Wine", section: "How to tie an overhand knot", alt: "Wine red scarf with a loose, flat knot at the chest" },
  { id: "nantucket", name: "Nantucket knot", kind: "Square scarf", level: "Medium", color: "Denim", section: "How to tie a square scarf (Nantucket knot)", alt: "Blue square scarf folded in a triangle and knotted at the front of the neck" },
  { id: "rosette", name: "Rosette", kind: "Slim scarf", level: "Medium", color: "Wine", section: "How to tie a scarf into a rosette", alt: "Slim wine red scarf coiled into a flower at the side of the neck" }
];
const knots = "/assets/knots/knot-3d.js?v=1";
const knot = (id, slug, name, kind, level, alt) => ({ [`/guide/${slug}/`]: [{ id, name, kind, level, alt, img: img + slug, pics: `${img}${id}-step`, module: knots }] });
const inScarf = (id) => scarfStyles.find((s) => s.id === id);
// The lessons on each page. The first one is the guide's own numbered steps.
export const lessonPages = {
  [scarfRoute]: scarfStyles,
  ...knot("bowline", "how-to-tie-a-bowline-knot", "Bowline", "Fixed loop", "Easy", "Finished bowline knot in tan rope with a round fixed loop"),
  ...knot("square-knot", "how-to-tie-a-square-knot", "Square knot", "Binding knot", "Easy", "Finished square knot made from a blue rope and a tan rope"),
  ...knot("clove-hitch", "how-to-tie-a-clove-hitch", "Clove hitch", "Hitch", "Easy", "Finished clove hitch in tan rope on a wooden rail"),
  ...knot("slip-knot", "how-to-tie-a-slip-knot", "Slip knot", "Quick release", "Easy", "Finished slip knot in tan rope with a small loop"),
  ...knot("palomar-knot", "how-to-tie-a-palomar-knot", "Palomar knot", "Fishing knot", "Easy", "Finished Palomar knot holding a steel fish hook"),
  "/guide/how-to-tie-a-silk-scarf/": [
    { ...inScarf("nantucket"), name: "Neck knot", pics: img + "silk-step" },
    { ...inScarf("rosette"), section: "How to tie a silk scarf into a rosette" },
    { id: "purse-handle", name: "Purse handle", kind: "Square or slim scarf", level: "Easy", color: "Wine", section: "How to tie a silk scarf on a purse handle", alt: "Leather purse with a wine red silk scarf wrapped around the handle and tied in a bow", img: img + "purse-handle", module: knots }
  ]
};
const pic = (s) => s.img || `${img}scarf-${s.id}`;
const colors = { Cinnamon: "#bd4925", Pine: "#246050", Denim: "#365788", Honey: "#ca8725", Wine: "#89354a", Oat: "#c5a484" };
const bare = (html) => html.replace(/<[^>]+>/g, "").trim();
const esc = (s) => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

const icon = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

function studio(styles, lessons) {
  const first = styles[0];
  return `<section class="scarf" id="scarf-3d" aria-labelledby="scarf-name">
            <div class="scarf-stage" id="scarf-stage">
              <img id="scarf-poster" src="${pic(first)}-1200.webp" srcset="${pic(first)}-480.webp 480w, ${pic(first)}-1200.webp 1200w" sizes="(max-width: 980px) 100vw, 720px" width="1200" height="800" alt="${esc(first.alt)}" fetchpriority="high">
              <button type="button" class="scarf-start" id="scarf-start" hidden>${icon('<path d="M7 4.500v15l12-7.500z" fill="currentColor"/>')}<span>Play in 3D</span></button>
              <p class="scarf-tag" id="scarf-status" role="status" hidden></p>
              <div class="scarf-view" id="scarf-view" hidden><button type="button" id="scarf-out" aria-label="Zoom out">${icon('<path d="M5 12h14"/>')}</button><button type="button" id="scarf-in" aria-label="Zoom in">${icon('<path d="M5 12h14M12 5v14"/>')}</button><button type="button" id="scarf-reset" aria-label="Reset the view">${icon('<path d="M4 12a8 8 0 1 0 2.500-5.800M4 4v4.500h4.500"/>')}</button></div>
              <button type="button" class="scarf-full" id="scarf-full" aria-label="Full screen" aria-pressed="false" hidden>${icon('<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/><path d="M6 6l12 12M18 6L6 18"/>')}</button>
            </div>
            <div class="scarf-copy" aria-live="polite"><h2 id="scarf-name">${first.name}</h2><p id="scarf-step"><strong>${first.level} · ${first.kind} · ${lessons[first.id].length} steps.</strong> ${styles.length > 1 ? "Pick a style below, then press play" : "Press play"} and turn the model with your finger or mouse.</p></div>
            <div class="scarf-panel" id="scarf-panel" hidden>
              <input type="range" id="scarf-time" min="0" max="16" step="0.05" value="0" aria-label="Position in the lesson">
              <div class="scarf-keys"><button type="button" id="scarf-prev" aria-label="Previous step">${icon('<path d="M15 5l-7 7 7 7"/>')}</button><button type="button" class="scarf-play" id="scarf-play">Play</button><button type="button" id="scarf-next" aria-label="Next step">${icon('<path d="M9 5l7 7-7 7"/>')}</button><label>Speed <select id="scarf-speed"><option value="0.25">0.25×</option><option value="0.5">0.5×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option></select></label><button type="button" id="scarf-loop" aria-label="Repeat" title="Repeat" aria-pressed="false">${icon('<path d="M17 3l3 3-3 3M20 6H8a4 4 0 0 0-4 4v1M7 21l-3-3 3-3M4 18h12a4 4 0 0 0 4-4v-1"/>')}</button></div>
              ${first.color ? `<div class="scarf-colors" id="scarf-colors" role="group" aria-label="Scarf color">${Object.entries(colors).map(([name, hex]) => `<button type="button" data-color="${name}" aria-label="${name}" aria-pressed="false" style="--c:${hex}"></button>`).join("")}</div>` : ""}
            </div>
            ${styles.length > 1 ? `<div class="scarf-picker${styles.length < 5 ? " few" : ""}" role="group" aria-label="Choose a scarf style">${styles.map((s, i) => `<button type="button" data-style="${s.id}" aria-pressed="${i === 0}"><img src="${pic(s)}-480.webp" width="480" height="320" alt="" ${i > 3 ? 'loading="lazy" ' : ""}decoding="async"><span>${s.name}</span><small>${s.level}</small></button>`).join("")}</div>` : ""}
            <noscript><p>The 3D view needs JavaScript. Every step is also shown below in pictures.</p></noscript>
            <script type="application/json" id="scarf-data">${JSON.stringify(styles.map(({ id, name, kind, level, color, alt, img, pics, module }) => ({ id, name, kind, level, color, alt, img, pics, module, steps: lessons[id] }))).replaceAll("<", "\\u003c")}</script>
          </section>`;
}

const button = (s) => `<p><button type="button" class="btn link scarf-open" data-open="${s.id}" hidden>Play the ${s.name.toLowerCase()} in 3D</button></p>`;

// Turns the plain guide page into the 3D lesson. Returns the page HTML and the extra HowTo entries.
export function lessonPage(route, html, guide) {
  const styles = lessonPages[route];
  const lessons = { [styles[0].id]: guide.steps.map((s) => ({ h: s.h, p: bare(s.p.replace(/\*+/g, "")) })) };
  for (const s of styles.slice(1)) {
    const found = html.match(new RegExp(`<h2>${s.section.replace(/[()]/g, "\\$&")}</h2>[\\s\\S]*?<ul>([\\s\\S]*?)</ul>`));
    if (!found) throw new Error("No section for scarf style " + s.id);
    const items = [...found[1].matchAll(/<li><strong>(.*?)\.<\/strong> (.*?)<\/li>/g)].map(([, h, p]) => ({ h, p }));
    if (items.length < 3) throw new Error("Too few steps for scarf style " + s.id);
    lessons[s.id] = items.map(({ h, p }) => ({ h: bare(h), p: bare(p) }));
    const list = `<ol class="scarf-steps">${items.map(({ h, p }, i) => `<li id="${s.id}-${i + 1}"><img src="${pic(s)}-${i + 1}.webp" width="480" height="480" loading="lazy" decoding="async" alt="${esc(`${s.name}, step ${i + 1}: ${bare(h).toLowerCase()}`)}"><p><strong>${i + 1}. ${h}</strong><br>${p}</p></li>`).join("")}</ol>${button(s)}`;
    html = html.replace(found[0], () => found[0].replace(/<ul>[\s\S]*<\/ul>/, () => list));
  }
  const swap = (from, to) => {
    if (!html.includes(from)) throw new Error(route + ": missing " + from);
    html = html.replace(from, () => to);
  };
  swap('<section class="quick"', `${studio(styles, lessons)}\n          <section class="quick"`);
  html = html.replace(/<figure class="guide-hero">[\s\S]*?<\/figure>\s*/, "");
  swap('<div class="callout">', `${button(styles[0])}<div class="callout">`);
  return { html, lessons };
}

export const lessonHowTo = (route, lessons, url) => lessonPages[route].slice(1).map((s) => ({
  "@type": "HowTo", "@id": `${url}#howto-${s.id}`, name: s.section, image: new URL(`${pic(s)}.jpg`, url).href,
  step: lessons[s.id].map((step, i) => ({ "@type": "HowToStep", position: i + 1, name: step.h, text: step.p, url: `${url}#${s.id}-${i + 1}`, image: new URL(`${pic(s)}-${i + 1}.webp`, url).href }))
}));
// The guide's own picture is already in the sitemap, so skip it here.
export const lessonImages = (route) => lessonPages[route].filter((s) => !s.img || s.section).map((s) => `${pic(s)}.jpg`);

const text = (path) => readFileSync(new URL(path, import.meta.url), "utf8").replaceAll("&", "&amp;").replaceAll("<", "&lt;").trim();
const guideLink = (slug, name) => `<a href="/guide/${slug}/">${name}</a>`;
// The licenses must stay with the code. No links to other sites here.
export const scarfCredits = () => `<h2>Scarf and knot lessons, and three.js</h2><p>The 3D lessons in the <a href="/series/tying-and-folding/">Tying &amp; Folding</a> guides are drawn with three.js. The scarf motions in ${guideLink("how-to-tie-a-scarf", "How to Tie a Scarf")} come from Scarves Made Easy. The rope simulation for the bowline, square knot, clove hitch, and slip knot comes from Knots Made Easy. The line shapes and hook in ${guideLink("how-to-tie-a-palomar-knot", "How to Tie a Palomar Knot")} come from knot so fast. All are under the MIT License. We changed the player, the colors, and the pages around them.</p>${[["Scarves Made Easy", "./scarf/LICENSE-scarf-tying.txt"], ["Knots Made Easy", "./knots/LICENSE-knots.txt"], ["knot so fast", "./knots/LICENSE-knotsofast.txt"], ["three.js", "./scarf/LICENSE-three.txt"]].map(([name, file]) => `<h3>${name}</h3><pre>${text(file)}</pre>`).join("")}`;
