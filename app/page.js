import Image from "next/image";
import Find from "@/app/components/Find";
import Sign from "@/app/components/Sign";
import SystemMap from "@/app/components/SystemMap";
import { jobs, links, otherWork, profile, projects } from "@/app/data/site";

const external = { target: "_blank", rel: "noopener noreferrer" };

function Line({ id, letter, title, sub, children }) {
  return (
    <section id={id} className={`line ${id}`} aria-labelledby={`${id}-h`}>
      <header>
        <span className={`bullet ${id}`} aria-hidden="true">{letter}</span>
        <div>
          <h2 id={`${id}-h`}>{title}</h2>
          <p>{sub}</p>
        </div>
      </header>
      <div className="route">
        <div className="track" aria-hidden="true"><span className="train" /></div>
        <ol>{children}</ol>
      </div>
    </section>
  );
}

// Phones get this in place of the full map: one row per line, a dot per stop.
function LegendLine({ id, letter, label, stops }) {
  return (
    <li>
      <a href={`#${id}`} className={id}>
        <span className={`bullet ${id}`} aria-hidden="true">{letter}</span>
        {label}
        <span className="mini" aria-hidden="true">
          {[...stops].reverse().map((s) => <i key={s.id} className={s.upcoming ? "soon" : undefined} />)}
        </span>
      </a>
    </li>
  );
}

function Tags({ tags, label }) {
  if (!tags.length) return null;
  return (
    <ul className="tags" aria-label={label}>
      {tags.map((tag) => <li key={tag}>{tag}</li>)}
    </ul>
  );
}

function JobStop({ job }) {
  return (
    <li id={job.id} className={job.upcoming ? "station job soon" : "station job"}>
      <div className="name">
        <h3>{job.company}</h3>
        <p className="role">{job.role}</p>
        <p className="meta">{job.period}</p>
        <p className="meta">{job.location}</p>
      </div>
      <div className="detail">
        <p>{job.description}</p>
        <Tags tags={job.tags} label="Skills" />
      </div>
      {job.logo && <Image className="logo" src={job.logo} alt="" width={72} height={44} />}
    </li>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Sign />
      <main id="main">
        <section id="top" className="hero wrap">
          <p className="hello">{profile.greeting}</p>
          <h1>{profile.name}.</h1>
          <p className="lede">{profile.tagline}</p>
          <SystemMap />
          <ul className="legend">
            <LegendLine id="work" letter="W" label="Work" stops={jobs} />
            <LegendLine id="other" letter="T" label="Outside of tech" stops={otherWork} />
            <LegendLine id="projects" letter="P" label="Projects" stops={projects} />
          </ul>
        </section>

        <section id="about" className="about wrap" aria-labelledby="about-h">
          <div>
            <h2 id="about-h">About</h2>
            <p>{profile.about}</p>
          </div>
          <dl>
            <div><dt>Currently</dt><dd>{profile.currently}</dd></div>
            <div><dt>Next</dt><dd>{profile.next}</dd></div>
            <div>
              <dt>Previously</dt>
              {profile.previously.map((item) => <dd key={item}>{item}</dd>)}
            </div>
            <div><dt>Outside of CE</dt><dd>{profile.outside}</dd></div>
          </dl>
        </section>

        <Line id="work" letter="W" title="Work" sub="Experience, most recent first.">
          {jobs.map((job) => <JobStop key={job.id} job={job} />)}
        </Line>

        <Line id="other" letter="T" title="Outside of tech" sub="Teaching, mostly.">
          {otherWork.map((job) => <JobStop key={job.id} job={job} />)}
        </Line>

        <section id="projects" className="line projects" aria-labelledby="projects-h">
          <Find>
            <h2 id="projects-h">Projects</h2>
            <p>Things I&apos;ve built.</p>
            <span className="bullet projects" aria-hidden="true">P</span>
          </Find>
          <ol className="stops">
            {projects.map((p) => (
              <li key={p.id} id={p.id}>
                <div className="name">
                  <h3>{p.link ? <a href={p.link} {...external}>{p.title}</a> : p.title}</h3>
                  <p className="role">{p.subtitle}</p>
                </div>
                <div className="detail">
                  <p>{p.description}</p>
                  <Tags tags={p.tags} label="Built with" />
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-h">
          <div className="wrap">
            <h2 id="contact-h">Contact</h2>
            <a className="mail" href={`mailto:${links.email}`}>
              azimusmanov2027<wbr />@u.northwestern.edu
            </a>
            <ul>
              <li><a href={links.github} {...external}>GitHub</a></li>
              <li><a href={links.linkedin} {...external}>LinkedIn</a></li>
              <li><a href={links.cv} {...external}>Download CV</a></li>
            </ul>
            <footer>© 2026 AU</footer>
          </div>
        </section>
      </main>
    </>
  );
}
