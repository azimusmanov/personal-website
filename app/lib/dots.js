// Turns rows of a dot-matrix drawing, where 1 is lit, into a path of dots. Each
// dot is a line with no length, so its round cap draws the LED and the stroke
// width sets its size.
export const dots = (rows, x = 0, y = 0) =>
  rows.map((row, j) => [...row].map((on, i) => (on === "1" ? `M${x + i + 0.5} ${y + j + 0.5}h0` : "")).join("")).join("");

// Sets a line of text in a dot-matrix font, where each letter is its rows. Says
// how wide it came out, and draws it wherever it's wanted.
export function typeset(text, font, { gap = 1, space = 4 } = {}) {
  let at = 0;
  const placed = [];
  for (const letter of text) {
    if (letter === " ") {
      at += space - gap;
      continue;
    }
    const rows = font[letter].split(" ");
    placed.push([rows, at]);
    at += rows[0].length + gap;
  }
  return { width: at - gap, draw: (x, y) => placed.map(([rows, dx]) => dots(rows, x + dx, y)).join("") };
}
