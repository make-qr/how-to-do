// Device tests and image tools for how-to-do.one.
// Tone plan, level meter, key diagram and HEIC decoding adapted from Open Jellykit
// (https://github.com/OpenJellyKit/openjellykit), Copyright (c) 2026 Open Jellykit contributors,
// MIT License. Full notice: /open-source/
const $ = (id) => document.getElementById(id);
const on = (el, type, fn, opt) => el.addEventListener(type, fn, opt);
function say(id, text, bad = false) { const el = $(id); el.textContent = text; el.classList.toggle("bad", bad); }
export const sizeText = (n) => n < 1000 ? `${n} B` : n < 1e6 ? `${(n / 1000).toFixed(n < 1e4 ? 1 : 0)} KB` : `${(n / 1e6).toFixed(n < 1e7 ? 2 : 1)} MB`;
export const levelGain = (db) => 10 ** (Math.min(-6, Math.max(-60, Number.isFinite(db) ? db : -60)) / 20);
export const meterPercent = (rms) => rms > 0 ? Math.min(100, Math.max(0, (20 * Math.log10(rms) + 60) / 60 * 100)) : 0;
export function fitSide(w, h, max) {
  const longest = Math.max(w, h);
  if (!(max > 0) || longest <= max) return { w, h };
  return { w: Math.max(1, Math.round(w * max / longest)), h: Math.max(1, Math.round(h * max / longest)) };
}

// ---------------------------------------------------------------- speaker
// Which side sounds when, in seconds. Each beep fades in and out so it does not click.
export function speakerPlan(kind) {
  const beeps = [[0, .7], [.95, 1.65], [1.9, 2.6]];
  if (kind === "alternate") return Array.from({ length: 12 }, (_, i) => ({ side: i % 2 ? "right" : "left", from: i * 1.25, to: i * 1.25 + 1 }));
  if (kind === "sweep") return [{ side: "both", from: 0, to: 15 }];
  return beeps.map(([from, to]) => ({ side: kind, from, to }));
}
function initSpeaker() {
  let ctx = null, playing = null;
  const names = { left: "Playing on the left.", right: "Playing on the right.", both: "Playing on both sides.", alternate: "Moving from left to right.", sweep: "Sweeping from low to high." };
  const light = (side) => { for (const s of ["left", "right"]) $("spk-" + s).classList.toggle("on", side === s || side === "both"); };
  function stop(message = "Stopped.") {
    if (!playing) return;
    const p = playing; playing = null; cancelAnimationFrame(p.frame);
    p.master.gain.cancelScheduledValues(ctx.currentTime); p.master.gain.setTargetAtTime(0, ctx.currentTime, .012);
    p.oscs.forEach((o) => { try { o.stop(ctx.currentTime + .1); } catch { /* already ended */ } });
    setTimeout(() => p.master.disconnect(), 200);
    light(null); $("spk-stop").disabled = true; say("spk-status", message);
  }
  async function play(kind) {
    stop();
    try { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); await ctx.resume(); }
    catch { say("spk-status", "This browser could not start sound.", true); return; }
    const channels = ctx.destination.maxChannelCount;
    $("spk-output").textContent = channels === 1 ? "Your browser reports a mono output, so left and right will sound the same." : channels >= 2 ? `Your browser reports ${channels} output channels.` : "";
    const plan = speakerPlan(kind), start = ctx.currentTime + .08, master = ctx.createGain(), merger = ctx.createChannelMerger(2), oscs = [];
    master.gain.value = levelGain(Number($("spk-level").value)); merger.connect(master); master.connect(ctx.destination);
    for (const { side, from, to } of plan) {
      const osc = ctx.createOscillator(), env = ctx.createGain(), a = start + from, b = start + to;
      osc.frequency.setValueAtTime(kind === "sweep" ? 20 : 440, a);
      if (kind === "sweep") osc.frequency.exponentialRampToValueAtTime(Math.min(20000, ctx.sampleRate * .46), b);
      env.gain.setValueAtTime(0, a); env.gain.linearRampToValueAtTime(1, a + .03); env.gain.setValueAtTime(1, b - .03); env.gain.linearRampToValueAtTime(0, b);
      osc.connect(env); if (side !== "right") env.connect(merger, 0, 0); if (side !== "left") env.connect(merger, 0, 1);
      osc.start(a); osc.stop(b + .02); oscs.push(osc);
    }
    const end = plan.at(-1).to, mine = playing = { master, oscs, frame: 0 };
    $("spk-stop").disabled = false; say("spk-status", names[kind]);
    const tick = () => {
      if (playing !== mine) return;
      const t = ctx.currentTime - start; if (t > end + .05) { stop("Finished."); return; }
      light(plan.find((s) => t >= s.from && t < s.to)?.side || null);
      if (kind === "sweep" && t > 0) say("spk-status", `Sweeping: ${Math.round(20 * (Math.min(20000, ctx.sampleRate * .46) / 20) ** (Math.min(t, end) / end)).toLocaleString("en")} Hz`);
      mine.frame = requestAnimationFrame(tick);
    };
    tick();
  }
  document.querySelectorAll("[data-play]").forEach((b) => on(b, "click", () => play(b.dataset.play)));
  on($("spk-stop"), "click", () => stop()); on(document, "keydown", (e) => { if (e.key === "Escape") stop(); });
  on(document, "visibilitychange", () => { if (document.hidden) stop(); }); on(window, "pagehide", () => stop());
  on($("spk-level"), "input", (e) => {
    $("spk-level-text").textContent = `−${Math.abs(e.target.value)} dB`;
    if (playing) playing.master.gain.setTargetAtTime(levelGain(Number(e.target.value)), ctx.currentTime, .03);
  });
}

// ---------------------------------------------------------------- microphone and camera
function mediaError(e, what) {
  if (!window.isSecureContext || !navigator.mediaDevices) return `This browser does not let pages use the ${what} here.`;
  if (e?.name === "NotAllowedError") return `The ${what} is blocked. Allow it from the icon next to the address, then try again.`;
  if (e?.name === "NotFoundError" || e?.name === "OverconstrainedError") return `No ${what} was found. Connect one and try again.`;
  if (e?.name === "NotReadableError") return `Another app may be using the ${what}. Close it and try again.`;
  return `The ${what} could not be started.`;
}
async function fillDevices(kind, select, wrap, track) {
  const list = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === kind && d.deviceId);
  const current = track.getSettings().deviceId;
  select.replaceChildren(...list.map((d, i) => { const o = new Option(d.label || `Device ${i + 1}`, d.deviceId); o.selected = d.deviceId === current; return o; }));
  wrap.hidden = list.length < 2;
}
function initMic() {
  let mic = null, cam = null, ctx = null, frame = 0, recorder = null, clip = null, micRun = 0, camRun = 0, timer = 0;
  const meter = $("mic-meter"), bar = meter.querySelector("i"), peakMark = meter.querySelector("b"), video = $("cam-video");
  const end = (s) => s?.getTracks().forEach((t) => t.stop());
  function stopMic(text = "The microphone is off.", bad = false) {
    micRun++; clearInterval(timer); cancelAnimationFrame(frame); if (recorder?.state === "recording") recorder.stop();
    end(mic); mic = null; ctx?.close(); ctx = null; bar.style.width = "0"; peakMark.style.opacity = 0; meter.setAttribute("aria-valuenow", "0");
    $("mic-start").textContent = "Start microphone"; $("mic-record").disabled = true; $("mic-record").textContent = "Record 5 seconds"; say("mic-status", text, bad);
  }
  async function startMic(deviceId) {
    if (mic) stopMic(); const run = ++micRun; say("mic-status", "Waiting for permission…");
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: deviceId ? { deviceId: { exact: deviceId } } : true }); }
    catch (e) { if (run === micRun) stopMic(mediaError(e, "microphone"), true); return; }
    if (run !== micRun) { end(stream); return; }
    mic = stream; ctx = new (window.AudioContext || window.webkitAudioContext)(); ctx.resume();
    const analyser = ctx.createAnalyser(), track = stream.getAudioTracks()[0]; analyser.fftSize = 2048; ctx.createMediaStreamSource(stream).connect(analyser);
    const data = new Float32Array(analyser.fftSize), began = performance.now(); let peak = 0, heard = false, last = 0;
    $("mic-start").textContent = "Stop microphone"; $("mic-record").disabled = !window.MediaRecorder; say("mic-status", "Listening. Say something.");
    on(track, "ended", () => { if (mic === stream) stopMic("The microphone was disconnected.", true); });
    const { sampleRate } = track.getSettings(); $("mic-info").textContent = [track.label, sampleRate && `${sampleRate.toLocaleString("en")} Hz`].filter(Boolean).join(" · ");
    fillDevices("audioinput", $("mic-device"), $("mic-device-wrap"), track).catch(() => {});
    const tick = (now) => {
      if (mic !== stream) return;
      analyser.getFloatTimeDomainData(data); let sum = 0; for (const v of data) sum += v * v;
      const level = meterPercent(Math.sqrt(sum / data.length)); peak = Math.max(level, peak - .25);
      bar.style.width = level + "%"; peakMark.style.left = `calc(${peak}% - 3px)`; peakMark.style.opacity = peak > 1 ? .7 : 0;
      if (now - last > 400) { last = now; meter.setAttribute("aria-valuenow", String(Math.round(level))); }
      if (recorder?.state !== "recording") {
        if (!heard && level > 40) { heard = true; say("mic-status", "Your microphone works. It is picking up sound."); }
        else if (!heard && now - began > 6000) { heard = null; say("mic-status", "Very little sound so far. Speak up, or choose another microphone.", true); }
        else if (heard === null && level > 40) { heard = true; say("mic-status", "Your microphone works. It is picking up sound."); }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }
  on($("mic-start"), "click", () => mic ? stopMic() : startMic()); on($("mic-device"), "change", (e) => startMic(e.target.value));
  on($("mic-record"), "click", () => {
    if (recorder?.state === "recording") { recorder.stop(); return; }
    const parts = [], run = micRun; let left = 5;
    try { recorder = new MediaRecorder(mic); recorder.start(); } catch { say("mic-status", "This browser could not record the clip.", true); return; }
    recorder.ondataavailable = (e) => e.data.size && parts.push(e.data);
    recorder.onstop = () => {
      clearInterval(timer); $("mic-record").textContent = "Record 5 seconds"; if (!parts.length) return;
      if (clip) URL.revokeObjectURL(clip); clip = URL.createObjectURL(new Blob(parts, { type: parts[0].type }));
      $("mic-audio").src = clip; $("mic-audio").hidden = false; if (run === micRun) say("mic-status", "Clip ready. Press play to hear yourself.");
    };
    $("mic-audio").pause(); $("mic-record").textContent = "Stop recording"; say("mic-status", `Recording… ${left}`);
    timer = setInterval(() => { if (--left > 0) say("mic-status", `Recording… ${left}`); else if (recorder.state === "recording") recorder.stop(); }, 1000);
  });
  function stopCam(text = "The camera is off.", bad = false) {
    camRun++; end(cam); cam = null; video.srcObject = null; $("cam-empty").hidden = false; $("cam-start").textContent = "Start camera"; say("cam-status", text, bad);
  }
  async function startCam(deviceId) {
    if (cam) stopCam(); const run = ++camRun; say("cam-status", "Waiting for permission…");
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1920 }, height: { ideal: 1080 }, ...(deviceId && { deviceId: { exact: deviceId } }) } }); }
    catch (e) { if (run === camRun) stopCam(mediaError(e, "camera"), true); return; }
    if (run !== camRun) { end(stream); return; }
    cam = stream; const track = stream.getVideoTracks()[0]; video.srcObject = stream; $("cam-empty").hidden = true; $("cam-start").textContent = "Stop camera"; say("cam-status", "Starting…");
    on(track, "ended", () => { if (cam === stream) stopCam("The camera was disconnected.", true); });
    fillDevices("videoinput", $("cam-device"), $("cam-device-wrap"), track).catch(() => {});
    try { await video.play(); } catch { /* autoplay handles it */ }
    if (cam === stream) { const fps = Math.round(track.getSettings().frameRate || 0); say("cam-status", `Your camera works: ${video.videoWidth} × ${video.videoHeight}${fps ? `, ${fps} frames per second` : ""}.`); }
  }
  on($("cam-start"), "click", () => cam ? stopCam() : startCam()); on($("cam-device"), "change", (e) => startCam(e.target.value));
  on($("cam-mirror"), "change", (e) => video.classList.toggle("mirror", e.target.checked));
  on(window, "pagehide", () => { if (mic) stopMic(); if (cam) stopCam(); });
}

// ---------------------------------------------------------------- keyboard
function initKeyboard() {
  const caps = new Map([...document.querySelectorAll("[data-code]")].map((b) => [b.dataset.code, b]));
  const held = new Set(), seen = new Set(), upAt = new Map(); let peak = 0, doubles = 0;
  $("key-total").textContent = `of ${caps.size} on the diagram`; $("key-touch").hidden = !matchMedia("(hover: none) and (pointer: coarse)").matches;
  const show = () => { $("key-tested").textContent = [...seen].filter((c) => caps.has(c)).length; $("key-held").textContent = held.size; $("key-peak").textContent = peak; $("key-double").textContent = doubles; };
  const control = (t) => t instanceof Element && t.closest("a,button,input,select,textarea,summary,iframe");
  on(window, "keydown", (e) => {
    if (!e.code || e.isComposing) return;
    // Tab keeps moving the focus, focused buttons keep Enter and Space, and browser shortcuts still work.
    const keep = e.code === "Tab" || ((e.ctrlKey || e.metaKey || e.altKey) && !/^(Control|Meta|Alt)/.test(e.code)) || (control(e.target) && /^(Enter|NumpadEnter|Space)$/.test(e.code));
    if (!keep) e.preventDefault();
    if (e.repeat) return;
    const gap = e.timeStamp - (upAt.get(e.code) ?? -1e9), twice = gap < 50, cap = caps.get(e.code);
    held.add(e.code); seen.add(e.code); peak = Math.max(peak, held.size); cap?.classList.add("now", "ok");
    if (twice) { doubles++; cap?.classList.add("bad"); }
    const name = e.key === " " ? "Space" : e.key;
    say("key-status", twice ? `${name} arrived twice within ${Math.max(1, Math.round(gap))} ms.` : `${name} (${e.code}) works.${cap ? "" : " This key is not on the diagram."}`, twice); show();
  });
  on(window, "keyup", (e) => {
    if (!e.code) return;
    if (e.code === "PrintScreen" && !seen.has(e.code)) { seen.add(e.code); caps.get(e.code)?.classList.add("ok"); say("key-status", "Print Screen works."); }
    held.delete(e.code); upAt.set(e.code, e.timeStamp); caps.get(e.code)?.classList.remove("now");
    // macOS sends no release for other keys while Command is held.
    if (/^Meta/.test(e.code)) release(); show();
  });
  function release() { held.clear(); caps.forEach((c) => c.classList.remove("now")); show(); }
  on(window, "blur", release);
  on($("key-reset"), "click", () => { seen.clear(); upAt.clear(); peak = doubles = 0; caps.forEach((c) => c.classList.remove("ok", "bad")); release(); say("key-status", "Press any key to begin."); $("key-board").focus({ preventScroll: true }); });
  show();
}

// ---------------------------------------------------------------- mouse
function initMouse() {
  const area = $("mouse-area"), last = new Map(), counts = {}, names = ["Left", "Middle", "Right", "Back", "Forward"]; let clicks = 0, doubles = 0, min = Infinity, flash = 0;
  const item = (k) => document.querySelector(`#mouse-buttons [data-button="${k}"]`), limit = () => Number($("mouse-limit").value);
  const count = (k) => { const li = item(k); if (!li) return; counts[k] = (counts[k] || 0) + 1; li.querySelector("b").textContent = counts[k]; li.classList.add("on"); };
  const ms = (n) => Number.isFinite(n) ? `${Math.round(n)} ms` : "—";
  on(area, "mousedown", (e) => {
    e.preventDefault(); area.focus({ preventScroll: true });
    const gap = e.timeStamp - (last.get(e.button) ?? -Infinity); last.set(e.button, e.timeStamp); clicks++; count(e.button);
    const bad = gap < limit(); if (bad) doubles++; if (gap < 2000) { min = Math.min(min, gap); $("mouse-gap").textContent = ms(gap); }
    $("mouse-clicks").textContent = clicks; $("mouse-doubles").textContent = doubles; $("mouse-min").textContent = ms(min);
    const name = names[e.button] || `Button ${e.button + 1}`;
    say("mouse-status", bad ? `${name} button: two presses only ${Math.round(gap)} ms apart. If you clicked once, the switch is probably failing.` : `${name} button received.`, bad);
    area.classList.remove("hit", "bad"); area.classList.add(bad ? "bad" : "hit"); clearTimeout(flash); flash = setTimeout(() => area.classList.remove("hit", "bad"), bad ? 700 : 120);
  });
  for (const type of ["mouseup", "auxclick", "contextmenu"]) on(area, type, (e) => e.preventDefault());
  let wheelSeen = 0;
  on(area, "wheel", (e) => { e.preventDefault(); if (!e.deltaY) return; count(e.deltaY < 0 ? "up" : "down"); if (e.timeStamp - wheelSeen > 300) say("mouse-status", `Wheel ${e.deltaY < 0 ? "up" : "down"} received.`); wheelSeen = e.timeStamp; }, { passive: false });
  on($("mouse-limit"), "input", () => { $("mouse-limit-text").textContent = `${limit()} ms`; });
  on($("mouse-reset"), "click", () => { last.clear(); clicks = doubles = 0; min = Infinity; for (const k in counts) delete counts[k]; document.querySelectorAll("#mouse-buttons li").forEach((li) => { li.classList.remove("on"); li.querySelector("b").textContent = "0"; }); $("mouse-clicks").textContent = $("mouse-doubles").textContent = "0"; $("mouse-gap").textContent = $("mouse-min").textContent = "—"; say("mouse-status", "No clicks yet."); });
}

// ---------------------------------------------------------------- files
const EXT = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
export const outName = (name, type, suffix = "") => `${name.replace(/\.[^.]*$/, "") || "image"}${suffix}.${EXT[type] || "png"}`;
const toBlob = (canvas, type, q) => new Promise((ok) => canvas.toBlob(ok, type, q));
function takeFiles(id, add) {
  const input = $(id), zone = $(id + "-drop");
  on(input, "change", () => { add([...input.files]); input.value = ""; });
  on(zone, "dragover", (e) => { e.preventDefault(); zone.classList.add("over"); }); on(zone, "dragleave", () => zone.classList.remove("over"));
  on(zone, "drop", (e) => { e.preventDefault(); zone.classList.remove("over"); add([...e.dataTransfer.files]); });
}
function save(blob, name) { const a = document.createElement("a"), url = URL.createObjectURL(blob); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000); }
function row(name) {
  const li = document.createElement("li"); li.innerHTML = '<img alt=""><div><strong></strong><small></small></div><div class="act"></div>'; li.querySelector("strong").textContent = name;
  return { li, img: li.querySelector("img"), note: (t) => { li.querySelector("small").textContent = t; }, act: li.querySelector(".act") };
}
let crcTable;
export function crc32(bytes) {
  crcTable ||= Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
  let c = 0xffffffff; for (const b of bytes) c = crcTable[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0;
}
// A plain ZIP without compression: pictures are compressed already.
export async function zip(files) {
  const parts = [], central = [], used = new Set(); let offset = 0;
  const now = new Date(), time = now.getHours() << 11 | now.getMinutes() << 5 | now.getSeconds() >> 1, date = now.getFullYear() - 1980 << 9 | now.getMonth() + 1 << 5 | now.getDate();
  for (const f of files) {
    const dot = f.name.lastIndexOf("."), stem = dot > 0 ? f.name.slice(0, dot) : f.name, ext = dot > 0 ? f.name.slice(dot) : "";
    let name = f.name; for (let n = 2; used.has(name.toLowerCase()); n++) name = `${stem} (${n})${ext}`; used.add(name.toLowerCase());
    const bytes = new Uint8Array(await f.blob.arrayBuffer()), path = new TextEncoder().encode(name), crc = crc32(bytes);
    const common = (v, at) => { v.setUint16(at, 20, true); v.setUint16(at + 2, 0x800, true); v.setUint16(at + 6, time, true); v.setUint16(at + 8, date, true); v.setUint32(at + 10, crc, true); v.setUint32(at + 14, bytes.length, true); v.setUint32(at + 18, bytes.length, true); v.setUint16(at + 22, path.length, true); };
    const h = new DataView(new ArrayBuffer(30)); h.setUint32(0, 0x04034b50, true); common(h, 4);
    const c = new DataView(new ArrayBuffer(46)); c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); common(c, 6); c.setUint32(42, offset, true);
    parts.push(h.buffer, path, bytes); central.push(c.buffer, path); offset += 30 + path.length + bytes.length;
  }
  const size = central.reduce((s, p) => s + p.byteLength, 0), e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, size, true); e.setUint32(16, offset, true);
  return new Blob([...parts, ...central, e.buffer], { type: "application/zip" });
}
function getLink(entry, blob, name) {
  if (entry.url) URL.revokeObjectURL(entry.url); entry.url = URL.createObjectURL(blob); entry.out = { blob, name }; entry.view.img.src = entry.url;
  const a = document.createElement("a"); a.className = "get"; a.href = entry.url; a.download = name; a.textContent = "Download"; a.setAttribute("aria-label", `Download ${name}`); entry.view.act.replaceChildren(a);
}
// A list of files worked through one at a time. A changed setting starts it over.
function batch({ prefix, work, busy, done, empty }) {
  let list = [], running = false, version = 0;
  const all = $(prefix + "-all"), clear = $(prefix + "-clear");
  const ready = () => { const good = list.filter((e) => e.out); all.hidden = good.length < 2 || running; clear.hidden = !list.length; return good; };
  async function run() {
    if (running) return; running = true; ready();
    for (let e; (e = list.find((x) => x.version !== version));) {
      const v = e.version = version; say(prefix + "-status", busy(list.indexOf(e) + 1, list.length));
      try { const r = await work(e.file); if (v === version && list.includes(e)) { getLink(e, r.blob, r.name); e.view.note(r.note); } }
      catch (err) { if (v === version) { e.out = null; e.view.act.replaceChildren(); e.view.note(err?.say || "This file could not be opened. It may be damaged or too large."); } }
    }
    running = false; const good = ready(); if (list.length) say(prefix + "-status", done(good.map((e) => e.out), list.length), !good.length);
  }
  on(all, "click", async () => { all.disabled = true; try { save(await zip(ready().map((e) => e.out)), "how-to-do-images.zip"); } catch { say(prefix + "-status", "The ZIP could not be made. Download the files one by one.", true); } all.disabled = false; });
  on(clear, "click", () => { list.forEach((e) => e.url && URL.revokeObjectURL(e.url)); list = []; $(prefix + "-list").replaceChildren(); ready(); say(prefix + "-status", empty); });
  return { add(files) { for (const file of files) { const view = row(file.name); view.note("Waiting…"); $(prefix + "-list").append(view.li); list.push({ file, view, version: -1 }); } run(); }, redo() { version++; if (list.length) run(); } };
}
const fail = (say) => Object.assign(new Error(say), { say });
function debounce(fn, wait = 250) { let t; return () => { clearTimeout(t); t = setTimeout(fn, wait); }; }

// ---------------------------------------------------------------- HEIC
const heifWords = { "not-heif": "This is not a HEIC photo.", unsupported: "This HEIC file uses a format the converter cannot read.", empty: "There is no picture in this file.", "too-large": "This photo is too large to convert in a browser.", memory: "There is not enough memory for this photo. Try it on a computer.", start: "The converter could not load. Check your connection and try again." };
function decodeHeif(bytes) {
  return new Promise((ok, no) => {
    const worker = new Worker("/tools/heif-worker.js?v=1", { type: "module" }), finish = (fn) => { worker.terminate(); fn(); };
    worker.onmessage = ({ data }) => finish(() => data.type === "done" ? ok(data.images[0]) : no(fail(heifWords[data.kind] || "This photo is damaged or incomplete.")));
    worker.onerror = (e) => { e.preventDefault(); finish(() => no(fail(heifWords.start))); };
    worker.postMessage({ scriptUrl: new URL("/tools/vendor/heif/libheif.js", location.href).href, wasmUrl: new URL("/tools/vendor/heif/libheif.wasm", location.href).href, bytes, options: { primaryOnly: true } }, [bytes.buffer]);
  });
}
function initHeic() {
  const type = () => $("heic-format").value;
  const b = batch({
    prefix: "heic", empty: "Add a photo to begin.", busy: (i, n) => `Converting photo ${i} of ${n}…`, done: (out, n) => out.length === n ? `Done. ${n === 1 ? "1 photo is" : `${n} photos are`} ready.` : `${out.length} of ${n} photos converted.`,
    async work(file) {
      const bytes = new Uint8Array(await file.arrayBuffer());
      if (bytes[0] === 0xff && bytes[1] === 0xd8) throw fail("This file is already a JPG.");
      const { width, height, data } = await decodeHeif(bytes), canvas = document.createElement("canvas"); canvas.width = width; canvas.height = height;
      const ctx = canvas.getContext("2d"), t = type(); ctx.putImageData(new ImageData(data, width, height), 0, 0);
      if (t === "image/jpeg") { ctx.globalCompositeOperation = "destination-over"; ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, width, height); }
      const blob = await toBlob(canvas, t, Number($("heic-quality").value) / 100); canvas.width = canvas.height = 0; if (!blob) throw fail(heifWords.memory);
      return { blob, name: outName(file.name, t), note: `${width} × ${height} · ${sizeText(file.size)} → ${sizeText(blob.size)}` };
    }
  });
  takeFiles("heic-files", b.add); const redo = debounce(b.redo);
  on($("heic-format"), "change", () => { $("heic-quality-wrap").hidden = type() !== "image/jpeg"; b.redo(); });
  on($("heic-quality"), "input", (e) => { $("heic-quality-text").textContent = e.target.value; redo(); });
}

// ---------------------------------------------------------------- compress
export function isAnimated(b) {
  const text = (at, n = 4) => String.fromCharCode(...b.subarray(at, at + n));
  if (text(0, 4) === "GIF8") return true;
  if (text(1, 3) === "PNG") { const v = new DataView(b.buffer, b.byteOffset, b.byteLength); for (let at = 8; at + 12 <= b.length; at += 12 + v.getUint32(at)) { const n = text(at + 4); if (n === "acTL") return true; if (n === "IDAT") return false; } }
  if (text(0) === "RIFF" && text(8) === "WEBP") return text(12) === "VP8X" && (b[20] & 2) !== 0;
  return text(4) === "ftyp" && text(8) === "avis";
}
const openImage = async (file) => { try { return await createImageBitmap(file, { imageOrientation: "from-image" }); } catch { throw fail("This browser cannot open this file as an image."); } };
function initCompress() {
  const b = batch({
    prefix: "comp", empty: "Add an image to see how small it can get.", busy: (i, n) => `Working on image ${i} of ${n}…`,
    done: (out, n) => { const before = out.reduce((s, o) => s + o.blob.before, 0), after = out.reduce((s, o) => s + o.blob.size, 0); return out.length ? `${out.length === n ? "Done" : `${out.length} of ${n} images done`}: ${sizeText(before)} → ${sizeText(after)}${after < before ? `, ${Math.round((1 - after / before) * 100)}% smaller` : ""}.` : "No image could be opened."; },
    async work(file) {
      const head = new Uint8Array(await file.slice(0, 65536).arrayBuffer()); if (isAnimated(head)) throw fail("Animated pictures are not supported. Only the first frame would remain.");
      const bmp = await openImage(file), { w, h } = fitSide(bmp.width, bmp.height, Number($("comp-side").value)), choice = $("comp-format").value;
      const type = choice !== "same" ? choice : EXT[file.type] ? file.type : "image/jpeg", canvas = document.createElement("canvas"); canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext("2d"); if (type === "image/jpeg") { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h); } ctx.imageSmoothingQuality = "high"; ctx.drawImage(bmp, 0, 0, w, h);
      const same = w === bmp.width && h === bmp.height; bmp.close(); let blob = await toBlob(canvas, type, Number($("comp-quality").value) / 100); canvas.width = canvas.height = 0;
      if (!blob) throw fail("There is not enough memory for this image."); if (blob.type !== type) throw fail("This browser cannot save WebP. Choose JPG instead.");
      let note = `${w} × ${h} · ${sizeText(file.size)} → ${sizeText(blob.size)}`, name = outName(file.name, type, "-small");
      if (blob.size >= file.size && same && type === file.type) { blob = new Blob([file], { type }); name = file.name; note = `${w} × ${h} · ${sizeText(file.size)} · Already small, original kept`; }
      else note += blob.size < file.size ? ` (${Math.round((1 - blob.size / file.size) * 100)}% smaller)` : " (larger than the original)";
      blob.before = file.size; return { blob, name, note };
    }
  });
  takeFiles("comp-files", b.add); const redo = debounce(b.redo); on($("comp-format"), "change", b.redo); on($("comp-side"), "change", b.redo);
  on($("comp-quality"), "input", (e) => { $("comp-quality-text").textContent = e.target.value; redo(); });
}

// ---------------------------------------------------------------- stitch
// Where each picture goes. Pictures are matched to the narrowest (or shortest); nothing is stretched.
export function stitchPlan(sizes, { direction = "v", top = 0, bottom = 0, gap = 0, maxSide = 16000, maxArea = 64e6 } = {}) {
  const v = direction === "v", base = Math.min(...sizes.map((s) => v ? s.w : s.h)); let pos = 0, clipped = false;
  const items = sizes.map((s, i) => {
    let t = v && i ? top : 0, b = v && i < sizes.length - 1 ? bottom : 0; if (t + b > s.h - 10) { clipped = true; t = b = 0; }
    const sh = s.h - t - b, k = base / (v ? s.w : s.h), w = v ? base : Math.round(s.w * k), h = v ? Math.round(sh * k) : base, at = pos; pos += (v ? h : w) + gap;
    return { sx: 0, sy: t, sw: s.w, sh, x: v ? 0 : at, y: v ? at : 0, w, h };
  });
  const width = v ? base : pos - gap, height = v ? pos - gap : base, scale = Math.min(1, maxSide / Math.max(width, height), Math.sqrt(maxArea / (width * height)));
  return { items, width: Math.max(1, Math.floor(width * scale)), height: Math.max(1, Math.floor(height * scale)), scale, clipped };
}
function initStitch() {
  let list = [], ok = false; const canvas = $("st-canvas"), num = (id) => Math.max(0, Math.min(2000, Math.round(Number($(id).value)) || 0));
  // iPhones and iPads allow about 16.7 million pixels in one canvas.
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  function draw() {
    $("st-clear").hidden = !list.length; ok = list.length > 1; $("st-save").hidden = $("st-preview").hidden = !ok;
    if (!ok) { say("st-status", list.length ? "Add one more screenshot." : "Add at least two screenshots."); return; }
    const direction = $("st-direction").value, plan = stitchPlan(list.map((e) => ({ w: e.bmp.width, h: e.bmp.height })), { direction, top: num("st-top"), bottom: num("st-bottom"), gap: num("st-gap"), ...(ios && { maxArea: 16.7e6 }) });
    canvas.width = plan.width; canvas.height = plan.height; const ctx = canvas.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, plan.width, plan.height); ctx.imageSmoothingQuality = "high"; ctx.setTransform(plan.scale, 0, 0, plan.scale, 0, 0);
    plan.items.forEach((p, i) => ctx.drawImage(list[i].bmp, p.sx, p.sy, p.sw, p.sh, p.x, p.y, p.w, p.h)); $("st-preview").classList.toggle("wide", direction === "h");
    say("st-status", `${list.length} images joined: ${plan.width} × ${plan.height} pixels.${plan.scale < 1 ? " Scaled down to fit the browser's limit." : ""}${plan.clipped ? " One image is too short to trim, so it was left whole." : ""}`);
  }
  function rows() {
    $("st-list").replaceChildren(...list.map((e, i) => {
      const button = (text, label, off, fn) => { const x = document.createElement("button"); x.type = "button"; x.textContent = text; x.setAttribute("aria-label", `${label} ${e.name}`); x.disabled = off; on(x, "click", fn); return x; };
      const move = (d) => () => { [list[i], list[i + d]] = [list[i + d], list[i]]; rows(); draw(); $("st-list").children[i + d].querySelector("button:not(:disabled)").focus(); };
      e.view.act.replaceChildren(button("↑", "Move up", i === 0, move(-1)), button("↓", "Move down", i === list.length - 1, move(1)), button("Remove", "Remove", false, () => { e.bmp.close(); URL.revokeObjectURL(e.url); list.splice(i, 1); rows(); draw(); })); return e.view.li;
    }));
  }
  takeFiles("st-files", async (files) => {
    let bad = 0; say("st-status", "Opening…");
    for (const file of files) try { const bmp = await openImage(file), view = row(file.name), url = URL.createObjectURL(file); view.img.src = url; view.note(`${bmp.width} × ${bmp.height}`); list.push({ bmp, view, url, name: file.name }); } catch { bad++; }
    rows(); draw(); if (bad) say("st-status", `${$("st-status").textContent} ${bad === 1 ? "1 file" : `${bad} files`} could not be opened.`, true);
  });
  const soon = debounce(draw, 150); ["st-top", "st-bottom", "st-gap"].forEach((id) => on($(id), "input", soon)); on($("st-direction"), "change", draw);
  on($("st-save"), "click", async () => { const type = $("st-format").value, blob = await toBlob(canvas, type, .92); if (blob) save(blob, outName("stitched-screenshot", type)); else say("st-status", "The image is too large to save here. Use fewer screenshots.", true); });
  on($("st-clear"), "click", () => { list.forEach((e) => { e.bmp.close(); URL.revokeObjectURL(e.url); }); list = []; rows(); draw(); });
}

if (typeof document !== "undefined") ({ speaker: initSpeaker, mic: initMic, keyboard: initKeyboard, mouse: initMouse, heic: initHeic, compress: initCompress, stitch: initStitch })[document.querySelector("[data-kit]")?.dataset.kit]?.();
