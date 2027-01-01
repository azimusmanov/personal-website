"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { position } from "@/app/data/lines";
import { chime } from "@/app/lib/chime";

// A link to another page that slides the way you're traveling, with the door
// chime if it's on.
export default function Go({ href, onClick, ...rest }) {
  const from = position(usePathname());
  const to = position(href);
  const depart = (event) => {
    onClick?.(event);
    // Not for a click that opens the page somewhere else
    if (from !== to && !event.metaKey && !event.ctrlKey && !event.shiftKey) chime();
  };
  return <Link href={href} transitionTypes={from === to ? undefined : [to > from ? "ahead" : "back"]} onClick={depart} {...rest} />;
}
