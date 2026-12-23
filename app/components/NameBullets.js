import { profile } from "@/app/data/site";

// His name in route bullets, after the band of circles at 72 St on the Second
// Avenue Subway. One MTA trunk line color each, with black letters on the light
// ones, as on the real trains.
const colors = ["#0039a6", "#ff6319", "#00933c", "#b933ad", "#fccc0a", "#996633", "#00add0", "#a7a9ac", "#6cbe45", "#808183", "#ee352e"];
const light = ["#fccc0a", "#a7a9ac"];

export default function NameBullets() {
  let n = 0;
  return (
    <span className="name-bullets" aria-hidden="true">
      {profile.name.toUpperCase().split(" ").map((word) => (
        <span key={word}>
          {[...word].map((letter) => {
            const color = colors[n++ % colors.length];
            return <i key={n} style={{ background: color, color: light.includes(color) ? "#000" : "#fff" }}>{letter}</i>;
          })}
        </span>
      ))}
    </span>
  );
}
