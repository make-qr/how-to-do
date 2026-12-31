import { readFileSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import { fileURLToPath } from "node:url";
import { official, alts } from "./extras.mjs";
import { newsRoot, articleRoute, readNews, newsDate, renderNews, newsPromo, newsFeed } from "./seo-news.mjs";
import { toolsRoot, rulerRoute, toolDate, rulerTitle, rulerDescription, toolEntries, labTools, toolsPages, toolPromo, toolPage } from "./tools.mjs";
import { kitTools, creditsRoute, renderCredits, guideTools, kitFaqSchema, htmlFaqSchema, toolShot } from "./kit-tools.mjs";
import { i18nRoutes, renderI18n, alternateTags, languageNav, topicImage, i18nSitemap, sitemapLinks, i18nLlms, alternates } from "./i18n.mjs";
import { toolVideoSchema } from "./tool-videos.mjs";
import { scarfRoute, lessonPages, lessonPage, lessonHowTo, lessonImages } from "./scarf.mjs";
import { tyingRoute, tyingHub } from "./tying.mjs";

process.chdir(fileURLToPath(new URL("..", import.meta.url)));

const origin = "https://how-to-do.one";
const news = readNews();
const screenTools = JSON.parse(readFileSync("_build/white-screen.json", "utf8"));
const newsAt = (route) => news.find((entry) => articleRoute(entry) === route);
const context = createContext({ window: {}, URLSearchParams, console });
for (const file of ["js/data.js", "js/more.js", "js/long.js", "js/tying.js", "js/app.js"]) {
  runInContext(readFileSync(file, "utf8"), context, { filename: file });
}

const { SITE, renderPage } = context.window;
const { categories, series, guides } = SITE;
for (const guide of guides) {
  guide.alt ||= alts[guide.image || guide.slug];
  if (!guide.alt) throw new Error(`No alt text for the photo in ${guide.slug}`);
  if (!guide.sources?.length) guide.official = official[guide.slug];
}

for (const guide of guides) {
  for (const slug of guide.related || []) {
    if (slug === guide.slug || !guides.some((g) => g.slug === slug)) throw new Error(`Bad related guide in ${guide.slug}: ${slug}`);
  }
}

const plain = (text) => text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1").replace(/\*+/g, "");
const stepText = (step) => [step.p, ...(step.more || [])].map(plain).join(" ");
const sectionText = (s) => [`### ${s.h}`, "", ...(s.p || []).map(plain), ...(s.list || []).map((item) => `- ${plain(item)}`),
  ...(s.table ? [s.table.head, s.table.head.map(() => "---"), ...s.table.rows].map((row) => `| ${row.join(" | ")} |`) : []), ""];

const template = readFileSync("_build/page.html", "utf8").replace(/\r\n/g, "\n");
const pages = [
  "/", "/guides/", "/topics/", "/about/", "/contact/", "/privacy/", "/terms/", "/rss/",
  ...categories.map(({ slug }) => `/category/${slug}/`),
  ...series.map(({ slug }) => `/series/${slug}/`),
  ...guides.map(({ slug }) => `/guide/${slug}/`),
  newsRoot, ...news.map(articleRoute), ...toolsPages, creditsRoute
];

const allPages = [...pages, ...screenTools.map(t => t.route), ...i18nRoutes];
const screenAt = route => screenTools.find(t => t.route === route);
const guideUrl = ({ slug }) => `${origin}/guide/${slug}/`;
const photoUrl = (guide) => `${origin}/assets/img/${guide.image || guide.slug}.jpg`;
const categoryName = (slug) => categories.find((c) => c.slug === slug)?.name;
const guideAt = (route) => guides.find((g) => route === `/guide/${g.slug}/`);
const byDate = [...guides].sort((a, b) => b.date.localeCompare(a.date));
const summary = `${guides.length} plain, step-by-step guides for iPhone, Windows, Mac, AirPods, and everyday apps.`;

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

// The guides a list page shows, or nothing for other pages.
function listed(route) {
  const [kind, slug] = route.split("/").filter(Boolean);
  if (!kind || kind === "guides" || kind === "topics") return guides;
  if (kind === "category") return guides.filter((g) => g.category === slug);
  if (kind === "series") return guides.filter((g) => g.series === slug);
}

function structuredData(route, title, description, html = "") {
  const url = origin + route;
  const [kind, slug] = route.split("/").filter(Boolean);
  const publisher = { "@id": `${origin}/#organization` };
  const website = { "@id": `${origin}/#website` };
  const graph = [
    {
      "@type": "Organization", "@id": publisher["@id"], name: "how-to-do", url: `${origin}/`,
      logo: { "@type": "ImageObject", url: `${origin}/assets/brand/icon-512.png`, width: 512, height: 512 }
    },
    {
      "@type": "WebSite", "@id": website["@id"], name: "how-to-do", alternateName: "how-to-do.one",
      url: `${origin}/`, description: summary, inLanguage: "en", publisher
    }
  ];
  const trail = [["Home", "/"]];
  const guide = guideAt(route);
  const newsEntry = newsAt(route);

  const tool = toolEntries.find(t=>t.route===route);
  if (tool) {
    trail.push(["Tools", toolsRoot], [tool.name, tool.route]);
    graph.push({
      "@type": "WebApplication", "@id": `${url}#application`, url,
      name: tool.name, description, inLanguage: "en", isPartOf: website, publisher,
      applicationCategory: "UtilitiesApplication", operatingSystem: "Any",
      browserRequirements: "JavaScript enabled", isAccessibleForFree: true,
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" }
    }, ...toolVideoSchema(route, url), ...(kitTools.includes(tool) ? kitFaqSchema(route, url) : htmlFaqSchema(html, url)));
  } else if (route === toolsRoot) {
    trail.push(["Tools", toolsRoot]);
    const tools = [...toolEntries, ...screenTools];
    graph.push({"@type": "CollectionPage", "@id": `${url}#page`, url, name: "Free online tools", description, inLanguage: "en", isPartOf: website, publisher,
      mainEntity: {"@type": "ItemList", numberOfItems: tools.length, itemListElement: tools.map((t,i)=>({"@type": "ListItem", position:i+1, name:t.name, url:origin+t.route}))}}, ...htmlFaqSchema(html, url));
  } else if (newsEntry) {
    trail.push(["SEO News", newsRoot], [newsEntry.title, route]);
    graph.push({
      "@type": "Article", "@id": `${url}#article`, headline: newsEntry.title,
      description, datePublished: newsEntry.published, dateModified: newsEntry.updated || newsEntry.published,
      image: `${origin}/assets/brand/og.png`, inLanguage: "en", author: publisher, publisher,
      isPartOf: website, mainEntityOfPage: url, articleSection: "SEO News",
      citation: [...new Set(newsEntry.sections.flatMap((section) => section.sources.map((source) => source.url)))]
    });
  } else if (route === newsRoot) {
    trail.push(["SEO News", newsRoot]);
    graph.push({ "@type": "CollectionPage", "@id": `${url}#page`, url, name: "SEO News", description,
      inLanguage: "en", isPartOf: website, publisher,
      mainEntity: { "@type": "ItemList", numberOfItems: news.length, itemListElement: news.map((entry, i) => ({
        "@type": "ListItem", position: i + 1, url: origin + articleRoute(entry), name: entry.title
      })) }
    });
  } else if (guide) {
    trail.push([categoryName(guide.category), `/category/${guide.category}/`]);
    if (guide.tocSections && guide.series) trail.push([series.find(s => s.slug === guide.series).name, `/series/${guide.series}/`]);
    trail.push([guide.title, route]);
    const references = [...(guide.sources || []).map((s) => s.url).filter(Boolean), ...(guide.official || []).map(([, link]) => link)];
    graph.push({
      "@type": guide.category === "everyday-skills" ? "Article" : "TechArticle", "@id": `${url}#article`, headline: guide.title, description: guide.dek,
      image: photoUrl(guide), datePublished: guide.date, dateModified: guide.updated || guide.date, inLanguage: "en",
      author: publisher, publisher, isPartOf: website, mainEntityOfPage: url,
      articleSection: categoryName(guide.category),
      ...(references.length && { citation: references })
    }, {
      "@type": "HowTo", "@id": `${url}#howto`, name: guide.title, description: guide.answer || plain(guide.intro),
      image: photoUrl(guide), totalTime: `PT${guide.minutes}M`,
      step: guide.steps.map((step, i) => ({
        "@type": "HowToStep", position: i + 1, name: step.h, text: stepText(step), url: `${url}#step-${i + 1}`,
        ...(step.fig && { image: `${origin}/assets/img/${step.fig.src}.jpg` })
      }))
    }, {
      "@type": "FAQPage", "@id": `${url}#faq`,
      mainEntity: guide.faqs.map((f) => ({
        "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a }
      }))
    });
    if (lessonPages[route]) graph.push(...lessonHowTo(route, lessons[route], url));
    // The main video, then any videos placed inside sections.
    [guide.video, ...(guide.sections || []).map((s) => s.video)].filter(Boolean).forEach((v, i) => {
      graph.push({
        "@type": "VideoObject", "@id": `${url}#video${i ? `-${i + 1}` : ""}`, name: v.title, description: v.about || guide.dek,
        uploadDate: v.date, ...(v.duration && { duration: v.duration }), thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`,
        embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`
      });
    });
  } else {
    const list = listed(route);
    const type = list ? "CollectionPage" : { about: "AboutPage", contact: "ContactPage" }[kind] || "WebPage";
    graph.push({
      "@type": type, "@id": `${url}#page`, url, name: title, description, inLanguage: "en",
      isPartOf: website, publisher,
      ...(list && {
        mainEntity: {
          "@type": "ItemList", numberOfItems: list.length,
          itemListElement: list.map((g, i) => ({
            "@type": "ListItem", position: i + 1, url: guideUrl(g), name: g.title
          }))
        }
      })
    });
    if (route === tyingRoute) graph.push(...htmlFaqSchema(html, url));
    if (kind === "category" || kind === "series") {
      const { name } = [...categories, ...series].find((item) => item.slug === slug);
      trail.push(["Topics", "/topics/"], [name, route]);
    } else if (kind) {
      trail.push([title.split(" · ")[0], route]);
    }
  }
  if (trail.length > 1) {
    graph.push({
      "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
      itemListElement: trail.map(([name, path], i) => ({
        "@type": "ListItem", position: i + 1, name, item: origin + path
      }))
    });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c");
}

function seoTags(route, title, description, html) {
  const shot = toolShot(route);
  const guide = guideAt(route);
  const newsEntry = newsAt(route);
  const property = (name, value) => `<meta property="${name}" content="${escapeHtml(value)}">`;
  return [
    `<link rel="canonical" href="${origin}${route}">`,
    ...alternateTags(route),
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">`,
    property("og:site_name", "how-to-do"),
    property("og:type", guide || newsEntry ? "article" : "website"),
    property("og:locale", "en_US"),
    property("og:url", origin + route),
    property("og:title", guide ? (guide.seoTitle || guide.title) : title),
    property("og:description", description),
    property("og:image", guide ? photoUrl(guide) : origin + (shot?.url || "/assets/brand/og.png")),
    property("og:image:alt", guide ? guide.alt : shot?.alt || "how-to-do: how to do it, step by step"),
    ...(guide ? [
      property("article:published_time", guide.date),
      ...(guide.updated ? [property("article:modified_time", guide.updated)] : []),
      property("article:section", categoryName(guide.category))
    ] : [property("og:image:width", "1200"), property("og:image:height", shot ? "750" : "630")]),
    ...(newsEntry ? [property("article:published_time", newsEntry.published),
      ...(newsEntry.updated ? [property("article:modified_time", newsEntry.updated)] : []),
      property("article:section", "SEO News")] : []),
    ...(route.startsWith(newsRoot) ? [`<link rel="alternate" type="application/rss+xml" title="how-to-do SEO News" href="${newsRoot}feed.xml">`] : []),
    ...(route === rulerRoute ? [`<link rel="stylesheet" href="${rulerRoute}ruler.css?v=5">`, `<script defer src="${rulerRoute}ruler.js?v=5"></script>`] : []),
    ...(labTools.some(t=>t.route===route) ? [`<link rel="stylesheet" href="/tools/lab.css?v=2">`, `<script type="module" src="/tools/lab.js?v=1"></script>`] : []),
    ...(kitTools.some(t=>t.route===route) || route === creditsRoute ? [`<link rel="stylesheet" href="/tools/lab.css?v=2">`, `<link rel="stylesheet" href="/tools/kit.css?v=1">`] : []),
    ...(kitTools.some(t=>t.route===route) ? [`<script type="module" src="/tools/kit.js?v=1"></script>`] : []),
    ...(lessonPages[route] ? [`<link rel="stylesheet" href="${scarfRoute}scarf.css?v=1">`, `<script type="module" src="${scarfRoute}scarf.js?v=1"></script>`] : []),
    `<meta name="twitter:card" content="summary_large_image">`,
    ...(guide?.seoTitle ? [
      `<meta name="twitter:title" content="${escapeHtml(title)}">`,
      `<meta name="twitter:description" content="${escapeHtml(description)}">`,
      `<meta name="twitter:image" content="${photoUrl(guide)}">`,
      `<meta name="twitter:image:alt" content="${escapeHtml(guide.alt)}">`,
      property("og:image:width", "1200"), property("og:image:height", "800")
    ] : []),
    `<script type="application/ld+json">${structuredData(route, title, description, html)}</script>`
  ].join("\n  ");
}

function build({ html, title, description }, head, langs = "") {
  return template
    .replace(/<title>.*?<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${escapeHtml(description)}">`)
    .replace("<!--seo-->", () => head)
    .replace('<main id="app"></main>', () => `<main id="app">${html}</main>`)
    .replace('<div class="themes"', () => `${langs}<div class="themes"`)
    .replace(/\r\n/g, "\n").replace(/[ \t]+$/gm, "");
}

const lessons = {};
const kitDate = "2026-12-31";
const nameOf = (route) => {
  const name = toolEntries.find((t) => t.route === route)?.name || guideAt(route)?.title;
  if (!name) throw new Error("Bad related link: " + route);
  return escapeHtml(name);
};
for (const slug of Object.keys(guideTools)) if (!guides.some((g) => g.slug === slug)) throw new Error("No guide for tool link: " + slug);
for (const route of pages) {
  const page = toolsPages.includes(route) ? toolPage(route, screenTools, escapeHtml, nameOf) : route === creditsRoute ? renderCredits() : route.startsWith(newsRoot) ? renderNews(route, news, escapeHtml) : renderPage(route);
  const toolLink = guideTools[guideAt(route)?.slug];
  if (toolLink) {
    if (!page.html.includes('<section class="faq">')) throw new Error("No place for the tool link in " + route);
    page.html = page.html.replace('<section class="faq">', () => `<section class="block prose"><h2>Free tool for this</h2><p>${toolLink}</p></section>\n          <section class="faq">`);
  }
  if (lessonPages[route]) {
    const made = lessonPage(route, page.html, guideAt(route));
    page.html = made.html;
    lessons[route] = made.lessons;
  }
  if (route === tyingRoute) page.html += tyingHub(guides);
  if (route === "/") {
    const promo = '<section class="block prose" aria-labelledby="screen-tools-heading"><h2 id="screen-tools-heading">Free display tools</h2><p>Open a full-screen white or colored background, check your monitor for unusual pixels, or use a spare screen as a light.</p><p><a class="btn link" href="/whitescreen/">Open White Screen</a> <a href="/whitescreen/dead-pixel-test/">Dead Pixel Test</a> · <a href="/whitescreen/screen-light/">Screen Light</a></p></section>';
    page.html = page.html.replace('<h2 class="section-label">More how-to guides</h2>', promo + '\n      ' + toolPromo() + '\n      <h2 class="section-label">More how-to guides</h2>');
  }
  if (route === "/topics/") page.html += '<section class="block prose"><h2>Display tools</h2><p><a href="/whitescreen/">White Screen and color screens</a> · <a href="/whitescreen/dead-pixel-test/">Dead Pixel Test</a> · <a href="/whitescreen/screen-light/">Screen Light</a></p></section>';
  if (route === "/topics/") page.html += toolPromo();
  if (route === "/" || route === "/topics/") page.html += `\n      ${newsPromo(news, escapeHtml)}`;
  mkdirSync("." + route, { recursive: true });
  writeFileSync(`.${route}index.html`, build(page, seoTags(route, page.title, page.description, page.html), languageNav(route)));
}
for (const route of i18nRoutes) {
  mkdirSync("." + route, { recursive: true });
  writeFileSync(`.${route}index.html`, renderI18n(route).replace(/[ \t]+$/gm, ""));
}
writeFileSync("404.html", build(renderPage("/not-found/"), '<meta name="robots" content="noindex">'));

// Search and filters only need the guide list, not the full text.
const index = {
  categories, series,
  guides: guides.map(({ slug, title, dek, category, series, minutes, stepsCount, level, date, tone, image }) =>
    ({ slug, title, dek, category, series, minutes, stepsCount, level, date, tone, image }))
};
writeFileSync("js/index.js", `window.SITE=${JSON.stringify(index)};\n`);

const newest = (list) => list.reduce((latest, g) => ((g.updated || g.date) > latest ? (g.updated || g.date) : latest), "");
writeFileSync("sitemap.xml", ['<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...allPages.filter((route) => !i18nRoutes.includes(route)).map((route) => {
    const guide = guideAt(route);
    const newsEntry = newsAt(route);
    const date = route === toolsRoot || route === creditsRoute || kitTools.some(t=>t.route===route) || guideTools[guide?.slug] ? kitDate : toolsPages.includes(route) ? toolDate : screenAt(route)?.updated || (guide ? (guide.updated || guide.date) : newsEntry ? (newsEntry.updated || newsEntry.published) : route === newsRoot ? newsDate(news) : newest(listed(route) || []));
    return `  <url><loc>${origin}${route}</loc>${date ? `<lastmod>${date}</lastmod>` : ""}${sitemapLinks(route)}${toolShot(route) ? `<image:image><image:loc>${origin}${toolShot(route).url}</image:loc></image:image>` : ""}${!guide && topicImage(route) ? `<image:image><image:loc>${origin}${topicImage(route)}</image:loc></image:image>` : ""}${guide ? `<image:image><image:loc>${photoUrl(guide)}</image:loc></image:image>${guide.steps.filter((s) => s.fig).map((s) => `<image:image><image:loc>${origin}/assets/img/${s.fig.src}.jpg</image:loc></image:image>`).join("")}` : ""}${lessonPages[route] ? lessonImages(route).map((src) => `<image:image><image:loc>${origin}${src}</image:loc></image:image>`).join("") : ""}</url>`;
  }),
  ...i18nSitemap(),
  "</urlset>", ""].join("\n"));
writeFileSync("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);

writeFileSync("feed.xml", ['<?xml version="1.0" encoding="UTF-8"?>',
  '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>',
  `<title>how-to-do</title><link>${origin}/</link><description>${escapeHtml(summary)}</description><language>en</language>`,
  `<atom:link href="${origin}/feed.xml" rel="self" type="application/rss+xml"/>`,
  ...byDate.slice(0, 20).map((g) => `<item><title>${escapeHtml(g.title)}</title><link>${guideUrl(g)}</link><guid>${guideUrl(g)}</guid><pubDate>${new Date(g.date + "T00:00:00Z").toUTCString()}</pubDate><category>${escapeHtml(categoryName(g.category))}</category><description>${escapeHtml(g.dek)}</description></item>`),
  "</channel></rss>", ""].join("\n"));
writeFileSync(`.${newsRoot}feed.xml`, newsFeed(news, origin, escapeHtml));

writeFileSync("site.webmanifest", JSON.stringify({
  name: "how-to-do", short_name: "how-to-do", description: summary, start_url: "/", display: "browser",
  background_color: "#eef4fb", theme_color: "#1558b0",
  icons: [
    { src: "/assets/brand/icon-192.png", sizes: "192x192", type: "image/png" },
    { src: "/assets/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    { src: "/assets/brand/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
  ]
}, null, 2) + "\n");

// Plain-text versions for AI assistants
writeFileSync("llms.txt", ["# how-to-do", "", `> ${summary} Each guide covers one task, with a quick answer, numbered steps, and common questions.`, "",
  `Full text of every guide: ${origin}/llms-full.txt`, "",
  ...categories.flatMap((c) => [`## ${c.name}`, "",
    ...guides.filter((g) => g.category === c.slug).map((g) => `- [${g.title}](${guideUrl(g)}): ${g.dek}`), ""]),
  "## Display tools", "", ...screenTools.map(t => `- [${t.name}](${origin}${t.route}): ${t.description}`), "",
  "## Online tools", "", ...toolEntries.map(t=>`- [${t.name}](${origin}${t.route}): ${t.description}`), `- [All online tools](${origin}${toolsRoot}): Browse measurement and display tools`, "",
  ...i18nLlms(),
  "## About", "", `- [About how-to-do](${origin}/about/): what the site covers and how guides are written`, `- [RSS feed](${origin}/feed.xml): newest guides`, ""].join("\n"));
writeFileSync("llms-full.txt", ["# how-to-do: full guides", "", `> ${summary}`, "",
  ...guides.flatMap((g) => [`## ${g.title}`, "", `URL: ${guideUrl(g)}`, `Published: ${g.date}`, ...(g.updated ? [`Updated: ${g.updated}`] : []), "", g.dek, "", ...(g.answer ? [`Quick answer: ${g.answer}`, ""] : []), plain(g.intro), "",
    ...(g.takeaways ? [...g.takeaways.map((t) => `- ${plain(t)}`), ""] : []),
    ...g.steps.map((s, i) => `${i + 1}. ${s.h}: ${stepText(s)}`), "", `Result: ${g.outcome}`, "", `Good to know: ${g.tip}`, "",
    ...(g.sections || []).flatMap(sectionText),
    ...g.faqs.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`, ""]),
    ...(g.sources || []).map((s) => `Source: ${s.label}${s.url ? `, ${s.url}` : ""}`),
    ...(g.official || []).map(([label, url]) => `Official help: ${label}, ${url}`), ""])].join("\n"));

// White screen pages come from white-screen.py, which must run after a new translation is added.
for (const { route } of screenTools) for (const [, path] of alternates(route)) {
  if (!readFileSync(`.${route}index.html`, "utf8").includes(`href="${origin}${path}"`)) throw new Error(`Run python3 _build/white-screen.py: ${route} lacks ${path}`);
}

for (const file of [...allPages.map((route) => `.${route}index.html`), "./404.html"]) {
  const output = readFileSync(file, "utf8");
  const targets = [
    ...[...output.matchAll(/(?:href|src)="(\/(?!\/)[^"?#]*)(?:[?#][^"]*)?"/g)].map((m) => m[1]),
    ...[...output.matchAll(/srcset="([^"]+)"/g)].flatMap((m) => m[1].split(", ").map((part) => part.split(" ")[0]))
  ];
  for (const target of targets) {
    if (!existsSync("." + target + (target.endsWith("/") ? "index.html" : ""))) throw new Error(`Broken link in ${file}: ${target}`);
  }
}
console.log(`Generated and checked ${allPages.length} pages with sitemap, feed, and llms.txt.`);
