import { readFileSync } from "node:fs";

export const newsRoot = "/seo-news/";
export const newsTitle = "SEO News · Google Search & AI updates";
export const newsDescription = "Verified Google Search updates, AI search reporting and practical SEO advice for English-language website publishers.";
export const articleRoute = (article) => `${newsRoot}${article.slug}/`;
const dateValid = (date) => typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(Date.parse(date)) && new Date(date).toISOString().slice(0, 10) === date;
const isText = (value) => typeof value === "string" && value.trim().length > 0;
const isSource = (source) => {
  try { return isText(source.label) && new URL(source.url).protocol === "https:"; }
  catch { return false; }
};

export function readNews() {
  const entries = JSON.parse(readFileSync("_build/seo-news.json", "utf8"));
  if (!Array.isArray(entries)) throw new Error("SEO news data must be an array");
  const slugs = new Set();
  for (const article of entries) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug) || slugs.has(article.slug)) throw new Error(`Invalid or duplicate SEO news slug: ${article.slug}`);
    slugs.add(article.slug);
    if (!dateValid(article.published) || (article.updated && (!dateValid(article.updated) || article.updated < article.published))) throw new Error(`Invalid SEO news date: ${article.slug}`);
    if (![article.title, article.description, article.period, article.intro].every(isText) || !Array.isArray(article.sections) || !article.sections.length) throw new Error(`Incomplete SEO news article: ${article.slug}`);
    for (const section of article.sections) {
      if (![section.heading, section.status, section.facts, section.impact].every(isText) || !Array.isArray(section.actions) || !section.actions.length || !section.actions.every(isText) || !Array.isArray(section.sources) || !section.sources.length || !section.sources.every(isSource)) throw new Error(`Incomplete evidence or analysis: ${article.slug}`);
    }
    if (article.related && (!Array.isArray(article.related) || !article.related.every((item) => isText(item.label) && /^\/guide\/[a-z0-9-]+\/$/.test(item.url)))) throw new Error(`Invalid related guide: ${article.slug}`);
  }
  return entries.sort((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug));
}

export function newsDate(entries) {
  return entries.reduce((latest, entry) => (entry.updated || entry.published) > latest ? (entry.updated || entry.published) : latest, "");
}

export function renderNews(route, entries, esc) {
  if (route === newsRoot) {
    return {
      title: newsTitle,
      description: newsDescription,
      html: `<div class="static"><p class="kicker">For website publishers</p><h1 class="page-title">SEO News</h1>
      <p class="lede">${esc(newsDescription)} We publish when there is a meaningful, verified development, and link to the original sources.</p>
      <p><a href="/seo-news/feed.xml">Subscribe to SEO News RSS</a> · <a href="/guides/">Browse how-to guides</a></p>
      <h2>Latest updates</h2><div class="widget-preview">${entries.map((entry) => `<a href="${articleRoute(entry)}"><span>${esc(entry.title)}<br><small>${esc(entry.description)}</small></span><span class="card-kicker"><time datetime="${entry.published}">${entry.published}</time></span></a>`).join("")}</div></div>`
    };
  }
  const article = entries.find((entry) => articleRoute(entry) === route);
  if (!article) throw new Error(`Unknown SEO news route: ${route}`);
  return {
    title: `${article.title} · how-to-do`,
    description: article.description,
    html: `<article class="static prose"><p class="kicker"><a href="${newsRoot}">SEO News</a> · ${esc(article.period)}</p><h1 class="page-title">${esc(article.title)}</h1>
      <p class="card-kicker">Published <time datetime="${article.published}">${article.published}</time>${article.updated ? ` · Updated <time datetime="${article.updated}">${article.updated}</time>` : ""}</p>
      <p class="lede">${esc(article.intro)}</p>
      ${article.sections.map((section) => `<section><h2>${esc(section.heading)}</h2><p class="card-kicker">${esc(section.status)}</p><p>${esc(section.facts)}</p><p><strong>Practical implications:</strong> ${esc(section.impact)}</p><p><strong>Recommended actions</strong></p><ul>${section.actions.map((action) => `<li>${esc(action)}</li>`).join("")}</ul><p><strong>Sources</strong></p><ul>${section.sources.map((source) => `<li><a href="${esc(source.url)}">${esc(source.label)}</a></li>`).join("")}</ul></section>`).join("\n      ")}
      ${article.related?.length ? `<h2>Related how-to guides</h2><ul>${article.related.map((item) => `<li><a href="${esc(item.url)}">${esc(item.label)}</a></li>`).join("")}</ul>` : ""}
      <p><a href="${newsRoot}">All SEO News</a> · <a href="/seo-news/feed.xml">Subscribe via RSS</a></p></article>`
  };
}

export function newsPromo(entries, esc) {
  const latest = entries[0];
  return `<section class="block prose" aria-labelledby="seo-news-heading"><h2 id="seo-news-heading">SEO News</h2><p>Verified search and AI updates for website publishers. ${latest ? `Latest: <a href="${articleRoute(latest)}">${esc(latest.title)}</a>. ` : ""}<a href="${newsRoot}">Browse SEO News</a>.</p></section>`;
}

export function newsFeed(entries, origin, esc) {
  return ['<?xml version="1.0" encoding="UTF-8"?>', '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>',
    `<title>how-to-do SEO News</title><link>${origin}${newsRoot}</link><description>${esc(newsDescription)}</description><language>en</language>`,
    `<atom:link href="${origin}${newsRoot}feed.xml" rel="self" type="application/rss+xml"/>`,
    ...entries.slice(0, 30).map((entry) => `<item><title>${esc(entry.title)}</title><link>${origin}${articleRoute(entry)}</link><guid>${origin}${articleRoute(entry)}</guid><pubDate>${new Date(entry.published + "T00:00:00Z").toUTCString()}</pubDate><description>${esc(entry.description)}</description></item>`),
    "</channel></rss>", ""].join("\n");
}
