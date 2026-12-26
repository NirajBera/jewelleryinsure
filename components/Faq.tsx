"use client";
import { useState } from "react";
import { Chevron } from "./Illus";

/* jamm's FAQ accordion: big labels, pink chevron that flips 180deg, content height eases open. */
export function Faq({ items }: { items: [string, string][] }) {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const toggle = (i: number) => setOpen((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  return (
    <div className="faq-list">
      {items.map(([q, a], i) => {
        const on = open.has(i);
        return (
          <div className={`faq-item${on ? " open" : ""}`} key={q}>
            <h3>
              <button type="button" className="faq-q" aria-expanded={on} aria-controls={`faq-${i}`} onClick={() => toggle(i)}>
                <span>{q}</span>
                <Chevron className="faq-ico" />
              </button>
            </h3>
            <div className="faq-a" id={`faq-${i}`} role="region" aria-label={q}>
              <div><p>{a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
