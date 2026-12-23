// A New York City bus stop: the round sign on top of a green pole, then a row
// for each route, its number on one side and where it goes on the other.
function Roundel() {
  return (
    <svg className="roundel" viewBox="0 0 240 262" aria-hidden="true">
      <path fill="var(--no)" d="M100 214h40l-7 48h-26z" />
      <circle cx="120" cy="114" r="112" fill="#2f6b53" />
      <circle cx="120" cy="114" r="105" fill="#0b35a5" />
      <g fill="#f4f4f1">
        <path d="M80 34q40-9 80 0 7 2 8 9l5 46v36q0 5-5 5h-6v9q0 4-4 4h-9q-4 0-4-4v-9H95v9q0 4-4 4h-9q-4 0-4-4v-9h-6q-5 0-5-5V89l5-46q1-7 8-9z" />
        <path d="M66 155l17-11v7h74v-7l17 11-17 11v-7H83v7z" />
        <circle cx="40" cy="82" r="4.5" />
        <path d="M37 89h6v10h12v5h-9l8 16-4 2-9-16h-4z" />
      </g>
      <path fill="none" stroke="#f4f4f1" strokeWidth="4" d="M35 98a13 13 0 1 0 15 19" />
      <path fill="#0b35a5" d="M80 49q40-7 80 0l4 36q-44 6-88 0z" />
      <rect x="84" y="38" width="72" height="5" rx="2.5" fill="#0b35a5" />
      <circle cx="80" cy="109" r="7" fill="#0b35a5" />
      <circle cx="160" cy="109" r="7" fill="#0b35a5" />
      <path fill="none" stroke="var(--no)" strokeWidth="40" d="M20.5 159.5a110 110 0 0 0 199 0" />
      <path id="arc" fill="none" d="M20 167a114 114 0 0 0 200 0" />
      <text textAnchor="middle" fill="#fff"><textPath href="#arc" startOffset="50%">NO STANDING</textPath></text>
    </svg>
  );
}

export default function BusStop({ routes, stop }) {
  return (
    <div className="bus-stop">
      <Roundel />
      <ul>
        {routes.map(({ code, name, detail, href, color }) => (
          <li key={code}>
            <a href={href} className={color} {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
              <span className="code" aria-hidden="true">{code}</span>
              <span className="to"><b>{name}</b>{detail && <span>{detail}</span>}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="here-at">{stop.map((line) => <span key={line}>{line}</span>)}</p>
    </div>
  );
}
