/* Cartoon mascots in the jamm style: thick ink outline, flat fills, a face, gloves and shoes.
   Every moving part carries a class (c-body, c-arm, c-eye, c-shadow, c-lines, c-spark) that
   globals.css animates in an idle loop. Origins are set in viewBox units (transform-box: view-box). */
import type { CSSProperties, ReactNode } from "react";
import { illus as C } from "@/lib/tokens";

/* Colours come from the design tokens (lib/tokens.ts): change them there, not here. */
const INK = C.ink;
const GOLD = C.gold;
const GOLD_D = C.goldDeep;
const GOLD_L = C.goldLight;
const CREAM = C.paper;
const WHITE = C.white;
const TAN = C.shadow;

const o = (x: number, y: number): CSSProperties => ({ transformOrigin: `${x}px ${y}px` });

function Svg({ vb, children, className = "" }: { vb: string; children: ReactNode; className?: string }) {
  return (
    <svg viewBox={vb} className={`ch ${className}`} aria-hidden="true" focusable="false">
      <g stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">{children}</g>
    </svg>
  );
}

export function Eye({ x, y, r, look = [3, 3] }: { x: number; y: number; r: number; look?: [number, number] }) {
  return (
    <g className="c-eye" style={o(x, y)}>
      <circle cx={x} cy={y} r={r} fill={WHITE} />
      <circle cx={x + look[0]} cy={y + look[1]} r={r * 0.5} fill={INK} stroke="none" />
      <circle cx={x + look[0] - r * 0.18} cy={y + look[1] - r * 0.2} r={r * 0.14} fill={WHITE} stroke="none" />
    </g>
  );
}

/** A mitten-style cartoon glove. */
function Glove({ x, y, r = 0 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <ellipse cx={-14} cy={3} rx={8} ry={6} fill={WHITE} />
      <circle r={15} fill={WHITE} />
      <path d="M-4 -7v8M4 -7v8" strokeWidth={3.5} />
    </g>
  );
}

function Shoe({ x, y, r = 0 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <ellipse rx={24} ry={11} fill={INK} />
      <path d="M-12 -4q8-5 16-4" stroke={CREAM} strokeWidth={3.5} fill="none" />
    </g>
  );
}

export function Spark({ x, y, s = 1, d = 0 }: { x: number; y: number; s?: number; d?: number }) {
  return (
    <g className="c-spark" style={{ ...o(x, y), animationDelay: `${d}s` }}>
      <path transform={`translate(${x} ${y}) scale(${s})`} d="M0-12 3-3 12 0 3 3 0 12-3 3-12 0-3-3Z" fill={WHITE} strokeWidth={4} />
    </g>
  );
}

/** Ring path with a real hole (even-odd), so whatever is behind shows through. */
export const ring = (cx: number, cy: number, R: number, r: number) =>
  `M${cx - R} ${cy}a${R} ${R} 0 1 0 ${2 * R} 0a${R} ${R} 0 1 0 ${-2 * R} 0ZM${cx - r} ${cy}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`;

/* ---------------------------------------------------------------------------------------------
   Hero, left: a diamond ring that jumps and waves.
   --------------------------------------------------------------------------------------------- */
export function RingBuddy({ className }: { className?: string }) {
  return (
    <Svg vb="0 0 300 350" className={`ch-ring ${className ?? ""}`}>
      <ellipse className="c-shadow" cx="150" cy="336" rx="74" ry="11" fill={TAN} stroke="none" style={o(150, 336)} />
      <g className="c-body" style={o(150, 320)}>
        <path d="M134 250 122 298M168 250l14 46" fill="none" />
        <Shoe x={112} y={304} r={-8} />
        <Shoe x={192} y={302} r={10} />
        <g className="c-arm" style={o(92, 190)}>
          <path d="M92 190c-20-6-32-26-34-46" fill="none" />
          <Glove x={56} y={130} r={-30} />
        </g>
        <g className="c-arm c-arm-b" style={o(208, 206)}>
          <path d="M208 206c18 6 30 20 36 34" fill="none" />
          <Glove x={248} y={250} r={40} />
        </g>
        <path d={ring(158, 206, 62, 40)} fill={GOLD_D} fillRule="evenodd" />
        <path d={ring(150, 198, 62, 40)} fill={GOLD} fillRule="evenodd" />
        <path d="M103 182q8-24 38-34" stroke={WHITE} strokeWidth={7} fill="none" />
        <g className="c-head" style={o(150, 150)}>
          <path d="M84 84 112 50h76l28 34-66 68Z" fill={C.primary} />
          <path d="M84 84 112 50h76l28 34Z" fill={C.primaryLight} />
          <path d="M112 50l20 34 18-34 18 34 20-34" fill="none" strokeWidth={4} />
          <path d="M84 84h132" strokeWidth={5} />
          <Eye x={128} y={102} r={12} look={[3, 2]} />
          <Eye x={172} y={102} r={12} look={[3, 2]} />
          <path d="M134 122q16 20 32 0Z" fill={WHITE} strokeWidth={4.5} />
        </g>
        <Spark x={236} y={52} s={1} />
        <Spark x={62} y={70} s={0.7} d={0.6} />
      </g>
    </Svg>
  );
}

/* ---------------------------------------------------------------------------------------------
   Hero, right: a grinning gold bar that bounces, thumbs up.
   --------------------------------------------------------------------------------------------- */
export function GoldBar({ className }: { className?: string }) {
  return (
    <Svg vb="0 0 300 350" className={`ch-bar ${className ?? ""}`}>
      <ellipse className="c-shadow" cx="150" cy="336" rx="76" ry="11" fill={TAN} stroke="none" style={o(150, 336)} />
      <path className="c-lines" d="M124 286v18M150 292v22M176 286v18" strokeWidth={5} />
      <g className="c-body" style={o(150, 270)}>
        <path d="M124 234 116 262M176 234l10 26" fill="none" />
        <Shoe x={108} y={268} r={-6} />
        <Shoe x={194} y={266} r={8} />
        <g className="c-arm" style={o(66, 196)}>
          <path d="M66 196c-20-6-30-20-32-36" fill="none" />
          <g transform="translate(32 148) rotate(-12)">
            <rect x="-14" y="-10" width="28" height="24" rx="10" fill={WHITE} />
            <path d="M-6-10c-2-12 2-20 8-20s8 8 6 20" fill={WHITE} />
            <path d="M-10 2h20M-10 8h18" strokeWidth={3} />
          </g>
        </g>
        <g className="c-arm c-arm-b" style={o(236, 204)}>
          <path d="M236 204c18 4 30 18 34 32" fill="none" />
          <Glove x={272} y={246} r={40} />
        </g>
        <path d="M212 140 236 112l32 84-28 40Z" fill={INK} />
        <path d="M88 140h124l24-28H112Z" fill={GOLD_L} />
        <path d="M88 140h124l28 96H60Z" fill={GOLD} />
        <path d="M80 212 95 158" stroke={WHITE} strokeWidth={6} fill="none" />
        <path d="M134 126h32" strokeWidth={4} opacity=".5" />
        <ellipse cx="100" cy="198" rx="9" ry="6" fill={C.blush} stroke="none" />
        <ellipse cx="200" cy="198" rx="9" ry="6" fill={C.blush} stroke="none" />
        <g className="c-eye" style={o(124, 170)}>
          <ellipse cx="124" cy="170" rx="15" ry="10" fill={WHITE} />
          <circle cx="127" cy="174" r="5" fill={INK} stroke="none" />
          <path d="M109 170q15-18 30 0Z" fill={INK} />
        </g>
        <g className="c-eye" style={o(176, 170)}>
          <ellipse cx="176" cy="170" rx="15" ry="10" fill={WHITE} />
          <circle cx="179" cy="174" r="5" fill={INK} stroke="none" />
          <path d="M161 170q15-18 30 0Z" fill={INK} />
        </g>
        <path d="M112 192q38 40 76 0Z" fill={WHITE} />
        <path d="M118 202q32 10 64 0M132 197l2 16M150 199v20M168 197l-2 16" strokeWidth={3.5} fill="none" />
        <Spark x={64} y={100} s={0.8} d={0.3} />
      </g>
    </Svg>
  );
}

/* ---------------------------------------------------------------------------------------------
   Claim help: a pink shield with a big open smile. Rotates with scroll like jamm's jar.
   --------------------------------------------------------------------------------------------- */
export function ShieldGuy({ className }: { className?: string }) {
  const shield = "M140 26 230 58v78c0 66-40 108-90 132-50-24-90-66-90-132V58Z";
  return (
    <Svg vb="0 0 280 320" className={`ch-shield ${className ?? ""}`}>
      <g className="c-body" style={o(140, 300)}>
        <path d="M118 262 108 292M162 262l10 30" fill="none" />
        <Shoe x={100} y={298} r={-6} />
        <Shoe x={182} y={298} r={6} />
        <g className="c-arm" style={o(226, 132)}>
          <path d="M226 132c18-10 26-28 26-46" fill="none" />
          <Glove x={252} y={72} r={-10} />
        </g>
        <path d="M54 150c-18 0-28-12-30-26" fill="none" />
        <Glove x={24} y={112} r={-20} />
        <path d={shield} fill={INK} transform="translate(12 8)" />
        <path d={shield} fill={C.primary} />
        <path d="M140 46 212 72v64c0 54-32 88-72 108-40-20-72-54-72-108V72Z" fill="none" stroke={CREAM} strokeWidth={4} opacity=".55" />
        <path d="M94 100q18-10 34-2M152 98q18-8 34 2" fill="none" />
        <Eye x={112} y={130} r={20} look={[6, -5]} />
        <Eye x={168} y={130} r={20} look={[6, -5]} />
        <path d="M106 166q34 46 68 0Z" fill={INK} />
        <path d="M122 190q18-10 36 0-8 14-18 14t-18-14Z" fill={C.blush} stroke="none" />
        <Spark x={236} y={36} s={0.8} />
      </g>
    </Svg>
  );
}

/* ---------------------------------------------------------------------------------------------
   Closing section, left: an envelope with frog eyes and a pink tongue (sits on the dark panel,
   so silhouettes get a cream halo).
   --------------------------------------------------------------------------------------------- */
export function EnvelopeGuy({ className }: { className?: string }) {
  return (
    <Svg vb="0 0 320 280" className={`ch-env ${className ?? ""}`}>
      <g className="c-body" style={o(150, 240)}>
        <g stroke={CREAM} strokeWidth={16} fill={CREAM}>
          <rect x="40" y="86" width="220" height="150" rx="16" />
          <circle cx="118" cy="72" r="28" />
          <circle cx="182" cy="66" r="28" />
        </g>
        <Eye x={118} y={72} r={28} look={[8, 4]} />
        <Eye x={182} y={66} r={28} look={[8, 4]} />
        <rect x="40" y="86" width="220" height="150" rx="16" fill={WHITE} />
        <path d="M48 96 150 172 252 96" fill="none" />
        <path d="M50 226 118 162M250 226l-68-64" fill="none" strokeWidth={5} />
        <ellipse cx="150" cy="188" rx="34" ry="22" fill={INK} />
        <path d="M126 194q24-16 48 0-10 16-24 16t-24-16Z" fill={C.blushDeep} stroke="none" />
        <path className="c-lines" d="M282 120l18-8M286 150h22M282 180l18 8" stroke={CREAM} strokeWidth={6} />
      </g>
    </Svg>
  );
}

/* ---------------------------------------------------------------------------------------------
   Closing section, right: a ringing phone that waves.
   --------------------------------------------------------------------------------------------- */
export function PhoneGuy({ className }: { className?: string }) {
  return (
    <Svg vb="0 0 280 320" className={`ch-phone ${className ?? ""}`}>
      <g className="c-body" style={o(140, 300)}>
        <path className="c-lines" d="M44 112q-14 30 0 60M26 98q-22 44 0 88M236 112q14 30 0 60M254 98q22 44 0 88" stroke={CREAM} strokeWidth={6} fill="none" />
        <rect x="66" y="40" width="148" height="244" rx="28" stroke={CREAM} strokeWidth={16} fill={CREAM} />
        <rect x="80" y="50" width="148" height="244" rx="28" fill={INK} />
        <rect x="66" y="40" width="148" height="244" rx="28" fill={C.primary} />
        <rect x="82" y="64" width="116" height="188" rx="14" fill={CREAM} />
        <path d="M122 52h36" strokeWidth={5} />
        <Eye x={118} y={130} r={17} look={[-4, 4]} />
        <Eye x={162} y={130} r={17} look={[-4, 4]} />
        <path d="M114 168q26 30 52 0Z" fill={WHITE} />
        <path d="M118 176q22 8 44 0" strokeWidth={3.5} fill="none" />
        <circle cx="140" cy="268" r="8" fill={CREAM} strokeWidth={4} />
        <g className="c-arm" style={o(212, 190)}>
          <path d="M212 190c18-6 28-22 30-40" fill="none" stroke={CREAM} strokeWidth={14} />
          <path d="M212 190c18-6 28-22 30-40" fill="none" />
          <Glove x={244} y={138} r={-20} />
        </g>
      </g>
    </Svg>
  );
}
