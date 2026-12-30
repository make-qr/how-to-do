// YouTube videos on tool pages. Fill in "id" and "date" (YYYY-MM-DD) in tool-videos.json; a page without an id shows nothing.
import { readFileSync } from "node:fs";
const videos = JSON.parse(process.env.TOOL_VIDEOS || readFileSync(new URL("./tool-videos.json", import.meta.url), "utf8"));
const attr = (s) => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
for (const [route, v] of Object.entries(videos)) if (v.id && !(/^[\w-]{11}$/.test(v.id) && /^\d{4}-\d\d-\d\d$/.test(v.date))) throw new Error(`tool-videos.json: ${route} needs an 11-character id and a date like 2026-12-30`);
const at = (route) => videos[route]?.id ? videos[route] : null;

// The videos are vertical, so the player stays narrow.
export const toolVideo = (route, heading = "Watch how it works") => {
  const v = at(route);
  return v ? `<h2 id="video">${attr(heading)}</h2><iframe src="https://www.youtube-nocookie.com/embed/${v.id}" title="${attr(v.title)}" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen style="display:block;width:100%;max-width:320px;aspect-ratio:9/16;border:0;border-radius:14px;margin:16px 0 28px"></iframe>` : "";
};
export const toolVideoSchema = (route, url) => {
  const v = at(route);
  return v ? [{ "@type": "VideoObject", "@id": `${url}#video`, name: v.title, description: v.about, uploadDate: v.date, duration: v.duration, inLanguage: "en", thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`, embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}` }] : [];
};
// white-screen.py reads this as JSON.
if (process.argv[1]?.endsWith("tool-videos.mjs")) console.log(JSON.stringify(Object.fromEntries(Object.keys(videos).map((r) => [r, { html: toolVideo(r), schema: toolVideoSchema(r, "https://how-to-do.one" + r) }]))));
