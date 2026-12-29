(() => {
  "use strict";
  // Translated pages carry a dictionary keyed by the English text.
  const dict = JSON.parse(document.getElementById("tool-text")?.textContent || "{}"), t = text => dict[text] || text;
  const comma = /^(pt|fr|de|it|pl)/.test(document.documentElement.lang);
  const id = name => document.getElementById(name);
  const canvas = id("ruler-canvas"), ctx = canvas.getContext("2d");
  const page = id("ruler-page"), workspace = id("ruler-workspace");
  const storageKey = "how-to-do.ruler.calibration.v1", minScale = 0.35, maxScale = 60;
  const phone = Math.min(screen.width, screen.height) <= 500;
  const portrait = matchMedia("(orientation:portrait)");
  let unit = "cm", direction = "horizontal", scale = 1, method = "estimate", device = "";
  let start = 0, end = 0, limit = 0, drag = null, active = "end", displaySignature = "", full = false;
  let width = 0, height = 0, oldPinch = false;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const signature = () => [Math.min(screen.width, screen.height), Math.max(screen.width, screen.height), (window.devicePixelRatio || 1).toFixed(4)].join("x");
  const pinch = () => Math.abs((window.visualViewport?.scale || 1) - 1) > 0.01;
  // CSS pixels per physical inch (panel ppi / rendering scale), keyed by logical screen size
  // and pixel ratio. Sizes shared by panels of different density are left out on purpose:
  // 375x812@3 (iPhone X and 12 mini) and 768x1024 (iPad and iPad mini).
  const applePpi = {
    iPhone: {"320x568@2":163,"375x667@2":163,"414x736@3":153.7,"414x896@2":163,"414x896@3":152.7,"390x844@3":153.3,"393x852@3":153.3,
      "402x874@3":153.3,"420x912@3":153.3,"428x926@3":152.7,"430x932@3":153.3,"440x956@3":153.3},
    iPad: {"744x1133@2":163,"810x1080@2":132,"820x1180@2":132,"834x1112@2":132,"834x1194@2":132,"834x1210@2":132,"1024x1366@2":132,"1032x1376@2":132}
  };
  // Android phones: published screen diagonal in inches, matched by model code. Only models whose
  // size was checked against a public specification are listed; foldables are left out.
  const androidPhones = [
    ["Samsung Galaxy S10e",5.8,/^SM-(G970)/],
    ["Samsung Galaxy S10",6.1,/^SM-(G973)/],
    ["Samsung Galaxy S10+",6.4,/^SM-(G975)/],
    ["Samsung Galaxy Note10",6.3,/^SM-(N970)/],
    ["Samsung Galaxy Note10+",6.8,/^SM-(N97[56])/],
    ["Samsung Galaxy S20",6.2,/^SM-(G98[01])/],
    ["Samsung Galaxy S20+",6.7,/^SM-(G98[56])/],
    ["Samsung Galaxy S20 Ultra",6.9,/^SM-(G988)/],
    ["Samsung Galaxy S20 FE",6.5,/^SM-(G78[01])/],
    ["Samsung Galaxy Note20",6.7,/^SM-(N98[01])/],
    ["Samsung Galaxy Note20 Ultra",6.9,/^SM-(N98[56])/],
    ["Samsung Galaxy S21",6.2,/^SM-(G991)/],
    ["Samsung Galaxy S21+",6.7,/^SM-(G996)/],
    ["Samsung Galaxy S21 Ultra",6.8,/^SM-(G998)/],
    ["Samsung Galaxy S21 FE",6.4,/^SM-(G990)/],
    ["Samsung Galaxy S22",6.1,/^SM-(S901)/],
    ["Samsung Galaxy S22+",6.6,/^SM-(S906)/],
    ["Samsung Galaxy S22 Ultra",6.8,/^SM-(S908)/],
    ["Samsung Galaxy S23",6.1,/^SM-(S911)/],
    ["Samsung Galaxy S23+",6.6,/^SM-(S916)/],
    ["Samsung Galaxy S23 Ultra",6.8,/^SM-(S918)/],
    ["Samsung Galaxy S23 FE",6.4,/^SM-(S711)/],
    ["Samsung Galaxy S24",6.2,/^SM-(S921)/],
    ["Samsung Galaxy S24+",6.7,/^SM-(S926)/],
    ["Samsung Galaxy S24 Ultra",6.8,/^SM-(S928)/],
    ["Samsung Galaxy S24 FE",6.7,/^SM-(S721)/],
    ["Samsung Galaxy S25",6.2,/^SM-(S931)/],
    ["Samsung Galaxy S25+",6.7,/^SM-(S936)/],
    ["Samsung Galaxy S25 Ultra",6.9,/^SM-(S938)/],
    ["Samsung Galaxy S25 Edge",6.7,/^SM-(S937)/],
    ["Samsung Galaxy S25 FE",6.7,/^SM-(S731)/],
    ["Samsung Galaxy S26",6.3,/^SM-(S942)/],
    ["Samsung Galaxy S26+",6.7,/^SM-(S947)/],
    ["Samsung Galaxy S26 Ultra",6.9,/^SM-(S948)/],
    ["Samsung Galaxy A04s",6.5,/^SM-(A047)/],
    ["Samsung Galaxy A06",6.7,/^SM-(A06[56])/],
    ["Samsung Galaxy A07",6.7,/^SM-(A075)/],
    ["Samsung Galaxy A12",6.5,/^SM-(A12[57])/],
    ["Samsung Galaxy A13",6.6,/^SM-(A13[57])/],
    ["Samsung Galaxy A13 5G",6.5,/^SM-(A136)/],
    ["Samsung Galaxy A14",6.6,/^SM-(A14[56])/],
    ["Samsung Galaxy A15",6.5,/^SM-(A15[56])/],
    ["Samsung Galaxy A16",6.7,/^SM-(A16[56])/],
    ["Samsung Galaxy A17",6.7,/^SM-(A17[56])/],
    ["Samsung Galaxy A21s",6.5,/^SM-(A217)/],
    ["Samsung Galaxy A22",6.4,/^SM-(A225)/],
    ["Samsung Galaxy A22 5G",6.6,/^SM-(A226)/],
    ["Samsung Galaxy A23",6.6,/^SM-(A23[56])/],
    ["Samsung Galaxy A24",6.5,/^SM-(A245)/],
    ["Samsung Galaxy A25",6.5,/^SM-(A256)/],
    ["Samsung Galaxy A26",6.7,/^SM-(A266)/],
    ["Samsung Galaxy A31",6.4,/^SM-(A315)/],
    ["Samsung Galaxy A32",6.4,/^SM-(A325)/],
    ["Samsung Galaxy A32 5G",6.5,/^SM-(A326)/],
    ["Samsung Galaxy A33",6.4,/^SM-(A336)/],
    ["Samsung Galaxy A34",6.6,/^SM-(A346)/],
    ["Samsung Galaxy A35",6.6,/^SM-(A356)/],
    ["Samsung Galaxy A36",6.7,/^SM-(A366)/],
    ["Samsung Galaxy A37",6.7,/^SM-(A376)/],
    ["Samsung Galaxy A51",6.5,/^SM-(A515)/],
    ["Samsung Galaxy A52",6.5,/^SM-(A52[56])/],
    ["Samsung Galaxy A53",6.5,/^SM-(A536)/],
    ["Samsung Galaxy A54",6.4,/^SM-(A546)/],
    ["Samsung Galaxy A55",6.6,/^SM-(A556)/],
    ["Samsung Galaxy A56",6.7,/^SM-(A566)/],
    ["Samsung Galaxy A57",6.7,/^SM-(A576)/],
    ["Samsung Galaxy A71",6.7,/^SM-(A715)/],
    ["Samsung Galaxy A72",6.7,/^SM-(A725)/],
    ["Samsung Galaxy A73",6.7,/^SM-(A736)/],
    ["Pixel 4a",5.8,/^Pixel 4a$/],
    ["Pixel 4a (5G)",6.2,/^Pixel 4a \(5G\)$/],
    ["Pixel 5",6,/^Pixel 5$/],
    ["Pixel 5a",6.34,/^Pixel 5a$/],
    ["Pixel 6",6.4,/^Pixel 6$/],
    ["Pixel 6 Pro",6.7,/^Pixel 6 Pro$/],
    ["Pixel 6a",6.1,/^Pixel 6a$/],
    ["Pixel 7",6.3,/^Pixel 7$/],
    ["Pixel 7 Pro",6.7,/^Pixel 7 Pro$/],
    ["Pixel 7a",6.1,/^Pixel 7a$/],
    ["Pixel 8",6.2,/^Pixel 8$/],
    ["Pixel 8 Pro",6.7,/^Pixel 8 Pro$/],
    ["Pixel 8a",6.1,/^Pixel 8a$/],
    ["Pixel 9",6.3,/^Pixel 9$/],
    ["Pixel 9 Pro",6.3,/^Pixel 9 Pro$/],
    ["Pixel 9 Pro XL",6.8,/^Pixel 9 Pro XL$/],
    ["Pixel 9a",6.3,/^Pixel 9a$/],
    ["Pixel 10",6.3,/^Pixel 10$/],
    ["Pixel 10 Pro",6.3,/^Pixel 10 Pro$/],
    ["Pixel 10 Pro XL",6.8,/^Pixel 10 Pro XL$/],
    ["Pixel 10a",6.3,/^Pixel 10a$/],
    ["Pixel 11",6.3,/^Pixel 11$/],
    ["Pixel 11 Pro",6.3,/^Pixel 11 Pro$/],
    ["Pixel 11 Pro XL",6.8,/^Pixel 11 Pro XL$/],
    ["Redmi Note 10",6.43,/^M2101K7A[GI]/],
    ["Redmi Note 10 Pro",6.67,/^M2101K6[GPI]/],
    ["Redmi Note 11",6.43,/^2201117T[GILY]/],
    ["Redmi Note 11 Pro",6.67,/^(?:2201116(T[GI]|S[GR]))/],
    ["Redmi Note 12",6.67,/^(?:23021RAA(2Y|EG)|23027RAD4I|23028RA60L)/],
    ["Redmi Note 13",6.67,/^(?:23124RA7EO|23129RA5FL|23129RAA4G|2312DRAAB[CGI])/],
    ["Redmi Note 13 Pro",6.67,/^(?:23117RA68G|2312DRA50[CGI]|23090RA98[CGI])/],
    ["Redmi 10",6.5,/^(?:21061119[AD]G|21121119(SG|VL)|22011119UY)/],
    ["Redmi 12",6.79,/^23053RN02[AILY]/],
    ["Redmi 12C",6.71,/^(?:22120RN86[GI]|22126RN91Y|2212ARNC4L)/],
    ["Redmi 13",6.79,/^(?:24040RN64Y|24049RN28L|2404ARN45A)/],
    ["Redmi 13C",6.74,/^(?:23100RN82L|23106RN0DA|23108RN04Y|2311DRN14I)/],
    ["Redmi A3",6.71,/^(?:23129RN51[HX]|2312CRNCCL)/],
    ["Redmi 15",6.9,/^25062RN2D[ELY]/],
    ["Redmi 15C",6.9,/^25078RA3E[AELY]/],
    ["Xiaomi 11T",6.67,/^(?:21081111RG|2107113S[GIR])/],
    ["Xiaomi 12T",6.67,/^(?:22071212AG|22081212(C|R|UG))/],
    ["Xiaomi 13",6.36,/^2211133[CG]/],
    ["Xiaomi 13 Pro",6.73,/^2210132[CG]/],
    ["Xiaomi 13T",6.67,/^(?:2306EPN60G|23078PND5G|23088PND5R)/],
    ["Xiaomi 14",6.36,/^23127PN0C[CG]/],
    ["Xiaomi 14T",6.67,/^(?:2406APNFAG|2407FPN8E[GR])/],
    ["Xiaomi 15",6.36,/^24129PN74[CGI]/],
    ["Xiaomi 15T",6.83,/^(?:25069PTEBG|2506BPN68[GR])/],
    ["Xiaomi 17",6.3,/^25113PN0E[CGI]/],
    ["POCO X3",6.67,/^(?:M2007J20C[GI]|M2102J20S[GI])/],
    ["POCO F5",6.67,/^23049PCD8[GI]/],
    ["POCO M6 Pro",6.67,/^2312FPCA6G/],
    ["OPPO A18",6.56,/^CPH2591/],
    ["OPPO A38",6.56,/^CPH2579/],
    ["OPPO Reno14",6.59,/^CPH2737/],
    ["OPPO Reno14 F",6.57,/^CPH2743/],
    ["OPPO Reno14 Pro",6.83,/^CPH2739/]
  ];
  // Chrome hides the model in the user agent ("K") and gives it on request; other browsers and in-app views still print it.
  let model = /Android[^;)]*; (?:[a-z]{2}-[a-z]{2}; )?([^;)]+?)(?: Build\/|\)|;)/.exec(navigator.userAgent)?.[1] || "";
  function detectAndroid() {
    const phoneInfo = androidPhones.find(row => row[2].test(model.replace(/^SAMSUNG /i, "")));
    const short = Math.min(screen.width, screen.height), long = Math.max(screen.width, screen.height);
    // A page zoom or a desktop-style window makes the reported screen size useless for scaling.
    const zoomed = portrait.matches && Math.abs(window.innerWidth / short - 1) > 0.02;
    return phoneInfo && !zoomed && long / short > 1.9 && long / short < 2.4 ? {name: phoneInfo[0], ppi: Math.hypot(short, long) / phoneInfo[1]} : null;
  }
  function detect() {
    const ua = navigator.userAgent;
    if (model) return detectAndroid();
    const name = /iPhone/.test(ua) ? "iPhone" : /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? "iPad" : "";
    const key = Math.min(screen.width, screen.height) + "x" + Math.max(screen.width, screen.height) + "@" + (window.devicePixelRatio || 1);
    const ppi = applePpi[name]?.[key];
    return ppi ? {name, ppi} : null;
  }
  function loadSaved() {
    try { const saved = JSON.parse(localStorage.getItem(storageKey)); if (saved?.signature === signature() && saved.scale >= minScale && saved.scale <= maxScale && ["reference", "diagonal"].includes(saved.method)) return saved; } catch {}
    return null;
  }
  function resetPoints() { start = 0; end = full ? 30 : 0; }
  function loadScale() {
    const saved = loadSaved(), found = detect(); displaySignature = signature(); device = found?.name || "";
    // Without a match, phones use roughly 160 CSS pixels per physical inch; desktops nominally 96.
    scale = saved?.scale || (found?.ppi || (phone ? 160 : 96)) / 25.4;
    method = saved?.method || (found ? "detected" : "estimate"); resetPoints();
  }
  function saveCalibration(next, source) {
    if (!Number.isFinite(next) || next < minScale || next > maxScale) { message("This scale is outside the supported range. Check the reference or diagonal and try again."); return; }
    if (pinch()) { message("Return to normal page zoom before saving calibration."); return; }
    scale = next; method = source; displaySignature = signature(); resetPoints();
    try { localStorage.setItem(storageKey, JSON.stringify({signature:displaySignature,scale,method})); } catch {}
    resetReferencePreview(); draw(); window.scrollTo({top:0,behavior:"smooth"});
    message(source === "reference" ? "Reference calibration saved. Verify it with another known length." : "Diagonal estimate saved. Check it against a known physical length.");
  }
  function message(text) { id("calibration-message").textContent = t(text); }
  function setText(node, text) { if (node.textContent !== text) node.textContent = text; }
  function updateStatus() {
    const status = id("scale-status"), zoomed = pinch();
    setText(status, t(zoomed ? "Pinch zoom detected. Return to 100% before measuring." :
      method === "reference" ? "Calibrated with a reference. Verify with another known length." :
      method === "diagonal" ? "Scale set from the screen diagonal. Verify the actual size." :
      method === "detected" ? "{d} screen detected. Verify with a known length." : "Estimated scale. Calibrate before measuring.").replace("{d}", device));
    status.dataset.state = !zoomed && (method === "reference" || method === "detected") ? "calibrated" : "estimate";
    setText(id("reported-screen"), t("Reported screen: {s} logical pixels.").replace("{s}", screen.width + " × " + screen.height));
    id("save-reference").disabled = id("save-diagonal").disabled = zoomed;
  }
  function draw() {
    width = canvas.clientWidth; height = canvas.clientHeight;
    if (width < 1 || height < 1) return;
    const ratio = Math.max(1, window.devicePixelRatio || 1), cw = Math.round(width * ratio), ch = Math.round(height * ratio);
    if (canvas.width !== cw) canvas.width = cw;
    if (canvas.height !== ch) canvas.height = ch;
    ctx.setTransform(cw / width, 0, 0, ch / height, 0, 0);
    const vertical = direction === "vertical", length = vertical ? height : width, breadth = vertical ? width : height;
    limit = length / scale; start = clamp(start, 0, limit); end = clamp(end, 0, limit);
    // a runs along the ruler from the screen edge, c runs across it.
    const line = (a, from, to) => { ctx.beginPath(); if (vertical) { ctx.moveTo(from, a); ctx.lineTo(to, a); } else { ctx.moveTo(a, from); ctx.lineTo(a, to); } ctx.stroke(); };
    const text = (label, a, c) => vertical ? ctx.fillText(label, c, a) : ctx.fillText(label, a, c);
    ctx.fillStyle = "#fff9e9"; ctx.fillRect(0, 0, width, height);
    const from = Math.min(start, end) * scale, size = Math.abs(end - start) * scale;
    ctx.fillStyle = "#d5e9fc";
    if (vertical) ctx.fillRect(0, from, breadth, size); else ctx.fillRect(from, 0, size, breadth);
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const side = (name, origin, inward) => {
      const inch = name === "in", step = inch ? 25.4 / 16 : 1, per = inch ? 16 : 10;
      const tickOf = n => n % per === 0 ? 34 : n % (per / 2) === 0 ? 25 : inch && n % 4 === 0 ? 19 : inch && n % 2 ? 10 : 14;
      const labelEvery = per * Math.max(1, Math.ceil(24 / (per * step * scale))), labelAt = origin + inward * 46;
      ctx.strokeStyle = ctx.fillStyle = "#17253b"; ctx.font = "700 16px system-ui,sans-serif";
      for (let n = 0; n * step <= limit; n++) {
        const major = n % per === 0;
        if (!major && step * scale < 2 && n % (per / 2)) continue;
        ctx.lineWidth = major ? 1.6 : 1; line(n * step * scale, origin, origin + inward * tickOf(n));
        if (n && n % labelEvery === 0) text(String(n / per), n * step * scale, labelAt);
      }
      ctx.fillStyle = "#1558b0"; ctx.font = "700 11px system-ui,sans-serif"; text(name, vertical ? 9 : 12, labelAt);
    };
    // Full screen: ticks on both screen edges. Strip: ticks on the inner side, next to the object.
    if (full) { side("cm", 0, 1); side("in", breadth, -1); } else side(unit, breadth, -1);
    if (full || size > 0) {
      ctx.strokeStyle = ctx.fillStyle = "#1558b0"; ctx.lineWidth = 2;
      for (const value of [start, end]) {
        const a = value * scale, c = breadth - 80; line(a, 0, breadth);
        if (full) { ctx.beginPath(); ctx.arc(vertical ? c : a, vertical ? a : c, 9, 0, Math.PI * 2); ctx.fill(); }
      }
    }
    const mm = Math.abs(end - start), values = [(mm / 10).toFixed(2) + " cm", (mm / 25.4).toFixed(3) + " in"].map(v => comma ? v.replace(".", ",") : v);
    if (unit === "in") values.reverse();
    id("value-main").textContent = values[0]; id("value-alt").textContent = values[1];
    id("ruler-hint").hidden = mm > 0;
    updateStatus();
  }
  function eventValue(e) {
    const rect = canvas.getBoundingClientRect();
    return clamp((direction === "vertical" ? e.clientY - rect.top : e.clientX - rect.left) / scale, 0, limit);
  }
  function movePoint(value) { if (active === "start") start = value; else end = value; }
  canvas.addEventListener("pointerdown", e => {
    if (e.button !== 0 || pinch() || drag !== null) return;
    e.preventDefault(); canvas.focus({preventScroll:true}); drag = e.pointerId;
    const value = eventValue(e);
    // Full screen moves whichever line is closest; the strip starts a new selection.
    active = full && Math.abs(value - start) < Math.abs(value - end) ? "start" : "end";
    if (!full) start = value;
    movePoint(value); canvas.setPointerCapture(e.pointerId); draw();
  });
  canvas.addEventListener("pointermove", e => { if (drag === e.pointerId) { movePoint(eventValue(e)); draw(); } });
  canvas.addEventListener("pointerup", e => { if (drag === e.pointerId) { movePoint(eventValue(e)); drag = null; draw(); } });
  canvas.addEventListener("pointercancel", e => { if (drag === e.pointerId) drag = null; });
  canvas.addEventListener("keydown", e => {
    if (pinch()) return;
    if (e.key === "Delete" || (e.key === "Escape" && !full)) { resetPoints(); draw(); return; }
    const sign = ["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : ["ArrowLeft", "ArrowUp"].includes(e.key) ? -1 : 0;
    if (!sign) return;
    e.preventDefault(); const increment = unit === "in" ? 25.4 / 16 : 1;
    if (e.shiftKey) start = clamp(start + sign * increment, 0, limit); else end = clamp(end + sign * increment, 0, limit);
    draw();
  });
  const unitButtons = document.querySelectorAll("[data-unit]");
  unitButtons.forEach(button => button.addEventListener("click", () => {
    unit = button.dataset.unit; unitButtons.forEach(b => b.setAttribute("aria-pressed", String(b === button))); draw();
  }));
  function setDirection(value) {
    direction = value; page.dataset.direction = value; id("rotate-ruler").setAttribute("aria-pressed", String(value === "vertical")); draw();
  }
  id("rotate-ruler").addEventListener("click", () => { resetPoints(); setDirection(direction === "vertical" ? "horizontal" : "vertical"); });
  let stripDirection = "horizontal";
  function setFull(value) {
    if (value === full) return;
    if (value) stripDirection = direction;
    full = value; workspace.classList.toggle("ruler-full", value); document.body.style.overflow = value ? "hidden" : "";
    id("fullscreen-ruler").textContent = t(value ? "Exit" : "Full screen");
    drag = null; resetPoints();
    // Full screen always runs along the longer side of the display.
    setDirection(value ? (portrait.matches ? "vertical" : "horizontal") : stripDirection);
  }
  id("fullscreen-ruler").addEventListener("click", async () => {
    if (full) { if (document.fullscreenElement) await document.exitFullscreen(); setFull(false); return; }
    setFull(true);
    // iPhone has no element full screen; the fixed layout covers the page there.
    try { await workspace.requestFullscreen?.(); } catch {}
  });
  document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement) setFull(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && full && !document.fullscreenElement) setFull(false); });
  portrait.addEventListener("change", () => { if (full) setDirection(portrait.matches ? "vertical" : "horizontal"); });
  id("focus-calibration").addEventListener("click", () => {
    if (window.innerWidth <= 680) setDirection("horizontal"); // the card needs the full screen width
    resetReferencePreview(); id("calibration").scrollIntoView({block:"start",behavior:"smooth"}); id("reference-type").focus({preventScroll:true});
  });
  const refType=id("reference-type"), refInput=id("reference-px"), custom=id("reference-mm"), track=id("calibration-track"), bar=id("reference-bar");
  function referenceMM(){return Number(refType.value==="custom"?custom.value:refType.value);}
  function refMax(){return Math.max(10,track.clientWidth-2);}
  function updateReferenceBar(){
    const value=Number(refInput.value),mm=referenceMM();bar.style.width=value+"px";
    id("reference-warning").textContent=t(!Number.isFinite(mm)||mm<10||mm>300?"Enter a length from 10 to 300 mm.":value>=refMax()-1?"If your object does not fit, choose a shorter reference.":"Align both ends of the bar with the physical reference.");
  }
  function resetReferencePreview(){
    const max=refMax();refInput.max=String(max);refInput.value=String(clamp(referenceMM()*scale,10,max));updateReferenceBar();
  }
  refType.addEventListener("change",()=>{id("custom-reference").hidden=refType.value!=="custom";resetReferencePreview();});
  custom.addEventListener("input",resetReferencePreview);refInput.addEventListener("input",updateReferenceBar);
  for(const [name,delta] of [["ref-minus",-0.5],["ref-plus",0.5]]) id(name).addEventListener("click",()=>{refInput.value=String(clamp(Number(refInput.value)+delta,10,refMax()));updateReferenceBar();});
  id("save-reference").addEventListener("click",()=>{const mm=referenceMM();if(!Number.isFinite(mm)||mm<10||mm>300){message("Enter a length from 10 to 300 mm.");return;}saveCalibration(Number(refInput.value)/mm,"reference");});
  id("save-diagonal").addEventListener("click",()=>{
    const inches=Number(id("diagonal-in").value);
    if(!Number.isFinite(inches)||inches<2||inches>150){message("Enter a screen diagonal between 2 and 150 inches.");return;}
    saveCalibration(Math.hypot(screen.width,screen.height)/(inches*25.4),"diagonal");
  });
  id("reset-calibration").addEventListener("click",()=>{try{localStorage.removeItem(storageKey);}catch{}loadScale();resetReferencePreview();draw();message("Saved calibration removed.");});
  function onDisplayChange(){
    if(signature()!==displaySignature){loadScale();resetReferencePreview();message("Display or zoom changed. Verify calibration before measuring.");}
    if(pinch()!==oldPinch){oldPinch=pinch();resetPoints();message(oldPinch?"Pinch zoom detected. Return to 100% before measuring.":"Display or zoom changed. Verify calibration before measuring.");}
    draw();
  }
  if(phone)refType.value="53.98";
  loadScale();resetReferencePreview();draw();
  // The model is read on the device only, to pick a scale; it is never sent anywhere.
  if (navigator.userAgentData?.platform === "Android") navigator.userAgentData.getHighEntropyValues?.(["model"]).then(info => {
    if (!info.model || info.model === model) return;
    model = info.model;
    if (method === "estimate" && drag === null && detect()) { loadScale(); resetReferencePreview(); draw(); }
  }).catch(() => {});
  new ResizeObserver(()=>{draw();const max=refMax();if(Number(refInput.max)!==max){refInput.max=String(max);updateReferenceBar();}}).observe(track);
  new ResizeObserver(draw).observe(canvas);
  window.addEventListener("resize",onDisplayChange);window.visualViewport?.addEventListener("resize",onDisplayChange);
  let dprQuery;
  function watchDpr(){dprQuery?.removeEventListener("change",watchDpr);dprQuery=matchMedia("(resolution: "+(window.devicePixelRatio||1)+"dppx)");dprQuery.addEventListener("change",watchDpr);onDisplayChange();}
  watchDpr();
})();
