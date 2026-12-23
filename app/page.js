import Bullet from "@/app/components/Bullet";
import Go from "@/app/components/Go";
import { NameSign } from "@/app/components/NameSign";
import Page from "@/app/components/Page";
import PixelScene from "@/app/components/PixelScene";
import StripMap from "@/app/components/StripMap";
import { lines } from "@/app/data/lines";
import { links, profile } from "@/app/data/site";

export default function Home() {
  return (
    <Page id="home">
      <header className="sign">
        <div className="wrap">
          <p className="hello">{profile.greeting}</p>
          <h1><NameSign /></h1>
          <p className="sub">{profile.tagline}</p>
          <nav className="directory" aria-label="Main">
            {lines.map((l) => (
              <Go key={l.id} href={l.href}><Bullet id={l.id} /><span>{l.label}</span></Go>
            ))}
            <a href={links.cv} target="_blank" rel="noopener noreferrer"><span>CV</span></a>
          </nav>
        </div>
      </header>

      <div className="wrap mapped"><StripMap /></div>

      <div className="wrap"><div className="lake"><PixelScene name="lakefill" /></div></div>

      <section className="wrap about" aria-labelledby="about-h">
        <div>
          <h2 id="about-h">About</h2>
          <p>{profile.about}</p>
          <p>{profile.outside}</p>
        </div>
        <dl className="paper">
          <div><dt>Currently</dt><dd>{profile.currently}</dd></div>
          <div><dt>Next</dt><dd>{profile.next}</dd></div>
          <div>
            <dt>Previously</dt>
            {profile.previously.map((item) => <dd key={item}>{item}</dd>)}
          </div>
        </dl>
      </section>
    </Page>
  );
}
