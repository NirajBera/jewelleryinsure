/* Living reference for the Jewellery Insure design system. Everything here is rendered from
   lib/tokens.ts and the real site components, so it always matches the site. Not linked from the
   site and not indexed. */
import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import {
  brand, green, gold, color, tone, illus, font, fontDeva, hindi, typeScale, space, layout, radius, shadow, motion, z, breakpoint, contrast, cssLen,
} from "@/lib/tokens";
import { Btn } from "@/components/Btn";
import { LangSwitch, Wordmark } from "@/components/Nav";
import { RollingNumber } from "@/components/RollingNumber";
import { RingBuddy, GoldBar, ShieldGuy, EnvelopeGuy, PhoneGuy } from "@/components/Characters";
import { Arrow, Check, Chevron, Cross, Diamond, WhatsApp, artIllus, coverIllus, stepIllus, whyIllus } from "@/components/Illus";
import { PartnerLogo, PartnerMarquee } from "@/components/PartnerLogo";
import { chapterOneArt, covers, img, partners, stats, steps, why, yearsInTrade } from "@/lib/site";
import { en } from "@/lib/content/en";
import { hi } from "@/lib/content/hi";
import { fill } from "@/lib/lang";
import s from "./ds.module.css";

export const metadata: Metadata = {
  title: "Design system | Jewellery Insure",
  robots: { index: false, follow: false },
};

const kebab = (k: string) => k.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());

/* Which background each text colour is meant for, so the page can show its real contrast. */
const textPairs: [keyof typeof color, keyof typeof color, string][] = [
  ["text", "canvas", "Headings and body text"],
  ["textSoft", "canvas", "Long answers"],
  ["textMuted", "surface", "Secondary text on cards"],
  ["textAccent", "canvas", "Gold text: kickers, links, step numbers"],
  ["textAccentLarge", "canvas", "Gold display text: the hero's second line (large text only)"],
  ["textFaint", "canvas", "Placeholders, inactive dots (decorative)"],
  ["onAccent", "accent", "Text on gold buttons"],
  ["textInverse", "inverse", "Text on dark green"],
  ["textInverseMuted", "inverse", "Secondary text on dark green"],
  ["accentOnInverse", "inverse", "Gold text and hovers on dark green"],
];
const surfaceRoles: [keyof typeof color, string][] = [
  ["canvas", "Page background"],
  ["surface", "Cards and panels"],
  ["sunk", "Image wells, tracks"],
  ["field", "Form inputs"],
  ["inverse", "Dark sections"],
  ["inverseDeep", "Tracks on dark"],
  ["accent", "Buttons, highlights"],
  ["accentSoft", "Text selection"],
  ["line", "Dividers"],
  ["lineStrong", "Chip borders"],
  ["lineInverse", "Dividers on dark"],
  ["positive", "Illustration emerald"],
  ["danger", "Form errors only"],
  ["focus", "Focus outline"],
];

function Grade({ ratio }: { ratio: number }) {
  const g = ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : ratio >= 3 ? "AA large" : "Decorative";
  return <span className={`${s.grade} ${ratio >= 4.5 ? s.pass : s.soft}`}>{ratio.toFixed(1)}:1 · {g}</span>;
}

function Section({ id, title, intro, children }: { id: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className={s.section}>
      <h2 className={s.h}>{title}</h2>
      {intro && <p className={s.intro}>{intro}</p>}
      {children}
    </section>
  );
}

const typeVars = (role: string): CSSProperties => ({
  font: `var(--fw-${role}) var(--fs-${role})/var(--lh-${role}) var(--ff-${role})`,
  letterSpacing: `var(--ls-${role})`,
  textTransform: `var(--tt-${role})` as CSSProperties["textTransform"],
});

const nav = [
  ["start", "How it works"], ["brand", "Brand"], ["scales", "Scales"], ["semantic", "Semantic colours"], ["tones", "Tones"],
  ["type", "Typography"], ["space", "Spacing & layout"], ["radius", "Radius"], ["elevation", "Elevation"], ["motion", "Motion"],
  ["components", "Components"], ["characters", "Characters"], ["illustrations", "Illustrations"], ["rules", "Rules"],
];

export default function DesignSystem() {
  return (
    <div className={s.page}>
      <header className={s.top}>
        <div className={s.topIn}>
          <Wordmark label={en.ui.toTop} />
          <span className={s.badge}>Design system</span>
        </div>
      </header>

      <div className={s.layout}>
        <nav className={s.side} aria-label="Sections">
          {nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>

        <main className={s.main}>
          <div className={s.hero}>
            <p className="kicker"><Diamond /> Green &amp; gold</p>
            <h1 className={s.title}>One file styles the whole site.</h1>
            <p className="p-lg">
              Every colour, font, type size, space, radius, shadow and animation value comes from <code>lib/tokens.ts</code>.
              The CSS, the characters, the illustrations and the favicon all read from it.
            </p>
          </div>

          {/* ---------- how it works ---------- */}
          <Section id="start" title="How it works">
            <ol className={s.steps}>
              <li><b>Recolour the site:</b> change the three <code>brand</code> colours. All tints, shades and roles are mixed from them, and text colours re-pick themselves to stay readable (WCAG AA).</li>
              <li><b>Change a role:</b> edit <code>color</code> (for example, make buttons green by pointing <code>accent</code> at a green step).</li>
              <li><b>Change type:</b> edit <code>typeScale</code>. Each role lists its size at desktop, 991, 767 and 479px.</li>
              <li><b>Change a font:</b> install it, swap the import in <code>app/root-shell.tsx</code> and the family in <code>font</code>.</li>
              <li><b>Change words:</b> every word lives in <code>lib/content/en.ts</code> (English, at /) and <code>lib/content/hi.ts</code> (Hindi, at /hi/). Both files have the same keys.</li>
              <li><b>Spacing, radius, shadow, motion:</b> edit <code>space</code>, <code>radius</code>, <code>shadow</code> and <code>motion</code>.</li>
            </ol>
            <p className={s.note}>
              In CSS, use the custom properties (<code>var(--c-text)</code>, <code>var(--fs-section)</code>, <code>var(--s-8)</code>…). In components,
              import from <code>@/lib/tokens</code>. Never write a hex colour anywhere else.
            </p>
          </Section>

          {/* ---------- brand ---------- */}
          <Section id="brand" title="Brand colours" intro="The only three hand-picked colours. Everything else derives from these.">
            <div className={s.brand}>
              {Object.entries(brand).map(([name, hex]) => (
                <div key={name} className={s.brandSw} style={{ background: hex, color: contrast(hex, color.text) > contrast(hex, color.textInverse) ? color.text : color.textInverse }}>
                  <b>{name}</b>
                  <span>{hex}</span>
                  <code>brand.{name}</code>
                </div>
              ))}
            </div>
          </Section>

          {/* ---------- scales ---------- */}
          <Section id="scales" title="Scales" intro="Built in OKLCH from the brand colours: tints keep their richness, shades stay green and gold instead of going black. Available in CSS as --green-500, --gold-300 and so on.">
            {([["green", green], ["gold", gold]] as const).map(([name, sc]) => (
              <div key={name} className={s.scale}>
                <h3 className={s.h3}>{name}</h3>
                <div className={s.scaleRow}>
                  {Object.entries(sc).map(([step, hex]) => (
                    <div key={step} className={s.scaleSw}>
                      <span style={{ background: hex }} />
                      <b>{step}</b>
                      <code>{hex}</code>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </Section>

          {/* ---------- semantic ---------- */}
          <Section id="semantic" title="Semantic colours" intro="What components use. Text colours show their real contrast against the background they're meant for.">
            <h3 className={s.h3}>Text</h3>
            <div className={s.pairs}>
              {textPairs.map(([fg, bg, use]) => (
                <div key={fg} className={s.pair} style={{ background: color[bg], color: color[fg] }}>
                  <span className={s.pairAa}>Aa</span>
                  <div>
                    <code>--c-{kebab(fg)}</code>
                    <small>{use}</small>
                    <small>{color[fg]} on {kebab(bg)}</small>
                  </div>
                  <Grade ratio={contrast(color[fg], color[bg])} />
                </div>
              ))}
            </div>
            <h3 className={s.h3}>Surfaces, lines and states</h3>
            <div className={s.chips}>
              {surfaceRoles.map(([k, use]) => (
                <div key={k} className={s.chip}>
                  <span style={{ background: color[k] }} />
                  <div><code>--c-{kebab(k)}</code><small>{use} · {color[k]}</small></div>
                </div>
              ))}
            </div>
          </Section>

          {/* ---------- tones ---------- */}
          <Section id="tones" title="Tones" intro="Tile and blob colours for covers, steps and the “why” grid. Classes .tone-gold, .tone-emerald… or tone in lib/site.ts data.">
            <div className={s.tones}>
              {Object.entries(tone).map(([name, hex]) => (
                <div key={name} className={`tile tone-${name} ${s.toneTile}`}>
                  <b>{name}</b><code>{hex}</code>
                </div>
              ))}
            </div>
            <h3 className={s.h3}>Illustration palette</h3>
            <div className={s.chips}>
              {Object.entries(illus).map(([k, hex]) => (
                <div key={k} className={s.chip}>
                  <span style={{ background: hex }} />
                  <div><code>illus.{k}</code><small>{hex}</small></div>
                </div>
              ))}
            </div>
          </Section>

          {/* ---------- type ---------- */}
          <Section id="type" title="Typography" intro="Two families. Sizes change at each breakpoint through the tokens, so resize the window to see this page follow.">
            <div className={s.fonts}>
              {Object.entries(font).map(([k, fam]) => (
                <div key={k} className={s.font} style={{ fontFamily: fam }}>
                  <span className={s.fontAa}>Aa</span>
                  <div>
                    <b>{k === "display" ? "Gabarito" : "Instrument Sans"}</b>
                    <small>--font-{k} · {k === "display" ? "headings, labels, buttons" : "body text"}</small>
                    <p>ABCDEFGHIJKLM nopqrstuvwxyz 0123456789 ₹</p>
                  </div>
                </div>
              ))}
              <div className={s.font} style={{ fontFamily: `${fontDeva}, sans-serif` }} lang="hi">
                <span className={s.fontAa}>अ</span>
                <div>
                  <b>Noto Sans Devanagari</b>
                  <small>Hindi page only, after the brand fonts · line heights from <code>hindi.leading</code>, no letter spacing</small>
                  <p style={{ lineHeight: hindi.leading.body }}>{hi.hero.line1} {hi.hero.line2} {hi.chapter1.title}</p>
                </div>
              </div>
            </div>
            <div className={s.typeList}>
              {Object.entries(typeScale).map(([role, r]) => (
                <div key={role} className={s.typeRow}>
                  <div className={s.typeMeta}>
                    <code>{role}</code>
                    <small>{r.use}</small>
                    <small title={r.size.map(cssLen).join("  |  ")}>{r.size.map((v) => (typeof v === "number" ? `${v}px` : "fluid")).join(" / ")} · {r.weight} · {r.leading} · {cssLen(r.tracking[0])}</small>
                  </div>
                  <div className={s.typeSample} style={typeVars(role)}>
                    {role === "stat" ? "12,000" : role === "label" || role === "nav" || role === "button" ? "Jewellers Block" : "Jewellery insurance, kept simple"}
                  </div>
                </div>
              ))}
            </div>
            <p className={s.note}>Sizes are desktop / ≤{breakpoint.md} / ≤{breakpoint.sm} / ≤{breakpoint.xs}px. In CSS: <code>font: var(--fw-card) var(--fs-card)/var(--lh-card) var(--ff-card)</code> plus <code>letter-spacing: var(--ls-card)</code>.</p>
          </Section>

          {/* ---------- space + layout ---------- */}
          <Section id="space" title="Spacing & layout">
            <div className={s.spaces}>
              {Object.entries(space).map(([k, v]) => (
                <div key={k} className={s.space}>
                  <code>--s-{k}</code>
                  <span style={{ width: v }} />
                  <small>{v}px</small>
                </div>
              ))}
            </div>
            <div className={s.kv}>
              <div><code>--container</code><span>{layout.container}px max width</span></div>
              <div><code>--gutter</code><span>{layout.gutter}px side padding</span></div>
              <div><code>--section-y</code><span>{layout.sectionY.join(" / ")}px section padding</span></div>
              <div><code>--nav-h</code><span>{layout.navH.join(" / ")}px nav height</span></div>
              <div><code>breakpoints</code><span>{Object.values(breakpoint).join(", ")}px (max-width)</span></div>
              <div><code>--z-*</code><span>{Object.entries(z).map(([k, v]) => `${k} ${v}`).join(" · ")}</span></div>
            </div>
          </Section>

          {/* ---------- radius ---------- */}
          <Section id="radius" title="Radius">
            <div className={s.radii}>
              {Object.entries(radius).map(([k, v]) => (
                <div key={k} className={s.radius}>
                  <span style={{ borderRadius: v }} />
                  <code>--r-{k}</code><small>{v}px</small>
                </div>
              ))}
            </div>
          </Section>

          {/* ---------- elevation ---------- */}
          <Section id="elevation" title="Elevation">
            <div className={s.radii}>
              {Object.entries(shadow).map(([k, v]) => (
                <div key={k} className={s.shadow}>
                  <span style={{ boxShadow: v, background: k === "glow" ? color.accent : color.surface }} />
                  <code>--shadow-{k}</code>
                </div>
              ))}
            </div>
          </Section>

          {/* ---------- motion ---------- */}
          <Section id="motion" title="Motion" intro="jamm's curves. Hover a track to see each easing.">
            <div className={s.eases}>
              {Object.entries(motion.ease).map(([k, v]) => (
                <div key={k} className={s.ease} style={{ "--e": v } as CSSProperties}>
                  <div className={s.easeTrack}><i /></div>
                  <code>--ease-{kebab(k)}</code><small>{v}</small>
                </div>
              ))}
            </div>
            <div className={s.kv}>
              {Object.entries(motion.duration).map(([k, v]) => <div key={k}><code>--dur-{k}</code><span>{v}ms</span></div>)}
              <div><code>--marquee-per-logo</code><span>{motion.marquee}s per logo for one lap of the partner row (pauses on hover)</span></div>
              <div><code>js.lenisLerp</code><span>{motion.js.lenisLerp} smooth-scroll weight</span></div>
              <div><code>js.magnet</code><span>{motion.js.magnet}px button lean</span></div>
              <div><code>js.follow</code><span>±{motion.js.follow.x}px × ±{motion.js.follow.y}px cover card, lerp {motion.js.follow.lerp}</span></div>
              <div><code>js.drift</code><span>±{motion.js.drift.x}px × ±{motion.js.drift.y}px hero photo lean, same lerp</span></div>
              <div><code>js.rubber</code><span>scale({motion.js.rubber.scaleX}, {motion.js.rubber.scaleY}) {motion.js.rubber.squashMs}ms, settle {motion.js.rubber.settleMs}ms</span></div>
              <div><code>js.countMs</code><span>{motion.js.countMs}ms stat count-up</span></div>
            </div>
          </Section>

          {/* ---------- components ---------- */}
          <Section id="components" title="Components" intro="The real site classes. Hover the buttons for the label roll.">
            <h3 className={s.h3}>Buttons</h3>
            <div className={s.row}>
              <Btn href="#components" label="Primary" hover="Gold → green" />
              <Btn href="#components" variant="outline" label="Outline" hover="Fills green" />
              <Btn href="#components" variant="outline-accent" label="Outline accent" hover="Fills gold" />
              <Btn href="#components" variant="dark" label="Dark" hover="Turns gold" />
              <Btn href="#components" variant="small" label="Small" hover="Talk to Harsh" />
            </div>
            <div className={`${s.row} ${s.dark} on-dark`}>
              <Btn href="#components" label="Primary on dark" hover="Turns light" />
              <Btn href="#components" variant="outline" label="Outline on dark" hover="Turns light" />
              <span className={s.darkNote}>Wrap dark panels in <code>.on-dark</code> so hovers stay visible.</span>
            </div>

            <h3 className={s.h3}>Text pieces</h3>
            <div className={s.row}>
              <span className="kicker"><Diamond /> Kicker label</span>
              <a className="link-arrow" href="#components">Link with arrow <Arrow /></a>
              <span className="muted">Muted text</span>
              <span className="fine">Fine print</span>
            </div>

            <h3 className={s.h3}>Chips, picks and fields</h3>
            <ul className="chips">
              <li>Jewellery insurance service</li><li>Business planning</li><li>Customer support</li>
            </ul>
            <div className={s.formDemo}>
              <div className="picks">
                <label><input type="checkbox" defaultChecked /><span>Showroom Stock</span></label>
                <label><input type="checkbox" /><span>Courier Insurance</span></label>
                <label><input type="checkbox" /><span>Cash in Transit</span></label>
              </div>
              <div className="f">
                <label htmlFor="ds-name">Your name</label>
                <input id="ds-name" placeholder="Placeholder text" />
              </div>
              <div className="f">
                <label htmlFor="ds-phone">Phone</label>
                <input id="ds-phone" aria-invalid="true" defaultValue="98" />
                <span className="err">Please enter a 10-digit mobile number.</span>
              </div>
            </div>

            <h3 className={s.h3}>Tiles and cards</h3>
            <div className={s.tiles}>
              {covers.slice(0, 4).map((c) => {
                const Art = coverIllus[c.id];
                return (
                  <div key={c.id} className={`tile tone-${c.tone} ${s.tile}`}>
                    <Art className="tile-art" />
                    <span className="tile-name">{en.covers[c.id].name}</span>
                  </div>
                );
              })}
            </div>
            <div className="cards" style={{ marginTop: "var(--s-6)" }}>
              {steps.slice(0, 2).map((st, i) => {
                const Art = stepIllus[st.illus];
                return (
                  <article key={st.n} className="card">
                    <Art className="card-art" />
                    <p className="card-n">{en.steps.label} {st.n}</p>
                    <h3 className="h3">{en.steps.items[i].title}</h3>
                    <p className="muted">{en.steps.items[i].text}</p>
                  </article>
                );
              })}
              <div className={`card ${s.statCard}`}>
                <div><RollingNumber value={stats[2].value} /><p className="num-name">{en.stats.items[2].name}</p><p className="num-sub">{en.stats.items[2].sub}</p></div>
              </div>
            </div>

            <h3 className={s.h3}>Cover rows</h3>
            <div className="svc-list" style={{ marginTop: 0 }}>
              <div className="svc"><div className="svc-head"><span className="svc-h">Showroom</span><span className="svc-tag">Showroom Stock</span><span className="svc-plus" /></div></div>
              <div className="svc open"><div className="svc-head"><span className="svc-h">Courier</span><span className="svc-tag">Open / hover</span><span className="svc-plus" /></div></div>
            </div>

            <h3 className={s.h3}>Dark panel: tabs, list, comparison marks</h3>
            <div className={`help-card on-dark ${s.panel}`}>
              <div className="tabs" role="tablist" aria-label="Example tabs">
                <span className="tabs-knob" style={{ width: "calc((100% - 8px) / 3)" }} />
                <button type="button" role="tab" aria-selected="true">Burglary</button>
                <button type="button" role="tab" aria-selected="false">In transit</button>
                <button type="button" role="tab" aria-selected="false">Staff fraud</button>
              </div>
              <div className="help-cols">
                <div><h3>Do this now</h3><ol><li>Call us first</li><li>Inform the police</li></ol></div>
                <div><h3>Keep these papers</h3><ul><li>FIR copy</li><li>Stock register</li></ul></div>
              </div>
              <div className={s.row} style={{ justifyContent: "center", marginTop: "var(--s-7)" }}>
                <span className="dot yes"><Check /></span><span className={s.darkNote}>Yes</span>
                <span className="dot no"><Cross /></span><span className={s.darkNote}>No</span>
              </div>
            </div>

            <h3 className={s.h3}>FAQ item</h3>
            <div className="faq-list" style={{ marginTop: 0 }}>
              <div className="faq-item open">
                <h3><span className="faq-q"><span>What is a Jewellers Block Policy?</span><Chevron className="faq-ico" /></span></h3>
                <div className="faq-a"><div><p>A single insurance policy made for jewellers, covering stock in the showroom and outside it.</p></div></div>
              </div>
            </div>

            <h3 className={s.h3}>Photo frame and name tag (hero)</h3>
            <figure className="hero-photo" style={{ width: 300, marginLeft: "var(--s-7)", justifySelf: "start" }}>
              <div className="hero-frame"><img src={img.harsh} alt="" width={640} height={640} loading="lazy" decoding="async" /></div>
              <figcaption className="hero-tag"><Diamond /><span><b>{en.ui.agent}</b><small>{fill(en.hero.tag, { years: yearsInTrade })}</small></span></figcaption>
            </figure>

            <h3 className={s.h3}>Partners box</h3>
            <div className="pt-box">
              <div className="pt-title">
                <p className="kicker"><Diamond /> Chapter 6</p>
                <p className="h2">Our insurance partners</p>
                <p className="p-lg pt-sub">The two main insurers stay still in the grey card; the rest loop beside them. Hover to pause.</p>
              </div>
              <div className="pt-line">
                <ul className="pt-well" aria-label="Main partners">
                  {partners.filter((p) => p.main).map((p) => (
                    <li key={p.id} className="pt-tile"><PartnerLogo p={p} /></li>
                  ))}
                </ul>
                <PartnerMarquee items={partners.filter((p) => !p.main)} label="Other partners" />
              </div>
            </div>

            <h3 className={s.h3}>Chapter pieces (storybook chapters 1 and 2)</h3>
            <p className="ch-note" style={{ maxWidth: 640 }}><span className="ch-note-ico"><Diamond /></span><span>{en.chapter1.note}</span></p>
            <ul className={`ch1-grid ${s.chDemo}`}>
              {chapterOneArt.slice(0, 4).map((a, i) => {
                const Art = artIllus[a.art];
                return (
                  <li key={i} className={`ch1-tile tone-${a.tone}`}>
                    <Art className="ch1-art" />
                    <span className="ch1-txt"><span className="ch1-n">{String(i + 1).padStart(2, "0")}</span><span className="ch1-name">{en.chapter1.items[i]}</span></span>
                  </li>
                );
              })}
            </ul>

            <h3 className={s.h3}>Language switch</h3>
            <div className={s.row}>
              <LangSwitch lang="en" label={en.ui.lang} />
              <span className="fine">In the nav bar at every size. The other language is a plain link to / or /hi/. A click slides the knob across and opens the other page at the same spot.</span>
            </div>

            <h3 className={s.h3}>Brand marks</h3>
            <div className={s.row}>
              <Wordmark label={en.ui.toTop} />
              <span className={`${s.dark} ${s.markDark}`}><Wordmark light label={en.ui.toTop} /></span>
              <span className={s.waDemo}><WhatsApp /></span>
            </div>
          </Section>

          {/* ---------- characters ---------- */}
          <Section id="characters" title="Characters" intro="Original SVG mascots with idle loops. They draw with the illustration palette.">
            <div className={s.chars}>
              <div><RingBuddy /><small>RingBuddy · spare</small></div>
              <div><GoldBar /><small>GoldBar · spare</small></div>
              <div><ShieldGuy /><small>ShieldGuy · claim help</small></div>
              <div className={s.dark}><EnvelopeGuy /><small>EnvelopeGuy · closing</small></div>
              <div className={s.dark}><PhoneGuy /><small>PhoneGuy · closing</small></div>
            </div>
          </Section>

          {/* ---------- illustrations ---------- */}
          <Section id="illustrations" title="Illustrations" intro="Spot illustrations on a 200 × 200 grid with a tone blob behind.">
            <div className={s.illus}>
              {why.map((w) => {
                const Art = whyIllus[w.illus];
                return <div key={w.illus}><Art tone={w.tone} blob={why.indexOf(w)} /><small>{w.illus} · {w.tone}</small></div>;
              })}
              {covers.map((c) => {
                const Art = coverIllus[c.id];
                return <div key={c.id}><Art /><small>{c.id}</small></div>;
              })}
            </div>
          </Section>

          {/* ---------- rules ---------- */}
          <Section id="rules" title="Rules">
            <ul className={s.rules}>
              <li>Gold is for buttons, highlights and fills. For gold <em>text</em> on light backgrounds use <code>--c-text-accent</code>, which is darkened to stay readable. Only display-size text (like the hero&apos;s second line) may use the brighter <code>--c-text-accent-large</code>.</li>
              <li>Text on gold is always <code>--c-on-accent</code> (dark green), never white.</li>
              <li>Partner logos are single-colour masks drawn in <code>currentColor</code>, so they always take the theme&apos;s colours (soft green in the row, dark green on hover and in the grey card). Never use the insurers&apos; original colour files. Make new masks with <code>scripts/partner-logos.mjs</code> and list them in <code>partners</code> in <code>lib/site.ts</code>.</li>
              <li>Dark sections use <code>--c-inverse</code> and the <code>.on-dark</code> class.</li>
              <li>One gold primary button per view. Secondary actions use outline buttons.</li>
              <li>Blush is only for character cheeks and tongues; red (<code>--c-danger</code>) is only for form errors.</li>
              <li>New sizes go into the type scale or the spacing scale, not straight into a component.</li>
              <li>Breakpoints in CSS use the same numbers as <code>breakpoint</code> in the tokens: 1279, 991, 767, 479.</li>
              <li>No words in components. Text goes in <code>lib/content/en.ts</code> and <code>hi.ts</code>; TypeScript stops the build if one language is missing a key.</li>
              <li>Hindi text never gets letter spacing or tight line height: the Hindi page sets every <code>--ls-*</code> to 0 and raises <code>--lh-*</code> (<code>hindi</code> in the tokens). Write new rules with the type tokens, not fixed numbers, so they follow.</li>
            </ul>
          </Section>
        </main>
      </div>
    </div>
  );
}
