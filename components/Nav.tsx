"use client";
import { useEffect, useState } from "react";
import { nav, site, telLink, waLink } from "@/lib/site";
import { motion } from "@/lib/motion";
import { Diamond, WhatsApp } from "./Illus";
import { Btn } from "./Btn";

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <a className={`mark${light ? " light" : ""}`} href="#top" aria-label={`${site.name}, back to top`}>
      <span>Jewellery</span><span className="mark-b">insure</span>
      <Diamond className="mark-d" />
    </a>
  );
}

/* jamm's nav: logo left, uppercase links centred, sits on the page (not sticky).
   Below 768px it collapses into a burger that opens a full-screen menu. */
export function Nav() {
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
        last = y;
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    if (open) motion.lenis?.stop(); else motion.lenis?.start();
    document.documentElement.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className="nav-space" aria-hidden="true" />
      <header className={`nav${mode === "top" ? "" : ` ${mode}`}`}>
        <div className="container nav-in">
          <Wordmark />
          <nav className="nav-links" aria-label="Main">
            {nav.map((n) => <a key={n.href} className="nav-link" href={n.href}>{n.label}</a>)}
          </nav>
          <div className="nav-end">
            <Btn variant="small" href="#contact" label="Get a quote" hover="Talk to Harsh" />
            <button className={`burger${open ? " x" : ""}`} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
              <i /><i /><i />
            </button>
          </div>
        </div>
      </header>
      <div className={`menu${open ? " open" : ""}`} id="menu" aria-hidden={!open} inert={!open}>
        <nav aria-label="Mobile">
          {[...nav, { href: "#contact", label: "Contact" }].map((n, i) => (
            <a key={n.href} href={n.href} style={{ transitionDelay: open ? `${0.08 + i * 0.05}s` : "0s" }} onClick={() => setOpen(false)}>{n.label}</a>
          ))}
        </nav>
        <div className="menu-foot">
          <Btn href={telLink} label={`Call ${site.phoneLabel}`} hover="We pick up" />
          <Btn variant="outline" href={waLink()} target="_blank" rel="noopener" label={<><WhatsApp className="ico" /> WhatsApp us</>} hover="Opens WhatsApp" />
          <p>{site.hours}</p>
        </div>
      </div>
    </>
  );
}
