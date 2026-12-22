import GradientBackground from "@/app/components/GradientBackground";
import { projects } from "@/app/data/site";

export default function Projects() {
  return (
    <div style={{ position: 'relative' }}>
      <GradientBackground />
      <div className="py-24" style={{ position: 'relative', zIndex: 1 }}>
      <div className="max-w-5xl mx-auto px-8 mb-16">
        <p className="font-mono text-xs tracking-widest text-[#7c5cbf] uppercase mb-4">03</p>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-4">Projects</h1>
        <p className="text-[#a3a3a3] text-lg">Things I&apos;ve built.</p>
      </div>

      <div className="max-w-5xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {projects.map((project, index) => {
            const Wrapper = project.link ? "a" : "div";
            const wrapperProps = project.link
              ? { href: project.link, target: "_blank", rel: "noopener noreferrer" }
              : {};
            const isRightCol = index % 2 === 1;
            const lastRowStart = projects.length % 2 === 0 ? projects.length - 2 : projects.length - 1;
            const isLastRow = index >= lastRowStart;
            const isLast = index === projects.length - 1;

            return (
              <Wrapper
                key={project.id}
                {...wrapperProps}
                className={`group bg-transparent pt-8 pb-8 flex flex-col gap-4 ${project.link ? "cursor-pointer" : ""}
                  ${!isLast ? "border-b border-[#1e1830]" : ""}
                  ${isLastRow ? "md:border-b-0" : ""}
                  ${isRightCol ? "md:pl-8 md:border-l md:border-[#1e1830]" : "md:pr-8"}`}
              >
                <div className="flex flex-col gap-1 flex-1">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex flex-col gap-0.5">
                      <h2 className="font-semibold text-white text-base leading-snug group-hover:text-white/90 transition-colors">
                        {project.title}
                      </h2>
                      {project.subtitle && (
                        <p className="font-mono text-xs text-[#7c5cbf]">{project.subtitle}</p>
                      )}
                    </div>
                    {project.link && (
                      <span className="font-mono text-xs text-[#525252] group-hover:text-[#7c5cbf] transition-colors shrink-0 mt-0.5">
                        ↗
                      </span>
                    )}
                  </div>
                  <p className="text-[#a3a3a3] text-sm leading-relaxed flex-1">
                    {project.description}
                  </p>
                </div>
                <div className="flex gap-2 flex-wrap pt-3 md:border-t md:border-[#262626]">
                  {project.tags.map((tag) => (
                    <span key={tag} className="font-mono text-xs text-[#7c5cbf]">
                      {tag} ·
                    </span>
                  ))}
                </div>
              </Wrapper>
            );
          })}
          {projects.length % 2 !== 0 && (
            <div className="hidden md:block bg-transparent border-l border-[#1e1830]" />
          )}
        </div>
      </div>
      </div>
    </div>
  );
}
