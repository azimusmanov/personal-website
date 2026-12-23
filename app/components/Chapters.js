import Image from "next/image";

const mark = (job) => job.short || job.company.split(" ")[0];

// Jobs, a chapter each. The company holds its place while its story goes by.
export default function Chapters({ jobs }) {
  return (
    <div className="chapters wrap">
      {jobs.map((job) => (
        <section key={job.id} id={job.id} aria-labelledby={`${job.id}-h`}>
          <div className="who" data-reveal>
            <span className="icon">
              {job.logo ? <Image src={job.logo} alt="" width={96} height={96} /> : <b aria-hidden="true">{mark(job)}</b>}
            </span>
            <h2 id={`${job.id}-h`}>{job.company}</h2>
            <p>{job.period}</p>
            <p>{job.location}</p>
          </div>
          <div className="what" data-reveal>
            <h3>{job.role}</h3>
            <p>{job.description}</p>
            {job.tags.length > 0 && <ul className="tags" aria-label="Skills">{job.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
          </div>
        </section>
      ))}
    </div>
  );
}
