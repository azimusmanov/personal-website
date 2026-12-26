// Each page is a line, in the color the MTA gives that train's trunk line.
export const lines = [
  { id: "work", href: "/work", letter: "W", label: "Work" }, // Broadway
  { id: "outside", href: "/outside", letter: "T", label: "Outside of tech", tab: "Outside" }, // Second Avenue
  { id: "builds", href: "/builds", letter: "B", label: "Builds" }, // Sixth Avenue
  { id: "gallery", href: "/gallery", letter: "G", label: "Gallery" }, // Crosstown
  { id: "contact", href: "/contact", letter: "C", label: "Contact" }, // Eighth Avenue
];

export const lineOf = (id) => lines.find((l) => l.id === id);

// Where a page sits on the way through the site, so moving between two of them
// can slide the right way.
export const position = (path) => lines.findIndex((l) => path.startsWith(l.href));
