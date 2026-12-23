"use client";
import { useSyncExternalStore } from "react";
import { isStill, subscribe, toggleMotion } from "@/app/lib/motion";

export default function Motion() {
  const still = useSyncExternalStore(subscribe, isStill, () => false);
  return <button type="button" onClick={toggleMotion}>{still ? "Play motion" : "Pause motion"}</button>;
}
