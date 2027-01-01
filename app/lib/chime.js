// Two falling notes, like the ones before the doors close, made here so there's
// no recording to load. Off until someone asks for it.
const listeners = new Set();
let on = false;
let audio = null;

export const isChimeOn = () => on;

export function subscribeChime(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function chime() {
  if (!on) return;
  audio ||= new AudioContext();
  audio.resume();
  [659.25, 523.25].forEach((pitch, i) => {
    const at = audio.currentTime + i * 0.4;
    const tone = audio.createOscillator();
    const level = audio.createGain();
    tone.frequency.value = pitch;
    level.gain.setValueAtTime(0, at);
    level.gain.linearRampToValueAtTime(0.12, at + 0.02);
    level.gain.exponentialRampToValueAtTime(0.001, at + 0.7);
    tone.connect(level).connect(audio.destination);
    tone.start(at);
    tone.stop(at + 0.7);
  });
}

// Rings once on the way on, so it's clear what was turned on
export function toggleChime() {
  on = !on;
  listeners.forEach((listener) => listener());
  chime();
}
