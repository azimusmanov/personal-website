"use client";
import { useEffect, useState } from "react";
import { projects } from "@/app/data/site";
import { stationName } from "@/app/data/short";

// The FIND display from an R160 car. The screen on the left says which line
// you're on. The LEDs show the current stop in red, what's coming up in amber,
// and what each project was built with in green, where transfers would be.
// Scrolling the list below moves the train.
export default function Find({ children }) {
  const [at, setAt] = useState(-1);

  useEffect(() => {
    const stops = projects.map((p) => document.getElementById(p.id));
    let frame = 0;
    const update = () => {
      frame = 0;
      const display = document.querySelector(".find").getBoundingClientRect();
      const line = display.bottom + Math.min(180, (innerHeight - display.bottom) * 0.35);
      const now = stops.findLastIndex((el) => el.getBoundingClientRect().top < line);
      stops.forEach((el, i) => el.toggleAttribute("data-here", i === now));
      setAt(now);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  const first = Math.max(at, 0);
  const ahead = projects.slice(first);
  const status = at < 0 ? "Next Stop" : first === projects.length - 1 ? "Last Stop" : "This is";

  return (
    <div className="find">
      <div className="lcd">{children}</div>
      <nav className="leds" aria-label="Projects, in order">
        <ol key={first}>
          {ahead.map((p, i) => (
            <li key={p.id} style={{ "--i": i }} className={i === 0 ? "now" : undefined}>
              <a href={`#${p.id}`} aria-current={i === 0 && at >= 0 ? "true" : undefined}>
                {i === 0 && <span className="status">{status}</span>}
                <span className="stop-name">{stationName(p)}</span>
                <span className="transfers" aria-hidden="true">{p.tags.slice(0, 2).join("-")}</span>
              </a>
            </li>
          ))}
        </ol>
        <div className="ticks" aria-hidden="true">
          {projects.slice(1).map((p, i) => (
            <span key={p.id} style={{ "--i": i + 1 }}><b>{i + 2}</b> Stops</span>
          ))}
        </div>
      </nav>
    </div>
  );
}
