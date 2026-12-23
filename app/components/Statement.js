// A paragraph set large, whose words light up as it's scrolled through
export default function Statement({ children }) {
  const words = children.split(" ");
  return (
    <p className="statement">
      {words.map((word, i) => <span key={i} style={{ "--at": (i / words.length).toFixed(3) }}>{word} </span>)}
    </p>
  );
}
