import Bullet from "@/app/components/Bullet";
import Countdown from "@/app/components/Countdown";
import Go from "@/app/components/Go";
import NameSign from "@/app/components/NameSign";
import Page from "@/app/components/Page";
import StripMap from "@/app/components/StripMap";
import { lines } from "@/app/data/lines";
import { jobs, links, profile } from "@/app/data/site";
import { monthsUntil } from "@/app/lib/countdown";

export default function Home() {
  const next = jobs.find((job) => job.upcoming && job.starts);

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

      {next && <div className="wrap arrivals"><Countdown job={next} built={monthsUntil(next.starts)} /></div>}

      <div className="wrap mapped"><StripMap /></div>
    </Page>
  );
}
