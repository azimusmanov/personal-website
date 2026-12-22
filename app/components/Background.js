"use client";

import { useEffect, useRef } from "react";
import { isPaused, subscribe } from "@/app/lib/motion";
import { fragment, RIPPLES, stringY, STRINGS, vertex } from "./shader";

const MAX_PIXELS = 2.4e6;
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const smooth = (v) => v * v * (3 - 2 * v);

function setUp(canvas) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, "a");
  gl.vertexAttribPointer(gl.getAttribLocation(program, "a"), 2, gl.FLOAT, false, 0, 0);
  const at = {};
  for (const name of ["Size", "Scale", "Time", "Scene", "Read", "Pointer", "Trail", "Here", "Ripple", "String"])
    at[name] = gl.getUniformLocation(program, `u${name}`);
  return { gl, at };
}

/*
 * One canvas behind the whole page. Which scene it draws follows the scroll
 * position, so sections dissolve into each other instead of cutting.
 */
export default function Background() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = setUp(canvas);
    if (!context) return;
    const { gl, at } = context;

    const scenes = [...document.querySelectorAll("[data-scene]")];
    const titles = [...document.querySelectorAll(".split")];
    const ripples = new Float32Array(RIPPLES * 3).fill(99);
    const strings = new Float32Array(STRINGS * 2);
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, lx: 0, ly: 0, here: 0, inside: false };
    let width = 0;
    let height = 0;
    let scale = 1;
    let frame = 0;
    let last = 0;
    let time = 40;
    let scene = 0;
    let energy = 0;
    let shown = 0;
    let scrolled = window.scrollY;
    let nextRipple = 0;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      scale = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(MAX_PIXELS / (width * height)));
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (isPaused()) request();
    };

    const draw = () => {
      scene = scenes.reduce(
        (sum, el) => sum + smooth(clamp((height * 0.8 - el.getBoundingClientRect().top) / (height * 0.6))),
        0,
      );
      gl.uniform2f(at.Size, width, height);
      gl.uniform1f(at.Scale, scale);
      gl.uniform1f(at.Time, time);
      gl.uniform1f(at.Scene, scene);
      gl.uniform1f(at.Read, clamp(0.4 + window.scrollY / (height * 0.6)) * clamp(3.4 - scene, 0.5, 1));
      gl.uniform2f(at.Pointer, pointer.x, pointer.y);
      gl.uniform2f(at.Trail, pointer.lx, pointer.ly);
      gl.uniform1f(at.Here, pointer.here);
      gl.uniform3fv(at.Ripple, ripples);
      gl.uniform2fv(at.String, strings);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now) => {
      frame = 0;
      if (isPaused()) return draw();
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;

      const quick = 1 - Math.exp(-dt * 12);
      const slow = 1 - Math.exp(-dt * 3);
      pointer.x += (pointer.tx - pointer.x) * quick;
      pointer.y += (pointer.ty - pointer.y) * quick;
      pointer.lx += (pointer.tx - pointer.lx) * slow;
      pointer.ly += (pointer.ty - pointer.ly) * slow;
      pointer.here += ((pointer.inside ? 1 : 0) - pointer.here) * slow;
      for (let i = 0; i < RIPPLES; i++) ripples[i * 3 + 2] += dt;

      const moved = Math.abs(window.scrollY - scrolled);
      scrolled = window.scrollY;
      energy = Math.max(energy * Math.exp(-dt * 5), clamp(moved / 90));
      for (let i = 0; i < STRINGS; i++) {
        strings[i * 2] *= Math.exp(-dt * 2.2);
        if (moved > 6 && strings[i * 2] < moved * 0.2) {
          strings[i * 2] = Math.min(moved * 0.2, 12);
          strings[i * 2 + 1] = width * (0.2 + 0.12 * i);
        }
      }

      // Headings pull apart into red and blue while the page is disturbed.
      if (Math.abs(energy - shown) > 0.004) {
        shown = energy;
        for (const el of titles) el.style.setProperty("--pull", `${(energy * 0.055).toFixed(4)}em`);
      }

      draw();
      request();
    };

    function request() {
      if (!frame) frame = requestAnimationFrame(tick);
    }

    const pluck = (from, to, x, force) => {
      if (scene < 1.4 || scene > 2.6) return;
      for (let i = 0; i < STRINGS; i++) {
        const y = stringY(i, height);
        if ((from - y) * (to - y) <= 0) {
          strings[i * 2] = clamp(force, 9, 30);
          strings[i * 2 + 1] = x;
        }
      }
    };

    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      if (!pointer.inside) {
        Object.assign(pointer, { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, inside: true });
      } else {
        const speed = Math.hypot(e.clientX - pointer.tx, e.clientY - pointer.ty);
        energy = Math.max(energy, clamp(speed / 160, 0, 0.6));
        pluck(pointer.ty, e.clientY, e.clientX, speed);
      }
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
    };

    const onDown = (e) => {
      if (isPaused()) return;
      ripples.set([e.clientX, e.clientY, 0], nextRipple * 3);
      nextRipple = (nextRipple + 1) % RIPPLES;
      energy = 1;
      pluck(e.clientY - 70, e.clientY + 70, e.clientX, 24);
    };

    const onLeave = () => (pointer.inside = false);
    const onScroll = () => isPaused() && request();

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const unsubscribe = subscribe(request);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    resize();
    request();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      unsubscribe();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="background" aria-hidden="true" />;
}
