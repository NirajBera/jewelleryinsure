"use client";
import { useEffect, useRef, useState } from "react";
import { fill } from "@/lib/lang";
import type { Content } from "@/lib/content/types";
import { Arrow, Diamond } from "./Illus";

/* jamm's big centred quote slider: one slide at a time, a back and a next button at its sides, dots below,
   auto-advances, swipeable. On phones the two buttons sit beside the dots, so the line keeps the full width.
   These are the brand's own lines (not customer reviews). */
export function Statements({ text }: { text: Content["statements"] }) {
  const statements = text.items;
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
      aria-label={text.label}
    >
      <button type="button" className="q-nav q-prev" aria-label={text.prev} onClick={() => go(i - 1)}><Arrow /></button>
      <div className="q-view">
        <div className="q-track" style={{ transform: `translate3d(-${i * 100}%,0,0)` }}>
          {statements.map((s, k) => (
            <figure className="q-slide" key={s} aria-hidden={k !== i} role="group" aria-roledescription="slide" aria-label={fill(text.slide, { k: k + 1, n })}>
              <blockquote className="q-text">&ldquo;{s}&rdquo;</blockquote>
            </figure>
          ))}
        </div>
      </div>
      <button type="button" className="q-nav q-next" aria-label={text.next} onClick={() => go(i + 1)}><Arrow /></button>
      <p className="q-by"><span className="q-av"><Diamond /></span>Jewellery Insure</p>
      <div className="q-dots">
        {statements.map((s, k) => (
          <button key={s} type="button" aria-label={fill(text.show, { k: k + 1 })} aria-current={k === i ? "true" : undefined} onClick={() => go(k)} />
        ))}
      </div>
    </div>
  );
}
