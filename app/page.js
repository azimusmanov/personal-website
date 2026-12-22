import Image from "next/image";
import Nav from "@/app/components/Nav";
import Water from "@/app/components/Water";
import { jobs, links, otherWork, profile, projects } from "@/app/data/site";

const external = { target: "_blank", rel: "noopener noreferrer" };

function Roles({ items }) {
  return (
    <ol className="roles">
      {items.map((job) => (
        <li key={job.id} className="role">
          <div className="logo">
            {job.logo ? (
              <Image src={job.logo} alt="" width={40} height={40} />
            ) : (
              <span aria-hidden="true">{job.short || job.company}</span>
            )}
          </div>
          <div>
            <h3>{job.company}</h3>
            <p className="title">{job.role}</p>
            <p className="when">
              {job.period}
              <br />
              {job.location}
            </p>
          </div>
          <div className="detail">
            <p>{job.description}</p>
            {job.tags.length > 0 && (
              <ul className="tags" aria-label="Skills">
                {job.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Water />
      <Nav />
      <main id="main">
        <section id="top" data-scene="top" className="hero">
          <p className="hello">{profile.greeting}</p>
          <h1>{profile.name}.</h1>
          <p className="lede">{profile.tagline}</p>
        </section>

        <section id="about" data-scene="about" data-nav="about" aria-labelledby="about-h">
          <h2 id="about-h">About</h2>
          <div className="about">
            <p className="big">{profile.about}</p>
            <dl className="facts">
              <div>
                <dt>Currently</dt>
                <dd>{profile.currently}</dd>
              </div>
              <div>
                <dt>Next</dt>
                <dd>{profile.next}</dd>
              </div>
              <div>
                <dt>Previously</dt>
                {profile.previously.map((item) => <dd key={item}>{item}</dd>)}
              </div>
              <div>
                <dt>Outside of CE</dt>
                <dd>{profile.outside}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section id="work" data-scene="work" data-nav="work" aria-labelledby="work-h">
          <h2 id="work-h">Work</h2>
          <p className="sub">Experience, most recent first.</p>
          <Roles items={jobs} />
        </section>

        <section id="other" data-scene="other" data-nav="work" aria-labelledby="other-h">
          <h2 id="other-h">Outside of tech</h2>
          <p className="sub">Teaching, mostly.</p>
          <Roles items={otherWork} />
        </section>

        <section id="projects" data-scene="projects" data-nav="projects" aria-labelledby="projects-h">
          <h2 id="projects-h">Projects</h2>
          <p className="sub">Things I&apos;ve built.</p>
          <ul className="projects">
            {projects.map((p) => (
              <li key={p.id} className={p.link ? "project linked" : "project"}>
                <h3>
                  {p.link ? <a href={p.link} {...external}>{p.title}</a> : p.title}
                </h3>
                <p className="title">{p.subtitle}</p>
                <p>{p.description}</p>
                <ul className="tags" aria-label="Built with">
                  {p.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" data-scene="contact" data-nav="contact" className="contact" aria-labelledby="contact-h">
          <h2 id="contact-h">Contact</h2>
          <a className="mail" href={`mailto:${links.email}`}>
            azimusmanov2027<wbr />@u.northwestern.edu
          </a>
          <ul className="links">
            <li><a href={links.github} {...external}>GitHub</a></li>
            <li><a href={links.linkedin} {...external}>LinkedIn</a></li>
            <li><a href={links.cv} {...external}>Download CV</a></li>
          </ul>
          <footer>© 2026 AU</footer>
        </section>
      </main>
    </>
  );
}
