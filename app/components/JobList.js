import Image from "next/image";

export default function JobList({ items }) {
  return (
    <div className="jobs">
      {items.map((job) => (
        <article key={job.id} className={job.upcoming ? "job upcoming" : "job"}>
          <div className="job-side">
            <div className="logo">
              {job.logo ? (
                <Image src={job.logo} alt="" width={48} height={48} />
              ) : (
                <span aria-hidden="true">{job.short || job.company}</span>
              )}
            </div>
            <p className="meta">
              {job.period}
              <br />
              {job.location}
            </p>
          </div>
          <div>
            <h3>{job.company}</h3>
            <p className="role">{job.role}</p>
            <p className="description">{job.description}</p>
            {job.tags.length > 0 && (
              <ul className="tags" aria-label="Worked with">
                {job.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
