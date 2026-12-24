/* Shared handle on the smooth-scroll instance, so the menu can pause it and buttons can scroll with it. */
import type Lenis from "lenis";

export const motion: { lenis: Lenis | null } = { lenis: null };

export function scrollToId(id: string) {
  const el = document.getElementById(id.replace(/^#/, ""));
  if (!el) return;
  if (motion.lenis) motion.lenis.scrollTo(el, { offset: -10 });
  else el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

/** jamm's "outElastic" (Webflow IX2) sampled into a CSS linear() easing for the rubber-band click. */
export const ELASTIC = (() => {
  const pts: string[] = [];
  const c4 = (2 * Math.PI) / 3;
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const v = t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
    pts.push(v.toFixed(3));
  }
  return `linear(${pts.join(", ")})`;
})();
