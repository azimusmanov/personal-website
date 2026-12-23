import Image from "next/image";

// Rollsigns off the side of an R32, one for each job, with the details in plain
// text beside it.
export default function RollSigns({ jobs }) {
  return (
    <ol className="rolls wrap">
      {jobs.map((job, i) => (
        <li key={job.id} id={job.id}>
          <div className="roll">
            <div className="curtain" style={{ "--i": i }}>
              <h2>{job.company}</h2>
              <p>{job.location.split(",")[0]}</p>
            </div>
          </div>
          <div className="job">
            <div>
              <p className="role">{job.role}</p>
              <p className="meta">{job.period}<br />{job.location}</p>
            </div>
            {job.logo && <Image src={job.logo} alt="" width={88} height={44} />}
            <p className="does">{job.description}</p>
            <ul className="tags" aria-label="Skills">
              {job.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
