import Page from "@/app/components/Page";
import PixelScene from "@/app/components/PixelScene";
import Sign from "@/app/components/Sign";
import Stops from "@/app/components/Stops";
import WindowSign from "@/app/components/WindowSign";
import { jobs } from "@/app/data/site";

export const metadata = { title: "Work · Azim Usmanov" };

export default function Work() {
  return (
    <Page id="work" next="outside">
      <Sign id="work" title="Work">Experience, most recent first.</Sign>
      <div className="car">
        <div className="wrap">
          <div className="window">
            <WindowSign messages={[["Next Stop:", "BCG X"], ["Computer", "Engineering, ML/DS"], ["Northwestern", "University '27"]]} />
            <div className="rail" />
            <div className="glass"><PixelScene name="hudsonYards" /></div>
          </div>
        </div>
      </div>
      <Stops items={jobs} />
    </Page>
  );
}
