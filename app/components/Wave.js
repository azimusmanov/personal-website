"use client";
import { useEffect, useRef } from "react";
import { isStill, subscribe } from "@/app/lib/motion";

// A waveform drawn as silk: fine strands, each a little out of step with the
// last, that swell and settle like a track playing.
const vertex = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const fragment = `
precision highp float;
uniform vec2 uSize;
uniform float uTime, uSwell;
const int STRANDS = 26;

vec3 hue(float t) {
  vec3 blue = vec3(.10, .48, 1.), indigo = vec3(.36, .32, .95), violet = vec3(.72, .30, .95), rose = vec3(1., .26, .45), amber = vec3(1., .58, .20);
  if (t < .25) return mix(blue, indigo, t * 4.);
  if (t < .5) return mix(indigo, violet, t * 4. - 1.);
  if (t < .75) return mix(violet, rose, t * 4. - 2.);
  return mix(rose, amber, t * 4. - 3.);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  float x = uv.x * 2. - 1.;
  float y = (uv.y - .5) * uSize.y;
  float reach = min(uSize.x / 1100., 1.);
  float w = mix(2.1, 3.3, reach);
  float hold = pow(max(cos(x * 1.5708), 0.), 1.6);
  float swell = uSwell * (.86 + .14 * sin(uTime * .55) * sin(uTime * .37 + 1.));
  float tall = uSize.y * .47 * hold * swell;
  vec3 light = vec3(0.);
  for (int i = 0; i < STRANDS; i++) {
    float k = float(i) / float(STRANDS - 1);
    float a = x * w + uTime * .42 + k * 1.9;
    float b = x * w * 1.9 - uTime * .31 + k * 3.1;
    float c = x * w * 4.1 + uTime * .7 + k * 3.4;
    float lift = .56 * sin(a) + .3 * sin(b) + .1 * sin(c);
    float lean = (.56 * cos(a) + .57 * cos(b) + .41 * cos(c)) * w * tall * 2. / uSize.x;
    float away = abs(y - lift * tall * (.5 + .5 * sin(k * 3.1416 + .4 * sin(uTime * .2)))) / sqrt(1. + lean * lean);
    float line = smoothstep(1.3, 0., away) * .42 + .07 / (1. + away * away * .05);
    light += hue(clamp(uv.x * .82 + k * .22 - .02, 0., 1.)) * line * (.45 + .55 * sin(k * 3.1416));
  }
  light *= smoothstep(1., .72, abs(x));
  light = 1. - exp(-light * 1.25);
  light += pow(max(light.r + light.g + light.b - 1.5, 0.), 2.) * .22;
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  gl_FragColor = vec4(light + (grain - .5) / 255., 1.);
}`;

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
  const at = (name) => gl.getUniformLocation(program, name);
  return { gl, size: at("uSize"), time: at("uTime"), swell: at("uSwell") };
}

export default function Wave({ swell = 1 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = setUp(canvas);
    if (!context) return;
    const { gl } = context;
    let frame = 0;
    let last = 0;
    let time = 12;
    let now = isStill() ? swell : 0;
    let visible = false;

    const draw = () => {
      gl.uniform1f(context.time, time);
      gl.uniform1f(context.swell, now);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const tick = (stamp) => {
      frame = 0;
      const still = isStill();
      const dt = Math.min((stamp - last) / 1000, 0.05);
      last = stamp;
      if (still) now = swell;
      else {
        time += dt;
        // It settles to a line as it's scrolled away.
        const gone = Math.min(scrollY / (innerHeight * 0.8), 1);
        now += (swell * (1 - gone * 0.9) - now) * (1 - Math.exp(-dt * 2.6));
      }
      draw();
      if (!still) request();
    };
    function request() {
      if (!frame && visible) frame = requestAnimationFrame(tick);
    }
    const resized = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w || !h) return;
      const scale = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1.8e6 / (w * h)));
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(context.size, canvas.width, canvas.height);
      draw();
    });
    resized.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      request();
    });
    seen.observe(canvas);
    const unsubscribe = subscribe(request);
    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
      seen.disconnect();
      unsubscribe();
    };
  }, [swell]);

  return <canvas ref={ref} className="wave" aria-hidden="true" />;
}
