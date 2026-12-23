import Page from "@/app/components/Page";
import Sign from "@/app/components/Sign";
import { links } from "@/app/data/site";

export const metadata = { title: "Contact · Azim Usmanov" };

const external = { target: "_blank", rel: "noopener noreferrer" };

export default function Contact() {
  return (
    <Page id="contact">
      <Sign id="contact" title="Contact" />
      <ul className="exits wrap">
        <li>
          <a href={`mailto:${links.email}`}>
            <b>Email</b><span className="detail">azimusmanov2027<wbr />@u.northwestern.edu</span><span className="arrow" aria-hidden="true">→</span>
          </a>
        </li>
        {[["GitHub", links.github], ["LinkedIn", links.linkedin], ["Download CV", links.cv]].map(([label, href]) => (
          <li key={label}><a href={href} {...external}><b>{label}</b><span className="arrow" aria-hidden="true">↗</span></a></li>
        ))}
      </ul>
    </Page>
  );
}
