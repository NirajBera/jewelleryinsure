import type { CSSProperties } from "react";

/* A figure whose digits roll up into place like a meter (the "numbers" rules in globals.css). Each digit is a window
   onto a strip of 0 to 9 twice over, so even a 0 makes a full turn. The strips are drawn by CSS, so search engines
   and screen readers only meet the finished number, and the digits keep their width: nothing shifts as they turn.
   Every figure in one [data-roll-group] starts and stops together (components/Motion.tsx). */
export function RollingNumber({ value, suffix = "+", className }: { value: number; suffix?: string; className?: string }) {
  const text = `${value.toLocaleString("en-IN")}${suffix}`;
  let k = 0;
  return (
    <span className={className}>
      <span className="num-text">{text}</span>
      <span className="num-roll" aria-hidden="true">
        {[...text].map((c, i) => (/\d/.test(c) ? <i key={i} style={{ "--d": Number(c) + 10, "--k": k++ } as CSSProperties} /> : <span key={i} data-c={c} />))}
      </span>
    </span>
  );
}
