/* Languages the site is built in. English lives at /, Hindi at /hi/. Each page is generated ahead of time with
   its own <html lang>, and every word comes from lib/content/<lang>.ts (see lib/i18n.ts).
   This file holds no page text, so client components can import it without pulling either language into the
   browser bundle. */
export const langs = ["en", "hi"] as const;
export type Lang = (typeof langs)[number];

export const langInfo: Record<Lang, { name: string; short: string; html: string; og: string; path: string }> = {
  en: { name: "English", short: "EN", html: "en-IN", og: "en_IN", path: "/" },
  hi: { name: "हिन्दी", short: "हिन्दी", html: "hi-IN", og: "hi_IN", path: "/hi/" },
};

/* Fills {placeholders}: fill("Thanks, {name}.", { name: "Ravi" }) gives "Thanks, Ravi." */
export const fill = (s: string, v: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (m, k: string) => (k in v ? String(v[k]) : m));
