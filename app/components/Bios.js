"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import Icon from "./Icons";
import { requestRow, useClock } from "@/app/lib/store";

const sections = [
  { href: "/work", label: "Experience", caption: "Most recent first", icon: "experience" },
  { href: "/projects", label: "Projects", caption: "Things I've built", icon: "projects" },
  { href: "/contact", label: "Contact", caption: "Direct", icon: "contact" },
];

const chain = {
  bcgx: "BCG X",
  emc: "EMC",
  briteco: "BriteCo",
  comed: "ComEd",
  sensify: "Sensify",
  outlier: "Outlier",
};

const keys = [
  ["↑ ↓", "Move"],
  ["← →", "Change menu"],
  ["Enter", "Select / open"],
  ["Esc", "Back to EZ Mode"],
  ["F1", "General Help"],
  ["F7", "EZ / Advanced Mode"],
  ["F10", "Download CV"],
];

function InfoBar({ profile, jobs }) {
  const [time, date] = useClock().split("|");
  return (
    <header className="infobar">
      <div className="clock">
        <p className="time">{time}</p>
        <p className="date">{date}</p>
        <p className="owner">{profile.name}</p>
      </div>
      <div className="readouts">
        <dl className="big">
          <div>
            <dt>Next</dt>
            <dd>BCG X</dd>
          </div>
          <div>
            <dt>Major</dt>
            <dd>Comp Eng</dd>
          </div>
        </dl>
        <dl className="specs">
          <div>
            <dt>School</dt>
            <dd>Northwestern University</dd>
          </div>
          <div>
            <dt>Degree</dt>
            <dd>Computer Engineering</dd>
          </div>
          <div>
            <dt>Minor</dt>
            <dd>Machine Learning</dd>
          </div>
          <div>
            <dt>Next role</dt>
            <dd>Forward deployed AI engineering</dd>
          </div>
        </dl>
      </div>
      <nav className="boot" aria-label="Experience, most recent first">
        <p>Boot Priority</p>
        <ol>
          {jobs.map((job, i) => (
            <li key={job.id}>
              <Link href={`/work#${job.id}`} scroll={false} onClick={() => requestRow(job.id)} title={job.company}>
                <b>{i + 1}</b>
                {chain[job.id] || job.company}
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </header>
  );
}

export default function Bios({ profile, jobs, cv, children }) {
  const path = usePathname().replace(/(.)\/$/, "$1");
  const router = useRouter();
  const ez = path === "/";
  const help = useRef(null);
  const lastAdvanced = useRef("/work");

  useEffect(() => {
    if (!ez) lastAdvanced.current = path;
  }, [ez, path]);

  useEffect(() => {
    function onKey(e) {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      const dialog = help.current;
      if (e.key === "F1") {
        e.preventDefault();
        if (dialog.open) dialog.close();
        else dialog.showModal();
        return;
      }
      if (dialog.open) return;
      if (e.key === "F7") {
        e.preventDefault();
        router.push(ez ? lastAdvanced.current : "/");
      } else if (e.key === "F10") {
        e.preventDefault();
        window.open(cv, "_blank", "noopener");
      } else if (e.key === "Escape" && !ez) {
        router.push("/");
      } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        const step = e.key === "ArrowRight" ? 1 : -1;
        const at = sections.findIndex((s) => s.href === path);
        const next = at < 0 ? (step > 0 ? 0 : sections.length - 1) : (at + step + sections.length) % sections.length;
        e.preventDefault();
        router.push(sections[next].href);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cv, ez, path, router]);

  return (
    <div className={`bios ${ez ? "is-ez" : "is-adv"}`}>
      <div className="titlebar">
        <Link href="/" className="brand">
          <span>AU</span> BIOS
        </Link>
        <nav className="modes" aria-label="Setup mode">
          <Link href="/" aria-current={ez ? "page" : undefined}>
            EZ Mode
          </Link>
          <Link href="/work" aria-current={ez ? undefined : "page"}>
            Advanced
          </Link>
        </nav>
        <a className="cv" href={cv} target="_blank" rel="noopener noreferrer">
          CV<span className="pdf">.pdf</span>
        </a>
      </div>

      <InfoBar profile={profile} jobs={jobs} />

      <div className="stage">
        {!ez && (
          <nav className="tiles" aria-label="Sections">
            {sections.map((s) => (
              <Link key={s.href} href={s.href} aria-current={path === s.href ? "page" : undefined}>
                <Icon name={s.icon} />
                <small>{s.caption}</small>
                <strong>{s.label}</strong>
              </Link>
            ))}
          </nav>
        )}
        <main>{children}</main>
      </div>

      <footer className="keybar">
        <span className="hint">↑↓ Move</span>
        <span className="hint">←→ Menu</span>
        <span className="hint">Enter Select</span>
        <span className="hint">Esc Back</span>
        <button type="button" onClick={() => help.current.showModal()}>
          <kbd>F1</kbd> Help
        </button>
        <button type="button" onClick={() => router.push(ez ? lastAdvanced.current : "/")}>
          <kbd>F7</kbd> {ez ? "Advanced" : "EZ Mode"}
        </button>
        <a href={cv} target="_blank" rel="noopener noreferrer">
          <kbd>F10</kbd> CV
        </a>
        <span className="copy">© 2026 AU</span>
      </footer>

      <dialog ref={help} className="help" aria-labelledby="help-title" onClick={(e) => e.target === help.current && help.current.close()}>
        <div>
          <h2 id="help-title">General Help</h2>
          <dl>
            {keys.map(([key, what]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{what}</dd>
              </div>
            ))}
          </dl>
          <p>Every item also works with a tap or click.</p>
          <form method="dialog">
            <button>OK</button>
          </form>
        </div>
      </dialog>
    </div>
  );
}
