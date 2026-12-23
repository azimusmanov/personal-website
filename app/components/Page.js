import { ViewTransition } from "react";

// A page, and how it dissolves into the next one
export default function Page({ id, children }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <main id="main" className={id}>{children}</main>
    </ViewTransition>
  );
}
