import { jobs, otherWork, projects } from "@/app/data/site";
import { stationName } from "@/app/data/short";
import { lineOf } from "@/app/data/lines";
import Go from "./Go";

// The home page's strip map. One shuttle runs from high school to the hub, and
// every other line starts there. Stops read oldest first, outward from the hub.
const stopsOn = (line, items) => [...items].reverse().map((item) => ({ line, item }));
const work = stopsOn("work", jobs);
const outside = stopsOn("outside", otherWork);
const builds = stopsOn("builds", projects);

const HIGH_SCHOOL = "Horace Greeley High School";
const HUB = "Northwestern";

// The arrow from the 1970 NYCTA Graphics Standards Manual, pointing right and
// centered on the circle it's constructed in: 45 degree arms as wide as the
// shaft, cut square at the ends.
const ARROW = "M-291 -60.5 H63.5 L-30 -154 L56 -240 L296 0 L56 240 L-30 154 L63.5 60.5 H-291 Z";

function Direction({ x, y, gap = 108, turn = 0 }) {
  return (
    <g className="direction">
      <text x={x} y={y}>Direction</text>
      <path d={ARROW} transform={`translate(${x + gap} ${y - 5}) rotate(${turn}) scale(0.072)`} aria-hidden="true" />
    </g>
  );
}

// A line's own bullet, past its last stop.
function End({ line, x, y }) {
  return (
    <Go href={`/${line}`} className={`end ${line}`} aria-label={lineOf(line).label}>
      <circle cx={x} cy={y} r="22" />
      <text x={x} y={y + 8} textAnchor="middle">{lineOf(line).letter}</text>
    </Go>
  );
}

function Shuttle({ x, y }) {
  return (
    <g className="end shuttle" role="img" aria-label="S shuttle">
      <circle cx={x} cy={y} r="22" />
      <text x={x} y={y + 8} textAnchor="middle">S</text>
    </g>
  );
}

const Dot = ({ x, y, next }) => <circle className={next ? "dot next" : "dot"} cx={x} cy={y} r="7.5" />;

// Desktop: left to right, names on the slant.
function Wide() {
  const hub = 370;
  const rows = { work: 96, outside: 262, builds: 420 };
  const first = 590;
  const columns = { work: 102, outside: 140, builds: 63.75 };
  const at = (line, i) => first + i * columns[line];
  const soon = work.findIndex((s) => s.item.upcoming);
  const slant = (x, y) => `translate(${x + 3} ${y - 18}) rotate(-45)`;

  return (
    <svg className="wide" viewBox="0 0 1180 468">
      <g aria-hidden="true">
        <path className="track shuttle" d={`M100 ${rows.outside} H${hub}`} />
        <path className="track work" d={`M${hub} 229 H411 Q422 229 428 220 L507 107 Q515 96 529 96 H${at("work", soon - 1)}`} />
        <path className="track work soon" d={`M${at("work", soon - 1)} 96 H${at("work", soon)}`} />
        <path className="track outside" d={`M${hub} ${rows.outside} H${at("outside", outside.length - 1)}`} />
        <path className="track builds" d={`M${hub} 295 H411 Q422 295 428 304 L501 409 Q509 420 523 420 H${at("builds", builds.length - 1)}`} />
        <rect className="hub" x={hub - 18} y={rows.outside - 58} width="36" height="116" rx="18" />
      </g>

      <g className="border">
        <path d="M232 336 V200 L382 50" aria-hidden="true" />
        <g transform="translate(382 50) rotate(-45)">
          <text y="-8" textAnchor="end">HIGH SCHOOL</text>
          <text y="19" textAnchor="end">UNIVERSITY</text>
        </g>
      </g>

      <Shuttle x={40} y={rows.outside} />
      <Dot x={100} y={rows.outside} />
      <text className="name" transform={slant(100, rows.outside)}>{HIGH_SCHOOL}</text>
      <text className="name hub-name" x={hub} y={rows.outside + 92} textAnchor="middle">{HUB}</text>

      {[work, outside, builds].map((stops) => stops.map(({ line, item }, i) => (
        <Go key={item.id} href={`/${line}#${item.id}`} className="stop">
          <circle className="hit" cx={at(line, i)} cy={rows[line]} r="24" />
          <Dot x={at(line, i)} y={rows[line]} next={item.upcoming} />
          <text className="name" transform={slant(at(line, i), rows[line])}>{stationName(item)}</text>
        </Go>
      )))}

      <End line="work" x={at("work", work.length - 1) + 48} y={rows.work} />
      <End line="outside" x={at("outside", outside.length - 1) + 48} y={rows.outside} />
      <End line="builds" x={at("builds", builds.length - 1) + 48} y={rows.builds} />

      <Direction x={266} y={427} />
    </svg>
  );
}

// Phone: the same map turned on its side, top to bottom, names level.
function Tall() {
  const columns = { work: 20, outside: 128, builds: 254 };
  const hub = columns.outside;
  const first = 372;
  const gap = 50;
  const at = (i) => first + i * gap;
  const soon = work.findIndex((s) => s.item.upcoming);
  const rows = (name) => (name.length > 12 ? name.split(/ (?=\S+$)/) : [name]);
  const height = at(builds.length - 1) + 80;

  return (
    <svg className="tall" viewBox={`0 0 372 ${height}`}>
      <g aria-hidden="true">
        <path className="track shuttle" d={`M${hub} 80 V217`} />
        <path className="track work" d={`M95 217 V243 Q95 252 89 258 L27 320 Q20 327 20 337 V${at(soon - 1)}`} />
        <path className="track work soon" d={`M20 ${at(soon - 1)} V${at(soon)}`} />
        <path className="track outside" d={`M${hub} 217 V${at(outside.length - 1)}`} />
        <path className="track builds" d={`M161 217 V243 Q161 252 167 258 L247 338 Q254 345 254 355 V${at(builds.length - 1)}`} />
        <rect className="hub" x={hub - 55} y="200" width="110" height="34" rx="17" />
      </g>

      <g className="border">
        <path d="M10 136 H362" aria-hidden="true" />
        <text x="358" y="127" textAnchor="end">HIGH SCHOOL</text>
        <text x="358" y="155" textAnchor="end">UNIVERSITY</text>
      </g>

      <Shuttle x={hub} y={28} />
      <Dot x={hub} y={80} />
      <text className="name">
        <tspan x={hub + 18} y="78">Horace Greeley</tspan>{" "}
        <tspan x={hub + 18} y="96">High School</tspan>
      </text>
      <text className="name hub-name" x={hub + 66} y="223">{HUB}</text>

      {[work, outside, builds].map((stops) => stops.map(({ line, item }, i) => {
        const x = columns[line];
        const name = rows(stationName(item));
        return (
          <Go key={item.id} href={`/${line}#${item.id}`} className="stop" aria-label={stationName(item)}>
            <rect className="hit" x={x - 16} y={at(i) - 24} width="112" height="48" />
            <Dot x={x} y={at(i)} next={item.upcoming} />
            <text className="name">
              {name.map((row, k) => (
                <tspan key={row} x={x + 15} y={at(i) + 5 + (k - (name.length - 1) / 2) * 17}>{row}</tspan>
              ))}
            </text>
          </Go>
        );
      }))}

      <End line="work" x={columns.work} y={at(work.length - 1) + 50} />
      <End line="outside" x={columns.outside} y={at(outside.length - 1) + 50} />
      <End line="builds" x={columns.builds} y={at(builds.length - 1) + 50} />

      <Direction x={8} y={172} gap={93} turn={90} />
    </svg>
  );
}

export default function StripMap() {
  return (
    <nav className="strip" aria-label="Map of the site">
      <Wide />
      <Tall />
    </nav>
  );
}
