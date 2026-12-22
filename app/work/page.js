import Image from "next/image";
import NebulaBackground from "@/app/components/NebulaBackground";
import { jobs, otherWork } from "@/app/data/site";

function JobList({ items }) {
  return (
    <div className="flex flex-col divide-y divide-[#1e1830]">
      {items.map((job) => (
        <article key={job.id} className="py-12 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8">
          {/* Logo + meta */}
          <div className="flex flex-col gap-4">
            <div className="w-16 h-16 bg-white border border-[#1e1830] flex items-center justify-center overflow-hidden p-2">
              {job.logo ? (
                <Image
                  src={job.logo}
                  alt={job.logoAlt}
                  width={48}
                  height={48}
                  className="object-contain w-full h-full"
                />
              ) : (
                <span className="font-mono text-[10px] font-bold text-black text-center leading-tight">
                  {job.short || job.company}
                </span>
              )}
            </div>
            <div>
              <p className="font-mono text-xs text-[#525252] leading-relaxed">{job.period}</p>
              <p className="font-mono text-xs text-[#525252]">{job.location}</p>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-4">
            <div>
              <h3 className="text-xl font-semibold text-white">{job.company}</h3>
              <p className="text-[#a3a3a3] font-mono text-sm">{job.role}</p>
            </div>
            <p className="text-[#a3a3a3] text-sm leading-relaxed">{job.description}</p>
            <div className="flex gap-2 flex-wrap empty:hidden">
              {job.tags.map((tag) => (
                <span key={tag} className="font-mono text-xs text-[#7c5cbf] border border-[#1e1830] px-2 py-1">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Work() {
  return (
    <div style={{ position: 'relative' }}>
      <NebulaBackground />
      <div className="max-w-5xl mx-auto px-8 py-24" style={{ position: 'relative', zIndex: 1 }}>
      <div className="mb-16">
        <p className="font-mono text-xs tracking-widest text-[#7c5cbf] uppercase mb-4">02</p>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-4">Work</h1>
        <p className="text-[#a3a3a3] text-lg">Experience, most recent first.</p>
      </div>

      <h2 className="sr-only">Tech</h2>
      <JobList items={jobs} />

      <section className="mt-24" aria-labelledby="other-work">
        <h2 id="other-work" className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">Outside of tech</h2>
        <p className="text-[#a3a3a3] text-lg mb-4">Teaching, mostly.</p>
        <JobList items={otherWork} />
      </section>
      </div>
    </div>
  );
}
