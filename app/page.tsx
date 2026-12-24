/* eslint-disable @next/next/no-img-element -- static export: plain <img> with explicit sizes */
import { alsoCovered, claims, covers, img, site, stats, steps, strengths, telLink, waLink, why } from "@/lib/site";
import { Nav, Wordmark } from "@/components/Nav";
import { Motion } from "@/components/Motion";
import { Btn } from "@/components/Btn";
import { Covers } from "@/components/Covers";
import { ClaimHelp } from "@/components/ClaimHelp";
import { Statements } from "@/components/Statements";
import { Compare } from "@/components/Compare";
import { Faq } from "@/components/Faq";
import { ContactForm } from "@/components/ContactForm";
import { EnvelopeGuy, GoldBar, PhoneGuy, RingBuddy, ShieldGuy } from "@/components/Characters";
import { Arrow, Diamond, ShieldCheck, WhatsApp, coverIllus, stepIllus, whyIllus } from "@/components/Illus";

const coverTile = (id: (typeof covers)[number]["id"], key?: string) => {
  const c = covers.find((x) => x.id === id)!;
  const Art = coverIllus[id];
  return (
    <div className={`sc-tile tile tone-${c.tone}`} key={key ?? id}>
      <Art className="tile-art" />
      <span className="tile-name">{c.name}</span>
    </div>
  );
};
const photo = (src: string, alt: string, w: number, h: number, key?: string) => (
  <figure className="sc-tile sc-photo" key={key ?? src}>
    <img src={src} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
  </figure>
);

/* The "a whole lot more" list in four columns, ending with jamm's "Don't see it? Ask us". */
const moreItems = alsoCovered.flat();
const moreCols = [0, 1, 2, 3].map((c) => moreItems.slice(c * 5, c * 5 + 5));

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "InsuranceAgency",
    name: site.name,
    url: `https://${site.domain}`,
    image: `https://${site.domain}/images/og.jpg`,
    telephone: site.phone,
    email: site.email,
    founder: site.owner,
    areaServed: "IN",
    address: { "@type": "PostalAddress", streetAddress: `${site.address[0]}, ${site.address[1]}`, addressLocality: "Rajkot", addressRegion: "Gujarat", postalCode: "360001", addressCountry: "IN" },
    openingHours: "Mo-Sa 09:00-19:00",
  };

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        {/* ================= HERO ================= */}
        <section className="hero" id="top" aria-labelledby="hero-t">
          <div className="container hero-rel">
            <div className="hero-inner">
              <h1 className="h1" id="hero-t">
                <span className="ln"><span>Ab har jewellery</span></span>
                <span className="ln"><span>hogi insured.</span></span>
              </h1>
              <p className="p-lg hero-sub">Jewellers Block insurance for showroom stock, courier parcels, travelling stock, staff fidelity, artisan stock and cash in transit. From Rajkot, for jewellers across India.</p>
              <div className="hero-btn"><Btn href="#contact" label="Get a quote" hover="Talk to Harsh" /></div>
              <p className="p-xs hero-tiny">Free advice. Call {site.phoneLabel}, {site.hours.toLowerCase()}.</p>
            </div>
            <div className="hero-art hero-art-l"><div className="rub" data-rubber><RingBuddy /></div></div>
            <div className="hero-art hero-art-r"><div className="rub" data-rubber><GoldBar /></div></div>
          </div>
        </section>

        {/* ================= SHOWCASE (jamm's partners box) ================= */}
        <section className="showcase" aria-labelledby="ach-t">
          <div className="container">
            <div className="sc-box">
              <div className="sc-images">
                <div className="sc-col" data-scroll="y" data-from="0" data-to="-150" data-trigger=".showcase" data-smooth="0.08">
                  {photo(claims[0].img, `Claim handover to ${claims[0].name}, ${claims[0].city}`, 481, 328)}
                  {coverTile("showroom")}
                  {photo(img.harsh, "Harsh Vora, CEO of Jewellery Insure", 640, 640)}
                </div>
                <div className="sc-col" data-scroll="y" data-from="0" data-to="-90" data-trigger=".showcase" data-smooth="0.08">
                  {coverTile("courier")}
                  {photo(img.gold, "Gold jewellery protected by cupped hands, with the IFFCO-TOKIO and ICICI Lombard logos", 879, 867)}
                  {photo(claims[1].img, `Claim handover to ${claims[1].name}, ${claims[1].city}`, 478, 322)}
                </div>
                <div className="sc-col" data-scroll="y" data-from="0" data-to="-170" data-trigger=".showcase" data-smooth="0.08">
                  {photo(claims[2].img, `Claim handover to ${claims[2].name}, ${claims[2].city}`, 479, 322)}
                  {coverTile("travel")}
                  {photo(claims[3].img, `Claim handover to ${claims[3].name}, ${claims[3].city}`, 478, 323)}
                  {coverTile("artisan")}
                </div>
                <div className="sc-col" data-scroll="y" data-from="0" data-to="-110" data-trigger=".showcase" data-smooth="0.08">
                  {coverTile("fidelity")}
                  {photo(claims[4].img, `Claim handover to ${claims[4].name}, ${claims[4].city}`, 476, 323)}
                  {coverTile("cash")}
                  {photo(claims[5].img, `Claim handover to ${claims[5].name}, ${claims[5].city}`, 479, 322)}
                </div>
              </div>
              <div className="sc-title">
                <ShieldCheck className="sc-ico" />
                <div>
                  <h2 id="ach-t">Our excellent achievements</h2>
                  <p>Seventeen years of keeping jewellers&apos; stock covered. You might know some of them.</p>
                </div>
              </div>
              <div className="sc-strip-clip">
                <div className="sc-strip" data-scroll="xfit" data-trigger=".showcase" data-smooth="0.1">
                  {stats.map((s, i) => (
                    <div className="stat" key={s.label} data-rv={String(i + 1)}>
                      <b><span data-count={s.value}>{s.value.toLocaleString("en-IN")}</span>{s.suffix}</b>
                      <span>{s.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= STEPS (jamm's "deliciously simple") ================= */}
        <section className="sec steps-sec" aria-labelledby="steps-t">
          <div className="container">
            <div className="center">
              <h2 className="h2" id="steps-t" data-rv>It&apos;s beautifully simple</h2>
              <p className="p-lg" data-rv>Just how jewellery insurance should work.</p>
            </div>
            <div className="cards">
              {steps.map((s, i) => {
                const Art = stepIllus[s.illus];
                return (
                  <article className="card" key={s.n} data-rv={String(i + 1)}>
                    <Art className="card-art" />
                    <div>
                      <p className="card-n">Step {s.n}</p>
                      <h3 className="h3">{s.title}</h3>
                      <p className="muted">{s.text}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= COVERS (jamm's "What is this we do?") ================= */}
        <section className="sec cover-sec" id="cover" aria-labelledby="cover-t">
          <div className="container">
            <h2 className="h-sm" id="cover-t" data-rv>What does the policy cover?</h2>
            <p className="muted sub-sm" data-rv>One Jewellers Block Policy, six sections. Hover or tap a cover to see what it protects.</p>
            <Covers />
            <div className="more" data-rv>
              <h3>And a whole lot more&hellip;</h3>
              <div className="more-grid">
                {moreCols.map((col, c) => (
                  <ul key={c}>
                    {col.map((x) => <li key={x}>{x}</li>)}
                    {c === 3 && <li className="more-ask"><b>Don&apos;t see it?</b> <a href="#contact">Ask us</a></li>}
                  </ul>
                ))}
              </div>
              <p className="fine">What&apos;s covered, and up to what amount, depends on the sections you choose and the insurer&apos;s policy wording. We go through it with you line by line.</p>
            </div>
          </div>
        </section>

        {/* ================= CLAIMS (jamm's portfolio strips) ================= */}
        <section className="sec claims-sec" id="claims" aria-labelledby="claims-t">
          <div className="container">
            <h2 className="h2 claims-h" id="claims-t" data-rv>Claims paid to insured jewellers</h2>
            <p className="p-lg" data-rv>578+ claims settled. When it mattered, the claim came through.</p>
          </div>
          <div className="strips">
            <div className="strip strip-1" data-scroll="x" data-unit="%" data-from="0" data-to="50" data-trigger=".strips">
              {[...claims, ...claims].map((c, i) => (
                <figure className="strip-item strip-photo" key={i} aria-hidden={i >= claims.length ? "true" : undefined}>
                  <img src={c.img} alt={i < claims.length ? `Claim handover to ${c.name}, ${c.city}` : ""} width={480} height={323} loading="lazy" decoding="async" />
                  <figcaption><Diamond />Claim paid · {c.name}, {c.city}</figcaption>
                </figure>
              ))}
            </div>
            <div className="strip strip-2" data-scroll="x" data-unit="%" data-from="0" data-to="-50" data-trigger=".strips">
              {covers.map((c) => {
                const Art = coverIllus[c.id];
                return (
                  <div className={`strip-item tile tone-${c.tone}`} key={c.id}>
                    <Art className="tile-art" />
                    <span className="tile-name">{c.name} <em>covered</em></span>
                  </div>
                );
              })}
              <figure className="strip-item strip-photo strip-sq"><img src={img.harsh} alt="" width={640} height={640} loading="lazy" decoding="async" /></figure>
              <figure className="strip-item strip-photo strip-sq"><img src={img.gold} alt="" width={879} height={867} loading="lazy" decoding="async" /></figure>
              {covers.slice(0, 3).map((c) => {
                const Art = coverIllus[c.id];
                return (
                  <div className={`strip-item tile tone-${c.tone}`} key={`${c.id}-2`} aria-hidden="true">
                    <Art className="tile-art" />
                    <span className="tile-name">{c.name} <em>covered</em></span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="container strip-meta">
            <div className="bar-wrap"><div className="bar" data-scroll="w" data-from="10" data-to="100" data-trigger=".claims-sec" data-smooth="0.08" /></div>
            <a className="link-arrow" href="#claim-help">What to do after a loss <Arrow /></a>
          </div>
        </section>

        {/* ================= WHY (jamm's "win-win") ================= */}
        <section className="sec why-sec" aria-labelledby="why-t">
          <div className="container">
            <h2 className="h2 why-h" id="why-t" data-rv>Why jewellers trust Harsh</h2>
            <p className="p-lg" data-rv>You&apos;ll wonder why you ever bought cover any other way.</p>
            <div className="why-grid">
              {why.map((w, i) => {
                const Art = whyIllus[w.illus];
                return (
                  <article className="why-item" key={w.title} data-rv={String((i % 4) + 1)}>
                    <Art tone={w.tone} blob={i} className="why-art" />
                    <h3 className="h3">{w.title}</h3>
                    <p className="muted">{w.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= ABOUT ================= */}
        <section className="sec about-sec" id="about" aria-labelledby="about-t">
          <div className="container about">
            <div className="about-pics" data-rv>
              <figure className="about-main"><img src={img.harsh} alt="Harsh Vora, CEO of Jewellery Insure, in his office" width={640} height={640} loading="lazy" decoding="async" /></figure>
              <figure className="about-sub"><img src={img.gold} alt="Gold jewellery protected by cupped hands, with the IFFCO-TOKIO and ICICI Lombard logos" width={879} height={867} loading="lazy" decoding="async" /></figure>
              <p className="about-sticker"><b>{site.agent}</b><span>{site.agentRole}</span></p>
            </div>
            <div className="about-txt" data-rv="2">
              <p className="kicker"><Diamond />Meet your agent</p>
              <h2 className="h2 h2-md" id="about-t">Harsh knows the jewellery trade.</h2>
              <p className="p-lg">The one and only agent with practical jewellery-business experience. For 17 years Harsh Vora has set up Jewellers Block policies the way jewellers actually work, and stayed on the line when a claim comes in.</p>
              <ul className="chips">{strengths.map((s) => <li key={s}>{s}</li>)}</ul>
              <div className="about-cta">
                <Btn href="#contact" label="Talk to Harsh" hover="It's free" />
                <a className="link-arrow" href={telLink}>{site.phoneLabel} <Arrow /></a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CLAIM HELP (jamm's pricing) ================= */}
        <section className="sec help-sec" id="claim-help" aria-labelledby="help-t">
          <div className="container">
            <div className="help-head">
              <div className="help-guy" data-scroll="rot" data-from="20" data-to="-40" data-end="0.4" data-trigger=".help-sec"><ShieldGuy /></div>
              <h2 className="h2" id="help-t" data-rv>Had a loss? Call us first.</h2>
            </div>
            <div className="help-grid">
              <ClaimHelp />
              <aside className="wa-card" aria-labelledby="wa-t">
                <p className="wa-logo" id="wa-t"><WhatsApp />WhatsApp</p>
                <p className="wa-big">Send papers as you go</p>
                <p className="wa-sub">Photos <i /> FIR <i /> Bills</p>
                <Btn variant="outline-pink" href={waLink("Hello Jewellery Insure, I need help with a claim.")} target="_blank" rel="noopener" label="Message us" hover="Opens WhatsApp" />
                <p className="p-xs"><b>Prefer to talk?</b> Call {site.phoneLabel}. We&apos;ll tell you what&apos;s still missing and follow up with the insurer.</p>
              </aside>
            </div>
          </div>
        </section>

        {/* ================= STATEMENTS (jamm's quote slider) ================= */}
        <section className="sec quote-sec" aria-label="What we stand for">
          <div className="container"><Statements /></div>
        </section>

        {/* ================= COMPARISON ================= */}
        <section className="cmp-sec" aria-labelledby="cmp-t">
          <div className="container">
            <div className="center">
              <h2 className="h2" id="cmp-t" data-rv>Jewellery Insure vs the usual way</h2>
              <p className="p-lg cmp-sub" data-rv>How buying through a specialist compares with the other routes.</p>
            </div>
            <div data-rv><Compare /></div>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section className="sec faq-sec" id="faq" aria-labelledby="faq-t">
          <div className="container faq-wrap">
            <h2 className="h2" id="faq-t" data-rv>Questions jewellers ask</h2>
            <Faq />
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <section className="sec contact-sec" id="contact" aria-labelledby="contact-t">
          <div className="container contact">
            <div className="contact-txt" data-rv>
              <p className="kicker"><Diamond />Free quote</p>
              <h2 className="h2 h2-md" id="contact-t">Let&apos;s talk about your shop.</h2>
              <p className="p-lg">Tell us a little about your business and the covers you need. We&apos;ll call you back with options.</p>
              <dl className="details">
                <div><dt>Call</dt><dd><a href={telLink}>{site.phoneLabel}</a></dd></div>
                <div><dt>WhatsApp</dt><dd><a href={waLink()} target="_blank" rel="noopener">Message us</a></dd></div>
                <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
                <div><dt>Office</dt><dd><address>{site.address.map((l) => <span key={l}>{l}<br /></span>)}</address><a className="link-arrow sm" href={site.mapsUrl} target="_blank" rel="noopener">Get directions <Arrow /></a></dd></div>
                <div><dt>Hours</dt><dd>{site.hours}</dd></div>
              </dl>
            </div>
            <div className="form-card" data-rv="2"><ContactForm /></div>
          </div>
        </section>
      </main>

      {/* ================= CLOSING CTA + FOOTER (jamm's dark CTA) ================= */}
      <footer className="cta" aria-labelledby="cta-t">
        <div className="cta-art cta-art-l" aria-hidden="true">
          <div data-scroll="rot" data-from="50" data-to="0" data-end="0.72" data-trigger=".cta"><EnvelopeGuy /></div>
        </div>
        <div className="cta-art cta-art-r" aria-hidden="true">
          <div data-scroll="x" data-from="-100" data-to="0" data-end="0.72" data-trigger=".cta"><PhoneGuy /></div>
        </div>
        <div className="container cta-in">
          <h2 className="h2" id="cta-t">Let&apos;s keep every jewel covered</h2>
          <p className="p-lg">One call to a jewellery insurance specialist is all it takes. Honest advice, the right sections, and someone on your side when you claim.</p>
          <div className="btn-group">
            <Btn href={telLink} label="Call now" hover={site.phoneLabel} />
            <Btn variant="outline" href={`mailto:${site.email}`} label="Email us" hover="We reply fast" />
          </div>
          <p className="p-xs cta-tiny">Looking forward to keeping your stock safe 💎</p>
          <div className="foot">
            <Wordmark light />
            <nav aria-label="Footer">
              <a href="#cover">Cover</a><a href="#claims">Claims</a><a href="#claim-help">Claim help</a><a href="#about">About</a><a href="#faq">FAQ</a><a href="#contact">Contact</a>
              {site.social.map((s) => <a key={s.name} href={s.url} target="_blank" rel="noopener">{s.name}</a>)}
            </nav>
          </div>
          <p className="legal">© {new Date().getFullYear()} {site.legalName}. {site.domain} is owned by {site.owner}{site.gstin ? ` · GSTIN ${site.gstin}` : ""}. Insurance is subject to the terms, conditions and exclusions of the policy issued by the insurer.</p>
        </div>
      </footer>

      <a className="float-wa" href={waLink()} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp"><WhatsApp /></a>
      <Motion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
