import type { Tone } from "./tokens";
/* ==========================================================================
   JEWELLERY INSURE: business details, plus the parts of the page that are the
   same in every language: numbers, photos, logos and which illustration goes
   where. Every word on the page lives in lib/content/en.ts and hi.ts.
   Sources: the current jewelleryinsure.com (photos, the 17 / 5700 / 1000+ /
   578+ figures), the client's Harsh Vora storybook (chapters 1 and 2) and the client's brochure (chapter 3).
   ========================================================================== */

export const site = {
  name: "Jewellery Insure",
  domain: "jewelleryinsure.com",
  owner: "Bhavisha Harshvardhan Vora",
  legalName: "Bhavisha Harshvardhan Vora Jewellery Insurance",
  agent: "Harsh Vora",
  phoneLabel: "+91 93289 44375",
  phone: "+919328944375",
  whatsapp: "919328944375", // country code + number, digits only
  email: "mail2harshvora@yahoo.com",
  address: ["4th Floor, Madhav Vrund Appt.,", "B/h New Collector's Office,", "Shroff Road,", "Rajkot – 360 001, Gujarat, India."], // one entry per printed line; the last is the city line
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Madhav+Vrund+Apartment+Shroff+Road+Rajkot",
  gstin: "", // add the GSTIN here and it shows in the footer
  since: 2002, // in the insurance industry since (client storybook, chapter 5's badge)
  social: [] as { name: string; url: string }[], // e.g. { name: "Instagram", url: "https://www.instagram.com/..." }
};

export const img = {
  harsh: "/images/harsh-vora.webp",
  gold: "/images/gold-insurers.webp",
  banner: "/images/banner.webp",
};

/* Section links in the nav. Their words: ui.nav in the language files. "Cover" goes to chapter 3, the policy's 20 sections. */
export const navLinks = [
  { href: "#chapter-3", key: "cover" },
  { href: "#claims", key: "claims" },
  { href: "#about", key: "about" },
  { href: "#faq", key: "faq" },
] as const;

/* The four figures from the "Our Excellent Achievements" block on the current site. Labels: `stats` in the language files. */
export const stats = [
  { value: 17, suffix: "" },
  { value: 5700, suffix: "" },
  { value: 1000, suffix: "+" },
  { value: 578, suffix: "+" },
];

/* Insurance partners. The two marked main sit still in the slim grey card; the rest loop in
   the logo row beside it, in this order. Logos are single-colour masks in public/images/partners/
   (transparent WebP: only the shape is used), so CSS draws them in the theme colours.
   ar = the file's width / height. weight evens out logos that look heavier or lighter (1 = normal).
   New logo: see "Partner logos" in the README. */
export type Partner = { id: string; name: string; logo: string; ar: number; weight?: number; main?: boolean };
export const partners: Partner[] = [
  { id: "indusind", name: "IndusInd General Insurance, formerly Reliance General Insurance", logo: "/images/partners/indusind.webp", ar: 2.813, main: true },
  { id: "icici-lombard", name: "ICICI Lombard General Insurance", logo: "/images/partners/icici-lombard.webp", ar: 3.495, main: true },
  { id: "zurich-kotak", name: "Zurich Kotak General Insurance", logo: "/images/partners/zurich-kotak.webp", ar: 5.161 },
  { id: "universal-sompo", name: "Universal Sompo General Insurance", logo: "/images/partners/universal-sompo.webp", ar: 4.615 },
  { id: "chola-ms", name: "Chola MS General Insurance", logo: "/images/partners/chola-ms.webp", ar: 3.692 },
  { id: "royal-sundaram", name: "Royal Sundaram General Insurance", logo: "/images/partners/royal-sundaram.webp", ar: 3.288, weight: 1.06 },
  { id: "iffco-tokio", name: "IFFCO-TOKIO General Insurance", logo: "/images/partners/iffco-tokio.webp", ar: 1.708, weight: 0.96 },
  { id: "sbi-general", name: "SBI General Insurance", logo: "/images/partners/sbi-general.webp", ar: 3.31, weight: 0.92 },
  { id: "bajaj-general", name: "Bajaj General Insurance", logo: "/images/partners/bajaj-general.webp", ar: 2.288, weight: 0.9 },
  { id: "digit", name: "Go Digit General Insurance", logo: "/images/partners/digit.webp", ar: 1.925, weight: 0.84 },
];

export type CoverId = "showroom" | "courier" | "travel" | "fidelity" | "artisan" | "cash";

/* The six sections of the Jewellers Block Policy, as listed on the current site. Names and text: `covers` in the language files. */
export const covers: { id: CoverId; tone: Tone }[] = [
  { id: "showroom", tone: "gold" },
  { id: "courier", tone: "emerald" },
  { id: "travel", tone: "sage" },
  { id: "fidelity", tone: "champagne" },
  { id: "artisan", tone: "gold" },
  { id: "cash", tone: "emerald" },
];

/* Illustrations the chapters use (components/Illus.tsx, artIllus). */
export type ArtId = "showroom" | "courier" | "travel" | "fidelity" | "artisan" | "cash" | "vault" | "loupe" | "policy";

/* Chapter 1: the eight places a jeweller's business needs attention. Words: chapter1.items, same order. */
export const chapterOneArt: { art: ArtId; tone: Tone }[] = [
  { art: "showroom", tone: "gold" },
  { art: "vault", tone: "emerald" },
  { art: "loupe", tone: "sage" },
  { art: "travel", tone: "champagne" },
  { art: "artisan", tone: "champagne" },
  { art: "courier", tone: "sage" },
  { art: "fidelity", tone: "emerald" },
  { art: "cash", tone: "gold" },
];

/* Chapter 2: what the policy's sections look after, branching from the one policy. Words: chapter2.areas, same order. */
export const chapterTwoArt: { art: ArtId; tone: Tone }[] = [
  { art: "showroom", tone: "gold" },
  { art: "travel", tone: "sage" },
  { art: "artisan", tone: "champagne" },
  { art: "fidelity", tone: "emerald" },
  { art: "cash", tone: "stone" },
];

/* Chapter 3: the 20 sections of the Jewellers Block Policy, in the order of the client's brochure
   ("Final Brochure", pages 3 to 8). icon: components/PolicyIcons.tsx. tone: the band colour, cycling through the
   "why" tones so no two neighbours match. video: the Google Drive file id behind the brochure's "Play" button
   for that section (10 and 11 share one video in the brochure). Words: chapter3.items, same order. */
export type PolicyIconId =
  | "store" | "pocket" | "briefcase" | "hammer" | "parcel" | "badge" | "cashMove" | "safe" | "counter" | "booth"
  | "stall" | "people" | "cctv" | "glass" | "sign" | "gear" | "scale" | "factory" | "helmet" | "building"
  | "trend" | "safeOut" | "renew" | "docs" | "secure" // the risks after Sethji's story
  | "crates" | "casting" | "hallmark" | "diamond" | "franchise"; // chapter 4
export const chapterThree: { icon: PolicyIconId; tone: Tone; video?: string }[] = [
  { icon: "store", tone: "gold", video: "1N6-_reRVVaFcT369_DSigYIjOtYBvUKP" }, // 1 stock in premises
  { icon: "pocket", tone: "sage", video: "1H5UZAYyROkQouVDbHUYO-tdk49D0JypF" }, // 2 shoplifting
  { icon: "briefcase", tone: "champagne", video: "1D3o1iUksMWu62L2JLtFww8aGMPAIAa19" }, // 3 travelling stock
  { icon: "hammer", tone: "emerald", video: "1ghui1VkyIp0LBlLoovbu7cdNnnAMmgDW" }, // 4 karigar
  { icon: "parcel", tone: "stone", video: "16JALIrhBXzSE-rJzyGnu8Ewqx5sqNJ0h" }, // 5 angadia / logistics / couriers
  { icon: "badge", tone: "gold", video: "1EOiXSHVeOE4OJttGVMHiWiYgCjqDlRcn" }, // 6 fidelity guarantee
  { icon: "cashMove", tone: "sage", video: "1r6vnzpZ0uFW62dAUm_HKtPpZp4xeThuV" }, // 7 cash in transit
  { icon: "safe", tone: "champagne", video: "1IRnVp4eWEkKYcISiPSCtyeK-qXRvpqr4" }, // 8 cash in premises
  { icon: "counter", tone: "emerald", video: "1crV6etWCcNSnLljO9sKbXhINWVjyvkyM" }, // 9 furniture & fixtures
  { icon: "booth", tone: "stone", video: "1rfbHg0rHjic4oFTm0z4sZZPVOin_-Szx" }, // 10 exhibition with IIJS
  { icon: "stall", tone: "gold", video: "1rfbHg0rHjic4oFTm0z4sZZPVOin_-Szx" }, // 11 exhibition without IIJS
  { icon: "people", tone: "sage", video: "1Pat5x5frkCsHM9e3c2hD4cz82W_KfsAH" }, // 12 public liability
  { icon: "cctv", tone: "champagne", video: "13qhQZ71uDLAV3xUfrnizmqPOggR5YwIp" }, // 13 electronic equipment
  { icon: "glass", tone: "emerald", video: "1NILuODNjXdjSH2Q_7RNhQ4QO1KJsvTdL" }, // 14 fixed plate glass
  { icon: "sign", tone: "stone", video: "1-5HMEn-AcyPhTTCU6HJKKuutZ0at1xBr" }, // 15 neon sign board
  { icon: "gear", tone: "gold", video: "1NMBkEpZC4U5mDM-cnPJIVGndr-OPojvL" }, // 16 machinery breakdown
  { icon: "scale", tone: "sage", video: "1JxpZqRMT-VIskrQdApmwMiM4l_0tb3Eu" }, // 17 professional indemnity
  { icon: "factory", tone: "champagne", video: "1YcpXeqvYOITFAZR712pIthOQdjxsBsDE" }, // 18 plant & machinery
  { icon: "helmet", tone: "emerald", video: "1Ndz1NM9bI7-4PLauAQnv5wC8kXQxBwKe" }, // 19 workmen's compensation
  { icon: "building", tone: "stone", video: "1P6-hy3Ucd9BDamK4LSOGKzZjN4IDC10i" }, // 20 building
];
/* Sethji's story (after chapter 3): the background of each of its five panels. Words: sethji.panels; scenes:
   components/StoryArt.tsx, same order. The last, the lesson, is the emerald one. */
export const sethjiTones: Tone[] = ["gold", "sage", "champagne", "stone", "emerald"];
/* The risks (after Sethji's story): an icon (components/PolicyIcons.tsx) and a tile colour for each. Words:
   risks.items, same order. */
export const riskArt: { icon: PolicyIconId; tone: Tone }[] = [
  { icon: "trend", tone: "gold" }, // rising gold and silver prices
  { icon: "safeOut", tone: "sage" }, // out-of-safe stock
  { icon: "renew", tone: "champagne" }, // renewal
  { icon: "docs", tone: "emerald" }, // claim documents
  { icon: "secure", tone: "stone" }, // security
];
/* Chapter 4: the eight kinds of jewellery business Harsh protects (client storybook). icon:
   components/PolicyIcons.tsx; tone: the colour blob behind it, as in the "why" grid. Words: chapter4.items, same
   order. */
export const chapterFourArt: { icon: PolicyIconId; tone: Tone }[] = [
  { icon: "store", tone: "gold" }, // retail jewellery showrooms
  { icon: "crates", tone: "sage" }, // wholesalers
  { icon: "factory", tone: "champagne" }, // manufacturers
  { icon: "casting", tone: "emerald" }, // gold casting units
  { icon: "hallmark", tone: "stone" }, // hallmarking centres
  { icon: "diamond", tone: "gold" }, // diamond traders
  { icon: "franchise", tone: "emerald" }, // franchise owners
  { icon: "booth", tone: "sage" }, // exhibitors
];

/* A Google Drive video: its player (shown in the details dialog) and its page on Drive. The file must be shared
   as "Anyone with the link". */
export const driveVideo = (id: string) => ({
  embed: `https://drive.google.com/file/d/${id}/preview`,
  page: `https://drive.google.com/file/d/${id}/view`,
});

export type { Tone } from "./tokens";

/* The three steps. Words: steps.items, same order. */
export const steps = [
  { n: "01", illus: "chat" },
  { n: "02", illus: "policy" },
  { n: "03", illus: "claim" },
] as const;

/* Claim handover photos from the current site (frames cropped, same order as the old site). */
export const claims = [
  { name: "DSA", city: "Rajkot", img: "/images/claim-1.webp" },
  { name: "PC Patel", city: "Rajkot", img: "/images/claim-4.webp" },
  { name: "M. R. Parmar", city: "Rajkot", img: "/images/claim-2.webp" },
  { name: "Aditya Ornament", city: "Rajkot", img: "/images/claim-5.webp" },
  { name: "Vinayak", city: "Rajkot", img: "/images/claim-3.webp" },
  { name: "S. R. Patel", city: "Rajkot", img: "/images/claim-6.webp" },
];

/* "Why us": the four strengths on the current site plus what sets the agency apart. Words: why.items, same order. */
export const why: { illus: "loupe" | "calendar" | "cheque" | "vault" | "chart" | "phone" | "pin" | "shield"; tone: Tone }[] = [
  { illus: "loupe", tone: "gold" },
  { illus: "calendar", tone: "champagne" },
  { illus: "cheque", tone: "sage" },
  { illus: "vault", tone: "emerald" },
  { illus: "chart", tone: "stone" },
  { illus: "phone", tone: "sage" },
  { illus: "pin", tone: "gold" },
  { illus: "shield", tone: "champagne" },
];

/* WhatsApp link with a ready-written message (each language file has its own wording). */
export const waLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const telLink = `tel:${site.phone}`;
