/* The site's web fonts. The first three imports bring in the @font-face rules. The last three are the addresses of
   the files every page is set in, so app/root-shell.tsx can load them before the first paint: without that, a page
   opens in a stand-in font and all its text jumps when the real one arrives (easy to see on a language switch).
   turbopackModuleType "asset" gives the file's final address, the same one the @font-face rule uses. */
import "@fontsource-variable/gabarito";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/noto-sans-devanagari"; // Hindi letters: see fontDeva in lib/tokens.ts
import gabarito from "@fontsource-variable/gabarito/files/gabarito-latin-wght-normal.woff2" with { turbopackModuleType: "asset" };
import instrumentSans from "@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2" with { turbopackModuleType: "asset" };
import notoDevanagari from "@fontsource-variable/noto-sans-devanagari/files/noto-sans-devanagari-devanagari-wght-normal.woff2" with { turbopackModuleType: "asset" };

export const fontFiles = { gabarito, instrumentSans, notoDevanagari };
