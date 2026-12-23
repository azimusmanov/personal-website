import Chapters from "@/app/components/Chapters";
import Intro from "@/app/components/Intro";
import More from "@/app/components/More";
import Page from "@/app/components/Page";
import { page } from "@/app/data/pages";
import { otherWork } from "@/app/data/site";

export const metadata = { title: "Outside of tech · Azim Usmanov" };

export default function Outside() {
  return (
    <Page id="outside">
      <Intro title="Outside of tech">{page("outside").line}</Intro>
      <Chapters jobs={otherWork} />
      <More id="contact" />
    </Page>
  );
}
