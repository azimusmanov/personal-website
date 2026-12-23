import BusStop from "@/app/components/BusStop";
import Page from "@/app/components/Page";
import Sign from "@/app/components/Sign";
import { links } from "@/app/data/site";

export const metadata = { title: "Contact · Azim Usmanov" };

const address = links.email.split("@");
const routes = [
  { code: "EM", name: "Email", detail: <>{address[0]}<wbr />@{address[1]}</>, href: `mailto:${links.email}`, color: "local" },
  { code: "IN", name: "LinkedIn", href: links.linkedin, color: "local" },
  { code: "GH", name: "GitHub", href: links.github, color: "limited" },
  { code: "CV", name: "Resume", href: links.cv, color: "express" },
];

export default function Contact() {
  return (
    <Page id="contact">
      <Sign id="contact" title="Contact" />
      <div className="wrap"><BusStop routes={routes} stop={["Evanston, IL &", "New York, NY"]} /></div>
    </Page>
  );
}
