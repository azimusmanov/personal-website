import Image from "next/image";
import Bullet from "./Bullet";

// The side of an R32: rollsigns stacked in a panel of smooth steel between the
// flutes, one for each job, with the details on a card beside it. As on the real
// car, the bottom sign carries the route.
export default function RollSigns({ jobs, line }) {
  return (
    <div className="fluted">
      <ol className="steel">
        {jobs.map((job, i) => (
          <li key={job.id} id={job.id}>
            <div className="roll">
              <div className="curtain" style={{ "--i": i }}>
                {i === jobs.length - 1 && <Bullet id={line} />}
                <h2>{job.company}</h2>
                <p>{job.location.split(",")[0]}</p>
              </div>
            </div>
            <div className="card">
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
    </div>
  );
}
