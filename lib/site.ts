/* ==========================================================================
   JEWELLERY INSURE: everything you are likely to edit lives in this file.
   Business details, numbers, covers, claims and FAQs.
   Content comes from the current jewelleryinsure.com, its photos and the
   achievement figures on that site (17 / 5700 / 1000+ / 578+).
   ========================================================================== */

export const site = {
  name: "Jewellery Insure",
  domain: "jewelleryinsure.com",
  owner: "Bhavisha Harshvardhan Vora",
  legalName: "Bhavisha Harshvardhan Vora Jewellery Insurance",
  agent: "Harsh Vora",
  agentRole: "CEO, Jewellery Insure",
  tagline: "Ab har jewellery hogi insured.",
  phoneLabel: "+91 93289 44375",
  phone: "+919328944375",
  whatsapp: "919328944375", // country code + number, digits only
  whatsappText: "Hello Jewellery Insure, I'd like a quote for a Jewellers Block Policy.",
  email: "info@jewelleryinsure.com",
  address: ["Madhav Vrund Apartment, Flat No. 402", "Shroff Road, Opp. New Collector Office", "Rajkot, Gujarat 360 001"],
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Madhav+Vrund+Apartment+Shroff+Road+Rajkot",
  hours: "Mon to Sat, 9 am to 7 pm",
  gstin: "", // add the GSTIN here and it shows in the footer
  social: [] as { name: string; url: string }[], // e.g. { name: "Instagram", url: "https://www.instagram.com/..." }
  insurers: ["IFFCO-TOKIO", "ICICI Lombard"], // shown on the client's own artwork (gold-insurers.webp)
};

export const img = {
  harsh: "/images/harsh-vora.webp",
  gold: "/images/gold-insurers.webp",
  banner: "/images/banner.webp",
};

export const nav = [
  { href: "#cover", label: "Cover" },
  { href: "#claims", label: "Claims" },
  { href: "#about", label: "About" },
  { href: "#faq", label: "FAQ" },
];

/* The four figures from the "Our Excellent Achievements" block on the current site. */
export const stats = [
  { value: 17, suffix: "", label: "Years in jewellery insurance" },
  { value: 5700, suffix: "", label: "Jewellers insured across India" },
  { value: 1000, suffix: "+", label: "Jewellers in Uttar Pradesh" },
  { value: 578, suffix: "+", label: "Jewellers' claims settled" },
];

export type CoverId = "showroom" | "courier" | "travel" | "fidelity" | "artisan" | "cash";

/* The six sections of the Jewellers Block Policy, as listed on the current site. */
export const covers: { id: CoverId; name: string; short: string; text: string; tone: Tone }[] = [
  { id: "showroom", name: "Showroom Stock", short: "Showroom", text: "Everything inside your showroom: stock on display, in the counters and in the safe.", tone: "yellow" },
  { id: "courier", name: "Courier Insurance", short: "Courier", text: "Parcels you send or receive through courier, covered while they're on the move.", tone: "pink" },
  { id: "travel", name: "Travelling Stock", short: "Travelling", text: "Stock you or your staff carry to clients and buyers, covered if it's robbed or stolen on the way.", tone: "lime" },
  { id: "fidelity", name: "Fidelity Guarantee", short: "Fidelity", text: "Protection when an employee betrays your trust and takes stock or money.", tone: "blue" },
  { id: "artisan", name: "Artisan Stock", short: "Artisan", text: "Gold, silver and stones held by your artisans (karigars) while they work on your orders.", tone: "yellow" },
  { id: "cash", name: "Cash in Transit", short: "Cash", text: "Cash you move for the business, covered while it's being carried.", tone: "pink" },
];

export type Tone = "yellow" | "pink" | "blue" | "lime" | "grey";

/* "And a whole lot more": what a Jewellers Block Policy can typically include. */
export const alsoCovered = [
  ["Burglary & house-breaking", "Theft", "Robbery & hold-up", "Fire & lightning", "Riot & strike", "Malicious damage"],
  ["Stock on display", "Stock in the safe", "Registered post parcels", "Courier & angadia", "Air freight", "Goods sent on approval"],
  ["Stock with karigars", "Stock with brokers", "Stock at exhibitions", "Stock with salesmen", "Staff dishonesty", "Cash in transit"],
];

export const steps = [
  { n: "01", illus: "chat", title: "Tell us", text: "How your business holds and moves stock: showroom, safe, couriers, karigars. A short call is enough to start." },
  { n: "02", illus: "policy", title: "We place it", text: "We match a Jewellers Block Policy to your risks and walk you through every cover and exclusion before you sign." },
  { n: "03", illus: "claim", title: "We stand by you", text: "If something goes wrong, call us first. We tell you what to collect and follow your claim through to settlement." },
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

/* "Why us": the four strengths on the current site plus what sets the agency apart. */
export const why: { title: string; text: string; illus: "loupe" | "calendar" | "cheque" | "vault" | "chart" | "phone" | "pin" | "shield"; tone: Tone }[] = [
  { title: "Practical trade experience", text: "The one agent with real jewellery-business experience. We set up cover the way jewellers work.", illus: "loupe", tone: "yellow" },
  { title: "17 years, one focus", text: "Jewellery insurance is all we do, for jewellers across India.", illus: "calendar", tone: "blue" },
  { title: "Claims that come through", text: "578+ claims settled. We tell you what to collect and chase the insurer for you.", illus: "cheque", tone: "lime" },
  { title: "Security for your wealth", text: "Stock, cash and staff risks under one policy, so nothing falls between the gaps.", illus: "vault", tone: "pink" },
  { title: "Business planning", text: "Proactive advice as you grow: new branches, exhibitions, higher stock.", illus: "chart", tone: "grey" },
  { title: "Support that picks up", text: "Our specialised staff answer the phone and give you straight answers.", illus: "phone", tone: "lime" },
  { title: "Office in Rajkot", text: "Walk into our Shroff Road office, Monday to Saturday, 9 am to 7 pm.", illus: "pin", tone: "yellow" },
  { title: "Trusted insurers", text: "Policies placed with leading general insurers, including IFFCO-TOKIO and ICICI Lombard.", illus: "shield", tone: "blue" },
];

export const strengths = ["Jewellery insurance service", "Business planning for clients", "Security for your business", "Customer support that picks up"];

/* Claim help: what to do in the first hours after a loss. General guidance; the client should check the wording. */
export const claimHelp = [
  {
    id: "burglary",
    tab: "Burglary",
    title: "Theft or burglary at the showroom",
    now: ["Call us, then inform the police straight away", "Don't move or clean anything until it's recorded", "Write down what's missing while it's fresh"],
    keep: ["FIR copy", "Stock register and purchase bills", "CCTV footage", "List of missing items with weights"],
  },
  {
    id: "transit",
    tab: "In transit",
    title: "Courier parcel or travelling stock lost",
    now: ["Call us as soon as you know", "Tell the courier in writing, and the police for a robbery", "Keep every message and receipt about the parcel"],
    keep: ["Courier docket or receipt", "Invoice or memo for the goods", "FIR copy for robbery or theft", "Who carried the stock, and the route"],
  },
  {
    id: "staff",
    tab: "Staff fraud",
    title: "An employee took stock or money",
    now: ["Call us the day you find the shortfall", "Secure your records and stop further access", "File a police complaint where needed"],
    keep: ["Stock records that show the shortfall", "Employee details and joining records", "Police complaint copy", "Any CCTV or messages that help"],
  },
];

/* Big statements for the slider. These are the brand's own lines, not customer reviews. */
export const statements = [
  "Ab har jewellery hogi insured.",
  "We provide security for your wealth safety.",
  "When a jeweller faces a loss, every minute counts.",
  "One policy. Showroom, transit, staff and karigars.",
];

export const compare = {
  cols: ["Online portals", "General agents"],
  rows: [
    { label: "Knows the jewellery trade", us: "17 years", a: false, b: "Sometimes" },
    { label: "All six risks in one policy", us: true, a: "Rarely", b: "Varies" },
    { label: "Office you can walk into", us: "Rajkot", a: false, b: "Varies" },
    { label: "Help on the day of a loss", us: "In person", a: "Call centre", b: "Varies" },
    { label: "Claim follow-up with insurer", us: "We do it", a: "You do it", b: "Varies" },
    { label: "Advice as your business grows", us: true, a: false, b: "Sometimes" },
  ] as { label: string; us: boolean | string; a: boolean | string; b: boolean | string }[],
};

export const faqs: [string, string][] = [
  ["What is a Jewellers Block Policy?", "A single insurance policy made for jewellers. It covers your stock in the showroom and outside it: in transit, with staff and with artisans, plus cash in transit and employee fidelity, depending on the sections you choose."],
  ["Who should take one?", "Jewellery showrooms, wholesalers, manufacturers and traders: anyone who holds gold, silver, diamonds or stones as business stock."],
  ["Can I cover only some risks?", "Yes. Showroom stock is the core of the policy, and sections like courier, travelling stock, fidelity, artisan stock and cash in transit are added to match how your business works. We'll suggest what fits."],
  ["Is stock with my karigar covered?", "Yes, with the Artisan Stock section. Gold and stones you hand to artisans for work can be insured while they are with them."],
  ["Are courier parcels covered?", "With the Courier section, parcels you send or receive through courier can be covered while they're in transit."],
  ["What if an employee steals?", "The Fidelity Guarantee section covers losses caused by an employee's dishonesty, as set out in your policy."],
  ["What should I do first after a loss?", "Call us straight away, and inform the police if there's theft or robbery. Don't move anything until it's recorded. We'll tell you exactly which documents to collect."],
  ["How is the premium worked out?", "It depends on your stock value, the sections you choose, your security set-up and the insurer. Share a few details and we'll come back with a quote."],
  ["Do you only insure jewellers in Rajkot?", "No. Our office is in Rajkot, and we insure jewellers across India, including more than 1,000 in Uttar Pradesh."],
];

export const waLink = (text: string = site.whatsappText) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const telLink = `tel:${site.phone}`;
