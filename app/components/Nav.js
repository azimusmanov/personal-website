"use client";
import { useEffect, useState } from "react";
import { links } from "@/app/data/site";

const items = [
  ["about", "About"],
  ["work", "Work"],
  ["projects", "Projects"],
  ["contact", "Contact"],
];

export default function Nav() {
  const [here, setHere] = useState("");

  useEffect(() => {
    const sections = [...document.querySelectorAll("[data-scene]")];
    // Sections drift in as they arrive.
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) e.target.classList.add("in");
      },
      { rootMargin: "0px 0px -18% 0px" }
    );
    // Whichever section crosses the middle of the screen is the current one.
    const current = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setHere(e.target.dataset.nav || "");
      },
      { rootMargin: "-45% 0px -54% 0px" }
    );
    document.documentElement.classList.add("motion");
    sections.forEach((s) => {
      seen.observe(s);
      current.observe(s);
    });
    return () => {
      seen.disconnect();
      current.disconnect();
    };
  }, []);

  return (
    <header className="nav">
      <a href="#top" className="mark" aria-label="AU, back to top">AU</a>
      <nav aria-label="Main">
        {items.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={here === id ? "true" : undefined}>
            {label}
          </a>
        ))}
        <a href={links.cv} target="_blank" rel="noopener noreferrer">CV</a>
      </nav>
    </header>
  );
}
