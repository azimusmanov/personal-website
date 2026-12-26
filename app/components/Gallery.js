import Image from "next/image";

// Each section is a station sign over a row of car cards. A section with nothing
// in it yet shows empty cards, to say what goes there.
const SLOTS = 3;

function Card({ item }) {
  return (
    <li className="card" id={item.id}>
      <div className="art">
        {item.image && <Image src={item.image} alt={item.alt || ""} fill sizes="(min-width: 64rem) 23rem, 100vw" />}
      </div>
      <h3>{item.title}</h3>
      {item.source && (
        <p className="source">
          {item.link ? (
            <a href={item.link} target="_blank" rel="noopener noreferrer">{item.source}<span aria-hidden="true"> ↗</span></a>
          ) : item.source}
        </p>
      )}
      {item.note && <p className="note">{item.note}</p>}
    </li>
  );
}

function Empty() {
  return (
    <li className="card empty" aria-hidden="true">
      <div className="art">Image</div>
      <p className="name">Title</p>
      <p className="source">Source</p>
      <p className="note">Short note</p>
    </li>
  );
}

export default function Gallery({ sections }) {
  return (
    <div className="gallery-wall wrap">
      {sections.map(({ id, title, items }) => (
        <section key={id} id={id} aria-labelledby={`${id}-h`}>
          <h2 id={`${id}-h`} className="station">{title}</h2>
          {items.length === 0 && <p className="said">Nothing here yet.</p>}
          <ul className="cards">
            {items.length
              ? items.map((item) => <Card key={item.id} item={item} />)
              : Array.from({ length: SLOTS }, (_, i) => <Empty key={i} />)}
          </ul>
        </section>
      ))}
    </div>
  );
}
