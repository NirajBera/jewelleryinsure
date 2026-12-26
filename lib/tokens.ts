/* =============================================================================================
   Jewellery Insure design tokens: the single source of truth for the whole UI.

   Change a value here and everything follows:
   - every CSS rule (tokens are injected as CSS custom properties by app/root-shell.tsx),
   - the SVG characters and illustrations (they import `illus` and `tone` from this file),
   - the favicon (app/favicon.svg/route.ts), the browser theme colour, and the /design-system page.

   Colours: the three `brand` values below are the only hand-picked colours. Every tint, shade and
   role is mixed from them in OKLab, and text colours are chosen to pass WCAG AA automatically.
   No other file in the project contains a hex colour.
   ============================================================================================= */

/* ---------- 1. Brand: change these three and the whole site recolours ---------- */
export const brand = {
  green: "#155C43", // primary: text, dark sections, illustration fills (emerald / forest)
  gold: "#D4A63A", // accent: buttons, highlights, gems and coins
  ivory: "#F6F1E4", // canvas: the page background; neutrals mix this with the green
} as const;

/* Character-only accents (cheeks, tongues and Sethji's face, the skin tone of the client's storybook art).
   Not brand colours: never use them for UI. */
const BLUSH = "#F0A28C";
const BLUSH_DEEP = "#DC6F58";
const SKIN = "#D99A6C";
/* Form errors only. A muted brick red that sits with the green and gold. */
const DANGER = "#B4432C";

/* ---------- colour maths (OKLab mixing + WCAG contrast) ---------- */
type Lab = [number, number, number];
const WHITE = "#FFFFFF";
const hexToRgb = (h: string): [number, number, number] => {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const toLinear = (c: number) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toByte = (c: number) => Math.round(Math.min(1, Math.max(0, c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)) * 255);
function toLab(hex: string): Lab {
  const [r, g, b] = hexToRgb(hex).map(toLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}
function fromLab([L, A, B]: Lab): string {
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  const rgb = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return "#" + rgb.map((c) => toByte(c).toString(16).padStart(2, "0")).join("").toUpperCase();
}
/** Mix two colours in OKLab: t = 0 gives a, t = 1 gives b. */
export function mix(a: string, b: string, t: number): string {
  const x = toLab(a);
  const y = toLab(b);
  return fromLab([x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t]);
}
export function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map(toLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
/** WCAG 2 contrast ratio, 1 to 21. */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (hi + 0.05) / (lo + 0.05);
}
/** The first candidate that reaches `min` contrast on every background (falls back to the last). */
const firstPassing = (candidates: string[], backgrounds: string[], min = 4.5) =>
  candidates.find((c) => backgrounds.every((bg) => contrast(c, bg) >= min)) ?? candidates[candidates.length - 1];
export const alpha = (hex: string, a: number) => {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
};

/* ---------- 2. Scales, built from the brand in OKLCH ---------- */
/* Tints raise lightness but keep most of the hue's chroma (plain white-mixing turns greens grey);
   shades lower lightness and keep chroma, so dark greens stay green instead of going black. */
const tint = (base: string, t: number) => {
  const [L, A, B] = toLab(base);
  const keep = 1 - t ** 1.7; // chroma kept: mid tints stay rich, the lightest go pale
  return fromLab([L + (0.985 - L) * t, A * keep, B * keep]);
};
const shade = (base: string, t: number) => {
  const [L, A, B] = toLab(base);
  const keep = 1 - t * 0.35;
  return fromLab([L * (1 - t), A * keep, B * keep]);
};
/* A brighter version of a hue at lightness L, for illustration fills. */
const vivid = (base: string, L: number, boost: number) => {
  const [, A, B] = toLab(base);
  return fromLab([L, A * boost, B * boost]);
};
const scale = (base: string, light: number[], dark: number[]) => {
  const out: Record<number, string> = {};
  [50, 100, 200, 300, 400].forEach((step, i) => (out[step] = tint(base, light[i])));
  out[500] = base;
  [600, 700, 800, 900, 950].forEach((step, i) => (out[step] = shade(base, dark[i])));
  return out;
};
/* Green: the brand green sits at 500; 900 is the ink used for text and dark sections. */
export const green = scale(brand.green, [0.95, 0.86, 0.68, 0.48, 0.26], [0.1, 0.2, 0.28, 0.36, 0.5]);
/* Gold: the brand gold sits at 500. */
export const gold = scale(brand.gold, [0.92, 0.8, 0.62, 0.42, 0.2], [0.16, 0.32, 0.48, 0.62, 0.72]);

const ink = green[900];
const canvas = brand.ivory;
const surface = mix(canvas, WHITE, 0.6);

/* ---------- 3. Semantic colours: what every component uses ---------- */
export const color = {
  // surfaces
  canvas, // page background
  surface, // raised panels and cards
  sunk: mix(canvas, ink, 0.15), // image wells, tracks, neutral tiles
  field: mix(canvas, WHITE, 0.88), // form inputs
  inverse: ink, // dark sections: claim help, comparison, closing CTA, open cover rows
  inverseDeep: green[950], // tracks inside dark sections (tabs, toggles)
  // text
  text: ink,
  textSoft: mix(ink, canvas, 0.18), // long answers (FAQ)
  textMuted: firstPassing([0.42, 0.38, 0.34, 0.3, 0.26, 0.2].map((t) => mix(ink, canvas, t)), [canvas, surface]),
  textFaint: mix(ink, canvas, 0.5), // placeholders, inactive dots
  textAccent: firstPassing([gold[600], gold[700], gold[800], gold[900]], [canvas, surface]), // gold text on light
  textAccentLarge: firstPassing([gold[500], gold[600], gold[700]], [canvas, surface], 3), // gold display text (AA large, 3:1)
  textInverse: canvas,
  textInverseMuted: firstPassing([0.42, 0.36, 0.3, 0.24].map((t) => mix(canvas, ink, t)), [ink]),
  // accent
  accent: gold[500], // primary buttons, highlights, icon fills
  onAccent: contrast(ink, gold[500]) >= contrast(canvas, gold[500]) ? ink : canvas, // text on gold
  accentOnInverse: firstPassing([gold[400], gold[300], gold[200]], [ink]), // gold text on dark green
  accentSoft: gold[200], // text selection
  // lines
  line: mix(canvas, ink, 0.1),
  lineStrong: mix(canvas, ink, 0.17),
  lineInverse: mix(ink, canvas, 0.16),
  // feedback
  positive: vivid(brand.green, 0.6, 1.6),
  danger: DANGER,
  focus: gold[500],
};

/* Tile and blob tones for covers, steps and "why" illustrations. */
export const tone = {
  gold: gold[300],
  emerald: green[200],
  sage: mix(green[200], gold[200], 0.5),
  champagne: gold[100],
  stone: color.sunk,
} as const;
export type Tone = keyof typeof tone;

/* Colours the SVG characters and illustrations draw with. */
export const illus = {
  ink,
  primary: vivid(brand.green, 0.6, 1.6), // emerald: gems, shields, pins, the phone
  primaryLight: green[200], // gem facets
  gold: gold[400],
  goldDeep: gold[600],
  goldLight: gold[200],
  goldPale: gold[300],
  paper: canvas,
  white: color.field,
  shadow: color.sunk,
  glass: green[50],
  money: green[200], // notes, badges, chart bars: was lime
  second: gold[500], // was blue
  blush: BLUSH,
  blushDeep: BLUSH_DEEP,
  skin: SKIN,
};

/* ---------- 4. Type ---------- */
/* Fonts are loaded in app/fonts.ts (fontsource). To change a font, install it, change its two lines there
   and the family name here. */
export const font = {
  display: `"Gabarito Variable", "Gabarito", ui-sans-serif, system-ui, sans-serif`,
  body: `"Instrument Sans Variable", "Instrument Sans", ui-sans-serif, system-ui, sans-serif`,
};

/* Hindi page (/hi/). Devanagari letters come from Noto Sans Devanagari, listed after the brand fonts so English
   words (Jewellery Insure, insurer names, numbers) keep Gabarito and Instrument Sans. Only the Hindi page lists
   it: the English page just fetches it quietly for later (app/root-shell.tsx).
   Devanagari carries marks above and below each line and joins its letters along a top bar, so every type role
   gets more line height there and no letter spacing (spacing breaks the bar). Roles not listed keep their own. */
export const fontDeva = `"Noto Sans Devanagari Variable", "Noto Sans Devanagari"`;
export const hindi = {
  leading: {
    display: 1.24, section: 1.2, mega: 1.2, quote: 1.32, title: 1.3, heading: 1.3, card: 1.32,
    question: 1.55, subhead: 1.4, lead: 1.62, body: 1.75, "body-sm": 1.7, ui: 1.45, caption: 1.65, label: 1.4, nav: 1.35, button: 1.35,
  } as Record<string, number>,
};

/* Breakpoints (max-width). globals.css media queries use the same numbers. */
export const breakpoint = { lg: 1279, md: 991, sm: 767, xs: 479 } as const;

/* Each role: [desktop, ≤991, ≤767, ≤479]. A number is px; a string is any CSS length, for fluid sizes. */
type Quad = [number, number, number, number];
type Len = number | string;
type Lens = [Len, Len, Len, Len];
type TypeRole = { family: keyof typeof font; weight: number; size: Lens; leading: number; tracking: Lens; upper?: boolean; use: string };
export const cssLen = (v: Len) => (typeof v === "number" ? `${v}px` : v);
export const typeScale: Record<string, TypeRole> = {
  /* Fluid so "Jewellery insurance," holds one line: beside the photo on desktop, full width below 992px. */
  display: {
    family: "display", weight: 700, leading: 1, use: "Hero headline",
    size: ["clamp(42px, 6.2vw - 14px, 74px)", "min(68px, 8.6vw - 6px)", "min(52px, 10.2vw - 10px)", "calc(10.4vw - 9px)"],
    tracking: ["-0.03em", "-0.03em", "-0.028em", "-0.025em"],
  },
  section: { family: "display", weight: 700, size: [60, 46, 38, 30], leading: 1, tracking: [-1.6, -1.6, -1, -0.6], use: "Section headings: one size for every section" },
  mega: { family: "display", weight: 600, size: [110, 72, 44, 33], leading: 1, tracking: [-3, -2, -1, -1], use: "Cover names" },
  quote: { family: "display", weight: 700, size: [60, 44, 34, 27], leading: 1.04, tracking: [-1.6, -1, -1, -0.6], use: "Statements slider" },
  stat: { family: "display", weight: 800, size: [56, 44, 36, 31], leading: 1, tracking: [-2, -2, -1.4, -1.4], use: "Counters" },
  title: { family: "display", weight: 700, size: [40, 32, 25, 22], leading: 1.08, tracking: [-1, -1, -0.6, -0.4], use: "Panel titles" },
  heading: { family: "display", weight: 700, size: [30, 30, 25, 24], leading: 1.1, tracking: [-0.5, -0.5, -0.4, -0.4], use: "Small section headings" },
  card: { family: "display", weight: 700, size: [26, 26, 23, 22], leading: 1.1, tracking: [-0.3, -0.3, -0.3, -0.2], use: "Card and step titles" },
  question: { family: "display", weight: 600, size: [26, 20, 17, 17], leading: 1.4, tracking: [-0.3, -0.2, 0, 0], use: "FAQ questions" },
  subhead: { family: "display", weight: 700, size: [19, 19, 17, 16], leading: 1.2, tracking: [-0.2, -0.2, 0, 0], use: "Sub headings: every item, card and panel title" },
  lead: { family: "body", weight: 400, size: [20, 18, 17, 16], leading: 1.4, tracking: [0, 0, 0, 0], use: "Intro paragraphs" },
  body: { family: "body", weight: 400, size: [15, 15, 15, 15], leading: 1.55, tracking: [0, 0, 0, 0], use: "Body text" },
  "body-sm": { family: "body", weight: 400, size: [14, 14, 14, 13], leading: 1.5, tracking: [0, 0, 0, 0], use: "Secondary text" },
  ui: { family: "display", weight: 600, size: [14, 14, 14, 13], leading: 1.2, tracking: [0, 0, 0, 0], use: "Chips, field labels, footer links" },
  caption: { family: "display", weight: 450, size: [13, 13, 13, 12], leading: 1.5, tracking: [0, 0, 0, 0], use: "Small print" },
  label: { family: "display", weight: 700, size: [13, 13, 12, 12], leading: 1, tracking: [1.5, 1.5, 1.4, 1.4], upper: true, use: "Kickers and labels" },
  nav: { family: "display", weight: 700, size: [15, 15, 15, 15], leading: 1, tracking: [0, 0, 0, 0], upper: true, use: "Navigation" },
  button: { family: "display", weight: 500, size: [15, 15, 15, 14], leading: 1, tracking: [0.5, 0.5, 0.5, 0.5], upper: true, use: "Buttons" },
};

/* ---------- 5. Space, layout, radius, elevation, motion, layers ---------- */
export const space = { 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 7: 30, 8: 40, 9: 50, 10: 60, 11: 75, 12: 100 } as const;
export const layout = {
  container: 1400, // max content width
  gutter: 20, // side padding
  sectionY: [100, 60, 60, 60] as Quad, // vertical padding of a section
  navH: [90, 78, 76, 76] as Quad,
  navTop: [45, 30, 24, 24] as Quad,
};
export const radius = { xs: 6, sm: 10, md: 14, lg: 20, xl: 25, "2xl": 30, pill: 100 } as const;
export const shadow = {
  hairline: `0 1px 0 ${alpha(ink, 0.08)}`,
  card: `0 24px 50px -12px ${alpha(green[950], 0.45)}`,
  float: `0 12px 30px -8px ${alpha(ink, 0.45)}`,
  glow: `0 14px 30px -10px ${alpha(gold[500], 0.6)}`,
  halo: `0 0 0 8px ${alpha(gold[300], 0.18)}, 0 0 60px 6px ${alpha(gold[400], 0.38)}, 0 34px 60px -30px ${alpha(gold[700], 0.5)}`,
};
export const motion = {
  ease: { out: "cubic-bezier(0.25, 1, 0.5, 1)", inOut: "cubic-bezier(0.65, 0, 0.35, 1)" }, // jamm's outQuart and inOutCubic
  duration: { fast: 200, base: 250, slide: 450, slow: 500, enter: 1000 }, // ms
  marquee: 4.5, // s per logo for one lap of the partner logo row, so the speed stays the same however many logos
  /* Values the motion script reads (components/Motion.tsx). */
  js: {
    lenisLerp: 0.1, // smooth-scroll weight
    magnet: 3, // px a button leans toward the cursor
    follow: { x: 100, y: 30, lerp: 0.08 }, // cover card: travel in px and smoothing
    drift: { x: 14, y: 10 }, // hero photo: leans this far toward the cursor (same smoothing)
    rubber: { scaleX: 1.25, scaleY: 0.75, squashMs: 250, settleMs: 1000 }, // character click
    countMs: 2000, // stat count-up
    revealFrom: 0.94, // reveal anything that starts below 94% of the viewport
  },
};
export const z = { float: 30, menu: 45, nav: 50, skip: 100 } as const;

/* ---------- 6. CSS output (injected into <head> by app/root-shell.tsx) ---------- */
const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
const decl = (o: Record<string, string | number>) => Object.entries(o).map(([k, v]) => `--${k}:${v};`).join("");
const at = (i: number) => {
  const o: Record<string, string> = {};
  for (const [name, r] of Object.entries(typeScale)) {
    if (i === 0 || r.size[i] !== r.size[i - 1]) o[`fs-${name}`] = cssLen(r.size[i]);
    if (i === 0 || r.tracking[i] !== r.tracking[i - 1]) o[`ls-${name}`] = cssLen(r.tracking[i]);
  }
  if (i === 0 || layout.sectionY[i] !== layout.sectionY[i - 1]) o["section-y"] = `${layout.sectionY[i]}px`;
  if (i === 0 || layout.navH[i] !== layout.navH[i - 1]) o["nav-h"] = `${layout.navH[i]}px`;
  if (i === 0 || layout.navTop[i] !== layout.navTop[i - 1]) o["nav-top"] = `${layout.navTop[i]}px`;
  return o;
};

export function tokenCss(): string {
  const root: Record<string, string | number> = {};
  Object.entries(color).forEach(([k, v]) => (root[`c-${kebab(k)}`] = v));
  Object.entries(tone).forEach(([k, v]) => (root[`tone-${k}`] = v));
  Object.entries(green).forEach(([k, v]) => (root[`green-${k}`] = v));
  Object.entries(gold).forEach(([k, v]) => (root[`gold-${k}`] = v));
  root["font-display"] = font.display;
  root["font-body"] = font.body;
  for (const [name, r] of Object.entries(typeScale)) {
    root[`ff-${name}`] = `var(--font-${r.family})`;
    root[`fw-${name}`] = r.weight;
    root[`lh-${name}`] = r.leading;
    root[`tt-${name}`] = r.upper ? "uppercase" : "none";
  }
  Object.assign(root, at(0));
  Object.entries(space).forEach(([k, v]) => (root[`s-${k}`] = `${v}px`));
  root["container"] = `${layout.container}px`;
  root["gutter"] = `${layout.gutter}px`;
  Object.entries(radius).forEach(([k, v]) => (root[`r-${k}`] = `${v}px`));
  Object.entries(shadow).forEach(([k, v]) => (root[`shadow-${k}`] = v));
  root["ease-out"] = motion.ease.out;
  root["ease-in-out"] = motion.ease.inOut;
  Object.entries(motion.duration).forEach(([k, v]) => (root[`dur-${k}`] = `${v}ms`));
  root["marquee-per-logo"] = `${motion.marquee}s`;
  Object.entries(z).forEach(([k, v]) => (root[`z-${k}`] = v));

  const bps = [breakpoint.md, breakpoint.sm, breakpoint.xs];
  const media = bps.map((bp, i) => `@media (max-width:${bp}px){:root{${decl(at(i + 1))}}}`).join("");

  /* Hindi overrides. html:lang(hi) outranks :root, so these win at every breakpoint. */
  const deva = (stack: string) => stack.replace("ui-sans-serif", `${fontDeva}, ui-sans-serif`);
  const hi: Record<string, string | number> = { "font-display": deva(font.display), "font-body": deva(font.body) };
  for (const name of Object.keys(typeScale)) {
    hi[`ls-${name}`] = 0;
    if (hindi.leading[name]) hi[`lh-${name}`] = hindi.leading[name];
  }
  return `:root{${decl(root)}}${media}html:lang(hi){${decl(hi)}}`;
}
