"use client";
import { useState } from "react";
import { compare } from "@/lib/site";
import { Check, Cross } from "./Illus";
import { Btn } from "./Btn";
import { Wordmark } from "./Nav";

const Cell = ({ v }: { v: boolean | string }) =>
  v === true ? <span className="dot yes" role="img" aria-label="Yes"><Check /></span>
    : v === false ? <span className="dot no" role="img" aria-label="No"><Cross /></span>
      : <span>{v}</span>;

/* jamm's "vs old school" panel: labels, a highlighted cream column for us, then the other routes.
   On phones a small toggle picks which route to compare against, as jamm does. */
export function Compare() {
  const [alt, setAlt] = useState(0);
  return (
    <div className="cmp" data-alt={alt}>
      <div className="cmp-toggle" role="group" aria-label="Compare with">
        {compare.cols.map((c, k) => (
          <button key={c} type="button" aria-pressed={alt === k} onClick={() => setAlt(k)}>{c}</button>
        ))}
      </div>
      <div className="cmp-grid" role="table" aria-label="Jewellery Insure compared with other ways to buy cover">
        <div className="cmp-col cmp-labels" role="rowgroup">
          <div className="cmp-hd" role="row"><span role="columnheader" className="sr">Feature</span></div>
          {compare.rows.map((r) => <div className="cmp-cell" role="rowheader" key={r.label}>{r.label}</div>)}
        </div>
        <div className="cmp-col cmp-us" role="rowgroup">
          <div className="cmp-hd" role="columnheader"><Wordmark /></div>
          {compare.rows.map((r) => <div className="cmp-cell" role="cell" key={r.label}><Cell v={r.us} /></div>)}
          <div className="cmp-btn"><Btn href="#contact" label="Talk to us" hover="It's free" /></div>
        </div>
        {compare.cols.map((c, k) => (
          <div className={`cmp-col cmp-alt${alt === k ? " on" : ""}`} role="rowgroup" key={c}>
            <div className="cmp-hd" role="columnheader">{c}</div>
            {compare.rows.map((r) => <div className="cmp-cell" role="cell" key={r.label}><Cell v={k === 0 ? r.a : r.b} /></div>)}
          </div>
        ))}
      </div>
    </div>
  );
}
