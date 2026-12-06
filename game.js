// GAME LOGIC: reads story.js and runs the book.
const $ = (id) => document.getElementById(id);
const art = $("art"), textEl = $("text"), choicesEl = $("choices"), nextBtn = $("next");
const hotEl = $("hotspots"), thoughtEl = $("thought"), flameEl = $("flame"), marker = $("marker");
const PRELOAD = ["closer.png", "corner.png"];
const state = { flame: 3, answers: {} };
const pick = (v) => (typeof v === "function" ? v(state.answers) : v);
const sceneIds = Object.keys(STORY.scenes);
let sound = null;
let ambient = null, ambientFile = null;
function preloadScene(id) {
  const s = STORY.scenes[id];
  if (s && typeof s.image === "string") new Image().src = "images/" + s.image;
}

function setFlame(delta) {
  state.flame = Math.max(1, Math.min(5, state.flame + delta));
  flameEl.style.setProperty("--size", state.flame / 3);
}

function playSound(file) {
  if (sound) { sound.pause(); sound = null; }
  if (!file) return;
  sound = new Audio("sounds/" + file);
  sound.play().catch(() => {}); // stays silent if the file is missing
}

function playAmbient(file) {
  if (file === undefined) return;      // scene doesn't mention it: keep playing
  if (file === ambientFile) return;    // same file: don't restart it
  if (ambient) { ambient.pause(); ambient = null; }
  ambientFile = file;
  if (!file) return;                   // null means stop
  ambient = new Audio("sounds/" + file);
  ambient.loop = true;
  ambient.volume = 0.6;                // 0 to 1, lower if it's too loud
  ambient.play().catch(() => {});
}

function drawProgress(id) {
  const i = sceneIds.indexOf(id);
  const p = STORY.scenes[id].progress ?? i / (sceneIds.length - 1); // 0 to 1
  marker.style.left = `calc(${p} * (100% - 4.5em))`;
}

function place(el, x, y, w, h) {
  el.style.left = x + "%"; el.style.top = y + "%";
  if (w) el.style.width = w + "%";
  if (h) el.style.height = h + "%";
}

function showScene(id) {
  const scene = STORY.scenes[id];
    $("closing").hidden = !scene.closing;
  art.hidden = false;
  art.src = "images/" + pick(scene.image);
  art.onerror = () => { art.hidden = true; };

 const hasText = Boolean(scene.text || scene.aside);
textEl.hidden = !hasText;
if (hasText) {
  textEl.textContent = scene.text || "";
  if (scene.aside) {
    const a = document.createElement("span");
    a.className = "aside"; a.textContent = scene.aside;
    textEl.appendChild(a);
  }
  const tp = scene.textPos || { x: 3, y: 4, w: 44 };
  place(textEl, tp.x, tp.y, tp.w);
}

  thoughtEl.hidden = true;
  playSound(scene.sound);
  playAmbient(scene.ambient);
  drawProgress(id);

  // tappable objects
  hotEl.innerHTML = "";
  let seen = 0;
  const need = scene.require || 0;
  const hots = pick(scene.hotspots) || [];
  hots.forEach((h) => {
    const b = document.createElement("button");
    b.className = "hot";
    b.setAttribute("aria-label", h.name);
    place(b, h.x, h.y, h.w, h.h);
    b.onclick = () => {
      const open = !thoughtEl.hidden && thoughtEl.textContent === h.text;
      thoughtEl.textContent = h.text;
      place(thoughtEl, h.at.x, h.at.y);
      thoughtEl.hidden = open;
      if (!b.classList.contains("seen")) {
        b.classList.add("seen"); seen++;
        if (seen >= need) {
  choicesEl.hidden = false;
  if (!scene.choices && !scene.end) nextBtn.hidden = false;
}
      }
    };
    hotEl.appendChild(b);
  });

  // choices or next arrow
  choicesEl.innerHTML = "";
  choicesEl.hidden = need > 0;
  nextBtn.hidden = true;
  if (scene.choices) {
    scene.choices.forEach((c) => {
      const b = document.createElement("button");
      b.className = "choice";
      b.textContent = c.label;
      b.onclick = () => {
        Object.assign(state.answers, c.set || {});
        showScene(c.next);
      };
      choicesEl.appendChild(b);
    });
  } else if (scene.end) {
    nextBtn.textContent = "Start again";
    nextBtn.onclick = () => location.reload();
    nextBtn.hidden = false;
  } else {
    nextBtn.textContent = "Next page";
    nextBtn.onclick = () => showScene(scene.next);
    nextBtn.hidden = need > 0;
  }

}

$("start").onclick = () => {
  $("title").hidden = true; // this click also lets the browser play sound
  showScene(STORY.start);
};

$("again").onclick = () => location.reload();

const imageCache = [];
function preload(file) {
  const i = new Image();
  i.src = "images/" + file;
  imageCache.push(i);   // keeps the download alive
}
window.addEventListener("load", () => {
  Object.values(STORY.scenes).forEach((s) => typeof s.image === "string" && preload(s.image));
  (typeof PRELOAD !== "undefined" ? PRELOAD : []).forEach(preload);
});