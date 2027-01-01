import Bullet from "./Bullet";
import Tiles from "./Tiles";

// The black sign at the top of a page: its line, its name, and a stripe in the
// line's color made of wall tiles. It continues the header, so the two read as one sign.
export default function Sign({ id, title, children }) {
  return (
    <header className="sign">
      <div className="wrap">
        <h1><Bullet id={id} />{title}</h1>
        {children && <p className="sub">{children}</p>}
      </div>
      <Tiles />
    </header>
  );
}
