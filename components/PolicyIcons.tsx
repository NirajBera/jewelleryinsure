/* Line icons for the 20 sections of the Jewellers Block Policy (chapter 3), one per section, picked by
   chapterThree[i].icon in lib/site.ts. Same family as Illus.tsx: an ink outline with a few flat fills, here on a
   48 x 48 grid so they read at card size on the tone bands. Colours come from the design tokens. */
import type { ReactNode } from "react";
import { illus } from "@/lib/tokens";
import type { PolicyIconId } from "@/lib/site";

const INK = illus.ink;
const W = illus.white; // light fill
const G = illus.gold; // gold accent
const E = illus.primary; // emerald: gems
const M = illus.money; // pale green: notes, badges

function Ico({ children, className = "pi" }: { children: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">{children}</g>
    </svg>
  );
}

/* A small cut gem, used as an accent. */
const Gem = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-4.5-3h9l2.5 3.2L0 6.5-7 .2Z" fill={E} strokeWidth={1.8 / s} />
);

const icons: Record<PolicyIconId, () => ReactNode> = {
  /* 1. Stock in premises: the shop */
  store: () => (
    <Ico>
      <rect x="10" y="21" width="28" height="19" fill={W} />
      <path d="M7 21l3.5-11h27L41 21Z" fill={G} />
      <path d="M17.5 10 16 21M24 10v11M30.5 10 32 21" strokeWidth={2.2} />
      <path d="M15 40V29h7v11" />
      <rect x="26" y="28" width="8" height="6" rx="1" strokeWidth={2.2} />
      <path d="M5 40h38" />
    </Ico>
  ),
  /* 2. Shoplifting: a gem slipping into a pocket */
  pocket: () => (
    <Ico>
      <path d="M10 20h28v10c0 6.5-6 11-14 11s-14-4.5-14-11Z" fill={W} />
      <path d="M14 24.5h20" strokeWidth={1.8} strokeDasharray="2.2 3" />
      <Gem x={24} y={12} s={1.15} />
      <path d="M9 9l3 3M39 9l-3 3M24 3v2" strokeWidth={2.2} />
    </Ico>
  ),
  /* 3. Travelling stock: the briefcase */
  briefcase: () => (
    <Ico>
      <path d="M18 15v-3a2.5 2.5 0 0 1 2.5-2.5h7A2.5 2.5 0 0 1 30 12v3" />
      <rect x="7" y="15" width="34" height="24" rx="4" fill={W} />
      <path d="M7 25.5h34" />
      <rect x="20.5" y="22" width="7" height="7" rx="1.8" fill={G} strokeWidth={2.2} />
    </Ico>
  ),
  /* 4. Karigar: the goldsmith's hammer */
  hammer: () => (
    <Ico>
      <path d="M11 37 26 22" strokeWidth={3.6} />
      <path d="M25.3 8.6 39.4 22.7 34 28.1 19.9 14Z" fill={G} />
      <path d="M36 31.5l1.6 3.4 3.4 1.6-3.4 1.6L36 41.5l-1.6-3.4-3.4-1.6 3.4-1.6Z" fill={W} strokeWidth={2} />
    </Ico>
  ),
  /* 5. Angadia / logistics / couriers: a sealed parcel on its way */
  parcel: () => (
    <Ico>
      <path d="M12 19h20v20H12Z" fill={W} />
      <path d="M32 19l8-6v20l-8 6Z" fill={G} />
      <path d="M12 19l8-6h20l-8 6Z" fill={W} />
      <path d="M20 19v7M26 13l-6 6" strokeWidth={2.2} />
      <path d="M3 26h5M5 32h4" strokeWidth={2.2} />
    </Ico>
  ),
  /* 6. Fidelity guarantee: a staff badge with a tick */
  badge: () => (
    <Ico>
      <rect x="20.5" y="5" width="7" height="6" rx="1.5" fill={G} strokeWidth={2.2} />
      <rect x="10" y="9" width="27" height="32" rx="4" fill={W} />
      <circle cx="23.5" cy="20" r="4.5" />
      <path d="M15.5 33c1-4.6 4.2-7 8-7s7 2.4 8 7" />
      <circle cx="37" cy="37" r="6.5" fill={M} />
      <path d="M34.2 37.2l2 2 3.8-4.2" strokeWidth={2.2} />
    </Ico>
  ),
  /* 7. Cash in transit: a note on the move */
  cashMove: () => (
    <Ico>
      <rect x="5" y="9" width="32" height="19" rx="3" fill={M} />
      <circle cx="21" cy="18.5" r="4" />
      <path d="M10 14v0M32 23v0" strokeWidth={3.4} />
      <path d="M13 37h27M35 32l5 5-5 5" />
    </Ico>
  ),
  /* 8. Cash in premises: the safe */
  safe: () => (
    <Ico>
      <rect x="8" y="7" width="32" height="31" rx="4" fill={G} />
      <rect x="12.5" y="11.5" width="23" height="22" rx="2.5" fill={W} />
      <circle cx="24" cy="22.5" r="5.5" />
      <path d="M24 22.5l3-3" strokeWidth={2.2} />
      <path d="M13 38v3.5M35 38v3.5" />
    </Ico>
  ),
  /* 9. Furniture & fixtures: a glass display counter */
  counter: () => (
    <Ico>
      <path d="M7 13h34v11H7Z" fill={W} />
      <path d="M12 20.5l4.5-4.5M17 21l2-2" strokeWidth={2} />
      <Gem x={31} y={18} s={0.8} />
      <rect x="7" y="24" width="34" height="14" fill={G} />
      <path d="M24 24v14" />
      <path d="M20.5 31v0M27.5 31v0" strokeWidth={3.4} />
      <path d="M10 38v3.5M38 38v3.5" />
    </Ico>
  ),
  /* 10. Exhibition with IIJS: a show stand with a star banner */
  booth: () => (
    <Ico>
      <rect x="9" y="7" width="30" height="13" rx="2" fill={G} />
      <path d="M24 9.6l1.3 2.8 3 .3-2.3 2 .7 3-2.7-1.6-2.7 1.6.7-3-2.3-2 3-.3Z" fill={W} strokeWidth={1.6} />
      <path d="M12 20v20M36 20v20" />
      <rect x="15" y="29" width="18" height="11" rx="1.5" fill={W} />
      <Gem x={24} y={33.5} s={0.7} />
      <path d="M6 40h36" />
    </Ico>
  ),
  /* 11. Exhibition without IIJS: a pop-up stall with a pennant */
  stall: () => (
    <Ico>
      <path d="M24 11V3.5l7 3-7 3" fill={G} strokeWidth={2.2} />
      <path d="M8 22l5-11h22l5 11Z" fill={W} />
      <path d="M19.5 11 18 22M28.5 11 30 22" strokeWidth={2.2} />
      <path d="M11 22v18M37 22v18" />
      <rect x="15" y="29" width="18" height="5" rx="1" fill={G} />
      <path d="M18 34v6M30 34v6" strokeWidth={2.2} />
    </Ico>
  ),
  /* 12. Public liability: visitors, covered */
  people: () => (
    <Ico>
      <circle cx="29" cy="13" r="4.5" />
      <path d="M22 27c1.6-1.8 4-3 7-3 3.4 0 6 1.4 7.6 3.6" />
      <circle cx="16" cy="16" r="5" fill={W} />
      <path d="M6 39c0-7.5 4.5-12.5 10-12.5S26 31.5 26 39Z" fill={W} />
      <path d="M36 27l7 2.6v5c0 4.6-3 7.6-7 9-4-1.4-7-4.4-7-9v-5Z" fill={G} />
      <path d="M33.2 35.2l2 2 3.6-4" strokeWidth={2.1} />
    </Ico>
  ),
  /* 13. Electronic equipment: the CCTV camera */
  cctv: () => (
    <Ico>
      <path d="M42 15v16" strokeWidth={3.2} />
      <path d="M42 23h-7l-3-3" />
      <g transform="rotate(16 19 17)">
        <rect x="5" y="11" width="28" height="12" rx="3.5" fill={W} />
        <path d="M33 14.5l4 1v5l-4 1" fill={W} strokeWidth={2.2} />
        <circle cx="11" cy="17" r="2.6" fill={E} strokeWidth={2} />
      </g>
      <path d="M8 33c3 2.4 7 2.4 10 0M5 37.5c5 4 11 4 16 0" strokeWidth={2.2} />
    </Ico>
  ),
  /* 14. Fixed plate glass: a shop window, shining */
  glass: () => (
    <Ico>
      <rect x="8" y="6" width="32" height="36" rx="2.5" fill={G} />
      <rect x="12.5" y="10.5" width="23" height="27" rx="1" fill={W} />
      <path d="M17 25l9-9M19.5 31.5l11-11" strokeWidth={2} />
    </Ico>
  ),
  /* 15. Neon sign board: a glowing board */
  sign: () => (
    <Ico>
      <path d="M9 6h30M16 6v6M32 6v6" />
      <rect x="6" y="12" width="36" height="17" rx="3.5" fill={INK} />
      <path d="M12 21.5c2-4.6 4 3.2 6-.8s4 3.2 6-.8 4 3.2 6-.8 4 3.2 6 .4" stroke={G} strokeWidth={2.4} />
      <path d="M13 34l-2 3.5M24 33.5v4M35 34l2 3.5" strokeWidth={2.2} />
    </Ico>
  ),
  /* 16. Machinery breakdown: a gear with a jolt */
  gear: () => (
    <Ico>
      <path d="M30 28h4M26.4 34.4l2.8 2.8M20 37v4M13.6 34.4l-2.8 2.8M10 28H6M13.6 21.6l-2.8-2.8M20 19v-4M26.4 21.6l2.8-2.8" strokeWidth={5.4} />
      <circle cx="20" cy="28" r="10" fill={W} />
      <circle cx="20" cy="28" r="3.8" fill={G} strokeWidth={2.2} />
      <path d="M40 3.5 33.5 14h5l-3 9 8.5-12h-5l3.5-7.5Z" fill={G} strokeWidth={2} />
    </Ico>
  ),
  /* 17. Professional indemnity: the jeweller's balance */
  scale: () => (
    <Ico>
      <path d="M24 9v29M16 40h16" />
      <path d="M8 13h32" />
      <circle cx="24" cy="8" r="2.4" fill={G} strokeWidth={2.2} />
      <path d="M8 13l-4 12M8 13l4 12M40 13l-4 12M40 13l4 12" strokeWidth={2} />
      <path d="M3 25h10a5 5 0 0 1-10 0Z" fill={G} />
      <path d="M35 25h10a5 5 0 0 1-10 0Z" fill={W} />
    </Ico>
  ),
  /* 18. Plant & machinery: the workshop floor */
  factory: () => (
    <Ico>
      <path d="M6 40V22l9 6v-6l9 6v-6l9 6V10h6v30Z" fill={W} />
      <rect x="10" y="32" width="5" height="4" fill={G} strokeWidth={2} />
      <rect x="20" y="32" width="5" height="4" fill={G} strokeWidth={2} />
      <path d="M36.5 6.5c1.8-1.8 3.6.4 5.4-1.4" strokeWidth={2.2} />
      <path d="M3 40h42" />
    </Ico>
  ),
  /* 19. Workmen's compensation: a hard hat and first aid */
  helmet: () => (
    <Ico>
      <path d="M9 31c0-9.4 6.7-16 15-16s15 6.6 15 16Z" fill={G} />
      <path d="M24 15v8M17.5 18c-1.4 2.6-2 5.6-2 9M30.5 18c1.4 2.6 2 5.6 2 9" strokeWidth={2.2} />
      <rect x="5" y="31" width="38" height="5.5" rx="2.75" fill={W} />
      <path d="M38 4.5v8M34 8.5h8" strokeWidth={3} />
    </Ico>
  ),
  /* 20. Building: the showroom's building */
  building: () => (
    <Ico>
      <rect x="11" y="7" width="19" height="33" fill={W} />
      <rect x="30" y="17" width="11" height="23" fill={G} />
      <path d="M16.5 13.5h2M22.5 13.5h2M16.5 20h2M22.5 20h2M16.5 26.5h2M22.5 26.5h2M34.5 23h2M34.5 29.5h2" strokeWidth={3} />
      <path d="M18 40v-6h5v6" />
      <path d="M5 40h40" />
    </Ico>
  ),

  /* The risks after Sethji's story (riskArt in lib/site.ts). */
  /* Rising gold and silver prices: a gold bar, a silver coin and the price going up */
  trend: () => (
    <Ico>
      <path d="M7 20l9-7 7 5 12-9" />
      <path d="M29 9h6v6" />
      <path d="M5 41l3.5-9h15l3.5 9Z" fill={G} />
      <circle cx="36" cy="34" r="7" fill={W} />
      <path d="M36 31v6" strokeWidth={2.2} />
    </Ico>
  ),
  /* Out-of-safe stock: the safe, and a ring left out beside it */
  safeOut: () => (
    <Ico>
      <rect x="4" y="9" width="25" height="27" rx="3.5" fill={G} />
      <rect x="8.5" y="13.5" width="16" height="18" rx="2" fill={W} />
      <circle cx="16.5" cy="22.5" r="3.6" strokeWidth={2.2} />
      <path d="M9 36v3.5M24 36v3.5" />
      <circle cx="38" cy="33" r="6.5" strokeWidth={5.6} />
      <circle cx="38" cy="33" r="6.5" stroke={G} strokeWidth={2.2} />
      <Gem x={38} y={23} s={0.9} />
    </Ico>
  ),
  /* Renewal: the calendar, and the arrow coming round again */
  renew: () => (
    <Ico>
      <rect x="5" y="9" width="30" height="28" rx="3.5" fill={W} />
      <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9h23a3.5 3.5 0 0 1 3.5 3.5V17H5Z" fill={G} />
      <path d="M13 6v6M27 6v6" />
      <path d="M11 24h3M18 24h3M25 24h3M11 30h3M18 30h3" strokeWidth={3} />
      <circle cx="36" cy="35" r="9" fill={M} />
      <path d="M38.3 31.1A4.5 4.5 0 1 1 32.1 32.8" strokeWidth={2.2} />
      <path d="M29.3 33.8 32.1 32.8 32.6 35.7" strokeWidth={2.2} />
    </Ico>
  ),
  /* Claim documents: papers, clipped together */
  docs: () => (
    <Ico>
      <rect x="16" y="5" width="25" height="31" rx="2.5" fill={G} />
      <rect x="7" y="12" width="25" height="31" rx="2.5" fill={W} />
      <path d="M12.5 23h14M12.5 29h14M12.5 35h8" strokeWidth={2.2} />
      <path d="M25 8v9a3 3 0 0 1-6 0v-6" strokeWidth={2.2} />
    </Ico>
  ),
  /* Years of experience: a rosette */
  medal: () => (
    <Ico>
      <path d="M17 27l-4 15 11-5.5L35 42l-4-15" fill={W} />
      <circle cx="24" cy="18" r="13" fill={G} />
      <path d="M24 10.8l2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7Z" fill={W} strokeWidth={2} />
    </Ico>
  ),
  /* The contact card: phone, office, email, hours */
  phone: () => (
    <Ico>
      <rect x="13" y="4" width="22" height="40" rx="5" fill={W} />
      <path d="M13 12h22v21H13Z" fill={G} />
      <path d="M21.5 38.5h5" />
      <path d="M20 22.5l3 3 5.5-6" strokeWidth={2.4} />
    </Ico>
  ),
  pin: () => (
    <Ico>
      <ellipse cx="24" cy="41" rx="11" ry="3" fill={M} strokeWidth={2.2} />
      <path d="M24 40S10.5 28 10.5 17.5a13.5 13.5 0 0 1 27 0C37.5 28 24 40 24 40Z" fill={G} />
      <circle cx="24" cy="17.5" r="5.2" fill={W} />
    </Ico>
  ),
  mail: () => (
    <Ico>
      <rect x="5" y="11" width="38" height="27" rx="4" fill={W} />
      <path d="M6.5 13 24 27.5 41.5 13" fill={G} />
      <path d="M7 36l11-11.5M41 36 30 24.5" strokeWidth={2.2} />
    </Ico>
  ),
  clock: () => (
    <Ico>
      <circle cx="24" cy="24" r="18.5" fill={G} />
      <circle cx="24" cy="24" r="13" fill={W} strokeWidth={2.2} />
      <path d="M24 16.5V24l5.5 3.5" />
    </Ico>
  ),
  /* Security: a shield with a lock */
  secure: () => (
    <Ico>
      <path d="M24 4.5 39 10v11.5c0 9.8-6.3 16.6-15 20-8.7-3.4-15-10.2-15-20V10Z" fill={G} />
      <path d="M19.5 20v-3.2a4.5 4.5 0 0 1 9 0V20" />
      <rect x="16.5" y="20" width="15" height="12" rx="2.5" fill={W} />
      <path d="M24 24.5v3" strokeWidth={3} />
    </Ico>
  ),

  /* Chapter 4, who we protect (chapterFourArt in lib/site.ts). */
  /* Wholesalers: stacked cartons */
  crates: () => (
    <Ico>
      <rect x="6" y="24" width="17" height="16" rx="1.5" fill={G} />
      <rect x="25" y="24" width="17" height="16" rx="1.5" fill={W} />
      <rect x="15.5" y="8" width="17" height="16" rx="1.5" fill={W} />
      <path d="M11.5 24v5M33.5 24v5" strokeWidth={2.2} />
      <Gem x={24} y={14.5} s={0.75} />
      <path d="M3 40h42" />
    </Ico>
  ),
  /* Gold casting units: a crucible pouring gold into a mould */
  casting: () => (
    <Ico>
      <path d="M22 13.5 37 8" strokeWidth={3.2} />
      <path d="M6 9h18l-3 12.5H9Z" fill={W} transform="rotate(28 15 15)" />
      <path d="M22.5 22c1.6 3.6 2 7.4 1.5 11.5" stroke={G} strokeWidth={3.6} />
      <path d="M10 33.5h28l-3.5 7.5h-21Z" fill={G} />
      <path d="M31 25l3.5-2M31.5 29.5h3.5" strokeWidth={2} />
    </Ico>
  ),
  /* Hallmarking centres: the loupe over a hallmark */
  hallmark: () => (
    <Ico>
      <path d="M28.5 28.5 40 40" strokeWidth={5.4} />
      <circle cx="20" cy="20" r="12.5" fill={W} />
      <path d="M20 13l7 12H13Z" fill={G} strokeWidth={2.2} />
    </Ico>
  ),
  /* Diamond traders: a cut diamond */
  diamond: () => (
    <Ico>
      <path d="M14 10h20l8 10-18 20L6 20Z" fill={W} />
      <path d="M6 20h36M14 10l4 10 6-10 6 10 4-10M18 20l6 20 6-20" strokeWidth={2} />
      <path d="M40.5 2.5l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1Z" fill={G} strokeWidth={1.4} />
    </Ico>
  ),
  /* Franchise owners: the same shop, three times */
  franchise: () => (
    <Ico>
      <rect x="4" y="23" width="11" height="15" fill={W} />
      <path d="M2.5 23l2-5h10l2 5Z" fill={G} strokeWidth={2.2} />
      <rect x="33" y="23" width="11" height="15" fill={W} />
      <path d="M31.5 23l2-5h10l2 5Z" fill={G} strokeWidth={2.2} />
      <rect x="15.5" y="16" width="17" height="22" fill={W} />
      <path d="M13.5 16l2.5-6.5h16l2.5 6.5Z" fill={G} />
      <path d="M21 38v-8h6v8" />
      <path d="M2 38h44" />
    </Ico>
  ),
};

export function PolicyIcon({ id }: { id: PolicyIconId }) {
  const Draw = icons[id];
  return <Draw />;
}
