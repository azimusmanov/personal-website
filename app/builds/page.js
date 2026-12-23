import Intro from "@/app/components/Intro";
import More from "@/app/components/More";
import Page from "@/app/components/Page";
import { page } from "@/app/data/pages";
import { projects } from "@/app/data/site";

export const metadata = { title: "Builds · Azim Usmanov" };

const kinds = [[/^https:\/\/(game|nidion)\./, "Play"], [/github\.com/, "View on GitHub"], [/youtube\.com/, "Watch the video"], [/devpost\.com/, "View on Devpost"]];
const call = (link) => kinds.find(([test]) => test.test(link))?.[1] || "Visit the site";

export default function Builds() {
  return (
    <Page id="builds">
      <Intro title="Builds">{page("builds").line}</Intro>
      <div className="wrap tiles gallery">
        {projects.map((p) => (
          <article key={p.id} id={p.id} className="tile" data-reveal>
            <p className="kind">{p.subtitle}</p>
            <h2>{p.title}</h2>
            <p>{p.description}</p>
            <ul className="tags" aria-label="Built with">{p.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            {p.link && <a className="link" href={p.link} target="_blank" rel="noopener noreferrer">{call(p.link)}<span className="said">: {p.title}</span></a>}
          </article>
        ))}
      </div>
      <More id="outside" />
    </Page>
  );
}
