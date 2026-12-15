(function () {
  const { categories, series, guides } = window.SITE;
  const catBy = Object.fromEntries(categories.map((c) => [c.slug, c]));
  const seriesBy = Object.fromEntries(series.map((s) => [s.slug, s]));
  const guideBy = Object.fromEntries(guides.map((g) => [g.slug, g]));

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

  const catName = (slug) => catBy[slug]?.name || "";
  const haystack = (g) => (g.title + " " + g.dek + " " + seriesName(g.series)).toLowerCase();
  const seriesName = (slug) => (slug && seriesBy[slug]?.name) || "";
  const inSeries = (slug) => guides.filter((g) => g.series === slug);
  const inCat = (slug) => guides.filter((g) => g.category === slug);
  const fmtDate = (iso) => new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric"
  });

  function pills(g, onImage) {
    const a = onImage ? "solid" : "solid";
    const b = onImage ? "ghost" : "ghost";
    const time = `${g.minutes} min${g.stepsCount ? ` · ${g.stepsCount} steps` : ""}`;
    return `<div class="pills"><span class="pill ${a}">${esc(catName(g.category))}</span><span class="pill ${b}">${esc(g.level)} · ${esc(time)}</span></div>`;
  }

  function cover(g, inner, priority = false) {
    return `<div class="cover tone-${g.tone}"><img src="/assets/img/${g.image || g.slug}.jpg" alt="" ${priority ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>${inner || ""}</div>`;
  }

  function guideHref(slug) { return `/guide/${slug}/`; }
  function catHref(slug) { return `/category/${slug}/`; }
  function seriesHref(slug) { return `/series/${slug}/`; }

  function featuredCard(g) {
    return `<a class="card-link featured" href="${guideHref(g.slug)}">
      ${cover(g)}<div class="shade"></div>
      <div class="overlay-copy">
        ${pills(g, true)}
        <h2 class="overlay-title">${esc(g.title)}</h2>
        <p class="overlay-desc">${esc(g.dek)}</p>
        <div class="meta"><time datetime="${g.date}">${fmtDate(g.date)}</time>${g.series ? ` · Part of <span>${esc(seriesName(g.series))}</span>` : ""}</div>
      </div>
    </a>`;
  }

  function sideCard(g) {
    return `<a class="card-link side-card" href="${guideHref(g.slug)}">
      ${cover(g)}<div class="shade"></div>
      <div class="overlay-copy">
        ${pills(g, true)}
        <h3 class="overlay-title">${esc(g.title)}</h3>
        ${g.series ? `<div class="meta">Part of <span>${esc(seriesName(g.series))}</span></div>` : ""}
      </div>
    </a>`;
  }

  function guideCard(g) {
    return `<a class="card-link guide-card" href="${guideHref(g.slug)}">
      ${cover(g, pills(g, true))}
      <div class="card-body"><h3 class="card-title">${esc(g.title)}</h3></div>
    </a>`;
  }

  function exploreCard(g) {
    return `<a class="card-link explore-card" href="${guideHref(g.slug)}">
      ${cover(g, pills(g, true))}
      <div class="card-body">
        <h3 class="card-title">${esc(g.title)}</h3>
        <div class="card-kicker">${esc(catName(g.category))}</div>
      </div>
    </a>`;
  }

  function topicCard(c) {
    const n = inCat(c.slug).length;
    const sample = inCat(c.slug)[0];
    return `<a class="card-link topic-card" href="${catHref(c.slug)}">
      <div class="cover"><img src="/assets/img/${sample.image || sample.slug}.jpg" alt="" loading="lazy" decoding="async"></div>
      <div class="shade"></div>
      <div class="overlay-copy">
        <div class="topic-name">${esc(c.name)}</div>
        <div class="topic-count">${n} guide${n === 1 ? "" : "s"}</div>
      </div>
    </a>`;
  }

  function seriesCard(s) {
    const items = inSeries(s.slug);
    const head = items[0];
    return `<a class="card-link series-card" href="${seriesHref(s.slug)}">
      ${head ? cover(head, `<div class="pills"><span class="pill solid">${esc(catName(s.category))}</span><span class="pill ghost">${items.length} guides</span></div>`) : ""}
      <div class="card-body">
        <h3 class="card-title">${esc(s.name)}</h3>
        <p class="series-desc">${esc(s.blurb)}</p>
        ${items.slice(0, 3).map((g, i) => `<span class="series-item">${i + 1}. ${esc(g.title)}</span>`).join("")}
      </div>
    </a>`;
  }

  function rail(html, extra) {
    return `<div class="rail-wrap">
      <button class="rail-btn prev" type="button" aria-label="Previous">‹</button>
      <div class="rail ${extra || ""}">${html}</div>
      <button class="rail-btn next" type="button" aria-label="Next">›</button>
    </div>`;
  }

  function section(label, sub, inner) {
    return `<section class="block">
      <div class="section-header"><div class="section-label">${esc(label)}</div><p class="section-sub">${esc(sub)}</p></div>
      ${inner}
    </section>`;
  }

  const CAT_COLOR = {
    "iphone-ipad": "#7A3FF2",
    "windows-pc": "#0078D7",
    "mac-chromebook": "#5B5FC7",
    "apps-accounts": "#E23B6A",
    "internet-files": "#0F9F8A",
    "airpods-watch": "#E2B340"
  };

  function tileCard(g) {
    return `<div class="tile"><a href="${guideHref(g.slug)}">
      <div class="tile-shot"><img src="/assets/img/${g.image || g.slug}.jpg" alt="" loading="lazy" decoding="async"></div>
      <div>${esc(g.title)}</div>
    </a></div>`;
  }

  function newsletter() {
    return `<section class="newsletter" aria-label="Newsletter">
      <div class="newsletter-card">
        <div class="newsletter-inner">
          <div>
            <p class="newsletter-pre">Get the next one</p>
            <h2>New guides, straight to your inbox.</h2>
            <p class="newsletter-desc">Subscribe and get new tech guides by email. Read the ones you need and skip the rest.</p>
          </div>
          <form class="newsletter-form" data-newsletter>
            <input type="email" name="email" placeholder="your@email.com" required autocomplete="email" aria-label="Email address">
            <button type="submit">Subscribe for free</button>
            <span class="fine">Free to join. This demo stays on your device.</span>
          </form>
        </div>
      </div>
    </section>`;
  }

  function home() {
    const feature = guides[0];
    const sides = guides.slice(1, 6);
    const recent = guides.slice(0, 12);
    return `
      <h1>How to do</h1>
      <p class="lede center">${guides.length} plain guides for your phone, computer, and apps. One step at a time.</p>
      <div class="stage-row">
        <aside class="topic-rail">
          ${categories.map((c) => `<a href="${catHref(c.slug)}"><span class="chip-color" style="background:${CAT_COLOR[c.slug] || "#1558b0"}"></span>${esc(c.name)}</a>`).join("")}
        </aside>
        <a class="preview-card" href="${guideHref(feature.slug)}">
          ${cover(feature, "", true)}
          <div class="shade"></div>
          <div class="overlay-copy">
            ${pills(feature, true)}
            <h2 class="overlay-title">${esc(feature.title)}</h2>
            <p class="overlay-desc">${esc(feature.dek)}</p>
          </div>
        </a>
        <aside class="side-list">
          <h2>Just published</h2>
          ${sides.map((g) => `<a href="${guideHref(g.slug)}"><span>${esc(g.title)}</span><small>${g.minutes} min</small></a>`).join("")}
        </aside>
      </div>
      <p class="section-label">Recent guides</p>
      <div class="tiles">${recent.map(tileCard).join("")}</div>
      <p class="section-label">Popular series</p>
      <div class="series-grid">${series.map(seriesCard).join("")}</div>
      <p class="section-label">Browse by topic</p>
      <div class="swatches">${categories.map((c) => {
        const n = inCat(c.slug).length;
        return `<div class="swatch"><a href="${catHref(c.slug)}"><div class="swatch-color" style="background:${CAT_COLOR[c.slug] || "#1558b0"}"></div><div>${esc(c.name)}</div><small>${n} guides</small></a></div>`;
      }).join("")}</div>
      ${newsletter()}`;
  }

  function guidesPage(query, cat) {
    const q = (query || "").trim().toLowerCase();
    let list = guides.slice();
    if (cat) list = list.filter((g) => g.category === cat);
    if (q) list = list.filter((g) => haystack(g).includes(q));
    const chips = [`<button class="chip ${cat ? "" : "on"}" type="button" data-chip="">All</button>`]
      .concat(categories.map((c) => `<button class="chip ${c.slug === cat ? "on" : ""}" type="button" data-chip="${c.slug}">${esc(c.name)}</button>`))
      .join("");
    const rows = list.map((g) => `<a class="list-row" href="${guideHref(g.slug)}">
      ${cover(g)}
      <div>
        ${pills(g)}
        <h2>${esc(g.title)}</h2>
        <p>${esc(g.dek)}</p>
      </div>
    </a>`).join("");
    return `
      <p class="kicker">The library</p>
      <h1 class="page-title">${q ? `Results for “${esc(query)}”` : "All guides"}</h1>
      <p class="lede">${list.length} guide${list.length === 1 ? "" : "s"}${q ? " matched that search." : ". Filter by topic or search from the bar."}</p>
      <div class="filters">${chips}</div>
      <div class="guide-list">${rows || `<p class="empty">No guides matched. Try “screenshot”, “AirPods”, or “Windows”.</p>`}</div>`;
  }

  function topicsPage() {
    return `
      <p class="kicker">Browse</p>
      <h1 class="page-title">Pick a topic, start reading.</h1>
      <p class="lede">Six desks. Each one collects the guides that belong together.</p>
      <div class="topic-grid" style="margin-top:22px">
        ${categories.map((c) => `<a class="plain-card" href="${catHref(c.slug)}"><h3>${esc(c.name)}</h3><p>${esc(c.blurb)}</p><p class="card-kicker">${inCat(c.slug).length} guides</p></a>`).join("")}
      </div>
      ${section("Series", "Guides that go together", `<div class="page-grid">${series.map(seriesCard).join("")}</div>`)}`;
  }

  function categoryPage(slug) {
    const c = catBy[slug];
    if (!c) return missing();
    const list = inCat(slug);
    return `
      <nav class="crumbs"><a href="/">Home</a><span>/</span><a href="/topics/">Topics</a><span>/</span><span>${esc(c.name)}</span></nav>
      <p class="kicker">Topic</p>
      <h1 class="page-title">${esc(c.name)}</h1>
      <p class="lede">${esc(c.blurb)}</p>
      <div class="page-grid" style="margin-top:22px">${list.map(guideCard).join("")}</div>`;
  }

  function seriesPage(slug) {
    const s = seriesBy[slug];
    if (!s) return missing();
    const list = inSeries(slug);
    return `
      <nav class="crumbs"><a href="/">Home</a><span>/</span><a href="/topics/">Topics</a><span>/</span><span>${esc(s.name)}</span></nav>
      <p class="kicker">${esc(catName(s.category))}</p>
      <h1 class="page-title">${esc(s.name)}</h1>
      <p class="lede">${esc(s.blurb)}</p>
      <div class="guide-list" style="margin-top:22px">${list.map((g, i) => `<a class="list-row" href="${guideHref(g.slug)}">${cover(g)}<div><div class="pills"><span class="pill solid">${i + 1}</span><span class="pill ghost">${g.minutes} min</span></div><h2>${esc(g.title)}</h2><p>${esc(g.dek)}</p></div></a>`).join("")}</div>`;
  }

  function guidePage(slug) {
    const g = guideBy[slug];
    if (!g) return missing();
    const siblings = g.series ? inSeries(g.series) : inCat(g.category).filter((x) => x.slug !== g.slug).slice(0, 4);
    const related = guides.filter((x) => x.slug !== g.slug && (x.category === g.category || x.series === g.series)).slice(0, 3);
    return `
      <article class="article">
        <div>
          <nav class="crumbs" aria-label="Breadcrumb">
            <a href="/">Home</a><span>/</span>
            <a href="${catHref(g.category)}">${esc(catName(g.category))}</a>
            ${g.series ? `<span>/</span><a href="${seriesHref(g.series)}">${esc(seriesName(g.series))}</a>` : ""}
          </nav>
          <div class="pills"><span class="pill solid">${esc(catName(g.category))}</span><span class="pill ghost">${esc(g.level)} · ${g.minutes} min</span></div>
          <h1>${esc(g.title)}</h1>
          <p class="lede">${esc(g.dek)}</p>
          <p class="meta">${fmtDate(g.date)} · ${g.stepsCount} steps</p>
          <figure class="guide-hero"><img src="/assets/img/${g.image || g.slug}.jpg" alt="" fetchpriority="high"></figure>
          <p class="outcome">${esc(g.outcome)}</p>
          <div class="prose"><p>${esc(g.intro)}</p></div>
          ${g.steps.map((step, i) => `<section class="step"><h2><span class="step-no">${i + 1}</span>${esc(step.h)}</h2><div class="prose"><p>${esc(step.p)}</p></div></section>`).join("")}
          <div class="callout"><strong>Good to know. </strong>${esc(g.tip)}</div>
          <section class="faq">
            <p class="section-sub">Questions we get asked</p>
            <h2>From the desk, not a textbook.</h2>
            ${g.faqs.map((f) => `<div class="faq-item"><button type="button">${esc(f.q)} <span>+</span></button><p>${esc(f.a)}</p></div>`).join("")}
          </section>
          ${g.sources?.length ? `<section class="block prose"><h2>Sources</h2><ul>${g.sources.map(({ label, url }) => `<li><a href="${esc(url)}">${esc(label)}</a></li>`).join("")}</ul></section>` : ""}
          ${related.length ? `<section class="block"><div class="section-label">Keep going</div><div class="page-grid" style="margin-top:12px">${related.map(guideCard).join("")}</div></section>` : ""}
          ${newsletter()}
        </div>
        <aside class="side-box">
          <p class="section-label">In this series</p>
          <h3>${esc(g.series ? seriesName(g.series) : catName(g.category))}</h3>
          <p class="series-desc">${esc(g.series ? seriesBy[g.series].blurb : catBy[g.category].blurb)}</p>
          <ol>${siblings.map((item) => `<li><a href="${guideHref(item.slug)}">${esc(item.title)}</a></li>`).join("")}</ol>
        </aside>
      </article>`;
  }

  function staticPage(title, kicker, html) {
    return `<div class="static"><p class="kicker">${esc(kicker)}</p><h1 class="page-title">${esc(title)}</h1>${html}</div>`;
  }

  function aboutPage() {
    return staticPage("About this desk", "Who writes these", `
      <p class="lede">how-to-do is a small guide desk. One task, a few steps, and the place the result actually shows up.</p>
      <h2>What we cover</h2>
      <p>Phones, computers, headphones, browsers, and accounts. If a fix needs a shop or a special tool, the guide says so instead of pretending a setting will do it.</p>
      <h2>How a guide is written</h2>
      <ul>
        <li>The outcome is in the first screen, so you know if you are in the right article.</li>
        <li>Steps are things you can tap or click, not a history of the feature.</li>
        <li>The last note says what the shortcut does not do.</li>
      </ul>`);
  }

  function contactPage() {
    return staticPage("Contact", "Write to the desk", `
      <p class="lede">Corrections and missing steps are welcome. This form stays in the browser and shows a confirmation on this device.</p>
      <form data-contact style="margin-top:18px">
        <div class="field"><label for="name">Name</label><input id="name" name="name" required></div>
        <div class="field"><label for="email">Email</label><input id="email" name="email" type="email" required></div>
        <div class="field"><label for="msg">Message</label><textarea id="msg" name="msg" required></textarea></div>
        <button class="btn" type="submit">Send note</button>
      </form>`);
  }

  function privacyPage() {
    return staticPage("Privacy", "What this demo stores", `
      <p class="lede">This copy of how-to-do runs in your browser. Search, newsletter, and contact notes are not sent to a server.</p>
      <h2>Newsletter and contact</h2>
      <p>Submitting either form only shows a confirmation. Nothing is stored beyond the moment you see the toast.</p>
      <h2>Search</h2>
      <p>The search box filters the guides already loaded on the page. The query stays in the address bar if you open the full results.</p>`);
  }

  function termsPage() {
    return staticPage("Terms", "Read this before you follow a step", `
      <p class="lede">Guides describe ordinary settings on devices you own or administer. They are not a promise that a menu still has the same name next year.</p>
      <h2>Your device</h2>
      <p>Back up anything you would hate to lose before a reset. Network resets forget Wi-Fi passwords. Account deletion has a grace period, and logging back in can cancel it.</p>
      <h2>Recording and accounts</h2>
      <p>Call-recording rules depend on where you are. A password change should happen on the real site, not from a link you did not ask for.</p>`);
  }

  function rssPage() {
    const items = guides.slice(0, 6);
    const xml = items.map((g) => `  <item>\n    <title>${g.title}</title>\n    <link>https://how-to-do.one/guide/${g.slug}/</link>\n    <category>${catName(g.category)}</category>\n  </item>`).join("\n");
    return staticPage("RSS widget", "Drop the latest guides on another page", `
      <p class="lede">A small list of the newest guides. Copy the markup into a sidebar, or use the preview as-is.</p>
      <div class="widget-preview">
        ${items.map((g) => `<a href="${guideHref(g.slug)}"><span>${esc(g.title)}</span><span class="card-kicker">${g.minutes} min</span></a>`).join("")}
      </div>
      <pre class="rss-box">&lt;div class="how-to-do-feed"&gt;\n${esc(xml)}\n&lt;/div&gt;</pre>`);
  }

  function missing() {
    return staticPage("That page is not on the desk", "404", `<p class="lede">The guide or topic in the address bar is not in this copy. Head back to the library.</p><p style="margin-top:16px"><a class="btn" href="/guides/" style="display:inline-grid;place-items:center;padding:0 16px">Browse guides</a></p>`);
  }

  const routes = {
    "/": home,
    "/topics": topicsPage,
    "/about": aboutPage,
    "/contact": contactPage,
    "/privacy": privacyPage,
    "/terms": termsPage,
    "/rss": rssPage
  };

  const titles = {
    "/": "how-to-do · The Guide",
    "/guides": "Guides · how-to-do",
    "/topics": "Topics · how-to-do",
    "/about": "About · how-to-do",
    "/contact": "Contact · how-to-do",
    "/privacy": "Privacy · how-to-do",
    "/terms": "Terms · how-to-do",
    "/rss": "RSS Widget · how-to-do"
  };

  function page(path, params = new URLSearchParams()) {
    const bits = path.split("/").filter(Boolean);
    const key = bits[0] || "";
    let html = "";
    let title = "how-to-do · The Guide";

    if (!key) {
      html = home();
      title = titles["/"];
    } else if (key === "guides") {
      html = guidesPage(params.get("q") || "", params.get("cat") || "");
      title = titles["/guides"];
    } else if (key === "topics") {
      html = topicsPage();
      title = titles["/topics"];
    } else if (key === "category" && bits[1]) {
      html = categoryPage(bits[1]);
      title = `${catName(bits[1]) || "Topic"} · how-to-do`;
    } else if (key === "series" && bits[1]) {
      html = seriesPage(bits[1]);
      title = `${seriesName(bits[1]) || "Series"} · how-to-do`;
    } else if (key === "guide" && bits[1]) {
      html = guidePage(bits[1]);
      title = `${guideBy[bits[1]]?.title || "Guide"} · how-to-do`;
    } else if (routes["/" + key]) {
      html = routes["/" + key]();
      title = titles["/" + key] || title;
    } else {
      html = missing();
      title = "Not found · how-to-do";
    }

    const descriptions = {
      guides: "Browse practical step-by-step guides for your phone, computer, and apps.",
      topics: "Find how-to guides by topic, from iPhone and Windows to apps and accounts."
    };
    const description = (key === "guide" && guideBy[bits[1]]?.dek)
      || (key === "category" && catBy[bits[1]]?.blurb)
      || (key === "series" && `Browse ${seriesName(bits[1])} guides on how-to-do.`)
      || descriptions[key] || "Plain how-tos for your phone, computer, and apps. One step at a time.";
    return { html, title, description };
  }

  if (typeof document === "undefined") {
    window.renderPage = page;
    return;
  }

  const analyticsId = "G-47CEJ9LCSD";
  const analyticsTag = document.createElement("script");
  analyticsTag.async = true;
  analyticsTag.src = "https://www.googletagmanager.com/gtag/js?id=" + analyticsId;
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  const pageUrl = new URL(window.location.href);
  pageUrl.search = "";
  pageUrl.hash = "";
  gtag("js", new Date());
  gtag("config", analyticsId, { page_location: pageUrl.href });
  document.head.appendChild(analyticsTag);

  const app = document.getElementById("app");
  const searchInput = document.querySelector(".nav-search input");
  const searchDrop = document.getElementById("search-drop");
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");

  function init() {
    if (location.hash.startsWith("#/")) {
      const legacy = new URL(location.hash.slice(1), location.origin);
      if (legacy.origin === location.origin) {
        legacy.pathname = legacy.pathname.replace(/\/?$/, "/");
        location.replace(legacy.href);
        return;
      }
    }

    const key = location.pathname.split("/")[1];
    if (key === "guides" && location.search) {
      const params = new URLSearchParams(location.search);
      app.innerHTML = page(location.pathname, params).html;
      searchInput.value = params.get("q") || "";
    }
    document.querySelectorAll(".site-nav a").forEach((a) => {
      const nav = a.getAttribute("data-nav");
      const active = nav === "/" ? !key
        : nav === "/guides" ? key === "guides" || key === "guide"
        : nav === "/topics" ? key === "topics" || key === "category" || key === "series"
        : nav === `/${key}`;
      a.classList.toggle("active", active);
    });
    document.querySelectorAll(".rail-wrap").forEach(bindRail);
  }

  function bindRail(wrap) {
    const railEl = wrap.querySelector(".rail");
    const prev = wrap.querySelector(".prev");
    const next = wrap.querySelector(".next");
    const update = () => {
      prev.disabled = railEl.scrollLeft < 8;
      next.disabled = railEl.scrollLeft + railEl.clientWidth > railEl.scrollWidth - 8;
    };
    prev.onclick = () => railEl.scrollBy({ left: -railEl.clientWidth * 0.8, behavior: "smooth" });
    next.onclick = () => railEl.scrollBy({ left: railEl.clientWidth * 0.8, behavior: "smooth" });
    railEl.addEventListener("scroll", update, { passive: true });
    update();
  }

  function toast(text) {
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = text;
    document.getElementById("toasts").appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  function searchMatches(q) {
    const query = q.trim().toLowerCase();
    if (!query) return [];
    return guides.filter((g) => haystack(g).includes(query)).slice(0, 6);
  }

  function showSearch(q) {
    const hits = searchMatches(q);
    if (!q.trim()) {
      searchDrop.hidden = true;
      searchDrop.innerHTML = "";
      return;
    }
    searchDrop.hidden = false;
    searchDrop.innerHTML = hits.length
      ? hits.map((g) => `<a href="${guideHref(g.slug)}"><small>${esc(catName(g.category))}</small>${esc(g.title)}</a>`).join("") + `<a href="/guides/?q=${encodeURIComponent(q.trim())}">See all results</a>`
      : `<p>No guides for “${esc(q.trim())}”.</p>`;
  }

  navToggle.addEventListener("click", () => {
    const open = header.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  searchInput.addEventListener("input", () => showSearch(searchInput.value));
  searchInput.addEventListener("focus", () => showSearch(searchInput.value));
  document.querySelector(".nav-search").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = searchInput.value.trim();
    searchDrop.hidden = true;
    if (q) location.assign(`/guides/?q=${encodeURIComponent(q)}`);
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-search")) searchDrop.hidden = true;
    const faqBtn = e.target.closest(".faq-item button");
    if (faqBtn) faqBtn.parentElement.classList.toggle("open");
    const chip = e.target.closest("[data-chip]");
    if (chip) {
      const slug = chip.getAttribute("data-chip");
      const params = new URLSearchParams(location.search);
      const next = new URLSearchParams();
      if (params.get("q")) next.set("q", params.get("q"));
      if (slug) next.set("cat", slug);
      const qs = next.toString();
      location.assign(qs ? `/guides/?${qs}` : "/guides/");
    }
  });
  app.addEventListener("submit", (e) => {
    const form = e.target;
    if (form.hasAttribute("data-newsletter")) {
      e.preventDefault();
      form.reset();
      toast("You are on the list for this demo. No email was sent.");
    }
    if (form.hasAttribute("data-contact")) {
      e.preventDefault();
      form.reset();
      toast("Note kept on this page only. Nothing was sent.");
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") searchDrop.hidden = true;
  });

  window.addEventListener("hashchange", init);
  init();
})();
