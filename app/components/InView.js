"use client";
import { useEffect, useRef } from "react";

// Holds its animations at the start until it's on screen.
export default function InView({ children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      entry.target.setAttribute("data-seen", "");
      seen.disconnect();
    }, { threshold: 0.35 });
    seen.observe(ref.current);
    return () => seen.disconnect();
  }, []);
  return <div ref={ref} {...rest}>{children}</div>;
}
