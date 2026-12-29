// Prints the hreflang tags and language links the white screen generator needs. Used by white-screen.py.
import { alternateTags, languageNav, topics } from "./i18n.mjs";
console.log(JSON.stringify(Object.fromEntries([topics.white.en, topics.pixel.en].map((r) => [r, { tags: alternateTags(r).join(""), nav: languageNav(r) }]))));
