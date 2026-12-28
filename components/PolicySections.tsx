"use client";
/* Chapter 3: the sections of the Jewellers Block Policy as cards: four to a row on desktop, three on tablets and
   a slim row each on phones.
   - Three rows show first (twelve cards on desktop, nine below that). "Load more" adds as many again and moves
     focus to the first new card; once all are showing, the same button reads "Show less" and folds back without
     the button jumping on screen.
   - "Read details" (the whole card is the button) opens that section in a dialog in the middle of the screen.
     The page behind blurs and stops scrolling. Esc, the close button or a click outside closes it, and focus
     returns to the card.
   - A section with a video plays it inside the dialog, from Google Drive, only once "Watch video" is pressed. On
     phones the player gets the whole screen with a "Full screen" button that turns the video sideways; the close button
     steps back from there to the details.
   Each card has its own <dialog>, so every section's details are in the page's HTML from the start. */
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import { preconnect } from "react-dom";
import type { Block, Content } from "@/lib/content/types";
import { fill } from "@/lib/lang";
import { motion } from "@/lib/motion";
import { chapterThree, driveVideo, waLink } from "@/lib/site";
import { PolicyIcon } from "./PolicyIcons";
import { Arrow, Cross, Play, Plus, WhatsApp } from "./Illus";

/* Four cards a row from 1280px up: the opposite of globals.css's (max-width: 1279px), so no width falls between.
   The page is built with the desktop count, twelve. Until this script knows the screen, globals.css hides the last
   three on smaller ones (.ch3-wide), so nothing below the cards moves when the page has loaded. */
const WIDE = "not all and (max-width: 1279px)";
const watchWide = (onChange: () => void) => {
  const m = matchMedia(WIDE);
  m.addEventListener("change", onChange);
  return () => m.removeEventListener("change", onChange);
};
const isWide = () => matchMedia(WIDE).matches;
const wideWhenBuilt = () => true;

const num = (i: number) => String(i + 1).padStart(2, "0");
/* An English heading inside the Hindi page (the brochure prints sections 13 to 20 in English) gets lang="en", so
   screen readers say it in English. */
const enLang = (s: string) => (/[\u0900-\u097F]/.test(s) ? undefined : "en");

/* Screens where the player takes the whole screen: phones, upright or on their side. Same as in globals.css. */
const PHONE = "(max-width: 767px), (max-height: 500px)";

/* Google Drive's player, under a spinner until it has loaded. It is always drawn at 800 x 450 and scaled
   to fit, so its own size never changes: in a lower box (its touch
   buttons on iPhones need 440px) Google cuts off the bottom of the video and its buttons. If it takes longer than
   12 seconds, a button to the video on Drive appears instead. An error inside Drive's player cannot be seen from
   here, so the line below it always links to the video as well. */
function Video({ v, name, text, onFull }: { v: ReturnType<typeof driveVideo>; name: string; text: Content["chapter3"]; onFull: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "slow" | "ready">("loading");
  useEffect(() => {
    const t = setTimeout(() => setState((s) => (s === "loading" ? "slow" : s)), 12000);
    return () => clearTimeout(t);
  }, []);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => el.style.setProperty("--z", String(el.clientWidth / 800 || 1));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <>
      <div className="pd-video" ref={box}>
        <iframe
          ref={focusOnMount}
          src={v.embed}
          width={800}
          height={450}
          style={{ width: 800, height: 450, maxWidth: "none" }}
          title={fill(text.videoTitle, { name })}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => setState("ready")}
        />
        <div className={`pd-wait${state === "ready" ? " done" : ""}`}>
          <div role="status">
            {state !== "slow" && <><i className="pd-spin" aria-hidden="true" />{text.loading}</>}
            {state === "slow" && <>{text.slow}<a className="btn btn-small" href={v.page} target="_blank" rel="noopener"><span className="btn-t1">{text.drive}</span><span className="btn-t2" aria-hidden="true">{text.drive}</span></a></>}
          </div>
        </div>
      </div>
      <button type="button" className="btn btn-small pd-full" onClick={onFull}><span className="btn-t1">{text.full}</span><span className="btn-t2" aria-hidden="true">{text.full}</span></button>
      <p className="pd-help"><a className="link-arrow sm" href={v.page} target="_blank" rel="noopener">{text.drive} <Arrow /></a></p>
    </>
  );
}

/* The video player takes focus when it appears (the "Watch video" button it replaces is gone). */
const focusOnMount = (el: HTMLElement | null) => { el?.focus(); };

const outside = (e: { clientX: number; clientY: number }, el: HTMLElement) => {
  const r = el.getBoundingClientRect();
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
};

function Part({ b }: { b: Block }) {
  if (typeof b === "string") return <p className="pd-p">{b}</p>;
  return (
    <ul className={`pd-list${b.length >= 5 ? " pd-list-2" : ""}`}>
      {b.map((x) => <li key={x}>{x}</li>)}
    </ul>
  );
}

export function PolicySections({ text }: { text: Content["chapter3"] }) {
  const items = text.items;
  const total = items.length;
  const cols = useSyncExternalStore(watchWide, isWide, wideWhenBuilt) ? 4 : 3;
  const step = cols * 3; // three rows at a time
  const [pages, setPages] = useState(1); // how many lots of three rows are open
  const shown = Math.min(pages * step, total);
  const [batch, setBatch] = useState(-1); // first card of the batch "Load more" just added; those cards animate in
  const [playing, setPlaying] = useState(-1); // the dialog whose video is on
  const [wide, setWide] = useState(false); // phones: the video is turned sideways to fill the screen
  const dialogs = useRef<(HTMLDialogElement | null)[]>([]);
  const cardBtns = useRef<(HTMLButtonElement | null)[]>([]);
  const moreBtn = useRef<HTMLButtonElement>(null);
  const keepAt = useRef<number | null>(null); // "Show less": where the button sat on screen
  const downOutside = useRef(false);

  /* "Show less": the cards above the button fold away, so scroll up by the same amount before the next paint. */
  useLayoutEffect(() => {
    const at = keepAt.current;
    keepAt.current = null;
    if (at === null || !moreBtn.current) return;
    const delta = moreBtn.current.getBoundingClientRect().top - at;
    if (!delta) return;
    if (motion.lenis) motion.lenis.scrollTo(window.scrollY + delta, { immediate: true, force: true });
    else window.scrollBy(0, delta);
  }, [shown]);

  /* "Load more": carry on from the first new card. */
  useEffect(() => {
    if (batch >= 0) cardBtns.current[batch]?.focus({ preventScroll: true });
  }, [batch]);

  const more = () => {
    if (shown < total) {
      setBatch(shown);
      setPages(pages + 1);
    } else {
      keepAt.current = moreBtn.current?.getBoundingClientRect().top ?? null;
      setBatch(-1);
      setPages(1);
    }
  };

  const open = (i: number) => {
    const d = dialogs.current[i];
    if (!d || d.open) return;
    d.showModal();
    d.querySelector(".pd-in")?.scrollTo(0, 0); // the inside scrolls, not the dialog
    if (chapterThree[i].video) preconnect("https://drive.google.com"); // so the player opens sooner
    motion.lenis?.stop();
  };
  const onClosed = (i: number) => {
    motion.lenis?.start();
    setPlaying((p) => (p === i ? -1 : p));
    setWide(false);
  };
  /* A click on the blurred page (outside the dialog box) closes it. Both the press and the release must be
     outside, so selecting text inside and letting go outside does not close it. */
  const onDown = (e: PointerEvent<HTMLDialogElement>) => {
    downOutside.current = e.target === e.currentTarget && outside(e, e.currentTarget);
  };
  const onClick = (e: MouseEvent<HTMLDialogElement>) => {
    const d = e.currentTarget;
    if (downOutside.current && e.target === d && outside(e, d)) d.close();
    downOutside.current = false;
  };

  const label = shown < total ? text.more : text.less;
  const count = (n: number) => fill(text.count, { n, total });

  return (
    <>
      <ul className="ch3-grid" id="ch3-grid">
        {items.map((it, i) => {
          const a = chapterThree[i];
          const fresh = batch >= 0 && i >= batch && i < shown;
          return (
            <li
              key={i}
              className={`ch3-card${fresh ? " ch3-new" : ""}${pages === 1 && i >= 9 ? " ch3-wide" : ""}`}
              hidden={i >= shown}
              data-rv={i < step ? String((i % cols) + 1) : undefined}
              style={fresh ? ({ "--k": i - batch } as CSSProperties) : undefined}
            >
              <div className={`ch3-band tone-${a.tone}`}>
                <PolicyIcon id={a.icon} />
                <span className="ch3-n" aria-hidden="true">{num(i)}</span>
              </div>
              <h3 className="ch3-name" lang={enLang(it.name)}><span className="ch3-k" aria-hidden="true">{num(i)}</span>{it.name}</h3>
              <button
                type="button"
                className="ch3-btn"
                ref={(el) => { cardBtns.current[i] = el; }}
                onClick={() => open(i)}
                aria-haspopup="dialog"
                aria-label={fill(text.detailsFor, { name: it.name })}
              >
                <span className="ch3-btn-t">{text.details}</span>
                <Plus />
              </button>
            </li>
          );
        })}
      </ul>

      {total > step && (
        <div className="ch3-more">
          <p className="ch3-count" aria-live="polite">
            {pages > 1 ? count(shown) : <><span className="ch3-wide">{count(12)}</span><span className="ch3-slim">{count(9)}</span></>}
          </p>
          <button type="button" ref={moreBtn} className="btn btn-outline" onClick={more} aria-controls="ch3-grid" data-mag>
            <span className="btn-t1">{label}</span>
            <span className="btn-t2" aria-hidden="true">{label}</span>
          </button>
        </div>
      )}

      {items.map((it, i) => {
        const a = chapterThree[i];
        const v = a.video ? driveVideo(a.video) : null;
        const on = v !== null && playing === i;
        return (
          <dialog
            key={i}
            ref={(el) => { dialogs.current[i] = el; }}
            className={`pd${on ? " pd-playing" : ""}${on && wide ? " pd-wide" : ""}`}
            aria-labelledby={`pd-t-${i}`}
            data-lenis-prevent=""
            onClose={() => onClosed(i)}
            onPointerDown={onDown}
            onClick={onClick}
          >
            <div className="pd-in">
              <div className="pd-top">
                <p className="pd-kick">
                  <span>{fill(text.section, { n: num(i) })}</span>
                  {it.sub && <><i aria-hidden="true" /><span lang={enLang(it.sub)}>{it.sub}</span></>}
                </p>
                <button type="button" className="pd-x" onClick={() => { if (on && matchMedia(PHONE).matches) { if (wide && !matchMedia("(orientation: landscape)").matches) setWide(false); else { setPlaying(-1); setWide(false); } } else dialogs.current[i]?.close(); }} aria-label={text.close}><Cross /></button>
              </div>

              {on ? (
                <Video v={v} name={it.name} text={text} onFull={() => setWide(true)} />
              ) : (
                <div className={`pd-band tone-${a.tone}`}>
                  <PolicyIcon id={a.icon} />
                  <div className="pd-band-end">
                    <span className="pd-n" aria-hidden="true">{num(i)}</span>
                    {v && (
                      <button type="button" className="pd-play" onClick={() => setPlaying(i)}>
                        <span className="pd-play-i"><Play /></span>{text.video}
                      </button>
                    )}
                  </div>
                </div>
              )}

              <div className="pd-body">
                <h2 className="pd-t" id={`pd-t-${i}`} lang={enLang(it.name)}>{it.name}</h2>
                {it.body.map((b, k) => <Part b={b} key={k} />)}
                <div className="pd-actions">
                  <a className="btn btn-small" href={waLink(fill(text.askText, { name: it.name }))} target="_blank" rel="noopener">
                    <span className="btn-t1"><WhatsApp className="ico" />{text.ask}</span>
                    <span className="btn-t2" aria-hidden="true"><WhatsApp className="ico" />{text.ask}</span>
                  </a>
                </div>
              </div>
            </div>
          </dialog>
        );
      })}
    </>
  );
}
