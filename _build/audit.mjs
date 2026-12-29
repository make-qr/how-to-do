// Prints one JSON row per guide with the counts the content tracker uses. Usage: node _build/audit.mjs
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import { fileURLToPath } from "node:url";
import { official } from "./extras.mjs";

process.chdir(fileURLToPath(new URL("..", import.meta.url)));
const context = createContext({ window: {} });
for (const file of ["js/data.js", "js/more.js", "js/long.js"]) runInContext(readFileSync(file, "utf8"), context);

const words = (text) => text.replace(/\]\([^)]*\)/g, "").split(/\s+/).filter(Boolean).length;
console.log(JSON.stringify(context.window.SITE.guides.map((g) => {
  const body = [g.dek, g.answer || "", g.intro, ...(g.takeaways || []), ...g.steps.flatMap((s) => [s.h, s.p, ...(s.more || [])]),
    ...(g.sections || []).flatMap((s) => [s.h, ...(s.p || []), ...(s.list || []), ...(s.table ? [s.table.head, ...s.table.rows].flat() : [])]),
    g.outcome, g.tip, ...g.faqs.flatMap((f) => [f.q, f.a])].join(" ");
  return {
    slug: g.slug, title: g.title, keyword: g.keyword || g.title.toLowerCase(), date: g.date,
    words: words(body),
    images: 1 + g.steps.filter((s) => s.fig).length,
    links: new Set([...body.matchAll(/\]\(\/guide\/([^/]+)\//g)].map((m) => m[1])).size,
    videos: [g.video, ...(g.sections || []).map((s) => s.video)].filter(Boolean).length,
    answer: words(g.answer || ""),
    faqs: g.faqs.length,
    sources: (g.sources?.length ? g.sources : official[g.slug] || []).length,
    titleLength: g.title.length,
    description: (g.metaDescription || `${g.dek} ${g.stepsCount} steps, about ${g.minutes} minutes.`).length
  };
})));
