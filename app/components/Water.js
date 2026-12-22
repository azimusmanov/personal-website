"use client";
import { useEffect, useRef } from "react";

// One canvas sits behind the whole page. Each section describes the water it
// wants, and scrolling blends from one to the next.
//   ring:  0 = rolling swell, 1 = ripples spreading from a point
//   ink:   how strongly the lines show (quieter where there is more to read)
//   amp:   how rough it is
//   lines: how many contour lines
//   tilt:  the angle of the swell
const scenes = {
  top: { ring: 0, ink: 1, amp: 1, lines: 15, tilt: -0.12, hi: "#17324c", lo: "#0a1524" },
  about: { ring: 0.12, ink: 0.55, amp: 0.62, lines: 11, tilt: 0.05, hi: "#123a48", lo: "#0a1a26" },
  work: { ring: 0, ink: 0.45, amp: 0.26, lines: 9, tilt: 0.42, hi: "#10383f", lo: "#091b22" },
  other: { ring: 0.4, ink: 0.55, amp: 0.55, lines: 11, tilt: 0.2, hi: "#1c3352", lo: "#0d172b" },
  projects: { ring: 1, ink: 0.6, amp: 0.34, lines: 13, tilt: 0, hi: "#2a2a58", lo: "#12122b" },
  contact: { ring: 0, ink: 1, amp: 0.12, lines: 20, tilt: 0, hi: "#553a63", lo: "#1a1430" },
};

const vert = `#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

const frag = `#version 300 es
precision highp float;
uniform vec2 size;
uniform vec2 pointer;
uniform float time, ring, amp, lines, tilt, strength;
uniform vec3 hi, lo;
out vec4 color;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * size) / max(min(size.x, size.y), 1.0);
  vec2 xy = gl_FragCoord.xy / size;

  float s = sin(tilt), c = cos(tilt);
  vec2 q = vec2(c * uv.x - s * uv.y, s * uv.x + c * uv.y);

  float swell = noise(vec2(q.x * 0.9 - time * 0.05, q.y * 1.5 + time * 0.03)) - 0.5;
  swell += 0.45 * (noise(vec2(q.x * 2.1 + time * 0.06, q.y * 2.6 - 4.0)) - 0.5);
  vec2 away = uv - pointer;
  float wake = 0.035 * exp(-dot(away, away) * 9.0);

  float level = q.y - time * 0.006;
  float ripple = length(uv - vec2(0.55, 0.12)) - time * 0.02;
  float field = mix(level, ripple, ring) + swell * amp * 0.42 + wake;

  float f = field * lines;
  float d = abs(fract(f) - 0.5) / fwidth(f);
  float line = 1.0 - smoothstep(0.3, 1.5, d);
  float crest = smoothstep(-0.35, 0.5, swell);

  // Keep the lines quiet on the left, where the text is.
  float quiet = mix(0.35, 1.0, smoothstep(0.25, 0.95, xy.x));
  vec3 base = mix(lo, hi, smoothstep(0.0, 1.1, xy.y + swell * amp * 0.25));
  vec3 ink = mix(hi * 1.5, vec3(0.80, 0.76, 0.98), crest);
  base += ink * line * (0.08 + 0.26 * crest) * quiet * strength;
  base += (hash(gl_FragCoord.xy) - 0.5) / 160.0;
  color = vec4(base, 1.0);
}`;

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const values = Object.fromEntries(
  Object.entries(scenes).map(([id, s]) => [
    id,
    [s.ring, s.amp, s.lines, s.tilt, ...rgb(s.hi), ...rgb(s.lo), s.ink],
  ])
);

export default function Water() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext("webgl2", { antialias: false, powerPreference: "low-power" });
    if (!gl) return; // the CSS gradient underneath still shows

    const program = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.bindAttribLocation(program, 0, "p");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const u = (name) => gl.getUniformLocation(program, name);
    const loc = {
      size: u("size"), pointer: u("pointer"), time: u("time"), ring: u("ring"), amp: u("amp"),
      lines: u("lines"), tilt: u("tilt"), hi: u("hi"), lo: u("lo"), strength: u("strength"),
    };

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const sections = [...document.querySelectorAll("[data-scene]")];
    let pointer = [9, 9];
    let pointerGoal = [9, 9];
    let time = 20;
    let last = 0;
    let frame = 0;

    // Blend the two scenes either side of the middle of the screen.
    const goal = () => {
      const mid = innerHeight * 0.55;
      const reach = innerHeight * 0.45;
      let from = values.top, to = values.top, t = 1;
      for (const el of sections) {
        const top = el.getBoundingClientRect().top;
        if (top >= mid + reach) break;
        from = to;
        to = values[el.dataset.scene];
        t = Math.min(1, (mid + reach - top) / (reach * 2));
      }
      const e = t * t * (3 - 2 * t);
      return from.map((v, i) => v + (to[i] - v) * e);
    };
    let now = goal();

    const draw = (ms) => {
      const dt = Math.min(0.05, (ms - last) / 1000 || 0);
      last = ms;
      const target = goal();
      const ease = still.matches ? 1 : 1 - Math.exp(-dt * 5);
      now = now.map((v, i) => v + (target[i] - v) * ease);
      pointer = pointer.map((v, i) => v + (pointerGoal[i] - v) * (1 - Math.exp(-dt * 3)));
      if (!still.matches) time += dt;

      gl.uniform2f(loc.size, canvas.width, canvas.height);
      gl.uniform2f(loc.pointer, ...pointer);
      gl.uniform1f(loc.time, time);
      gl.uniform1f(loc.ring, now[0]);
      gl.uniform1f(loc.amp, now[1]);
      gl.uniform1f(loc.lines, now[2]);
      gl.uniform1f(loc.tilt, now[3]);
      gl.uniform3f(loc.hi, now[4], now[5], now[6]);
      gl.uniform3f(loc.lo, now[7], now[8], now[9]);
      gl.uniform1f(loc.strength, now[10]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frame = still.matches || document.hidden ? 0 : requestAnimationFrame(draw);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const scale = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      wake();
    };
    const move = (e) => {
      if (e.pointerType !== "mouse" || still.matches) return;
      const unit = Math.min(innerWidth, innerHeight);
      const at = [(e.clientX - innerWidth / 2) / unit, (innerHeight / 2 - e.clientY) / unit];
      if (pointer[0] > 8) pointer = at;
      pointerGoal = at;
    };

    resize();
    addEventListener("resize", resize);
    addEventListener("scroll", wake, { passive: true });
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("visibilitychange", wake);
    still.addEventListener("change", wake);
    canvas.dataset.ready = "true";
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
      removeEventListener("scroll", wake);
      removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", wake);
      still.removeEventListener("change", wake);
    };
  }, []);

  return <canvas ref={ref} className="water" aria-hidden="true" />;
}
