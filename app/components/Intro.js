// The headline a page opens with
export default function Intro({ title, children }) {
  return (
    <header className="intro wrap">
      <h1>{title}.</h1>
      <p>{children}</p>
    </header>
  );
}
