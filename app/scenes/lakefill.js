import { BAYER, bands, clamp, cloud, disc, gradient, hash, sheet, tower, wrap } from "./pixels";

const SKY = bands([[0, "#0b0f2c"], [0.25, "#1f1b56"], [0.48, "#48297c"], [0.66, "#8c3d86"], [0.8, "#d25b7c"], [0.91, "#f6946c"], [1, "#ffd28c"]], 26);
const WATER = bands([[0, "#e98a78"], [0.06, "#a2558a"], [0.2, "#583a86"], [0.5, "#2a2a66"], [1, "#121a42"]], 20);
const GLASS = ["#1a2350", "#2c3f7c", "#4a66a8", "#7f95cf", "#c2b4e2", "#ffd9c4"];

// Chicago, a long way down the shore: left edge, width, height, and a mast
const CHICAGO = [[0, 4, 5], [4, 3, 8], [7, 5, 6], [12, 4, 11], [16, 3, 7], [19, 6, 22, 7], [25, 3, 10], [28, 4, 14], [32, 3, 9], [35, 5, 17, 5], [40, 3, 12], [43, 4, 8], [47, 3, 13], [50, 6, 25, 6], [56, 3, 11], [59, 5, 8], [64, 4, 12], [68, 5, 6], [73, 6, 4]];

function skyline(scale) {
  const h = Math.round(34 * scale);
  const s = sheet(80 * scale, h);
  for (const [x, w, tall, mast] of CHICAGO) {
    const top = h - Math.round(tall * scale);
    s.rect("#5a3270", x * scale, top, Math.ceil(w * scale), h - top);
    s.rect("#8a4a80", x * scale, top, 1, h - top);
    if (mast) {
      s.rect("#5a3270", (x + w * 0.3) * scale, top - mast * scale, 1, mast * scale);
      s.rect("#5a3270", (x + w * 0.65) * scale, top - mast * scale, 1, mast * scale);
    }
    for (let y = top + 2; y < h - 1; y += 2) {
      for (let i = 1; i < w * scale - 1; i += 2) if (hash(x + i, y) < 0.3) s.rect("#ffcf8a", x * scale + i, y);
    }
  }
  return s.canvas;
}

// The Global Hub: a long gridded wing, then rounded glass pods banded in white
function hub(w, h) {
  const s = sheet(w, h);
  const wing = Math.round(w * 0.42);
  const pod = Math.max(5, Math.round(h * 0.15));
  const wingTop = Math.round(h * 0.42);
  tower(s, { x: 0, w: wing, top: wingTop, base: h, glass: GLASS.slice(0, 4), lit: 0.24, floor: 3, slab: "#8f8fc0" });
  s.rect("#e6dcf0", 0, wingTop - 1, wing, 1);
  const x0 = wing - 3;
  const wide = w - x0;
  for (let x = x0; x < w; x++) {
    for (let y = h - pod; y < h; y++) s.rect((x - x0) % 3 === 0 ? "#1a2350" : hash(x, 1) < 0.7 ? (y % 2 ? "#ffd27a" : "#f0a95a") : "#2c3f7c", x, y);
  }
  s.rect("#f1e8f4", x0, h - pod - 1, wide, 1);
  for (const [at, size, top] of [[0.02, 0.4, 0.34], [0.58, 0.41, 0.24], [0.26, 0.42, 0.06]]) {
    const x = x0 + Math.round(wide * at);
    const pw = Math.round(wide * size);
    const y = Math.round((h - pod) * top);
    tower(s, { x, w: pw, top: y, base: h - pod, glass: GLASS, lit: 0.13, floor: 6, slab: "#f1e8f4", edge: (row) => (row < 2 ? [2 - row, pw - 2 + row, 0] : [0, pw, 0]) });
    s.rect("#fff3ec", x - 1, y - 1, pw + 2, 1);
  }
  return s.canvas;
}

const STONE = [["#2b2946", "#4a4568", "#79708f", "#b79fa8"], ["#30294c", "#554a72", "#8b7c9c", "#d0b2b0"]];
const PAINT = [["#3a1c66", "#5b2ea0", "#8757d6", "#c9a4ff"], ["#0c4a5c", "#13809a", "#3fb8c9", "#aef0ec"], ["#7a1f4c", "#b8386f", "#e8659a", "#ffbdd2"], ["#8a5a12", "#c98a1c", "#f3bf45", "#ffeaa6"]];

// The shoreline boulders, some of them painted by students
function boulder(s, cx, cy, rx, ry, tones, marked) {
  for (let y = -ry; y <= ry * 0.7; y++) {
    for (let x = -rx; x <= rx; x++) {
      const d = (x / rx) ** 2 + (y / ry) ** 2;
      if (d > 1 - hash(cx + x, 3) * 0.12) continue;
      const v = 1.7 - (y / ry) * 1.5 - (x / rx) * 0.7;
      s.rect(tones[clamp(Math.floor(v + BAYER[(y & 3) * 4 + (x & 3)] - 0.4), 0, 3)], cx + x, cy + y);
    }
  }
  if (marked && rx > 5) {
    const N = ["1001", "1101", "1011", "1001"];
    N.forEach((row, j) => [...row].forEach((on, i) => on === "1" && s.rect("#fff4ff", cx - 2 + i, cy - 2 + j)));
  }
}

function sailboat(flip) {
  const s = sheet(17, 21);
  for (let y = 0; y < 15; y++) {
    const main = Math.round(y * 0.52);
    const jib = Math.round(Math.max(0, y - 4) * 0.42);
    s.rect("#fff1e4", 8 - main, y + 1, main, 1);
    s.rect("#e2b8c8", 8 - Math.ceil(main * 0.4), y + 1, Math.ceil(main * 0.4), 1);
    s.rect("#ffd9c0", 10, y + 1, jib, 1);
  }
  s.rect("#2a1c44", 9, 0, 1, 17);
  s.rect("#f6efff", 1, 17, 15, 1);
  s.rect("#a78bd8", 2, 18, 13, 1);
  s.rect("#4b3480", 3, 19, 11, 1);
  s.rect("#ff8a5c", 6, 15, 2, 2);
  s.rect("#2a1c44", 6, 14, 1, 1);
  if (!flip) return s.canvas;
  const f = sheet(17, 21);
  f.g.translate(17, 0);
  f.g.scale(-1, 1);
  f.g.drawImage(s.canvas, 0, 0);
  return f.canvas;
}

// Sunrise from the Lakefill, looking down the lake to Chicago. `sign` is where
// the station sign hangs, so what matters lands beside it, or above it on a phone.
export function lakefill(W, H, sign) {
  const narrow = sign.left < 40;
  const shore = Math.round(narrow ? sign.top + (H - sign.top) * 0.55 : H * 0.76);
  const horizon = Math.round(narrow ? sign.top - 13 : H * 0.53);
  const side = narrow ? W : sign.left;
  const city = skyline(narrow ? 0.85 : clamp(side / 85, 0.8, 1.7));
  const cityX = Math.round(narrow ? W * 0.13 : side * 0.24);
  const sun = { x: Math.round(narrow ? W * 0.29 : side * 0.2), y: horizon - (narrow ? 14 : 6), r: narrow ? 11 : clamp(Math.round(side * 0.13), 9, 18) };
  const hubW = Math.round(narrow ? W * 0.44 : clamp(side * 1.75, 90, 230));
  const hubH = Math.round(hubW * 0.36);
  const hubX = Math.round(narrow ? W * 0.84 - hubW : W - hubW - side * 0.05);
  const landX = hubX - 14;
  const building = hub(hubW, hubH);

  // What never moves is drawn once.
  const back = sheet(W, H);
  gradient(back, SKY, 0, horizon);
  gradient(back, WATER, horizon, H);
  const front = sheet(W, H);

  for (let x = landX; x < W; x++) {
    const tree = Math.round(4 + 2.5 * Math.sin(x * 0.23) + 2 * Math.sin(x * 0.61 + 2) + hash(x, 4) * 1.5) * Math.min(1, (x - landX) / 6);
    front.rect("#33245c", x, horizon - 1 - tree, 1, tree);
    front.rect("#5c3a78", x, horizon - 1 - tree, 1, 1);
  }
  front.g.drawImage(building, hubX, horizon - hubH - 1);
  front.rect("#4b3a6a", landX, horizon - 2, W - landX, 1);
  front.rect("#c98f8f", landX, horizon - 1, W - landX, 1);
  for (let x = landX; x < W; x++) front.rect(hash(x, 7) < 0.5 ? "#4a4568" : "#79708f", x, horizon, 1, 1 + (hash(x, 8) < 0.4));

  const ground = sheet(W, H - shore + 14);
  const G = shore - 14;
  const grass = bands([[0, "#3d5a4c"], [0.35, "#2c4244"], [1, "#1a2434"]], 8);
  for (let y = 14; y < H - G; y++) {
    for (let x = 0; x < W; x++) ground.rect(grass[clamp(Math.floor(((y - 14) / (H - shore)) * 7 + BAYER[(y & 3) * 4 + (x & 3)]), 0, 7)], x, y);
  }
  for (let x = 0; x < W; x += 1) if (hash(x, 21) < 0.35) ground.rect("#567a5c", x, 14 + Math.floor(hash(x, 22) * (H - shore)), 1, 2);
  // The path, with its joints
  const path = Math.round((H - shore) * 0.62) + 14;
  ground.rect("#8b7f9a", 0, path, W, 1);
  for (let y = path + 1; y < H - G; y++) for (let x = 0; x < W; x++) ground.rect((x + (y - path) * 2) % 34 === 0 ? "#3d3854" : BAYER[(y & 3) * 4 + (x & 3)] < 0.3 ? "#5f5874" : "#544d6a", x, y);
  for (let x = -4, i = 0; x < W + 8; i++) {
    const rx = 5 + Math.floor(hash(i, 31) * 7);
    const paint = hash(i, 32) < 0.36;
    boulder(ground, x + rx, 12 + Math.floor(hash(i, 33) * 4), rx, 4 + Math.floor(hash(i, 34) * 4), paint ? PAINT[i % 4] : STONE[i % 2], paint && hash(i, 35) < 0.6);
    x += rx * 1.5;
  }

  const clouds = Array.from({ length: Math.ceil(W / 80) + 1 }, (_, i) => ({
    image: cloud(i + 3, ["#ffd9cf", "#e08aa6", "#8f4f92"]), x: hash(i, 41) * W, y: horizon * (0.14 + hash(i, 42) * 0.46), speed: 0.7 + hash(i, 43),
  }));
  const stars = Array.from({ length: Math.round(W / 7) }, (_, i) => [Math.floor(hash(i, 51) * W), Math.floor(hash(i, 52) * horizon * 0.55), hash(i, 53) * 6]);
  const boats = [
    { image: sailboat(false), x: narrow ? W * 0.27 : side * 0.62, y: horizon + (narrow ? -11 : (shore - horizon) * 0.42), speed: narrow ? 0.8 : 1.3, bob: 0 },
    { image: sailboat(true), x: W - side * 0.6, y: horizon + (shore - horizon) * 0.6, speed: -1.7, bob: 2 },
  ].slice(0, narrow ? 1 : 2);

  return (g, t) => {
    g.drawImage(back.canvas, 0, 0);
    for (const [x, y, phase] of stars) {
      const shine = Math.sin(t * 1.4 + phase);
      g.fillStyle = shine > 0.94 ? "#fff" : `rgba(230,220,255,${0.35 + 0.25 * shine})`;
      g.fillRect(x, y, 1, 1);
      if (shine > 0.94 && phase > 4) g.fillRect(x - 1, y, 3, 1), g.fillRect(x, y - 1, 1, 3);
    }
    // One shooting star now and then
    const dash = (t % 17) - 6;
    if (dash > 0 && dash < 0.9) {
      for (let i = 0; i < 12; i++) {
        g.fillStyle = `rgba(255,240,230,${(1 - i / 12) * (1 - dash)})`;
        g.fillRect(Math.round(W * 0.92 - dash * 70 + i), Math.round(6 + dash * 26 - i * 0.4), 1, 1);
      }
    }

    const glow = Math.sin(t * 0.8) * 1.2;
    disc(g, sun.x, sun.y, Math.round(sun.r * 2.6 + glow * 1.5), "rgba(255,190,140,0.10)");
    disc(g, sun.x, sun.y, Math.round(sun.r * 1.8 + glow), "rgba(255,200,140,0.15)");
    disc(g, sun.x, sun.y, sun.r, "#ffb75c");
    disc(g, sun.x, sun.y - 1, sun.r - 2, "#ffd274");
    disc(g, sun.x - sun.r * 0.25, sun.y - sun.r * 0.35, Math.round(sun.r * 0.45), "#fff0b0");
    for (const c of clouds) g.drawImage(c.image, Math.round(wrap(c.x + t * c.speed, W + 70) - 65), Math.round(c.y));
    g.drawImage(city, cityX, horizon - city.height);
    // The sun is low enough to dip into the lake.
    g.drawImage(back.canvas, 0, horizon, W, shore - horizon, 0, horizon, W, shore - horizon);
    g.drawImage(front.canvas, 0, 0);

    g.fillStyle = "#2a1c44";
    for (let i = 0; i < 3; i++) {
      const x = Math.round(wrap(t * (4 + i) + i * 37 + W * 0.7, W + 20) - 10);
      const y = Math.round(horizon * (0.42 + i * 0.07) + Math.sin(t * 0.8 + i) * 3);
      const up = Math.floor(t * 4 + i) % 2;
      g.fillRect(x - 1, y - up, 1, 1);
      g.fillRect(x, y, 1, 1);
      g.fillRect(x + 1, y - up, 1, 1);
    }

    // The hub, upside down and wobbling
    const deep = Math.min(Math.round(hubH * 0.8), shore - horizon - 2);
    for (let row = 1; row < deep; row++) {
      if ((row + Math.floor(t * 3)) % 5 === 4) continue;
      g.globalAlpha = 0.34 * (1 - row / deep);
      g.drawImage(building, 0, clamp(hubH - 1 - Math.round(row * 1.15), 0, hubH - 1), hubW, 1, hubX + Math.round(Math.sin(row * 0.55 + t * 1.8) * (0.5 + row * 0.04)), horizon + 1 + row, hubW, 1);
    }
    g.globalAlpha = 1;
    // Sun on the water, then the chop
    for (let k = 0; k < 46; k++) {
      const d = Math.floor(hash(k, 3) * (shore - horizon) * 0.8);
      const x = sun.x + (hash(k, Math.floor(t * 2.2 + k)) - 0.5) * (sun.r * 1.6 + d * 0.7);
      g.fillStyle = `rgba(255,214,140,${0.9 - (d / (shore - horizon)) * 0.75})`;
      g.fillRect(Math.round(x), horizon + d, 2 + (k % 3), 1);
    }
    for (let i = 0; i < W / 7; i++) {
      const f = hash(i, 9);
      g.fillStyle = f < 0.4 ? "rgba(255,190,190,0.4)" : "rgba(190,180,255,0.28)";
      g.fillRect(Math.round(wrap(hash(i, 61) * W + Math.sin(t * 0.5 + i) * 3, W)), horizon + 2 + Math.floor(f * f * (shore - horizon - 4)), 2 + (i % 4), 1);
    }

    for (const b of boats) {
      const x = Math.round(wrap(b.x + t * b.speed + 20, W + 40) - 20);
      const y = Math.round(b.y + Math.sin(t * 1.3 + b.bob) * 0.8);
      g.globalAlpha = 0.22;
      g.fillStyle = "#fff1e4";
      for (let i = 0; i < 9; i++) g.fillRect(x + 4 + Math.round(Math.sin(t * 2 + i)) + (i >> 2), y + 21 + i, 8 - i * 0.6, 1);
      g.globalAlpha = 1;
      g.drawImage(b.image, x, y);
    }

    g.drawImage(ground.canvas, 0, G);
    // Water lapping at the rocks, and a few fireflies over the grass
    for (let x = 0; x < W; x += 3) {
      if (hash(x, Math.floor(t * 1.6)) < 0.3) {
        g.fillStyle = "rgba(255,235,240,0.55)";
        g.fillRect(x, shore - 5 + Math.round(Math.sin(x + t)), 2, 1);
      }
    }
    for (let i = 0; i < W / 26; i++) {
      const on = Math.sin(t * 1.7 + i * 2.4);
      if (on < 0.2) continue;
      g.fillStyle = `rgba(255,232,140,${on})`;
      g.fillRect(Math.round(hash(i, 71) * W + Math.sin(t * 0.4 + i) * 5), Math.round(shore + 3 + hash(i, 72) * (H - shore) * 0.5 + Math.cos(t * 0.6 + i) * 3), 1, 1);
    }
  };
}
