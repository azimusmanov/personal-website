"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { position } from "@/app/data/lines";

// A link to another page that slides the way you're traveling.
export default function Go({ href, ...rest }) {
  const from = position(usePathname());
  const to = position(href);
  return <Link href={href} transitionTypes={from === to ? undefined : [to > from ? "ahead" : "back"]} {...rest} />;
}
