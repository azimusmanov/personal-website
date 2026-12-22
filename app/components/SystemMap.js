import { jobs, otherWork, projects } from "@/app/data/site";
import { stationName } from "@/app/data/short";

// Everything on the site as one strip map, the kind above the subway doors: an
// LED for each stop, names on the slant. Teaching jobs run into Northwestern,
// then work and projects branch off. Oldest on the left.
const spread = (items, from, to) =>
  [...items].reverse().map((item, i, all) => ({
    item,
    x: from + ((to - from) * i) / (all.length - 1),
  }));

const work = spread(jobs, 520, 1080);
const build = spread(projects, 520, 1080);
const [kumon, shattemuc, ta] = [...otherWork].reverse();
const teach = [
  { item: kumon, x: 60 },
  { item: shattemuc, x: 190 },
  { item: ta, x: 800 },
];
const Y = { work: 130, teach: 272, build: 414 };

function Stop({ item, x, y, delay }) {
  return (
    <a href={`#${item.id}`} className={item.upcoming ? "stop next" : "stop"}>
      <circle cx={x} cy={y} r="22" fill="transparent" />
      <circle cx={x} cy={y} r="8" className="socket" />
      <circle cx={x} cy={y} r="5" className="led" style={{ animationDelay: `${delay}s` }} />
      <text transform={`translate(${x + 2} ${y - 19}) rotate(-45)`}>{stationName(item)}</text>
    </a>
  );
}

function Bullet({ x, y, line, letter }) {
  return (
    <g className={`end ${line}`} aria-hidden="true">
      <circle cx={x} cy={y} r="19" />
      <text x={x} y={y + 8} textAnchor="middle">{letter}</text>
    </g>
  );
}

export default function SystemMap() {
  const last = work.at(-1).x;
  const before = work.at(-2).x;
  return (
    <nav className="map" aria-label="Map of everything on this page">
      <svg viewBox="42 34 1112 402">
        <g className="tracks" aria-hidden="true">
          <path className="work" pathLength="1" d={`M330 246 H374 Q386 246 393 236 L456 140 Q463 130 475 130 H${before}`} />
          <path className="work soon" d={`M${before + 9} 130 H${last}`} />
          <path className="teach" pathLength="1" d="M60 272 H800" />
          <path className="build" pathLength="1" d="M330 298 H374 Q386 298 393 308 L456 404 Q463 414 475 414 H1080" />
        </g>
        {teach.map((s, i) => <Stop key={s.item.id} {...s} y={Y.teach} delay={0.4 + i * 0.4} />)}
        {work.map((s, i) => <Stop key={s.item.id} {...s} y={Y.work} delay={0.9 + i * 0.14} />)}
        {build.map((s, i) => <Stop key={s.item.id} {...s} y={Y.build} delay={0.9 + i * 0.1} />)}
        <g className="hub">
          <rect x="317" y="230" width="26" height="84" rx="13" />
          <text x="306" y="338" textAnchor="end">Northwestern</text>
        </g>
        <Bullet x={last + 46} y={Y.work} line="work" letter="W" />
        <Bullet x={846} y={Y.teach} line="other" letter="T" />
        <Bullet x={1126} y={Y.build} line="projects" letter="P" />
      </svg>
    </nav>
  );
}
