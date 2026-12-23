import { profile } from "@/app/data/site";
import { dots, typeset } from "@/app/lib/dots";

// The amber side sign of an R160, copied dot for dot from photos of the real
// ones: destinations are nine LEDs tall, beside a route letter that's twenty.
// Here the route letter is also the first letter of the name.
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
const [first, ...rest] = profile.name;
const text = typeset(rest.join("").toUpperCase(), font);
const [TEXT_X, TEXT_Y] = [15, 6.5]; // centered on the big letter, half a dot off its grid
const [W, H] = [TEXT_X + text.width + 1, 22];
const d = dots(ROUTE, 1, 1) + text.draw(TEXT_X, TEXT_Y);

export default function NameSign() {
  return (
    <>
      <span className="said">{first + rest.join("")}</span>
      <svg className="led-sign" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <defs>
          <filter id="halo" x="-5%" y="-20%" width="110%" height="140%"><feGaussianBlur stdDeviation="0.75" /></filter>
          <pattern id="led-off" width="1" height="1" patternUnits="userSpaceOnUse"><circle cx="0.5" cy="0.5" r="0.3" /></pattern>
        </defs>
        <rect className="unlit" fill="url(#led-off)" width="14" height={H} />
        <rect className="unlit" fill="url(#led-off)" transform="translate(0 0.5)" x="14" y="5" width={W - 14} height="11" />
        <path className="halo" d={d} filter="url(#halo)" />
        <path className="dot" d={d} />
        <path className="hot" d={d} />
      </svg>
    </>
  );
}
