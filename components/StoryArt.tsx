/* Sethji's story: the five scenes of the cartoon in the client's "Royal" storybook, redrawn in the site's mascot
   style (thick ink outline, flat fills, blinking eyes). Same scenes as the storybook: the showroom opens, the
   "customer" asks for rings, a ring vanishes while Sethji looks away, the CCTV, and the lesson (the policy's shield).
   Each is 240 x 160 and is drawn over its panel's tone (sethjiTones in lib/site.ts). Colours: lib/tokens.ts. */
import type { CSSProperties, ReactNode } from "react";
import { illus as C } from "@/lib/tokens";
import { Eye, Spark, ring } from "./Characters";

const INK = C.ink;
const GOLD = C.gold;
const GOLD_L = C.goldLight;
const WHITE = C.white;
const SKIN = C.skin;
const EMERALD = C.primary;

const o = (x: number, y: number): CSSProperties => ({ transformOrigin: `${x}px ${y}px` });

function Scene({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 240 160" className="ch sj-svg" aria-hidden="true" focusable="false">
      <g stroke={INK} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round">{children}</g>
    </svg>
  );
}

/* The glass-topped display counter, running off the bottom of the panel. */
function Counter({ x, w, y }: { x: number; w: number; y: number }) {
  return (
    <>
      <rect x={x + 6} y={y + 8} width={w - 12} height={70} rx={5} fill={GOLD_L} />
      <path d={`M${x + 6} ${y + 28}h${w - 12}`} strokeWidth={2.2} />
      <rect x={x} y={y} width={w} height={10} rx={4} fill={WHITE} />
    </>
  );
}

/* A gold ring with an emerald, standing on y. ghost: the dashed outline of one that has gone. */
function Ring({ x, y, ghost = false }: { x: number; y: number; ghost?: boolean }) {
  const gem = `M${x - 4.5} ${y - 23}h9l3 3.5-7.5 6.5-7.5-6.5Z`;
  if (ghost)
    return (
      <g fill="none" strokeWidth={2} strokeDasharray="2.5 4" opacity={0.7}>
        <circle cx={x} cy={y - 8} r={8} />
        <path d={gem} />
      </g>
    );
  return (
    <g strokeWidth={2.2}>
      <path d={ring(x, y - 8, 8, 4.6)} fill={GOLD} fillRule="evenodd" />
      <path d={gem} fill={EMERALD} />
    </g>
  );
}

/* An arm in a kurta sleeve (thick ink, then white over it), and a hand. */
const sleeve = (d: string) => (
  <>
    <path d={d} fill="none" strokeWidth={12} />
    <path d={d} fill="none" stroke={WHITE} strokeWidth={5.5} />
  </>
);
const Hand = ({ x, y }: { x: number; y: number }) => <circle cx={x} cy={y} r={5.5} fill={SKIN} strokeWidth={3} />;

/* A small white mitten, for the "customer". */
function Glove({ x, y, r = 0 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`} strokeWidth={2.4}>
      <ellipse cx={-6} cy={1.5} rx={3.6} ry={2.8} fill={WHITE} />
      <circle r={6.5} fill={WHITE} />
      <path d="M-1.8-3v3.5M1.8-3v3.5" strokeWidth={1.6} />
    </g>
  );
}

/* Sethji behind his counter: white kurta, emerald turban with a gold jewel, moustache. (x, y): the middle of his
   head. turn moves the face to one side, so he looks that way. */
type Mood = "smile" | "grin" | "whistle" | "serious";
function Seth({ x, y, look = [0, 0.8], mood = "smile", turn = 0 }: { x: number; y: number; look?: [number, number]; mood?: Mood; turn?: number }) {
  const f = x + turn;
  const mouth = {
    smile: <path d={`M${f - 4} ${y + 13.5}q4 3.5 8 0`} fill="none" strokeWidth={2} />,
    grin: <path d={`M${f - 5.5} ${y + 12.5}q5.5 7 11 0Z`} fill={WHITE} strokeWidth={2} />,
    whistle: <circle cx={f - 1} cy={y + 14.5} r={2.2} fill={WHITE} strokeWidth={1.8} />,
    serious: <path d={`M${f - 3.5} ${y + 14}h7`} strokeWidth={2} />,
  }[mood];
  return (
    <>
      <rect x={x - 6} y={y + 12} width={12} height={20} fill={SKIN} strokeWidth={3} />
      <path d={`M${x - 32} ${y + 84}c0-32 12-54 32-54s32 22 32 54Z`} fill={WHITE} />
      <path d={`M${x - 7} ${y + 31}q7 7 14 0M${x} ${y + 37}v16`} fill="none" strokeWidth={2.2} />
      <circle cx={x} cy={y + 42} r={1.8} fill={GOLD} strokeWidth={1.4} />
      <circle cx={x} cy={y + 49} r={1.8} fill={GOLD} strokeWidth={1.4} />
      <circle cx={x - 17} cy={y + 2} r={4.5} fill={SKIN} strokeWidth={3} />
      <circle cx={x + 17} cy={y + 2} r={4.5} fill={SKIN} strokeWidth={3} />
      <circle cx={x} cy={y} r={17.5} fill={SKIN} />
      <ellipse cx={f - 11} cy={y + 8} rx={3.2} ry={2} fill={C.blush} stroke="none" />
      <ellipse cx={f + 11} cy={y + 8} rx={3.2} ry={2} fill={C.blush} stroke="none" />
      <g strokeWidth={1.8}>
        <Eye x={f - 6.5} y={y + 1} r={4.3} look={look} />
        <Eye x={f + 6.5} y={y + 1} r={4.3} look={look} />
      </g>
      {mouth}
      <path d={`M${f} ${y + 9}c-4-3-10-3-13 1.5 3.5 1.5 9 1.5 13-1.5Zm0 0c4-3 10-3 13 1.5-3.5 1.5-9 1.5-13-1.5Z`} fill={INK} strokeWidth={1.5} />
      <path d={`M${f - 13} ${y + 10.5}c-2.5 0-3.5-2-2.5-4M${f + 13} ${y + 10.5}c2.5 0 3.5-2 2.5-4`} fill="none" strokeWidth={1.8} />
      <path d={`M${x - 19.5} ${y - 2}c-2-15 6-26 19.5-26s21.5 11 19.5 26c-5-4-12-6.5-19.5-6.5s-14.5 2.5-19.5 6.5Z`} fill={EMERALD} />
      <path d={`M${x - 15} ${y - 12}q15-9 30 0M${x - 10} ${y - 19.5}q10-5 20 0`} fill="none" strokeWidth={2} />
      <path d={`M${x} ${y - 16}c-4-4-3-10 2-13 1 5 0 9-2 13Z`} fill={WHITE} strokeWidth={1.8} />
      <circle cx={x} cy={y - 14} r={3.6} fill={GOLD} strokeWidth={2} />
    </>
  );
}

/* The "customer": beanie, eye mask, striped shirt and white gloves. (x, y): the middle of his head. arms: drawn
   between his shirt and his head. */
function Thief({ x, y, look = [-1.4, 0.3], arms }: { x: number; y: number; look?: [number, number]; arms?: ReactNode }) {
  const torso = `M${x - 18} ${y + 62}c-1-24 6-40 18-40s19 16 18 40Z`;
  return (
    <>
      <path d={`M${x - 7} ${y + 58}l-3 26M${x + 7} ${y + 58}l4 26`} strokeWidth={9} />
      <ellipse cx={x - 13} cy={y + 86} rx={8} ry={4.2} fill={INK} />
      <ellipse cx={x + 14} cy={y + 86} rx={8} ry={4.2} fill={INK} />
      <rect x={x - 5} y={y + 10} width={10} height={14} fill={SKIN} strokeWidth={3} />
      <path d={torso} fill={WHITE} stroke="none" />
      <path d={`M${x - 10} ${y + 30}h20M${x - 13.5} ${y + 39}h27M${x - 15} ${y + 48}h30M${x - 15.5} ${y + 57}h31`} strokeWidth={4.5} />
      <path d={torso} fill="none" />
      {arms}
      <circle cx={x} cy={y} r={15} fill={SKIN} />
      <path d={`M${x - 15.5} ${y - 6}c-1-10 6-16.5 15.5-16.5s16.5 6.5 15.5 16.5Z`} fill={INK} />
      <circle cx={x} cy={y - 23} r={3.5} fill={INK} />
      <path d={`M${x + 15} ${y + 1}l7-4M${x + 15} ${y + 3}l7 3`} strokeWidth={2.6} />
      <rect x={x - 16.5} y={y - 2.5} width={33} height={9} rx={4.5} fill={INK} />
      <g strokeWidth={1.2}>
        <Eye x={x - 6} y={y + 2} r={3} look={look} />
        <Eye x={x + 6} y={y + 2} r={3} look={look} />
      </g>
      <path d={`M${x - 6} ${y + 10.5}q6 4 11-1`} fill="none" strokeWidth={2} />
    </>
  );
}

/* 1. Sethji opens his showroom: the awning, Sethji waving, three rings sparkling on the counter. */
function SceneOpen() {
  const x = 84;
  const y = 54;
  return (
    <Scene>
      <rect x={-4} y={-6} width={248} height={20} fill={WHITE} stroke="none" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 30} y={-6} width={15} height={20} fill={EMERALD} stroke="none" />)}
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${i * 15} 14a7.5 7.5 0 0 0 15 0Z`} fill={i % 2 ? WHITE : EMERALD} stroke="none" />)}
      <path d={`M-4 14H0${"a7.5 7.5 0 0 0 15 0".repeat(16)}H244`} fill="none" />
      <Seth x={x} y={y} mood="grin" />
      <g className="c-arm" style={o(x - 20, y + 40)}>
        {sleeve(`M${x - 20} ${y + 40}c-9-4-14-13-15-24`)}
        <Hand x={x - 36} y={y + 12} />
      </g>
      <Counter x={10} w={220} y={104} />
      <Ring x={146} y={104} />
      <Ring x={172} y={104} />
      <Ring x={198} y={104} />
      <Spark x={130} y={70} s={0.42} />
      <Spark x={214} y={72} s={0.36} d={0.8} />
      <Spark x={184} y={56} s={0.3} d={1.4} />
    </Scene>
  );
}

/* 2. A "customer" walks in and asks to see rings: a speech bubble with a ring in it. */
function SceneCustomer() {
  const x = 196;
  const y = 56;
  return (
    <Scene>
      <Seth x={58} y={54} look={[1.8, 0.5]} />
      <Counter x={8} w={142} y={104} />
      <Ring x={98} y={104} />
      <Ring x={118} y={104} />
      <Ring x={138} y={104} />
      <path className="c-lines" d="M224 86h10M222 100h12M226 114h8" strokeWidth={3} />
      <Thief
        x={x}
        y={y}
        look={[-1.6, 0.6]}
        arms={
          <>
            <path d={`M${x - 14} ${y + 30}c-8 3-16 6-24 6`} fill="none" strokeWidth={4} />
            <Glove x={x - 40} y={y + 36} r={170} />
            <path d={`M${x + 15} ${y + 30}c5 8 7 16 6 24`} fill="none" strokeWidth={4} />
            <Glove x={x + 21} y={y + 58} r={80} />
          </>
        }
      />
      <path d="M135 6h40a7 7 0 0 1 7 7v15a7 7 0 0 1-7 7h-2l3 11-12-11h-29a7 7 0 0 1-7-7V13a7 7 0 0 1 7-7Z" fill={WHITE} strokeWidth={3} />
      <Ring x={155} y={31} />
    </Scene>
  );
}

/* 3. Sethji looks away (whistling), and a ring disappears into the "customer's" glove. */
function SceneTheft() {
  const x = 198;
  const y = 56;
  return (
    <Scene>
      <Seth x={60} y={54} look={[-2, -0.9]} mood="whistle" turn={-3} />
      <g strokeWidth={2.4}>
        <path d="M30 60V45l9-3v13" fill="none" />
        <ellipse cx={27} cy={60.5} rx={3.6} ry={2.8} fill={INK} transform="rotate(-20 27 60.5)" />
        <ellipse cx={36} cy={55.5} rx={3.6} ry={2.8} fill={INK} transform="rotate(-20 36 55.5)" />
      </g>
      <Counter x={8} w={142} y={104} />
      <Ring x={98} y={104} />
      <Ring x={118} y={104} />
      <Ring x={138} y={104} ghost />
      <path className="c-lines" d="M140 66l-5-6M150 61l1-8M161 66l6-5" strokeWidth={2.6} />
      <Thief
        x={x}
        y={y}
        look={[-1.7, -0.2]}
        arms={
          <>
            <path d={`M${x - 14} ${y + 30}c-12-2-22-6-30-12`} fill="none" strokeWidth={4} />
            <Ring x={154} y={86} />
            <Glove x={x - 44} y={y + 20} r={200} />
            <path d={`M${x + 15} ${y + 30}c5 8 7 16 6 24`} fill="none" strokeWidth={4} />
            <Glove x={x + 21} y={y + 58} r={80} />
          </>
        }
      />
    </Scene>
  );
}

/* 4. The CCTV: the camera, the footage of the masked "customer" on the monitor, Sethji on the phone. */
function SceneCctv() {
  const x = 56;
  const y = 60;
  return (
    <Scene>
      <path d="M244 8h-12v10" fill="none" />
      <g transform="rotate(26 222 22)">
        <rect x={204} y={16} width={30} height={12} rx={4} fill={WHITE} />
        <path d="M204 19l-5 1.5v3l5 1.5" fill={WHITE} strokeWidth={2.4} />
        <circle cx={210} cy={22} r={2.4} fill={EMERALD} strokeWidth={1.6} />
      </g>
      <Seth x={x} y={y} look={[1.9, 0.2]} mood="serious" turn={2} />
      <g>
        {sleeve(`M${x - 20} ${y + 40}c-6-8-7-18-3-27`)}
        <rect x={x - 33} y={y - 12} width={11} height={21} rx={3} fill={EMERALD} strokeWidth={3} transform={`rotate(-14 ${x - 27} ${y - 2})`} />
        <Hand x={x - 23} y={y + 10} />
      </g>
      <Counter x={8} w={224} y={112} />
      <path d="M162 100v10M148 111h28" strokeWidth={4.5} />
      <rect x={114} y={34} width={96} height={68} rx={8} fill={INK} />
      <rect x={121} y={41} width={82} height={54} rx={4} fill={C.glass} stroke="none" />
      <g fill={INK}>
        <path d="M141 95c0-14 9-21 21-21s21 7 21 21Z" />
        <circle cx={162} cy={63} r={12} />
        <path d="M150 59c0-9 5.5-14 12-14s12 5 12 14Z" />
      </g>
      <circle cx={157} cy={63.5} r={2.6} fill={WHITE} stroke="none" />
      <circle cx={167} cy={63.5} r={2.6} fill={WHITE} stroke="none" />
      <circle className="c-lines" cx={130} cy={49} r={3.4} fill={C.blushDeep} stroke="none" />
      <g>
        {sleeve(`M${x + 20} ${y + 40}c12-4 24-12 32-20`)}
        <Hand x={x + 53} y={y + 19} />
        <path d={`M${x + 56} ${y + 16}l8-6`} strokeWidth={5} />
      </g>
    </Scene>
  );
}

/* 5. The lesson: a happy Sethji, thumbs up, and the policy's emerald shield with a tick. */
function SceneLesson() {
  const x = 60;
  const y = 54;
  const shield = "M180 18 218 31v31c0 28-17 46-38 56-21-10-38-28-38-56V31Z";
  return (
    <Scene>
      <Seth x={x} y={y} look={[1.6, 0.3]} mood="grin" />
      <g className="c-arm c-arm-b" style={o(x + 20, y + 40)}>
        {sleeve(`M${x + 20} ${y + 40}c9-6 14-15 15-24`)}
        <path d={`M${x + 33} ${y + 12}v-7a2.6 2.6 0 0 1 5.2 0v7`} fill={SKIN} strokeWidth={2.4} />
        <circle cx={x + 36} cy={y + 15} r={6} fill={SKIN} strokeWidth={3} />
      </g>
      <Counter x={8} w={118} y={104} />
      <Ring x={100} y={104} />
      <Ring x={118} y={104} />
      <g className="c-body" style={o(180, 118)}>
        <path d={shield} fill={INK} transform="translate(5 5)" />
        <path d={shield} fill={EMERALD} />
        <path d="M180 26 210 36.5v25c0 23-14 38-30 46.5-16-8.5-30-23.5-30-46.5v-25Z" fill="none" stroke={GOLD} strokeWidth={3} />
        <path d="M163 66l12 12 21-23" fill="none" strokeWidth={11} />
        <path d="M163 66l12 12 21-23" fill="none" stroke={WHITE} strokeWidth={5} />
      </g>
      <Spark x={228} y={26} s={0.4} />
      <Spark x={134} y={22} s={0.34} d={0.6} />
      <Spark x={230} y={100} s={0.3} d={1.2} />
    </Scene>
  );
}

/* In the storybook's order: sethji.panels[i] goes with storyScenes[i]. */
export const storyScenes = [SceneOpen, SceneCustomer, SceneTheft, SceneCctv, SceneLesson];
