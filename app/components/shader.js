export const STRINGS = 6;
export const RIPPLES = 4;

export const stringY = (i, height) => height * (0.17 + 0.136 * i);

export const vertex = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;

// Everything is measured in CSS pixels with y pointing down, like the page.
export const fragment = `
precision highp float;

uniform vec2 uSize;
uniform float uScale;
uniform float uTime;
uniform float uScene;             // 0 rain, 1 rings, 2 strings, 3 rain again, rising
uniform float uRead;              // 1 where there is body text to read
uniform vec2 uPointer;            // quick to follow the cursor
uniform vec2 uTrail;              // slow to follow it
uniform float uHere;              // is there a cursor at all
uniform vec3 uRipple[${RIPPLES}]; // x, y, age in seconds
uniform vec2 uString[${STRINGS}]; // how hard it was plucked, and where

const vec3 RED = vec3(1.0, 0.13, 0.22);
const vec3 BLUE = vec3(0.14, 0.34, 1.0);
const vec3 PURPLE = vec3(0.54, 0.34, 0.95);

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

vec3 across(float x) {
  return mix(mix(RED, PURPLE, smoothstep(0.05, 0.5, x)), BLUE, smoothstep(0.5, 0.95, x));
}

float ripples(vec2 p) {
  float sum = 0.0;
  for (int i = 0; i < ${RIPPLES}; i++) {
    float age = uRipple[i].z;
    float d = (distance(p, uRipple[i].xy) - age * 460.0) / 34.0;
    sum += exp(-d * d) * exp(-age * 1.7);
  }
  return sum;
}

float zero(vec2 f) {
  return smoothstep(1.2, 0.5, abs(length(f / vec2(3.3, 5.0)) - 1.0) * 3.8);
}

float one(vec2 f) {
  float stem = max(abs(f.x) - 0.65, abs(f.y) - 5.2);
  float foot = max(abs(f.x) - 2.9, abs(f.y - 4.7) - 0.6);
  vec2 flagEnd = vec2(-2.4, 2.2);
  vec2 g = f - vec2(0.0, -5.0);
  float flag = length(g - flagEnd * clamp(dot(g, flagEnd) / dot(flagEnd, flagEnd), 0.0, 1.0)) - 0.6;
  return smoothstep(0.7, 0.0, min(stem, min(foot, flag)));
}

vec3 rain(vec2 p, float rising, float ripple) {
  vec2 cell = vec2(17.0, 22.0);
  vec2 id = floor(p / cell);
  vec2 f = (fract(p / cell) - 0.5) * cell;
  float rows = ceil(uSize.y / cell.y);
  float row = mix(id.y, rows - id.y, rising);

  float h = hash(vec2(id.x, 3.0));
  float len = 9.0 + 18.0 * hash(vec2(id.x, 7.0));
  float period = rows + len + 14.0 * h;
  float behind = mod(floor(uTime * (2.5 + 5.0 * h)) + h * 313.0 - row, period);
  float lit = max(0.0, 1.0 - behind / len);
  lit = lit * lit * 0.5 + step(behind, 0.5) * 0.35;

  vec2 d = id * cell + cell * 0.5 - uPointer;
  float near = uHere * exp(-dot(d, d) / 15000.0);
  float beat = near > 0.25 ? floor(uTime * 9.0) : floor(uTime * 0.4 + h * 9.0);
  float bit = hash(id + beat * 17.0);
  lit += near * (0.25 + 0.75 * bit) + ripple * 0.9;

  float glyph = mix(zero(f), one(f), step(0.5, bit));
  return across(p.x / uSize.x) * glyph * lit * 0.8;
}

vec3 rings(vec2 p, float ripple) {
  float t = uTime;
  vec2 a = uSize * vec2(0.03 + 0.03 * sin(t * 0.13), 0.32 + 0.12 * sin(t * 0.17));
  vec2 b = uSize * vec2(0.97 + 0.03 * sin(t * 0.11), 0.70 + 0.12 * cos(t * 0.15));
  a = mix(a, uPointer, uHere * 0.22);
  b = mix(b, uTrail, uHere * 0.22);
  float da = distance(p, a);
  float db = distance(p, b);
  float reach = max(uSize.x * 0.42, 300.0);
  float wa = smoothstep(0.88, 1.0, sin(da * 0.15 - t * 1.3 - ripple * 2.5)) * exp(-da / reach);
  float wb = smoothstep(0.88, 1.0, sin(db * 0.15 - t * 1.3 - ripple * 2.5)) * exp(-db / reach);
  return (RED * wa + BLUE * wb) * 0.8 + PURPLE * wa * wb * 6.0 + across(p.x / uSize.x) * ripple * 0.12;
}

float line(float d, float w) {
  return exp(-d * d / (w * w)) + 0.13 * exp(-abs(d) / 9.0);
}

vec3 strings(vec2 p) {
  vec3 col = vec3(0.0);
  for (int i = 0; i < ${STRINGS}; i++) {
    float n = float(i);
    float y = uSize.y * (0.17 + 0.136 * n) + 7.0 * sin(p.x * 0.0045 + uTime * 0.5 + n * 1.7);
    float far = (p.x - uString[i].y) / (uSize.x * 0.26 + 60.0);
    float swing = uString[i].x * exp(-far * far) * sin(uTime * (30.0 - 2.0 * n) + p.x * 0.012);
    float rest = 1.6 * sin(p.x * 0.008 - uTime * 0.7 + n);
    float w = 0.9 + 0.16 * n;
    col += RED * line(p.y - y - swing - rest, w) + BLUE * line(p.y - y + swing + rest, w);
  }
  return col * 0.62;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x / uScale, uSize.y - gl_FragCoord.y / uScale);
  vec2 uv = p / uSize;
  float narrow = smoothstep(900.0, 500.0, uSize.x);
  float ripple = ripples(p);

  // red, black, blue
  float x = mix(uv.x, uv.x * 0.45 + uv.y * 0.55, narrow);
  float sway = 0.5 + 0.5 * sin(uTime * 0.12 + uv.y * 2.4 + uScene * 1.6);
  vec3 col = RED * exp(-x * 4.6) * (0.2 + 0.2 * sway)
           + BLUE * exp(-(1.0 - x) * 4.6) * (0.26 + 0.2 * (1.0 - sway));

  float w0 = max(0.0, 1.0 - uScene);
  float w1 = max(0.0, 1.0 - abs(uScene - 1.0));
  float w2 = max(0.0, 1.0 - abs(uScene - 2.0));
  float w3 = max(0.0, uScene - 2.0);

  vec3 art = vec3(0.0);
  if (w0 > 0.0) art += w0 * rain(p, 0.0, ripple);
  if (w1 > 0.0) art += w1 * rings(p, ripple);
  if (w2 > 0.0) art += w2 * strings(p);
  if (w3 > 0.0) art += w3 * rain(p, 1.0, ripple);

  // Quiet behind the text column, full strength in the margins.
  float column = smoothstep(660.0, 520.0, abs(p.x - uSize.x * 0.5));
  col += art * mix(1.0, 0.28, column * uRead);

  col += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}
`;
