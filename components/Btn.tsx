import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

/* jamm's pill button, 230 x 60, uppercase. On hover the first label slides up and out while the second
   slides in from below (200ms inOutCubic), the colours swap (see the button rules in globals.css), and
   the whole button leans up to 3px toward the cursor ([data-mag], handled in Motion).
   Variants: primary (gold), outline, outline-accent (gold outline), dark, small. Colours come from tokens.
   `icon` (an svg with className="ico") sits before the label and rolls with it. */
export type BtnVariant = "primary" | "outline" | "outline-accent" | "dark" | "small";
type Base = { label: ReactNode; hover?: ReactNode; icon?: ReactNode; variant?: BtnVariant; className?: string };

const inner = (label: ReactNode, hover?: ReactNode, icon?: ReactNode) => (
  <>
    <span className="btn-t1">{icon}{label}</span>
    <span className="btn-t2" aria-hidden="true">{icon}{hover ?? label}</span>
  </>
);

export function Btn({ label, hover, icon, variant = "primary", className = "", ...rest }: Base & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`btn btn-${variant} ${className}`} data-mag {...rest}>
      {inner(label, hover, icon)}
    </a>
  );
}

export function BtnButton({ label, hover, icon, variant = "primary", className = "", ...rest }: Base & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`btn btn-${variant} ${className}`} data-mag {...rest}>
      {inner(label, hover, icon)}
    </button>
  );
}
