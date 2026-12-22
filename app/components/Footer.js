"use client";

import { useSyncExternalStore } from "react";
import { isPaused, subscribe, toggleMotion } from "@/app/lib/motion";

export default function Footer() {
  const paused = useSyncExternalStore(subscribe, isPaused, () => false);

  return (
    <footer className="footer">
      <span>© 2026 AU</span>
      <button type="button" onClick={toggleMotion}>
        {paused ? "Play background" : "Pause background"}
      </button>
    </footer>
  );
}
