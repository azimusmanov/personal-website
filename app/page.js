import Bullet from "@/app/components/Bullet";
import Entrance from "@/app/components/Entrance";
import Go from "@/app/components/Go";
import Page from "@/app/components/Page";
import SystemMap, { PocketMap } from "@/app/components/SystemMap";
import { profile } from "@/app/data/site";

export default function Home() {
  return (
    <Page id="home">
      <Entrance />

      <section className="wrap mapped" aria-labelledby="map-h">
        <h2 id="map-h">The map</h2>
        <SystemMap />
        <PocketMap />
      </section>

      <section className="wrap about" aria-labelledby="about-h">
        <div>
          <h2 id="about-h">About</h2>
          <p>{profile.about}</p>
          <p>{profile.outside}</p>
        </div>
        <dl className="board">
          <div><dt>Currently</dt><dd>{profile.currently}</dd></div>
          <div><dt>Next</dt><dd>{profile.next}</dd></div>
          <div>
            <dt>Previously</dt>
            {profile.previously.map((item) => <dd key={item}>{item}</dd>)}
          </div>
          <div className="more">
            <dt>More</dt>
            <dd><Go href="/work"><Bullet id="work" />Work</Go><Go href="/projects"><Bullet id="projects" />Projects</Go></dd>
          </div>
        </dl>
      </section>
    </Page>
  );
}
