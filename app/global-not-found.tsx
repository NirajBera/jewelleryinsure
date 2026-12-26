/* The 404 page. English (/) and Hindi (/hi/) are separate root layouts, so this page brings its own document
   (experimental.globalNotFound in next.config.ts). A broken link could come from either page, so it speaks both. */
import type { Metadata } from "next";
import { RootShell, rootMetadata, rootViewport } from "./root-shell";
import { Wordmark } from "@/components/Nav";
import { Btn } from "@/components/Btn";
import { Arrow } from "@/components/Illus";
import { content } from "@/lib/i18n";
import { langInfo } from "@/lib/lang";
import { fontDeva } from "@/lib/tokens";

export const metadata: Metadata = { ...rootMetadata, title: "Page not found | Jewellery Insure", robots: { index: false, follow: true } };
export const viewport = rootViewport;

/* This document is English, so the Hindi lines name the Devanagari font themselves. */
const deva = { fontFamily: `${fontDeva}, var(--font-body)`, letterSpacing: 0 };

export default function GlobalNotFound() {
  const { en, hi } = content;
  return (
    <RootShell lang="en">
      <main className="nf">
        <Wordmark href={langInfo.en.path} label={en.ui.toTop} />
        <p className="nf-code" aria-hidden="true">404</p>
        <h1 className="h2">{en.notFound.title}</h1>
        <p className="p-lg muted">{en.notFound.text}</p>
        <div className="nf-hi" lang={langInfo.hi.html} style={deva}>
          <p className="nf-hi-t">{hi.notFound.title}</p>
          <p className="muted">{hi.notFound.text}</p>
        </div>
        <div className="btn-group">
          <Btn href={langInfo.en.path} icon={<Arrow className="ico" />} label={en.notFound.home} hover={en.ui.agent} />
          <Btn variant="outline" href={langInfo.hi.path} hrefLang={langInfo.hi.html} label={<span lang={langInfo.hi.html} style={deva}>{hi.notFound.home}</span>} hover={<span lang={langInfo.hi.html} style={deva}>{hi.ui.agent}</span>} />
        </div>
      </main>
    </RootShell>
  );
}
