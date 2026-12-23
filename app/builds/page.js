import Bullet from "@/app/components/Bullet";
import Find from "@/app/components/Find";
import Page from "@/app/components/Page";
import Stops from "@/app/components/Stops";
import { projects } from "@/app/data/site";

export const metadata = { title: "Builds · Azim Usmanov" };

export default function Builds() {
  return (
    <Page id="builds" next="contact">
      <header className="display">
        <div className="wrap">
          <Find>
            <h1><Bullet id="builds" />Builds</h1>
            <p>Projects I&apos;ve designed and built: software, hardware, and games.</p>
          </Find>
        </div>
      </header>
      <Stops items={projects} />
    </Page>
  );
}
