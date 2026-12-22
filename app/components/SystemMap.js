import { jobs, links, otherWork, projects } from "@/app/data/site";
import { lines } from "@/app/data/lines";
import { stationName } from "@/app/data/short";
import Bullet from "./Bullet";
import Go from "./Go";
import InView from "./InView";

// Everything on the site as one strip map, the kind above the subway doors: an
// LED for each stop, names on the slant. Outside work runs into Northwestern,
// then work, projects, and contact branch off. Oldest on the left.
const spread = (items, from, to) =>
  [...items].reverse().map((item, i, all) => ({
    item,
    x: from + ((to - from) * i) / (all.length - 1),
  }));

const [kumon, shattemuc, ta] = [...otherWork].reverse();
const exits = [
  { id: "github", title: "GitHub", href: links.github },
  { id: "linkedin", title: "LinkedIn", href: links.linkedin },
  { id: "email", title: "Email", href: `mailto:${links.email}` },
];
const stops = {
  work: spread(jobs, 520, 1080),
  outside: [{ item: kumon, x: 60 }, { item: shattemuc, x: 190 }, { item: ta, x: 700 }],
  contact: exits.map((item, i) => ({ item, x: 632 + i * 168 })),
  projects: spread(projects, 520, 1080),
};
const Y = { work: 140, outside: 284, contact: 310, projects: 470 };
const HUB = { x: 330, top: 242, bottom: 352 };

const year = (item) => item.period?.match(/\d{4}/g)?.at(-1);

function Stop({ item, x, y, line, delay }) {
  const below = line === "contact";
  const dated = year(item) && !(line === "outside" && x > HUB.x); // another line runs under that one
  const inside = (
    <>
      <circle cx={x} cy={y} r="22" fill="transparent" />
      <circle cx={x} cy={y} r="8" className="socket" />
      <circle cx={x} cy={y} r="5" className="led" style={{ animationDelay: `${delay}s` }} />
      {below
        ? <text x={x} y={y + 32} textAnchor="middle">{item.title}</text>
        : <text transform={`translate(${x + 2} ${y - 19}) rotate(-45)`}>{stationName(item)}</text>}
      {dated && <text className="year" x={x} y={y + 30} textAnchor="middle">{item.upcoming ? `Opens ${year(item)}` : year(item)}</text>}
    </>
  );
  const className = item.upcoming ? "stop next" : "stop";
  return item.href
    ? <a href={item.href} className={className} target={item.id === "email" ? undefined : "_blank"} rel="noopener noreferrer">{inside}</a>
    : <Go href={`/${line}#${item.id}`} className={className}>{inside}</Go>;
}

function Terminal({ x, line, letter }) {
  return (
    <g className={`end ${line}`} aria-hidden="true">
      <circle cx={x} cy={Y[line]} r="19" />
      <text x={x} y={Y[line] + 8} textAnchor="middle">{letter}</text>
    </g>
  );
}

export default function SystemMap() {
  const [before, last] = stops.work.slice(-2).map((s) => s.x);
  const ends = { work: last + 54, outside: 746, contact: 1014, projects: 1134 };
  const starts = { outside: 0.3, work: 0.8, contact: 0.9, projects: 0.8 };
  return (
    <nav aria-label="Map of the site">
      <InView className="map"><svg viewBox="42 40 1120 462">
        <g className="tracks" aria-hidden="true">
          <path className="work" pathLength="1" d={`M330 258 H372 Q386 258 394 247 L458 152 Q466 140 480 140 H${before}`} />
          <path className="work soon" d={`M${before + 9} 140 H${last}`} />
          <path className="outside" pathLength="1" d="M60 284 H700" />
          <path className="contact" pathLength="1" d="M330 310 H968" />
          <path className="projects" pathLength="1" d="M330 336 H372 Q386 336 394 347 L458 458 Q466 470 480 470 H1080" />
        </g>
        {lines.map(({ id }) => stops[id].map((s, i) => (
          <Stop key={s.item.id} {...s} y={Y[id]} line={id} delay={starts[id] + i * 0.12} />
        )))}
        <g className="hub">
          <rect x="317" y={HUB.top} width="26" height={HUB.bottom - HUB.top} rx="13" />
          <text x="304" y="350" textAnchor="end">Northwestern</text>
        </g>
        {lines.map((l) => <Terminal key={l.id} x={ends[l.id]} line={l.id} letter={l.letter} />)}
      </svg></InView>
    </nav>
  );
}

// Phones get this in place of the full map: one row per line, a dot per stop.
export function PocketMap() {
  return (
    <ul className="pocket">
      {lines.map((l) => (
        <li key={l.id}>
          <Go href={l.href} className={l.id}>
            <Bullet id={l.id} />
            <b>{l.label}</b>
            <span className="mini" aria-hidden="true">
              {stops[l.id].map((s) => <i key={s.item.id} className={s.item.upcoming ? "soon" : undefined} />)}
            </span>
          </Go>
        </li>
      ))}
    </ul>
  );
}
