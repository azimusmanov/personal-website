import Menu from "@/app/components/Menu";
import { projects } from "@/app/data/site";

export const metadata = { title: "Projects · Azim Usmanov" };

export default function Projects() {
  const items = projects.map((project) => ({
    id: project.id,
    label: project.title,
    value: `[${project.tags[0]}]`,
    href: project.link,
    action: "Open project",
    panel: (
      <>
        <h3>{project.title}</h3>
        <p className="sub">{project.subtitle}</p>
        <p>{project.description}</p>
        <ul className="tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </>
    ),
  }));

  return <Menu heading="Projects" note="Things I've built." groups={[{ items }]} />;
}
