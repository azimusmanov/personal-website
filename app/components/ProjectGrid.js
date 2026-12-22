"use client";

import { useRef } from "react";
import { projects } from "@/app/data/site";

/* The grid's hairlines light up around the cursor, red on the left to blue on the right. */
export default function ProjectGrid() {
  const ref = useRef(null);

  const follow = (e) => {
    const grid = ref.current;
    const box = grid.getBoundingClientRect();
    grid.style.setProperty("--side", `${Math.round(((e.clientX - box.left) / box.width) * 100)}%`);
    for (const cell of grid.children) {
      const c = cell.getBoundingClientRect();
      cell.style.setProperty("--x", `${Math.round(e.clientX - c.left)}px`);
      cell.style.setProperty("--y", `${Math.round(e.clientY - c.top)}px`);
    }
  };

  return (
    <ul className="grid" ref={ref} onPointerMove={follow}>
      {projects.map((project) => (
        <li key={project.id} id={project.id} className="cell">
          <h3>
            {project.link ? (
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                {project.title}
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ) : (
              project.title
            )}
          </h3>
          <p className="subtitle">{project.subtitle}</p>
          <p className="description">{project.description}</p>
          <ul className="tags" aria-label="Built with">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
