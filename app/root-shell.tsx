/* The document both languages share. The site has two root layouts, app/(en)/layout.tsx for / and
   app/hi/layout.tsx for /hi/, so each page can carry its own <html lang>. Both render this shell.
   Fonts and global CSS are imported here once. */
import type { Metadata, Viewport } from "next";
import "@fontsource-variable/gabarito";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/noto-sans-devanagari"; // Hindi only: the English page never asks for it (see fontDeva in lib/tokens.ts)
import "lenis/dist/lenis.css";
import "./globals.css";
import { color, tokenCss } from "@/lib/tokens";
import { langInfo, langPosKey, type Lang } from "@/lib/lang";
import { site } from "@/lib/site";

/* Shared by every page. Each page adds its own title, description, social card and language links. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(`https://${site.domain}`),
  title: site.name,
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
};

export const rootViewport: Viewport = { themeColor: color.canvas, width: "device-width", initialScale: 1 };

/* Runs before the first paint (the rel="expect" link below makes rendering wait for it). If the visitor has just
   switched language (components/Nav.tsx saved their place), it scrolls this page to the same spot: the same
   section, the same way through it. html.lang-in then skips the entrance animations, and html.nav-pin shows the
   bar pinned straight away when the spot is far enough down for React to pin it (140px, as in Nav). */
const restorePlace = `(function(){try{var k=${JSON.stringify(langPosKey)},s=sessionStorage.getItem(k);if(!s)return;sessionStorage.removeItem(k);var p=JSON.parse(s);if(Date.now()-p.t>15000)return;var d=document.documentElement,q=document.querySelectorAll("section"),y=p.y;if(p.i>=0&&q[p.i]){var r=q[p.i].getBoundingClientRect();y=r.top+scrollY+p.f*r.height}y=Math.max(0,Math.round(y));d.classList.add("lang-in");if(y>=140)d.classList.add("nav-pin");scrollTo({top:y,left:0,behavior:"instant"})}catch(e){}})()`;

export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: browser extensions (Grammarly, LanguageTool, etc.)
    // inject attributes into <html>/<body> before React hydrates. This only
    // silences attribute mismatches on these two elements, not their children.
    <html lang={langInfo[lang].html} suppressHydrationWarning>
      <body suppressHydrationWarning>
        {/* Hold the first paint until the script at the end of <body> has run, and fetch the other language's page
            ahead of time, so a language switch opens fast and in place. React hoists both links into <head>. */}
        <link rel="expect" href="#ji-place" {...({ blocking: "render" } as object)} />
        <link rel="prefetch" href={langInfo[lang === "en" ? "hi" : "en"].path} />
        {/* Design tokens (lib/tokens.ts) as CSS custom properties. React hoists this into <head>. */}
        <style href="ji-tokens" precedence="high">{tokenCss()}</style>
        {children}
        <script id="ji-place" dangerouslySetInnerHTML={{ __html: restorePlace }} />
      </body>
    </html>
  );
}
