import Page from "@/app/components/Page";
import Sign from "@/app/components/Sign";
import Stops from "@/app/components/Stops";
import WindowSign from "@/app/components/WindowSign";
import { jobs } from "@/app/data/site";

export const metadata = { title: "Work · Azim Usmanov" };

export default function Work() {
  return (
    <Page id="work" next="outside">
      <Sign id="work" title="Work">Experience, most recent first.</Sign>
      <div className="wrap">
        <WindowSign messages={[["Next Stop:", "BCG X"], ["Computer", "Engineering, ML/DS"], ["Northwestern", "University '27"]]} />
      </div>
      <Stops items={jobs} />
    </Page>
  );
}
