import { BAYER, bands, clamp, cloud, disc, gradient, hash, sheet, tower, wrap } from "./pixels";

const SKY = bands([[0, "#0a1030"], [0.3, "#1c2160"], [0.55, "#472c80"], [0.75, "#94407f"], [0.9, "#e6736e"], [1, "#ffc07c"]], 22);
const BLUE = ["#16204c", "#22387a", "#3a62ac", "#6f9ad2", "#a9cbee", "#ffe0cc"];
const TEAL = ["#122a4a", "#1c4a72", "#2f7a9c", "#62b0c2", "#a6e0da", "#ffe6cc"];
const DARK = ["#141534", "#262a58", "#3e4684", "#6670b4", "#9a96d2", "#ffcdb8"];
const STONE = ["#3a2d52", "#5c4a70", "#8c7288", "#b8968f", "#dcb89e", "#ffdfb8"];

function midtown(w, base) {
  const s = sheet(w, base);
  for (let x = 0, i = 0; x < w; i++) {
    const bw = 7 + Math.floor(hash(i, 2) * 11);
    const top = Math.round(base * (0.5 + hash(i, 3) * 0.32));
    s.rect("#352a68", x, top, bw, base - top);
    s.rect("#5a3d80", x + bw - 1, top, 1, base - top);
    for (let y = top + 2; y < base; y += 3) for (let k = 1; k < bw - 1; k += 2) if (hash(x + k, y) < 0.24) s.rect("#e8a878", x + k, y);
    x += bw + (hash(i, 4) < 0.3 ? 2 : 0);
  }
  // The Empire State Building
  const x = Math.round(w * 0.36);
  for (const [dx, bw, top] of [[0, 20, 0.44], [3, 14, 0.3], [6, 8, 0.21], [8, 4, 0.15]]) {
    s.rect("#43347a", x + dx, base * top, bw, base);
    s.rect("#7a5490", x + dx + bw - 1, base * top, 1, base);
    for (let y = Math.round(base * top) + 2; y < base; y += 3) for (let k = 1; k < bw - 1; k += 2) if (hash(k + 5, y) < 0.34) s.rect("#ffc98a", x + dx + k, y);
  }
  s.rect("#c9a4ff", x + 6, base * 0.21, 8, 2);
  s.rect("#c9a4ff", x + 8, base * 0.15, 4, 2);
  s.rect("#8a68b0", x + 10, base * 0.03, 1, base * 0.13);
  return s.canvas;
}

// The Vessel: copper landings on zigzag stairs, wider the higher it goes
function vessel(h) {
  const levels = 8;
  const step = Math.max(4, Math.round(h / levels));
  const tall = step * levels;
  const wide = Math.round(tall * 0.98);
  const s = sheet(wide, tall + 1);
  const half = (y) => (wide / 2) * (0.42 + 0.58 * (1 - y / tall) ** 0.8);
  for (let y = 0; y < tall; y++) {
    const r = Math.round(half(y));
    const k = y % step;
    for (let i = -r; i < r; i++) {
      const f = i / r;
      const bay = Math.floor((Math.asin(clamp(f, -1, 1)) / Math.PI + 0.5) * 10 + (Math.floor(y / step) % 2) / 2);
      const slope = Math.abs(((Math.asin(clamp(f, -1, 1)) / Math.PI + 0.5) * 10 + (Math.floor(y / step) % 2) / 2) - bay - 0.5) * 2;
      const rail = k === 0;
      const stair = Math.abs(slope * (step - 1) - k) < 0.9;
      const shade = 2.6 + f * 1.5 + BAYER[(y & 3) * 4 + (i & 3)] * 0.9;
      const copper = ["#5a2434", "#8a3a34", "#c4603c", "#ee9152", "#ffc488", "#ffe6bc"];
      s.rect(rail ? copper[clamp(Math.floor(shade + 0.8), 0, 5)] : stair ? copper[clamp(Math.floor(shade), 0, 5)] : k === step - 1 ? "#4a2038" : hash(i, y) < 0.08 ? "#ffd27a" : "#2c1836", wide / 2 + i, y);
    }
  }
  return s.canvas;
}

function yards(w, base) {
  const s = sheet(w, base);
  const at = {};
  const H = (f) => Math.round(base * f);
  let x = 6;
  // 55 Hudson Yards
  tower(s, { x, w: 30, top: H(0.34), base, glass: DARK, lit: 0.2, floor: 4, bay: 4, slab: "#4a4a80" });
  s.rect("#8f86c4", x, H(0.34) - 1, 30, 1);
  x += 42;
  // 35: stone, stepping in as it goes up
  tower(s, { x, w: 34, top: H(0.12), base, glass: STONE, lit: 0.18, floor: 4, bay: 3, edge: (row) => {
    const inset = row < H(0.15) ? 8 : row < H(0.4) ? 4 : 0;
    return [inset, 34 - inset, 0];
  } });
  s.rect("#fff0cc", x + 4, H(0.12) + H(0.15), 4, 1);
  s.rect("#fff0cc", x + 26, H(0.12) + H(0.15), 4, 1);
  s.rect("#fff0cc", x + 8, H(0.12) - 1, 18, 1);
  x += 46;
  // 30, with the Edge sticking out near the top
  const deck = H(0.2);
  const big = 40;
  tower(s, { x, w: big, top: H(0.02), base, glass: BLUE, lit: 0.12, floor: 5, bay: 3, edge: (row, i) => [clamp(9 - row * 0.09, 0, 9), big - clamp(5 - row * 0.05, 0, 5), (big - i) * 0.42] });
  for (let i = 0; i < 15; i++) s.rect(i < 13 ? "#c9d8f4" : "#fff4e0", x + 6 - i, deck, 1, 1), s.rect("#4a5a94", x + 6 - i, deck + 1, 1, Math.max(0, Math.round((14 - i) * 0.45)));
  s.rect("#fff4e0", x - 8, deck - 2, 15, 1);
  at.edge = { x: x - 8, y: deck - 2 };
  x += 50;
  // The Shed, a quilted shell on wheels
  const shed = H(0.66);
  for (let y = shed; y < base; y++) {
    for (let i = 0; i < 44; i++) {
      if (y - shed < 4 && (i < 4 - (y - shed) || i >= 40 + (y - shed))) continue;
      const seam = (i + y) % 9 === 0 || (i - y + 900) % 9 === 0;
      s.rect(seam ? "#8a78b8" : BAYER[(y & 3) * 4 + (i & 3)] > (y - shed) / (base - shed) ? "#f4e6ff" : "#d2b8ee", x + i, y);
    }
  }
  x += 52;
  at.vessel = x + 22;
  const v = vessel(H(0.42));
  s.g.drawImage(v, x + 22 - Math.round(v.width / 2), base - v.height);
  x += 58;
  // 15: four glass cylinders bundled into one
  for (const [dx, top] of [[0, 0.17], [22, 0.17], [10, 0.1]]) tower(s, { x: x + dx, w: 17, top: H(top), base, glass: TEAL, lit: 0.14, floor: 4, bay: 4, edge: (row, i) => [0, 17, (Math.abs(i - 8) / 8) ** 2 * 5] });
  x += 50;
  // 10, leaning the other way
  tower(s, { x, w: 36, top: H(0.16), base, glass: BLUE, lit: 0.22, floor: 4, bay: 3, edge: (row, i) => [0, 36, i * 0.5] });
  x += 46;
  tower(s, { x, w: 26, top: H(0.42), base, glass: STONE, lit: 0.22, floor: 4, bay: 4 });
  x += 32;
  tower(s, { x, w: 24, top: H(0.3), base, glass: DARK, lit: 0.24, floor: 4, bay: 3 });
  at.width = x + 24;
  return { canvas: s.canvas, ...at };
}

// The High Line's rail and planting, with trees and lamps
function park(w, h) {
  const s = sheet(w, h);
  for (let i = 0; i < w / 17; i++) {
    const x = i * 17 + Math.floor(hash(i, 81) * 9);
    const r = 4 + Math.floor(hash(i, 82) * 4);
    const y = h - 8 - r;
    if (hash(i, 83) < 0.3) {
      s.rect("#1a1636", x, h - 17, 1, 12);
      s.rect("rgba(255,214,150,0.3)", x - 2, h - 20, 5, 4);
      s.rect("#fff0c0", x - 1, h - 19, 3, 2);
      continue;
    }
    s.rect("#1c1536", x, y, 1, r + 6);
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      if (dx * dx + dy * dy > r * r * (0.75 + hash(x + dx, dy) * 0.35)) continue;
      s.rect(["#2a2350", "#4a3270", "#7a4684", "#c46a86"][clamp(Math.floor(1.4 + dx / r - dy / r + BAYER[(dy & 3) * 4 + (dx & 3)] - 0.4), 0, 3)], x + dx, y + dy);
    }
  }
  s.rect("#191534", 0, h - 5, w, 5);
  s.rect("#6a5a94", 0, h - 6, w, 1);
  for (let x = 0; x < w; x += 5) s.rect("#3a3064", x, h - 5, 1, 3);
  for (let x = 0; x < w; x++) if (hash(x, 91) < 0.35) s.rect(hash(x, 92) < 0.3 ? "#e88aa0" : "#3f5a5c", x, h - 6 - Math.floor(hash(x, 93) * 3), 1, 3);
  return s.canvas;
}

const loop = (g, image, width, offset, y) => {
  for (let x = -Math.round(wrap(offset, width)); x < g.canvas.width; x += width) g.drawImage(image, x, y);
};

// Hudson Yards at dusk from a moving train: nearer things go by faster.
export function hudsonYards(W, H, { floor }) {
  const base = Math.round(floor);
  const back = sheet(W, H);
  gradient(back, SKY, 0, base);
  back.rect("#120f28", 0, base, W, H - base);
  const farW = Math.max(W, 420);
  const far = midtown(farW, base);
  const main = yards(480, base);
  const mainW = Math.max(W, main.width + 10);
  const nearW = Math.max(W, 380);
  const near = park(nearW, 34);
  const start = main.vessel - W * (W < 220 ? 0.72 : 0.62);
  const clouds = [0, 1, 2, 3].map((i) => ({ image: cloud(i + 20, ["#ffb9a8", "#b0608e", "#5a3a82"]), x: hash(i, 5) * (W + 60), y: base * (0.05 + 0.13 * i) }));

  return (g, t) => {
    g.drawImage(back.canvas, 0, 0);
    for (let i = 0; i < W / 9; i++) {
      g.fillStyle = `rgba(235,225,255,${0.35 + 0.35 * Math.sin(t * 1.5 + i * 1.9)})`;
      g.fillRect(Math.floor(hash(i, 1) * W), Math.floor(hash(i, 2) * base * 0.5), 1, 1);
    }
    for (const c of clouds) g.drawImage(c.image, Math.round(wrap(c.x - t * 1.2, W + 60) - 60), Math.round(c.y));
    loop(g, far, farW, t * 2.2 + 30, 0);
    const shift = start + t * 7;
    loop(g, main.canvas, mainW, shift, 0);
    // People up on the Edge taking pictures
    const ex = wrap(main.edge.x - shift, mainW);
    if (Math.sin(t * 2.3) > 0.9) disc(g, ex + 3, main.edge.y, 1, "#fff");
    // Aircraft lights
    if (t % 1.6 < 0.8) g.fillStyle = "#ff5a5a", g.fillRect(Math.round(wrap(main.edge.x + 45 - shift, mainW)), 3, 1, 1);
    loop(g, near, nearW, t * 22, base - 34 + 3);
    g.fillStyle = "rgba(10,8,26,0.72)";
    const post = wrap(-t * 95, 640) - 40;
    g.fillRect(Math.round(post), 0, 5, base);
    g.fillStyle = "rgba(150,130,200,0.35)";
    g.fillRect(Math.round(post) + 5, 0, 1, base);
  };
}
