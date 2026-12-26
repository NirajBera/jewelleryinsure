"use client";
import { useState } from "react";
import { covers, type CoverId } from "@/lib/site";
import type { Content } from "@/lib/content/types";
import { quote } from "@/lib/quote";
import { coverIllus } from "./Illus";
import { Btn } from "./Btn";

const ROT = [-15, 10, -5]; // jamm's three card angles

/* jamm's "What is this we do?" list: giant names in rounded blocks. Hover turns the block ink and a
   tilted card pops up and follows the cursor; click (or tap on phones) opens the details. */
export function Covers({ items, quoteFor, quoteForHover }: { items: Content["covers"]; quoteFor: string; quoteForHover: string }) {
  const [open, setOpen] = useState<CoverId | null>(null);
  return (
    <div className="svc-list">
      {covers.map((c, i) => {
        const Art = coverIllus[c.id];
        const txt = items[c.id];
        const isOpen = open === c.id;
        return (
          <div key={c.id} className={`svc${isOpen ? " open" : ""}`} data-follow-area>
            <h3 className="svc-hw">
              <button type="button" className="svc-head" aria-expanded={isOpen} aria-controls={`svc-${c.id}`} onClick={() => setOpen(isOpen ? null : c.id)}>
                <span className="svc-h">{txt.short}</span>
                <span className="svc-tag">{txt.name}</span>
                <span className="svc-plus" aria-hidden="true" />
              </button>
            </h3>
            <div className="svc-card" data-follow data-rot={ROT[i % 3]} aria-hidden="true">
              <div className={`tile tone-${c.tone}`}>
                <Art className="tile-art" />
                <p>{txt.text}</p>
              </div>
            </div>
            <div className="svc-body" id={`svc-${c.id}`} role="region" aria-label={txt.name}>
              <div className="svc-body-clip">
                <div className="svc-body-in">
                  <div className={`tile tone-${c.tone} svc-tile-m`} aria-hidden="true"><Art className="tile-art" /></div>
                  <div>
                    <p className="p-lg">{txt.text}</p>
                    <Btn href="#contact" onClick={() => quote.add(c.id)} label={quoteFor} hover={quoteForHover} tabIndex={isOpen ? 0 : -1} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
