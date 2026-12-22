import Page from "@/app/components/Page";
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
            <WindowSign letter="W" messages={["BROADWAY LCL", "TO BCG X"]} />
            <div className="glass">
              <h1>Work</h1>
              <p>Experience, most recent first.</p>
            </div>
          </header>
        </div>
      </div>
      <Route jobs={jobs} />
    </Page>
  );
}
