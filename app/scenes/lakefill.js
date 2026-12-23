import { BAYER, bands, clamp, cloud, disc, gradient, hash, sheet, tower, wrap } from "./pixels";

const SKY = bands([[0, "#2f7fcb"], [0.35, "#57a6e0"], [0.7, "#93cdee"], [1, "#d8f0f3"]], 16);
const WATER = bands([[0, "#a9e0e6"], [0.08, "#6cc0d8"], [0.35, "#3f9cc6"], [1, "#2674ab"]], 14);
const GLASS = ["#2a7896", "#3f97b3", "#66b7c9", "#94d6da", "#c5eeea", "#f2fdfa"];

// Chicago, down the shore: left edge, width, height, and a mast
const CHICAGO = [[0, 6, 6], [6, 5, 10], [12, 7, 21, 6], [19, 5, 12], [25, 6, 16], [31, 4, 10], [36, 8, 25, 6], [44, 5, 13], [50, 6, 8]];

function skyline() {
  const h = 32;
  const s = sheet(57, h);
  for (const [x, w, tall, mast] of CHICAGO) {
    s.rect("#7ba9cd", x, h - tall, w, tall);
    s.rect("#a3c8e2", x + w - 2, h - tall, 2, tall);
    if (mast) for (const dx of [1, w - 3]) s.rect("#7ba9cd", x + dx, h - tall - mast, 1, mast);
    for (let y = h - tall + 2; y < h - 1; y += 3) s.rect("#92bbd9", x + 1, y, w - 3, 1);
  }
  return s.canvas;
}

// The Global Hub: a long gridded wing, then rounded glass pods banded in white
function hub(w, h) {
  const s = sheet(w, h);
  const wing = Math.round(w * 0.4);
  const pod = Math.max(5, Math.round(h * 0.14));
  const wingTop = Math.round(h * 0.45);
  tower(s, { x: 0, w: wing, top: wingTop, base: h, glass: GLASS.slice(0, 4), lit: 0, floor: 4, bay: 4, slab: "#dcebf0" });
  s.rect("#ffffff", 0, wingTop - 1, wing, 1);
  const x0 = wing - 3;
  const wide = w - x0;
  for (let x = x0; x < w; x++) for (let y = h - pod; y < h; y++) s.rect((x - x0) % 4 === 0 ? "#3a7f99" : "#8fcfd8", x, y);
  s.rect("#ffffff", x0, h - pod - 1, wide, 1);
  for (const [at, size, top] of [[0.02, 0.4, 0.34], [0.58, 0.41, 0.22], [0.26, 0.42, 0.05]]) {
    const x = x0 + Math.round(wide * at);
    const pw = Math.round(wide * size);
    const y = Math.round((h - pod) * top);
    tower(s, { x, w: pw, top: y, base: h - pod, glass: GLASS, lit: 0, floor: 6, bay: 4, slab: "#ffffff", edge: (row) => (row < 2 ? [2 - row, pw - 2 + row, 0] : [0, pw, 0]) });
    s.rect("#ffffff", x - 1, y - 1, pw + 2, 1);
    s.rect("#b9cbd6", x - 1, y, pw + 2, 1);
  }
  return s.canvas;
}

const STONE = [["#7b8794", "#a0abb5", "#c3ccd2", "#e8edef"], ["#86868f", "#aaa9b0", "#cdcbcf", "#efeceb"]];
const PAINT = [["#5a36a0", "#7b52cc", "#a37fec", "#d3bcff"], ["#e0a21c", "#f6c338", "#ffdc6b", "#fff2b8"]];

// The shoreline boulders, now and then one painted by students
function boulder(s, cx, cy, rx, ry, tones, marked) {
  for (let y = -ry; y <= ry * 0.7; y++) {
    for (let x = -rx; x <= rx; x++) {
      if ((x / rx) ** 2 + (y / ry) ** 2 > 1) continue;
      const v = 1.8 - (y / ry) * 1.5 - (x / rx) * 0.8;
      s.rect(tones[clamp(Math.floor(v + BAYER[(y & 3) * 4 + (x & 3)] * 0.6 - 0.2), 0, 3)], cx + x, cy + y);
    }
  }
  if (marked) ["1001", "1101", "1011", "1001"].forEach((row, j) => [...row].forEach((on, i) => on === "1" && s.rect("#fff", cx - 2 + i, cy - 2 + j)));
}

function sailboat(flip) {
  const s = sheet(19, 23);
  if (flip) s.g.translate(19, 0), s.g.scale(-1, 1);
  for (let y = 0; y < 17; y++) {
    const main = Math.round(y * 0.52);
    const jib = Math.round(Math.max(0, y - 4) * 0.45);
    s.rect("#ffffff", 9 - main, y + 1, main, 1);
    s.rect("#d5e6ef", 9 - Math.ceil(main * 0.35), y + 1, Math.ceil(main * 0.35), 1);
    s.rect("#eaf4f8", 11, y + 1, jib, 1);
  }
  s.rect("#5b6b7c", 10, 0, 1, 19);
  s.rect("#ffffff", 1, 19, 17, 1);
  s.rect("#e34a4a", 2, 20, 15, 1);
  s.rect("#b83440", 3, 21, 12, 1);
  return s.canvas;
}

const GOOSE = ["......kk.", ".....kwko", ".....kk..", ".....kk..", ".bbbbbk..", "wbbbbbb..", ".wbbbb...", "...o.o..."];
const FEATHERS = { k: "#26282c", w: "#ffffff", b: "#8b7765", o: "#e8963a" };

// A clear day on the Lakefill, looking down the lake to Chicago. `house` is
// where the station stands: its sign's top edge, its ground, and its left side.
export function lakefill(W, H, house) {
  const narrow = house.left < 12;
  const horizon = Math.round(house.top - (narrow ? 5 : 3));
  const shore = Math.round(narrow ? house.ground - 14 : horizon + (H - horizon) * 0.56);
  const city = skyline();
  const cityX = Math.round(narrow ? W * 0.08 : house.left * 0.55);
  const hubW = Math.round(narrow ? W * 0.62 : clamp(W * 0.46, 90, 150));
  const hubH = Math.round(narrow ? hubW * 0.44 : clamp(hubW * 0.36, 30, horizon * 0.72));
  const hubX = Math.round(W - hubW - (narrow ? 1 : W * 0.025));
  const landX = hubX - 10;
  const building = hub(hubW, hubH);
  const sun = narrow ? { x: W * 0.2, y: horizon * 0.42, r: 8 } : { x: house.left * 0.62, y: horizon * 0.33, r: 11 };

  // What never moves is drawn once.
  const back = sheet(W, H);
  gradient(back, SKY, 0, horizon);
  gradient(back, WATER, horizon, H);
  back.g.drawImage(city, cityX, horizon - city.height);
  const front = sheet(W, H);
  for (let x = landX; x < W; x++) {
    const tree = Math.round((5 + 2.5 * Math.sin(x * 0.33) + 1.5 * Math.sin(x * 0.8 + 2)) * Math.min(1, (x - landX) / 6));
    front.rect("#3f8f5c", x, horizon - tree, 1, tree);
    front.rect("#6bb573", x, horizon - tree, 1, 2);
  }
  front.g.drawImage(building, hubX, horizon - hubH);
  front.rect("#7cc06f", landX, horizon - 1, W - landX, 1);
  front.rect("#d9d3c4", landX, horizon, W - landX, 1);

  const G = shore - 10;
  const ground = sheet(W, H - G);
  const depth = H - shore;
  const grass = bands([[0, "#86c96b"], [1, "#559f56"]], 5);
  const path = Math.round(depth * 0.5) + 10;
  for (let y = 10; y < path; y++) for (let x = 0; x < W; x++) ground.rect(grass[clamp(Math.floor(((y - 10) / (path - 10)) * 4 + BAYER[(y & 3) * 4 + (x & 3)]), 0, 4)], x, y);
  for (let i = 0; i < W / 9; i++) ground.rect(["#ffffff", "#ffe27a", "#c7a5ff"][i % 3], hash(i, 21) * W, 15 + hash(i, 22) * (path - 18), 1, 1);
  ground.rect("#f3f1ea", 0, path, W, 1);
  ground.rect("#dcdad3", 0, path + 1, W, H);
  for (let x = 6; x < W; x += 22) ground.rect("#c6c4be", x, path + 1, 1, H);
  for (let x = -3, i = 0; x < W + 6; i++) {
    const rx = 5 + Math.floor(hash(i, 31) * 5);
    const paint = i % 6 === 1;
    boulder(ground, x + rx, 9 + (i % 2), rx, 5 + Math.floor(hash(i, 34) * 2), paint ? PAINT[(i / 6) & 1] : STONE[i % 2], paint);
    x += rx * 1.7;
  }

  const clouds = Array.from({ length: Math.ceil(W / 75) + 1 }, (_, i) => ({
    image: cloud(i + 3, ["#ffffff", "#f2f9fc", "#c9e3ef"]), x: (i + hash(i, 41) * 0.6) * 75, y: horizon * (0.06 + hash(i, 42) * 0.36), speed: 0.8 + hash(i, 43) * 0.6,
  }));
  const boats = narrow ? [] : [
    { image: sailboat(false), x: house.left * 0.4, y: horizon + (shore - horizon) * 0.22, speed: 1.1, bob: 0 },
    { image: sailboat(true), x: W - house.left * 0.55, y: horizon + (shore - horizon) * 0.38, speed: -1.3, bob: 2 },
  ];
  const goose = sheet(9, 8);
  GOOSE.forEach((row, y) => [...row].forEach((c, x) => FEATHERS[c] && goose.rect(FEATHERS[c], x, y)));

  return (g, t) => {
    g.drawImage(back.canvas, 0, 0);
    disc(g, sun.x, sun.y, Math.round(sun.r * 2.3 + Math.sin(t * 0.8)), "rgba(255,247,190,0.16)");
    disc(g, sun.x, sun.y, Math.round(sun.r * 1.6 + Math.sin(t * 0.8) * 0.6), "rgba(255,243,170,0.26)");
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2 + t * 0.06;
      g.fillStyle = "rgba(255,246,190,0.6)";
      for (let d = sun.r + 3; d < sun.r * (k % 2 ? 1.6 : 1.9); d++) g.fillRect(Math.round(sun.x + Math.cos(a) * d), Math.round(sun.y + Math.sin(a) * d), 1, 1);
    }
    disc(g, sun.x, sun.y, sun.r, "#ffd23f");
    disc(g, sun.x, sun.y - 1, sun.r - 2, "#ffe066");
    disc(g, sun.x - sun.r * 0.25, sun.y - sun.r * 0.3, Math.round(sun.r * 0.45), "#fff3ad");
    for (const c of clouds) g.drawImage(c.image, Math.round(wrap(c.x + t * c.speed, W + 70) - 65), Math.round(c.y));
    g.drawImage(front.canvas, 0, 0);

    g.fillStyle = "#ffffff";
    for (let i = 0; i < 3; i++) {
      const x = Math.round(wrap(t * (4 + i) + i * 41 + W * 0.12, W + 20) - 10);
      const y = Math.round(horizon * (0.5 + i * 0.09) + Math.sin(t * 0.8 + i) * 2);
      const up = Math.floor(t * 4 + i) % 2;
      g.fillRect(x - 2, y - up, 2, 1);
      g.fillRect(x, y, 1, 1);
      g.fillRect(x + 1, y - up, 2, 1);
    }

    // The hub, upside down and wobbling, then the chop on the water
    const deep = Math.min(Math.round(hubH * 0.7), shore - horizon - 6);
    for (let row = 1; row < deep; row++) {
      if ((row + Math.floor(t * 3)) % 5 === 4) continue;
      g.globalAlpha = 0.3 * (1 - row / deep);
      g.drawImage(building, 0, clamp(hubH - 1 - Math.round(row * 1.2), 0, hubH - 1), hubW, 1, hubX + Math.round(Math.sin(row * 0.55 + t * 1.8)), horizon + row, hubW, 1);
    }
    g.globalAlpha = 1;
    for (let i = 0; i < W / 5; i++) {
      const f = hash(i, 9);
      const on = Math.sin(t * 1.5 + i * 2.1);
      g.fillStyle = `rgba(255,255,255,${0.22 + 0.4 * Math.max(0, on)})`;
      g.fillRect(Math.round(wrap(hash(i, 61) * W + Math.sin(t * 0.4 + i) * 3, W)), horizon + 2 + Math.floor(f * (shore - horizon - 8)), 2 + (i % 3) + Math.round(f * 2), 1);
    }
    for (const b of boats) {
      const x = Math.round(wrap(b.x + t * b.speed + 20, W + 40) - 20);
      const y = Math.round(b.y + Math.sin(t * 1.3 + b.bob) * 0.8);
      g.fillStyle = "rgba(255,255,255,0.32)";
      for (let i = 0; i < 6; i++) g.fillRect(x + 4 + Math.round(Math.sin(t * 2 + i)) + i, y + 23 + i, 11 - i * 1.6, 1);
      g.drawImage(b.image, x, y);
    }

    g.drawImage(ground.canvas, 0, G);
    for (let i = 0; i < 3; i++) {
      const x = Math.round(wrap(t * 2.2 + i * 13 + (narrow ? 2 : house.left * 0.2), W + 12) - 10);
      g.drawImage(goose.canvas, x, G + path - 8 - (Math.floor(t * 3 + i) % 2) - (i % 2) * 2);
    }
  };
}
