"use client";
import { useSyncExternalStore } from "react";
import { monthsUntil } from "@/app/lib/countdown";
import Bullet from "./Bullet";
import ChimeToggle from "./ChimeToggle";
import Go from "./Go";

// A platform countdown clock for the next job, counting months where the real
// ones count minutes. `built` is the count when the site was built, shown until
// the reader's own date takes over.
const everyMinute = (update) => {
  const timer = setInterval(update, 60_000);
  return () => clearInterval(timer);
};

export default function Countdown({ job, built }) {
  const months = useSyncExternalStore(everyMinute, () => monthsUntil(job.starts), () => built);
  const due = months ? `${months} ${months === 1 ? "month" : "months"} away` : "now";

  return (
    <section className="clock" aria-label="Countdown">
      <Go href={`/work#${job.id}`} className="arrival" aria-label={`${job.company}, ${due}`}>
        <span className="arrival-order">1.</span>
        <Bullet id="work" />
        <span className="arrival-to">{job.company}</span>
        <span className="arrival-in">{months ? <><b>{months}</b> mo</> : <b>Now</b>}</span>
      </Go>
      <div className="clock-foot">
        <p>{job.period} · {job.location}</p>
        <ChimeToggle />
      </div>
    </section>
  );
}
