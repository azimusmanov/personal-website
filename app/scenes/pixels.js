// Shared bits for the pixel scenes: dithered gradients, repeatable noise, and
// buildings with lit windows.
export const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const hash = (x, y) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
export const wrap = (v, n) => ((v % n) + n) % n;

const rgb = (c) => {
  const n = parseInt(c.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
};
const hex = (c) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;

// A gradient cut into n flat colors
export function bands(stops, n) {
  return Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1);
    let k = 0;
    while (k < stops.length - 2 && t > stops[k + 1][0]) k++;
    const [t0, c0] = stops[k];
    const [t1, c1] = stops[k + 1];
    const f = clamp((t - t0) / (t1 - t0 || 1), 0, 1);
    const to = rgb(c1);
    return hex(rgb(c0).map((v, j) => v + (to[j] - v) * f));
  });
}

export function sheet(w, h) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(w));
  canvas.height = Math.max(1, Math.round(h));
  const g = canvas.getContext("2d");
  return { canvas, g, rect: (color, x, y, rw = 1, rh = 1) => {
    g.fillStyle = color;
    g.fillRect(Math.round(x), Math.round(y), Math.round(rw), Math.round(rh));
  } };
}

// Fills rows y0 to y1 with a dithered gradient
export function gradient({ canvas, rect }, colors, y0, y1) {
  for (let y = y0; y < y1; y++) {
    const base = ((y - y0) / (y1 - y0)) * (colors.length - 1);
    for (let x = 0; x < canvas.width; x++) {
      rect(colors[clamp(Math.floor(base + BAYER[(y & 3) * 4 + (x & 3)]), 0, colors.length - 1)], x, y);
    }
  }
}

export function disc(g, cx, cy, r, color) {
  g.fillStyle = color;
  for (let y = -r; y <= r; y++) {
    const half = Math.round(Math.sqrt(r * r - y * y));
    g.fillRect(Math.round(cx) - half, Math.round(cy) + y, half * 2 + 1, 1);
  }
}

// A glass tower. `glass` runs dark to light, `edge` says where the roof and the
// sides are, and light falls from the right.
export function tower({ rect }, { x, w, top, base, glass, lit = 0.12, warm = ["#ffd27a", "#f0a95a"], floor = 4, bay = 3, slab, edge = () => [0, w, 0] }) {
  for (let y = top; y < base; y++) {
    for (let i = 0; i < w; i++) {
      const [left, right, roof] = edge(y - top, i);
      if (i < left || i >= right || y - top < roof) continue;
      const fy = (y - top) / (base - top);
      const fx = i / w;
      let color;
      if (slab && (y - top) % floor === 0) color = slab;
      else if (i % bay === 0) color = glass[0];
      else if (hash(Math.floor((x + i) / bay), Math.floor((y - top) / floor) + w) < lit) color = warm[(y + i) % 2];
      else {
        const v = (1 - fy) * (glass.length - 2) + fx * 1.4 - 0.4 + ((i + y * 2) % 29 < 3 ? 1 : 0);
        color = glass[clamp(Math.floor(v + BAYER[(y & 3) * 4 + (i & 3)] - 0.5), 0, glass.length - 1)];
      }
      rect(color, x + i, y);
    }
  }
}

export function cloud(seed, colors) {
  const w = 24 + Math.floor(hash(seed, 1) * 34);
  const h = 6 + Math.floor(hash(seed, 2) * 5);
  const s = sheet(w, h);
  const puffs = Array.from({ length: 4 }, (_, i) => {
    const r = 2 + hash(seed, i + 5) * (h - 3);
    return { x: 4 + hash(seed, i + 10) * (w - 8), y: h - r * 0.7, r };
  });
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (!puffs.some((p) => (x - p.x) ** 2 + ((y - p.y) * 1.6) ** 2 <= p.r * p.r)) continue;
      s.rect(colors[y / h > 0.75 ? 2 : y / h > 0.45 ? 1 : 0], x, y);
    }
  }
  return s.canvas;
}
