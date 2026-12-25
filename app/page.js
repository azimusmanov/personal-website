import Link from "next/link";
import Menu from "@/app/components/Menu";
import { links, profile } from "@/app/data/site";

const items = [
  {
    id: "about",
    label: "About",
    panel: <p>{profile.about}</p>,
  },
  { id: "currently", label: "Currently", panel: <p className="lead">{profile.currently}</p> },
  { id: "next", label: "Next", panel: <p className="lead">{profile.next}</p> },
  { id: "outside", label: "Outside of CE", panel: <p className="lead">{profile.outside}</p> },
  {
    id: "previously",
    label: "Previously",
    panel: (
      <ul className="plain">
        {profile.previously.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    ),
  },
];

const out = { target: "_blank", rel: "noopener noreferrer" };

export default function Home() {
  return (
    <div className="ez">
      <div className="hero">
        <p>{profile.greeting}</p>
        <p className="name">{profile.name}.</p>
        <p className="tagline">{profile.tagline}</p>
      </div>

      <Menu heading="EZ Mode" groups={[{ items }]} icons />

      <nav className="functions" aria-label="Menus and links">
        <div>
          <Link href="/work">Experience</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <a href={`mailto:${links.email}`}>Email</a>
          <a href={links.github} {...out}>GitHub</a>
          <a href={links.linkedin} {...out}>LinkedIn</a>
          <a href={links.cv} {...out}>Download CV .pdf</a>
        </div>
      </nav>
    </div>
  );
}
