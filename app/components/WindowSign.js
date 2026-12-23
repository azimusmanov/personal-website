// The side window sign of an R142A or R188. The letters are lit through a row of
// colored mosaic tiles, green at the ends and warm in the middle, with the route
// in a taller tile of its own.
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
 2: "01110 10001 00001 00010 00100 01000 11111", 7: "11111 00001 00010 00010 00100 00100 00100",
  ":": "00000 00100 00100 00000 00100 00100 00000", ",": "00000 00000 00000 00000 00110 00110 00100",
  "/": "00001 00001 00010 00100 01000 10000 10000", "'": "00110 00110 00100 00000 00000 00000 00000",
};


const PITCH = 6; // five columns and a gap
const CORNERS = [[0, 0, 1, 1], [4, 0, -1, 1], [0, 6, 1, -1], [4, 6, -1, -1]];

// Lit cells, a hair apart, with the outside corners cut on the diagonal
function letters(text, start) {
  return [...text].map((letter, i) => {
    const rows = glyphs[letter]?.split(" ");
    if (!rows) return "";
    const x0 = (start + i) * PITCH;
    const cells = rows.flatMap((row, y) => [...row].map((on, x) => (on === "1" ? `M${x0 + x + 0.04} ${y + 0.04}h.92v.92h-.92z` : "")));
    const cuts = CORNERS.map(([x, y, dx, dy]) => {
      if (rows[y][x] === "1" || rows[y][x + dx] !== "1" || rows[y + dy][x] !== "1") return "";
      const inner = [x0 + x + (dx > 0 ? 1 : 0), y + (dy > 0 ? 1 : 0)];
      return `M${inner[0]} ${inner[1]}v${-dy * 0.96}L${inner[0] - dx * 0.96} ${inner[1]}z`;
    });
    return [...cells, ...cuts].join("");
  }).join("");
}

const tint = (i, tiles) => {
  const out = Math.min(1, Math.abs(i - (tiles - 1) / 2) / (tiles / 2));
  return `hsl(${Math.round(12 + 96 * out ** 1.3)} 72% ${(13.5 - 3 * out + (i % 3)).toFixed(1)}%)`;
};

const W = "M0 0H20L31 84L41 22H59L69 84L80 0H100L83 130H59L50 74L41 130H17Z";

export default function WindowSign({ messages, tiles = 29 }) {
  return (
    <div className="window-sign" role="img" aria-label={messages.join(". ")}>
      <svg className="glyph" viewBox="-14 -12 128 154">
        <defs><clipPath id="lit"><path d={W} /></clipPath></defs>
        <rect x="-14" y="-12" width="128" height="154" fill="#0d2a10" />
        <path className="lit" d={W} />
        <path clipPath="url(#lit)" className="mesh" d="M-10 26H110M-10 52H110M-10 78H110M-10 104H110M10 0V130M25 0V130M50 0V130M75 0V130M90 0V130M0 0L50 130M50 0L100 130M100 0L50 130M50 0L0 130" />
      </svg>
      <svg className="tiles" viewBox={`-0.5 -0.9 ${tiles * PITCH} 8.8`}>
        {Array.from({ length: tiles }, (_, i) => <rect key={i} x={i * PITCH - 0.35} y="-0.6" width="5.7" height="8.2" fill={tint(i, tiles)} />)}
        {messages.map((m, i) => (
          <path key={m} className="lit message" style={{ "--n": i }} d={letters(m.toUpperCase(), Math.round((tiles - m.length) / 2))} />
        ))}
      </svg>
    </div>
  );
}
