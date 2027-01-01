import { jobs, otherWork, projects } from "@/app/data/site";
import { stationName } from "@/app/data/short";
import { lineOf } from "@/app/data/lines";
import { dots, typeset } from "@/app/lib/dots";
import Go from "./Go";

// The home page's strip map, drawn like the one over the doors of an R142: wide
// bands with an LED in each stop. A shuttle runs from high school to the hub and
// touches no other line. The T starts back in high school too, on a band of its
// own, and the rest start at the hub. Stops read oldest first.
const stopsOn = (line, items) => [...items].reverse().map((item) => ({ line, item }));
const work = stopsOn("work", jobs);
// The T's stops from before university, left of the divider
const BEFORE = ["kumon", "shattemuc"];
const allOutside = stopsOn("outside", otherWork);
const early = allOutside.filter((s) => BEFORE.includes(s.item.id));
const outside = allOutside.filter((s) => !BEFORE.includes(s.item.id));
const builds = stopsOn("builds", projects);

const HIGH_SCHOOL = "Horace Greeley High School";
const HUB = ["McCormick School", "of Engineering"];

// The direction lamp: the arrow from the 1970 NYCTA Graphics Standards Manual
// and its label, both set out in LEDs.
const ARROW = [
  "000000001100000", "000000011110000", "000000011111000", "000000001111100", "111111111111110", "111111111111111",
  "111111111111110", "000000001111100", "000000011111000", "000000011110000", "000000001100000",
];
const ARROW_DOWN = [...ARROW[0]].map((_, i) => ARROW.map((row) => row[i]).join(""));
const label = typeset("Direction", {
  D: "11110 10001 10001 10001 10001 10001 11110",
  i: "1 0 1 1 1 1 1",
  r: "0000 0000 1011 1100 1000 1000 1000",
  e: "00000 00000 01110 10001 11111 10000 01110",
  c: "0000 0000 0111 1000 1000 1000 0111",
  t: "0100 0100 1110 0100 0100 0100 0011",
  o: "00000 00000 01110 10001 10001 10001 01110",
  n: "00000 00000 10110 11001 10001 10001 10001",
});

// Sits with its bottom left corner at x, y. The LEDs are `pitch` apart.
function Direction({ x, y, pitch, down }) {
  const arrow = down ? ARROW_DOWN : ARROW;
  const top = -arrow.length;
  return (
    <g className="direction" role="img" aria-label="Direction" transform={`translate(${x} ${y}) scale(${pitch})`}>
      <path d={label.draw(0, top + (arrow.length - 7) / 2) + dots(arrow, label.width + 4, top)} />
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

// An LED in its hole in the band
const Dot = ({ x, y, next, r = 8 }) => (
  <g className={next ? "lamp next" : "lamp"}>
    <circle className="socket" cx={x} cy={y} r={r} />
    <circle className="led" cx={x} cy={y} r={r * 0.64} />
  </g>
);

// Desktop: left to right, names on the slant.
function Wide() {
  const hub = 370;
  const rows = { shuttle: 318, work: 96, outside: 262, builds: 420 };
  const first = 590;
  const columns = { work: 102, outside: 140, builds: 63.75 };
  const at = (line, i) => first + i * columns[line];
  const soon = work.findIndex((s) => s.item.upcoming);
  const slant = (x, y) => `translate(${x} ${y - 19}) rotate(-45)`;
  const before = (i) => 105 + i * 65;
  const stops = [
    ...early.map((s, i) => ({ ...s, x: before(i), y: rows.outside })),
    ...[work, outside, builds].flatMap((list) => list.map((s, i) => ({ ...s, x: at(s.line, i), y: rows[s.line] }))),
  ];

  return (
    <svg className="wide" viewBox="0 0 1180 480">
      <g aria-hidden="true">
        <path className="track shuttle" d={`M100 ${rows.shuttle} H${hub}`} />
        <path className="track work" d={`M${hub} 232 H388 Q398 232 405 225 L527 103 Q534 96 544 96 H${at("work", soon - 1)}`} />
        <path className="track work soon" d={`M${at("work", soon - 1) + 12} 96 H${at("work", soon) - 12}`} />
        <circle className="pad work" cx={at("work", soon)} cy="96" r="12" />
        <path className="track outside" d={`M${before(0)} ${rows.outside} H${at("outside", outside.length - 1)}`} />
        <path className="track builds" d={`M${hub} 292 H388 Q398 292 405 299 L519 413 Q526 420 536 420 H${at("builds", builds.length - 1)}`} />
        <rect className="hub" x={hub - 12} y="220" width="24" height="110" rx="12" />
      </g>

      <g className="divider">
        <path d="M215 350 V240 Q215 232 221 226 L387 60" aria-hidden="true" />
        <g transform="translate(387 60) rotate(-45)">
          <text y="-8" textAnchor="end">HIGH SCHOOL</text>
          <text y="19" textAnchor="end">UNIVERSITY</text>
        </g>
      </g>

      <Shuttle x={40} y={rows.shuttle} />
      <Dot x={100} y={rows.shuttle} />
      <text className="name" textAnchor="middle">
        <tspan x="100" y="356">Horace Greeley</tspan>{" "}
        <tspan x="100" y="379">High School</tspan>
      </text>
      <text className="name hub-name" textAnchor="middle">
        <tspan x={hub - 44} y="356">{HUB[0]}</tspan>{" "}
        <tspan x={hub - 44} y="379">{HUB[1]}</tspan>
      </text>

      {stops.map(({ line, item, x, y }) => (
        <Go key={item.id} href={`/${line}#${item.id}`} className="stop">
          <circle className="hit" cx={x} cy={y} r="24" />
          <Dot x={x} y={y} next={item.upcoming} />
          <text className="name" transform={slant(x, y)}>{stationName(item)}</text>
        </Go>
      ))}

      <End line="work" x={at("work", work.length - 1) + 48} y={rows.work} />
      <End line="outside" x={at("outside", outside.length - 1) + 48} y={rows.outside} />
      <End line="builds" x={at("builds", builds.length - 1) + 48} y={rows.builds} />

      <Direction x={14} y={466} pitch={4} />
    </svg>
  );
}

// Phone: the same map turned on its side, top to bottom, names level.
function Tall() {
  const columns = { work: 20, outside: 128, builds: 254 };
  const hub = columns.outside;
  const shuttle = 44;
  const first = 468;
  const gap = 50;
  const at = (i) => first + i * gap;
  const soon = work.findIndex((s) => s.item.upcoming);
  const rows = (name) => (name.length > 12 ? name.split(/ (?=\S+$)/) : [name]);
  const height = at(builds.length - 1) + 80;
  const before = (i) => 130 + i * 54;
  const stops = [
    ...early.map((s, i) => ({ ...s, x: columns.outside, y: before(i) })),
    ...[work, outside, builds].flatMap((list) => list.map((s, i) => ({ ...s, x: columns[s.line], y: at(i) }))),
  ];

  return (
    <svg className="tall" viewBox={`0 0 372 ${height}`}>
      <g aria-hidden="true">
        <path className="track shuttle" d={`M${shuttle} 80 V313`} />
        <path className="track work" d={`M104 313 V339 Q104 348 98 354 L27 425 Q20 432 20 442 V${at(soon - 1)}`} />
        <path className="track work soon" d={`M20 ${at(soon - 1) + 10} V${at(soon) - 10}`} />
        <circle className="pad work" cx="20" cy={at(soon)} r="10" />
        <path className="track outside" d={`M${hub} ${before(0)} V${at(outside.length - 1)}`} />
        <path className="track builds" d={`M152 313 V339 Q152 348 158 354 L247 443 Q254 450 254 460 V${at(builds.length - 1)}`} />
        <rect className="hub" x={shuttle - 12} y="302" width={hub + 34 - (shuttle - 12)} height="22" rx="11" />
      </g>

      <g className="divider">
        <path d="M10 232 H362" aria-hidden="true" />
        <text x="358" y="223" textAnchor="end">HIGH SCHOOL</text>
        <text x="358" y="251" textAnchor="end">UNIVERSITY</text>
      </g>

      <Shuttle x={shuttle} y={28} />
      <Dot x={shuttle} y={80} r={7} />
      <text className="name">
        <tspan x={shuttle + 18} y="78">Horace Greeley</tspan>{" "}
        <tspan x={shuttle + 18} y="96">High School</tspan>
      </text>
      <text className="name hub-name">
        <tspan x={hub + 42} y="310">{HUB[0]}</tspan>{" "}
        <tspan x={hub + 42} y="329">{HUB[1]}</tspan>
      </text>

      {stops.map(({ line, item, x, y }) => {
        const name = rows(stationName(item));
        return (
          <Go key={item.id} href={`/${line}#${item.id}`} className="stop" aria-label={stationName(item)}>
            <rect className="hit" x={x - 16} y={y - 24} width="112" height="48" />
            <Dot x={x} y={y} next={item.upcoming} r={7} />
            <text className="name">
              {name.map((row, k) => (
                <tspan key={row} x={x + 15} y={y + 5 + (k - (name.length - 1) / 2) * 17}>{row}</tspan>
              ))}
            </text>
          </Go>
        );
      })}

      <End line="work" x={columns.work} y={at(work.length - 1) + 50} />
      <End line="outside" x={columns.outside} y={at(outside.length - 1) + 50} />
      <End line="builds" x={columns.builds} y={at(builds.length - 1) + 50} />

      <Direction x={8} y={height - 8} pitch={2.4} down />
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
