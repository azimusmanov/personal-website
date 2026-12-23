import Image from "next/image";
import Tags from "./Tags";

// Jobs as stops down a line, each under its own platform sign.
export default function Route({ jobs }) {
  return (
    <div className="route wrap">
      <div className="track" aria-hidden="true"><span className="train" /></div>
      <ol>
        {jobs.map((job) => (
          <li key={job.id} id={job.id} className={job.upcoming ? "station soon" : "station"}>
            <div className="plate shine">
              <h2>{job.company}</h2>
              {job.logo && <Image src={job.logo} alt="" width={72} height={44} />}
            </div>
            <div className="about-stop">
              <div>
                <p className="role">{job.role}</p>
                <p className="meta">{job.period}</p>
                <p className="meta">{job.location}</p>
              </div>
              <div>
                <p>{job.description}</p>
                <Tags tags={job.tags} label="Skills" />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
