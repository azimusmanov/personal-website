import Page from "@/app/components/Page";
import Wave from "@/app/components/Wave";
import { links } from "@/app/data/site";

export const metadata = { title: "Contact · Azim Usmanov" };

const [user, host] = links.email.split("@");

export default function Contact() {
  return (
    <Page id="contact">
      <div className="wrap reach">
        <h1>Contact.</h1>
        <a className="mail" href={`mailto:${links.email}`}>{user}<wbr />@{host}</a>
        <ul>
          {[["LinkedIn", links.linkedin], ["GitHub", links.github], ["Download CV", links.cv]].map(([label, href]) => (
            <li key={label}><a className="link" href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>
          ))}
        </ul>
      </div>
      <Wave swell={0.75} />
    </Page>
  );
}
