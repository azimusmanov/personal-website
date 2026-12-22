import Mosaic from "@/app/components/Mosaic";
import Page from "@/app/components/Page";
import Route from "@/app/components/Route";
import { otherWork } from "@/app/data/site";

export const metadata = { title: "Outside of tech · Azim Usmanov" };

export default function Outside() {
  return (
    <Page id="outside" next="projects">
      <header className="wall">
        <Mosaic />
        <div className="wrap">
          <div className="tablet">
            <h1>Outside of tech</h1>
            <p>Teaching, mostly.</p>
          </div>
        </div>
      </header>
      <Route jobs={otherWork} />
    </Page>
  );
}
