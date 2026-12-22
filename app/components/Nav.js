"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { links } from "@/app/data/site";

const sections = [
  ["work", "Work"],
  ["projects", "Projects"],
  ["contact", "Contact"],
];

export default function Nav() {
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const { id } = entry.target;
          if (entry.isIntersecting) setCurrent(id);
          else setCurrent((now) => (now === id ? null : now));
        }
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );
    for (const [id] of sections) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header className="nav">
      <Link href="/#top" className="nav-home">
        AU
      </Link>
      <nav aria-label="Main">
        {sections.map(([id, label]) => (
          <a key={id} href={`/#${id}`} aria-current={current === id ? "true" : undefined}>
            {label}
          </a>
        ))}
        <a href={links.cv} target="_blank" rel="noopener noreferrer">
          CV
        </a>
      </nav>
    </header>
  );
}
