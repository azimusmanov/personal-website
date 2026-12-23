import Bullet from "@/app/components/Bullet";
import Page from "@/app/components/Page";
import { links } from "@/app/data/site";

export const metadata = { title: "Contact · Azim Usmanov" };

const external = { target: "_blank", rel: "noopener noreferrer" };
const exits = [
  ["GitHub", links.github],
  ["LinkedIn", links.linkedin],
  ["Download CV", links.cv],
];

// Overhead signs, hung from the ceiling, pointing the ways out.
export default function Contact() {
  return (
    <Page id="contact">
      <div className="wrap overhead">
        <div className="hung">
          <h1><Bullet id="contact" />Contact</h1>
          <a className="mail" href={`mailto:${links.email}`}>
            <span className="arrow" aria-hidden="true">↗</span>
            <span>azimusmanov2027<wbr />@u.northwestern.edu</span>
          </a>
        </div>
        <ul className="exits">
          {exits.map(([label, href]) => (
            <li key={label} className="hung">
              <a className="shine" href={href} {...external}><span className="arrow" aria-hidden="true">↗</span>{label}</a>
            </li>
          ))}
        </ul>
      </div>
      <div className="platform" aria-hidden="true" />
    </Page>
  );
}
