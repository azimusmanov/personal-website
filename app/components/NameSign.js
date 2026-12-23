import { profile } from "@/app/data/site";
import { dots, typeset } from "@/app/lib/dots";

// The amber side sign of an R160, copied dot for dot from photos of the real
// ones: destinations are nine LEDs tall, beside a route letter that's twenty.
const font = {
  A: "001100 011110 110011 110011 110011 111111 110011 110011 110011",
  Z: "111111 000011 000011 000110 001100 011000 110000 110000 111111",
  I: "1111 0110 0110 0110 0110 0110 0110 0110 1111",
  M: "1100011 1110111 1111111 1101011 1100011 1100011 1100011 1100011 1100011",
  U: "110011 110011 110011 110011 110011 110011 110011 110011 011110",
  S: "011110 110011 110000 111000 011110 000111 000011 110011 011110",
  N: "1100011 1100011 1110011 1111011 1101111 1100111 1100011 1100011 1100011",
  O: "011110 110011 110011 110011 110011 110011 110011 110011 011110",
  V: "110011 110011 110011 110011 110011 110011 011110 011110 001100",
};
const ROUTE = [
  "000011110000", "000111111000", "000111111000", "001110011100", "001110011100", "011110011110", "011100001110",
  "011100001110", "111100001111", "111000000111", "111000000111", "111000000111", "111111111111", "111111111111",
  "111111111111", "111000000111", "111000000111", "111000000111", "111000000111", "111000000111",
];
const TALL = 9;
const TEXT_X = 17;

// A halo, the LED, and its hot center
function Lit({ d, glow }) {
  return (
    <>
      {glow && <path className="halo" d={d} filter={`url(#${glow})`} />}
      <path className="dot" d={d} />
      <path className="hot" d={d} />
    </>
  );
}

function Sign({ id, lines, className }) {
  const set = lines.map((line) => typeset(line, font));
  const wide = Math.max(...set.map((s) => s.width));
  const step = TALL + 2;
  const top = Math.floor((22 - lines.length * step) / 2);
  const [w, h] = [TEXT_X + wide + 1, 22];
  const d = dots(ROUTE, 1, 1) + set.map((s, i) => s.draw(TEXT_X, 1 + top + i * step)).join("");
  return (
    <svg className={`led-sign ${className}`} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <defs>
        <filter id={id} x="-5%" y="-20%" width="110%" height="140%"><feGaussianBlur stdDeviation="0.75" /></filter>
        <pattern id={`${id}-off`} width="1" height="1" patternUnits="userSpaceOnUse"><circle cx="0.5" cy="0.5" r="0.3" /></pattern>
      </defs>
      <rect className="unlit" fill={`url(#${id}-off)`} width="14" height="22" />
      <rect className="unlit" fill={`url(#${id}-off)`} x={TEXT_X - 1} y={top} width={wide + 2} height={lines.length * step} />
      <Lit d={d} glow={id} />
    </svg>
  );
}

const name = profile.name.toUpperCase();

// One line where there's room, two beside the route letter on a phone
export function NameSign() {
  return (
    <>
      <span className="said">{profile.name}</span>
      <Sign id="led-wide" className="one-line" lines={[name]} />
      <Sign id="led-tall" className="two-line" lines={name.split(" ")} />
    </>
  );
}

// The same letters, small, for the top of every page
export function NameTag() {
  const text = typeset(name, font);
  return (
    <>
      <span className="said">{profile.name}</span>
      <svg className="led-sign tag" viewBox={`0 0 ${text.width} ${TALL}`} aria-hidden="true"><Lit d={text.draw(0, 0)} /></svg>
    </>
  );
}
