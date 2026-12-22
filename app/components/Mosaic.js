// A band of small glazed tiles, no two quite the same shade.
const shades = ["#0a6c80", "#0c7f97", "#0890ad", "#075565", "#0a7489", "#11a0bd"];
const COLUMNS = 24;

export default function Mosaic() {
  return (
    <svg className="mosaic" width="100%" height="36" aria-hidden="true">
      <pattern id="tesserae" width={COLUMNS * 12} height="36" patternUnits="userSpaceOnUse">
        {Array.from({ length: COLUMNS * 3 }, (_, i) => {
          const x = i % COLUMNS;
          const y = Math.floor(i / COLUMNS);
          const diamond = y === 1 && x % 4 === 1;
          const color = diamond ? "#e9e4d4" : shades[(i * 7 + y * 5 + ((x * x) % 11)) % shades.length];
          return <rect key={i} x={x * 12 + 0.75} y={y * 12 + 0.75} width="10.5" height="10.5" rx="1" fill={color} />;
        })}
      </pattern>
      <rect width="100%" height="36" fill="url(#tesserae)" />
    </svg>
  );
}
