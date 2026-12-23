import Page from "@/app/components/Page";
import RollSigns from "@/app/components/RollSigns";
import Sign from "@/app/components/Sign";
import { otherWork } from "@/app/data/site";

export const metadata = { title: "Outside of tech · Azim Usmanov" };

export default function Outside() {
  return (
    <Page id="outside" next="builds">
      <Sign id="outside" title="Outside of tech">Teaching, mostly.</Sign>
      <RollSigns jobs={otherWork} line="outside" />
    </Page>
  );
}
