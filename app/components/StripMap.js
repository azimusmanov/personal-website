"use client";
import { useEffect, useRef, useState } from "react";
import { jobs, otherWork, projects } from "@/app/data/site";
import { lineOf } from "@/app/data/lines";
import { stationName } from "@/app/data/short";
import { isStill, subscribe } from "@/app/lib/motion";
import Bullet from "./Bullet";
import Go from "./Go";

// The strip map over the windows of an R188: one straight line, an LED for each
// stop, names on the slant, and the transfers hanging underneath. Here you can
// transfer to whatever a stop was built with.
const WIDTH = 1180;
const FIRST = 30;
const GAP = 63;
const Y = 126;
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

const transfers = { Python: "Py", TypeScript: "TS", JavaScript: "JS", React: "R", "Next.js": "N", C: "C", "C++": "C+", "C#": "C#", ESP32: "E" };
const offered = (tags) => tags.filter((tag) => transfers[tag]).slice(0, 3);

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
    box.scrollTo({ left: (stops[at].x / WIDTH) * box.scrollWidth - box.clientWidth / 2, behavior: isStill() ? "auto" : "smooth" });
  }, [at]);

  const here = stops[at];
  return (
    <nav className="strip" aria-label="Map of the site">
      <p className="readout" aria-hidden="true">
        <span>{at === end ? "Last stop" : "This is"}</span> <b key={at}>{stationName(here.item)}</b>
      </p>
      <div className="strip-scroll" ref={strip} onPointerDown={() => (touched.current = true)} onWheel={() => (touched.current = true)} onFocus={() => (touched.current = true)}>
        <div className="strip-line">
          <svg viewBox={`0 0 ${WIDTH} 208`}>
            <g aria-hidden="true">
              {spans.map(({ line, from, to }, i) => (
                <path key={line} className={`bar ${line}`} d={`M${i ? from - GAP / 2 : from} ${Y} H${i < 2 ? to + GAP / 2 : to - GAP}`} />
              ))}
              <circle className="cap outside" cx={stops[0].x} cy={Y} r="7" />
              <path className="bar work soon" d={`M${stops[end - 1].x + 12} ${Y} H${stops[end].x}`} />
              <circle className="cap work" cx={stops[end].x} cy={Y} r="11" />
            </g>
            {stops.map(({ item, line, x }, i) => {
              const state = i < at ? "led off" : i === at ? "led now" : "led";
              return (
                <Go key={item.id} href={`/${line}#${item.id}`} className={i === at ? "stop here" : i < at ? "stop past" : "stop"}>
                  <circle cx={x} cy={Y} r="24" fill="transparent" />
                  <circle cx={x} cy={Y} r="7.5" className="socket" />
                  <circle cx={x} cy={Y} r="4.8" className={state} />
                  <text className="name" transform={`translate(${x + 3} ${Y - 18}) rotate(-45)`}>{stationName(item)}</text>
                  {offered(item.tags).map((tag, k) => (
                    <g key={tag} aria-hidden="true">
                      <circle className="change" cx={x} cy={Y + 28 + k * 22} r="9" />
                      <text className="short" x={x} y={Y + 31.4 + k * 22} textAnchor="middle">{transfers[tag]}</text>
                    </g>
                  ))}
                </Go>
              );
            })}
          </svg>
          <div className="sections">
            {spans.map(({ line, from }) => (
              <Go key={line} href={`/${line}`} style={{ left: `${((from - 8) / WIDTH) * 100}%` }}><Bullet id={line} />{lineOf(line).label}</Go>
            ))}
          </div>
        </div>
      </div>
      <p className="key" aria-hidden="true">
        <span>Transfers</span>
        {Object.entries(transfers).map(([tag, short]) => <span key={tag}><i>{short}</i>{tag}</span>)}
      </p>
    </nav>
  );
}
