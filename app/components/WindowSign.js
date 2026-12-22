// The sign in the side window of an R142A or R188: a neon ring around the
// route, then a strip of mosaic tiles that spell out where the train is going.
const glyphs = {
  A: "01110 10001 10001 11111 10001 10001 10001", B: "11110 10001 10001 11110 10001 10001 11110",
  C: "01110 10001 10000 10000 10000 10001 01110", D: "11110 10001 10001 10001 10001 10001 11110",
  E: "11111 10000 10000 11110 10000 10000 11111", F: "11111 10000 10000 11110 10000 10000 10000",
  G: "01110 10001 10000 10111 10001 10001 01110", H: "10001 10001 10001 11111 10001 10001 10001",
  I: "01110 00100 00100 00100 00100 00100 01110", J: "00111 00010 00010 00010 00010 10010 01100",
  K: "10001 10010 10100 11000 10100 10010 10001", L: "10000 10000 10000 10000 10000 10000 11111",
  M: "10001 11011 10101 10101 10001 10001 10001", N: "10001 11001 10101 10011 10001 10001 10001",
  O: "01110 10001 10001 10001 10001 10001 01110", P: "11110 10001 10001 11110 10000 10000 10000",
  Q: "01110 10001 10001 10001 10101 10010 01101", R: "11110 10001 10001 11110 10100 10010 10001",
  S: "01111 10000 10000 01110 00001 00001 11110", T: "11111 00100 00100 00100 00100 00100 00100",
  U: "10001 10001 10001 10001 10001 10001 01110", V: "10001 10001 10001 10001 10001 01010 00100",
  W: "10001 10001 10001 10101 10101 10101 01010", X: "10001 10001 01010 00100 01010 10001 10001",
  Y: "10001 10001 01010 00100 00100 00100 00100", Z: "11111 00001 00010 00100 01000 10000 11111",
};

const PITCH = 6; // five columns and a gap
const dots = (text, start) =>
  [...text].map((letter, i) =>
    (glyphs[letter] || "").split(" ").map((row, y) =>
      [...row].map((on, x) => (on === "1" ? `M${(start + i) * PITCH + x + 0.06} ${y + 0.06}h.88v.88h-.88z` : "")).join("")
    ).join("")
  ).join("");

export default function WindowSign({ letter, messages, tiles = 18 }) {
  const width = tiles * PITCH - 1;
  return (
    <div className="window-sign" aria-hidden="true">
      <svg className="neon" viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="16.5" />
        <path transform="translate(12 9.4) scale(3.2 3.03)" d={dots(letter, 0)} />
      </svg>
      <svg className="tiles" viewBox={`0 0 ${width} 7`} preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: tiles }, (_, i) => (
          <rect key={i} className={i < 3 || i > tiles - 4 ? "tile red" : "tile"} x={i * PITCH - 0.2} y="-0.2" width="5.4" height="7.4" />
        ))}
        {messages.map((m, i) => (
          <path key={m} className="message" style={{ "--n": i }} d={dots(m, Math.floor((tiles - m.length) / 2))} />
        ))}
      </svg>
    </div>
  );
}
