import { profile } from "@/app/data/site";

// His name in route bullets, after the band of circles at 72 St on the Second
// Avenue Subway: two letters to a circle, a word to a row, each circle in an MTA
// trunk line color, with black letters on yellow, as on the real trains.
const YELLOW = "#fccc0a";
const colors = ["#0039a6", "#ff6319", "#00933c", YELLOW, "#b933ad", "#ff6319"];

export default function NameBullets() {
  let n = 0;
  return (
    <span className="name-bullets" aria-hidden="true">
      {profile.name.toUpperCase().split(" ").map((word) => (
        <span key={word}>
          {word.match(/..?/g).map((letters) => {
            const color = colors[n++ % colors.length];
            return <i key={n} style={{ background: color, color: color === YELLOW ? "#000" : "#fff" }}>{letters}</i>;
          })}
        </span>
      ))}
    </span>
  );
}
