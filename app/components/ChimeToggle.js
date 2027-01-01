"use client";
import { useSyncExternalStore } from "react";
import { isChimeOn, subscribeChime, toggleChime } from "@/app/lib/chime";

export default function ChimeToggle() {
  const on = useSyncExternalStore(subscribeChime, isChimeOn, () => false);
  return (
    <button type="button" className="chime" aria-pressed={on} onClick={toggleChime}>
      Door chime: {on ? "on" : "off"}
    </button>
  );
}
