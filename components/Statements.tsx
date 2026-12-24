"use client";
import { useEffect, useRef, useState } from "react";
import { statements } from "@/lib/site";
import { Diamond } from "./Illus";

/* jamm's big centred quote slider: one slide at a time, dots below, auto-advances, swipeable.
   These are the brand's own lines (not customer reviews). */
export function Statements() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const x0 = useRef<number | null>(null);
  const n = statements.length;
  const go = (k: number) => setI(((k % n) + n) % n);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 4200);
    return () => clearInterval(t);
  }, [paused, n]);

  return (
    <div
      className="quotes"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={(e) => { x0.current = e.clientX; }}
      onPointerUp={(e) => {
        if (x0.current === null) return;
        const dx = e.clientX - x0.current;
        x0.current = null;
        if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="What we stand for"
    >
      <div className="q-view">
        <div className="q-track" style={{ transform: `translate3d(-${i * 100}%,0,0)` }}>
          {statements.map((s, k) => (
            <figure className="q-slide" key={s} aria-hidden={k !== i} role="group" aria-roledescription="slide" aria-label={`${k + 1} of ${n}`}>
              <blockquote className="q-text">&ldquo;{s}&rdquo;</blockquote>
            </figure>
          ))}
        </div>
      </div>
      <p className="q-by"><span className="q-av"><Diamond /></span>Jewellery Insure</p>
      <div className="q-dots">
        {statements.map((s, k) => (
          <button key={s} type="button" aria-label={`Show line ${k + 1}`} aria-current={k === i ? "true" : undefined} onClick={() => go(k)} />
        ))}
      </div>
    </div>
  );
}
