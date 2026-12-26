/* Keeping your place across a language switch.
   / and /hi/ are separate pages with the same sections and the same blocks in the same order, but Hindi text runs to
   a different number of lines, so the same scroll position would show everything a little higher or lower. Instead,
   the page being left notes where each block on screen sits (savePlace, called by components/Nav.tsx), and the page
   being opened scrolls to the spot where most of those blocks sit exactly where they did (restoreScript, which
   app/root-shell.tsx runs before the first paint). It also carries over whatever is part-way through moving, so
   nothing jumps back to its start: the scroll-linked items and the endless animations (the partner logo row). */

const KEY = "ji-lang-pos";
const AREAS = "section, footer";
const BLOCKS = "h1, h2, h3, h4, p, li, figure, img, blockquote, button, a, summary, dt, dd";

type Place = {
  at: number; // when it was saved, so an old note is ignored
  y: number; // scroll position
  // The areas on screen: which one, how far through it the top of the screen is, how many blocks it has, and each
  // block on screen with its distance from the top.
  areas: { i: number; part: number; n: number; tops: [k: number, top: number][] }[];
  linked: (string | null)[]; // the inline style components/Motion.tsx has given each [data-scroll] item
  loops: [name: string, time: number][]; // each endless animation and how far along it is
};

export function savePlace() {
  const round = (v: number) => Math.round(v * 100) / 100;
  const seen = (r: DOMRect) => r.height > 0 && r.bottom > 0 && r.top < innerHeight;
  const areas: Place["areas"] = [];
  document.querySelectorAll(AREAS).forEach((area, i) => {
    const a = area.getBoundingClientRect();
    if (!seen(a)) return;
    const blocks = area.querySelectorAll(BLOCKS);
    const tops: [number, number][] = [];
    blocks.forEach((el, k) => { const r = el.getBoundingClientRect(); if (seen(r)) tops.push([k, round(r.top)]); });
    areas.push({ i, part: -a.top / a.height, n: blocks.length, tops });
  });
  const linked = [...document.querySelectorAll("[data-scroll]")].map((el) => el.getAttribute("style"));
  const loops = (document.getAnimations() as CSSAnimation[])
    .filter((a) => a.animationName && a.effect?.getComputedTiming().iterations === Infinity)
    .map((a): [string, number] => [a.animationName, Number(a.currentTime)]);
  const place: Place = { at: Date.now(), y: scrollY, areas, linked, loops };
  sessionStorage.setItem(KEY, JSON.stringify(place));
}

/* Runs inline at the end of <body>, on its own: it can only use what is passed in.
   html.lang-in   skips the entrance animations (globals.css and Motion), so nothing plays twice.
   html.lang-set  switches transitions off while the page is put in place, so the bar and the WhatsApp button are
                  simply there instead of sliding in.
   html.nav-pin   shows the bar pinned until Nav takes over; 140px and 0.8 screens match Nav and Motion. */
function restorePlace(key: string, areaList: string, blockList: string) {
  try {
    const note = sessionStorage.getItem(key);
    if (!note) return;
    sessionStorage.removeItem(key);
    const p: Place = JSON.parse(note);
    if (Date.now() - p.at > 15000) return;
    const root = document.documentElement;
    let moved = false; // the visitor has started scrolling: leave the page alone
    for (const e of ["wheel", "touchmove", "keydown", "mousedown"]) addEventListener(e, () => { moved = true; }, { once: true, passive: true });

    const scroll = () => {
      if (p.y < 1 || moved) return; // at the very top it stays at the very top
      const from = scrollY;
      const areas = document.querySelectorAll(areaList);
      const spots: number[] = []; // for each block, the scroll position that puts it back where it was
      for (const { i, n, tops } of p.areas) {
        const blocks = areas[i] ? areas[i].querySelectorAll(blockList) : [];
        if (blocks.length !== n) continue;
        for (const [k, top] of tops) {
          const r = blocks[k].getBoundingClientRect();
          if (r.height) spots.push(r.top + from - top);
        }
      }
      let y = p.y;
      const first = p.areas[0];
      if (spots.length) y = spots.sort((a, b) => a - b)[spots.length >> 1]; // the middle one suits the most blocks
      else if (first && areas[first.i]) {
        const r = areas[first.i].getBoundingClientRect();
        y = r.top + from + first.part * r.height;
      }
      scrollTo({ top: y, behavior: "instant" });
    };
    const place = () => {
      root.classList.add("lang-in", "lang-set");
      scroll();
      root.classList.toggle("nav-pin", scrollY >= 140);
      root.classList.toggle("scrolled", scrollY > innerHeight * 0.8);
      void root.offsetWidth; // take all of that in while transitions are off
      root.classList.remove("lang-set");
    };

    place();
    document.querySelectorAll("[data-scroll]").forEach((el, k) => { const s = p.linked[k]; if (s) el.setAttribute("style", s); });
    const loops = (document.getAnimations() as CSSAnimation[]).filter((a) => a.animationName && a.effect && a.effect.getComputedTiming().iterations === Infinity);
    if (loops.length === p.loops.length) loops.forEach((a, k) => { if (a.animationName === p.loops[k][0]) a.currentTime = p.loops[k][1]; });
    requestAnimationFrame(place); // the fonts are in by the first frame, and lines may break differently in them
    document.fonts.ready.then(scroll); // on a slow connection they come later still
  } catch { /* the page opens at the top */ }
}

export const restoreScript = `(${restorePlace.toString()})(${[KEY, AREAS, BLOCKS].map((s) => JSON.stringify(s)).join(",")})`;
