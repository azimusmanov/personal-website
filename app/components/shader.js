export const SCENES = 5; // home, work, outside of tech, projects, contact

export const vertex = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;

// Everything is measured in CSS pixels with y pointing down, like the page.
// Red comes in from the left and blue from the right, over black, and each page
// has its own quiet pattern in the margins.
export const fragment = `
precision highp float;

uniform vec2 uSize;
uniform float uScale;
uniform float uTime;
uniform vec2 uPointer;
uniform float uScene[${SCENES}];

const vec3 RED = vec3(0.85, 0.14, 0.26);
const vec3 BLUE = vec3(0.16, 0.34, 0.95);
const vec3 PURPLE = vec3(0.46, 0.30, 0.86);

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

vec3 across(float x) {
  return mix(mix(RED, PURPLE, smoothstep(0.05, 0.5, x)), BLUE, smoothstep(0.5, 0.95, x));
}

float zero(vec2 f) {
  return smoothstep(1.2, 0.5, abs(length(f / vec2(3.3, 5.0)) - 1.0) * 3.8);
}

float one(vec2 f) {
  float stem = max(abs(f.x) - 0.65, abs(f.y) - 5.2);
  float foot = max(abs(f.x) - 2.9, abs(f.y - 4.7) - 0.6);
  vec2 end = vec2(-2.4, 2.2);
  vec2 g = f - vec2(0.0, -5.0);
  float flag = length(g - end * clamp(dot(g, end) / dot(end, end), 0.0, 1.0)) - 0.6;
  return smoothstep(0.7, 0.0, min(stem, min(foot, flag)));
}

// Binary, falling
float rain(vec2 p, float rising, float size) {
  p /= size;
  vec2 cell = vec2(17.0, 22.0);
  vec2 id = floor(p / cell);
  vec2 f = (fract(p / cell) - 0.5) * cell;
  float rows = ceil(uSize.y / size / cell.y);
  float row = mix(id.y, rows - id.y, rising);
  float h = hash(vec2(id.x, 3.0));
  float len = 9.0 + 16.0 * hash(vec2(id.x, 7.0));
  float behind = mod(floor(uTime * (1.5 + 3.0 * h)) + h * 313.0 - row, rows + len + 14.0 * h);
  float lit = max(0.0, 1.0 - behind / len);
  float bit = hash(id + floor(uTime * 0.3 + h * 9.0) * 17.0);
  vec2 d = (id + 0.5) * cell * size - uPointer;
  float near = exp(-dot(d, d) / 16000.0);
  float head = smoothstep(1.5, 0.0, behind) * 0.5;
  return mix(zero(f), one(f), step(0.5, bit)) * (lit * lit + head + near * (0.35 + 0.5 * bit));
}

// Tunnel lights going by
float tunnel(vec2 p) {
  float sum = 0.0;
  for (int i = 0; i < 5; i++) {
    float n = float(i);
    float y = uSize.y * (0.12 + 0.19 * n);
    float speed = 150.0 + 60.0 * hash(vec2(n, 2.0));
    float gap = 620.0 + 260.0 * hash(vec2(n, 5.0));
    float x = mod(p.x + uTime * speed + n * 311.0, gap) / gap;
    float streak = smoothstep(0.0, 0.03, x) * smoothstep(0.55, 0.03, x);
    float d = abs(p.y - y);
    sum += streak * (exp(-d * d / 1.6) + 0.16 * exp(-d / 12.0));
  }
  return sum;
}

// Six strings, or a calm day on the river
float strings(vec2 p) {
  float sum = 0.0;
  for (int i = 0; i < 6; i++) {
    float n = float(i);
    float y = uSize.y * (0.17 + 0.136 * n)
      + 11.0 * sin(p.x * 0.0042 + uTime * 0.35 + n * 1.7)
      + 4.0 * sin(p.x * 0.011 - uTime * 0.5 + n);
    float d = abs(p.y - y);
    sum += exp(-d * d / 1.3) + 0.12 * exp(-d / 10.0);
  }
  return sum * 0.8;
}

// Rings from either side
float rings(vec2 p) {
  float da = distance(p, uSize * vec2(0.02, 0.36 + 0.1 * sin(uTime * 0.13)));
  float db = distance(p, uSize * vec2(0.98, 0.68 + 0.1 * cos(uTime * 0.11)));
  float reach = max(uSize.x * 0.3, 240.0);
  return smoothstep(0.9, 1.0, sin(da * 0.13 - uTime * 0.8)) * exp(-da / reach)
       + smoothstep(0.9, 1.0, sin(db * 0.13 - uTime * 0.8)) * exp(-db / reach);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x / uScale, uSize.y - gl_FragCoord.y / uScale);
  vec2 uv = p / uSize;
  float narrow = smoothstep(900.0, 500.0, uSize.x);
  float x = mix(uv.x, uv.x * 0.45 + uv.y * 0.55, narrow);
  float sway = 0.5 + 0.5 * sin(uTime * 0.1 + uv.y * 2.2);

  vec3 col = RED * exp(-x * 5.5) * (0.13 + 0.06 * sway)
           + BLUE * exp(-(1.0 - x) * 5.5) * (0.17 + 0.06 * (1.0 - sway));
  float glow = length((uv - vec2(0.5, 0.02)) * vec2(1.3, 1.5));
  col += PURPLE * exp(-glow * glow * 5.0) * (0.07 + 0.09 * uScene[0]);

  float art = 0.0;
  if (uScene[1] > 0.01) art += uScene[1] * tunnel(p);
  if (uScene[2] > 0.01) art += uScene[2] * strings(p) * 0.75;
  if (uScene[3] > 0.01) art += uScene[3] * (rain(p, 0.0, 1.0) * 1.5 + rain(p + vec2(40.0, 90.0), 0.0, 1.9) * 0.55 + rings(p) * 0.22);
  if (uScene[4] > 0.01) art += uScene[4] * rain(p, 1.0, 1.0) * 0.5;

  // Barely there behind the text, a little stronger in the margins.
  float middle = smoothstep(uSize.x * 0.5, uSize.x * 0.36, abs(p.x - uSize.x * 0.5));
  col += across(uv.x) * art * mix(0.42 + uScene[3] * mix(0.2, -0.2, narrow), 0.09 + 0.05 * uScene[3] * narrow, middle);

  col += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}
`;
