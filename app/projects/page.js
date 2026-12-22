import Bullet from "@/app/components/Bullet";
import Find from "@/app/components/Find";
import Page from "@/app/components/Page";
import Tags from "@/app/components/Tags";
import { projects } from "@/app/data/site";

export const metadata = { title: "Projects · Azim Usmanov" };

export default function Projects() {
  return (
    <Page id="projects" next="contact">
      <div className="wrap">
        <Find>
          <h1>Projects</h1>
          <p>Things I&apos;ve built.</p>
          <Bullet id="projects" />
        </Find>
        <ol className="stops">
          {projects.map((p) => (
            <li key={p.id} id={p.id}>
              <div>
                <h2>
                  {p.link ? (
                    <a href={p.link} target="_blank" rel="noopener noreferrer">{p.title}<span aria-hidden="true"> ↗</span></a>
                  ) : p.title}
                </h2>
                <p className="role">{p.subtitle}</p>
              </div>
              <div>
                <p>{p.description}</p>
                <Tags tags={p.tags} label="Built with" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Page>
  );
}
