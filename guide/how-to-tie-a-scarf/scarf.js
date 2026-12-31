// Lesson controls for the scarf and knot guides. The 3D code (about 155 to 180 KB compressed) loads only when someone presses play.
const $ = (id) => document.getElementById("scarf-" + id);
const root = $("3d"), stage = $("stage"), poster = $("poster"), time = $("time");
const lessons = JSON.parse($("data").textContent);
const picker = root.querySelectorAll("[data-style]"), swatches = root.querySelectorAll("[data-color]");
let lesson = lessons[0], color = lesson.color, model = null, turn = 0, shown = -2, started = false, still = false, stillStep = -1;

const status = (text) => { $("status").textContent = text; $("status").hidden = !text; };
const reveal = (on) => { for (const id of ["panel", "view", "full"]) $(id).hidden = !on; };

function describe(step) {
  if (step === shown) return;
  shown = step;
  $("name").textContent = lesson.name;
  const head = document.createElement("strong"), s = lesson.steps[step];
  head.textContent = s ? `Step ${step + 1} of ${lesson.steps.length}: ${s.h}.` : `${lesson.level} · ${lesson.kind} · ${lesson.steps.length} steps.`;
  $("step").replaceChildren(head, " " + (s ? s.p : started ? "Press play to watch it from the start." : "Press play, then turn the model with your finger or mouse."));
}

function showPoster(step = -1) {
  const base = lesson.img || "/assets/img/scarf-" + lesson.id;
  poster.srcset = step < 0 ? `${base}-480.webp 480w, ${base}-1200.webp 1200w` : "";
  poster.src = step < 0 ? base + "-1200.webp" : lesson.pics ? `${lesson.pics}-${step + 1}-1200.webp` : `${base}-${step + 1}.webp`;
  poster.alt = step < 0 ? lesson.alt : `${lesson.name}, step ${step + 1}: ${lesson.steps[step].h}`;
  stage.classList.toggle("still", step >= 0 && !lesson.pics);
}

function paint() {
  swatches.forEach((b) => b.setAttribute("aria-pressed", b.dataset.color === color));
}

function update() {
  if (!model) return;
  const s = model.player.getSnapshot(), at = Math.min(s.time, s.duration), step = s.preview ? -1 : s.step;
  time.max = s.duration;
  time.value = at;
  time.setAttribute("aria-valuetext", `${Math.round(at)} of ${Math.round(s.duration)} seconds`);
  $("play").textContent = s.playing ? "Pause" : at >= s.duration && !s.preview ? "Play again" : "Play";
  $("loop").setAttribute("aria-pressed", s.loop);
  $("prev").disabled = s.preview || s.step === 0;
  $("next").disabled = !s.preview && s.step === lesson.steps.length - 1;
  if (stage.classList.contains("live")) status(!s.preview && at > s.ready ? "Preparing the motion…" : "");
  describe(step);
}

function stop() {
  model?.dispose();
  model = null;
  stage.querySelector("canvas")?.remove();
  stage.classList.remove("live");
}

// No WebGL or no connection: the same lesson as pictures.
function useStills() {
  stop();
  still = true;
  $("start").hidden = true;
  $("panel").hidden = false;
  for (const id of ["view", "full", "play", "loop", "time"]) $(id).hidden = true;
  if ($("colors")) $("colors").hidden = true;
  $("speed").parentElement.hidden = true;
  status("3D isn’t available here, so these are pictures.");
  stillTo(0);
}
function stillTo(step) {
  stillStep = Math.max(0, Math.min(lesson.steps.length - 1, step));
  showPoster(stillStep);
  describe(stillStep);
  $("prev").disabled = stillStep === 0;
  $("next").disabled = stillStep === lesson.steps.length - 1;
}

async function open(play) {
  const mine = ++turn;
  stop();
  started = true;
  $("start").hidden = true;
  status("Loading 3D…");
  try {
    const { mount } = await import(lesson.module || "./scarf-3d.js?v=1");
    await new Promise((done) => setTimeout(done, 30)); // let the picture paint before the first heavy step
    if (mine !== turn) return;
    const canvas = document.createElement("canvas");
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", `3D model of the ${lesson.name.toLowerCase()}. Drag to turn it.`);
    canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); if (mine === turn) useStills(); });
    stage.prepend(canvas);
    const made = await mount(canvas, lesson.id, color, {
      draw() {
        if (mine !== turn) return;
        stage.classList.add("live");
        reveal(true);
        status("");
        model.player.setSpeed(Number($("speed").value));
        if (play) model.player.play();
        update();
      },
      change: update,
      fail() { if (mine === turn) useStills(); }
    });
    if (mine !== turn) return made.dispose();
    model = made;
    touch();
    paint();
  } catch (error) {
    console.warn("3D lesson:", error);
    if (mine === turn) useStills();
  }
}

// Swiping up or down over the model scrolls the page; swiping sideways turns the model.
function touch() {
  const canvas = stage.querySelector("canvas");
  if (canvas) canvas.style.touchAction = root.classList.contains("full") ? "none" : "pan-y";
}

function choose(id, play) {
  lesson = lessons.find((l) => l.id === id);
  color = lesson.color;
  shown = -2;
  picker.forEach((b) => b.setAttribute("aria-pressed", b.dataset.style === id));
  showPoster();
  if (still) return stillTo(0);
  describe(-1);
  if (started || play) open(play);
}

function full(on) {
  root.classList.toggle("full", on);
  document.documentElement.style.overflow = on ? "hidden" : "";
  $("full").setAttribute("aria-pressed", on);
  $("full").setAttribute("aria-label", on ? "Close full screen" : "Full screen");
  touch();
}

const go = (delta) => {
  if (still) return stillTo(stillStep + delta);
  model?.player.pause();
  model?.player.stepBy(delta);
};

$("start").hidden = false;
const bring = () => root.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
$("start").addEventListener("click", () => { open(true); if (matchMedia("(max-width: 760px)").matches) bring(); });
$("play").addEventListener("click", () => model?.player.togglePlay());
$("prev").addEventListener("click", () => go(-1));
$("next").addEventListener("click", () => go(1));
$("loop").addEventListener("click", () => model?.player.toggleLoop());
$("speed").addEventListener("change", (e) => model?.player.setSpeed(Number(e.target.value)));
time.addEventListener("input", () => { model?.player.pause(); model?.player.seek(time.valueAsNumber); });
$("in").addEventListener("click", () => model?.zoom(1.2));
$("out").addEventListener("click", () => model?.zoom(1 / 1.2));
$("reset").addEventListener("click", () => model?.reset());
$("full").addEventListener("click", () => full(!root.classList.contains("full")));
picker.forEach((b) => b.addEventListener("click", () => choose(b.dataset.style, started)));
swatches.forEach((b) => b.addEventListener("click", () => { color = b.dataset.color; model?.setColor(color); paint(); }));
document.querySelectorAll("[data-open]").forEach((b) => {
  b.hidden = false;
  b.addEventListener("click", () => {
    choose(b.dataset.open, true);
    bring();
  });
});
// The mouse wheel scrolls the page unless the lesson fills the screen or Ctrl is held.
stage.addEventListener("wheel", (e) => { if (!e.ctrlKey && !root.classList.contains("full")) e.stopPropagation(); }, { capture: true, passive: true });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && root.classList.contains("full")) full(false); });
document.addEventListener("visibilitychange", () => { if (document.hidden) model?.player.pause(); });
