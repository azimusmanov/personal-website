import { profile } from "@/app/data/site";
import { lines } from "@/app/data/lines";
import Bullet from "./Bullet";
import Go from "./Go";
import PixelScene from "./PixelScene";

// Looking down the stairs from the sidewalk: the treads get closer together and
// narrower the further down they are.
const FAR = { y: 0, left: 420, right: 780 };
const NEAR = { y: 300, left: 40, right: 1160 };
const STEPS = 10;
const at = (t) => {
  const mix = (a, b) => +(a + (b - a) * t).toFixed(1);
  return { y: mix(FAR.y, NEAR.y), left: mix(FAR.left, NEAR.left), right: mix(FAR.right, NEAR.right) };
};
const edges = Array.from({ length: STEPS + 1 }, (_, i) => at((i / STEPS) ** 1.55));

function Stairs() {
  return (
    <svg className="stairs" viewBox="0 0 1200 316" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="depth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a5cff" stopOpacity="0.5" />
          <stop offset="0.5" stopColor="#3a2c78" stopOpacity="0.28" />
          <stop offset="1" stopColor="#1a1826" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="wall-l" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c23a5c" stopOpacity="0.26" />
          <stop offset="1" stopColor="#15101a" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="wall-r" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a62d8" stopOpacity="0.3" />
          <stop offset="1" stopColor="#0f111c" stopOpacity="0.5" />
        </linearGradient>
      </defs>
      <path d="M420 0 L40 300 H0 V0 Z" fill="url(#wall-l)" />
      <path d="M780 0 L1160 300 H1200 V0 Z" fill="url(#wall-r)" />
      <path d="M420 0 H780 L1160 300 H40 Z" fill="url(#depth)" />
      {edges.slice(1).map((e, i) => {
        const up = edges[i];
        const lip = Math.max(1, (e.y - up.y) * 0.3);
        return (
          <g key={e.y}>
            <path d={`M${e.left} ${e.y} H${e.right} V${e.y - lip} H${e.left} Z`} fill="#000" opacity="0.55" />
            <path className="nosing" d={`M${e.left} ${e.y - lip} H${e.right}`} style={{ opacity: 0.12 + 0.5 * (i / STEPS) }} />
          </g>
        );
      })}
      <path className="rail" d="M352 0 L0 214 M848 0 L1200 214" />
      <path className="edge" d="M0 308 H1200" />
    </svg>
  );
}

function Lamp() {
  return (
    <div className="lamp" aria-hidden="true">
      <svg viewBox="0 0 80 120">
        <defs>
          <radialGradient id="glass" cx="0.38" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#8fe0ae" />
            <stop offset="0.45" stopColor="#1f9457" />
            <stop offset="1" stopColor="#0b4a2b" />
          </radialGradient>
          <radialGradient id="milk" cx="0.45" cy="0.2" r="0.9">
            <stop offset="0" stopColor="#fffdf2" />
            <stop offset="1" stopColor="#cfd6c8" />
          </radialGradient>
        </defs>
        <circle cx="40" cy="40" r="32" fill="url(#milk)" />
        <path d="M8 40 a32 32 0 0 1 64 0 Z" fill="url(#glass)" />
        <path className="iron" d="M6 38 H74 V43 H6 Z M24 68 H56 L52 78 H28 Z M22 78 H58 V84 H22 Z M31 84 H49 V108 H31 Z M25 108 H55 V120 H25 Z" />
      </svg>
      <span className="post" />
    </div>
  );
}

// The way in: a street-level station sign between two globe lamps.
export default function Entrance() {
  const [school, minor] = profile.tagline.split(/(?<=\.) /);
  return (
    <section className="entrance" aria-label="Introduction">
      <PixelScene name="lakefill" />
      <div className="gate">
        <Lamp />
        <Lamp />
        <div className="signboard">
          <p className="hello">{profile.greeting}</p>
          <h1>{profile.name}</h1>
          <ul className="directory">
            {lines.map((l) => (
              <li key={l.id}>
                <Go href={l.href}><Bullet id={l.id} /><span>{l.label}</span></Go>
              </li>
            ))}
          </ul>
          <p className="lede">{school}<br />{minor}</p>
        </div>
        <span className="fence" aria-hidden="true" />
        <span className="fence" aria-hidden="true" />
        <Stairs />
      </div>
    </section>
  );
}
