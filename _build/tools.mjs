import { labTools, renderLabTool } from "./lab-tools.mjs";
import { toolVideo } from "./tool-videos.mjs";
import { kitTools, kitGroups, kitUrl, renderKitTool } from "./kit-tools.mjs";
export { labTools };
export const toolsRoot = "/tools/";
export const rulerRoute = "/tools/online-ruler/";
export const toolDate = "2026-12-29";
export const rulerTitle = "Online Ruler – Actual Size in CM, MM & Inches";
export const rulerDescription = "Measure objects on your screen with a free online ruler in centimeters, millimeters and inches. Calibrate with a card, a known length or your screen diagonal.";
export const toolEntries = [{route:rulerRoute,name:"Online Ruler",title:rulerTitle,description:rulerDescription,group:"measurement"},...labTools,...kitTools];
export const toolsPages = [toolsRoot, ...toolEntries.map(t=>t.route)];

export function toolPromo() {
  return `<section class="block prose" aria-labelledby="measurement-tools"><h2 id="measurement-tools">Free online tools</h2><p>Measure on your screen, test your speakers, microphone, keyboard or mouse, and convert or shrink pictures right in your browser.</p><p>${toolEntries.map(t=>`<a href="${t.route}">${t.name}</a>`).join(" · ")} · <a href="/tools/">Browse all tools</a></p></section>`;
}
export function toolPage(route, screenTools, esc, nameOf) {
  if (route === toolsRoot) return {
    title: "Free Online Tools · how-to-do",
    description: "Free browser tools to measure, test your speakers, mic, keyboard, mouse and screen, and convert or shrink pictures. Nothing to install.",
    html: `<div class="static"><p class="kicker">Tools</p><h1 class="page-title">Free online tools</h1>
    <p class="lede">Practical browser tools for measuring, checking your devices and working with pictures.</p>
    <p><a class="btn link" href="${kitUrl}">See all 800+ tools</a></p>
    <h2>Measurement</h2><div class="widget-preview">${toolEntries.filter(t=>t.group==="measurement").map(t=>`<a href="${esc(t.route)}"><span>${esc(t.name)}<br><small>${esc(t.description)}</small></span><span>Open tool →</span></a>`).join("")}</div>
    ${Object.entries(kitGroups).map(([g,h])=>`<h2>${h}</h2><div class="widget-preview">${toolEntries.filter(t=>t.group===g).map(t=>`<a href="${esc(t.route)}"><span>${esc(t.name)}<br><small>${esc(t.description)}</small></span><span>Open tool →</span></a>`).join("")}</div>`).join("\n    ")}
    <h2>Display tools</h2><div class="widget-preview">${[...toolEntries.filter(t=>t.group==="display"),...screenTools].map(t => `<a href="${esc(t.route)}"><span>${esc(t.name)}<br><small>${esc(t.description)}</small></span><span>Open →</span></a>`).join("")}</div>
    <div class="prose"><h2>Frequently asked questions</h2><h3>Are these online tools free?</h3><p>Yes. Every tool on this page is free, with no account and nothing to install.</p><h3>Are my photos, sound or video uploaded?</h3><p>No. The picture, microphone and camera tools work inside your browser. Your files and recordings stay on your device.</p><h3>Which tool should I use to check a used laptop?</h3><p>Start with the <a href="/tools/keyboard-test/">Keyboard Test</a>, then the <a href="/tools/speaker-test/">Speaker Test</a>, the <a href="/tools/mic-camera-test/">Mic and Camera Test</a> and the <a href="/whitescreen/dead-pixel-test/">Dead Pixel Test</a>. Together they take about ten minutes.</p></div>
    <p><a href="/guides/">Browse step-by-step guides</a></p></div>`
  };
  if (labTools.some(t=>t.route===route)) return renderLabTool(route);
  if (kitTools.some(t=>t.route===route)) return renderKitTool(route, nameOf);
  if (route !== rulerRoute) throw new Error("Unknown tool: " + route);
  return {
    title: rulerTitle + " · how-to-do",
    description: rulerDescription,
    html: `<div class="ruler-page" id="ruler-page" data-direction="horizontal">
    <section id="ruler-workspace" class="ruler-workspace" aria-label="Interactive ruler">
      <canvas id="ruler-canvas" tabindex="0" role="img" aria-label="Interactive ruler. Drag between two points to measure. Use arrow keys to adjust the end point and Shift plus arrow keys to adjust the start."></canvas>
      <div class="ruler-toolbar">
        <div class="ruler-segment" role="group" aria-label="Units"><button type="button" data-unit="cm" aria-pressed="true">cm</button><button type="button" data-unit="in" aria-pressed="false">inch</button></div>
        <button type="button" id="focus-calibration">Calibrate</button><button type="button" id="fullscreen-ruler">Full screen</button><button type="button" id="rotate-ruler" aria-pressed="false">Rotate</button>
      </div>
      <p class="ruler-readout"><output id="value-main">0.00 cm</output> <output id="value-alt">0.000 in</output><span id="ruler-hint">Drag on the ruler to measure</span></p>
    </section>
    <nav class="ruler-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/tools/">Tools</a> / Online ruler</nav>
    <h1 class="page-title">Online ruler</h1><p class="lede">Measure real-world lengths in cm, mm or inches.</p>
    <p class="ruler-status" id="scale-status" role="status">Estimated scale. Calibrate before measuring.</p>
    <section class="ruler-calibration" id="calibration" aria-labelledby="calibration-title">
      <div class="ruler-cal-intro"><div><h2 id="calibration-title">Calibrate your ruler</h2><p>Use a known physical size for a better match. No card information or camera is needed.</p></div><button type="button" id="reset-calibration">Reset scale</button></div>
      <div class="ruler-cal-grid">
        <div class="ruler-cal-card">
          <h3>Use a standard card or known length</h3><p>Place a card or another object against the display. Match the highlighted bar to a known edge, then save.</p>
          <label for="reference-type">Reference</label><select id="reference-type"><option value="85.6">Standard card – long edge (85.60 mm)</option><option value="53.98">Standard card – short edge (53.98 mm)</option><option value="custom">Custom length</option></select>
          <div id="custom-reference" hidden><label for="reference-mm">Known length (mm)</label><input id="reference-mm" type="number" min="10" max="300" step="0.01" value="50"></div>
          <div id="calibration-track" class="calibration-track"><div id="reference-bar"><span>Match this edge</span></div></div>
          <label for="reference-px">Adjust the match</label><div class="ruler-adjust"><button type="button" id="ref-minus" aria-label="Reduce reference width">−</button><input id="reference-px" type="range" min="10" max="800" step="0.5" value="323.5"><button type="button" id="ref-plus" aria-label="Increase reference width">+</button></div>
          <p id="reference-warning" class="ruler-small" aria-live="polite"></p><button type="button" class="ruler-primary" id="save-reference">Save reference calibration</button>
        </div>
        <div class="ruler-cal-card">
          <h3>Enter screen diagonal</h3><p>Use the usable display diagonal from your device's specifications. Set browser zoom to 100% first.</p>
          <label for="diagonal-in">Screen diagonal (inches)</label><input type="number" id="diagonal-in" min="2" max="150" step="0.1" placeholder="e.g. 15.6">
          <p class="ruler-small" id="reported-screen">Detecting reported screen dimensions…</p>
          <button type="button" class="ruler-primary" id="save-diagonal">Apply diagonal estimate</button>
          <p class="ruler-small">This calculation uses browser-reported screen dimensions. A physical reference is more reliable, especially on external monitors.</p>
        </div>
      </div><p id="calibration-message" class="ruler-small" role="status"></p><p class="ruler-small">Calibration is saved locally for this browser and display signature. Verify it after changing monitor, browser zoom, display scaling or device. Use a physical ruler when precision matters.</p>
    </section>
    <article class="static prose ruler-guide">
      <h2>How to use an online ruler at actual size</h2>
      <p>This <strong><em>online ruler</em></strong> turns your browser into an adjustable measuring scale. The tick marks use your calibrated relationship between <strong>physical millimeters and screen pixels</strong>, rather than assuming all screens have the same physical size.</p>
      <ol><li>Open the tool on the display you want to use. Set browser zoom to 100% and avoid pinch zoom.</li><li>Choose a standard card edge or a known physical length under <strong>Calibrate your ruler</strong>. Line up that object with the reference bar and adjust the bar until both endpoints match.</li><li>Save calibration, choose cm or inch, and tap <strong>Rotate</strong> if a vertical ruler fits your object better. Each small metric mark is one millimeter.</li><li>Place the object against the display with one end at the screen edge, where zero is, or drag on the ruler from one endpoint to another and read the length below it.</li><li>Verify the scale with a separate known length before relying on it.</li></ol>
      <figure class="shot"><img src="/assets/img/online-ruler-1200.webp" srcset="/assets/img/online-ruler-480.webp 480w, /assets/img/online-ruler-1200.webp 1200w" sizes="(max-width: 780px) 100vw, 780px" width="1200" height="800" alt="Bank card lined up with an online ruler, reaching from zero to 8.56 centimeters" loading="lazy" decoding="async"><figcaption>A standard card is 8.56 cm long, which makes it a handy calibration reference.</figcaption></figure>
      ${toolVideo(rulerRoute)}<h2>Why calibration matters</h2><p>Web browsers expose logical pixels, which do not tell us the exact physical size of the display. Pixel density, operating-system scaling and zoom can all affect the measurement. A 13-inch laptop and an external monitor may report similar screen resolutions but have different physical pixel sizes.</p>
      <p>The <em>ID-1</em> card size is nominally <strong>85.60 × 53.98 mm</strong>. A card that follows this standard can be used as a convenient reference. If it does not fit the screen, choose the short edge or a smaller known object; no photo or personal card details are required.</p>
      <h2>Measurement units</h2><p><strong>One centimeter equals 10 millimeters. One inch equals exactly 25.4 millimeters.</strong> The ruler draws distinct subdivisions for metric and imperial measurement and displays the selected distance in centimeters and inches.</p>
      <h2>Frequently asked questions</h2>
      <h3>Is an online ruler always actual size?</h3><p>No. Unless your screen is recognized or calibrated, the initial setting is an estimate. Calibrate, then compare the ruler against a known physical object. A saved setting is not a guarantee of accuracy.</p>
      <h3>Can I use it on a phone?</h3><p>Yes. The ruler sits on the edge of the screen and zero is the very edge of the display. Tap <strong>Rotate</strong> to run it along the long side, or <strong>Full screen</strong> for a two-sided ruler with centimeters and inches. Common iPhone, iPad, Samsung Galaxy, Pixel and Xiaomi screens are recognized automatically; on other phones, calibrate with the short edge of a standard card. Avoid pinch zoom.</p>
      <h3>What happens when I switch monitors?</h3><p>The tool detects some changes in browser-reported screen size and pixel ratio. Different monitors can report the same values, so always check the scale again when switching displays.</p>
      <h3>Can I take precise engineering or medical measurements?</h3><p>No. Use an appropriate physical measuring instrument for tasks that require verified tolerances. Avoid pressing sharp or heavy objects against your display.</p>
      <h2>References</h2><ul><li><a href="https://webstore.iec.ch/en/publication/11595">IEC – ISO/IEC 7810 card dimensions</a></li><li><a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/devicePixelRatio">MDN – Device pixel ratio and browser zoom</a></li></ul>
      <h2>More useful tools</h2><p><a href="/tools/">All online tools</a> · <a href="/whitescreen/">White Screen</a> · <a href="/whitescreen/dead-pixel-test/">Dead Pixel Test</a></p><p>Need to measure something in an image? Capture it first: <a href="/guide/screenshot-windows/">screenshot on Windows</a>, <a href="/guide/screenshot-mac/">on Mac</a>, <a href="/guide/screenshot-chromebook/">on a Chromebook</a> or <a href="/guide/full-page-screenshot-iphone/">a full page on iPhone</a>. The ruler also helps you set the starting length when you <a href="/guide/how-to-tie-a-tie/">tie a tie</a>.</p>
    </article><noscript><p>Enable JavaScript to use the calibrated ruler. The measurement guide remains available without it.</p></noscript>
    </div>`
  };
}
