import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

/* jamm's pill button: pink, 230 x 60, uppercase. On hover the first label slides up and out while the
   second slides in from below (200ms inOutCubic), the colours swap to ink/pink, and the whole button
   leans up to 3px toward the cursor ([data-mag], handled in Motion). */
type Base = { label: ReactNode; hover?: ReactNode; variant?: "pink" | "outline" | "outline-pink" | "dark" | "small"; className?: string };

const inner = (label: ReactNode, hover?: ReactNode) => (
  <>
    <span className="btn-t1">{label}</span>
    <span className="btn-t2" aria-hidden="true">{hover ?? label}</span>
  </>
);

export function Btn({ label, hover, variant = "pink", className = "", ...rest }: Base & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`btn btn-${variant} ${className}`} data-mag {...rest}>
      {inner(label, hover)}
    </a>
  );
}

export function BtnButton({ label, hover, variant = "pink", className = "", ...rest }: Base & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`btn btn-${variant} ${className}`} data-mag {...rest}>
      {inner(label, hover)}
    </button>
  );
}
