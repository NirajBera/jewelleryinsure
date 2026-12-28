import type { CoverId } from "@/lib/site";

/* The shape every language file (en.ts, hi.ts) must fill in. TypeScript refuses a language file with a missing
   or extra key, so the two languages always cover the same page.
   Text in {braces} is filled in by the page: {phone}, {name}, {years} and so on. Keep the braces as they are. */

type Item = { title: string; text: string };
/* A line the client's documents print as "Label: text". The label shows in bold, followed by the colon. */
type Labelled = { label: string; text: string };
export type Mark = boolean | string; // comparison cell: a tick, a cross, or a short word

/* One part of a policy section's details: a paragraph, or a list (five or more items show in two columns). */
export type Block = string | string[];
/* One section of the Jewellers Block Policy (chapter 3), as the client's brochure gives it and nothing more.
   The card shows the name; "Read details" opens the rest. */
export type PolicySection = {
  name: string; // the brochure's heading: card title and dialog heading
  sub?: string; // the rest of the heading, e.g. the English in brackets; shown beside the section number
  body: Block[]; // the brochure's description
};

export type Content = {
  meta: { title: string; description: string; ogTitle: string; ogDescription: string; ogAlt: string };
  ui: {
    skip: string;
    agent: string; // the agent's name as written in this language
    toTop: string; // the wordmark's label
    lang: string; // label of the language switch
    mainNav: string;
    mobileNav: string;
    footerNav: string;
    openMenu: string;
    closeMenu: string;
    nav: { cover: string; claims: string; claimHelp: string; about: string; faq: string; contact: string };
    quote: string; // nav button
    quoteHover: string;
    callPhone: string; // {phone}
    pickUp: string;
    waUs: string;
    opensWa: string;
    itsFree: string;
    hours: string;
    waText: string; // the message WhatsApp opens with
    floatWa: string;
    yes: string;
    no: string;
  };
  hero: { line1: string; line2: string; sub: string; quote: string; wa: string; photoAlt: string; tag: string /* {years} */ };
  partners: { kicker: string; title: string; sub: string; mainLabel: string; moreLabel: string }; // chapter 6 of the storybook
  chapter1: { kicker: string; title: string; lead: string; body: string; note: string; listIntro: string; items: string[] /* 8, in the order of chapterOneArt */ };
  chapter2: { kicker: string; title: string; lead: string; body: string; policy: string; areas: string[] /* 5, in the order of chapterTwoArt */; note: string };
  chapter3: {
    kicker: string;
    title: string;
    lead: string;
    section: string; // dialog kicker: {n}
    details: string; // card button
    detailsFor: string; // the card button's full name for screen readers: {name}
    more: string;
    less: string;
    count: string; // {n} {total}
    video: string;
    ask: string;
    askText: string; // the WhatsApp message: {name}
    close: string;
    noteTitle: string; // under the cards, the brochure's "Important Note":
    note: string; // what is built in, in English as the brochure prints it
    disclaimer: string; // the translation is only a guide; the English terms count at claim time
    items: PolicySection[]; // 20, in the order of chapterThree in lib/site.ts
  };
  /* Sethji's story: the cartoon from the client's "Royal" storybook, in its own words. */
  sethji: {
    title: string;
    panels: { label?: string; text: string }[]; // 5, in the order of the scenes in components/StoryArt.tsx. label: the last panel's "Lesson"
  };
  /* "Important jewellery insurance risks", from the client's storybook, in its own words. */
  risks: { title: string; items: Labelled[] /* 5, in the order of riskArt in lib/site.ts */ };
  chapter4: { kicker: string; title: string; items: string[] /* 8, in the order of chapterFourArt */ };
  chapter5: { kicker: string; title: string; body: string; since: string /* the badge's word over the year */ };
  /* "Let's review your jewellery insurance" (client storybook), shown in chapter 6 under the partners. */
  security: {
    kicker: string; title: string; sub: string;
    score: string; count: string; // {n} {total}
    yes: string; no: string; planned: string; none: string;
    items: { name: string; sub: string }[];
    details: string; business: string; owner: string; city: string; phone: string; whatsapp: string; email: string; notes: string; notesPh: string;
    errBusiness: string; errOwner: string;
    submit: string; msgIntro: string; sentTitle: string; back: string;
    download: string; pdf: string;
    winTitle: string; winLead: string; winText: string; noteLabel: string; note: string; winWa: string; close: string; // the popup at 100%
  };
  resources: {
    kicker: string; title: string; sub: string; doc: string; video: string; newTab: string;
    items: { cat: string; name: string; text: string }[]; // in the order of `resources` in lib/site.ts
    helpTitle: string; helpText: string; helpButton: string; helpMsg: string;
  };
  review: {
    title: string;
    items: string[]; // the storybook's 9 questions, as tick boxes
    button: string; // the storybook's button: opens WhatsApp
    msgIntro: string; // the WhatsApp message's first line; the ticked questions follow
  };
  steps: { title: string; sub: string; label: string; items: Item[] /* 3 */ };
  cover: { title: string; sub: string; more: string; moreItems: string[] /* 18 */; dontSee: string; askUs: string; fine: string; quoteFor: string; quoteForHover: string; covered: string };
  covers: Record<CoverId, { name: string; short: string; text: string }>;
  claims: { title: string; sub: string; caption: string /* {name} {city} */; alt: string /* {name} {city} */; helpLink: string; cities: Record<string, string> };
  why: { title: string; sub: string; items: Item[] /* 8 */ };
  about: { kicker: string; title: string; body: string[]; pointsLabel: string; points: { name: string; sub: string }[]; talk: string; role: string; mainAlt: string; subAlt: string; proofLabel: string; years: string; proof: { name: string; sub: string }[] }; // proof: in the order of `proof` in lib/site.ts, which gives the figure in front of the name
  stats: { label: string; items: { name: string; sub: string }[] }; // items in the order of `stats` in lib/site.ts
  help: {
    title: string;
    tabsLabel: string;
    now: string;
    keep: string;
    call: string;
    foot: string; // {hours}
    cases: { tab: string; title: string; now: string[]; keep: string[] }[];
    waBig: string;
    waBits: string[];
    waMsg: string;
    waText: string;
    prefer: string;
    preferText: string; // {phone}
  };
  statements: { label: string; items: string[]; slide: string /* {k} {n} */; show: string /* {k} */; prev: string; next: string };
  compare: { title: string; sub: string; with: string; table: string; feature: string; talk: string; cols: [string, string]; rows: { label: string; us: Mark; a: Mark; b: Mark }[] };
  faq: { title: string; items: [string, string][] };
  contact: { kicker: string; title: string; body: string; call: string; email: string; office: string; directions: string; hours: string; map: string };
  form: {
    name: string;
    phone: string;
    business: string;
    city: string;
    cityPh: string;
    optional: string;
    need: string; // the dropdown
    needPick: string;
    needs: string[];
    covers: string;
    pickAny: string;
    policies: string[]; // the chips
    more: string;
    morePh: string;
    send: string;
    privacy: string;
    errName: string;
    errPhone: string;
    errPhoneShort: string;
    thanks: string; // {name}
    doneText: string;
    openWa: string;
    sendIt: string;
    emailInstead: string;
    again: string;
    msgIntro: string;
    labels: { name: string; phone: string; business: string; city: string; need: string; covers: string; note: string };
    mailSubject: string;
  };
  notFound: { title: string; text: string; home: string }; // the 404 page shows both languages
  cta: { title: string; body: string; call: string; email: string; emailHover: string; tiny: string; legal: string /* {year} {legalName} {domain} {owner} {gstin} */; gstin: string /* {gstin} */ };
};
