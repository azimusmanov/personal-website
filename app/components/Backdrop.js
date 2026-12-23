"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { position } from "@/app/data/lines";
import { isStill, subscribe } from "@/app/lib/motion";
import { fragment, SCENES, vertex } from "./shader";

const MAX_PIXELS = 1.3e6;
const FRAME = 1000 / 30;

function setUp(canvas) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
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
  const corner = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const at = {};
  for (const name of ["Size", "Scale", "Time", "Scene", "Pointer"]) at[name] = gl.getUniformLocation(program, `u${name}`);
  return { gl, at };
}

// One canvas behind every page. It stays put when the page changes, and its
// scene dissolves into the next page's.
export default function Backdrop() {
  const ref = useRef(null);
  const scene = position(usePathname()) + 1;
  const target = useRef(scene);
  const wake = useRef(null);

  useEffect(() => {
    target.current = scene;
    wake.current?.();
  }, [scene]);

  useEffect(() => {
    const canvas = ref.current;
    const context = setUp(canvas);
    if (!context) return;
    const { gl, at } = context;
    const weights = new Float32Array(SCENES);
    weights[target.current] = 1;
    let frame = 0;
    let last = 0;
    let time = 40;

    const pointer = { x: -999, y: -999, tx: -999, ty: -999 };
    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      if (pointer.x < -900) pointer.x = e.clientX, pointer.y = e.clientY;
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
    };

    const draw = () => {
      gl.uniform2f(at.Pointer, pointer.x, pointer.y);
      gl.uniform1f(at.Time, time);
      gl.uniform1fv(at.Scene, weights);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now) => {
      frame = 0;
      const still = isStill();
      if (!still && now - last < FRAME - 2) return request();
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (!still) time += dt;
      const follow = 1 - Math.exp(-dt * 8);
      pointer.x += (pointer.tx - pointer.x) * follow;
      pointer.y += (pointer.ty - pointer.y) * follow;
      const step = still ? 1 : 1 - Math.exp(-dt * 3.2);
      for (let i = 0; i < SCENES; i++) weights[i] += ((i === target.current ? 1 : 0) - weights[i]) * step;
      draw();
      if (!still) request();
    };

    function request() {
      if (!frame) frame = requestAnimationFrame(tick);
    }

    const resize = () => {
      const { clientWidth: width, clientHeight: height } = canvas;
      if (!width || !height) return;
      const scale = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(MAX_PIXELS / (width * height)));
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(at.Size, width, height);
      gl.uniform1f(at.Scale, scale);
      draw();
    };

    wake.current = request;
    window.addEventListener("pointermove", onMove, { passive: true });
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const unsubscribe = subscribe(request);
    request();
    return () => {
      wake.current = null;
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
      observer.disconnect();
      unsubscribe();
    };
  }, []);

  return <canvas ref={ref} className="backdrop" aria-hidden="true" />;
}
