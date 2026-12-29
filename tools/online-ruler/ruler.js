(() => {
  "use strict";
  const id = name => document.getElementById(name);
  const canvas = id("ruler-canvas"), ctx = canvas.getContext("2d");
  const workspace = id("ruler-workspace"), stage = id("ruler-stage");
  const fallback = 96 / 25.4, storageKey = "how-to-do.ruler.calibration.v1";
  const minScale = 0.35, maxScale = 60, edge = 16;
  let unit = "cm", direction = "horizontal", scale = fallback, method = "estimate";
  let start = 0, end = 0, limit = 0, drag = null, displaySignature = "", expanded = false, rotated = false, rotatedFromPortrait = false;
  let width = 0, height = 0, oldPinch = false;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const signature = () => [Math.min(screen.width, screen.height), Math.max(screen.width, screen.height), (window.devicePixelRatio || 1).toFixed(4)].join("x");
  const pinch = () => Math.abs((window.visualViewport?.scale || 1) - 1) > 0.01;
  function loadSaved() {
    try { const saved = JSON.parse(localStorage.getItem(storageKey)); if (saved?.signature === signature() && saved.scale >= minScale && saved.scale <= maxScale && ["reference", "diagonal"].includes(saved.method)) return saved; } catch {}
    return null;
  }
  function saveCalibration(next, source) {
    if (!Number.isFinite(next) || next < minScale || next > maxScale) {
      message("This scale is outside the supported range. Check the reference or diagonal and try again."); return;
    }
    if (pinch()) { message("Return to normal page zoom before saving calibration."); return; }
    scale = next; method = source; displaySignature = signature(); start = end = 0;
    try { localStorage.setItem(storageKey, JSON.stringify({signature:displaySignature,scale,method})); } catch {}
    resetReferencePreview(); draw(); message(source === "reference" ? "Reference calibration saved. Verify it with another known length." : "Diagonal estimate saved. Check it against a known physical length.");
  }
  function loadScale() {
    const saved = loadSaved(); displaySignature = signature();
    scale = saved?.scale || fallback; method = saved?.method || "estimate"; start = end = 0;
  }
  function message(text) {
    id("ruler-message").textContent = text;
    if (/calibrat|reference|diagonal|scale|zoom|display/i.test(text)) id("calibration-message").textContent = text;
  }
  function updateStatus() {
    const status = id("scale-status"), details = id("scale-details"), zoomed = pinch();
    status.textContent = zoomed ? "Pinch zoom detected — return to 100% before measuring" :
      method === "reference" ? "Reference calibration saved — verify actual size" :
      method === "diagonal" ? "Screen diagonal estimate — verify actual size" : "Estimated scale — calibrate before measuring";
    status.parentElement.dataset.state = !zoomed && method === "reference" ? "calibrated" : "estimate";
    details.textContent = (scale * 25.4).toFixed(1) + " CSS pixels per inch";
    id("reported-screen").textContent = "Reported screen: " + screen.width + " × " + screen.height + " logical pixels.";
    id("save-reference").disabled = zoomed;
    id("save-diagonal").disabled = zoomed;
  }
  function readout() {
    const mm = Math.abs(end - start);
    id("value-mm").textContent = mm.toFixed(1) + " mm";
    id("value-cm").textContent = (mm / 10).toFixed(2) + " cm";
    id("value-in").textContent = (mm / 25.4).toFixed(3) + " in";
    id("ruler-length").textContent = "Available: " + (limit / 10).toFixed(1) + " cm / " + (limit / 25.4).toFixed(2) + " in";
    id("copy-ruler").disabled = mm === 0 || pinch();
  }
  function draw() {
    const rect = canvas.getBoundingClientRect();
    // A sideways workspace has a transformed client rectangle. Draw in its
    // original layout coordinates without changing physical tick spacing.
    width = rotated ? rect.height : rect.width;
    height = rotated ? rect.width : rect.height;
    if (width < 1 || height < 1) return;
    const pixelRatio = Math.max(1, window.devicePixelRatio || 1);
    const cw = Math.round(width * pixelRatio), ch = Math.round(height * pixelRatio);
    if (canvas.width !== cw) canvas.width = cw;
    if (canvas.height !== ch) canvas.height = ch;
    ctx.setTransform(cw / width, 0, 0, ch / height, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const vertical = direction === "vertical", length = vertical ? height : width, breadth = vertical ? width : height;
    limit = Math.max(0, (length - edge * 2) / scale);
    start = clamp(start, 0, limit); end = clamp(end, 0, limit);
    ctx.fillStyle = "#fff9e9"; ctx.fillRect(0, 0, width, height);
    if (vertical) { ctx.translate(width, 0); ctx.rotate(Math.PI / 2); }
    const pos = mm => edge + mm * scale;
    const tickEnd = Math.min(breadth - 19, 86), step = unit === "in" ? 25.4 / 16 : 1;
    const labelStep = unit === "in" ? Math.max(1, Math.ceil(32 / (scale * 25.4))) * 16 : Math.max(1, Math.ceil(34 / (scale * 10))) * 10;
    ctx.strokeStyle = "#4c5b6c"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(edge, tickEnd); ctx.lineTo(length-edge, tickEnd); ctx.stroke();
    if (Math.abs(end - start) > 0.00001) {
      ctx.fillStyle = "#b9dbfb"; ctx.fillRect(pos(Math.min(start,end)), 0, Math.abs(end-start)*scale, breadth);
      ctx.strokeStyle = "#1558b0"; ctx.beginPath(); ctx.moveTo(edge,tickEnd); ctx.lineTo(length-edge,tickEnd); ctx.stroke();
    }
    ctx.font = "600 12px system-ui,sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "bottom";
    const count = Math.floor(limit / step + 1e-7);
    for(let n=0;n<=count;n++) {
      const major = unit === "in" ? n % 16 === 0 : n % 10 === 0;
      const middle = unit === "in" ? n % 8 === 0 : n % 5 === 0;
      const quarter = unit === "in" && n % 4 === 0;
      const tick = major ? 39 : middle ? 27 : quarter ? 21 : 13;
      if (!major && !middle && step * scale < 2) continue;
      const x = pos(n*step);
      ctx.strokeStyle = "#23364a"; ctx.beginPath(); ctx.moveTo(x,tickEnd);ctx.lineTo(x,tickEnd-tick);ctx.stroke();
      if (n % labelStep === 0) {
        ctx.fillStyle = "#17253b";
        const label = unit === "in" ? String(n/16) : unit === "mm" ? String(n) : String(n/10);
        ctx.fillText(label, x, tickEnd-43);
      }
    }
    ctx.fillStyle="#354257";ctx.textAlign="left";ctx.textBaseline="top";
    ctx.font="700 12px system-ui,sans-serif";ctx.fillText(unit === "in" ? "INCHES · 1/16" : unit === "cm" ? "CENTIMETERS · 1 mm" : "MILLIMETERS", edge, tickEnd+7);
    for(const value of Math.abs(end-start)>0.00001 ? [start,end] : []) {
      const x = pos(value);ctx.strokeStyle="#104f9a";ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,breadth);ctx.stroke();
      ctx.fillStyle="#104f9a";ctx.beginPath();ctx.moveTo(x-5,0);ctx.lineTo(x+5,0);ctx.lineTo(x,8);ctx.fill();
    }
    readout(); updateStatus();
  }
  function eventValue(e) {
    const rect = canvas.getBoundingClientRect();
    // Clockwise rotation maps logical x to screen y, and logical y to
    // reversed screen x. Pointer distances remain in CSS pixels.
    const px = rotated
      ? (direction === "horizontal" ? e.clientY-rect.top : rect.right-e.clientX)
      : (direction === "horizontal" ? e.clientX-rect.left : e.clientY-rect.top);
    return clamp((px-edge)/scale,0,limit);
  }
  canvas.addEventListener("pointerdown", e => {
    if (e.button !== 0 || pinch()) return;
    e.preventDefault(); canvas.focus({preventScroll:true}); start = end = eventValue(e); drag=e.pointerId;
    canvas.setPointerCapture(e.pointerId); draw();
  });
  canvas.addEventListener("pointermove", e => { if(drag===e.pointerId){end=eventValue(e);draw();} });
  canvas.addEventListener("pointerup", e => {if(drag===e.pointerId){end=eventValue(e);drag=null;draw();}});
  canvas.addEventListener("pointercancel", e=>{if(drag===e.pointerId)drag=null;});
  canvas.addEventListener("keydown", e => {
    if (pinch()) return;
    if(e.key==="Escape"||e.key==="Delete"){start=end=0;draw();return;}
    const sign=["ArrowRight","ArrowDown"].includes(e.key)?1:["ArrowLeft","ArrowUp"].includes(e.key)?-1:0;
    if(!sign)return;e.preventDefault();const increment=unit==="in"?25.4/16:1;
    if(e.shiftKey)start=clamp(start+sign*increment,0,limit);else end=clamp(end+sign*increment,0,limit);draw();
  });
  for(const button of document.querySelectorAll("[data-unit]")) button.addEventListener("click",()=>{
    unit=button.dataset.unit;document.querySelectorAll("[data-unit]").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));draw();
  });
  for(const button of document.querySelectorAll("[data-direction]")) button.addEventListener("click",()=>{
    direction=button.dataset.direction;stage.dataset.direction=direction;document.querySelectorAll("[data-direction]").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));draw();
  });
  id("clear-ruler").addEventListener("click",()=>{start=end=0;draw();message("Measurement cleared.");});
  id("copy-ruler").addEventListener("click",async()=>{
    const text=[id("value-mm").textContent,id("value-cm").textContent,id("value-in").textContent].join(" / ")+(method==="estimate"?" (uncalibrated estimate)":method==="diagonal"?" (diagonal estimate)":"");
    try { await navigator.clipboard.writeText(text);message("Measurement copied."); } catch { message("Could not access clipboard. Select and copy the displayed values instead."); }
  });
  function syncFullscreen(){id("fullscreen-ruler").textContent=(document.fullscreenElement===workspace||expanded)?"Exit full screen":"Full screen";draw();}
  async function exitFull(){ if(document.fullscreenElement===workspace)await document.exitFullscreen(); if(expanded){expanded=false;workspace.classList.remove("ruler-expanded");document.body.style.overflow="";}syncFullscreen(); }
  function setRotated(value) {
    rotated=value;workspace.classList.toggle("ruler-rotated",value);
    document.body.style.overflow=value?"hidden":"";
    const button=id("rotate-ruler");button.setAttribute("aria-pressed",String(value));button.textContent=value?"Exit rotation":"Rotate 90°";
    if(value){rotatedFromPortrait=window.innerHeight>window.innerWidth;workspace.scrollTop=0;button.focus({preventScroll:true});}
    draw();
  }
  id("rotate-ruler").addEventListener("click",async()=>{
    if(rotated){setRotated(false);return;}
    await exitFull();setRotated(true);
  });
  id("fullscreen-ruler").addEventListener("click",async()=>{
    if(rotated)setRotated(false);
    if(document.fullscreenElement===workspace||expanded){await exitFull();return;}
    try{if(!workspace.requestFullscreen)throw Error("unsupported");await workspace.requestFullscreen();}
    catch{expanded=true;workspace.classList.add("ruler-expanded");document.body.style.overflow="hidden";}syncFullscreen();
  });
  document.addEventListener("fullscreenchange",syncFullscreen);
  document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(rotated)setRotated(false);else if(expanded)exitFull();}});
  id("focus-calibration").addEventListener("click",async()=>{if(rotated)setRotated(false);await exitFull();id("calibration").scrollIntoView({block:"start",behavior:"smooth"});id("reference-type").focus({preventScroll:true});});
  const refType=id("reference-type"), refInput=id("reference-px"), custom=id("reference-mm"), track=id("calibration-track"), bar=id("reference-bar");
  function referenceMM(){return Number(refType.value==="custom"?custom.value:refType.value);}
  function refMax(){return Math.max(10,track.clientWidth-2);}
  function updateReferenceBar(){
    const value=Number(refInput.value),mm=referenceMM();bar.style.width=value+"px";
    id("reference-warning").textContent= !Number.isFinite(mm)||mm<10||mm>300?"Enter a length from 10 to 300 mm.":value>=refMax()-1?"If your object does not fit, choose a shorter reference.":"Align both ends of the bar with the physical reference.";
  }
  function resetReferencePreview(){
    const max=refMax();refInput.max=String(max);refInput.value=String(clamp(referenceMM()*scale,10,max));updateReferenceBar();
  }
  refType.addEventListener("change",()=>{id("custom-reference").hidden=refType.value!=="custom";resetReferencePreview();});
  custom.addEventListener("input",resetReferencePreview);refInput.addEventListener("input",updateReferenceBar);
  for(const [name,delta] of [["ref-minus",-0.5],["ref-plus",0.5]]) id(name).addEventListener("click",()=>{refInput.value=String(clamp(Number(refInput.value)+delta,10,refMax()));updateReferenceBar();});
  id("save-reference").addEventListener("click",()=>{const mm=referenceMM();if(!Number.isFinite(mm)||mm<10||mm>300){message("Enter a reference length from 10 to 300 mm.");return;}saveCalibration(Number(refInput.value)/mm,"reference");});
  id("save-diagonal").addEventListener("click",()=>{
    const inches=Number(id("diagonal-in").value);
    if(!Number.isFinite(inches)||inches<2||inches>150){message("Enter a screen diagonal between 2 and 150 inches.");return;}
    saveCalibration(Math.hypot(screen.width,screen.height)/(inches*25.4),"diagonal");
  });
  id("reset-calibration").addEventListener("click",()=>{try{localStorage.removeItem(storageKey);}catch{}loadScale();resetReferencePreview();draw();message("Calibration reset to an estimated scale.");});
  function onDisplayChange(){
    if(rotated && (window.innerHeight>window.innerWidth)!==rotatedFromPortrait)setRotated(false);
    const changed=signature()!==displaySignature;
    if(changed){loadScale();resetReferencePreview();message("Display or zoom changed. Verify calibration before measuring.");}
    if(pinch()!==oldPinch){oldPinch=pinch();start=end=0;message(oldPinch?"Pinch zoom detected; return to the normal scale.":"Verify calibration before measuring.");}
    draw();
  }
  loadScale();resetReferencePreview();draw();
  new ResizeObserver(()=>{draw();const max=refMax();if(Number(refInput.max)!==max){refInput.max=String(max);updateReferenceBar();}}).observe(track);
  new ResizeObserver(draw).observe(canvas);
  window.addEventListener("resize",onDisplayChange);window.visualViewport?.addEventListener("resize",onDisplayChange);
  let dprQuery;
  function watchDpr(){dprQuery?.removeEventListener("change",watchDpr);dprQuery=matchMedia("(resolution: "+(window.devicePixelRatio||1)+"dppx)");dprQuery.addEventListener("change",watchDpr);onDisplayChange();}
  watchDpr();
})();
