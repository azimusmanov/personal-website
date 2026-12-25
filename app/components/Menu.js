"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "./Icons";
import { isWide, takeRow } from "@/app/lib/store";

const external = (href) => /^https?:|\.pdf$/.test(href);

function open(href) {
  if (external(href)) window.open(href, "_blank", "noopener");
  else window.location.href = href;
}

// A BIOS settings list: highlighted rows on the left, what the row says on the right.
// Narrow screens have no side pane, so the row unfolds in place.
export default function Menu({ heading, note, groups, icons = false }) {
  const items = groups.flatMap((g) => g.items);
  const [selected, setSelected] = useState(items[0].id);
  const [unfolded, setUnfolded] = useState(true);
  const rows = useRef({});
  const pane = useRef(null);
  const current = items.find((item) => item.id === selected) || items[0];

  const select = useCallback((id, focus) => {
    setSelected(id);
    setUnfolded(true);
    const row = rows.current[id];
    if (!row) return;
    if (focus) row.focus({ preventScroll: true });
    row.scrollIntoView({ block: "nearest" });
  }, [setSelected, setUnfolded]);

  const ids = items.map((item) => item.id).join();

  useEffect(() => {
    function fromOutside() {
      const id = takeRow();
      if (!ids.split(",").includes(id)) return;
      select(id);
      if (!isWide()) requestAnimationFrame(() => rows.current[id]?.scrollIntoView({ block: "start" }));
    }
    const first = requestAnimationFrame(fromOutside);
    window.addEventListener("bios:select", fromOutside);
    window.addEventListener("hashchange", fromOutside);
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("bios:select", fromOutside);
      window.removeEventListener("hashchange", fromOutside);
    };
  }, [ids, select]);

  useEffect(() => {
    function onKey(e) {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || document.querySelector("dialog[open]")) return;
      const list = ids.split(",");
      const at = list.indexOf(selected);
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        // The info pane keeps the arrows while it has focus, so long text can scroll.
        if (pane.current?.contains(document.activeElement)) return;
        e.preventDefault();
        const step = e.key === "ArrowDown" ? 1 : -1;
        select(list[(at + step + list.length) % list.length], true);
      } else if (e.key === "Enter") {
        const focused = document.activeElement;
        const onRow = focused === rows.current[selected];
        if (!onRow && focused !== document.body) return;
        e.preventDefault();
        if (current.href) open(current.href);
        else setUnfolded((u) => !u);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ids, selected, current.href, select]);

  function tap(id) {
    if (id === selected && !isWide()) setUnfolded((u) => !u);
    else select(id);
  }

  const action = (item) =>
    item.href && (
      <a className="action" href={item.href} {...(external(item.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {item.action} <span aria-hidden="true">›</span>
      </a>
    );

  return (
    <div className="menu">
      <section className="list">
        <div className="list-head">
          <h1>{heading}</h1>
          <p>{note}</p>
        </div>
        {groups.map((group) => (
          <div key={group.title || "all"} className="group">
            {group.title && <h2>{group.title}</h2>}
            {group.note && <p className="group-note">{group.note}</p>}
            <ul>
              {group.items.map((item) => {
                const on = item.id === selected;
                return (
                  <li key={item.id} className={on ? (unfolded ? "on unfolded" : "on") : undefined}>
                    <button
                      type="button"
                      className="row"
                      ref={(el) => {
                        rows.current[item.id] = el;
                      }}
                      aria-expanded={on && unfolded}
                      onClick={() => tap(item.id)}
                    >
                      {icons ? <Icon name={item.id} /> : <i aria-hidden="true">›</i>}
                      <span className="label">{item.label}</span>
                      {item.value && <span className="value">{item.value}</span>}
                    </button>
                    {on && unfolded && (
                      <div className="unfold">
                        {item.panel}
                        {action(item)}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>

      <aside className="pane" aria-label="Details">
        <p className="pane-tab">Info</p>
        <div className="pane-body" ref={pane} tabIndex={0} key={current.id}>
          {current.panel}
          {action(current)}
        </div>
        <p className="legend" aria-hidden="true">
          ↑↓: Move
          <br />
          Enter: {current.href ? "Open" : "Select"}
          <br />
          ESC: Exit
          <br />
          F1: General Help
        </p>
      </aside>
    </div>
  );
}
