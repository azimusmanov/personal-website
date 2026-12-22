export default function Tags({ tags, label }) {
  if (!tags.length) return null;
  return (
    <ul className="tags" aria-label={label}>
      {tags.map((tag) => <li key={tag}>{tag}</li>)}
    </ul>
  );
}
