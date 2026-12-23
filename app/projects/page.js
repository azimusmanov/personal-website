import Page from "@/app/components/Page";
import Sign from "@/app/components/Sign";
import Stops from "@/app/components/Stops";
import { projects } from "@/app/data/site";

export const metadata = { title: "Projects · Azim Usmanov" };

export default function Projects() {
  return (
    <Page id="projects" next="contact">
      <Sign id="projects" title="Projects">Things I&apos;ve built.</Sign>
      <Stops items={projects} />
    </Page>
  );
}
