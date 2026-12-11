(function () {
  const LANGS = {
    en: "English",
    de: "Deutsch",
    fr: "Français",
    es: "Español",
    uk: "Українська",
    pl: "Polski",
    it: "Italiano",
    tr: "Türkçe",
    pt: "Português",
    sv: "Svenska",
    ja: "日本語",
    ms: "Malay",
    ko: "한국어",
    vi: "Tiếng Việt"
  };
  const I18N = {
    en: { colors: "Colors", pranks: "Pranks", updates: "Fake updates", savers: "Screensavers", share: "Share", copied: "Copied", open: "Open on all screens", close: "Close on all screens", download: "Download", privacy: "Privacy policy", terms: "Terms & conditions", contact: "Contact us", feedback: "Feedback", rate: "Rate this tool", send: "Send", thanks: "Thanks!" },
    vi: { colors: "Màu", pranks: "Trò đùa", updates: "Cập nhật giả", savers: "Bảo vệ màn hình", share: "Chia sẻ", copied: "Đã chép", open: "Mở trên mọi màn hình", close: "Đóng các màn hình", download: "Tải xuống", privacy: "Quyền riêng tư", terms: "Điều khoản", contact: "Liên hệ", feedback: "Góp ý", rate: "Chấm điểm", send: "Gửi", thanks: "Cảm ơn!" },
    de: { colors: "Farben", pranks: "Streiche", updates: "Falsche Updates", savers: "Bildschirmschoner", share: "Teilen", copied: "Kopiert", open: "Auf allen Bildschirmen öffnen", close: "Auf allen schließen", download: "Herunterladen", privacy: "Datenschutz", terms: "Bedingungen", contact: "Kontakt", feedback: "Feedback", rate: "Bewerten", send: "Senden", thanks: "Danke!" },
    fr: { colors: "Couleurs", pranks: "Farces", updates: "Fausses mises à jour", savers: "Écrans de veille", share: "Partager", copied: "Copié", open: "Ouvrir sur tous les écrans", close: "Fermer les écrans", download: "Télécharger", privacy: "Confidentialité", terms: "Conditions", contact: "Contact", feedback: "Avis", rate: "Noter", send: "Envoyer", thanks: "Merci !" },
    es: { colors: "Colores", pranks: "Bromas", updates: "Actualizaciones falsas", savers: "Salvapantallas", share: "Compartir", copied: "Copiado", open: "Abrir en todas las pantallas", close: "Cerrar pantallas", download: "Descargar", privacy: "Privacidad", terms: "Términos", contact: "Contacto", feedback: "Opinión", rate: "Valorar", send: "Enviar", thanks: "¡Gracias!" },
    ja: { colors: "色", pranks: "いたずら", updates: "偽アップデート", savers: "スクリーンセーバー", share: "共有", copied: "コピーしました", open: "すべての画面で開く", close: "すべての画面を閉じる", download: "ダウンロード", privacy: "プライバシー", terms: "利用規約", contact: "連絡", feedback: "感想", rate: "評価", send: "送信", thanks: "ありがとう" },
    ko: { colors: "색상", pranks: "장난", updates: "가짜 업데이트", savers: "화면 보호기", share: "공유", copied: "복사됨", open: "모든 화면에서 열기", close: "모든 화면 닫기", download: "다운로드", privacy: "개인정보", terms: "약관", contact: "문의", feedback: "의견", rate: "평가", send: "보내기", thanks: "감사합니다" },
    pt: { colors: "Cores", pranks: "Pegadinhas", updates: "Atualizações falsas", savers: "Protetores de tela", share: "Compartilhar", copied: "Copiado", open: "Abrir em todas as telas", close: "Fechar telas", download: "Baixar", privacy: "Privacidade", terms: "Termos", contact: "Contato", feedback: "Feedback", rate: "Avaliar", send: "Enviar", thanks: "Obrigado!" },
    it: { colors: "Colori", pranks: "Scherzi", updates: "Aggiornamenti finti", savers: "Salvaschermo", share: "Condividi", copied: "Copiato", open: "Apri su tutti gli schermi", close: "Chiudi gli schermi", download: "Scarica", privacy: "Privacy", terms: "Termini", contact: "Contatto", feedback: "Feedback", rate: "Valuta", send: "Invia", thanks: "Grazie!" },
    pl: { colors: "Kolory", pranks: "Psikusy", updates: "Fałszywe aktualizacje", savers: "Wygaszacze", share: "Udostępnij", copied: "Skopiowano", open: "Otwórz na wszystkich ekranach", close: "Zamknij ekrany", download: "Pobierz", privacy: "Prywatność", terms: "Warunki", contact: "Kontakt", feedback: "Opinia", rate: "Oceń", send: "Wyślij", thanks: "Dzięki!" },
    tr: { colors: "Renkler", pranks: "Şakalar", updates: "Sahte güncellemeler", savers: "Ekran koruyucular", share: "Paylaş", copied: "Kopyalandı", open: "Tüm ekranlarda aç", close: "Ekranları kapat", download: "İndir", privacy: "Gizlilik", terms: "Koşullar", contact: "İletişim", feedback: "Geri bildirim", rate: "Puanla", send: "Gönder", thanks: "Teşekkürler!" },
    uk: { colors: "Кольори", pranks: "Розіграші", updates: "Фейкові оновлення", savers: "Заставки", share: "Поділитися", copied: "Скопійовано", open: "Відкрити на всіх екранах", close: "Закрити екрани", download: "Завантажити", privacy: "Конфіденційність", terms: "Умови", contact: "Контакт", feedback: "Відгук", rate: "Оцінити", send: "Надіслати", thanks: "Дякуємо!" },
    sv: { colors: "Färger", pranks: "Spratt", updates: "Fejkade uppdateringar", savers: "Skärmsläckare", share: "Dela", copied: "Kopierat", open: "Öppna på alla skärmar", close: "Stäng skärmarna", download: "Ladda ner", privacy: "Integritet", terms: "Villkor", contact: "Kontakt", feedback: "Feedback", rate: "Betygsätt", send: "Skicka", thanks: "Tack!" },
    ms: { colors: "Warna", pranks: "Usikan", updates: "Kemas kini palsu", savers: "Penyelamat skrin", share: "Kongsi", copied: "Disalin", open: "Buka pada semua skrin", close: "Tutup semua skrin", download: "Muat turun", privacy: "Privasi", terms: "Terma", contact: "Hubungi", feedback: "Maklum balas", rate: "Nilai", send: "Hantar", thanks: "Terima kasih!" }
  };

  function themeInit() {
    const pref = localStorage.getItem("theme-preference") || "system";
    const dark = pref === "dark" || (pref !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#0c1830" : "#eef4fb");
    document.querySelectorAll(".themes button").forEach((b) => {
      b.setAttribute("aria-pressed", b.dataset.theme === pref ? "true" : "false");
    });
  }
  themeInit();
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", themeInit);
  document.querySelectorAll(".themes button").forEach((b) => {
    b.addEventListener("click", () => {
      localStorage.setItem("theme-preference", b.dataset.theme);
      themeInit();
    });
  });

  function applyLang(code) {
    const pack = I18N[code] || I18N.en;
    document.documentElement.lang = code === "uk" ? "uk" : code;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (pack[key]) el.textContent = pack[key];
    });
    const btn = document.getElementById("lang-btn");
    if (btn) btn.textContent = LANGS[code] || LANGS.en;
    document.querySelectorAll(".lang-menu button").forEach((b) => {
      b.setAttribute("aria-current", b.dataset.lang === code ? "true" : "false");
    });
    localStorage.setItem("ws-lang", code);
  }
  applyLang(localStorage.getItem("ws-lang") || "en");
  const langWrap = document.querySelector(".lang");
  document.getElementById("lang-btn")?.addEventListener("click", () => langWrap.classList.toggle("open"));
  langWrap?.querySelectorAll("button[data-lang]").forEach((b) => {
    b.addEventListener("click", () => {
      applyLang(b.dataset.lang);
      langWrap.classList.remove("open");
    });
  });
  document.addEventListener("click", (e) => {
    if (langWrap && !langWrap.contains(e.target)) langWrap.classList.remove("open");
  });

  document.getElementById("share-btn")?.addEventListener("click", async () => {
    const status = document.getElementById("share-status");
    try {
      await navigator.clipboard.writeText(location.href);
    } catch (err) {
      const t = document.createElement("textarea");
      t.value = location.href;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    if (status) {
      status.hidden = false;
      setTimeout(() => { status.hidden = true; }, 1600);
    }
  });

  const live = document.getElementById("live");
  const preview = document.getElementById("preview");
  function toggleFs() {
    if (!live) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else live.requestFullscreen?.();
  }
  live?.addEventListener("click", (e) => {
    if (e.target.closest("button, a, input, textarea, select, label")) return;
    toggleFs();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "f" && e.key !== "F") return;
    if (e.target.matches("input, textarea, select")) return;
    if (!live) return;
    e.preventDefault();
    toggleFs();
  });
  document.addEventListener("fullscreenchange", async () => {
    if (document.fullscreenElement && navigator.wakeLock) {
      try { window.__wake = await navigator.wakeLock.request("screen"); } catch (err) { /* ignore */ }
    } else if (window.__wake) {
      window.__wake.release?.();
      window.__wake = null;
    }
  });

  const extras = [];
  document.getElementById("open-all")?.addEventListener("click", async () => {
    let targets = [];
    try {
      if (window.getScreenDetails) {
        const details = await window.getScreenDetails();
        targets = [...details.screens].filter((s) => s !== details.currentScreen);
      }
    } catch (err) { /* permission denied */ }
    if (!targets.length) {
      targets = [{ left: window.screenX + 40, top: window.screenY + 40, width: 960, height: 600 }];
    }
    for (const s of targets) {
      const w = window.open(location.href, "_blank", `left=${s.left},top=${s.top},width=${s.width},height=${s.height}`);
      if (!w) {
        extras.forEach((x) => x.close());
        extras.length = 0;
        document.getElementById("popup-warning")?.showModal();
        return;
      }
      extras.push(w);
    }
    document.getElementById("open-all").hidden = true;
    document.getElementById("close-all").hidden = false;
  });
  document.getElementById("close-all")?.addEventListener("click", () => {
    while (extras.length) extras.pop().close();
    document.getElementById("open-all").hidden = false;
    document.getElementById("close-all").hidden = true;
  });
  document.querySelector("#popup-warning button")?.addEventListener("click", () => {
    document.getElementById("popup-warning").close();
  });

  const rate = document.getElementById("rate");
  if (rate) {
    const key = "ws-rate:" + location.pathname;
    const stars = rate.querySelectorAll(".stars button");
    let value = Number(localStorage.getItem(key) || 0);
    const paint = () => stars.forEach((s) => s.classList.toggle("on", Number(s.dataset.star) <= value));
    paint();
    stars.forEach((s) => s.addEventListener("click", () => { value = Number(s.dataset.star); paint(); }));
    rate.addEventListener("submit", (e) => {
      e.preventDefault();
      if (value) localStorage.setItem(key, String(value));
      rate.querySelector(".rate-thanks").hidden = false;
    });
  }

  document.getElementById("yt-play")?.addEventListener("click", (e) => {
    const face = e.currentTarget;
    const frame = document.createElement("iframe");
    frame.src = "https://www.youtube.com/embed/" + face.dataset.video + "?autoplay=1&loop=1&playlist=" + face.dataset.video;
    frame.allow = "autoplay; fullscreen";
    frame.title = "White screen video";
    face.replaceWith(frame);
  });

  window.WS = {
    downloadCanvas(canvas, filename) {
      const a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = filename;
      a.click();
    },
    solidCanvas(color, w, h) {
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.min(7680, w || 1));
      canvas.height = Math.max(1, Math.min(7680, h || 1));
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      return canvas;
    },
    setGlow(color) {
      if (preview) preview.style.setProperty("--glow", color);
    },
    fsIcon() {
      return '<svg class="fs-icon" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M22 4h8v8h-3V7h-5V4zM2 4h8v3H5v5H2V4zm20 21h5v-5h3v8h-8v-3zM2 20h3v5h5v3H2v-8z"/></svg>';
    }
  };
})();
