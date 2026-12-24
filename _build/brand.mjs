// Draws the logo files. Usage: node _build/brand.mjs <path to @resvg/resvg-js>
import { writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

process.chdir(fileURLToPath(new URL("..", import.meta.url)));
const { Resvg } = createRequire(import.meta.url)(process.argv[2] || "@resvg/resvg-js");

const steps = `<path d="M6 25.5h6.6v-6h6.6v-6H26" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="22.6" cy="7.4" r="2.9" fill="#ffc24b"/>`;
const mark = (radius = 8) => `<rect width="32" height="32" rx="${radius}" fill="#1558b0"/>${steps}`;
export const word = (ink, dash) => `<g fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v21M4 23a6.5 6.5 0 0 1 13 0v7"/><circle cx="31" cy="23" r="7"/><path d="M44.500 16l4.500 14 5-13 5 13 4.500-14"/><path d="M85 10v15a5 5 0 0 0 5 5h1M80 16h11"/><circle cx="104" cy="23" r="7"/><circle cx="137" cy="23" r="7"/><path d="M144 9v21"/><circle cx="158" cy="23" r="7"/><path stroke="${dash}" d="M71 23h4M119 23h4"/></g>`;
const svg = (w, h, box, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${box}">${body}</svg>\n`;
const png = (source, width) => new Resvg(source, { fitTo: { mode: "width", value: width }, font: { loadSystemFonts: true } }).render().asPng();

mkdirSync("assets/brand", { recursive: true });
const icon = svg(32, 32, "0 0 32 32", mark());
const square = svg(32, 32, "0 0 32 32", mark(0));
const maskable = svg(32, 32, "0 0 32 32", `<rect width="32" height="32" fill="#1558b0"/><g transform="translate(4 4) scale(.75)">${steps}</g>`);
const lockup = (ink, dash) => `<g transform="scale(1.25)">${mark()}</g><g transform="translate(50 0)">${word(ink, dash)}</g>`;
writeFileSync("favicon.svg", icon);
writeFileSync("assets/brand/logo.svg", svg(218, 40, "0 0 218 40", lockup("#1558b0", "#e09a12")));
writeFileSync("assets/brand/logo.png", png(svg(242, 64, "-12 -12 242 64", `<rect x="-12" y="-12" width="242" height="64" fill="#fff"/>${lockup("#1558b0", "#e09a12")}`), 968));
writeFileSync("apple-touch-icon.png", png(square, 180));
writeFileSync("assets/brand/icon-192.png", png(icon, 192));
writeFileSync("assets/brand/icon-512.png", png(icon, 512));
writeFileSync("assets/brand/icon-maskable-512.png", png(maskable, 512));

// favicon.ico holding PNG images at 16, 32 and 48 px
const sizes = [16, 32, 48], images = sizes.map((s) => png(icon, s));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
images.forEach((image, i) => {
  const at = 6 + 16 * i;
  head[at] = head[at + 1] = sizes[i];
  head.writeUInt16LE(1, at + 4); head.writeUInt16LE(32, at + 6);
  head.writeUInt32LE(image.length, at + 8); head.writeUInt32LE(offset, at + 12);
  offset += image.length;
});
writeFileSync("favicon.ico", Buffer.concat([head, ...images]));

const text = (y, size, weight, fill, value) => `<text x="90" y="${y}" font-family="Segoe UI, Arial, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}">${value}</text>`;
writeFileSync("assets/brand/og.png", png(svg(1200, 630, "0 0 1200 630", `<rect width="1200" height="630" fill="#0c1830"/><g fill="none" stroke="#1d3a66" stroke-width="54" stroke-linecap="round" stroke-linejoin="round"><path d="M700 640h150V500h150V360h260"/></g><circle cx="1100" cy="215" r="44" fill="#ffc24b"/><g transform="translate(90 80) scale(2.1)">${lockup("#fff", "#ffc24b")}</g>${text(325, 72, 700, "#fff", "How to do it,")}${text(410, 72, 700, "#fff", "step by step")}${text(490, 32, 400, "#b9cbe2", "Plain guides for your phone,")}${text(534, 32, 400, "#b9cbe2", "computer, and apps")}`), 1200));
console.log("Brand files written.");
