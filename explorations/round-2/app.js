// anna · round 2 · review controls and small live behaviours

const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const PALETTES = {
  neon:    { label: "Neon",    names: ["Ember", "Amber", "Chili", "Lichen", "Heather", "Verdigris"] },
  bright:  { label: "Bright",  names: ["Ember", "Amber", "Chili", "Lichen", "Heather", "Verdigris"] },
  rich:    { label: "Rich",    names: ["Pumpkin", "Mustard", "Paprika", "Moss", "Berry", "Teal"] },
  natural: { label: "Natural", names: ["Terracotta", "Ochre", "Madder", "Sage", "Mauve", "Patina"] },
};
const PALETTE_KEYS = Object.keys(PALETTES);

// ---------- state: mode / palette, kept in the URL hash ----------
const defaults = {
  mode: matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark",
  palette: "bright",
};
const fromHash = Object.fromEntries(new URLSearchParams(location.hash.slice(1)));
const state = {
  mode: ["dark", "light"].includes(fromHash.mode) ? fromHash.mode : defaults.mode,
  palette: PALETTE_KEYS.includes(fromHash.palette) ? fromHash.palette : defaults.palette,
};

function apply() {
  root.dataset.mode = state.mode;
  root.dataset.palette = state.palette;
  $$("[data-control]").forEach(group => {
    $$("button", group).forEach(b => b.classList.toggle("is-active", b.dataset.value === state[group.dataset.control]));
  });
  $$('.type-meta[data-font]').forEach(el => {
    el.dataset.family = { display: "Sora · 250 / 400", body: "Sora · 400", mono: "JetBrains Mono" }[el.dataset.font];
  });
  history.replaceState(null, "", "#" + new URLSearchParams(state));
  renderSwatches();
  renderPalettes();
}

function set(key, value) { state[key] = value; apply(); }

$$("[data-control]").forEach(group => {
  $$("button", group).forEach(b => b.addEventListener("click", () => set(group.dataset.control, b.dataset.value)));
});
$("[data-mode-toggle]").addEventListener("click", () => set("mode", state.mode === "dark" ? "light" : "dark"));

document.addEventListener("keydown", e => {
  if (e.target.matches("input, textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (k === "d") set("mode", state.mode === "dark" ? "light" : "dark");
  if (k >= "1" && k <= "4") set("palette", PALETTE_KEYS[+k - 1]);
});

// ---------- swatches: vivid hue + its ink in the current mode ----------
function readableOn(hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return "#fff";
  const n = parseInt(hex.slice(1), 16);
  const lum = [n >> 16, (n >> 8) & 255, n & 255]
    .map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; })
    .reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
  return lum > 0.22 ? "#1A1411" : "#FFFFFF";
}

function renderSwatches() {
  const cs = getComputedStyle(root);
  const v = p => cs.getPropertyValue(p).trim().toUpperCase();
  const hues = PALETTES[state.palette].names.map((name, i) => ({ name, fill: v(`--c${i + 1}`), ink: v(`--ink-c${i + 1}`) }));
  hues.push({ name: state.mode === "dark" ? "Bone" : "Char", fill: v("--c7"), ink: v("--ink-c7") });
  $("#swatches").innerHTML = hues.map(h => `
    <div class="swatch-pair">
      <div class="swatch" style="--sw:${h.fill};--sw-fg:${readableOn(h.fill)}"><span class="swatch-name">${h.name}</span><span class="swatch-hex">${h.fill}</span></div>
      <div class="swatch-ink" style="--sw-ink:${h.ink}"><b>Aa</b><span>ink ${h.ink}</span></div>
    </div>`).join("");

  const base = [["Background", "--bg"], ["Surface", "--surface"], ["Surface 2", "--surface-2"], ["Line", "--line"], ["Muted", "--muted"], ["Text", "--text"]];
  $("#swatches-base").innerHTML = base.map(([name, prop]) => {
    const val = v(prop);
    return `<div class="swatch" style="--sw:${val};--sw-fg:${readableOn(val)}"><span class="swatch-name">${name}</span><span class="swatch-hex">${val}</span></div>`;
  }).join("");
}

// ---------- all three palettes, stacked for comparison ----------
function renderPalettes() {
  $("#palettes").innerHTML = PALETTE_KEYS.map(key => `
    <button class="palette-row ${key === state.palette ? "is-active" : ""}" data-palette="${key}" data-mode="${state.mode}" data-pick="${key}" aria-label="Use ${PALETTES[key].label} palette">
      <span class="palette-row-name">${PALETTES[key].label}</span>
      ${PALETTES[key].names.map((n, i) => `<span class="palette-chip" style="--c:var(--c${i + 1});--on:var(--on-c${i + 1})">${n}</span>`).join("")}
    </button>`).join("");
  $$("[data-pick]").forEach(b => b.addEventListener("click", () => set("palette", b.dataset.pick)));
}

// ---------- side-by-side mode panes ----------
const paneHTML = `
  <div class="mode-tiles">
    <article class="tile c1 solid"><div class="tile-body"><p class="tile-sub tile-dim">Today</p><p class="tile-big">14:00</p><p class="tile-sub">Design crit · Studio 2</p></div></article>
    <article class="tile c6"><div class="tile-body"><p class="tile-sub tile-dim">Portfolio visits</p><p class="tile-big">1,284</p><svg class="spark" viewBox="0 0 100 28" preserveAspectRatio="none"><polyline points="0,22 12,18 24,20 36,12 48,15 60,8 72,11 84,5 100,3"/></svg></div></article>
    <article class="tile c2"><div class="tile-body tile-center"><svg class="ic"><use href="#i-mail"/></svg></div><span class="tile-label">Mail</span></article>
    <article class="tile c5"><div class="tile-body tile-center"><svg class="ic"><use href="#i-music"/></svg></div><span class="tile-label">Music</span></article>
    <article class="tile c4"><div class="tile-body tile-center"><svg class="ic"><use href="#i-folder"/></svg></div><span class="tile-label">Files</span></article>
  </div>
  <div class="stack-row">
    <button class="btn btn-primary">Publish</button>
    <button class="btn btn-secondary">Save draft</button>
    <button class="btn btn-ghost">Cancel</button>
  </div>
  <div class="stack-row">
    <input class="input" type="text" value="Autumn identity" aria-label="Project name">
    <label class="toggle"><input type="checkbox" checked><span class="toggle-track"><span class="toggle-thumb"></span></span><span>Live tiles</span></label>
  </div>
  <div class="stack-row">
    <span class="tag tag-c1">Branding</span><span class="tag tag-c3">Print</span><span class="tag tag-c4">Web</span><span class="tag tag-c6">Motion</span>
    <span class="status"><i class="status-dot ok"></i>Live</span>
  </div>`;
$$(".mode-pane").forEach(p => p.insertAdjacentHTML("beforeend", paneHTML));

// ---------- clock ----------
function tick() {
  const d = new Date();
  const hm = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
  $$("[data-clock], [data-clock-short]").forEach(el => el.textContent = hm);
  $$("[data-day]").forEach(el => el.textContent = d.toLocaleDateString("en", { weekday: "long" }));
  $$("[data-date]").forEach(el => el.textContent = d.toLocaleDateString("en", { month: "long", day: "numeric" }));
  $$("[data-daynum]").forEach(el => el.textContent = d.getDate());
}
tick();
setInterval(tick, 15000);

// ---------- live tile peek ----------
$$("[data-peek]").forEach(peek => {
  const track = $(".peek-track", peek);
  const n = track.children.length;
  let i = 0;
  setInterval(() => { i = (i + 1) % n; track.style.transform = `translateY(${-100 * i}%)`; }, 3800);
});

// ---------- pivot ----------
$$("[data-pivot]").forEach(pivot => {
  const panels = $$(".pivot-panel", pivot.parentElement);
  $$(".pivot-tab", pivot).forEach(tab => tab.addEventListener("click", () => {
    $$(".pivot-tab", pivot).forEach(t => t.classList.toggle("is-active", t === tab));
    panels.forEach((p, i) => p.classList.toggle("is-active", i === +tab.dataset.panel));
  }));
});

// ---------- range ----------
const range = $("#gap-range");
const updateRange = () => {
  $("#gap-out").textContent = range.value;
  range.style.setProperty("--fill", `${(range.value / range.max) * 100}%`);
};
range.addEventListener("input", updateRange);
updateRange();

apply();
