"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { isStill } from "@/app/lib/motion";

// Lets things marked data-reveal rise into place the first time they're scrolled
// to. Only what starts below the screen is ever hidden, and only once this runs.
export default function Reveals() {
  const path = usePathname();

  useEffect(() => {
    if (isStill()) return;
    const seen = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.removeAttribute("data-waiting");
        seen.unobserve(target);
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    const waiting = [...document.querySelectorAll("[data-reveal]")].filter((el) => el.getBoundingClientRect().top > innerHeight);
    for (const el of waiting) {
      el.setAttribute("data-waiting", "");
      seen.observe(el);
    }
    return () => {
      seen.disconnect();
      waiting.forEach((el) => el.removeAttribute("data-waiting"));
    };
  }, [path]);

  return null;
}
