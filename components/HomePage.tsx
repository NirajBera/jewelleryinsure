/* eslint-disable @next/next/no-img-element -- static export: plain <img> with explicit sizes */
/* The one-page site, in either language. app/(en)/page.tsx renders it at / and app/hi/page.tsx at /hi/.
   Every word comes from lib/content/<lang>.ts; numbers, photos, logos and illustrations from lib/site.ts.
   This is a server component: client components get only the strings they show. */
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { content } from "@/lib/i18n";
import { fill, langInfo, langs, type Lang } from "@/lib/lang";
import { chapterFourArt, chapterOneArt, chapterTwoArt, claims, img, partners, proof, resources, riskArt, sethjiTones, site, stats, telLink, waLink, yearsInTrade } from "@/lib/site";
import { Nav, Wordmark } from "./Nav";
import { Motion } from "./Motion";
import { Btn } from "./Btn";
import { Points } from "./Points";
import { RollingNumber } from "./RollingNumber";
import { Statements } from "./Statements";
import { Faq } from "./Faq";
import { ContactForm } from "./ContactForm";
import { PartnerLogo, PartnerMarquee } from "./PartnerLogo";
import { PolicySections } from "./PolicySections";
import { PolicyIcon } from "./PolicyIcons";
import { storyScenes } from "./StoryArt";
import { ReviewCheck } from "./ReviewCheck";
import { SecurityCheck } from "./SecurityCheck";
import { EnvelopeGuy, PhoneGuy } from "./Characters";
import { Arrow, BlobSpot, Diamond, Download, Play, Policy, WhatsApp, artIllus } from "./Illus";

/* Sets the words between *stars* in the theme's gold. */
const gold = (s: string) => s.split("*").map((w, i) => (i % 2 ? <b className="gold" key={i}>{w}</b> : w));

/* The two main insurers go in the top card; the others go in the logo row. */
const mainPartners = partners.filter((p) => p.main);
const otherPartners = partners.filter((p) => !p.main);

/* Title, description, social card and language links for the home page in one language. */
export function homeMetadata(lang: Lang): Metadata {
  const m = content[lang].meta;
  const path = langInfo[lang].path;
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: path,
      languages: { ...Object.fromEntries(langs.map((l) => [langInfo[l].html, langInfo[l].path])), "x-default": langInfo.en.path },
    },
    openGraph: {
      title: m.ogTitle,
      description: m.ogDescription,
      url: path,
      siteName: site.name,
      locale: langInfo[lang].og,
      alternateLocale: langs.filter((l) => l !== lang).map((l) => langInfo[l].og),
      type: "website",
      images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: m.ogAlt }],
    },
    twitter: { card: "summary_large_image", images: ["/images/og.jpg"] },
  };
}

export function HomePage({ lang }: { lang: Lang }) {
  const t = content[lang];
  const wa = waLink(t.ui.waText);
  const city = (c: string) => t.claims.cities[c] ?? c;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "InsuranceAgency",
    name: site.name,
    url: `https://${site.domain}${langInfo[lang].path}`,
    image: `https://${site.domain}/images/og.jpg`,
    telephone: site.phone,
    email: site.email,
    founder: site.owner,
    areaServed: "IN",
    knowsLanguage: langs.map((l) => langInfo[l].html),
    address: { "@type": "PostalAddress", streetAddress: site.address.slice(0, -1).map((l) => l.replace(/,$/, "")).join(", "), addressLocality: "Rajkot", addressRegion: "Gujarat", postalCode: "360001", addressCountry: "IN" },
    openingHours: "Mo-Sa 09:00-19:00",
  };

  return (
    <>
      <a className="skip" href="#main">{t.ui.skip}</a>
      <Nav lang={lang} ui={t.ui} />
      <main id="main">
        {/* ================= HERO: the promise on the left, Harsh's photo on the right ================= */}
        <section className="hero" id="top" aria-labelledby="hero-t" data-follow-area>
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1 className="h1" id="hero-t">
                <span className="ln"><span>{t.hero.line1}</span></span>
                <span className="ln ln-accent"><span>{t.hero.line2}</span></span>
              </h1>
              <p className="p-lg hero-sub">{t.hero.sub}</p>
              <div className="hero-btns">
                <Btn href="#contact" icon={<Arrow className="ico" />} label={t.hero.quote} hover={t.ui.itsFree} />
                <Btn variant="outline-accent" href={wa} target="_blank" rel="noopener" icon={<WhatsApp className="ico" />} label={t.hero.wa} hover={t.ui.opensWa} />
              </div>
            </div>
            <figure className="hero-photo">
              <div className="hero-frame" data-follow="drift" data-rot="0">
                <img src={img.harsh} alt={t.hero.photoAlt} width={640} height={640} fetchPriority="high" decoding="sync" />
              </div>
              <figcaption className="hero-tag">
                <Diamond />
                <span><b>{t.ui.agent}</b><small>{fill(t.hero.tag, { years: yearsInTrade })}</small></span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ================= NUMBERS: right under the hero. One panel: the client count, giant on gold, and three more
            figures beside it. The digits roll into place once and the gem behind the big one draws itself. ================= */}
        <section className="nums-sec" aria-label={t.stats.label}>
          <div className="container">
            <ul className="nums" data-rv>
              {stats.map((st, i) => (
                <li className={i ? "num" : "num num-big"} key={i} style={{ "--i": i } as CSSProperties}>
                  {i === 0 && (
                    <svg className="num-gem" viewBox="0 0 200 170" aria-hidden="true" focusable="false">
                      {["M50 5H150L195 60 100 165 5 60Z", "M5 60H195", "M50 5 70 60 100 5 130 60 150 5", "M70 60 100 165 130 60"].map((d) => <path key={d} d={d} pathLength={1} />)}
                    </svg>
                  )}
                  <span className="num-ico"><BlobSpot tone={st.tone} n={i} /><PolicyIcon id={st.icon} /></span>
                  <RollingNumber value={st.value} />
                  <div className="num-txt">
                    <p className="num-name">{t.stats.items[i].name}</p>
                    <p className="num-sub">{t.stats.items[i].sub}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= CHAPTER 1 (client storybook): why jewellers need specialist cover =================
            The heading and story side by side, then the eight places a jeweller's stock needs looking after. */}
        <section className="sec ch1-sec" id="chapter-1" aria-labelledby="ch1-t">
          <div className="container">
            <div className="ch1-top">
              <div className="ch1-head" data-rv>
                <p className="kicker"><Diamond />{t.chapter1.kicker}</p>
                <h2 className="h2" id="ch1-t">{t.chapter1.title}</h2>
              </div>
              <div className="ch1-copy" data-rv="2">
                <p className="p-lg">{t.chapter1.lead}</p>
                <p className="ch1-body">{t.chapter1.body}</p>
                <p className="ch-note"><span className="ch-note-ico"><Diamond /></span><span>{t.chapter1.note}</span></p>
              </div>
            </div>
            <p className="ch1-intro" data-rv>{t.chapter1.listIntro}</p>
            <ul className="ch1-grid">
              {chapterOneArt.map((a, i) => {
                const Art = artIllus[a.art];
                return (
                  <li className={`ch1-tile tone-${a.tone}`} key={i} data-rv={String((i % 4) + 1)}>
                    <Art className="ch1-art" />
                    <span className="ch1-txt"><span className="ch1-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><span className="ch1-name">{t.chapter1.items[i]}</span></span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ================= CHAPTER 2 (client storybook): one policy, many sections =================
            A light panel drawn as a tree: the one policy at the top, its five areas branching below
            (a vertical list on phones). The lines draw in when the panel scrolls into view. */}
        <section className="sec ch2-sec" id="chapter-2" aria-labelledby="ch2-t">
          <div className="container">
            <div className="center ch2-head">
              <p className="kicker" data-rv><Diamond />{t.chapter2.kicker}</p>
              <h2 className="h2" id="ch2-t" data-rv>{t.chapter2.title}</h2>
              <p className="p-lg ch2-lead" data-rv>{t.chapter2.lead}</p>
              <p className="ch2-body" data-rv>{t.chapter2.body}</p>
            </div>
            <div className="ch2-map" data-rv>
              <div className="ch2-hub">
                <span className="ch2-hub-art"><Policy /></span>
                <p className="ch2-hub-name">{t.chapter2.policy}</p>
              </div>
              <ul className="ch2-areas">
                {chapterTwoArt.map((a, i) => {
                  const Art = artIllus[a.art];
                  return (
                    <li className="ch2-area" key={a.art} style={{ "--i": i } as React.CSSProperties}>
                      <span className={`ch2-ico tone-${a.tone}`}><Art /></span>
                      <span className="ch2-name">{t.chapter2.areas[i]}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <p className="fine ch2-note" data-rv>{t.chapter2.note}</p>
          </div>
        </section>

        {/* ================= CHAPTER 3 (client brochure): the policy's 20 sections =================
            Heading beside the brochure's opening line, then the sections as cards in the "why" tones, four to a
            row on desktop. Each card's "Read details" opens a dialog with the brochure's text and video; under the
            cards, the brochure's Important Note (in English, as it prints it) and its translation notice. */}
        <section className="sec ch3-sec" id="chapter-3" aria-labelledby="ch3-t">
          <div className="container">
            <div className="ch3-top">
              <div className="ch3-head" data-rv>
                <p className="kicker"><Diamond />{t.chapter3.kicker}</p>
                <h2 className="h2" id="ch3-t">{t.chapter3.title}</h2>
              </div>
              <p className="p-lg ch3-lead" data-rv="2">{t.chapter3.lead}</p>
            </div>
            <PolicySections text={t.chapter3} />
            <p className="fine ch3-note" data-rv>
              <span lang="en"><b>{t.chapter3.noteTitle}:</b> {t.chapter3.note}</span> {t.chapter3.disclaimer}
            </p>
          </div>
        </section>

        {/* ================= SETHJI'S STORY (client "Royal" storybook) =================
            The storybook's five-panel cartoon as one row of cards: each scene on its tone, numbered, with the
            storybook's line under it. Tablets and phones swipe the same row sideways. */}
        <section className="sec sj-sec" id="sethji" aria-labelledby="sj-t">
          <div className="container">
            <h2 className="h2" id="sj-t" data-rv>{t.sethji.title}</h2>
            <ol className="sj-row">
              {storyScenes.map((Scene, i) => {
                const p = t.sethji.panels[i];
                return (
                  <li className="sj-card" key={i} data-rv={String(i + 1)}>
                    <div className={`sj-art tone-${sethjiTones[i]}`}>
                      <span className="sj-n" aria-hidden="true">{i + 1}</span>
                      <Scene />
                    </div>
                    <p className="sj-text">{p.label && <b>{p.label}: </b>}{p.text}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ================= RISKS (client storybook): "Important jewellery insurance risks" =================
            The heading beside a light panel listing the five, each with an icon on its tone. */}
        <section className="sec rk-sec" id="risks" aria-labelledby="rk-t">
          <div className="container rk-wrap">
            <h2 className="h2 rk-h" id="rk-t" data-rv>{t.risks.title}</h2>
            <ul className="rk-list" data-rv="2">
              {riskArt.map((a, i) => (
                <li className="rk-item" key={a.icon}>
                  <span className={`rk-ico tone-${a.tone}`}><PolicyIcon id={a.icon} /></span>
                  <p><b>{t.risks.items[i].label}:</b> {t.risks.items[i].text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= CHAPTER 4 (client storybook): who we protect =================
            In the style of the "why" grid, made compact: each kind of jewellery business is its icon on a colour
            blob (which turns on hover, with a twinkling spark) and its name beside it, four to a row. */}
        <section className="sec ch4-sec" id="chapter-4" aria-labelledby="ch4-t">
          <div className="container">
            <div className="ch4-head" data-rv>
              <p className="kicker"><Diamond />{t.chapter4.kicker}</p>
              <h2 className="h2" id="ch4-t">{t.chapter4.title}</h2>
            </div>
            <ul className="ch4-grid">
              {chapterFourArt.map((a, i) => (
                <li className="ch4-item" key={a.icon} data-rv={String((i % 4) + 1)} style={{ "--i": i } as React.CSSProperties}>
                  <span className="ch4-art"><BlobSpot tone={a.tone} n={i} className="ch4-blob" /><PolicyIcon id={a.icon} /></span>
                  <h3 className="ch4-name">{t.chapter4.items[i]}</h3>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= CHAPTER 5 (client storybook): the person behind the cover =================
            One light panel: the storybook's paragraph beside its "Since 2002" badge, drawn as a gold seal whose
            year counts up from 1950 when it comes into view, as in the storybook. */}
        <section className="sec ch5-sec" id="chapter-5" aria-labelledby="ch5-t">
          <div className="container">
            <div className="ch5-box" data-rv>
              <div className="ch5-copy">
                <p className="kicker"><Diamond />{t.chapter5.kicker}</p>
                <h2 className="h2" id="ch5-t">{t.chapter5.title}</h2>
                <p className="p-lg ch5-body">{t.chapter5.body}</p>
              </div>
              <p className="ch5-seal tone-gold">
                <span className="ch5-since">{t.chapter5.since}</span>
                <b data-count={site.since} data-count-from="1950" data-plain>{site.since}</b>
              </p>
            </div>
          </div>
        </section>

        {/* ================= CHAPTER 6 (client storybook): our insurance partners =================
            A light box like jamm's "Our friends & partners": the chapter's heading and line, then one line with the two main insurers
            fixed in a slim card and every other insurer looping beside it. Under them, the storybook's "Let's review
            your jewellery insurance": its nine questions to tick, and its button, which sends the ticked ones on
            WhatsApp. */}
        <section className="partners-sec" id="partners" aria-labelledby="partners-t">
          <div className="container">
            <div className="pt-box">
              <div className="pt-title">
                <p className="kicker"><Diamond />{t.partners.kicker}</p>
                <h2 className="h2" id="partners-t">{t.partners.title}</h2>
                <p className="p-lg pt-sub">{t.partners.sub}</p>
              </div>
              <div className="pt-line">
                <ul className="pt-well" aria-label={t.partners.mainLabel}>
                  {mainPartners.map((p) => (
                    <li className="pt-tile" key={p.id}><PartnerLogo p={p} /></li>
                  ))}
                </ul>
                <PartnerMarquee items={otherPartners} label={t.partners.moreLabel} />
              </div>
              <ReviewCheck text={t.review} opensWa={t.ui.opensWa} />
            </div>
          </div>
        </section>

        {/* ================= SECURITY CHECKLIST (client's own form): eight questions, a live score, a popup at 100% ================= */}
        <section className="sc-sec" id="checklist" aria-labelledby="sc-t">
          <div className="container">
            <div className="sc-head" data-rv>
              <p className="kicker"><Diamond />{t.security.kicker}</p>
              <h2 className="h2" id="sc-t">{t.security.title}</h2>
              <p className="p-lg">{t.security.sub}</p>
            </div>
            <SecurityCheck text={t.security} form={t.form} opensWa={t.ui.opensWa} />
          </div>
        </section>

        {/* ================= RESOURCE LIBRARY (client's site): chapter 3's cards, each opening its file or video in a new tab ================= */}
        <section className="rs-sec" id="resources" aria-labelledby="rs-t">
          <div className="container">
            <div className="sc-head" data-rv>
              <p className="kicker"><Diamond />{t.resources.kicker}</p>
              <h2 className="h2" id="rs-t">{t.resources.title}</h2>
              <p className="p-lg rs-sub">{t.resources.sub}</p>
            </div>
            <ul className="ch3-grid rs-grid">
              {resources.map((r, i) => {
                const it = t.resources.items[i];
                return (
                  <li className="ch3-card rs-card" key={r.doc} data-rv={String((i % 5) + 1)}>
                    <div className={`ch3-band tone-${r.tone}`}><PolicyIcon id={r.icon} /><span className="rs-type">{r.type}</span></div>
                    <div className="rs-txt">
                      <p className="rs-cat">{it.cat}</p>
                      <h3 className="ch3-name">{it.name}</h3>
                      <p className="rs-p">{it.text}</p>
                    </div>
                    <div className="rs-acts">
                      <a className="ch3-btn" href={r.doc} target="_blank" rel="noopener" aria-label={`${t.resources.doc}: ${it.name} (${t.resources.newTab})`}>{t.resources.doc}{r.type === "Excel" ? <Download /> : <Arrow className="rs-open" />}</a>
                      {r.video && <a className="ch3-btn rs-play" href={r.video} target="_blank" rel="noopener" aria-label={`${t.resources.video}: ${it.name} (${t.resources.newTab})`}><Play />{t.resources.video}</a>}
                    </div>
                  </li>
                );
              })}
              <li className="rs-help" data-rv="5">
                <h3 className="ch3-name">{t.resources.helpTitle}</h3>
                <p className="rs-p">{t.resources.helpText}</p>
                <Btn variant="small" href={waLink(t.resources.helpMsg)} target="_blank" rel="noopener" icon={<WhatsApp className="ico" />} label={t.resources.helpButton} hover={t.ui.opensWa} />
              </li>
            </ul>
          </div>
        </section>

        {/* ================= CLAIMS (jamm's portfolio strips) =================
            Two rows of three large claim photos, each photo shown once: the first three on top, the other three
            below. Each row is wider than the page, and as you scroll the top row slides left and the bottom row
            slides right, from one end to the other, while the bar under them fills in step. */}
        <section className="sec claims-sec" id="claims" aria-labelledby="claims-t">
          <div className="container">
            <h2 className="h2 claims-h" id="claims-t" data-rv>{t.claims.title}</h2>
            <p className="p-lg" data-rv>{t.claims.sub}</p>
          </div>
          <div className="strips">
            <div className="container">
              <div className="strips-in">
                {[claims.slice(0, 3), claims.slice(3)].map((row, r) => (
                  <div className="strip" key={r} suppressHydrationWarning data-scroll="xfit" data-from={r ? "1" : "0"} data-to={r ? "0" : "1"} data-start="0.15" data-end="0.85" data-trigger=".strips">
                    {row.map((c) => (
                      <figure className="strip-item" key={c.img}>
                        <img src={c.img} alt={fill(t.claims.alt, { name: c.name, city: city(c.city) })} width={480} height={323} loading="lazy" decoding="sync" />
                        <figcaption><Diamond />{fill(t.claims.caption, { name: c.name, city: city(c.city) })}</figcaption>
                      </figure>
                    ))}
                  </div>
                ))}
              </div>
              <div className="strip-meta">
                <div className="bar-wrap"><div className="bar" suppressHydrationWarning data-scroll="w" data-from="10" data-to="100" data-start="0.15" data-end="0.85" data-trigger=".strips" /></div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= ABOUT ================= */}
        <section className="sec about-sec" id="about" aria-labelledby="about-t">
          <div className="container about">
            <div className="about-pics" data-rv>
              <figure className="about-main"><img src={img.harsh} alt={t.about.mainAlt} width={640} height={640} loading="lazy" decoding="sync" /></figure>
              <figure className="about-sub"><img src={img.gold} alt={t.about.subAlt} width={879} height={867} loading="lazy" decoding="sync" /></figure>
              <p className="about-sticker"><b>{t.ui.agent}</b><span>{t.about.role}</span></p>
            </div>
            <div className="about-txt" data-rv="2">
              <p className="kicker"><Diamond />{t.about.kicker}</p>
              <h2 className="h2" id="about-t">{t.about.title}</h2>
              {t.about.body.map((s, i) => <p className={i ? "about-p" : "p-lg"} key={i}>{gold(s)}</p>)}
              <Points items={t.about.points} label={t.about.pointsLabel} />
              <div className="about-cta">
                <Btn href="#contact" label={t.about.talk} hover={t.ui.itsFree} />
                <a className="link-arrow" href={telLink}>{site.phoneLabel} <Arrow /></a>
              </div>
            </div>
          </div>
          <ul className="container proof" aria-label={t.about.proofLabel}>
            {proof.map((p, i) => (
              <li className={`proof-card tone-${p.tone}`} key={p.icon} data-rv={String(i + 1)}>
                <div className="proof-txt">
                  <p className="proof-name">{t.about.proof[i].name}</p>
                  <p className="proof-sub">{t.about.proof[i].sub}</p>
                </div>
                <p className="proof-num"><b><span data-count={p.value}>{p.value.toLocaleString("en-IN")}</span>{p.suffix}</b>{p.years && <> {t.about.years}</>}</p>
                <PolicyIcon id={p.icon} />
              </li>
            ))}
          </ul>
        </section>

        {/* ================= STATEMENTS (jamm's quote slider) ================= */}
        <section className="sec quote-sec" aria-label={t.statements.label}>
          <div className="container"><Statements text={t.statements} /></div>
        </section>

        {/* ================= FAQ ================= */}
        <section className="sec faq-sec" id="faq" aria-labelledby="faq-t">
          <div className="container faq-wrap">
            <h2 className="h2" id="faq-t" data-rv>{t.faq.title}</h2>
            <Faq items={t.faq.items} />
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <section className="sec contact-sec" id="contact" aria-labelledby="contact-t">
          <div className="container contact">
            <div className="contact-txt" data-rv>
              <p className="kicker"><Diamond />{t.contact.kicker}</p>
              <h2 className="h2" id="contact-t">{t.contact.title}</h2>
              <p className="p-lg">{t.contact.body}</p>
              <div className="ct-card">
                <dl className="details">
                  <div><dt><span className="ct-ico"><BlobSpot tone="sage" n={0} /><PolicyIcon id="phone" /></span>{t.contact.call}</dt><dd className="tels"><a href={telLink}>{site.phoneLabel}</a>{site.morePhones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>)}</dd></div>
                  <div><dt><span className="ct-ico"><BlobSpot tone="champagne" n={1} /><PolicyIcon id="pin" /></span>{t.contact.office}</dt><dd><address>{site.address.join(" ")}</address><a className="link-arrow sm" href={site.mapsUrl} target="_blank" rel="noopener">{t.contact.directions} <Arrow /></a></dd></div>
                  <div><dt><span className="ct-ico"><BlobSpot tone="emerald" n={2} /><PolicyIcon id="mail" /></span>{t.contact.email}</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
                  <div><dt><span className="ct-ico"><BlobSpot tone="stone" n={3} /><PolicyIcon id="clock" /></span>{t.contact.hours}</dt><dd>{t.ui.hours}</dd></div>
                </dl>
              </div>
              <iframe className="map" src={site.mapEmbed} title={t.contact.map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            </div>
            <div className="form-card" data-rv="2">
              <ContactForm text={t.form} opensWa={t.ui.opensWa} />
            </div>
          </div>
        </section>
      </main>

      {/* ================= CLOSING CTA + FOOTER (jamm's dark CTA) ================= */}
      <footer className="cta on-dark" aria-labelledby="cta-t">
        <div className="cta-art cta-art-l" aria-hidden="true">
          <div suppressHydrationWarning data-scroll="rot" data-from="50" data-to="0" data-end="0.72" data-trigger=".cta"><EnvelopeGuy /></div>
        </div>
        <div className="cta-art cta-art-r" aria-hidden="true">
          <div suppressHydrationWarning data-scroll="x" data-from="-100" data-to="0" data-end="0.72" data-trigger=".cta"><PhoneGuy /></div>
        </div>
        <div className="container cta-in">
          <h2 className="h2" id="cta-t">{t.cta.title}</h2>
          <p className="p-lg">{t.cta.body}</p>
          <div className="btn-group">
            <Btn href={telLink} label={t.cta.call} hover={site.phoneLabel} />
            <Btn variant="outline" href={`mailto:${site.email}`} label={t.cta.email} hover={t.cta.emailHover} />
          </div>
          <p className="p-xs cta-tiny">{t.cta.tiny} <Diamond className="cta-gem" /></p>
          <div className="foot">
            <Wordmark light label={t.ui.toTop} />
            <nav aria-label={t.ui.footerNav}>
              <a href="#chapter-3">{t.ui.nav.cover}</a><a href="#claims">{t.ui.nav.claims}</a><a href="#about">{t.ui.nav.about}</a><a href="#faq">{t.ui.nav.faq}</a><a href="#contact">{t.ui.nav.contact}</a>
              {site.social.map((s) => <a key={s.name} href={s.url} target="_blank" rel="noopener">{s.name}</a>)}
            </nav>
          </div>
          <p className="legal">
            {fill(t.cta.legal, {
              year: new Date().getFullYear(),
              legalName: site.legalName,
              domain: site.domain,
              owner: site.owner,
              gstin: site.gstin ? fill(t.cta.gstin, { gstin: site.gstin }) : "",
            })}
          </p>
        </div>
      </footer>

      <a className="float-wa" href={wa} target="_blank" rel="noopener" aria-label={t.ui.floatWa}><WhatsApp /></a>
      <Motion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
