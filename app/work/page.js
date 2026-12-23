import Chapters from "@/app/components/Chapters";
import Intro from "@/app/components/Intro";
import More from "@/app/components/More";
import Page from "@/app/components/Page";
import { page } from "@/app/data/pages";
import { jobs } from "@/app/data/site";

export const metadata = { title: "Work · Azim Usmanov" };

export default function Work() {
  return (
    <Page id="work">
      <Intro title="Work">{page("work").line}</Intro>
      <Chapters jobs={jobs} />
      <More id="builds" />
    </Page>
  );
}
