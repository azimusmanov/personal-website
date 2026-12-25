import Image from "next/image";
import Menu from "@/app/components/Menu";
import { jobs, otherWork } from "@/app/data/site";

export const metadata = { title: "Experience · Azim Usmanov" };

const row = (job) => ({
  id: job.id,
  label: job.company,
  value: `[${job.period}]`,
  panel: (
    <>
      {job.logo && (
        <span className="logo">
          <Image src={job.logo} alt={job.logoAlt} width={120} height={40} />
        </span>
      )}
      <h3>{job.role}</h3>
      <dl className="meta">
        <div>
          <dt>Company</dt>
          <dd>{job.company}</dd>
        </div>
        <div>
          <dt>Period</dt>
          <dd>{job.period}</dd>
        </div>
        <div>
          <dt>Location</dt>
          <dd>{job.location}</dd>
        </div>
      </dl>
      <p>{job.description}</p>
      {job.tags.length > 0 && (
        <ul className="tags">
          {job.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      )}
    </>
  ),
});

export default function Work() {
  return (
    <Menu
      heading="Experience"
      note="Experience, most recent first."
      groups={[
        { title: "Tech", items: jobs.map(row) },
        { title: "Outside of tech", note: "Teaching, mostly.", items: otherWork.map(row) },
      ]}
    />
  );
}
