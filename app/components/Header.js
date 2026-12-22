"use client";
import { usePathname } from "next/navigation";
import { links } from "@/app/data/site";
import { lines } from "@/app/data/lines";
import Bullet from "./Bullet";
import Go from "./Go";

// The black sign across the top. Its stripe takes the color of the line you're
// on. Phones get the lines along the bottom, where a thumb reaches.
export default function Header() {
  const path = usePathname();
  const here = lines.find((l) => path.startsWith(l.href))?.id;

  return (
    <header className="header" data-line={here}>
      <div className="wrap">
        <Go href="/" className="mark" aria-current={path === "/" ? "page" : undefined}>Azim Usmanov</Go>
        <nav aria-label="Main">
          {lines.map((l) => (
            <Go key={l.id} href={l.href} aria-current={here === l.id ? "page" : undefined}>
              <Bullet id={l.id} />
              <span className={l.tab ? "long" : undefined}>{l.label}</span>
              {l.tab && <span className="tab" aria-hidden="true">{l.tab}</span>}
            </Go>
          ))}
        </nav>
        <a className="cv" href={links.cv} target="_blank" rel="noopener noreferrer">CV</a>
      </div>
    </header>
  );
}
