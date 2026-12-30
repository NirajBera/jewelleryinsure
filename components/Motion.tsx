"use client";
/* =============================================================================================
   Motion engine: a small re-implementation of jamm.co's Webflow interactions.
   - Lenis smooth scroll (jamm loads Lenis too)
   - [data-scroll]     scroll-linked transforms with Webflow-style smoothing:
                       x | y | rot | w | xfit, data-from, data-to, data-unit, data-start, data-end,
                       data-trigger (closest ancestor selector), data-smooth (0..1 lerp per frame)
   - [data-follow]     card inside [data-follow-area] that tracks the cursor (+-100px x, +-30px y);
                       data-follow="drift" is the hero photo's gentle lean (+-14px x, +-10px y)
   - [data-mag]        buttons nudge +-3px toward the cursor
   - [data-rubber]     rubber band on click: scale(1.25, .75) 250ms outQuart, then outElastic 1s
   - [data-count]      count-up over 2s when it scrolls into view; data-count-from sets the start (default 0),
                       data-plain shows the number without digit grouping (for a year)
   - [data-roll-group] rolling numbers (RollingNumber.tsx) that all start at the same moment, when the group's
                       first block is half on screen
   - [data-rv]         below-the-fold content slides in from 60px (jamm's slideInBottom)
   Everything works at every screen size. With "reduce motion" on, only the static end states show.
   ============================================================================================= */
import { useEffect } from "react";
import Lenis from "lenis";
import { ELASTIC, motion } from "@/lib/motion";
import { motion as tokenMotion } from "@/lib/tokens";

const M = tokenMotion.js; // motion values live in the design tokens

type ScrollItem = {
  el: HTMLElement;
  trig: HTMLElement;
  kind: string;
  from: number;
  to: number;
  unit: string;
  start: number;
  end: number;
  smooth: number;
  top: number;
  h: number;
  span: number; // xfit: overflow distance in px
  cur: number;
  last: string;
};

type Follower = { el: HTMLElement; area: HTMLElement; rot: number; range: { x: number; y: number }; tx: number; ty: number; x: number; y: number };

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const fmt = (n: number) => n.toLocaleString("en-IN");

export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];
    root.classList.add("js");
    // Just switched language (lib/lang-place.ts): whatever is on screen stays as it is, nothing plays again.
    const switched = root.classList.contains("lang-in");

    /* ---------- reveals: only content that starts below the fold is hidden, so nothing flashes ---------- */
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -6% 0px" },
    );
    if (!reduce) {
      const fold = innerHeight * (switched ? 1 : M.revealFrom);
      document.querySelectorAll<HTMLElement>("[data-rv]").forEach((el) => {
        if (el.getBoundingClientRect().top > fold) { el.classList.add("rv"); io.observe(el); }
      });
    }
    cleanups.push(() => io.disconnect());

    /* ---------- count-ups ---------- */
    const countIO = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        countIO.unobserve(e.target);
        const el = e.target as HTMLElement;
        const to = Number(el.dataset.count);
        const from = Number(el.dataset.countFrom ?? 0);
        const t0 = performance.now();
        const step = (t: number) => {
          const p = Math.min(1, (t - t0) / M.countMs);
          const v = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 4)));
          el.textContent = "plain" in el.dataset ? String(v) : fmt(v);
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }),
      { threshold: 0.5 },
    );
    if (!reduce) {
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        if (switched) { const r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) return; }
        el.textContent = el.dataset.countFrom ?? "0";
        countIO.observe(el);
      });
    }
    cleanups.push(() => countIO.disconnect());

    /* ---------- rolling numbers: one start for the whole group (data-roll: "wait", then "go"; the rules are in
       globals.css). A group already on screen has been rolling since the first paint, so it is left alone. ---------- */
    const rollIO = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        rollIO.unobserve(e.target);
        e.target.closest<HTMLElement>("[data-roll-group]")!.dataset.roll = "go";
      }),
      { threshold: 0.5 },
    );
    if (!reduce) {
      document.querySelectorAll<HTMLElement>("[data-roll-group]").forEach((g) => {
        const first = g.querySelector("ul");
        if (!first) return;
        const r = first.getBoundingClientRect();
        const seen = switched ? g.getBoundingClientRect().bottom > 0 && r.top < innerHeight : r.bottom > 0 && r.top + r.height / 2 < innerHeight;
        if (seen) return;
        g.dataset.roll = "wait";
        rollIO.observe(first);
      });
    }
    cleanups.push(() => rollIO.disconnect());

    /* ---------- "scrolled" flag for the floating call button ---------- */
    const onFlag = () => root.classList.toggle("scrolled", scrollY > innerHeight * 0.8);
    onFlag();
    addEventListener("scroll", onFlag, { passive: true });
    cleanups.push(() => removeEventListener("scroll", onFlag));

    if (reduce) return () => cleanups.forEach((f) => f());

    /* ---------- smooth scroll ---------- */
    const lenis = new Lenis({ lerp: M.lenisLerp, smoothWheel: true, anchors: { offset: -10 } });
    motion.lenis = lenis;
    cleanups.push(() => { lenis.destroy(); motion.lenis = null; });

    /* ---------- scroll-linked items ---------- */
    const items: ScrollItem[] = [...document.querySelectorAll<HTMLElement>("[data-scroll]")].map((el) => {
      const d = el.dataset;
      const trig = (d.trigger ? el.closest<HTMLElement>(d.trigger) : el.parentElement) ?? el;
      return {
        el, trig, kind: d.scroll || "y",
        // xfit: from and to are fractions of the overflow (0 = start, 1 = slid all the way left); default 0 to 1
        from: Number(d.from ?? 0), to: Number(d.to ?? (d.scroll === "xfit" ? 1 : 0)), unit: d.unit ?? "px",
        start: Number(d.start ?? 0), end: Number(d.end ?? 1), smooth: Number(d.smooth ?? 0.1),
        top: 0, h: 0, span: 0, cur: -1, last: "",
      };
    });
    // Progress runs from "trigger enters at the bottom" to "trigger leaves at the top", capped at the page end
    // so the closing section (nothing below it) still plays its whole animation.
    let docH = 0;
    const measure = () => {
      const sy = scrollY;
      docH = document.documentElement.scrollHeight;
      for (const it of items) {
        const r = it.trig.getBoundingClientRect();
        it.top = r.top + sy;
        it.h = r.height;
        if (it.kind === "xfit") it.span = Math.max(0, it.el.scrollWidth - (it.el.parentElement ?? it.trig).clientWidth); // overflow past its clip box
      }
    };
    measure();
    const ro = new ResizeObserver(() => measure());
    ro.observe(document.body);
    addEventListener("load", measure);
    addEventListener("resize", measure);
    cleanups.push(() => { ro.disconnect(); removeEventListener("load", measure); removeEventListener("resize", measure); });

    const apply = (it: ScrollItem, v: number) => {
      let s: string;
      switch (it.kind) {
        case "x": s = `translate3d(${v.toFixed(2)}${it.unit},0,0)`; break;
        case "xfit": s = `translate3d(${(-it.span * v).toFixed(1)}px,0,0)`; break;
        case "rot": s = `rotate(${v.toFixed(2)}deg)`; break;
        case "w": s = `${v.toFixed(2)}%`; break;
        default: s = `translate3d(0,${v.toFixed(2)}${it.unit},0)`;
      }
      if (s === it.last) return;
      it.last = s;
      if (it.kind === "w") it.el.style.width = s;
      else it.el.style.transform = s;
    };

    /* ---------- cursor followers (cover cards, hero photo) ---------- */
    const followers: Follower[] = [];
    document.querySelectorAll<HTMLElement>("[data-follow]").forEach((el) => {
      const area = el.closest<HTMLElement>("[data-follow-area]");
      if (!area) return;
      const drift = el.dataset.follow === "drift";
      const f: Follower = { el, area, rot: Number(el.dataset.rot ?? -12), range: drift ? M.drift : M.follow, tx: 0, ty: 0, x: 0, y: 0 };
      followers.push(f);
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const r = area.getBoundingClientRect();
        f.tx = f.range.x * (2 * clamp01((e.clientX - r.left) / r.width) - 1);
        f.ty = f.range.y * (2 * clamp01((e.clientY - r.top) / r.height) - 1);
      };
      const leave = () => { if (drift) { f.tx = 0; f.ty = 0; } }; // the photo settles back; cover cards just fade
      area.addEventListener("pointermove", move);
      area.addEventListener("pointerleave", leave);
      cleanups.push(() => { area.removeEventListener("pointermove", move); area.removeEventListener("pointerleave", leave); });
    });

    /* ---------- magnetic buttons ---------- */
    document.querySelectorAll<HTMLElement>("[data-mag]").forEach((el) => {
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const r = el.getBoundingClientRect();
        const x = M.magnet * (2 * clamp01((e.clientX - r.left) / r.width) - 1);
        const y = M.magnet * (2 * clamp01((e.clientY - r.top) / r.height) - 1);
        el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
      };
      const leave = () => { el.style.transform = ""; };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
    });

    /* ---------- rubber band on click ---------- */
    const squash = `scale(${M.rubber.scaleX}, ${M.rubber.scaleY})`;
    document.querySelectorAll<HTMLElement>("[data-rubber]").forEach((el) => {
      let busy = false;
      const click = async () => {
        if (busy) return;
        busy = true;
        try {
          await el.animate([{ transform: "scale(1, 1)" }, { transform: squash }], { duration: M.rubber.squashMs, easing: tokenMotion.ease.out, fill: "forwards" }).finished;
          let easing = ELASTIC;
          if (!CSS.supports("transition-timing-function", ELASTIC)) easing = "cubic-bezier(.34,1.56,.64,1)";
          await el.animate([{ transform: squash }, { transform: "scale(1, 1)" }], { duration: M.rubber.settleMs, easing, fill: "forwards" }).finished;
        } catch { /* interrupted */ }
        el.getAnimations().forEach((a) => a.cancel());
        busy = false;
      };
      el.addEventListener("click", click);
      cleanups.push(() => el.removeEventListener("click", click));
    });

    /* ---------- the frame loop ---------- */
    let raf = 0;
    const tick = (t: number) => {
      lenis.raf(t);
      const sy = scrollY;
      const vh = innerHeight;
      for (const it of items) {
        const range = Math.max(1, Math.min(vh + it.h, docH - it.top));
        const p = clamp01((sy + vh - it.top) / range);
        const q = clamp01((p - it.start) / (it.end - it.start || 1));
        if (it.cur < 0) it.cur = q;
        else {
          it.cur += (q - it.cur) * it.smooth;
          if (Math.abs(q - it.cur) < 0.0004) it.cur = q;
        }
        apply(it, it.from + (it.to - it.from) * it.cur);
      }
      for (const f of followers) {
        f.x += (f.tx - f.x) * M.follow.lerp;
        f.y += (f.ty - f.y) * M.follow.lerp;
        f.el.style.transform = `translate3d(${f.x.toFixed(1)}px,${f.y.toFixed(1)}px,0) rotate(${f.rot}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    cleanups.push(() => cancelAnimationFrame(raf));

    return () => cleanups.forEach((f) => f());
  }, []);
  return null;
}
