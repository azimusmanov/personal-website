import { dots, typeset } from "@/app/lib/dots";

// The side sign of an R211, copied dot for dot from a photo: a full-color route
// bullet on a panel 32 LEDs square, then two lines of white letters, twelve
// LEDs tall, on a finer panel beside it.
const font = {
  A: "00111100 01111110 11100111 11000011 11000011 11000011 11111111 11111111 11000011 11000011 11000011 11000011",
  B: "11111100 11111110 11000111 11000011 11000110 11111100 11111110 11000111 11000011 11000111 11111110 11111100",
  C: "00111100 01111110 11100111 11000011 11000000 11000000 11000000 11000000 11000011 11100111 01111110 00111100",
  D: "11111100 11111110 11000111 11000011 11000011 11000011 11000011 11000011 11000011 11000111 11111110 11111100",
  E: "11111111 11111111 11000000 11000000 11000000 11111110 11111110 11000000 11000000 11000000 11111111 11111111",
  G: "00111100 01111110 11100111 11000011 11000000 11001111 11001111 11000011 11000011 11100111 01111110 00111100",
  H: "11000011 11000011 11000011 11000011 11000011 11111111 11111111 11000011 11000011 11000011 11000011 11000011",
  I: "111111 111111 001100 001100 001100 001100 001100 001100 001100 001100 111111 111111",
  L: "11000000 11000000 11000000 11000000 11000000 11000000 11000000 11000000 11000000 11000000 11111111 11111111",
  M: "1100000011 1110000111 1111001111 1111111111 1101111011 1100110011 1100000011 1100000011 1100000011 1100000011 1100000011 1100000011",
  N: "11000011 11100011 11100011 11110011 11110011 11011011 11011011 11001111 11001111 11000111 11000111 11000011",
  O: "00111100 01111110 11100111 11000011 11000011 11000011 11000011 11000011 11000011 11100111 01111110 00111100",
  P: "11111100 11111110 11000111 11000011 11000011 11000111 11111110 11111100 11000000 11000000 11000000 11000000",
  R: "11111100 11111110 11000111 11000011 11000011 11000111 11111110 11111100 11001100 11001110 11000111 11000011",
  S: "00111100 01111110 11100111 11000011 11100000 01111100 00111110 00000111 11000011 11100111 01111110 00111100",
  T: "11111111 11111111 00011000 00011000 00011000 00011000 00011000 00011000 00011000 00011000 00011000 00011000",
  U: "11000011 11000011 11000011 11000011 11000011 11000011 11000011 11000011 11000011 11100111 01111110 00111100",
  V: "11000011 11000011 11000011 11000011 11000011 11000011 11000011 11000011 11100111 01111110 00111100 00011000",
  W: "1100000011 1100000011 1100000011 1100000011 1100000011 1100000011 1100110011 1101111011 1111111111 1111001111 1110000111 1100000011",
  X: "11000011 11000011 11000011 11100111 01100110 00111100 00111100 01100110 11100111 11000011 11000011 11000011",
  Y: "11000011 11000011 11000011 11100111 01100110 00111100 00011000 00011000 00011000 00011000 00011000 00011000",
  2: "00111100 01111110 11100111 11000011 00000011 00000111 00001110 00011100 00111000 01110000 11111111 11111111",
  7: "11111111 11111111 00000011 00000111 00000110 00001110 00001100 00011100 00011000 00011000 00011000 00011000",
  ":": "00 00 00 11 11 00 00 00 11 11 00 00", ",": "000 000 000 000 000 000 000 000 000 011 011 110",
  "/": "000011 000011 000011 000110 000110 001100 001100 011000 011000 110000 110000 110000", "'": "11 11 11 10 00 00 00 00 00 00 00 00",
};

// The bullet: a disc of LEDs with the W left dark, since a yellow train's
// letter is black
const SIZE = 32;
const TOP = 7;
const TALL = 18;
const inW = (x, y) => {
  const t = (y - TOP) / (TALL - 1);
  if (t < 0 || t > 1) return false;
  const i = x < SIZE / 2 ? x : SIZE - 1 - x;
  return [4 + t * 4.4, 14.4 - t * 6].some((left) => i >= Math.round(left) && i < Math.round(left) + 3);
};
const bullet = Array.from({ length: SIZE }, (_, y) =>
  Array.from({ length: SIZE }, (_, x) => (Math.hypot(x - 15.5, y - 15.5) < 16.1 && !inW(x, y) ? "1" : "0")).join(""));

// Text is measured in its own, finer dots. The bullet's are 1.42 times as big.
const COARSE = 1.42;
const HEIGHT = SIZE * COARSE;
const TEXT_X = Math.ceil(HEIGHT);
const COLS = 158;
const ROWS = 29;
const TEXT_Y = Math.round((HEIGHT - ROWS) / 2) - 2;

// A long line closes up its letters, as the real sign does.
const fit = (line) => {
  const text = typeset(line, font, { gap: 2, space: 7 });
  return text.width <= COLS - 2 ? text : typeset(line, font, { gap: 1, space: 5 });
};

export default function WindowSign({ messages }) {
  return (
    <div className="window-sign" role="img" aria-label={messages.map((m) => m.join(" ")).join(". ")}>
      <svg viewBox={`0 0 ${TEXT_X + COLS} ${HEIGHT.toFixed(2)}`}>
        <defs>
          <pattern id="off" width="1" height="1" patternUnits="userSpaceOnUse"><circle cx="0.5" cy="0.5" r="0.26" fill="#59625f" /></pattern>
        </defs>
        <g transform={`scale(${COARSE})`}>
          <rect width={SIZE} height={SIZE} fill="#1b1e1e" />
          <rect width={SIZE} height={SIZE} fill="url(#off)" />
          <circle cx="16" cy="16" r="15.2" fill="#050607" />
          <path className="yellow" d={dots(bullet)} />
        </g>
        <g transform={`translate(${TEXT_X} ${TEXT_Y})`}>
          <rect width={COLS} height={ROWS} fill="#1b1e1e" />
          <rect width={COLS} height={ROWS} fill="url(#off)" />
          {messages.map((lines, i) => (
            <path
              key={lines[0]}
              className="white message"
              style={{ "--n": i }}
              d={lines.map((line, row) => {
                const text = fit(line.toUpperCase());
                return text.draw(Math.round((COLS - text.width) / 2), 1 + row * 15);
              }).join("")}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
