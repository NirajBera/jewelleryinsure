/* Spot illustrations in jamm's line style: thick ink outline, flat fills and an organic colour blob
   behind (like jamm's "win-win" grid). All drawn on a 200 x 200 grid.
   Colours come from the design tokens (lib/tokens.ts): change them there, not here. */
import type { ReactNode } from "react";
import { illus, tone, type Tone } from "@/lib/tokens";
import type { ArtId } from "@/lib/site";

const INK = illus.ink;
const C = {
  primary: illus.primary, // emerald: gems, shields, pins, badges
  primaryLight: illus.primaryLight,
  gold: illus.gold,
  goldDeep: illus.goldDeep,
  goldLight: illus.goldLight,
  goldPale: illus.goldPale,
  paper: illus.paper,
  white: illus.white,
  second: illus.second,
  money: illus.money,
  glass: illus.glass,
};

/* Blob colours behind each illustration: the tile tones. */
export const TONE: Record<Tone, string> = tone;

const BLOB_D = [
  "M96 22c34-4 70 14 80 46 10 30-4 50 4 74 8 26-20 44-52 40-26-4-36 14-64 6-30-8-46-36-36-64 6-18-14-30-6-56 8-28 38-42 74-46z",
  "M52 40c22-24 66-30 96-12 28 16 40 50 26 78-10 20 6 38-12 58-20 22-60 16-84 4-26-12-56-30-54-62 2-26 10-42 28-66z",
  "M70 24c30-12 52 8 78 6 26-2 40 28 32 56-6 22 18 40 2 66-18 28-56 24-82 22-30-2-62-14-66-46-4-28 18-38 10-62-6-22 6-34 26-42z",
  "M48 44c30-14 80-24 110-6 22 14 26 46 22 78-4 34-20 58-56 60-38 2-76-2-92-34-14-28-12-82 16-98z",
];

type P = { tone?: Tone; blob?: number; className?: string; label?: string };

function Svg({ children, tone, blob = 0, className, label }: P & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 200 200" className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} focusable="false">
      {tone && <path className="blob" d={BLOB_D[blob % BLOB_D.length]} fill={TONE[tone]} />}
      <g stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">{children}</g>
    </svg>
  );
}

/* The group places the spark; the path inside is what twinkles (a CSS transform on the path itself would replace
   its position). */
const Spark = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className="spark" d="M0-10 2.6-2.6 10 0 2.6 2.6 0 10-2.6 2.6-10 0-2.6-2.6Z" fill={C.white} strokeWidth={3.5} />
  </g>
);

/* Just the colour blob and a spark, for a small line icon to sit on: chapter 4 draws its icons this way to match the
   "why" grid. n picks the blob's shape. */
export function BlobSpot({ tone: t, n = 0, className }: { tone: Tone; n?: number; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <path className="blob" d={BLOB_D[n % BLOB_D.length]} fill={TONE[t]} />
      <g stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round"><Spark x={172} y={30} s={1.2} /></g>
    </svg>
  );
}

/* ---------- covers ---------- */
export function Showroom(p: P) {
  return (
    <Svg {...p}>
      <path d="M34 112h132v52H34Z" fill={C.paper} />
      <path d="M48 128h104M48 144h60" strokeWidth={3.5} opacity=".6" />
      <path d="M42 112 54 66h92l12 46Z" fill={C.glass} />
      <path d="M62 108h76V96H62Z" fill={INK} />
      <circle cx="80" cy="92" r="8" fill={C.gold} strokeWidth={4} />
      <circle cx="100" cy="92" r="8" fill={C.primary} strokeWidth={4} />
      <circle cx="120" cy="92" r="8" fill={C.gold} strokeWidth={4} />
      <path d="M66 74l-6 26" stroke={C.white} strokeWidth={5} />
      <path d="M100 30v18M70 38l8 12M130 38l-8 12" strokeWidth={4} />
    </Svg>
  );
}

export function Courier(p: P) {
  return (
    <Svg {...p}>
      <path d="M58 92h80v72H58Z" fill={C.goldLight} />
      <path d="M58 92l22-24h80l-22 24Z" fill={C.goldPale} />
      <path d="M138 92l22-24v72l-22 24Z" fill={C.goldDeep} />
      <path d="M90 92l22-24M92 92v72" stroke={C.primary} strokeWidth={9} />
      <path d="M118 116h12v22h-12Z" fill={C.white} strokeWidth={3.5} />
      <path d="M22 104h24M14 124h30M24 144h20" strokeWidth={4.5} />
    </Svg>
  );
}

export function Travel(p: P) {
  return (
    <Svg {...p}>
      <path d="M78 72V60c0-6 4-10 10-10h24c6 0 10 4 10 10v12" fill="none" strokeWidth={6} />
      <rect x="40" y="72" width="120" height="84" rx="14" fill={C.primary} />
      <path d="M40 104h120" strokeWidth={4} />
      <rect x="88" y="96" width="24" height="18" rx="4" fill={C.gold} />
      <path d="M60 72v84M140 72v84" strokeWidth={3.5} opacity=".5" />
      <path d="M30 174h28M74 174h52M142 174h28" strokeWidth={4.5} />
      <Spark x={162} y={58} s={0.75} />
    </Svg>
  );
}

export function Fidelity(p: P) {
  return (
    <Svg {...p}>
      <path d="M88 34h24v18H88Z" fill={C.gold} />
      <rect x="54" y="46" width="92" height="120" rx="14" fill={C.paper} />
      <circle cx="100" cy="88" r="17" fill={C.primary} />
      <path d="M70 136c4-18 16-26 30-26s26 8 30 26Z" fill={C.second} />
      <path d="M74 150h52" strokeWidth={4} opacity=".6" />
      <circle cx="146" cy="150" r="20" fill={C.money} />
      <path d="M137 150l7 7 12-14" fill="none" strokeWidth={4.5} />
    </Svg>
  );
}

export function Artisan(p: P) {
  return (
    <Svg {...p}>
      <path d="M52 166l50-50" strokeWidth={7} />
      <path d="M112 106l14 14-12 12-14-14Z" fill={C.gold} />
      <circle cx="84" cy="84" r="38" fill={C.glass} strokeWidth={6} />
      <path d="M64 70c4-10 12-16 22-18" stroke={C.white} strokeWidth={6} />
      <path d="M84 72l12 12-12 18-12-18Z" fill={C.primary} strokeWidth={3.5} />
      <path d="M118 118 146 146" strokeWidth={12} />
      <path d="M118 118 146 146" stroke={C.gold} strokeWidth={5} />
      <ellipse cx="150" cy="160" rx="22" ry="10" fill={C.goldDeep} />
      <ellipse cx="150" cy="156" rx="22" ry="10" fill={C.gold} />
      <ellipse cx="150" cy="155" rx="12" ry="4" fill={C.paper} strokeWidth={3} />
    </Svg>
  );
}

export function Cash(p: P) {
  return (
    <Svg {...p}>
      <rect x="112" y="118" width="62" height="34" rx="5" fill={C.money} transform="rotate(-12 143 135)" />
      <rect x="116" y="132" width="62" height="34" rx="5" fill={C.money} transform="rotate(-4 147 149)" />
      <path d="M76 60c-6-8-4-20 6-22 6 6 14 6 20 0 10 2 12 14 6 22Z" fill={C.gold} />
      <path d="M74 64h36" stroke={C.primary} strokeWidth={10} />
      <path d="M76 68c-26 14-42 40-38 66 4 24 24 34 54 34s50-10 54-34c4-26-12-52-38-66Z" fill={C.gold} />
      <path d="M78 102h30M78 114h30M88 102c14 0 14 24 0 24l18 22" fill="none" strokeWidth={5} />
    </Svg>
  );
}

/* ---------- steps ---------- */
export function Chat(p: P) {
  return (
    <Svg {...p}>
      <path d="M30 52c0-10 8-18 18-18h86c10 0 18 8 18 18v50c0 10-8 18-18 18H82l-26 22v-22h-8c-10 0-18-8-18-18Z" fill={C.white} />
      <path d="M78 66h26l10 10-23 26-23-26Z" fill={C.primary} strokeWidth={4} />
      <path d="M120 112h32c10 0 18 8 18 18v18c0 10-8 18-18 18h-4v14l-18-14h-10c-10 0-18-8-18-18v-18" fill={C.gold} />
      <circle cx="122" cy="140" r="3" fill={INK} />
      <circle cx="136" cy="140" r="3" fill={INK} />
      <circle cx="150" cy="140" r="3" fill={INK} />
    </Svg>
  );
}

export function Policy(p: P) {
  return (
    <Svg {...p}>
      <path d="M50 30h72l28 28v112H50Z" fill={C.white} />
      <path d="M122 30v28h28" fill={C.paper} />
      <path d="M66 74h50M66 92h68M66 110h68M66 128h40" strokeWidth={4} opacity=".7" />
      <circle cx="130" cy="146" r="20" fill={C.primary} />
      <path d="M120 162l-6 20 16-8 16 8-6-20" fill={C.primary} strokeWidth={4} />
      <path d="M122 146l6 6 10-12" fill="none" stroke={C.white} strokeWidth={4.5} />
      <path d="M150 104 176 78l8 8-26 26-12 4Z" fill={C.gold} strokeWidth={4} />
    </Svg>
  );
}

export function Cheque(p: P) {
  return (
    <Svg {...p}>
      <rect x="26" y="66" width="148" height="78" rx="10" fill={C.white} transform="rotate(-6 100 105)" />
      <g transform="rotate(-6 100 105)">
        <path d="M42 86h50M42 100h70" strokeWidth={4} opacity=".6" />
        <path d="M42 126c10-8 16 4 24-2s12-10 20 0" fill="none" strokeWidth={4} />
        <rect x="118" y="112" width="44" height="22" rx="4" fill={C.money} strokeWidth={3.5} />
        <path d="M128 118h14M128 118c8 0 8 10 0 10l10 6" fill="none" strokeWidth={3} />
      </g>
      <circle cx="154" cy="60" r="24" fill={C.primary} />
      <path d="M143 60l8 8 14-16" fill="none" stroke={C.white} strokeWidth={5} />
      <Spark x={36} y={46} s={0.75} />
    </Svg>
  );
}

/* ---------- why us ---------- */
export function Loupe(p: P) {
  return (
    <Svg {...p}>
      <path d="M122 120 160 158" strokeWidth={18} />
      <path d="M122 120 160 158" stroke={C.gold} strokeWidth={8} />
      <circle cx="90" cy="88" r="46" fill={C.glass} strokeWidth={7} />
      <path d="M68 78h44l10 12-32 34-32-34Z" fill={C.primary} strokeWidth={4} />
      <path d="M58 90h64M80 78l-4 12 14 34M100 78l4 12-14 34" fill="none" strokeWidth={3} />
      <path d="M58 64c6-10 14-14 24-16" stroke={C.white} strokeWidth={6} fill="none" />
      <Spark x={158} y={44} s={0.8} />
    </Svg>
  );
}

export function Calendar(p: P) {
  return (
    <Svg {...p}>
      <rect x="40" y="48" width="120" height="114" rx="14" fill={C.white} />
      <path d="M40 62c0-8 6-14 14-14h92c8 0 14 6 14 14v22H40Z" fill={C.primary} />
      <path d="M70 34v26M130 34v26" strokeWidth={8} />
      <path d="M76 108l12-8v46M108 100h28l-18 46" fill="none" strokeWidth={9} />
      <Spark x={166} y={40} s={0.7} />
    </Svg>
  );
}

export function Chart(p: P) {
  return (
    <Svg {...p}>
      <rect x="34" y="44" width="132" height="120" rx="12" fill={C.white} />
      <rect x="54" y="116" width="22" height="30" rx="3" fill={C.money} strokeWidth={4} />
      <rect x="88" y="96" width="22" height="50" rx="3" fill={C.gold} strokeWidth={4} />
      <rect x="122" y="74" width="22" height="72" rx="3" fill={C.primary} strokeWidth={4} />
      <path d="M50 100 84 76l24 10 44-38" fill="none" strokeWidth={5} />
      <path d="M134 46h18v18" fill="none" strokeWidth={5} />
    </Svg>
  );
}

export function Phone(p: P) {
  return (
    <Svg {...p}>
      <rect x="66" y="30" width="68" height="140" rx="14" fill={INK} />
      <rect x="74" y="44" width="52" height="104" rx="6" fill={C.paper} strokeWidth={3} />
      <circle cx="100" cy="96" r="20" fill={C.primary} strokeWidth={4} />
      <path d="M91 96l6 6 12-12" stroke={C.white} strokeWidth={4.5} fill="none" />
      <path d="M44 70c-8 16-8 36 0 52M30 60c-12 22-12 50 0 72M156 70c8 16 8 36 0 52M170 60c12 22 12 50 0 72" fill="none" strokeWidth={4.5} />
    </Svg>
  );
}

export function Vault(p: P) {
  return (
    <Svg {...p}>
      <rect x="40" y="38" width="120" height="120" rx="16" fill={C.gold} />
      <rect x="52" y="50" width="96" height="96" rx="10" fill={C.goldPale} strokeWidth={3.5} />
      <circle cx="100" cy="98" r="30" fill={C.paper} />
      <circle cx="100" cy="98" r="10" fill={C.primary} strokeWidth={4} />
      <path d="M100 68v10M100 118v10M70 98h10M120 98h10" strokeWidth={4} />
      <path d="M58 158v12M142 158v12" strokeWidth={6} />
      <rect x="138" y="84" width="8" height="28" rx="3" fill={INK} strokeWidth={2} />
    </Svg>
  );
}

export function Pin(p: P) {
  return (
    <Svg {...p}>
      <ellipse cx="100" cy="166" rx="46" ry="12" fill={C.paper} />
      <path d="M100 166c-30-34-48-60-48-84a48 48 0 0 1 96 0c0 24-18 50-48 84Z" fill={C.primary} />
      <circle cx="100" cy="82" r="20" fill={C.paper} />
      <path d="M92 76h16l5 6-13 14-13-14Z" fill={C.gold} strokeWidth={3.5} />
      <Spark x={160} y={40} s={0.7} />
    </Svg>
  );
}

export function ShieldCheck(p: P) {
  return (
    <Svg {...p}>
      <path d="M100 26 162 48v50c0 42-28 68-62 80-34-12-62-38-62-80V48Z" fill={C.primary} />
      <path d="M100 42 148 59v39c0 33-21 54-48 64-27-10-48-31-48-64V59Z" fill="none" strokeWidth={3.5} opacity=".55" />
      <path d="M74 104l18 18 36-40" fill="none" stroke={C.paper} strokeWidth={11} />
      <Spark x={170} y={40} s={0.8} />
    </Svg>
  );
}

/* ---------- small UI icons ---------- */
export function Diamond({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M6 3h12l4 6-10 12L2 9Z" fill="currentColor" />
    </svg>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m7 12.5 3.2 3.2L17 8.8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

export function Download({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M4.5 19.5h15" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

export function Cross() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m8 8 8 8m0-8-8 8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
  );
}

export function Plus({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" /></svg>
  );
}

export function Play({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false"><path d="M8.5 5.8v12.4a1 1 0 0 0 1.5.86l10-6.2a1 1 0 0 0 0-1.72l-10-6.2a1 1 0 0 0-1.5.86Z" fill="currentColor" /></svg>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

export function Chevron({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

export function WhatsApp({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z" />
    </svg>
  );
}

export const coverIllus = { showroom: Showroom, courier: Courier, travel: Travel, fidelity: Fidelity, artisan: Artisan, cash: Cash };
export const stepIllus = { chat: Chat, policy: Policy, claim: Cheque };
/* Illustrations the chapters pick by name (chapterOneArt / chapterTwoArt in lib/site.ts). */
export const artIllus: Record<ArtId, (p: P) => ReactNode> = { showroom: Showroom, courier: Courier, travel: Travel, fidelity: Fidelity, artisan: Artisan, cash: Cash, vault: Vault, loupe: Loupe, policy: Policy };
export const whyIllus = { loupe: Loupe, calendar: Calendar, cheque: Cheque, vault: Vault, chart: Chart, phone: Phone, pin: Pin, shield: ShieldCheck };
