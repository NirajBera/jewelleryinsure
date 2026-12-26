/* The document both languages share. The site has two root layouts, app/(en)/layout.tsx for / and
   app/hi/layout.tsx for /hi/, so each page can carry its own <html lang>. Both render this shell.
   Fonts and global CSS are imported here once. */
import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import { fontFiles } from "./fonts";
import "lenis/dist/lenis.css";
import "./globals.css";
import { color, tokenCss } from "@/lib/tokens";
import { langInfo, type Lang } from "@/lib/lang";
import { restoreScript } from "@/lib/lang-place";
import { site } from "@/lib/site";
import { InlineScript } from "@/components/InlineScript";

/* Shared by every page. Each page adds its own title, description, social card and language links. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(`https://${site.domain}`),
  title: site.name,
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
};

export const rootViewport: Viewport = { themeColor: color.canvas, width: "device-width", initialScale: 1 };

export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  // Load this language's fonts first, so the page is never shown in a stand-in font: when the real one arrives
  // late, every line of text jumps.
  const fonts = [fontFiles.gabarito, fontFiles.instrumentSans, ...(lang === "hi" ? [fontFiles.notoDevanagari] : [])];
  for (const file of fonts) preload(file, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

  return (
    // suppressHydrationWarning: browser extensions (Grammarly, LanguageTool, etc.)
    // inject attributes into <html>/<body> before React hydrates. This only
    // silences attribute mismatches on these two elements, not their children.
    <html lang={langInfo[lang].html} suppressHydrationWarning>
      <body suppressHydrationWarning>
        {/* A language switch opens fast and in place: the first paint waits until the script at the end of <body> has
            put the page where the visitor was, and the other language's page (and the Hindi letters) are fetched
            ahead of time, once this page is done loading. React moves these links into <head>. */}
        <link rel="expect" href="#ji-ready" {...({ blocking: "render" } as object)} />
        <link rel="prefetch" href={langInfo[lang === "en" ? "hi" : "en"].path} />
        {lang === "en" && <link rel="prefetch" as="font" type="font/woff2" crossOrigin="anonymous" href={fontFiles.notoDevanagari} />}
        {/* Design tokens (lib/tokens.ts) as CSS custom properties. React hoists this into <head>. */}
        <style href="ji-tokens" precedence="high">{tokenCss()}</style>
        {children}
        <InlineScript id="ji-place" code={restoreScript} />
        {/* What the first paint waits for. It comes after the script, not on it: a script still waiting for the
            stylesheet already counts as read, but nothing after it is read until it has run. */}
        <i id="ji-ready" hidden />
      </body>
    </html>
  );
}
