// Whether background motion runs. Follows the system setting until the footer
// button says otherwise.
const listeners = new Set();
let choice = null;

const system = () => window.matchMedia("(prefers-reduced-motion: reduce)");

export const isStill = () => choice ?? system().matches;

export function subscribe(listener) {
  const query = system();
  listeners.add(listener);
  query.addEventListener("change", listener);
  return () => {
    listeners.delete(listener);
    query.removeEventListener("change", listener);
  };
}

export function toggleMotion() {
  choice = !isStill();
  document.documentElement.toggleAttribute("data-still", choice);
  listeners.forEach((listener) => listener());
}
