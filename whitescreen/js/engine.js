(function () {
  if (typeof document === "undefined") return;
  const kind = document.body.dataset.kind;
  if (!kind || kind === "legal") return;
  const live = document.getElementById("live");
  const side = document.getElementById("side");
  const extra = document.getElementById("extra");

  function setHTML(node, markup) { if (node) node.innerHTML = markup; }
  function icon() { return window.WS.fsIcon(); }
  function field(label, inner) {
    return `<label class="field"><span>${label}</span>${inner}</label>`;
  }

  const runners = { color, zoom, ring, scene, broken, radar, hacksim, typer, call, update, bsod, xpboot, dvd, flip, quotes, bars, matrix, noise, countdown, stopwatch, qr, fly, combo, money };
  window.__wsBoot = () => runners[kind]?.();

  function color() {
    const label = document.body.dataset.label || "Screen";
    let hex = (document.body.dataset.color || "#FFFFFF").toUpperCase();
    setHTML(side, `
      <h2>${label} background</h2>
      <label class="field"><span class="small">Size</span>
        <select id="size-preset" class="wide">
          <option value="640,480">480p</option>
          <option value="1280,720">720p</option>
          <option value="1920,1080" selected>1080p</option>
          <option value="2560,1440">1440p 2K</option>
          <option value="3840,2160">2160p 4K</option>
          <option value="4096,2160">DCI 4K</option>
          <option value="7680,4320">8K</option>
          <option value="1080,1920">Phone 1080×1920</option>
        </select>
      </label>
      <div class="sizes"><input id="size-w" type="number" min="1" max="7680" value="1920" aria-label="Width in pixels"> × <input id="size-h" type="number" min="1" max="7680" value="1080" aria-label="Height in pixels"> px</div>
      <div class="actions" style="justify-content:flex-end"><button class="solid" id="btn-dl" type="button">Download</button></div>
      <div class="sizes"><span aria-hidden="true">🎨</span><input id="color-picker" type="color" value="${hex}" aria-label="Color"><input id="color-hex" class="wide" value="${hex}" aria-label="Custom color hex value" style="width:90px"></div>
    `);
    const paint = (value) => {
      hex = normalizeHex(value) || hex;
      live.style.background = hex;
      live.style.color = luminance(hex) > 160 ? "#111" : "#fff";
      live.innerHTML = icon();
      window.WS.setGlow(hex);
      const picker = document.getElementById("color-picker");
      const box = document.getElementById("color-hex");
      if (picker) picker.value = hex;
      if (box && document.activeElement !== box) box.value = hex;
    };
    paint(hex);
    document.getElementById("color-picker").addEventListener("input", (e) => paint(e.target.value));
    document.getElementById("color-hex").addEventListener("change", (e) => paint(e.target.value));
    const preset = document.getElementById("size-preset");
    const sw = document.getElementById("size-w");
    const sh = document.getElementById("size-h");
    preset.addEventListener("change", () => {
      const [w, h] = preset.value.split(",").map(Number);
      sw.value = w; sh.value = h;
    });
    document.getElementById("btn-dl").addEventListener("click", () => saveSolid(hex, +sw.value, +sh.value, label));
    if (extra) {
      const presets = [["1280x720", "720p HD 1280×720"], ["1920x1080", "1080p Full HD 1920×1080"], ["2560x1440", "1440p 2K 2560×1440"], ["3840x2160", "4K UHD 3840×2160"], ["7680x4320", "8K 7680×4320"], ["1080x1920", "Phone 1080×1920"]];
      extra.innerHTML = `<div class="card"><h2>Plain ${label.toLowerCase()} background image</h2><p class="small">Download a solid PNG in the color on screen. Nothing is uploaded.</p><div class="preset-list">${presets.map((p, i) => `<label><input type="radio" name="bgsize" value="${p[0]}" ${i === 1 ? "checked" : ""}> ${p[1]}</label>`).join("")}</div><div class="sizes">or custom <input id="bg-w" type="number" min="1" max="7680" value="1920"> × <input id="bg-h" type="number" min="1" max="7680" value="1080"> px</div><div class="actions" style="justify-content:flex-start"><button class="solid" id="btn-dl2" type="button">Download PNG</button></div></div>`;
      extra.querySelectorAll('input[name="bgsize"]').forEach((r) => r.addEventListener("change", () => {
        const [w, h] = r.value.split("x").map(Number);
        document.getElementById("bg-w").value = w;
        document.getElementById("bg-h").value = h;
      }));
      document.getElementById("btn-dl2").addEventListener("click", () => {
        saveSolid(hex, +document.getElementById("bg-w").value, +document.getElementById("bg-h").value, label);
      });
    }
  }

  function zoom() {
    let k = 4500;
    setHTML(side, `
      <h2>Color temperature</h2>
      ${field("Kelvin", `<input id="kelvin" type="range" min="1500" max="8500" value="4500"><output id="kelvin-out">4500 K</output>`)}
      <p class="small" id="rgb-out"></p>
      <p class="small">Warm · office · daylight. Drag, then press F or click the preview for fullscreen.</p>
    `);
    const slider = document.getElementById("kelvin");
    const paint = () => {
      k = Number(slider.value);
      const rgb = kelvinToRgb(k);
      const hex = rgbToHex(rgb);
      live.style.background = hex;
      live.style.color = luminance(hex) > 160 ? "#111" : "#fff";
      live.innerHTML = icon();
      window.WS.setGlow(hex);
      document.getElementById("kelvin-out").textContent = k + " K";
      document.getElementById("rgb-out").textContent = `R ${rgb[0]}  G ${rgb[1]}  B ${rgb[2]}`;
    };
    slider.addEventListener("input", paint);
    paint();
  }

  function ring() {
    let temp = 4500;
    let hole = 42;
    setHTML(side, `
      <h2>Ring light</h2>
      ${field("Temperature", `<input id="ring-temp" type="range" min="1500" max="8500" value="4500">`)}
      ${field("Ring thickness", `<input id="ring-thick" type="range" min="28" max="70" value="42">`)}
      <p class="small">The camera preview stays in this browser. Nothing is recorded or uploaded.</p>
      <button class="solid" id="ring-retry" type="button">Start camera</button>
    `);
    live.style.background = rgbToHex(kelvinToRgb(temp));
    live.innerHTML = `<video id="ring-video" autoplay playsinline muted hidden></video><div class="center-msg" id="ring-msg">Tap start to turn this screen into a ring light.</div>${icon()}`;
    const video = document.getElementById("ring-video");
    const msg = document.getElementById("ring-msg");
    const apply = () => {
      const hex = rgbToHex(kelvinToRgb(temp));
      live.style.background = hex;
      window.WS.setGlow(hex);
      video.style.width = hole + "%";
    };
    document.getElementById("ring-temp").addEventListener("input", (e) => { temp = Number(e.target.value); apply(); });
    document.getElementById("ring-thick").addEventListener("input", (e) => { hole = 100 - Number(e.target.value); apply(); });
    async function start() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
        video.srcObject = stream;
        video.hidden = false;
        msg.hidden = true;
      } catch (err) {
        msg.hidden = false;
        msg.textContent = "Camera blocked. Allow the camera for this page — the picture never leaves the browser.";
      }
    }
    document.getElementById("ring-retry").addEventListener("click", start);
    apply();
  }

  function scene() {
    const mode = document.body.dataset.scene || "fire";
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "width:100%;height:100%;display:block";
    live.style.background = "#000";
    live.append(canvas);
    live.insertAdjacentHTML("beforeend", icon());
    const ctx = canvas.getContext("2d");
    const fit = () => {
      const r = live.getBoundingClientRect();
      canvas.width = Math.max(2, Math.floor(r.width * devicePixelRatio));
      canvas.height = Math.max(2, Math.floor(r.height * devicePixelRatio));
    };
    fit();
    addEventListener("resize", fit);
    document.addEventListener("fullscreenchange", () => setTimeout(fit, 50));
    const sparks = Array.from({ length: 80 }, () => spawnSpark(1));
    function spawnSpark(y) {
      return { x: Math.random(), y, v: 0.15 + Math.random() * 0.45, s: 2 + Math.random() * 6, life: Math.random() };
    }
    function frame(t) {
      const w = canvas.width, h = canvas.height;
      if (mode === "fire") {
        ctx.fillStyle = "#140804";
        ctx.fillRect(0, 0, w, h);
        sparks.forEach((p) => {
          p.y -= p.v * 0.008;
          p.x += Math.sin(t * 0.002 + p.s) * 0.001;
          p.life -= 0.004;
          if (p.y < 0.2 || p.life <= 0) Object.assign(p, spawnSpark(0.85 + Math.random() * 0.15));
          const g = ctx.createRadialGradient(p.x * w, p.y * h, 0, p.x * w, p.y * h, p.s * 4);
          g.addColorStop(0, "rgba(255,220,120,.95)");
          g.addColorStop(0.4, "rgba(255,90,20,.55)");
          g.addColorStop(1, "rgba(80,0,0,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x * w, p.y * h, p.s * 4, 0, Math.PI * 2);
          ctx.fill();
        });
      } else {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, "#071426");
        g.addColorStop(1, "#0b3a5a");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 5; i++) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(180,230,255,${0.25 + i * 0.1})`;
          ctx.lineWidth = 2 + i;
          for (let x = 0; x <= w; x += 8) {
            const y = h * (0.35 + i * 0.1) + Math.sin(x * 0.01 + t * 0.0015 * (i + 1)) * (18 + i * 8) + Math.sin(x * 0.02 - t * 0.001) * 8;
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    setHTML(side, `<h2>${mode === "fire" ? "Fireplace" : "Waves"} background</h2>
      <select id="size-preset" class="wide"><option value="1280,720">720p</option><option value="1920,1080" selected>1080p</option><option value="3840,2160">4K</option></select>
      <div class="sizes"><input id="size-w" type="number" value="1920" min="1" max="3840"> × <input id="size-h" type="number" value="1080" min="1" max="2160"></div>
      <button class="solid" id="btn-dl" type="button">Download</button>`);
    document.getElementById("size-preset").addEventListener("change", (e) => {
      const [w, h] = e.target.value.split(",").map(Number);
      document.getElementById("size-w").value = w;
      document.getElementById("size-h").value = h;
    });
    document.getElementById("btn-dl").addEventListener("click", () => {
      const w = +document.getElementById("size-w").value || 1920;
      const h = +document.getElementById("size-h").value || 1080;
      const out = document.createElement("canvas");
      out.width = w; out.height = h;
      out.getContext("2d").drawImage(canvas, 0, 0, w, h);
      window.WS.downloadCanvas(out, `${mode}-${w}x${h}.png`);
    });
  }

  function broken() {
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "width:100%;height:100%;display:block";
    live.append(canvas);
    live.insertAdjacentHTML("beforeend", icon());
    const ctx = canvas.getContext("2d");
    const rand = mulberry(7);
    function draw() {
      const r = live.getBoundingClientRect();
      const w = canvas.width = Math.max(2, Math.floor(r.width * devicePixelRatio));
      const h = canvas.height = Math.max(2, Math.floor(r.height * devicePixelRatio));
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#7eb6ff");
      g.addColorStop(0.45, "#f2f6fb");
      g.addColorStop(1, "#d5deea");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(30,40,60,.75)";
      ctx.fillRect(0, h * 0.78, w, h * 0.22);
      for (let i = 0; i < 3; i++) {
        const cx = w * (0.25 + rand() * 0.5);
        const cy = h * (0.3 + rand() * 0.35);
        for (let k = 0; k < 14; k++) crack(ctx, cx, cy, rand() * Math.PI * 2, 8 + rand() * 18, rand);
      }
      ctx.strokeStyle = "rgba(255,255,255,.35)";
      ctx.strokeRect(8, 8, w - 16, h - 16);
    }
    draw();
    addEventListener("resize", draw);
    document.addEventListener("fullscreenchange", () => setTimeout(draw, 60));
    setHTML(side, `<p class="small">A glass crack drawn in the browser. Click the preview or press F for a full-screen prank. Press Esc to leave.</p><button class="ghost" id="recrack" type="button">New crack</button>`);
    document.getElementById("recrack").addEventListener("click", draw);
  }

  function radar() {
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "width:100%;height:100%;display:block;background:#010804";
    live.append(canvas);
    live.insertAdjacentHTML("beforeend", icon());
    const ctx = canvas.getContext("2d");
    const blips = [];
    let angle = 0;
    function fit() {
      const r = live.getBoundingClientRect();
      canvas.width = Math.max(2, Math.floor(r.width * devicePixelRatio));
      canvas.height = Math.max(2, Math.floor(r.height * devicePixelRatio));
    }
    fit();
    addEventListener("resize", fit);
    document.addEventListener("fullscreenchange", () => setTimeout(fit, 50));
    function frame() {
      const w = canvas.width, h = canvas.height;
      const cx = w / 2, cy = h / 2, rad = Math.min(w, h) * 0.42;
      ctx.fillStyle = "rgba(1,12,6,.35)";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(40,255,120,.35)";
      ctx.lineWidth = 1;
      for (let i = 1; i <= 4; i++) {
        ctx.beginPath(); ctx.arc(cx, cy, rad * i / 4, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(cx - rad, cy); ctx.lineTo(cx + rad, cy); ctx.moveTo(cx, cy - rad); ctx.lineTo(cx, cy + rad); ctx.stroke();
      angle += 0.03;
      const sweep = ctx.createConicalGradient ? null : null;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, rad, angle - 0.6, angle);
      ctx.closePath();
      ctx.fillStyle = "rgba(80,255,140,.18)";
      ctx.fill();
      ctx.strokeStyle = "#7CFF9A";
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(angle) * rad, cy + Math.sin(angle) * rad); ctx.stroke();
      if (Math.random() < 0.03) blips.push({ a: Math.random() * Math.PI * 2, d: 0.15 + Math.random() * 0.8, life: 1 });
      blips.forEach((b) => {
        b.life -= 0.004;
        ctx.fillStyle = `rgba(180,255,190,${Math.max(0, b.life)})`;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(b.a) * rad * b.d, cy + Math.sin(b.a) * rad * b.d, 3 * devicePixelRatio, 0, Math.PI * 2);
        ctx.fill();
      });
      for (let i = blips.length - 1; i >= 0; i--) if (blips[i].life <= 0) blips.splice(i, 1);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    setHTML(side, `<p class="small">Surveillance-style sweep. It only draws shapes — no real radar and no network.</p><button class="ghost" id="radar-clear" type="button">Restart</button>`);
    document.getElementById("radar-clear").addEventListener("click", () => { blips.length = 0; });
  }

  function hacksim() {
    live.style.color = "#39ff14";
    live.innerHTML = `
      <div class="hacker">
        <header><span>CYBEROPS · SIMULATION</span><span id="hs-up">00:00:00</span></header>
        <div class="cols">
          <pre id="hs-log"></pre>
          <div><canvas id="netmap"></canvas><pre id="hs-pk"></pre></div>
        </div>
        <footer><span id="hs-stat">NODES 0 · LINKS 0</span><span id="hs-ops">SCAN IDLE</span></footer>
      </div>${icon()}`;
    const log = document.getElementById("hs-log");
    const pk = document.getElementById("hs-pk");
    const lines = ["auth probe deferred", "route cache warm", "tls handshake staged", "beacon interval 7s", "geo fence nominal", "packet mirror on", "session token rotated", "fan speed nominal"];
    const hosts = ["edge-a", "edge-b", "core-1", "lab-gw", "sensor-4"];
    let n = 0;
    const started = Date.now();
    setInterval(() => {
      const stamp = new Date().toISOString().slice(11, 19);
      log.textContent = (log.textContent + `\n${stamp}  ${lines[n % lines.length]} @ ${hosts[n % hosts.length]}`).split("\n").slice(-12).join("\n");
      pk.textContent = (pk.textContent + `\n${(Math.random() * 255 | 0)}.${(Math.random() * 255 | 0)}.*.*  ${64 + (n % 900)}B`).split("\n").slice(-6).join("\n");
      n++;
      const s = Math.floor((Date.now() - started) / 1000);
      document.getElementById("hs-up").textContent = [s / 3600 | 0, (s / 60 | 0) % 60, s % 60].map((v) => String(v).padStart(2, "0")).join(":");
      document.getElementById("hs-stat").textContent = `NODES ${8 + (n % 5)} · LINKS ${12 + (n % 7)}`;
      document.getElementById("hs-ops").textContent = n % 4 === 0 ? "SCAN SWEEP" : "LINK STABLE";
    }, 700);
    const canvas = document.getElementById("netmap");
    const ctx = canvas.getContext("2d");
    const nodes = Array.from({ length: 8 }, (_, i) => ({ a: i / 8 * Math.PI * 2, d: 0.35 + (i % 3) * 0.15 }));
    function draw(t) {
      const r = canvas.parentElement.getBoundingClientRect();
      canvas.width = Math.max(2, r.width);
      canvas.height = 90;
      const w = canvas.width, h = canvas.height, cx = w / 2, cy = h / 2;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = "#143";
      ctx.fillStyle = "#39ff14";
      nodes.forEach((node, i) => {
        const x = cx + Math.cos(node.a + t * 0.0003) * node.d * w * 0.4;
        const y = cy + Math.sin(node.a + t * 0.0003) * node.d * h * 0.45;
        node.x = x; node.y = y;
        if (i) { ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.stroke(); }
      });
      nodes.forEach((node) => { ctx.fillRect(node.x, node.y, 4, 4); });
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
    setHTML(side, `<p class="small">A self-running fake console. It does not scan a network, send packets, or touch other machines.</p>`);
  }

  function typer() {
    const source = FAKE_SOURCE;
    let pos = 0;
    let speed = Number(localStorage.getItem("ws-typer-speed") || 3);
    live.innerHTML = `<div class="typer" id="typer-out"></div>${icon()}`;
    const out = document.getElementById("typer-out");
    setHTML(side, `${field("Characters per key", `<input id="typer-speed" type="number" min="1" max="16" value="${speed}">`)}<p class="small">Focus the page and type any key. The next characters of a made-up source file appear. Nothing is executed.</p>`);
    document.getElementById("typer-speed").addEventListener("change", (e) => {
      speed = Math.max(1, Math.min(16, Number(e.target.value) || 1));
      localStorage.setItem("ws-typer-speed", String(speed));
    });
    document.addEventListener("keydown", (e) => {
      if (e.target.matches("input, textarea, select")) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault();
      const chunk = source.slice(pos, pos + speed);
      pos += speed;
      if (pos >= source.length) pos = 0;
      out.textContent += chunk;
      out.scrollTop = out.scrollHeight;
    });
  }

  function call() {
    const variant = document.body.dataset.call || "generic";
    const people = [
      ["Ava Cole", "#355070"], ["Noah Brooks", "#6d597a"], ["Mia Chen", "#b56576"], ["Leo Martins", "#355c7d"],
      ["Sofia Nguyen", "#2a9d8f"], ["Eli Ward", "#e09f3e"], ["Nora Diaz", "#9b2226"], ["Jonah Reed", "#3d405b"],
      ["Priya Shah", "#577590"], ["Owen Blake", "#43aa8b"], ["Lina Ortiz", "#f3722c"], ["Samir Haddad", "#4d908e"]
    ];
    let count = 6;
    let namesOn = true;
    let mic = true;
    let cam = true;
    let you = localStorage.getItem("ws-you") || "You";
    let speaker = 0;
    let left = false;
    const code = variant === "zoom" ? "842 019 334" : "abc-defg-hij";
    const t0 = Date.now();
    const huddleClock = () => {
      const s = Math.floor((Date.now() - t0) / 1000);
      return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    };
    function render() {
      if (left) {
        live.innerHTML = `<div class="call" style="place-items:center;display:grid"><div style="text-align:center"><p>You left the meeting</p><button class="solid" id="rejoin" type="button">Rejoin</button><p class="small">How was the audio and video?</p><div id="stars">★★★★★</div></div></div>`;
        document.getElementById("rejoin").addEventListener("click", () => { left = false; render(); });
        return;
      }
      const tiles = [];
      for (let i = 0; i < count; i++) {
        const person = people[i % people.length];
        const speaking = i === speaker % count;
        tiles.push(`<div class="tile-person ${speaking ? "speak" : ""}" style="background:${person[1]}"><div class="avatar">${initials(i === count - 1 ? you : person[0])}</div>${namesOn ? `<span class="nm">${i === count - 1 ? you : person[0]}${speaking ? " · speaking" : ""}</span>` : ""}</div>`);
      }
      const cols = count <= 1 ? 1 : count <= 4 ? 2 : count <= 9 ? 3 : 4;
      if (variant === "slack") {
        live.innerHTML = `<div class="slack"><aside><strong>Acme</strong><div class="ch"># general</div><div class="ch on"># team-huddle</div><div class="ch"># random</div><div class="ch">DMs</div></aside><div class="huddle"><div id="call-time">${huddleClock()}</div><div class="bubbles">${people.slice(0, count).map((p, i) => `<span class="${i === speaker % count ? "speak" : ""}" style="background:${p[1]}">${initials(p[0])}</span>`).join("")}</div><div><button class="tool" id="mic" type="button">${mic ? "Mute" : "Unmute"}</button> <button class="leave" id="hang" type="button">Leave</button></div></div></div>${icon()}`;
      } else {
        const klass = variant === "zoom" ? "zoom-call" : variant === "teams" ? "teams-call" : "";
        const bar = variant === "teams"
          ? `<div class="pillbar"><button class="tool" id="mic" type="button">${mic ? "Mic" : "Mic off"}</button><button class="tool" id="cam" type="button">${cam ? "Camera" : "Camera off"}</button><button class="leave" id="hang" type="button">Leave</button></div>`
          : `<button class="tool" id="mic" type="button">${mic ? "Mute" : "Unmute"}</button><button class="tool" id="cam" type="button">${cam ? "Stop video" : "Start video"}</button><button class="leave" id="hang" type="button">${variant === "zoom" ? "Leave" : "Leave call"}</button>`;
        live.innerHTML = `<div class="call ${klass}"><header><span>${variant === "zoom" ? "Weekly Team Sync" : variant === "teams" ? "Team sync" : code}</span><span id="call-time">${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span></header><div class="tiles" style="grid-template-columns:repeat(${cols},1fr)">${tiles.join("")}</div><footer>${bar}<span>${count}</span></footer></div>${icon()}`;
      }
      document.getElementById("mic")?.addEventListener("click", (e) => { e.stopPropagation(); mic = !mic; render(); });
      document.getElementById("cam")?.addEventListener("click", (e) => { e.stopPropagation(); cam = !cam; render(); });
      document.getElementById("hang")?.addEventListener("click", (e) => { e.stopPropagation(); left = true; render(); });
    }
    render();
    setInterval(() => {
      if (left) return;
      speaker++;
      render();
    }, 2500);
    if (variant === "slack") {
      setInterval(() => {
        const t = document.getElementById("call-time");
        if (!t || left) return;
        t.textContent = huddleClock();
      }, 1000);
    }
    setHTML(side, `
      ${field("Your name", `<input id="you-name" class="wide" value="${escapeAttr(you)}">`)}
      <div class="inline"><button class="ghost" id="count-down" type="button">−</button><span id="count-label">${count}</span><button class="ghost" id="count-up" type="button">+</button></div>
      <label class="field row"><span>Names</span><input id="names-on" type="checkbox" checked></label>
      <p class="small">Nothing is recorded or sent. This is a picture of a call, not a call.</p>
    `);
    const refreshSide = () => { document.getElementById("count-label").textContent = count; };
    document.getElementById("count-down").addEventListener("click", () => { count = Math.max(2, count - 1); refreshSide(); render(); });
    document.getElementById("count-up").addEventListener("click", () => { count = Math.min(12, count + 1); refreshSide(); render(); });
    document.getElementById("names-on").addEventListener("change", (e) => { namesOn = e.target.checked; render(); });
    document.getElementById("you-name").addEventListener("change", (e) => { you = e.target.value || "You"; localStorage.setItem("ws-you", you); render(); });
  }

  function update() {
    const os = document.body.dataset.os || "win10";
    const spec = {
      win10: { cls: "win10", html: (p) => `<div class="flag"><i></i><i></i><i></i><i></i></div><div class="spinner"></div><p>Working on updates ${p}% complete.</p><p>Don't turn off your PC. This will take a while.</p><p class="small">Your PC may restart several times.</p>` },
      win11: { cls: "win11", html: (p) => `<div class="flag"><i></i><i></i><i></i><i></i></div><p style="font-size:28px">${p}%</p><p>You are ${p}% there.</p><p>Please keep your computer on.</p>` },
      xp: { cls: "xp-update", html: (p) => `<p>Installing Windows Updates...</p><div class="bar"><span style="width:${p}%"></span></div><p>${p}%</p><p>Do not turn off or unplug your computer.</p>` },
      mac: { cls: "mac-update", html: (p) => `<div class="apple"><div class="leaf"></div><div class="fruit"></div><div class="bite"></div></div><div class="bar"><span style="width:${p}%"></span></div><p>${p}%</p>` },
      ubuntu: { cls: "ubuntu", html: () => `<div style="font-size:22px;margin-bottom:8px">ubuntu</div><div class="dots"><i></i><i></i><i></i><i></i><i></i></div>` },
      chrome: { cls: "chromeos", html: (p) => `<div class="spinner"></div><p><strong>chromeOS</strong></p><p>Firmware updating</p><div class="bar"><span style="width:${p}%;background:#1a73e8"></span></div><p>${p}%</p><p class="small">Do not turn off or unplug your device.</p>` },
      android: { cls: "android", html: (p) => `<p style="letter-spacing:.2em;color:#3ddc84">ANDROID</p><p>Installing system update</p><div class="bar"><span style="width:${p}%;background:#3ddc84"></span></div><p>${p}%</p>` }
    }[os];
    let pct = 0;
    let from = 0;
    let duration = 3 * 60 * 1000;
    let t0 = Date.now();
    let timer = 0;
    function draw() {
      const elapsed = Date.now() - t0;
      pct = Math.min(100, Math.floor(from + (100 - from) * (elapsed / duration)));
      live.innerHTML = `<div class="os-screen ${spec.cls}">${spec.html(pct)}</div>${icon()}`;
      live.style.color = os === "chrome" ? "#202124" : "#fff";
      if (pct >= 100) clearInterval(timer);
    }
    function begin() {
      clearInterval(timer);
      t0 = Date.now();
      draw();
      if (os !== "ubuntu") timer = setInterval(draw, 400);
      else draw();
    }
    begin();
    if (os === "ubuntu") {
      setHTML(side, `<p class="small">Looping boot dots. The page does not install anything or restart the computer.</p>`);
      return;
    }
    setHTML(side, `
      ${field("Minutes", `<input id="up-min" type="number" min="0.1" step="0.1" value="3">`)}
      ${field("Start %", `<input id="up-start" type="number" min="0" max="99" value="0">`)}
      <button class="ghost" id="up-restart" type="button">Restart</button>
      <p class="small">A picture of an update. It never changes system files.</p>
    `);
    document.getElementById("up-restart").addEventListener("click", () => {
      duration = Math.max(0.1, Number(document.getElementById("up-min").value) || 3) * 60 * 1000;
      from = Math.max(0, Math.min(99, Number(document.getElementById("up-start").value) || 0));
      begin();
    });
  }

  function bsod() {
    const modern = document.body.dataset.bsod === "win10";
    if (!modern) {
      live.innerHTML = `<div class="bsod bsod-xp">A problem has been detected and Windows has been shut down to prevent damage to your computer.<br><br>DRIVER_IRQL_NOT_LESS_OR_EQUAL<br><br>If this is the first time you've seen this stop error screen, restart your computer. If this screen appears again, follow these steps:<br><br>Check to make sure any new hardware or software is properly installed. If problems continue, disable or remove any newly installed hardware or software.<br><br>Technical information:<br><br>*** STOP: 0x000000D1 (0x00000000, 0x00000002, 0x00000000, 0xF86B5A89)<br><br>***  demo.sys - Address F86B5A89 base at F86B5000, DateStamp 3d6dd67c<br><br>This page is a picture. It did not crash the computer.</div>${icon()}`;
      live.style.color = "#fff";
      setHTML(side, `<p class="small">Classic blue screen layout for a harmless prank. Press Esc to come back.</p>`);
      return;
    }
    let from = 0;
    let duration = 2 * 60 * 1000;
    let t0 = Date.now();
    function draw() {
      const pct = Math.min(100, Math.floor(from + (100 - from) * ((Date.now() - t0) / duration)));
      live.innerHTML = `<div class="bsod bsod-10"><div><div class="sad">:(</div><p>Your PC ran into a problem and needs to restart. We're just collecting some error info, and then we'll restart for you.</p><p>${pct}% complete</p><p class="small">Stop code: CRITICAL_PROCESS_DIED</p><p class="small">Simulation only — the browser tab is fine.</p></div></div>${icon()}`;
    }
    draw();
    const timer = setInterval(draw, 500);
    setHTML(side, `${field("Minutes", `<input id="up-min" type="number" min="0.1" step="0.1" value="2">`)}<button class="ghost" id="up-restart" type="button">Restart</button>`);
    document.getElementById("up-restart").addEventListener("click", () => {
      duration = Math.max(0.1, Number(document.getElementById("up-min").value) || 2) * 60 * 1000;
      t0 = Date.now();
      from = 0;
      draw();
    });
    document.addEventListener("visibilitychange", () => { if (document.hidden) clearInterval(timer); });
  }

  function xpboot() {
    live.innerHTML = `<div class="xp-boot"><div><div class="flag"><i></i><i></i><i></i><i></i></div><div style="font-size:22px;font-weight:600">Windows</div><div class="boot-blocks" id="blocks">${"<span></span>".repeat(8)}</div><p class="small">Copyright simulation</p></div></div>${icon()}`;
    const blocks = [...document.querySelectorAll("#blocks span")];
    let i = 0;
    setInterval(() => {
      blocks.forEach((b, n) => {
        const pos = i % 8;
        b.classList.toggle("on", (n - pos + 8) % 8 < 3);
      });
      i++;
    }, 160);
    setHTML(side, `<p class="small">The three blocks keep sliding. The computer is not actually booting.</p>`);
  }

  function dvd() {
    live.style.background = "#000";
    live.innerHTML = `<div id="dvd-logo">DVD VIDEO</div>${icon()}`;
    const logo = document.getElementById("dvd-logo");
    let x = 40, y = 30, vx = 1.4, vy = 1.1;
    let speed = 2, scale = 1, sens = 4, hits = 0, latched = false;
    const colors = ["#ff3b30", "#ffcc00", "#34c759", "#0a84ff", "#bf5af2", "#ff9f0a"];
    let ci = 0;
    function frame() {
      const w = live.clientWidth, h = live.clientHeight;
      logo.style.fontSize = (22 * scale) + "px";
      const lw = logo.offsetWidth, lh = logo.offsetHeight;
      x += vx * speed; y += vy * speed;
      let bx = false, by = false;
      if (x <= 0 || x + lw >= w) { vx *= -1; x = Math.max(0, Math.min(x, w - lw)); bx = true; }
      if (y <= 0 || y + lh >= h) { vy *= -1; y = Math.max(0, Math.min(y, h - lh)); by = true; }
      if (bx || by) logo.style.color = colors[++ci % colors.length];
      const corner = x <= sens || x + lw >= w - sens;
      const cornerY = y <= sens || y + lh >= h - sens;
      if (corner && cornerY) {
        if (!latched) { hits++; latched = true; const lab = document.getElementById("corner-count"); if (lab) lab.textContent = String(hits); }
      } else latched = false;
      logo.style.transform = `translate(${x}px, ${y}px)`;
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    setHTML(side, `
      ${field("Speed", `<input id="dvd-speed" type="range" min="1" max="8" value="2">`)}
      ${field("Size", `<input id="dvd-size" type="range" min="0.6" max="2.2" step="0.1" value="1">`)}
      <p>Corner hits: <strong id="corner-count">0</strong></p>
      ${field("Sensitivity", `<select id="dvd-sens" class="wide"><option value="10">Easy (10 px)</option><option value="4" selected>Normal (4 px)</option><option value="1">Strict (1 px)</option></select>`)}
      <button class="ghost" id="dvd-reset" type="button">Reset</button>
    `);
    document.getElementById("dvd-speed").addEventListener("input", (e) => { speed = Number(e.target.value); });
    document.getElementById("dvd-size").addEventListener("input", (e) => { scale = Number(e.target.value); });
    document.getElementById("dvd-sens").addEventListener("change", (e) => { sens = Number(e.target.value); });
    document.getElementById("dvd-reset").addEventListener("click", () => { hits = 0; document.getElementById("corner-count").textContent = "0"; });
  }

  function flaps(count) {
    return `<div class="flaps">${Array.from({ length: count }, (_, i) => `${i && i % 2 === 0 ? '<span class="colon">:</span>' : ""}<div class="flap" data-d="0"><b>0</b><i class="cut"></i></div>`).join("")}</div>`;
  }
  function setFlaps(root, text) {
    const digits = [...text].filter((ch) => ch >= "0" && ch <= "9");
    root.querySelectorAll(".flap").forEach((flap, i) => {
      const next = digits[i] || "0";
      if (flap.dataset.d !== next) {
        flap.dataset.d = next;
        flap.querySelector("b").textContent = next;
        flap.classList.remove("flip");
        void flap.offsetWidth;
        flap.classList.add("flip");
      }
    });
  }

  function flip() {
    let h24 = localStorage.getItem("ws-h24") !== "12";
    live.innerHTML = `<div class="clock-screen"><div>${flaps(6)}<div class="small" id="ampm" style="text-align:center;margin-top:8px"></div></div></div>${icon()}`;
    function paint() {
      const d = new Date();
      let h = d.getHours();
      const suffix = h24 ? "" : (h >= 12 ? "PM" : "AM");
      if (!h24) h = h % 12 || 12;
      const text = `${String(h).padStart(2, "0")}${String(d.getMinutes()).padStart(2, "0")}${String(d.getSeconds()).padStart(2, "0")}`;
      document.getElementById("ampm").textContent = suffix;
      setFlaps(live, text);
    }
    paint();
    setInterval(paint, 250);
    setHTML(side, `<button class="ghost" id="h-toggle" type="button">${h24 ? "24h" : "12h"}</button><p class="small">Split-flap clock using this device's time. Press F for fullscreen.</p>`);
    document.getElementById("h-toggle").addEventListener("click", (e) => {
      h24 = !h24;
      localStorage.setItem("ws-h24", h24 ? "24" : "12");
      e.target.textContent = h24 ? "24h" : "12h";
      paint();
    });
  }

  function quotes() {
    const builtin = [
      ["Start before you feel ready.", "WS"],
      ["Small hours still count.", "WS"],
      ["Make the next step obvious.", "WS"],
      ["Protect the morning.", "WS"],
      ["Done is a kind of courage.", "WS"],
      ["Rest is part of the work.", "WS"],
      ["Keep the promise you made quietly.", "WS"],
      ["One screen, one task.", "WS"]
    ];
    let custom = JSON.parse(localStorage.getItem("ws-quotes") || "[]");
    let size = Number(localStorage.getItem("ws-quote-size") || 28);
    let index = 0;
    function all() { return custom.length ? custom : builtin; }
    function paint() {
      const list = all();
      const item = list[index % list.length];
      live.innerHTML = `<div class="quote-screen"><div><p id="q-text" style="font-size:${size}px">${escapeHtml(item[0])}</p><div class="small" id="q-author">${escapeHtml(item[1] || "")}</div></div></div>${icon()}`;
    }
    paint();
    setInterval(() => { index++; paint(); }, 12000);
    setHTML(side, `
      ${field("Size", `<input id="q-size" type="range" min="16" max="64" value="${size}">`)}
      <button class="ghost" id="q-next" type="button">Next quote</button>
      ${field("Your line", `<textarea id="q-custom" class="wide" rows="3" placeholder="Write a line"></textarea>`)}
      ${field("Name", `<input id="q-name" class="wide" placeholder="Author">`)}
      <button class="solid" id="q-add" type="button">Use my line</button>
      <button class="ghost" id="q-clear" type="button">Clear mine</button>
    `);
    document.getElementById("q-size").addEventListener("input", (e) => { size = Number(e.target.value); localStorage.setItem("ws-quote-size", String(size)); paint(); });
    document.getElementById("q-next").addEventListener("click", () => { index++; paint(); });
    document.getElementById("q-add").addEventListener("click", () => {
      const text = document.getElementById("q-custom").value.trim();
      if (!text) return;
      custom = [[text, document.getElementById("q-name").value.trim() || "You"]];
      localStorage.setItem("ws-quotes", JSON.stringify(custom));
      index = 0; paint();
    });
    document.getElementById("q-clear").addEventListener("click", () => { custom = []; localStorage.removeItem("ws-quotes"); paint(); });
  }

  function bars() {
    const colors = ["#c0c0c0", "#c0c000", "#00c0c0", "#00c000", "#c000c0", "#c00000", "#0000c0", "#101010"];
    live.innerHTML = `<div class="bars">${colors.map((c) => `<i style="background:${c}"></i>`).join("")}<div class="no-signal"><span>NO SIGNAL</span></div></div>${icon()}`;
    setHTML(side, `<p class="small">Eight bars plus a NO SIGNAL plate and scan lines. A visual gag and a rough cable check, not a calibrated test signal.</p>`);
  }

  function matrix() {
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "width:100%;height:100%;display:block;background:#000";
    live.append(canvas);
    live.insertAdjacentHTML("beforeend", icon());
    const ctx = canvas.getContext("2d");
    let fontSize = 16;
    let speed = 50;
    let drops = [];
    const glyphs = "アイウエオカキクケコサシスセソ0123456789ABCDEF";
    function fit() {
      const r = live.getBoundingClientRect();
      canvas.width = Math.max(2, Math.floor(r.width));
      canvas.height = Math.max(2, Math.floor(r.height));
      drops = Array.from({ length: Math.ceil(canvas.width / fontSize) }, () => Math.random() * -40);
    }
    fit();
    addEventListener("resize", fit);
    document.addEventListener("fullscreenchange", () => setTimeout(fit, 50));
    let last = 0;
    function frame(t) {
      if (t - last > speed) {
        last = t;
        ctx.fillStyle = "rgba(0,0,0,.15)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#3dff6a";
        ctx.font = fontSize + "px Consolas, monospace";
        drops.forEach((y, i) => {
          const ch = glyphs[Math.floor(Math.random() * glyphs.length)];
          ctx.fillText(ch, i * fontSize, y * fontSize);
          if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
          drops[i]++;
        });
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    setHTML(side, `${field("Size " + fontSize + " px", `<input id="mx-size" type="range" min="10" max="32" value="16">`)}<span id="mx-size-v" class="small">16 px</span>${field("Speed", `<input id="mx-speed" type="range" min="16" max="120" value="50">`)}<span id="mx-speed-v" class="small">50 ms</span>`);
    document.getElementById("mx-size").addEventListener("input", (e) => { fontSize = Number(e.target.value); document.getElementById("mx-size-v").textContent = fontSize + " px"; fit(); });
    document.getElementById("mx-speed").addEventListener("input", (e) => { speed = Number(e.target.value); document.getElementById("mx-speed-v").textContent = speed + " ms"; });
  }

  function noise() {
    const mode = document.body.dataset.noise || "white";
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "width:100%;height:100%;display:block";
    live.append(canvas);
    live.insertAdjacentHTML("beforeend", icon());
    const ctx = canvas.getContext("2d");
    let audioCtx, source, analyser, raf;
    function fit() {
      const r = live.getBoundingClientRect();
      canvas.width = Math.max(2, Math.floor(r.width));
      canvas.height = Math.max(2, Math.floor(r.height));
    }
    fit();
    addEventListener("resize", fit);
    function staticFrame() {
      const img = ctx.createImageData(canvas.width, canvas.height);
      const data = img.data;
      for (let i = 0; i < data.length; i += 4) {
        const v = Math.random() * 255;
        data[i] = data[i + 1] = data[i + 2] = v;
        data[i + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
      if (source) requestAnimationFrame(staticFrame);
    }
    function makeBuffer(ctx) {
      const length = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const ch = buffer.getChannelData(0);
      if (mode === "white") {
        for (let i = 0; i < length; i++) ch[i] = Math.random() * 2 - 1;
      } else if (mode === "pink") {
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < length; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.969 * b2 + white * 0.153852;
          b3 = 0.8665 * b3 + white * 0.3104856;
          b4 = 0.55 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.016898;
          ch[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
          b6 = white * 0.115926;
        }
      } else {
        let last = 0;
        for (let i = 0; i < length; i++) {
          const white = Math.random() * 2 - 1;
          last = (last + 0.02 * white) / 1.02;
          ch[i] = last * 3.5;
        }
      }
      return buffer;
    }
    setHTML(side, `<button class="solid" id="noise-btn" type="button">Play</button><p class="small">Loops generated ${mode} noise plus TV static. Audio stays on this device.</p><canvas class="spec" id="spec" width="220" height="48"></canvas>`);
    const spec = document.getElementById("spec");
    const sctx = spec.getContext("2d");
    function spectrum() {
      if (!analyser) return;
      const bins = new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteFrequencyData(bins);
      sctx.fillStyle = "#000";
      sctx.fillRect(0, 0, spec.width, spec.height);
      sctx.fillStyle = "#3dff6a";
      const step = Math.floor(bins.length / 40);
      for (let i = 0; i < 40; i++) {
        const v = bins[i * step] / 255 * spec.height;
        sctx.fillRect(i * 5, spec.height - v, 3, v);
      }
      raf = requestAnimationFrame(spectrum);
    }
    document.getElementById("noise-btn").addEventListener("click", () => {
      const btn = document.getElementById("noise-btn");
      if (source) {
        source.stop();
        source = null;
        btn.textContent = "Play";
        cancelAnimationFrame(raf);
        return;
      }
      audioCtx = audioCtx || new AudioContext();
      audioCtx.resume();
      const buffer = makeBuffer(audioCtx);
      source = audioCtx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      analyser.connect(audioCtx.destination);
      source.start();
      btn.textContent = "Pause";
      staticFrame();
      spectrum();
    });
  }

  function countdown() {
    let total = 25 * 60;
    let remain = total;
    let running = false;
    let last = 0;
    live.innerHTML = `<div class="clock-screen">${flaps(6)}</div>${icon()}`;
    function paint() {
      const s = Math.max(0, Math.ceil(remain));
      const hh = Math.floor(s / 3600);
      const mm = Math.floor((s % 3600) / 60);
      const ss = s % 60;
      setFlaps(live, `${String(hh).padStart(2, "0")}${String(mm).padStart(2, "0")}${String(ss).padStart(2, "0")}`);
    }
    function frame(t) {
      if (running) {
        if (!last) last = t;
        remain -= (t - last) / 1000;
        last = t;
        if (remain <= 0) {
          remain = 0; running = false;
          beep();
        }
        paint();
      }
      requestAnimationFrame(frame);
    }
    paint();
    requestAnimationFrame(frame);
    const presets = [["1m", 60], ["5m", 300], ["10m", 600], ["25m", 1500], ["1h", 3600], ["2h", 7200]];
    setHTML(side, `<div class="inline">${presets.map((p) => `<button class="ghost" type="button" data-sec="${p[1]}">${p[0]}</button>`).join("")}</div><div class="actions"><button class="solid" id="cd-toggle" type="button">Start</button> <button class="ghost" id="cd-reset" type="button">Reset</button></div>`);
    side.querySelectorAll("[data-sec]").forEach((b) => b.addEventListener("click", () => {
      total = Number(b.dataset.sec); remain = total; running = false; last = 0;
      document.getElementById("cd-toggle").textContent = "Start"; paint();
    }));
    document.getElementById("cd-toggle").addEventListener("click", () => {
      running = !running;
      last = 0;
      if (remain <= 0) remain = total;
      document.getElementById("cd-toggle").textContent = running ? "Pause" : "Start";
    });
    document.getElementById("cd-reset").addEventListener("click", () => {
      running = false; remain = total; last = 0;
      document.getElementById("cd-toggle").textContent = "Start"; paint();
    });
  }

  function stopwatch() {
    let elapsed = 0;
    let running = false;
    let last = 0;
    live.innerHTML = `<div class="clock-screen"><div>${flaps(6)}<div class="small" id="sw-tenth" style="text-align:center">0</div></div></div>${icon()}`;
    function paint() {
      const s = Math.floor(elapsed);
      const hh = Math.floor(s / 3600);
      const mm = Math.floor((s % 3600) / 60);
      const ss = s % 60;
      const tenth = document.getElementById("sw-tenth");
      if (tenth) tenth.textContent = String(Math.floor((elapsed % 1) * 10));
      setFlaps(live, `${String(hh).padStart(2, "0")}${String(mm).padStart(2, "0")}${String(ss).padStart(2, "0")}`);
    }
    function frame(t) {
      if (running) {
        if (!last) last = t;
        elapsed += (t - last) / 1000;
        last = t;
        paint();
      }
      requestAnimationFrame(frame);
    }
    paint();
    requestAnimationFrame(frame);
    setHTML(side, `<button class="solid" id="sw-toggle" type="button">Start</button> <button class="ghost" id="sw-reset" type="button">Reset</button>`);
    document.getElementById("sw-toggle").addEventListener("click", () => {
      running = !running; last = 0;
      document.getElementById("sw-toggle").textContent = running ? "Pause" : "Start";
    });
    document.getElementById("sw-reset").addEventListener("click", () => {
      running = false; elapsed = 0; last = 0;
      document.getElementById("sw-toggle").textContent = "Start"; paint();
    });
  }

  function qr() {
    live.style.background = "#fff";
    live.innerHTML = `<div style="height:100%;display:grid;grid-template-rows:1fr auto;place-items:center;background:#fff;color:#111"><canvas id="qr-canvas"></canvas><div id="qr-caption" class="small" style="padding:4px 8px"></div></div>${icon()}`;
    setHTML(side, `${field("URL or text", `<textarea id="qr-text" class="wide" rows="4">https://example.com</textarea>`)}${field("Caption", `<input id="qr-cap" class="wide" placeholder="Scan for the menu">`)}<p class="small">The code is drawn locally. Fullscreen it on a TV or projector.</p>`);
    const canvas = document.getElementById("qr-canvas");
    function render() {
      const text = document.getElementById("qr-text").value || " ";
      const modules = encodeQr(text);
      const n = modules.length;
      const quiet = 4;
      const size = n + quiet * 2;
      const scale = Math.max(3, Math.floor(Math.min(live.clientWidth, live.clientHeight - 28) / size));
      canvas.width = size * scale;
      canvas.height = size * scale;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#000";
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (modules[r][c]) ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
      document.getElementById("qr-caption").textContent = document.getElementById("qr-cap").value;
    }
    document.getElementById("qr-text").addEventListener("input", render);
    document.getElementById("qr-cap").addEventListener("input", render);
    render();
    document.addEventListener("fullscreenchange", () => setTimeout(render, 50));
  }

  function fly() {
    live.innerHTML = `<div class="center-msg">A fly wanders over this page and darts away from the pointer. Move the mouse.</div>${icon()}`;
    setHTML(side, `${field("Flies", `<input id="fly-count" type="range" min="1" max="8" value="1">`)}${field("Speed", `<input id="fly-speed" type="range" min="1" max="8" value="3">`)}`);
    const flies = [];
    function ensure(n) {
      while (flies.length < n) {
        const el = document.createElement("div");
        el.className = "fly";
        el.textContent = "🪰";
        document.body.appendChild(el);
        flies.push({ el, x: innerWidth / 2, y: innerHeight / 2, a: Math.random() * 6 });
      }
      while (flies.length > n) flies.pop().el.remove();
    }
    ensure(1);
    let speed = 3;
    let mx = innerWidth / 2, my = innerHeight / 2;
    addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; });
    document.getElementById("fly-count").addEventListener("input", (e) => ensure(Number(e.target.value)));
    document.getElementById("fly-speed").addEventListener("input", (e) => { speed = Number(e.target.value); });
    function frame() {
      flies.forEach((f) => {
        const dx = f.x - mx, dy = f.y - my;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 140) { f.x += (dx / dist) * speed * 3; f.y += (dy / dist) * speed * 3; }
        f.a += (Math.random() - 0.5) * 0.4;
        f.x += Math.cos(f.a) * speed;
        f.y += Math.sin(f.a) * speed * 0.8;
        f.x = Math.max(8, Math.min(innerWidth - 24, f.x));
        f.y = Math.max(8, Math.min(innerHeight - 20, f.y));
        f.el.style.transform = `translate(${f.x}px, ${f.y}px) rotate(${f.a}rad)`;
      });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function combo() {
    document.getElementById("preview").style.aspectRatio = "auto";
    document.getElementById("preview").style.minHeight = "240px";
    live.style.background = "transparent";
    live.style.padding = "12px";
    live.style.color = "inherit";
    setHTML(live, `
      <div style="text-align:left">
      ${field("Target sum", `<input id="target" class="wide" type="number" value="10">`)}
      ${field("Numbers", `<textarea id="numbers" class="wide" rows="5">1, 2, 3, 4, 5, 6</textarea>`)}
      <p class="small" id="combo-warn"></p>
      <button class="solid" id="combo-go" type="button">Calculate</button>
      </div>`);
    setHTML(side, `<p class="small">Each listed number is used at most once. Lists longer than 18 numbers are trimmed.</p>`);
    setHTML(extra, `<div class="card combo-out"><p id="combo-stats">Enter a target and a list. Each number is used at most once.</p><ul id="combo-list"></ul></div>`);
    document.getElementById("combo-go").addEventListener("click", () => {
      const target = Number(document.getElementById("target").value);
      const nums = document.getElementById("numbers").value.split(/[^-\d.]+/).map(Number).filter((n) => Number.isFinite(n));
      const warn = document.getElementById("combo-warn");
      warn.textContent = nums.length > 18 ? "Large lists get slow. Only the first 18 numbers are used." : "";
      const use = nums.slice(0, 18);
      const found = [];
      let steps = 0;
      (function dfs(start, remain, path) {
        if (found.length > 300 || steps > 250000) return;
        steps++;
        if (Math.abs(remain) < 1e-9) { found.push(path.slice()); return; }
        for (let i = start; i < use.length; i++) {
          if (use[i] > remain && remain > 0 && use[i] > 0) continue;
          path.push(use[i]);
          dfs(i + 1, remain - use[i], path);
          path.pop();
        }
      })(0, target, []);
      document.getElementById("combo-stats").textContent = `${found.length} combination${found.length === 1 ? "" : "s"} for ${target}` + (steps > 250000 || found.length > 300 ? " (list capped)" : "");
      document.getElementById("combo-list").innerHTML = found.slice(0, 200).map((row) => `<li>${row.join(" + ")}</li>`).join("");
    });
  }

  function money() {
    const params = new URLSearchParams(location.search);
    let amount = params.get("amount") || "1000000";
    let mode = "auto";
    let zoom = 1;
    let panX = 0, panY = 0;
    const canvas = document.createElement("canvas");
    canvas.id = "money-canvas";
    live.append(canvas);
    live.insertAdjacentHTML("beforeend", icon());
    const ctx = canvas.getContext("2d");
    function fit() {
      const r = live.getBoundingClientRect();
      canvas.width = Math.max(10, Math.floor(r.width * devicePixelRatio));
      canvas.height = Math.max(10, Math.floor(r.height * devicePixelRatio));
      draw();
    }
    function stats(dollars) {
      const bills = dollars / 100;
      const grams = bills * 1;
      const kg = grams / 1000;
      const lb = kg * 2.20462262;
      const straps = bills / 100;
      const volumeL = bills * 156 * 66 * 0.11 / 1e6;
      return { bills, kg, lb, straps, volumeL };
    }
    function draw() {
      const dollars = parseMoney(amount);
      const s = stats(dollars);
      const w = canvas.width, h = canvas.height;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = "#1b2218";
      ctx.fillRect(0, 0, w, h);
      ctx.setTransform(zoom, 0, 0, zoom, panX, panY);
      ctx.fillStyle = "#c4a574";
      ctx.fillRect(w * 0.08, h * 0.55, w * 0.84, h * 0.28);
      const stacks = Math.max(1, Math.min(80, Math.round(s.straps)));
      const show = dollars > 1e10 ? Math.min(40, Math.ceil(dollars / 1e8)) : stacks;
      for (let i = 0; i < show; i++) {
        const col = i % 10;
        const row = Math.floor(i / 10);
        const x = w * 0.14 + col * w * 0.07;
        const y = h * 0.5 - row * 18 - (dollars > 1e7 ? 40 : 10);
        ctx.fillStyle = "#1f7a3a";
        ctx.fillRect(x, y, w * 0.05, 16);
        ctx.fillStyle = "#f2e2a0";
        ctx.fillRect(x, y + 6, w * 0.05, 3);
      }
      ctx.fillStyle = "#d7c4a3";
      ctx.beginPath();
      ctx.arc(w * 0.88, h * 0.42, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(w * 0.87, h * 0.45, 10, 36);
      ctx.fillStyle = "#f4f1e8";
      ctx.font = `${14 * devicePixelRatio}px Segoe UI, sans-serif`;
      ctx.fillText(formatMoney(dollars), 16, 28 * devicePixelRatio);
      ctx.font = `${12 * devicePixelRatio}px Segoe UI, sans-serif`;
      ctx.fillText(`${s.kg.toFixed(2)} kg · ${s.lb.toFixed(1)} lb · ${Math.round(s.bills).toLocaleString()} bills`, 16, 48 * devicePixelRatio);
      const out = document.getElementById("money-readout");
      if (out) {
        const chosen = mode === "auto" ? (dollars >= 1e10 ? "football pitch" : dollars >= 1e7 ? "pallets" : "desk") : mode;
        out.textContent = `${formatMoney(dollars)} in $100 bills: ${s.kg.toFixed(2)} kg (${s.lb.toFixed(1)} lb), ${s.volumeL.toFixed(1)} L, ${s.straps.toFixed(1)} straps of 100. Picture: ${chosen}. A $100 bill here is 156×66×0.11 mm and about 1 g.`;
      }
    }
    setHTML(side, `
      ${field("Amount", `<input id="money-amount" class="wide" value="${escapeAttr(amount)}">`)}
      <p class="small">Try 2.5m, 750k, 1b, 1t</p>
      <div class="inline" id="money-presets"></div>
      <div class="zoombar"><button class="ghost" id="zin" type="button">+</button><button class="ghost" id="zout" type="button">−</button><button class="ghost" id="zreset" type="button">Reset</button></div>
      <button class="solid" id="money-dl" type="button">Download image</button>
      <button class="ghost" id="money-copy" type="button">Copy image</button>
      <button class="ghost" id="money-link" type="button">Copy link</button>
    `);
    const presets = [["10K", "10000"], ["100K", "100000"], ["1M", "1000000"], ["10M", "10000000"], ["1B", "1000000000"], ["1T", "1000000000000"]];
    document.getElementById("money-presets").innerHTML = presets.map((p) => `<button class="ghost" type="button" data-amt="${p[1]}">${p[0]}</button>`).join("");
    setHTML(extra, `<p class="small" id="money-readout"></p>`);
    const redraw = () => { amount = document.getElementById("money-amount").value; draw(); };
    document.getElementById("money-amount").addEventListener("input", redraw);
    side.querySelectorAll("[data-amt]").forEach((b) => b.addEventListener("click", () => { document.getElementById("money-amount").value = b.dataset.amt; redraw(); }));
    document.getElementById("zin").addEventListener("click", () => { zoom *= 1.15; draw(); });
    document.getElementById("zout").addEventListener("click", () => { zoom /= 1.15; draw(); });
    document.getElementById("zreset").addEventListener("click", () => { zoom = 1; panX = 0; panY = 0; draw(); });
    document.getElementById("money-dl").addEventListener("click", () => window.WS.downloadCanvas(canvas, "money.png"));
    document.getElementById("money-copy").addEventListener("click", async () => {
      const blob = await new Promise((resolve) => canvas.toBlob(resolve));
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
    });
    document.getElementById("money-link").addEventListener("click", async () => {
      const url = new URL(location.href);
      url.searchParams.set("amount", String(parseMoney(amount)));
      await navigator.clipboard.writeText(url.toString());
    });
    canvas.addEventListener("wheel", (e) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      zoom *= e.deltaY < 0 ? 1.08 : 0.92;
      draw();
    }, { passive: false });
    let drag = null;
    canvas.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, panX, panY }; });
    canvas.addEventListener("pointermove", (e) => {
      if (!drag) return;
      panX = drag.panX + (e.clientX - drag.x) * devicePixelRatio;
      panY = drag.panY + (e.clientY - drag.y) * devicePixelRatio;
      draw();
    });
    addEventListener("pointerup", () => { drag = null; });
    fit();
    addEventListener("resize", fit);
  }

  function previewHide() { return true; }

  function saveSolid(hex, w, h, label) {
    try {
      const canvas = window.WS.solidCanvas(hex, w, h);
      window.WS.downloadCanvas(canvas, `${label.toLowerCase().replace(/\s+/g, "-")}-${canvas.width}x${canvas.height}.png`);
    } catch (err) {
      alert("That size is too large for this browser. Try a smaller resolution.");
    }
  }

  function normalizeHex(value) {
    let v = String(value || "").trim();
    if (!v.startsWith("#")) v = "#" + v;
    return /^#[0-9a-fA-F]{6}$/.test(v) ? v.toUpperCase() : "";
  }
  function luminance(hex) {
    const n = parseInt(hex.slice(1), 16);
    const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return (r * 299 + g * 587 + b * 114) / 1000;
  }
  function kelvinToRgb(kelvin) {
    const t = kelvin / 100;
    let r, g, b;
    if (t <= 66) { r = 255; g = 99.4708025861 * Math.log(t) - 161.1195681661; }
    else { r = 329.698727446 * Math.pow(t - 60, -0.1332047592); g = 288.1221695283 * Math.pow(t - 60, -0.0755148492); }
    if (t >= 66) b = 255;
    else if (t <= 19) b = 0;
    else b = 138.5177312231 * Math.log(t - 10) - 305.0447927307;
    const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
    return [clamp(r), clamp(g), clamp(b)];
  }
  function rgbToHex(rgb) { return "#" + rgb.map((n) => n.toString(16).padStart(2, "0")).join("").toUpperCase(); }
  function escapeHtml(s) { return String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c])); }
  function escapeAttr(s) { return escapeHtml(s).replace(/"/g, "&quot;"); }
  function initials(name) { return name.split(/\s+/).slice(0, 2).map((p) => p[0] || "").join("").toUpperCase(); }
  function beep() {
    const ctx = new AudioContext();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = 880;
    o.connect(g); g.connect(ctx.destination);
    g.gain.setValueAtTime(0.05, ctx.currentTime);
    o.start(); o.stop(ctx.currentTime + 0.4);
  }
  function mulberry(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function crack(ctx, x, y, angle, depth, rand) {
    ctx.strokeStyle = "rgba(20,24,30,.85)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    let cx = x, cy = y, a = angle;
    for (let i = 0; i < depth; i++) {
      a += (rand() - 0.5) * 0.8;
      cx += Math.cos(a) * (6 + rand() * 10);
      cy += Math.sin(a) * (6 + rand() * 10);
      ctx.lineTo(cx, cy);
      if (rand() < 0.25 && depth > 4) crack(ctx, cx, cy, a + (rand() - 0.5), depth * 0.45, rand);
    }
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.55)";
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }
  function parseMoney(raw) {
    const text = String(raw).trim().toLowerCase().replace(/[$,\s]/g, "");
    const m = text.match(/^(-?\d*\.?\d+)([kmbt])?$/);
    if (!m) return 0;
    const n = Number(m[1]);
    const mult = { k: 1e3, m: 1e6, b: 1e9, t: 1e12 }[m[2]] || 1;
    return n * mult;
  }
  function formatMoney(n) {
    return "$" + Math.round(n).toLocaleString("en-US");
  }

  const FAKE_SOURCE = `/* demo console — not a real system file */
#include "stage.h"
struct boot_note { int step; const char *label; };
static struct boot_note notes[] = {
  { 1, "clock" }, { 2, "memory map" }, { 3, "console" }, { 4, "idle" }
};
static int stage_ready;
int stage_main(void) {
  int i;
  stage_ready = 1;
  for (i = 0; i < 4; i++) {
    if (!notes[i].label) return 0;
    log_line(notes[i].step, notes[i].label);
  }
  while (stage_ready) {
    idle_once();
    fold_buffer();
  }
  return 0;
}
void log_line(int step, const char *label) {
  /* the screen only prints text */
  (void)step; (void)label;
}
void idle_once(void) { stage_ready = stage_ready; }
void fold_buffer(void) { }
`;
})();

function encodeQr(text) {
  const bytes = new TextEncoder().encode(text.slice(0, 134));
  const versions = [
    null,
    { data: 19, ecc: 7, blocks: 1, align: [], rem: 0 },
    { data: 34, ecc: 10, blocks: 1, align: [6, 18], rem: 7 },
    { data: 55, ecc: 15, blocks: 1, align: [6, 22], rem: 7 },
    { data: 80, ecc: 20, blocks: 1, align: [6, 26], rem: 7 },
    { data: 108, ecc: 26, blocks: 1, align: [6, 30], rem: 7 },
    { data: 136, ecc: 18, blocks: 2, align: [6, 34], rem: 7 }
  ];
  let version = 1;
  while (version < 6 && bytes.length + 2 > versions[version].data) version++;
  if (version === 6 && bytes.length + 2 > versions[6].data) version = 6;
  const spec = versions[version];
  const size = 21 + (version - 1) * 4;
  const data = new Uint8Array(spec.data);
  const bb = [];
  const push = (value, len) => { for (let i = len - 1; i >= 0; i--) bb.push((value >>> i) & 1); };
  push(0b0100, 4);
  push(bytes.length, 8);
  bytes.forEach((b) => push(b, 8));
  push(0, Math.min(4, spec.data * 8 - bb.length));
  while (bb.length % 8) bb.push(0);
  let pad = 0xEC;
  while (bb.length / 8 < spec.data) { push(pad, 8); pad = pad === 0xEC ? 0x11 : 0xEC; }
  for (let i = 0; i < spec.data; i++) data[i] = bitsToByte(bb, i * 8);
  const eccBlocks = rsSplit(data, spec);
  const allBits = [];
  interleave(data, eccBlocks, spec).forEach((b) => pushBits(allBits, b));
  for (let i = 0; i < spec.rem; i++) allBits.push(0);

  let best = null;
  let bestScore = Infinity;
  for (let mask = 0; mask < 8; mask++) {
    const built = buildMatrix(size, version, spec.align, allBits, mask);
    const score = penalty(built);
    if (score < bestScore) { bestScore = score; best = built; }
  }
  return best.map((row) => row.map((cell) => cell & 1));
}

function bitsToByte(bits, offset) {
  let n = 0;
  for (let i = 0; i < 8; i++) n = (n << 1) | bits[offset + i];
  return n;
}
function pushBits(out, byte) { for (let i = 7; i >= 0; i--) out.push((byte >> i) & 1); }

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(function initGf() {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 256) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();
function gfMul(a, b) { if (!a || !b) return 0; return GF_EXP[GF_LOG[a] + GF_LOG[b]]; }
function rsEncode(block, eccLen) {
  let gen = [1];
  for (let i = 0; i < eccLen; i++) {
    const next = new Array(gen.length + 1).fill(0);
    for (let j = 0; j < gen.length; j++) {
      next[j] ^= gen[j];
      next[j + 1] ^= gfMul(gen[j], GF_EXP[i]);
    }
    gen = next;
  }
  const out = new Uint8Array(block.length + eccLen);
  out.set(block);
  for (let i = 0; i < block.length; i++) {
    const coef = out[i];
    if (!coef) continue;
    for (let j = 0; j < gen.length; j++) out[i + j] ^= gfMul(gen[j], coef);
  }
  return out.slice(block.length);
}
function rsSplit(data, spec) {
  const size = Math.floor(data.length / spec.blocks);
  const blocks = [];
  for (let i = 0; i < spec.blocks; i++) blocks.push(rsEncode(data.slice(i * size, (i + 1) * size), spec.ecc));
  return blocks;
}
function interleave(data, eccBlocks, spec) {
  const size = Math.floor(data.length / spec.blocks);
  const out = [];
  for (let i = 0; i < size; i++) for (let b = 0; b < spec.blocks; b++) out.push(data[b * size + i]);
  for (let i = 0; i < spec.ecc; i++) for (let b = 0; b < spec.blocks; b++) out.push(eccBlocks[b][i]);
  return out;
}

function buildMatrix(size, version, align, bits, mask) {
  const m = Array.from({ length: size }, () => new Uint8Array(size));
  const reserved = Array.from({ length: size }, () => new Uint8Array(size));
  const set = (r, c, v) => { if (r < 0 || c < 0 || r >= size || c >= size) return; m[r][c] = v; reserved[r][c] = 1; };
  function finder(r, c) {
    for (let y = -1; y <= 7; y++) for (let x = -1; x <= 7; x++) {
      const on = y >= 0 && y <= 6 && x >= 0 && x <= 6 && (y === 0 || y === 6 || x === 0 || x === 6 || (y >= 2 && y <= 4 && x >= 2 && x <= 4));
      set(r + y, c + x, on ? 1 : 0);
    }
  }
  finder(0, 0); finder(0, size - 7); finder(size - 7, 0);
  for (let i = 0; i < size; i++) {
    if (!reserved[6][i]) set(6, i, i % 2 === 0 ? 1 : 0);
    if (!reserved[i][6]) set(i, 6, i % 2 === 0 ? 1 : 0);
  }
  const overlapsFinder = (r, c) => (r < 9 && c < 9) || (r < 9 && c > size - 9) || (r > size - 9 && c < 9);
  align.forEach((r) => align.forEach((c) => {
    if (overlapsFinder(r, c)) return;
    for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) {
      const on = Math.max(Math.abs(x), Math.abs(y)) !== 1;
      set(r + y, c + x, on ? 1 : 0);
    }
  }));
  set(4 * version + 9, 8, 1);
  for (let i = 0; i < 9; i++) { reserved[8][i] = 1; reserved[i][8] = 1; }
  for (let i = 0; i < 8; i++) { reserved[8][size - 1 - i] = 1; reserved[size - 1 - i][8] = 1; }
  let bi = 0;
  let upward = true;
  for (let col = size - 1; col > 0; col -= 2) {
    if (col === 6) col--;
    for (let i = 0; i < size; i++) {
      const row = upward ? size - 1 - i : i;
      for (let k = 0; k < 2; k++) {
        const c = col - k;
        if (reserved[row][c]) continue;
        let bit = bi < bits.length ? bits[bi] : 0;
        bi++;
        if (maskOf(mask, row, c)) bit ^= 1;
        m[row][c] = bit;
      }
    }
    upward = !upward;
  }
  const format = formatBits(1, mask);
  const bitAt = (i) => (format >> i) & 1;
  const horiz = [0, 1, 2, 3, 4, 5, 7, 8];
  for (let i = 0; i < 8; i++) m[horiz[i]][8] = bitAt(i);
  const horiz2 = [7, 5, 4, 3, 2, 1, 0];
  for (let i = 0; i < 7; i++) m[8][horiz2[i]] = bitAt(8 + i);
  for (let i = 0; i < 8; i++) m[8][size - 1 - i] = bitAt(i);
  for (let i = 0; i < 7; i++) m[size - 7 + i][8] = bitAt(8 + i);
  return m;
}
function maskOf(mask, r, c) {
  switch (mask) {
    case 0: return (r + c) % 2 === 0;
    case 1: return r % 2 === 0;
    case 2: return c % 3 === 0;
    case 3: return (r + c) % 3 === 0;
    case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    default: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
  }
}
function formatBits(ecc, mask) {
  const gen = 0b10100110111;
  let data = ((ecc << 3) | mask) << 10;
  let rem = data;
  for (let i = 14; i >= 10; i--) if ((rem >> i) & 1) rem ^= gen << (i - 10);
  return ((data | rem) ^ 0b101010000010010) & 0x7fff;
}
if (typeof window !== "undefined" && window.__wsBoot) window.__wsBoot();

function penalty(m) {
  const n = m.length;
  let score = 0;
  for (let r = 0; r < n; r++) {
    let run = 1;
    for (let c = 1; c < n; c++) {
      if (m[r][c] === m[r][c - 1]) run++;
      else { if (run >= 5) score += run - 2; run = 1; }
    }
    if (run >= 5) score += run - 2;
  }
  for (let c = 0; c < n; c++) {
    let run = 1;
    for (let r = 1; r < n; r++) {
      if (m[r][c] === m[r - 1][c]) run++;
      else { if (run >= 5) score += run - 2; run = 1; }
    }
    if (run >= 5) score += run - 2;
  }
  let dark = 0;
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    dark += m[r][c] & 1;
    if (r < n - 1 && c < n - 1) {
      const v = m[r][c];
      if (v === m[r][c + 1] && v === m[r + 1][c] && v === m[r + 1][c + 1]) score += 3;
    }
  }
  const percent = Math.abs(100 * dark / (n * n) - 50) / 5;
  score += Math.floor(percent) * 10;
  return score;
}
