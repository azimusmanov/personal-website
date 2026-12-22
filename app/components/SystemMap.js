import { jobs, otherWork, projects } from "@/app/data/site";

// Everything on the site as one transit map: teaching jobs run into
// Northwestern, then work and projects branch off. Oldest on the left.
const short = {
  bcgx: "BCG X", emc: "EMC", briteco: "BriteCo", comed: "ComEd", sensify: "Sensify", outlier: "Outlier",
  ta: "Northwestern TA", shattemuc: "Shattemuc", kumon: "Kumon",
  imn: "IMN Law", "robotic-arm": "Robotic Arm", gauntlet: "Gauntlet", miza: "MizaAI",
};
const name = (item) => short[item.id] || item.title || item.company;
const spread = (items, from, to) =>
  [...items].reverse().map((item, i, all) => ({
    item,
    x: from + ((to - from) * i) / (all.length - 1),
  }));

const work = spread(jobs, 520, 1130);
const build = spread(projects, 520, 1130);
const [kumon, shattemuc, ta] = [...otherWork].reverse();
const teach = [
  { item: kumon, x: 60 },
  { item: shattemuc, x: 190 },
  { item: ta, x: 825 },
];

function Stop({ item, x, y, line, slant, delay }) {
  return (
    <a href={`#${item.id}`} className={`stop ${line}`} style={{ animationDelay: `${delay}s` }}>
      <circle cx={x} cy={y} r="22" fill="transparent" />
      <circle cx={x} cy={y} r="8.5" className={item.upcoming ? "dot soon" : "dot"} />
      {slant ? (
        <text transform={`translate(${x - 3} ${y + 27}) rotate(38)`}>{name(item)}</text>
      ) : (
        <text x={x} y={y - 24} textAnchor="middle">{name(item)}</text>
      )}
    </a>
  );
}

export default function SystemMap() {
  const last = work.at(-1).x;
  const before = work.at(-2).x;
  return (
    <nav className="map" aria-label="Map of everything on this page">
      <svg viewBox="32 28 1165 392">
        <g className="tracks" aria-hidden="true">
          <path className="work" pathLength="1" d={`M330 178 H372 Q384 178 392 170 L446 108 Q454 100 466 100 H${before}`} />
          <path className="work soon" d={`M${before} 100 H${last}`} />
          <path className="teach" pathLength="1" d="M60 200 H825" />
          <path className="build" pathLength="1" d="M330 222 H372 Q384 222 392 230 L446 292 Q454 300 466 300 H1130" />
        </g>
        {teach.map((s, i) => <Stop key={s.item.id} {...s} y={200} line="teach" delay={0.2 + i * 0.45} />)}
        {work.map((s, i) => <Stop key={s.item.id} {...s} y={100} line="work" delay={0.7 + i * 0.12} />)}
        {build.map((s, i) => <Stop key={s.item.id} {...s} y={300} line="build" slant delay={0.7 + i * 0.09} />)}
        <g className="hub">
          <rect x="318" y="164" width="24" height="72" rx="12" />
          <text x="330" y="146" textAnchor="middle">Northwestern</text>
        </g>
      </svg>
    </nav>
  );
}
