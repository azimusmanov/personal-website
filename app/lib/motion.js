// Whether the background moves: off by default for people who ask for less
// motion, and anyone can switch it either way from the footer.
const listeners = new Set();
const query =
  typeof window === "undefined" ? null : window.matchMedia("(prefers-reduced-motion: reduce)");
let choice = null;

const notify = () => {
  document.documentElement.dataset.motion = isPaused() ? "paused" : "playing";
  listeners.forEach((listener) => listener());
};

export function isPaused() {
  return choice ?? query?.matches ?? false;
}

export function toggleMotion() {
  choice = !isPaused();
  notify();
}

export function subscribe(listener) {
  listeners.add(listener);
  query?.addEventListener("change", notify);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) query?.removeEventListener("change", notify);
  };
}
