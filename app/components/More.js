import Link from "next/link";
import { page } from "@/app/data/pages";

// The way on to the next page
export default function More({ id }) {
  const next = page(id);
  return (
    <nav className="more wrap" aria-label="Next page" data-reveal>
      <Link href={next.href}>
        <b>{next.label}.</b>
        <span>{next.line}</span>
        <span className="go" aria-hidden="true">›</span>
      </Link>
    </nav>
  );
}
