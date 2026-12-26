import type { CSSProperties } from "react";
import type { Partner } from "@/lib/site";

/* An insurer logo drawn from its single-colour mask in the current text colour (background: currentColor,
   mask: the logo file), so it follows the design tokens and can change colour on hover.
   --sa is its size factor (the square root of its aspect ratio, times `weight`). The CSS makes it --k x --sa
   wide, so every logo covers about the same area: wide wordmarks and tall badges look equally big, and
   `weight` trims the heavy ones. Each box sets its own --k. */

export function PartnerLogo({ p, className = "" }: { p: Partner; className?: string }) {
  const style = { "--logo": `url(${p.logo})`, "--ar": p.ar, "--sa": (Math.sqrt(p.ar) * (p.weight ?? 1)).toFixed(3) } as CSSProperties;
  return <span className={`p-logo ${className}`} role="img" aria-label={p.name} style={style} />;
}

/* The logo row that loops on its own. The track holds the list twice and slides left by exactly one copy, then
   starts over, so there is no seam (CSS: .pt-track). The second copy is hidden from screen readers. Hover pauses
   it; with reduced motion it becomes a still, wrapped row. --n sets the lap time, so the speed never changes. */
export function PartnerMarquee({ items, label }: { items: Partner[]; label: string }) {
  const list = (copy: boolean) => (
    <ul className="pt-strip" {...(copy ? { "aria-hidden": true } : { "aria-label": label })}>
      {items.map((p) => (
        <li key={p.id}>
          <PartnerLogo p={p} />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="pt-marquee" style={{ "--n": items.length } as CSSProperties}>
      <div className="pt-track">
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}
