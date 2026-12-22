"use client";
import { useEffect, useState } from "react";
import { links } from "@/app/data/site";

const lines = [
  ["work", "W", "Work"],
  ["other", "T", "Outside of tech"],
  ["projects", "P", "Projects"],
];

// The black sign across the top. Its stripe takes the color of the line you're on.
export default function Sign() {
  const [here, setHere] = useState("top");

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setHere(e.target.id);
      },
      { rootMargin: "-40% 0px -59% 0px" }
    );
    document.querySelectorAll("main > section").forEach((s) => seen.observe(s));
    return () => seen.disconnect();
  }, []);

  return (
    <header className="sign" data-line={here}>
      <div className="wrap">
        <a href="#top" className="mark">Azim Usmanov</a>
        <nav aria-label="Main">
          {lines.map(([id, letter, label]) => (
            <a key={id} href={`#${id}`} aria-current={here === id ? "true" : undefined}>
              <span className={`bullet ${id}`} aria-hidden="true">{letter}</span>
              <span className="label">{label}</span>
            </a>
          ))}
          <a href="#contact" aria-current={here === "contact" ? "true" : undefined}>Contact</a>
          <a href={links.cv} target="_blank" rel="noopener noreferrer">CV</a>
        </nav>
      </div>
    </header>
  );
}
