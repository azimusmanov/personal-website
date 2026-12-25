// Small line icons, drawn here so the site carries nobody's artwork.
const paths = {
  about: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9c0-4 3-6 7-6s7 2 7 6",
  currently: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l4 2",
  next: "M4 12h14m-6-6 6 6-6 6",
  outside: "M12 3 4 18h16L12 3Zm0 0v15M3 21h18",
  previously: "M4 6h16M4 12h16M4 18h10",
  experience: "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
  projects: "M7 7h10v10H7zM10 3v4m4-4v4m-4 10v4m4-4v4M3 10h4m-4 4h4m10-4h4m-4 4h4",
  contact: "M3 6h18v12H3zm0 1 9 7 9-7",
};

export default function Icon({ name, ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}>
      <path d={paths[name]} />
    </svg>
  );
}
