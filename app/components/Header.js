"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { pages } from "@/app/data/pages";
import { links, profile } from "@/app/data/site";

// A thin bar of frosted glass. On a phone the links open as a full sheet.
export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && close();
    const wide = window.matchMedia("(min-width: 48rem)");
    document.documentElement.style.overflow = "hidden";
    addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      document.documentElement.style.overflow = "";
      removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header className={open ? "bar open" : "bar"}>
      <div className="wrap">
        <Link href="/" className="name" onClick={close}>{profile.name}</Link>
        <button type="button" className="toggle" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Menu"} onClick={() => setOpen(!open)}>
          <i /><i />
        </button>
        <nav id="menu" aria-label="Main">
          {pages.map((p, i) => (
            <Link key={p.id} href={p.href} style={{ "--i": i }} aria-current={path.startsWith(p.href) ? "page" : undefined} onClick={close}>{p.label}</Link>
          ))}
          <a href={links.cv} style={{ "--i": pages.length }} target="_blank" rel="noopener noreferrer" onClick={close}>CV</a>
        </nav>
      </div>
    </header>
  );
}
