import { lineOf } from "@/app/data/lines";

export default function Bullet({ id }) {
  return <span className={`bullet ${id}`} aria-hidden="true">{lineOf(id).letter}</span>;
}
