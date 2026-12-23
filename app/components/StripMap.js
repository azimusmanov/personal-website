"use client";
import { useEffect, useRef, useState } from "react";
import { jobs, otherWork, projects } from "@/app/data/site";
import { lineOf, lines } from "@/app/data/lines";
import { stationName } from "@/app/data/short";
import { isStill, subscribe } from "@/app/lib/motion";
import Go from "./Go";

// The strip map over the windows of an R188: one straight line, an LED for each
// stop, names on the slant, and the transfers hanging underneath. Here you can
// transfer to whatever a stop was built with.
const FIRST = 252;
const GAP = 51;
const Y = 158;
const LAST_PAUSE = 4;

const sections = [["outside", otherWork], ["projects", projects], ["work", jobs]];
const stops = sections
  .flatMap(([line, items]) => [...items].reverse().map((item) => ({ item, line })))
  .map((stop, i) => ({ ...stop, x: FIRST + i * GAP }));
const end = stops.length - 1;
const spans = sections.map(([line]) => {
  const own = stops.filter((s) => s.line === line);
  return { line, from: own[0].x, to: own.at(-1).x };
});

const transfers = {
  Python: ["Py", "#0039a6"], TypeScript: ["TS", "#b933ad"], JavaScript: ["JS", "#fccc0a", "#000"], React: ["R", "#00add0", "#000"],
  "Next.js": ["N", "#a7a9ac", "#000"], C: ["C", "#ff6319", "#000"], "C++": ["C+", "#996633"], "C#": ["C#", "#00933c", "#000"], ESP32: ["E", "#ee352e", "#000"],
};
const offered = (tags) => tags.filter((tag) => transfers[tag]).slice(0, 3);

function Transfer({ tag, x, y }) {
  const [short, fill, ink = "#fff"] = transfers[tag];
  return (
    <g aria-hidden="true">
      <circle cx={x} cy={y} r="8" fill={fill} />
      <text className="short" x={x} y={y + 3.2} textAnchor="middle" fill={ink}>{short}</text>
    </g>
  );
}

export default function StripMap() {
  const [at, setAt] = useState(0);
  const strip = useRef(null);
  const touched = useRef(false);

  // The train leaves once the map is on screen, waits at the last stop, and
  // goes around again.
  useEffect(() => {
    let timer = 0;
    let visible = false;
    let hold = 0;
    const run = () => {
      clearInterval(timer);
      if (!visible || isStill()) return;
      timer = setInterval(() => setAt((now) => {
        if (now < end) return now + 1;
        hold += 1;
        if (hold < LAST_PAUSE * 2) return now;
        hold = 0;
        return 0;
      }), 1300);
    };
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    }, { threshold: 0.4 });
    seen.observe(strip.current);
    const unsubscribe = subscribe(run);
    return () => {
      clearInterval(timer);
      seen.disconnect();
      unsubscribe();
    };
  }, []);

  // On a phone the strip is wider than the screen, so it follows the train
  // until someone takes over.
  useEffect(() => {
    const box = strip.current;
    if (touched.current || at === 0 || box.scrollWidth <= box.clientWidth) return;
    box.scrollTo({ left: (stops[at].x / 1180) * box.scrollWidth - box.clientWidth / 2, behavior: isStill() ? "auto" : "smooth" });
  }, [at]);

  const here = stops[at];
  return (
    <nav className="strip" aria-label="Map of the site">
      <div className="strip-scroll" ref={strip} onPointerDown={() => (touched.current = true)} onWheel={() => (touched.current = true)} onFocus={() => (touched.current = true)}>
        <svg viewBox="0 0 1180 286">
          <g aria-hidden="true">
            <text className="readout" x="18" y="42">{at === end ? "Last stop" : "This is"}</text>
            <text className="readout stop-readout" x="18" y="66">{stationName(here.item)}</text>
            <text className="line-name" x="18" y="262">Azim Line</text>
          </g>
          {lines.map((l, i) => (
            <Go key={l.id} href={l.href} className={`route ${l.id}`} aria-label={l.label}>
              <circle className="disc" cx={38 + i * 46} cy="138" r="19" />
              <text x={38 + i * 46} y="146" textAnchor="middle" fill={l.id === "work" ? "#000" : "#fff"}>{l.letter}</text>
              <circle className="socket" cx={38 + i * 46} cy="176" r="6" />
              <circle className={l.id === here.line || (l.id === "contact" && at === end) ? "led" : "led off"} cx={38 + i * 46} cy="176" r="3.8" />
            </Go>
          ))}

          <g aria-hidden="true">
            {spans.map(({ line, from, to }, i) => (
              <g key={line}>
                <path className={`bar ${line}`} d={`M${i ? from - GAP / 2 : from} ${Y} H${i < 2 ? to + GAP / 2 : to - GAP}`} />
                {i > 0 && <path className="border-line" d={`M${from - GAP / 2} ${Y - 13} l104 -104`} />}
                <text className="section" x={from - 8} y="262">{lineOf(line).label}</text>
              </g>
            ))}
            <circle className="cap outside" cx={stops[0].x} cy={Y} r="8" />
            <path className="bar work soon" d={`M${stops[end - 1].x + 11} ${Y} H${stops[end].x}`} />
            <circle className="cap work" cx={stops[end].x} cy={Y} r="11" />
          </g>

          {stops.map(({ item, line, x }, i) => {
            const state = i < at ? "led off" : i === at ? "led now" : item.upcoming ? "led last" : "led";
            return (
              <Go key={item.id} href={`/${line}#${item.id}`} className={i === at ? "stop here" : i < at ? "stop past" : "stop"}>
                <circle cx={x} cy={Y} r="22" fill="transparent" />
                <circle cx={x} cy={Y} r="7" className="socket" />
                <circle cx={x} cy={Y} r="4.6" className={state} />
                <text className="name" transform={`translate(${x + 3} ${Y - 17}) rotate(-45)`}>{stationName(item)}</text>
                {offered(item.tags).map((tag, k) => <Transfer key={tag} tag={tag} x={x} y={Y + 26 + k * 19} />)}
              </Go>
            );
          })}
        </svg>
      </div>
      <p className="key" aria-hidden="true">
        <span>Transfer is available to</span>
        {Object.entries(transfers).map(([tag, [short, fill, ink = "#fff"]]) => (
          <span key={tag}><i style={{ background: fill, color: ink }}>{short}</i>{tag}</span>
        ))}
      </p>
    </nav>
  );
}
