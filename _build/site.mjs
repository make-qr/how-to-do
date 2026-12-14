import { readFileSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import { fileURLToPath } from "node:url";

process.chdir(fileURLToPath(new URL("..", import.meta.url)));

const origin = "https://how-to-do.one";
const context = createContext({ window: {}, URLSearchParams });
for (const file of ["js/data.js", "js/more.js", "js/app.js"]) {
  runInContext(readFileSync(file, "utf8"), context, { filename: file });
}

const { SITE, renderPage } = context.window;
const template = readFileSync("_build/page.html", "utf8");
const pages = [
  "/", "/guides/", "/topics/", "/about/", "/contact/", "/privacy/", "/terms/", "/rss/",
  ...SITE.categories.map(({ slug }) => `/category/${slug}/`),
  ...SITE.series.map(({ slug }) => `/series/${slug}/`),
  ...SITE.guides.map(({ slug }) => `/guide/${slug}/`)
];

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

for (const route of pages) {
  const { html, title, description } = renderPage(route);
  const output = template
    .replace(/<title>.*?<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, () =>
      `<meta name="description" content="${escapeHtml(description)}">\n  <link rel="canonical" href="${origin}${route}">`)
    .replace('<main id="app"></main>', () => `<main id="app">${html}</main>`);
  const directory = "." + route;
  mkdirSync(directory, { recursive: true });
  writeFileSync(directory + "index.html", output.replace(/\r\n/g, "\n").replace(/[ \t]+$/gm, ""));
}

const sitemap = ['<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages.map(route => `  <url><loc>${origin}${route}</loc></url>`),
  "</urlset>", ""].join("\n");
writeFileSync("sitemap.xml", sitemap);
writeFileSync("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);

for (const route of pages) {
  const output = readFileSync("." + route + "index.html", "utf8");
  for (const [, target] of output.matchAll(/(?:href|src)="(\/(?!\/)[^"?]+)(?:\?[^"]*)?"/g)) {
    const file = "." + target + (target.endsWith("/") ? "index.html" : "");
    if (!existsSync(file)) throw new Error(`Broken link in ${route}: ${target}`);
  }
}
console.log(`Generated and checked ${pages.length} pages with sitemap.`);
