"use client";

import { useSyncExternalStore } from "react";

export const WIDE = "(min-width: 960px)";

export const isWide = () => window.matchMedia(WIDE).matches;

// A row asked for from outside its list (the boot priority strip), kept until the list mounts.
let pending = null;

export function requestRow(id) {
  pending = id;
  window.dispatchEvent(new CustomEvent("bios:select"));
}

export function takeRow() {
  const id = pending || window.location.hash.slice(1);
  pending = null;
  return id;
}

const everySecond = (tick) => {
  const timer = setInterval(tick, 1000);
  return () => clearInterval(timer);
};

// "HH:MM|Fri 25 Dec, 2026" in the visitor's own time; empty while prerendering.
function now() {
  const d = new Date();
  const time = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  const weekday = d.toLocaleDateString("en-US", { weekday: "short" });
  const month = d.toLocaleDateString("en-US", { month: "short" });
  return `${time}|${weekday} ${d.getDate()} ${month}, ${d.getFullYear()}`;
}

export const useClock = () => useSyncExternalStore(everySecond, now, () => "--:--| ");
