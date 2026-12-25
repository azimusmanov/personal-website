import Bullet from "@/app/components/Bullet";
import Go from "@/app/components/Go";
import NameSign from "@/app/components/NameSign";
import Page from "@/app/components/Page";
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
    </Page>
  );
}
