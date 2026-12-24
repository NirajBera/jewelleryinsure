"use client";
import { useRef, useState } from "react";
import { claimHelp, site, telLink } from "@/lib/site";
import { Btn } from "./Btn";

/* Built like jamm's dark pricing card: a pill toggle with a sliding knob, then the content. */
export function ClaimHelp() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = claimHelp[i];
  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + claimHelp.length) % claimHelp.length;
    setI(n);
    tabs.current[n]?.focus();
  };
  return (
    <div className="help-card">
      <div className="tabs" role="tablist" aria-label="Type of loss" onKeyDown={onKey}>
        <span className="tabs-knob" style={{ width: `calc((100% - 8px) / ${claimHelp.length})`, transform: `translateX(${i * 100}%)` }} aria-hidden="true" />
        {claimHelp.map((t, n) => (
          <button
            key={t.id}
            ref={(el) => { tabs.current[n] = el; }}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={i === n}
            aria-controls="help-panel"
            tabIndex={i === n ? 0 : -1}
            onClick={() => setI(n)}
          >
            {t.tab}
          </button>
        ))}
      </div>
      <div className="help-pane" role="tabpanel" id="help-panel" aria-labelledby={`tab-${cur.id}`} key={cur.id}>
        <p className="help-title">{cur.title}</p>
        <div className="help-cols">
          <div>
            <h3>Do this now</h3>
            <ol>{cur.now.map((s) => <li key={s}>{s}</li>)}</ol>
          </div>
          <div>
            <h3>Keep these papers</h3>
            <ul>{cur.keep.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
      </div>
      <div className="help-foot">
        <Btn href={telLink} label="Call us now" hover={site.phoneLabel} />
        <p className="p-xs">{site.hours}. One call and we tell you exactly what to collect.</p>
      </div>
    </div>
  );
}
