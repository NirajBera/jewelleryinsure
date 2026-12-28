import type { Content } from "./types";

/* English: every word on the English page (/). hi.ts has the same keys in Hindi.
   Chapters 1 and 2 are the client's own text from the Harsh Vora storybook; chapter 3 is translated from the
   client's Hindi brochure. */
export const en: Content = {
  meta: {
    title: "Jewellery Insure | Jewellers Block Policy, Rajkot",
    description:
      "Jewellers Block insurance for showroom stock, courier, travelling stock, fidelity, artisan stock and cash in transit. 24 years, 12,000+ jewellery clients, 2,000+ claims supported. Talk to Harsh Vora.",
    ogTitle: "Jewellery Insure: Ab har jewellery hogi insured",
    ogDescription: "Jewellers Block Policy for showroom stock, courier, travelling stock, fidelity, artisan stock and cash in transit.",
    ogAlt: "Ab har jewellery hogi insured. Harsh Vora, Jewellery Insure",
  },

  ui: {
    skip: "Skip to content",
    agent: "Harsh Vora",
    toTop: "Jewellery Insure, back to top",
    lang: "Language",
    mainNav: "Main",
    mobileNav: "Mobile",
    footerNav: "Footer",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    nav: { cover: "Cover", claims: "Claims", claimHelp: "Claim help", about: "About", faq: "FAQ", contact: "Contact" },
    quote: "Get a quote",
    quoteHover: "Talk to Harsh",
    callPhone: "Call {phone}",
    pickUp: "We pick up",
    waUs: "WhatsApp us",
    opensWa: "Opens WhatsApp",
    itsFree: "It's free",
    hours: "Mon to Sat, 9 am to 7 pm",
    waText: "Hello Jewellery Insure, I'd like a quote for a Jewellers Block Policy.",
    floatWa: "Chat with us on WhatsApp",
    yes: "Yes",
    no: "No",
  },

  hero: {
    line1: "Jewellery insurance,",
    line2: "kept simple.",
    sub: "Stock, showroom, cash in transit and exhibitions\u00a0\u2014 one schedule, written in plain language and placed by a specialist who knows the trade from the inside.",
    quote: "Request a quote",
    wa: "WhatsApp us",
    photoAlt: "Harsh Vora, CEO of Jewellery Insure, in his office",
    tag: "{years} years in jewellery insurance",
  },

  /* Chapter 6 of the client's storybook: its heading and line. */
  partners: {
    kicker: "Chapter 6",
    title: "Our insurance partners",
    sub: "Working with established insurance companies to help jewellery businesses explore suitable insurance protection.",
    mainLabel: "Main insurance partners",
    moreLabel: "More insurance partners",
  },

  chapter1: {
    kicker: "Chapter 1",
    title: "Precious stock, special protection",
    lead: "Jewellery is a business where significant wealth is held in gold, diamonds and precious ornaments. Unlike ordinary businesses, jewellers face specialised risks involving theft, robbery, fire, transportation and handling of valuable stock.",
    body: "Understanding these risks, Harsh Vora made jewellery insurance his main specialisation.",
    note: "Ordinary business insurance may not address every jewellery exposure. Harsh Vora Jewellery Insurance specialises in this field.",
    listIntro: "Your business works hard in many places. Each needs attention:",
    items: ["Showroom stock", "Burglary & robbery", "Customer theft", "Travelling stock", "Karigars & job workers", "Angadia transport", "Employee dishonesty", "Cash protection"],
  },

  chapter2: {
    kicker: "Chapter 2",
    title: "Understanding Jewellers Block Policy",
    lead: "Think of it as one policy built around how a jeweller actually works.",
    body: "Its sections look after different activities: your showroom, your stock on the move, goods with karigars and Angadias, your people and your cash.",
    policy: "One Jewellers Block Policy",
    areas: ["Your showroom", "Your stock on the move", "Goods with karigars & Angadias", "Your people", "Your cash"],
    note: "Actual cover depends on the insurer, policy schedule, terms and the options you select.",
  },

  /* Chapter 3: the 20 sections of the client's brochure ("Final Brochure", printed in Hindi), translated closely.
     The details hold only what the brochure says. The note under the cards is its "Important Note", which the
     brochure prints in English, word for word. */
  chapter3: {
    kicker: "Chapter 3",
    title: "20 important sections",
    lead: "Your precious gold and silver jewellery and bullion, whether you own it or have received it from others for job work, repairing or making: this policy is a simple, useful way to insure it at market value.",
    section: "Section {n}",
    details: "Read details",
    detailsFor: "Read details: {name}",
    more: "Load more",
    less: "Show less",
    count: "Showing {n} of {total}",
    video: "Watch video",
    ask: "Ask about this cover",
    askText: "Hi Harsh, I'd like to know about the {name} section of the Jewellers Block Policy.",
    close: "Close",
    noteTitle: "Important Note",
    note: "Standard Fire & Special Peril, Burglary Housebreaking, Robbery, Hold Up, Theft Are Built-In Cover (Standard Fire & Special Peril Covers Following Perils) Fire, Lightning / Explosion / Implosion / Aircraft Damage / Riot, Strike, Malicious Damage / Impact Damage By Vehicle Other Than Own Vehicle / Subsidence And Landslide Including Rock Slide / Subsidence And / Or Overflowing of Water Tanks, Apparatus and Pipes / Missile Testing Operations / Leakage From Automatic Sprinkler Installations / Bush Fire, etc.",
    disclaimer: "This translation of the brochure is only for your understanding. At the time of an insurance claim, only the English terms and the insurance company's policy are valid.",
    items: [
      {
        name: "Stock in Premises",
        body: [
          "The safety of every ornament kept in your establishment is now our responsibility. Gold, silver, platinum and diamond jewellery, bullion, raw material: whatever is the pride of your shop, office or showroom will now be protected from theft, fire, natural disasters, riots and accidental loss.",
          "This insurance cover is the backbone of your business, protecting your precious stock from every crisis. With this shield of trust, you can now grow your business without worry. Stock in Premises insurance: an essential protection, a wise decision.",
        ],
      },
      {
        name: "Shoplifting",
        body: ["This section covers thefts in which a customer or an unknown person quietly takes goods from inside the shop when no one is looking, such as stealing goods without force. This section protects you from the small losses that keep happening."],
      },
      {
        name: "Travelling Stock",
        sub: "Partner / Director / Employee",
        body: ["When your stock goes outside the shop, for example with an employee, director or partner for a client meeting or a branch visit, this insurance keeps it safe from every risk. Every piece of jewellery taken along for work now has the shield of insurance."],
      },
      {
        name: "Karigar",
        body: ["Goods sent to outside karigars to make, repair or polish jewellery are now fully protected. Even though it is outside your store, this insurance protects the stock with the karigars from risks."],
      },
      {
        name: "Angadia / Logistics / Couriers",
        body: ["Sending jewellery from one place to another through a traditional Angadia, a courier or a logistics company is now even safer. This insurance protects your goods against risks such as theft, loss or damage."],
      },
      {
        name: "Fidelity Guarantee",
        body: ["If an employee, karigar or logistics agent acts dishonestly, through theft, fraud or embezzlement, this insurance saves you from the financial loss. It is extremely important for businesses whose operations depend on their staff."],
      },
      {
        name: "Cash in Transit",
        body: ["When cash is being carried from the shop to the bank or anywhere else, this insurance protects it from loss through robbery, dacoity or losing it on the way."],
      },
      {
        name: "Cash in Premises",
        body: [
          "Every bit of cash in your business is more than rupees: it is your hard work and your plans for the future. Whether it is money kept in the locker or cash in a drawer, protecting it from theft, fire or any mishap is now essential.",
          "Cash in Premises insurance gives the cash kept in your establishment complete protection against fire, theft, riots and natural disasters. Now your earnings too will be insured and protected, so every day's accounts close with peace of mind.",
        ],
      },
      {
        name: "Furniture Insurance Cover",
        body: [
          "The first look of your shop builds your trust: the sparkle of the showcases, the dressing of the display trays, the counters, chairs, tables and storage. None of this is mere decoration; it is the foundation of your business. Now these get full protection too, from fire, earthquake, flood or any unexpected accident.",
          "Furniture and fixtures insurance cover protects everything that makes your showroom ‘special’, because the loss is not only to the jewellery but to the ambience too. Now every corner of your shop stays insured and protected.",
        ],
      },
      {
        name: "Exhibition with IIJS",
        body: [
          "When you set out to make your brand shine, you need insurance that stays with you at every step. Taking part in a prestigious jewellery exhibition like IIJS is not just an opportunity; it is a big responsibility too. Now that responsibility rests on our shoulders.",
          "This insurance covers:",
          ["Transport of stock from your establishment to the exhibition venue", "Every item on display during the exhibition", "The whole journey until the stock returns after the exhibition"],
          "Whether it is theft, damage or any mishap, your goods are now fully safe. IIJS exhibition insurance: your brand's pride and its protection, both together.",
        ],
      },
      {
        name: "Exhibition without IIJS",
        body: [
          "Not every exhibition is big, but every risk can be serious. Whether it is a stall set up in a hotel or part of a small event, your stock is at risk every moment. Now that stock gets full protection too, for all events held outside IIJS.",
          "This insurance covers:",
          ["Transport of goods from your shop to the exhibition venue", "Protection of the jewellery on display during the exhibition", "The risk until the stock returns after the event"],
          "Full protection against theft, loss, breakage or any accident. Now every event of yours, big or small, will show only sparkle, not worry. Exhibition Insurance without IIJS: wherever your stock goes, it goes with the shield of insurance.",
        ],
      },
      {
        name: "Public Liability Insurance",
        sub: "A responsibility of trust",
        body: [
          "If a customer or visitor is injured after coming into your store, or their property suffers a financial loss, this insurance covers the compensation or the legal costs. It is essential for customer protection.",
          "And if your neighbours suffer any loss from your establishment, it will be covered under this section.",
        ],
      },
      {
        name: "Electronic Equipment Cover",
        body: [
          "Electronic Equipment Cover means insurance protection for all the essential electronic machines and equipment in your shop, such as CCTV cameras, billing machines, computers, gold testing machines, printers, weighing machines, Wi-Fi systems, ACs, inverters and so on.",
          "If these machines suffer any damage, such as from a short circuit, lightning or voltage fluctuation, fire, water falling on them, a technical fault or sudden failure, or accidental breakage, the insurance company pays to repair or replace them.",
          "The aim is that if a machine stops, your showroom's work does not stop, customers are not inconvenienced and business runs smoothly. In simple words, this cover protects all the machines that are essential to the shop's daily work and without which the showroom cannot run.",
        ],
      },
      {
        name: "Fixed Plate Glass Cover",
        body: [
          "The glass in your shop reflects your showroom's beauty and professional image. Fixed Plate Glass Cover aims to insure all of this permanently fixed glass in your shop. Under this cover, if the glass is damaged or broken for any reason, the insurance company pays for its repair or replacement.",
          "This cover makes sure that if your showroom's presentation is affected for any reason, it can be restored quickly without you bearing the financial burden. It helps maintain your showroom's look, your customers' trust and the continuity of your business. Fixed Plate Glass Cover means the part of your showroom's beauty and branding that now gets full insurance protection.",
        ],
      },
      {
        name: "Neon Sign Board Cover",
        body: [
          "Every jeweller builds a special identity for the shop: a name seen from far away that keeps glowing even at night. The Neon Sign Board outside the showroom is not just a name; it is a symbol of trust. It tells customers from afar that “a respected jewellery brand is here.” But over time, if the sign board is damaged for some reason, its light goes out and the shop's identity starts to look a little dull.",
          "Neon Sign Board Cover is designed with this kind of possible loss in mind. It gives insurance protection to the illuminated branding board outside the showroom. If the board is damaged for any reason, the insurance company helps with its repair or replacement, so your shop's identity and visibility remain.",
          "The aim of this cover is to keep your brand strong not just on the inside but on the outside too. Neon Sign Board Cover means giving your showroom's name and identity the light of insurance.",
        ],
      },
      {
        name: "Machinery Breakdown Cover",
        body: [
          "Every showroom or workshop has some machines that make daily work easier and faster. These machines look after both the speed and the quality of the business. But if an essential machine suddenly breaks down, all work can stop and there can be a loss.",
          "Machinery Breakdown Cover (MBD) aims to insure the machinery in a shop or jewellery workshop against loss from technical faults or mechanical failure. It can include:",
          ["Rolling machines", "Polishing units", "Casting machines", "Laser welding", "Air compressors", "Other essential production/workshop machines"],
          "If a machine stops working, under this cover the insurance company helps repair it or put a new machine in its place. The aim is to make sure work does not stop, production continues and customers are served on time. Machinery Breakdown Cover means financial protection against technical breakdown for the machines used in making and repairing jewellery.",
        ],
      },
      {
        name: "Professional Indemnity Cover",
        body: [
          "Every jeweller wants to give the customer the right jewellery: the right hallmark, the right weight. But being human, sometimes a mistake or slip can happen, knowingly or unknowingly, that causes the customer a financial loss. In such a case the customer can ask for compensation, and the matter can go as far as a legal notice.",
          "Professional Indemnity Cover aims to cover a customer's loss caused by the jeweller's mistake in such cases. If the mistake is in technical advice, a weight estimate, hallmarking or any other professional opinion, and the customer's trust is broken, this insurance helps pay for that loss or the legal costs.",
          "This gives the jeweller not only legal protection; their respect and reputation stay intact too. Professional Indemnity Cover means insurance protection for your trust and your advice.",
        ],
      },
      {
        name: "Plant & Machinery Cover",
        body: [
          "Every jeweller's shop or workshop has some machines and setups that, once installed, keep working for years, such as:",
          ["Large production units", "Fixed furnaces", "Heavy casting or melting setups", "Compressors and ducting systems", "Polish booths and exhaust lines"],
          "All of these are called “Plant & Machinery”, and they are the backbone of your business. Plant & Machinery Cover gives insurance protection to these large, permanently fixed setups, so that if they are damaged, you get financial help with repair or replacement.",
          "The aim of this cover is that the structure, machines and infrastructure of your shop or workshop always stay safe and your business moves ahead without interruption. Plant & Machinery Cover means strengthening the foundation of your setup with insurance.",
        ],
      },
      {
        name: "Workmen's Compensation Cover",
        body: [
          "In every showroom and every workshop, some people work hard day and night: shaping jewellery, polishing it, packing it. They are the heartbeat of your business. But if an employee is injured at work or a mishap happens, the employer has a legal responsibility to give them medical help and compensation.",
          "Workmen's Compensation Cover is made to meet exactly these responsibilities. This insurance covers:",
          ["Injuries at work", "Illnesses linked to the work environment", "Situations such as permanent disability or untimely death"],
          "If something like this happens, the insurance company helps pay compensation to the employee or their family as the legal rules require. Workmen's Compensation Cover means insurance for meeting your responsibility to your trusted employees.",
        ],
      },
      {
        name: "Building Cover",
        body: [
          "Your showroom is not just a shop; it is a building of your hard work, trust and identity. And when a building made with so much effort is damaged, such as by fire, storm, flood or other accidents, the loss is not just of the walls but of the whole business.",
          "Building Cover aims to give insurance protection to the whole building of your shop or workshop. It includes:",
          ["Walls and roof", "Stairs, floors and fixed structures", "Permanent construction inside and outside the showroom", "Storerooms, office areas, partitions and so on"],
          "If an insured peril damages your building, the insurance company helps with repair or reconstruction. The aim is that your business never stops, even if walls fall or storms blow. Building Cover means strengthening the foundation of your business with insurance.",
        ],
      },
    ],
  },

  /* Sethji's story and the risks: the client's own words, from the "Royal" storybook and the storybook. */
  sethji: {
    title: "Sethji’s story",
    panels: [
      { text: "Sethji opens his jewellery showroom. Every piece is precious." },
      { text: "A “customer” walks in and asks to see rings." },
      { text: "Sethji looks away for a moment, and a ring disappears!" },
      { text: "He checks the CCTV footage and keeps the evidence, then informs the police and the insurer." },
      { label: "Lesson", text: "check that your Jewellers Block Policy includes Shop Lifting cover. Cover depends on policy terms." },
    ],
  },

  risks: {
    title: "Important jewellery insurance risks",
    items: [
      { label: "Rising gold and silver prices", text: "outdated stock values can cause underinsurance." },
      { label: "Out-of-safe stock", text: "check the permitted amount and conditions." },
      { label: "Renewal", text: "renew on time to avoid an uninsured gap." },
      { label: "Claim documents", text: "stock register, invoices, challans, CCTV, FIR where applicable, other evidence." },
      { label: "Security", text: "CCTV, alarms, approved safes, fire safety, staff controls, transport precautions." },
    ],
  },

  /* Chapters 4 and 5 of the client's storybook, in its own words. */
  chapter4: {
    kicker: "Chapter 4",
    title: "Who we protect",
    items: ["Retail Jewellery Showrooms", "Jewellery Wholesalers", "Jewellery Manufacturers", "Gold Casting Units", "Hallmarking Centres", "Diamond Traders", "Jewellery Franchise Owners", "Jewellery Exhibitors"],
  },

  chapter5: {
    kicker: "Chapter 5",
    title: "The person behind the cover",
    body: "Harsh Vora is an insurance professional who has been working in the insurance industry since 2002. His primary specialisation is jewellery insurance. The business is based in Rajkot, Gujarat, and serves jewellery businesses across India.",
    since: "Since",
  },

  /* The storybook's review checklist and button. msgIntro is ours: the WhatsApp message starts with it, in the
     style of the site's other WhatsApp messages, and lists the ticked questions after it. */
  security: {
    kicker: "Security checklist",
    title: "Jewellery Security Checklist",
    sub: "Fill in your details and complete the security checklist to receive personalised guidance from Harsh Vora.",
    score: "Live Security Score",
    count: "{n} of {total} security measures in place",
    yes: "Yes", no: "No", planned: "Planned", none: "Not answered",
    items: [
      { name: "CCTV & Monitoring", sub: "CCTV cameras installed with minimum 3-month recording backup" },
      { name: "Entry & Access Control", sub: "Lock & key management, floor supervision, door sensors" },
      { name: "Sensors & Alarm System", sub: "Motion sensors, vibration sensors, wireless alarm system" },
      { name: "Fire Safety", sub: "Fire extinguisher, smoke sensor, fire exit signage" },
      { name: "Staff Records", sub: "Staff attendance register, appointment letters, bio-data forms" },
      { name: "Travelling Documents", sub: "Travelling affidavit, voucher, delivery challan, authority letter" },
      { name: "Karigar Documents", sub: "Karigar bio-data form, issue & receive voucher, authority letter" },
      { name: "Cash & Stock Movement Safety", sub: "GPS tracking, cash in transit procedures, safe/locker protocols" },
    ],
    details: "Business Details",
    business: "Business Name", owner: "Owner Name", city: "City", phone: "Mobile Number", whatsapp: "WhatsApp Number", email: "Email Address",
    notes: "Additional Notes / Concerns",
    notesPh: "Describe your current security setup or concerns...",
    errBusiness: "Please enter your business name.", errOwner: "Please enter the owner's name.",
    submit: "Submit Security Checklist",
    msgIntro: "Hello Jewellery Insure, here is my Jewellery Security Checklist.",
    sentTitle: "Your checklist is ready to send.", back: "Back to the form",
    download: "Download Security Checklist", pdf: "PDF, 4 pages",
    winTitle: "Excellent Security Score!",
    winLead: "Your jewellery business security checklist score is 100/100.",
    winText: "This indicates that your showroom, documentation and safety practices are very well maintained based on this checklist.",
    noteLabel: "Note:",
    note: "Final insurance approval, coverage and claim admissibility always depend on insurer policy wording, underwriting and required documents.",
    winWa: "Talk to Harsh Vora on WhatsApp", close: "Close",
  },
  resources: {
    kicker: "Resource library",
    title: "Resources & Documents for Jewellers",
    sub: "Useful sample formats and documentation tools, with videos that explain them, designed to help jewellers maintain better records, improve safety and stay prepared for insurance and claim-related requirements.",
    doc: "Document", video: "Video", newTab: "opens in a new tab",
    items: [
      { cat: "Daily Jewellery Documentation", name: "Karigar Issue & Receive Voucher", text: "Useful format for recording jewellery issue and receive movement between showroom, staff, karigar or related parties." },
      { cat: "Staff / Business Documentation", name: "Staff Appointment Letter", text: "Sample appointment letter format for maintaining proper staff and business documentation for your jewellery firm." },
      { cat: "Client / Business Information", name: "Data Form (Bio-Data / KYC)", text: "Useful form to collect important business, jewellery stock and insurance-related details for staff and karigar." },
      { cat: "Travelling Stock Document", name: "Delivery Challan", text: "Sample delivery challan format for jewellery sent out of your premises." },
      { cat: "Travelling Stock Document", name: "Travelling Voucher", text: "Useful format for documenting jewellery carried during travel, sales visits, exhibitions or business movement." },
      { cat: "Travelling Stock Safety", name: "Travelling Affidavit", text: "Sample affidavit format useful for jewellery travelling stock documentation and risk management." },
      { cat: "Authorization Document", name: "Signature Authority Letter", text: "Format for authorizing a person to sign, receive, handover or manage jewellery/business-related documents." },
      { cat: "Karigar Documentation", name: "Karigar Sapath Patra", text: "Useful document format for maintaining karigar-related declarations, responsibilities and jewellery work records." },
      { cat: "Karigar Documentation", name: "In-House Karigar Voucher", text: "Sample issue and receipt voucher sheet for karigars working at your own premises." },
    ],
    helpTitle: "Need help choosing the right document?",
    helpText: "Speak with Harsh Vora for practical guidance on which documents, records and safety practices are useful for your business.",
    helpButton: "Ask on WhatsApp",
    helpMsg: "Hello Harsh Vora, I visited your website and need guidance about jewellery insurance documents and checklist.",
  },
  review: {
    title: "Let’s review your jewellery insurance",
    items: [
      "Is my stock sum insured updated?",
      "Is my stock outside the safe adequately protected?",
      "Are my karigars properly declared?",
      "Is my Angadia arrangement eligible?",
      "Is my travelling stock protected?",
      "Is employee dishonesty considered?",
      "Is cash inside my premises covered?",
      "Is cash in transit covered?",
      "Is my policy renewal approaching?",
    ],
    button: "Let’s review your jewellery insurance",
    msgIntro: "Hello Jewellery Insure, I'd like a review of my jewellery insurance.",
  },

  steps: {
    title: "It's beautifully simple",
    sub: "Just how jewellery insurance should work.",
    label: "Step",
    items: [
      { title: "Tell us", text: "How your business holds and moves stock: showroom, safe, couriers, karigars. A short call is enough to start." },
      { title: "We place it", text: "We match a Jewellers Block Policy to your risks and walk you through every cover and exclusion before you sign." },
      { title: "We stand by you", text: "If something goes wrong, call us first. We tell you what to collect and follow your claim through to settlement." },
    ],
  },

  cover: {
    title: "What does the policy cover?",
    sub: "One Jewellers Block Policy, six sections. Hover or tap a cover to see what it protects.",
    more: "And a whole lot more\u2026",
    moreItems: [
      "Burglary & house-breaking", "Theft", "Robbery & hold-up", "Fire & lightning", "Riot & strike", "Malicious damage",
      "Stock on display", "Stock in the safe", "Registered post parcels", "Courier & angadia", "Air freight", "Goods sent on approval",
      "Stock with karigars", "Stock with brokers", "Stock at exhibitions", "Stock with salesmen", "Staff dishonesty", "Cash in transit",
    ],
    dontSee: "Don't see it?",
    askUs: "Ask us",
    fine: "What's covered, and up to what amount, depends on the sections you choose and the insurer's policy wording. We go through it with you line by line.",
    quoteFor: "Quote for this",
    quoteForHover: "Add to my quote",
    covered: "covered",
  },

  covers: {
    showroom: { name: "Showroom Stock", short: "Showroom", text: "Everything inside your showroom: stock on display, in the counters and in the safe." },
    courier: { name: "Courier Insurance", short: "Courier", text: "Parcels you send or receive through courier, covered while they're on the move." },
    travel: { name: "Travelling Stock", short: "Travelling", text: "Stock you or your staff carry to clients and buyers, covered if it's robbed or stolen on the way." },
    fidelity: { name: "Fidelity Guarantee", short: "Fidelity", text: "Protection when an employee betrays your trust and takes stock or money." },
    artisan: { name: "Artisan Stock", short: "Artisan", text: "Gold, silver and stones held by your artisans (karigars) while they work on your orders." },
    cash: { name: "Cash in Transit", short: "Cash", text: "Cash you move for the business, covered while it's being carried." },
  },

  claims: {
    title: "Claims paid to insured jewellers",
    sub: "2,000+ claims supported. When it mattered, the claim came through.",
    caption: "Claim paid \u00b7 {name}, {city}",
    alt: "Claim handover to {name}, {city}",
    helpLink: "What to do after a loss",
    cities: {},
  },

  why: {
    title: "Why jewellers trust Harsh",
    sub: "You'll wonder why you ever bought cover any other way.",
    items: [
      { title: "Practical trade experience", text: "The one agent with real jewellery-business experience. We set up cover the way jewellers work." },
      { title: "24 years, one focus", text: "Jewellery insurance is all we do, for jewellers across India." },
      { title: "Claims that come through", text: "2,000+ claims supported. We tell you what to collect and chase the insurer for you." },
      { title: "Security for your wealth", text: "Stock, cash and staff risks under one policy, so nothing falls between the gaps." },
      { title: "Business planning", text: "Proactive advice as you grow: new branches, exhibitions, higher stock." },
      { title: "Support that picks up", text: "Our specialised staff answer the phone and give you straight answers." },
      { title: "Office in Rajkot", text: "Walk into our Shroff Road office, Monday to Saturday, 9 am to 7 pm." },
      { title: "Trusted insurers", text: "Policies placed with leading general insurers, including IFFCO-TOKIO and ICICI Lombard." },
    ],
  },

  about: {
    kicker: "Meet your agent",
    title: "Harsh knows the jewellery trade.",
    // *stars* mark the words set in gold
    body: [
      "Harsh Vora is a jewellery insurance specialist based in *Rajkot, Gujarat*. With over *24 years of experience* in jewellery insurance and practical jewellery business exposure, he helps jewellers understand insurance requirements, documentation, safety, claim support and policy guidance.",
      "His family has been in the jewellery business for over *40 years*. He personally conducted travelling stock business across Uttar Pradesh and Bihar for 9 years, giving him a unique, practical understanding of jewellery manufacturing, retail, wholesale and travelling stock.",
      "With more than *2,000 claim cases* successfully supported, Harsh Vora brings practical, on-ground experience that no theoretical advisor can match.",
    ],
    pointsLabel: "What Harsh brings",
    points: [
      { name: "Practical Jewellery Business Experience", sub: "9 years of personal travelling stock experience across UP and Bihar" },
      { name: "Jewellery Insurance Focus", sub: "Exclusively focused on jewellers stock policy for 24+ years" },
      { name: "Claim-Time Guidance", sub: "Hands-on support at police stations, accounts offices and courts" },
      { name: "Documentation Support", sub: "Complete affidavit, voucher and checklist support for your business" },
      { name: "Security & Safety Awareness", sub: "Comprehensive security audits and safety requirement checklists" },
    ],
    talk: "Talk to Harsh",
    role: "CEO, Jewellery Insure",
    mainAlt: "Harsh Vora, CEO of Jewellery Insure, in his office",
    subAlt: "Gold jewellery protected by cupped hands, with the IFFCO-TOKIO and ICICI Lombard logos",
    years: "Years",
    proofLabel: "Clubs, clients and insurers",
    proof: [
      { name: "CEO Club", sub: "ICICI Lombard & IFFCO-TOKIO" },
      { name: "Platinum Club", sub: "IndusInd General Insurance" },
      { name: "Clients", sub: "Pan India Network" },
      { name: "Insurance Companies", sub: "Multi-Company Partner" },
    ],
  },

  stats: {
    label: "Our numbers",
    items: [
      { name: "Jewellery Clients", sub: "Across India" },
      { name: "Years Experience", sub: "In Jewellery Insurance" },
      { name: "Claims Supported", sub: "Successfully Resolved" },
      { name: "Years Family Business", sub: "Jewellery Industry" },
    ],
  },

  help: {
    title: "Had a loss? Call us first.",
    tabsLabel: "Type of loss",
    now: "Do this now",
    keep: "Keep these papers",
    call: "Call us now",
    foot: "{hours}. One call and we tell you exactly what to collect.",
    cases: [
      {
        tab: "Burglary",
        title: "Theft or burglary at the showroom",
        now: ["Call us, then inform the police straight away", "Don't move or clean anything until it's recorded", "Write down what's missing while it's fresh"],
        keep: ["FIR copy", "Stock register and purchase bills", "CCTV footage", "List of missing items with weights"],
      },
      {
        tab: "In transit",
        title: "Courier parcel or travelling stock lost",
        now: ["Call us as soon as you know", "Tell the courier in writing, and the police for a robbery", "Keep every message and receipt about the parcel"],
        keep: ["Courier docket or receipt", "Invoice or memo for the goods", "FIR copy for robbery or theft", "Who carried the stock, and the route"],
      },
      {
        tab: "Staff fraud",
        title: "An employee took stock or money",
        now: ["Call us the day you find the shortfall", "Secure your records and stop further access", "File a police complaint where needed"],
        keep: ["Stock records that show the shortfall", "Employee details and joining records", "Police complaint copy", "Any CCTV or messages that help"],
      },
    ],
    waBig: "Send papers as you go",
    waBits: ["Photos", "FIR", "Bills"],
    waMsg: "Message us",
    waText: "Hello Jewellery Insure, I need help with a claim.",
    prefer: "Prefer to talk?",
    preferText: "Call {phone}. We'll tell you what's still missing and follow up with the insurer.",
  },

  statements: {
    label: "What we stand for",
    items: [
      "Ab har jewellery hogi insured.",
      "We provide security for your wealth safety.",
      "When a jeweller faces a loss, every minute counts.",
      "One policy. Showroom, transit, staff and karigars.",
    ],
    slide: "{k} of {n}",
    show: "Show line {k}",
    prev: "Previous line",
    next: "Next line",
  },

  compare: {
    title: "Jewellery Insure vs the usual way",
    sub: "How buying through a specialist compares with the other routes.",
    with: "Compare with",
    table: "Jewellery Insure compared with other ways to buy cover",
    feature: "Feature",
    talk: "Talk to us",
    cols: ["Online portals", "General agents"],
    rows: [
      { label: "Knows the jewellery trade", us: "24 years", a: false, b: "Sometimes" },
      { label: "All six risks in one policy", us: true, a: "Rarely", b: "Varies" },
      { label: "Office you can walk into", us: "Rajkot", a: false, b: "Varies" },
      { label: "Help on the day of a loss", us: "In person", a: "Call centre", b: "Varies" },
      { label: "Claim follow-up with insurer", us: "We do it", a: "You do it", b: "Varies" },
      { label: "Advice as your business grows", us: true, a: false, b: "Sometimes" },
    ],
  },

  /* The FAQ answers come only from what is on the page: chapters 1, 2, 4 and 5, the brochure's 20 sections
     (chapter 3), Sethji's story and the risks. Keep it that way: no answer from outside the site's content. */
  faq: {
    title: "Questions jewellers ask",
    items: [
      ["What is a Jewellers Block Policy?", "One policy built around how a jeweller actually works. Its sections look after different activities: your showroom, your stock on the move, goods with karigars and Angadias, your people and your cash. Actual cover depends on the insurer, policy schedule, terms and the options you select."],
      ["Why isn't ordinary business insurance enough?", "Jewellery is a business where significant wealth is held in gold, diamonds and precious ornaments. Unlike ordinary businesses, jewellers face specialised risks involving theft, robbery, fire, transportation and handling of valuable stock. Ordinary business insurance may not address every jewellery exposure."],
      ["Who do you protect?", "Retail jewellery showrooms, jewellery wholesalers and manufacturers, gold casting units, hallmarking centres, diamond traders, jewellery franchise owners and jewellery exhibitors."],
      ["Is shoplifting covered?", "The Shoplifting section covers thefts in which a customer or an unknown person quietly takes goods from inside the shop, without force. As Sethji’s story says, check that your Jewellers Block Policy includes Shop Lifting cover. Cover depends on policy terms."],
      ["Is my stock covered when it leaves the shop?", "There are sections for that. Travelling Stock is for stock that goes out with a partner, director or employee, such as to a client meeting or a branch visit. Karigar is for goods sent to outside karigars to make, repair or polish. Angadia / Logistics / Couriers is for jewellery sent from one place to another."],
      ["What if an employee is dishonest?", "That is the Fidelity Guarantee section. If an employee, karigar or logistics agent acts dishonestly, through theft, fraud or embezzlement, it saves you from the financial loss."],
      ["Is cash covered too?", "Two sections deal with cash. Cash in Transit protects cash carried from the shop to the bank or anywhere else from loss through robbery, dacoity or losing it on the way. Cash in Premises protects the cash kept in your establishment against fire, theft, riots and natural disasters."],
      ["Is my stock covered at exhibitions?", "There are two exhibition sections: one for IIJS and one for other exhibitions. Each covers the transport of stock to the venue, the items on display, and the journey until the stock returns."],
      ["Gold and silver prices have risen. What should I check?", "Your stock sum insured: outdated stock values can cause underinsurance. For stock kept outside the safe, check the permitted amount and conditions. And renew on time to avoid an uninsured gap."],
      ["What should I do after a theft?", "Do as Sethji does: check the CCTV footage and keep the evidence, then inform the police and the insurer. Claim documents include the stock register, invoices, challans, CCTV, an FIR where applicable, and other evidence."],
      ["Where is Harsh Vora based?", "In Rajkot, Gujarat, and the business serves jewellery businesses across India. Harsh Vora has worked in the insurance industry since 2002, and his primary specialisation is jewellery insurance."],
    ],
  },

  contact: {
    kicker: "Free quote",
    title: "Let's talk about your shop.",
    body: "Tell us a little about your business and the covers you need. We'll call you back with options.",
    call: "Call",
    email: "Email",
    office: "Office",
    directions: "Get directions",
    map: "Map of the office on Shroff Road, Rajkot",
    hours: "Hours",
  },

  form: {
    name: "Your name",
    phone: "Phone",
    business: "Shop or business",
    city: "City",
    cityPh: "Rajkot",
    optional: "optional",
    need: "What do you need help with?",
    needPick: "Select Requirement",
    needs: ["New Jewellery Insurance", "Renewal", "Claim Guidance", "Documentation Help", "Security Checklist", "Exhibition Insurance", "Other"],
    covers: "Which policy do you need?",
    pickAny: "pick any",
    policies: ["Jewellers Block Policy", "Exhibition Insurance", "Public Liability Insurance", "Workmen Compensation Cover", "D&O Liability Policy", "CGL Policy"],
    more: "Anything else?",
    morePh: "Approximate stock value, number of branches, how you send parcels...",
    send: "Send on WhatsApp",
    privacy: "Nothing is stored on this site. Your details go straight to our team on WhatsApp, or by email if you prefer.",
    errName: "Enter your name.",
    errPhone: "Enter a phone number so we can call you back.",
    errPhoneShort: "Check the number. It needs at least 10 digits.",
    thanks: "Thanks, {name}.",
    doneText: "WhatsApp should have opened with your details filled in. Press send there and Harsh's team will reply. If it didn't open, use one of these:",
    openWa: "Open WhatsApp",
    sendIt: "Send it",
    emailInstead: "Email it instead",
    again: "Start again",
    msgIntro: "Hello Jewellery Insure, I'd like a quote.",
    labels: { name: "Name", phone: "Phone", business: "Business", city: "City", need: "Requirement", covers: "Policies", note: "Note" },
    mailSubject: "Quote request: jewellery insurance",
  },

  notFound: {
    title: "This page isn't here.",
    text: "The link may be old or mistyped. Start again from the home page.",
    home: "Home page",
  },

  cta: {
    title: "Let's keep every jewel covered",
    body: "One call to a jewellery insurance specialist is all it takes. Honest advice, the right sections, and someone on your side when you claim.",
    call: "Call now",
    email: "Email us",
    emailHover: "We reply fast",
    tiny: "Looking forward to keeping your stock safe",
    legal: "\u00a9 {year} {legalName}. {domain} is owned by {owner}{gstin}. Insurance is subject to the terms, conditions and exclusions of the policy issued by the insurer. Insurer names and logos belong to their owners.",
    gstin: " \u00b7 GSTIN {gstin}",
  },
};
