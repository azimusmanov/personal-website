// The site's pages, in the order you'd read them
export const pages = [
  { id: "work", href: "/work", label: "Work", line: "Experience, most recent first." },
  { id: "builds", href: "/builds", label: "Builds", line: "Projects I've designed and built: software, hardware, and games." },
  { id: "outside", href: "/outside", label: "Outside of tech", line: "Teaching, mostly." },
  { id: "contact", href: "/contact", label: "Contact", line: "Email, LinkedIn, or GitHub." },
];
export const page = (id) => pages.find((p) => p.id === id);
