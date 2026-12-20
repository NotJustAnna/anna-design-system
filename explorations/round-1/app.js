// anna · variations · switcher and small live behaviours

const VARIANTS = [
  {
    id: "harvest", num: "01", name: "Harvest",
    desc: "Windows 10 Metro, nearly verbatim, moved into autumn. Dark charcoal ground, flat saturated tiles, thin lowercase type and tight 6px gaps. The most faithful to the original.",
    judge: ["Do light (300) lowercase headings feel like you?", "Saturation: rich enough, or too heavy?", "Tight Metro gaps vs. more air"],
    swatches: ["pumpkin", "crimson", "mustard", "olive", "plum", "pine", "rust"],
    fonts: { display: "Segoe UI Variable · 300", body: "Segoe UI Variable", mono: "Cascadia Code" },
  },
  {
    id: "paper", num: "02", name: "Paper",
    desc: "Metro's grid with an autumn magazine laid over it. A warm paper ground, an expressive serif for display and Inter for UI. Italic serif labels replace lowercase sans.",
    judge: ["Serif display: signature, or too soft for Metro?", "Light mode as your default?", "Italic labels on tiles"],
    swatches: ["brick", "saffron", "moss", "mulberry", "deep teal", "persimmon", "walnut"],
    fonts: { display: "Fraunces · 400–600", body: "Inter", mono: "JetBrains Mono" },
  },
  {
    id: "ember", num: "03", name: "Ember",
    desc: "The most “2026”. Near-black with a 1px hairline grid, hot autumn neons and mono labels. Tiles are dark until hovered, then flood with color. Technical and graphic.",
    judge: ["Outlined/dark tiles vs. full-color tiles", "Mono uppercase labels: too techy?", "Neon autumn: still feel like autumn?"],
    swatches: ["ember", "amber", "chili", "lichen", "heather", "verdigris", "bone"],
    fonts: { display: "Space Grotesk · 500", body: "Space Grotesk", mono: "JetBrains Mono" },
  },
  {
    id: "orchard", num: "04", name: "Orchard",
    desc: "Muted, earthy autumn: still colorful, but calm. A chunky, characterful grotesk, generous spacing and big 14px gaps. Hard offset shadows on hover nod to neo-brutalism.",
    judge: ["Muted vs. saturated: which is more “you”?", "Heavy display weight", "Offset shadows on hover: keep or cut?"],
    swatches: ["clay", "sage", "ochre", "dusty rose", "heather", "fog teal", "bark"],
    fonts: { display: "Bricolage Grotesque · 750", body: "Bricolage Grotesque", mono: "JetBrains Mono" },
  },
  {
    id: "dusk", num: "05", name: "Dusk",
    desc: "The acrylic test. You were leaning against glass, so this one shows it on purpose: translucent, blurred tiles over a slowly shifting dusk field. Still square, still flat edges.",
    judge: ["Gut check: does acrylic belong at all?", "Maybe only for overlays (menus, toasts)?", "Ultra-thin lowercase display"],
    swatches: ["sunset", "wine", "honey", "olive", "aubergine", "spruce", "terracotta"],
    fonts: { display: "Sora · 200–250", body: "Sora", mono: "JetBrains Mono" },
  },
];

const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// ---------- switcher ----------
const switcher = $("#switcher");
VARIANTS.forEach((v, i) => {
  const b = document.createElement("button");
  b.dataset.id = v.id;
  b.innerHTML = `${i + 1}<span>${v.name.toLowerCase()}</span>`;
  b.addEventListener("click", () => setVariant(v.id));
  switcher.append(b);
});

function toHex(color) {
  // computed custom properties come back as authored; normalise to #RRGGBB when possible
  const c = color.trim();
  if (c.startsWith("#")) return c.toUpperCase();
  return c;
}

function readableOn(hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return "#fff";
  const n = parseInt(hex.slice(1), 16);
  const lum = [n >> 16, (n >> 8) & 255, n & 255]
    .map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; })
    .reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
  return lum > 0.22 ? "#1A1410" : "#FFFFFF";
}

function renderSwatches(v) {
  const cs = getComputedStyle(root);
  $("#swatches").innerHTML = v.swatches.map((name, i) => {
    const val = toHex(cs.getPropertyValue(`--c${i + 1}`));
    const on = cs.getPropertyValue(`--on-c${i + 1}`).trim();
    return `<div class="swatch" style="--sw:${val};--sw-fg:${on}"><span class="swatch-name">${name}</span><span class="swatch-hex">${val}</span></div>`;
  }).join("");

  const base = [["bg", "--bg"], ["surface", "--surface"], ["surface 2", "--surface-2"], ["line", "--line"], ["muted", "--muted"], ["text", "--text"]];
  $("#swatches-base").innerHTML = base.map(([name, prop]) => {
    const val = toHex(cs.getPropertyValue(prop));
    return `<div class="swatch" style="--sw:${val};--sw-fg:${readableOn(val)}"><span class="swatch-name">${name}</span><span class="swatch-hex">${val}</span></div>`;
  }).join("");
}

function setVariant(id) {
  const v = VARIANTS.find(x => x.id === id) || VARIANTS[0];
  root.dataset.variant = v.id;
  $("#v-num").textContent = v.num;
  $("#v-num-2").textContent = v.num;
  $("#v-name").textContent = v.name;
  $("#v-desc").textContent = v.desc;
  $("#v-judge").innerHTML = v.judge.map(j => `<li>${j}</li>`).join("");
  $$(".type-meta[data-font]").forEach(el => el.dataset.family = v.fonts[el.dataset.font]);
  $$("#switcher button").forEach(b => b.classList.toggle("is-active", b.dataset.id === v.id));
  document.title = `anna · ${v.num} ${v.name}`;
  if (location.hash.slice(1) !== v.id) history.replaceState(null, "", "#" + v.id);
  renderSwatches(v);
}

function step(d) {
  const i = VARIANTS.findIndex(v => v.id === root.dataset.variant);
  setVariant(VARIANTS[(i + d + VARIANTS.length) % VARIANTS.length].id);
}

document.addEventListener("keydown", e => {
  if (e.target.matches("input, textarea")) return;
  if (e.key >= "1" && e.key <= "5") setVariant(VARIANTS[+e.key - 1].id);
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});
window.addEventListener("hashchange", () => setVariant(location.hash.slice(1)));

// ---------- clock ----------
function tick() {
  const d = new Date();
  const hm = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
  $$("[data-clock], [data-clock-short]").forEach(el => el.textContent = hm);
  $$("[data-day]").forEach(el => el.textContent = d.toLocaleDateString("en", { weekday: "long" }).toLowerCase());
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
  setInterval(() => {
    i = (i + 1) % n;
    track.style.transform = `translateY(${-100 * i}%)`;
  }, 3800);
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

// ---------- go ----------
setVariant(location.hash.slice(1) || "harvest");
