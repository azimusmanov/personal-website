import { BAYER, bands, clamp, cloud, gradient, hash, sheet, tower, wrap } from "./pixels";

const SKY = bands([[0, "#3c8dd6"], [0.45, "#74b7e8"], [0.8, "#b2dcf2"], [1, "#e2f3f6"]], 14);
const BLUE = ["#2f69a4", "#4585c0", "#68a5d8", "#97c8ec", "#c9e6f7", "#f4fbff"];
const TEAL = ["#2b7f93", "#419bab", "#68bbc4", "#98d8da", "#caf0ec", "#f4fffc"];
const STONE = ["#a08872", "#c0a68c", "#d8c2a8", "#e9d9c3", "#f6ecdc", "#ffffff"];
const STEEL = ["#4e6179", "#6a7f98", "#8ea2b8", "#b3c4d4", "#d7e2eb", "#f7fbfd"];
const COPPER = ["#7a3826", "#a8502f", "#d27640", "#ec9d5f", "#ffc998", "#fff0da"];
const SHINE = { lit: 0 };

// Midtown in the haze, with the Empire State Building
function midtown(w, base) {
  const s = sheet(w, base);
  for (let x = 0, i = 0; x < w; i++) {
    const bw = 12 + Math.floor(hash(i, 2) * 14);
    const top = Math.round(base * (0.52 + hash(i, 3) * 0.26));
    s.rect("#a3cae4", x, top, bw, base - top);
    s.rect("#bcdaed", x + bw - 3, top, 3, base - top);
    x += bw;
  }
  const x = Math.round(w * 0.3);
  for (const [dx, bw, top] of [[0, 24, 0.46], [4, 16, 0.3], [8, 8, 0.2]]) {
    s.rect("#8fbbda", x + dx, base * top, bw, base);
    s.rect("#adcfe6", x + dx + bw - 3, base * top, 3, base);
  }
  s.rect("#8fbbda", x + 11, base * 0.02, 2, base * 0.2);
  return s.canvas;
}

// The Vessel: copper landings on zigzag stairs, wider the higher it goes
function vessel(h) {
  const levels = 6;
  const step = Math.max(5, Math.round(h / levels));
  const tall = step * levels;
  const wide = Math.round(tall * 1.06);
  const s = sheet(wide, tall);
  for (let y = 0; y < tall; y++) {
    const r = Math.round((wide / 2) * (0.44 + 0.56 * (1 - y / tall) ** 0.8));
    const k = y % step;
    const odd = Math.floor(y / step) % 2;
    for (let i = -r; i < r; i++) {
      const around = (Math.asin(clamp(i / r, -1, 1)) / Math.PI + 0.5) * 8 + odd / 2;
      const slope = Math.abs(around - Math.floor(around) - 0.5) * 2;
      const shade = clamp(Math.floor(2.3 + (i / r) * 1.5 + BAYER[(y & 3) * 4 + (i & 3)] * 0.7), 0, 5);
      const color = k < 2 ? COPPER[Math.min(5, shade + 1 - k)] : Math.abs(slope * (step - 2) + 1 - k) < 1.1 ? COPPER[shade] : "#74463f";
      s.rect(color, wide / 2 + i, y);
    }
  }
  return s.canvas;
}

function yards(base) {
  const s = sheet(420, base);
  const Y = (f) => Math.round(base * f);
  let x = 4;
  // 35: stone, stepping in as it goes up
  tower(s, { x, w: 42, top: Y(0.06), base, glass: STONE, ...SHINE, floor: 5, bay: 4, edge: (row) => {
    const inset = row < Y(0.2) ? 9 : row < Y(0.5) ? 4 : 0;
    return [inset, 42 - inset, 0];
  } });
  x += 64;
  // 30, with the Edge sticking out
  const deck = Y(0.24);
  tower(s, { x, w: 48, top: 0, base, glass: BLUE, ...SHINE, floor: 6, bay: 4, edge: (row, i) => [clamp(8 - row * 0.1, 0, 8), 48, (48 - i) * 0.3 - 4] });
  for (let i = 0; i < 17; i++) s.rect("#5f7894", x + 6 - i, deck + 1, 1, Math.max(1, Math.round((16 - i) * 0.5)));
  s.rect("#ffffff", x - 11, deck, 18, 1);
  s.rect("rgba(255,255,255,0.55)", x - 11, deck - 3, 17, 3);
  x += 56;
  // The Shed, a quilted shell on wheels
  const shed = Y(0.56);
  for (let y = shed; y < base; y++) {
    for (let i = 0; i < 54; i++) {
      const row = y - shed;
      if (row < 4 && (i < 4 - row || i >= 50 + row)) continue;
      const seam = (i + y) % 12 === 0 || (i - y + 960) % 12 === 0;
      s.rect(seam ? "#a9bccd" : BAYER[(y & 3) * 4 + (i & 3)] > row / (base - shed) ? "#ffffff" : "#e3edf4", x + i, y);
    }
  }
  x += 62;
  const v = vessel(Y(0.6));
  s.g.drawImage(v, x, base - v.height);
  const middle = x + v.width / 2;
  x += v.width + 10;
  // 15: glass cylinders bundled into one
  for (const [dx, top] of [[0, 0.1], [28, 0.1], [13, 0.01]]) tower(s, { x: x + dx, w: 22, top: Y(top), base, glass: TEAL, ...SHINE, floor: 6, bay: 5, edge: (row, i) => [0, 22, (Math.abs(i - 10.5) / 10.5) ** 2 * 6] });
  x += 60;
  // 10, leaning the other way
  tower(s, { x, w: 44, top: Y(0.05), base, glass: STEEL, ...SHINE, floor: 6, bay: 4, edge: (row, i) => [0, 44, i * 0.4] });
  return { canvas: s.canvas, middle, width: x + 44 + 14 };
}

// Trees and hedges along the park
function park(w, h) {
  const s = sheet(w, h);
  for (let i = 0; i < w / 34; i++) {
    const x = i * 34 + 8 + Math.floor(hash(i, 81) * 14);
    const r = 6 + Math.floor(hash(i, 82) * 3);
    const y = h - 9 - r;
    s.rect("#7a5a44", x, y, 2, r + 6);
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      if (dx * dx + dy * dy > r * r * (0.85 + hash(x + dx, dy) * 0.2)) continue;
      s.rect(["#3c8a55", "#58a963", "#80c872", "#b2e58c"][clamp(Math.floor(1.5 + dx / r - dy / r + BAYER[(dy & 3) * 4 + (dx & 3)] - 0.5), 0, 3)], x + dx, y + dy);
    }
  }
  s.rect("#58a963", 0, h - 5, w, 5);
  s.rect("#8dd07c", 0, h - 5, w, 1);
  for (let x = 0; x < w; x += 7) s.rect(["#ffffff", "#ffd45c", "#f58db5"][(x / 7) % 3], x + Math.floor(hash(x, 91) * 5), h - 4 + (x % 2), 1, 1);
  return s.canvas;
}

const loop = (g, image, width, offset, y) => {
  for (let x = -Math.round(wrap(offset, width)); x < g.canvas.width; x += width) g.drawImage(image, x, y);
};

// Hudson Yards on a clear day from a moving train: nearer things go by faster.
export function hudsonYards(W, H, { floor }) {
  const base = Math.round(floor);
  const back = sheet(W, H);
  gradient(back, SKY, 0, base);
  const farW = Math.max(W, 330);
  const far = midtown(farW, base);
  const main = yards(base);
  const mainW = Math.max(W, main.width);
  const nearW = Math.max(W, 306);
  const near = park(nearW, 28);
  const start = main.middle - W * (W < 200 ? 0.6 : 0.64);
  const clouds = [0, 1, 2, 3].map((i) => ({ image: cloud(i + 20, ["#ffffff", "#f4fafd", "#cde4f1"]), x: ((i + hash(i, 5) * 0.5) * (W + 60)) / 4, y: base * (0.04 + 0.1 * i) }));

  return (g, t) => {
    g.drawImage(back.canvas, 0, 0);
    for (const c of clouds) g.drawImage(c.image, Math.round(wrap(c.x - t * 1.2, W + 60) - 60), Math.round(c.y));
    loop(g, far, farW, t * 1.8 + 20, 0);
    loop(g, main.canvas, mainW, start + t * 5, 0);
    loop(g, near, nearW, t * 14 + 9, base - 27);
  };
}
