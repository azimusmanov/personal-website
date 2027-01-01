import { ViewTransition } from "react";
import { lineOf } from "@/app/data/lines";
import Bullet from "./Bullet";
import ChimeToggle from "./ChimeToggle";
import ExitSign from "./ExitSign";
import Go from "./Go";
import Motion from "./Motion";

const slide = { ahead: "ahead", back: "back", default: "fade" };

// Everything between the header and the bottom of a page, and the way it
// arrives and leaves.
export default function Page({ id, next, children }) {
  const line = next && lineOf(next);
  return (
    <ViewTransition enter={slide} exit={slide} default="none">
      <div className={`page ${id}`}>
        <main id="main">{children}</main>
        {id !== "home" && (
          <div className="wrap">
            <div className="way-out">
              <ExitSign />
              {line && (
                <nav aria-label="Next page"><Go href={line.href} className="transfer">
                  <span className="small">Transfer to</span>
                  <Bullet id={next} />
                  <b>{line.label}</b>
                  <span className="arrow" aria-hidden="true">→</span>
                </Go></nav>
              )}
            </div>
            <footer>
              <span>© 2026 AU</span>
              <div className="switches">
                <ChimeToggle />
                <Motion />
              </div>
            </footer>
          </div>
        )}
      </div>
    </ViewTransition>
  );
}
