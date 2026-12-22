"use client";

import { useEffect, useRef } from "react";

/* A heading whose red and blue halves slide together when it comes into view. */
export default function Split({ as: Tag = "h2", children, className = "", ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("seen");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`split ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
