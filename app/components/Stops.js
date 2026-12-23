import Image from "next/image";

// Jobs and projects, as stops down one line
export default function Stops({ items }) {
  return (
    <ol className="stops wrap">
      {items.map((item) => (
        <li key={item.id} id={item.id} className={item.upcoming ? "soon" : undefined}>
          <div>
            <h2>
              {item.link ? (
                <a href={item.link} target="_blank" rel="noopener noreferrer">{item.title}<span aria-hidden="true"> ↗</span></a>
              ) : item.title || item.company}
            </h2>
            <p className="role">{item.subtitle || item.role}</p>
            {item.period && <p className="meta">{item.period}<br />{item.location}</p>}
          </div>
          <div>
            <p>{item.description}</p>
            {item.tags.length > 0 && (
              <ul className="tags" aria-label={item.title ? "Built with" : "Skills"}>
                {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            )}
          </div>
          {item.logo && <Image src={item.logo} alt="" width={88} height={44} />}
        </li>
      ))}
    </ol>
  );
}
