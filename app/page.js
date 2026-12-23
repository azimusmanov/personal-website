import Link from "next/link";
import Page from "@/app/components/Page";
import Statement from "@/app/components/Statement";
import Wave from "@/app/components/Wave";
import { pages } from "@/app/data/pages";
import { links, profile } from "@/app/data/site";

const [school, minor] = profile.tagline.split(/(?<=\.) /);
const [company, position] = profile.next.split(/ (?=\()/);

export default function Home() {
  return (
    <Page id="home">
      <section className="hero" aria-label="Introduction">
        <div className="stage">
          <div className="wrap">
            <p className="hello">{profile.greeting}</p>
            <h1>{profile.name}.</h1>
            <p className="tagline">{school} <span>{minor}</span></p>
            <p className="calls">
              <Link href="/work" className="button">See my work</Link>
              <a href={links.cv} className="link" target="_blank" rel="noopener noreferrer">Download CV</a>
            </p>
          </div>
          <Wave />
        </div>
      </section>

      <section className="wrap about" aria-labelledby="about-h">
        <h2 id="about-h">About</h2>
        <Statement>{profile.about}</Statement>
        <Statement>{profile.outside}</Statement>
      </section>

      <section className="wrap tiles facts" aria-label="At a glance">
        <div className="tile next" data-reveal>
          <h3>Next</h3>
          <p className="big">{company}</p>
          <p>{position.replace(/[()]/g, "").replace(/^./, (c) => c.toUpperCase())}</p>
        </div>
        <div className="tile" data-reveal>
          <h3>Currently</h3>
          <p className="mid">{profile.currently}</p>
        </div>
        <div className="tile" data-reveal>
          <h3>Previously</h3>
          <ul>
            {profile.previously.map((item) => {
              const [name, what] = item.split(/ (?=\()/);
              return <li key={item}><b>{name}</b> <span>{what.replace(/[()]/g, "")}</span></li>;
            })}
          </ul>
        </div>
      </section>

      <nav className="wrap tiles doors" aria-label="Pages">
        {pages.map((p) => (
          <Link key={p.id} href={p.href} className={`tile ${p.id}`} data-reveal>
            <b>{p.label}.</b>
            <span>{p.line}</span>
            <i aria-hidden="true">›</i>
          </Link>
        ))}
      </nav>
    </Page>
  );
}
