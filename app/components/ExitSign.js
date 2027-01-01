import Go from "./Go";

// An exit sign: white Helvetica on black under the white rule of the 1970 NYCTA
// Graphics Standards Manual, with its arrow. The way out is back to Home.
export default function ExitSign() {
  return (
    <Go href="/" className="exit" aria-label="Exit to the home page">
      <svg viewBox="-300 -250 600 500" aria-hidden="true">
        <path d="M-291 -60.5 H63.5 L-30 -154 L56 -240 L296 0 L56 240 L-30 154 L63.5 60.5 H-291 Z" transform="rotate(180)" />
      </svg>
      <span>Exit</span>
    </Go>
  );
}
