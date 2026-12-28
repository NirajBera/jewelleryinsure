"use client";
/* What Harsh brings, as chips (about section). The chosen chip fills with gold and its line shows below. All the
   lines share one spot, so the page never changes height. Arrow keys move between chips, as in any set of tabs. */
import { useRef, useState, type KeyboardEvent } from "react";
import { pointIcons } from "@/lib/site";
import { PolicyIcon } from "./PolicyIcons";

export function Points({ items, label }: { items: { name: string; sub: string }[]; label: string }) {
  const [on, setOn] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (on + step + items.length) % items.length;
    setOn(next);
    tabs.current[next]?.focus();
  };
  return (
    <div className="points">
      <div className="points-tabs" role="tablist" aria-label={label} onKeyDown={onKey}>
        {items.map((p, i) => (
          <button key={i} type="button" role="tab" id={`pt-${i}`} aria-selected={on === i} aria-controls={`pp-${i}`} tabIndex={on === i ? 0 : -1} className="point" ref={(el) => { tabs.current[i] = el; }} onClick={() => setOn(i)}>
            <PolicyIcon id={pointIcons[i]} />{p.name}
          </button>
        ))}
      </div>
      <div className="points-lines">
        {items.map((p, i) => <p key={i} role="tabpanel" id={`pp-${i}`} aria-labelledby={`pt-${i}`} className={on === i ? "on" : undefined}>{p.sub}</p>)}
      </div>
    </div>
  );
}
