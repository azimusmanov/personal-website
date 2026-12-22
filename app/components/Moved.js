// The site is one page now, so old links like /work land on the matching section.
export default function Moved({ to, label }) {
  return (
    <div className="moved">
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <p>
        This moved to <a href={to}>{label}</a>.
      </p>
    </div>
  );
}
