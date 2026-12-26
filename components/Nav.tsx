"use client";
import { useEffect, useRef, useState } from "react";
import { navLinks, site, telLink, waLink } from "@/lib/site";
import { fill, langInfo, langs, type Lang } from "@/lib/lang";
import { savePlace } from "@/lib/lang-place";
import type { Content } from "@/lib/content/types";
import { motion } from "@/lib/motion";
import { motion as tokenMotion } from "@/lib/tokens";
import { Diamond, WhatsApp } from "./Illus";
import { Btn } from "./Btn";

export function Wordmark({ light = false, label, href = "#top" }: { light?: boolean; label: string; href?: string }) {
  return (
    <a className={`mark${light ? " light" : ""}`} href={href} aria-label={label}>
      <span>Jewellery</span><span className="mark-b">insure</span>
      <Diamond className="mark-d" />
    </a>
  );
}

/* The section in view, as a #hash: the fallback way to keep your place when session storage is unavailable. */
function hereHash() {
  let id = "";
  document.querySelectorAll<HTMLElement>("main section[id]").forEach((s) => {
    if (s.getBoundingClientRect().top <= innerHeight * 0.35) id = s.id;
  });
  return id && id !== "top" ? `#${id}` : "";
}

/* The switch keeps your place only between the two home pages (/ and /hi/), which share their sections. */
const flat = (p: string) => p.replace(/\/+$/, "") || "/";
const onHome = () => langs.some((l) => flat(langInfo[l].path) === flat(location.pathname));

/* English | हिन्दी. Each language is its own page (/ and /hi/), so the other option is a plain link. On a normal
   click the knob slides across first. Then the other page opens at the same place on the page, already in its own
   fonts, and where the browser supports it the old text melts into the new (the CSS is under "language switch" in
   globals.css). A new-tab click just opens the other page.
   data-on says which language the knob sits on. React only ever writes this page's language there, so the click
   can move it by hand without a re-render putting it back. */
export function LangSwitch({ lang, label }: { lang: Lang; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const leaving = useRef(false);

  useEffect(() => {
    // The last moment before the other page takes over: note the place again, in case the page was still moving.
    const swap = () => { if (leaving.current) { try { savePlace(); } catch { /* storage is off */ } } };
    // Leaving the page: the knob goes home in one step, unseen. If the browser keeps this page for the Back
    // button, it comes back showing its own language.
    const home = () => {
      leaving.current = false;
      const el = box.current;
      if (!el) return;
      el.classList.add("lang-still");
      el.dataset.on = lang;
      void el.offsetWidth; // take the jump in now, while the slide is switched off
      el.classList.remove("lang-still");
    };
    addEventListener("pageswap", swap);
    addEventListener("pagehide", home);
    return () => { removeEventListener("pageswap", swap); removeEventListener("pagehide", home); clearTimeout(timer.current); };
  }, [lang]);

  const go = (to: Lang) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const el = box.current;
    const path = e.currentTarget.pathname;
    if (el) el.dataset.on = to;
    // The browser holds the page still while the next one opens, so let the knob finish its slide (--dur-fast) first.
    const slide = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : tokenMotion.duration.fast;
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      let hash = "";
      if (onHome()) { try { savePlace(); leaving.current = true; } catch { hash = hereHash(); } }
      // Still here after ten seconds (the page never opened): the knob slides back.
      timer.current = window.setTimeout(() => { leaving.current = false; if (el) el.dataset.on = lang; }, 10000);
      location.assign(path + hash);
    }, slide);
  };

  return (
    <div className="lang" role="group" aria-label={label} data-on={lang} ref={box}>
      <i className="lang-knob" aria-hidden="true" />
      {langs.map((l) => {
        const L = langInfo[l];
        return l === lang ? (
          <span key={l} className="lang-opt" lang={L.html} aria-current="true" title={L.name}>{L.short}</span>
        ) : (
          <a key={l} className="lang-opt" href={L.path} hrefLang={L.html} lang={L.html} title={L.name} aria-label={L.name} onClick={go(l)}>{L.short}</a>
        );
      })}
    </div>
  );
}

/* jamm's nav: logo left, uppercase links centred, sits on the page (not sticky).
   Below 768px it collapses into a burger that opens a full-screen menu. The language switch stays in the bar. */
export function Nav({ lang, ui }: { lang: Lang; ui: Content["ui"] }) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"top" | "gone" | "pinned">("top");

  // At the top it sits on the page like jamm's; scrolling down hides it, scrolling up brings it back pinned.
  useEffect(() => {
    let last = scrollY;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = scrollY;
        if (y < 140) setMode("top");
        else if (y > last + 6) setMode("gone");
        else if (y < last - 6) setMode("pinned");
        else setMode((m) => (m === "top" ? "pinned" : m)); // opened partway down (a #link, or a language switch)
        last = y;
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  // After a language switch the opening script pins the bar before React loads (html.nav-pin); hand over to "mode".
  useEffect(() => { if (mode !== "top") document.documentElement.classList.remove("nav-pin"); }, [mode]);

  useEffect(() => {
    if (open) motion.lenis?.stop(); else motion.lenis?.start();
    document.documentElement.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const links = navLinks.map((n) => ({ href: n.href, label: ui.nav[n.key] }));

  return (
    <>
      <div className="nav-space" aria-hidden="true" />
      <header className={`nav${mode === "top" ? "" : ` ${mode}`}`}>
        <div className="container nav-in">
          <Wordmark label={ui.toTop} />
          <nav className="nav-links" aria-label={ui.mainNav}>
            {links.map((n) => <a key={n.href} className="nav-link" href={n.href}>{n.label}</a>)}
          </nav>
          <div className="nav-end">
            <LangSwitch lang={lang} label={ui.lang} />
            <Btn variant="small" href="#contact" label={ui.quote} hover={ui.quoteHover} />
            <button className={`burger${open ? " x" : ""}`} aria-label={open ? ui.closeMenu : ui.openMenu} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
              <i /><i /><i />
            </button>
          </div>
        </div>
      </header>
      <div className={`menu${open ? " open" : ""}`} id="menu" aria-hidden={!open} inert={!open}>
        <nav aria-label={ui.mobileNav}>
          {[...links, { href: "#contact", label: ui.nav.contact }].map((n, i) => (
            <a key={n.href} href={n.href} style={{ transitionDelay: open ? `${0.08 + i * 0.05}s` : "0s" }} onClick={() => setOpen(false)}>{n.label}</a>
          ))}
        </nav>
        <div className="menu-foot">
          <Btn href={telLink} label={fill(ui.callPhone, { phone: site.phoneLabel })} hover={ui.pickUp} />
          <Btn variant="outline" href={waLink(ui.waText)} target="_blank" rel="noopener" label={<><WhatsApp className="ico" /> {ui.waUs}</>} hover={ui.opensWa} />
          <p>{ui.hours}</p>
        </div>
      </div>
    </>
  );
}
