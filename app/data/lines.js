// Each page is a line. W, T, and C use the colors the MTA gives those trains'
// trunk lines. There is no P train, so it gets a color the MTA doesn't use.
export const lines = [
  { id: "work", href: "/work", letter: "W", label: "Work" }, // Broadway
  { id: "outside", href: "/outside", letter: "T", label: "Outside of tech", tab: "Outside" }, // Second Avenue
  { id: "projects", href: "/projects", letter: "P", label: "Projects" },
  { id: "contact", href: "/contact", letter: "C", label: "Contact" }, // Eighth Avenue
];

export const lineOf = (id) => lines.find((l) => l.id === id);

// Where a page sits on the way through the site, so moving between two of them
// can slide the right way.
export const position = (path) => lines.findIndex((l) => path.startsWith(l.href));
