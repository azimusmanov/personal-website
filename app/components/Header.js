"use client";
import { usePathname } from "next/navigation";
import { links, profile } from "@/app/data/site";
import { lines } from "@/app/data/lines";
import Bullet from "./Bullet";
import Go from "./Go";
import NameBullets from "./NameBullets";

// The black sign across the top of every page but Home, whose own sign does this
// job. Phones get the lines along the bottom, where a thumb reaches.
export default function Header() {
  const path = usePathname();
  const here = lines.find((l) => path.startsWith(l.href))?.id;

  if (path === "/") return null;
  return (
    <header className="header">
      <div className="wrap">
        <Go href="/" className="mark"><span className="said">{profile.name}</span><NameBullets /></Go>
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
