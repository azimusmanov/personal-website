import { profile } from "@/app/data/site";
import { lines } from "@/app/data/lines";
import Bullet from "./Bullet";
import Go from "./Go";
import PixelScene from "./PixelScene";

const ARCH = "M8 300 A492 290 0 0 1 992 300";

// The glass shell: panes held by two sets of ribs that lean opposite ways,
// inside a steel tube, after the entrances at 34 St–Hudson Yards.
function Canopy() {
  return (
    <svg className="canopy" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <clipPath id="shell"><path d={`${ARCH} Z`} /></clipPath>
        <linearGradient id="pane" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="0.45" stopColor="#dff3fb" stopOpacity="0.16" />
          <stop offset="1" stopColor="#bfe3f2" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id="tube" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8d949d" />
          <stop offset="0.3" stopColor="#f4f6f8" />
          <stop offset="0.55" stopColor="#c3c9d0" />
          <stop offset="0.75" stopColor="#f4f6f8" />
          <stop offset="1" stopColor="#8d949d" />
        </linearGradient>
      </defs>
      <g clipPath="url(#shell)">
        <rect width="1000" height="300" fill="url(#pane)" />
        <path d="M250 0H400L190 300H40Z M450 0H490L280 300H240Z" fill="#fff" opacity="0.17" />
        {[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map((n) => (
          <path key={n} className="rib" d={ARCH} transform={`translate(${n * 158} 0)`} />
        ))}
      </g>
      <path className="tube dark" d={ARCH} />
      <path className="tube" d={ARCH} />
      <path className="tube gleam" d={ARCH} />
    </svg>
  );
}

// Looking down from the top landing: stairs in the middle, an escalator on
// either side. `across` runs from -1 at the left wall to 1 at the right.
const FAR = 250;
const NEAR = 500;
const DEPTH = 240;
const point = (across, t) => `${(500 + across * (FAR + (NEAR - FAR) * t)).toFixed(1)} ${(t * DEPTH).toFixed(1)}`;
const quad = (a, b, t0 = 0, t1 = 1) => `M${point(a, t0)} L${point(b, t0)} L${point(b, t1)} L${point(a, t1)} Z`;
const steps = Array.from({ length: 10 }, (_, i) => ((i + 1) / 10) ** 1.5);

function Descent() {
  return (
    <svg className="descent" viewBox={`0 0 1000 ${DEPTH}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8f9aa6" />
          <stop offset="1" stopColor="#e3e7ea" />
        </linearGradient>
        <linearGradient id="flight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4c5865" />
          <stop offset="1" stopColor="#c6ccd2" />
        </linearGradient>
        <linearGradient id="moving" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#262d36" />
          <stop offset="1" stopColor="#7b848e" />
        </linearGradient>
        <linearGradient id="rubber" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#11151a" />
          <stop offset="1" stopColor="#2b323b" />
        </linearGradient>
      </defs>
      <rect width="1000" height={DEPTH} fill="url(#stone)" />
      <path className="joint" d="M0 80H165M0 160H80M1000 80H835M1000 160H920" />
      <path className="glow" d={`M${point(-1.06, 0)} L${point(-1.06, 1)} M${point(1.06, 0)} L${point(1.06, 1)}`} />
      {[[-0.94, -0.42], [0.42, 0.94]].map(([a, b]) => (
        <g key={a}>
          <path d={quad(a, b)} fill="url(#moving)" />
          {steps.map((t, i) => <path key={t} className="tread" d={`M${point(a, t)} L${point(b, t)}`} style={{ "--i": i }} />)}
        </g>
      ))}
      <path d={quad(-0.33, 0.33)} fill="url(#flight)" />
      {steps.slice(0, -1).map((t) => <path key={t} className="step" d={`M${point(-0.33, t)} L${point(0.33, t)}`} />)}
      {[-0.98, -0.375, 0.375, 0.98].map((c) => (
        <g key={c}>
          <path d={quad(c - 0.045, c + 0.045)} fill="url(#rubber)" />
          <path className="sheen" d={`M${point(c - 0.018, 0)} L${point(c - 0.018, 1)}`} />
        </g>
      ))}
    </svg>
  );
}

// The way in: a street-level station sign under a glass canopy.
export default function Entrance() {
  const [school, minor] = profile.tagline.split(/(?<=\.) /);
  return (
    <section className="entrance" aria-label="Introduction">
      <PixelScene name="lakefill" />
      <div className="station-house">
        <Canopy />
        <div className="signboard">
          <div className="title">
            <div>
              <p className="hello">{profile.greeting}</p>
              <h1>{profile.name}</h1>
            </div>
            <p className="lede">{school}<br />{minor}</p>
          </div>
          <ul className="directory">
            {lines.map((l) => (
              <li key={l.id}>
                <Go href={l.href}><Bullet id={l.id} /><span>{l.label}</span></Go>
              </li>
            ))}
          </ul>
        </div>
        <Descent />
        <div className="bollards" aria-hidden="true"><i /><i /><i /><i /></div>
      </div>
    </section>
  );
}
