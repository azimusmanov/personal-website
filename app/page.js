import CopyEmail from "@/app/components/CopyEmail";
import JobList from "@/app/components/JobList";
import ProjectGrid from "@/app/components/ProjectGrid";
import Split from "@/app/components/Split";
import { jobs, links, otherWork, profile } from "@/app/data/site";

const about = [
  ["About", profile.about],
  ["Outside of CE", profile.outside],
  ["Currently", profile.currently],
  ["Next", profile.next],
];

export default function Home() {
  const [first, last] = profile.name.split(" ");

  return (
    <>
      <section className="hero" id="top">
        <p className="label">{profile.greeting}</p>
        <Split as="h1">
          {first} <span>{last}.</span>
        </Split>
        <p className="lede">{profile.tagline}</p>
        <div className="buttons">
          <a className="button" href="#work">
            Work
          </a>
          <a className="button" href="#projects">
            Projects
          </a>
        </div>
      </section>

      <section className="wrap about" aria-label="About">
        <dl>
          {about.map(([label, text]) => (
            <div key={label}>
              <dt className="label">{label}</dt>
              <dd>{text}</dd>
            </div>
          ))}
          <div>
            <dt className="label">Previously</dt>
            {profile.previously.map((item) => (
              <dd key={item}>{item}</dd>
            ))}
          </div>
        </dl>
      </section>

      <section className="wrap" id="work" data-scene>
        <Split>Work</Split>
        <p className="lede">Experience, most recent first.</p>
        <JobList items={jobs} />
        <Split className="second" id="outside-of-tech">
          Outside of tech
        </Split>
        <p className="lede">Teaching, mostly.</p>
        <JobList items={otherWork} />
      </section>

      <section className="wrap" id="projects" data-scene>
        <Split>Projects</Split>
        <p className="lede">Things I&apos;ve built.</p>
        <ProjectGrid />
      </section>

      <section className="wrap contact" id="contact" data-scene>
        <Split>Contact</Split>
        <a className="email" href={`mailto:${links.email}`}>
          {links.email.split("@")[0]}
          <wbr />@{links.email.split("@")[1]}
        </a>
        <div className="buttons">
          <CopyEmail />
          <a className="button" href={links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="button" href={links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="button" href={links.cv} target="_blank" rel="noopener noreferrer">
            CV
          </a>
        </div>
      </section>
    </>
  );
}
