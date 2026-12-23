import Page from "@/app/components/Page";
import Sign from "@/app/components/Sign";
import Stops from "@/app/components/Stops";
import { otherWork } from "@/app/data/site";

export const metadata = { title: "Outside of tech · Azim Usmanov" };

export default function Outside() {
  return (
    <Page id="outside" next="projects">
      <Sign id="outside" title="Outside of tech">Teaching, mostly.</Sign>
      <Stops items={otherWork} />
    </Page>
  );
}
