"use client";
import { useRef, useState } from "react";
import { site, telLink } from "@/lib/site";
import { fill } from "@/lib/lang";
import type { Content } from "@/lib/content/types";
import { Btn } from "./Btn";

/* Built like jamm's dark pricing card: a pill toggle with a sliding knob, then the content. */
export function ClaimHelp({ help, hours }: { help: Content["help"]; hours: string }) {
  const cases = help.cases;
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = cases[i];
  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + cases.length) % cases.length;
    setI(n);
    tabs.current[n]?.focus();
  };
  return (
    <div className="help-card on-dark">
      <div className="tabs" role="tablist" aria-label={help.tabsLabel} onKeyDown={onKey}>
        <span className="tabs-knob" style={{ width: `calc((100% - 8px) / ${cases.length})`, transform: `translateX(${i * 100}%)` }} aria-hidden="true" />
        {cases.map((t, n) => (
          <button
            key={n}
            ref={(el) => { tabs.current[n] = el; }}
            type="button"
            role="tab"
            id={`tab-${n}`}
            aria-selected={i === n}
            aria-controls="help-panel"
            tabIndex={i === n ? 0 : -1}
            onClick={() => setI(n)}
          >
            {t.tab}
          </button>
        ))}
      </div>
      <div className="help-pane" role="tabpanel" id="help-panel" aria-labelledby={`tab-${i}`} key={i}>
        <p className="help-title">{cur.title}</p>
        <div className="help-cols">
          <div>
            <h3>{help.now}</h3>
            <ol>{cur.now.map((s) => <li key={s}>{s}</li>)}</ol>
          </div>
          <div>
            <h3>{help.keep}</h3>
            <ul>{cur.keep.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
      </div>
      <div className="help-foot">
        <Btn href={telLink} label={help.call} hover={site.phoneLabel} />
        <p className="p-xs">{fill(help.foot, { hours })}</p>
      </div>
    </div>
  );
}
