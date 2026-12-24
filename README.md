# Jewellery Insure: one-page site

Next.js 16 (App Router, TypeScript), exported as a static site. No backend, no database, no tracking.
The look and motion follow jamm.co, the reference the client chose:
- **Colours:** cream `#F0ECE0`, ink `#353148`, pink `#EE4D87`, tan `#CBC7C2`.
- **Type:** Gabarito for display, the closest free match to jamm's paid Ginkatrial. Instrument Sans for body text, which is the font jamm uses.
- **Layout and breakpoints:** jamm's own spacing and breakpoints (991, 767 and 479px), measured from its stylesheet.

## Run it
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the finished static site to /out
npm run typecheck  # tsc --noEmit (Next 16 removed `next lint`)
```
To go live, upload the contents of `/out` to the web root of jewelleryinsure.com, for example `public_html` on cPanel or Hostinger, replacing the old WordPress files. Back up the old site first.

## Images
All the photos come from the current site. They are cropped, framed and converted to WebP in `public/images/`, which brings them from about 4.5 MB down to 400 KB.

| File | Where it shows | Original |
|---|---|---|
| `harsh-vora.webp` | About section | `slide-01.png` |
| `gold-insurers.webp` | Showcase columns, about collage | `about-img.png` |
| `claim-1.webp` … `claim-6.webp` | Claims paid strip: DSA, M. R. Parmar, Vinayak, PC Patel, Aditya Ornament, S. R. Patel | `ins1.png` … `ins6.png` |
| `banner.webp`, `og.jpg` | `og.jpg` is the link preview for WhatsApp and social sharing | home banner |
| `jewellery-insure-logo.png` | Kept for reference; the site uses a text wordmark | old logo |

The characters (ring, gold bar, shield, envelope and phone) and every illustration are original SVGs in `components/Characters.tsx` and `components/Illus.tsx`, so there are no licensing questions.

## Edit content
Nearly all the text is in `lib/site.ts`:
- contact details: phone, WhatsApp, email, address and hours
- the stats (17 years, 5,700 jewellers, 1,000+ in Uttar Pradesh, 578+ claims)
- the six covers, the "whole lot more" list and the claim-help tabs
- the comparison table, the statements slider and the FAQs

GSTIN and social links have empty slots in the same file.

## Page order
1. Hero with animated characters
2. Showcase box (photo and cover-tile columns) with stat counters
3. Three steps
4. The six covers
5. Claims paid strips
6. Why jewellers trust Harsh
7. About Harsh Vora
8. Claim help (tabs) and WhatsApp card
9. Statements slider
10. Comparison table
11. FAQ
12. Quote form
13. Dark closing CTA and footer

The quote form works like this:
- "Quote for this" on any cover pre-ticks that cover in the form.
- Sending opens WhatsApp with every detail filled in, with email as a fallback.
- Nothing is stored.

## Motion (from jamm's Webflow interaction config)
All of the motion code is in `components/Motion.tsx` and `app/globals.css`.

- **Smooth scroll:** Lenis, with lerp 0.1.
- **Buttons:** on hover the label rolls to a second line (200ms inOutCubic), the colour turns ink and pink, and the button drifts ±3px toward the cursor.
- **Hero:** the headline rises line by line. The characters slide in from below (1s outQuart, the right one 250ms later) and then loop: the ring jumps, the bar bounces, arms wave, eyes blink. Click a character for jamm's rubber-band squash.
- **Showcase:** the four columns drift up at different speeds as you scroll. The stats count up when they come into view.
- **Covers:** hovering a row turns it ink and shows a tilted card that follows the cursor (±100px by ±30px). Tapping opens the row; on touch screens the card shows inside it.
- **Claims:** two strips slide in opposite directions as you scroll (0 to ±50%), with a progress bar from 10% to 100%.
- **Claim help:** the shield rotates from 20° to −40° on scroll. The tab knob slides between tabs.
- **Closing CTA:** the envelope rotates from 50° to 0° and the phone slides in from −100px.
- **Nav:** sits on the page at the top, hides when scrolling down, and comes back pinned when scrolling up. On phones it opens a full-screen menu with a circular reveal.
- **Other:** scroll reveals, the FAQ accordion, the statements slider (auto-advancing, swipeable, pauses on hover) and a floating WhatsApp button.
- **Reduced motion:** with "reduce motion" turned on, everything rests in its final state.

Checked at 1440, 1024, 768, 360 and 320px:
- no horizontal overflow and no console errors
- every scroll animation reaches its end state, including the closing section

## Please confirm with the client before launch
- The insurer names (IFFCO-TOKIO, ICICI Lombard) come from artwork on the current site. Use official logos only with the insurers' permission.
- The "whole lot more" list, the claim-help steps and the comparison table are general guidance. Ask the client to check the wording.
- The statements slider holds brand lines, not testimonials. Swap in real client reviews, with permission, when available.
- The old site's testimonials, envato logos and Australian footer address were template leftovers and are left out.
- Add the GSTIN and the Facebook and Instagram links in `lib/site.ts`.
- The Client Vault app from the proposal isn't mentioned on the page yet. Add a section when it is ready.
