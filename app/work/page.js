import Page from "@/app/components/Page";
import PixelScene from "@/app/components/PixelScene";
import Route from "@/app/components/Route";
import WindowSign from "@/app/components/WindowSign";
import { jobs } from "@/app/data/site";

export const metadata = { title: "Work · Azim Usmanov" };

export default function Work() {
  return (
    <Page id="work" next="outside">
      <div className="car">
        <div className="wrap">
          <header className="window">
            <WindowSign messages={["Next Stop: BCG X", "Computer Engineering, ML/DS", "Northwestern University '27"]} />
            <div className="glass">
              <PixelScene name="hudsonYards" />
              <span className="pole" aria-hidden="true" />
              <span className="pole" aria-hidden="true" />
              <div className="bench">
                <h1>Work</h1>
                <p>Experience, most recent first.</p>
              </div>
            </div>
          </header>
        </div>
      </div>
      <Route jobs={jobs} />
    </Page>
  );
}
