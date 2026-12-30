# Jewellery Insure: one-page site

Next.js 16 (App Router, TypeScript), exported as a static site. No backend, no database, no tracking.
The whole site is in two languages: English at `/` and Hindi at `/hi/`, switched from the nav bar.
The look and motion follow jamm.co, the reference the client chose:
- **Colours:** green and gold on ivory, from the design system below (brand green `#155C43`, gold `#D4A63A`, ivory `#F6F1E4`).
- **Type:** Gabarito for display, the closest free match to jamm's paid Ginkatrial. Instrument Sans for body text, which is the font jamm uses. On the Hindi page, Devanagari is set in Noto Sans Devanagari.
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
| `harsh-vora-hero.webp` | Hero | sent by the client, December 2026 |
| `harsh-vora.webp` | About section | `slide-01.png` |
| `gold-insurers.webp` | Claims paid strip, about collage | `about-img.png` |
| `partners/*.webp` | Trusted partners section | the ten insurer logos the client sent, made into single-colour masks by `scripts/partner-logos.mjs` |
| `claim-1.webp` … `claim-6.webp` | Claims paid strip: DSA, M. R. Parmar, Vinayak, PC Patel, Aditya Ornament, S. R. Patel | `ins1.png` … `ins6.png` |
| `banner.webp`, `og.jpg` | `og.jpg` is the link preview for WhatsApp and social sharing | home banner |
| `jewellery-insure-logo.png` | Kept for reference; the site uses a text wordmark | old logo |

The characters (ring, gold bar, shield, envelope and phone) and every illustration are original SVGs in `components/Characters.tsx` and `components/Illus.tsx`, so there are no licensing questions.

## Design system
All styling comes from one file, `lib/tokens.ts`. It covers colour, fonts, the type scale, spacing, layout, radius, shadows, motion, layers and breakpoints.
- **CSS:** every rule in `app/globals.css` reads the tokens as custom properties (`var(--c-text)`, `var(--fs-section)`, `var(--s-8)`…). `app/root-shell.tsx` injects them into the page.
- **Characters, illustrations and favicon:** these import the same values, so no hex colour exists anywhere else in the code.
- **Live reference:** open `/design-system` (for example http://localhost:3000/design-system). It shows every token, each text colour's contrast ratio, the type scale at the current screen size, the components on light and dark, the characters and the illustrations. It isn't linked from the site and isn't indexed. Delete `app/(en)/design-system/` before launch if it shouldn't be public.

How to change things:
- **Recolour everything:** edit the three `brand` colours. Every tint, shade and role is mixed from them in OKLCH, and the text colours re-pick themselves to stay readable (WCAG AA).
- **One role:** edit `color`. For example, point `accent` at a green step to make the buttons green.
- **Type sizes:** edit `typeScale`. Each role lists its size at desktop, 991, 767 and 479px, either in pixels or as a CSS value (the hero headline uses `clamp()` and `min()` so it scales with the screen).
- **Fonts:** install the new font, change its two lines in `app/fonts.ts` (the import, and the file every page is set in) and its family in `font`. Each page loads its own fonts before it is first shown, so text never appears in a stand-in font and then jumps.
- **Hindi type:** `fontDeva` and `hindi` in the tokens. The Hindi page adds Noto Sans Devanagari after the brand fonts (so English words keep them), sets every letter spacing to 0 and raises the line heights, because Devanagari marks sit above and below the line. The English page does not use the Devanagari font; it only fetches it quietly once it has loaded, so a switch to Hindi has it ready.
- **Spacing, radius, shadows, motion:** edit `space`, `radius`, `shadow` and `motion`. `motion.js` also drives the scroll and cursor effects.

## Edit content
Every word on the page is in two files with the same keys:
- `lib/content/en.ts`: English, shown at `/`
- `lib/content/hi.ts`: Hindi, shown at `/hi/`

Change a sentence in both files. `lib/content/types.ts` lists every key, and the build stops if either language misses one. Text in {braces} (`{phone}`, `{name}`, `{years}`) is filled in by the page; leave the braces as they are.

Things that are the same in both languages are in `lib/site.ts`:
- contact details: phone, WhatsApp, email and address
- the stats under the hero (24+ years, 12,000+ clients, 2,000+ claims, 40+ years family business; the client's figures, December 2026)
- the insurers in the partners section (`partners`; see "Partner logos" below)
- photos, claim photos, and which illustration and colour each cover, chapter card and "why" item uses

GSTIN and social links have empty slots in `lib/site.ts`.

## Languages
- **Pages:** `app/(en)/` holds the English pages (`/` and `/design-system`) and `app/hi/` the Hindi page. Each folder has its own root layout, so each page carries the right `<html lang>`, title, description and link preview, plus `hreflang` links to the other language. Both render the same page, `components/HomePage.tsx`, and the same shell, `app/root-shell.tsx`.
- **Switch:** "EN | हिन्दी" sits in the nav bar at every screen size, in the same spot and at the same size on both pages. A click slides the knob across, then the other language opens with what you were reading still in the same place on screen, so only the words change. In Chrome, Edge and Safari the old words melt into the new ones; other browsers change at once. With "reduce motion" on there is no slide and no melt. Four pieces do it: `LangSwitch` in `components/Nav.tsx` (the knob and the click), `lib/lang-place.ts` (notes where each block on screen sits, and puts the next page there before it is first shown), `app/fonts.ts` (the right fonts from the first moment) and "language switch" in `app/globals.css` (the melt).
- **404:** `app/global-not-found.tsx` (enabled in `next.config.ts`) shows a not-found page in both languages, because a broken link can come from either one.
- **Hindi wording:** chapters 1 and 2 use the client's own Hindi from the Harsh Vora storybook, chapter 3 the client's own Hindi from their brochure, and Sethji's story, the risks and chapters 4 to 6 the client's own Hindi from the storybooks. The rest of the Hindi is our translation in the same style; the client should read it through before launch. The English of chapter 3 is our translation of the brochure.
- **Another language:** copy `lib/content/hi.ts`, translate it, add the language to `lib/lang.ts` and `lib/i18n.ts`, and add a folder like `app/hi/`.

## Partner logos
Each insurer logo is a single-colour mask in `public/images/partners/`. The page paints it in the theme's colours, so the logos change with the design system and never clash with the page.

To add or replace a logo:
1. Save it as a JPG or PNG, dark on a white background, named after the insurer (for example `new-insurer.png`).
2. Run `node scripts/partner-logos.mjs --width=480 path/to/new-insurer.png`. Leave out `--width=480` for a main partner, which gets a larger 720px file. The script trims the white edge, turns the logo into a transparent mask, writes `public/images/partners/new-insurer.webp` and prints the logo's `ar` (width divided by height).
3. Add an entry to `partners` in `lib/site.ts` with the `id`, the insurer's full name (screen readers read it out), the file path and the `ar`.
   - Add `main: true` to put it in the slim grey card, which stays still. The card is designed for two.
   - Without `main`, it joins the looping row, in list order. The loop keeps the same speed however many logos it holds.
   - If a logo looks heavier or lighter than its neighbours, set `weight` (for example 0.9 or 1.06).

## Page order
1. Hero: headline and buttons beside Harsh's photo. Under it, the numbers panel, then the four cards (clubs, clients, insurance companies), counting up
2. Chapter 1 (from the client's storybook), "Precious stock, special protection": the heading beside the story, a dark note, then eight small colour cards for the places a jeweller's stock needs looking after. Compact: about one screen.
3. Sethji's story (from the client's "Royal" storybook): the storybook's five-panel cartoon as one row of five cards, each scene redrawn in the site's mascot style with the storybook's line under it. On tablets and phones the row swipes sideways.
4. Chapter 2, "Understanding Jewellers Block Policy": the storybook's heading beside its text in one light panel (one above the other on phones).
5. Chapter 3, "20 important sections": the 20 sections of the client's brochure as cards in the "why" colours (four to a row on desktop, three on tablets, a slim row each on phones). Three rows show first, then "Load more". "Read details" opens a dialog in the middle of the screen, with the page behind blurred, holding only the brochure's text for that section and a "Watch video" link (the brochure's "Play" link), which opens the video on Google Drive in a new tab. Under the cards: the brochure's "Important Note".
6. Important jewellery insurance risks (from the client's storybook): the heading beside a light panel listing the five risks, each with an icon.
7. Chapter 4 (from the client's storybook), "Who we protect": in the style of the "why" grid, made compact. Each of the eight kinds of jewellery business is its icon on a colour blob (the blob turns on hover and a spark twinkles), with its name beside it, four to a row. Tablets put the name under the icon; phones show two columns.
8. Chapter 5, "The person behind the cover": one light panel with the storybook's paragraph beside a gold "Since 2002" seal whose year counts up from 1950, as in the storybook.
9. Chapter 6, "Our insurance partners" (the storybook's heading and line): the two main insurers (IndusInd and ICICI Lombard) fixed in a slim grey card and the other eight looping beside them. On tablets and phones the card sits above the row. Under them, the storybook's "Let's review your jewellery insurance": its nine questions as tick boxes and its button, which opens WhatsApp with a greeting and the ticked questions (like the site's other WhatsApp buttons).
10. Security checklist: the client's own form (harsh-shield-insure.base44.app), `components/SecurityCheck.tsx`. Eight questions with Yes / No / Planned, a live score that counts only "Yes", the client's fields, and a popup at 100%. Sending opens WhatsApp with everything filled in; nothing is stored.
11. Resource library: the client's nine sample documents and eight explaining videos, from their Linktree (`resources` in `lib/site.ts`), as chapter 3's cards with a Document and a Video button. They open on Google Drive or YouTube, so each file must stay shared as "anyone with the link".
12. Claims paid: two rows of three large claim photos (each shown once). Each row is wider than the page and slides from one end to the other as you scroll, the top row left and the bottom row right, while the bar under them fills in step.
13. About Harsh Vora
14. Statements slider, with back and next buttons at its sides (beside the dots on phones)
15. FAQ: eleven questions answered only from what is on the page (chapters 1, 2, 4 and 5, the brochure's 20 sections, Sethji's story and the risks)
16. Quote form
17. Dark closing CTA and footer

The quote form writes its WhatsApp message in the page's language.

The quote form works like this:
- Sending opens WhatsApp with every detail filled in, with email as a fallback.
- Nothing is stored.

## Motion (from jamm's Webflow interaction config)
All of the motion code is in `components/Motion.tsx` and `app/globals.css`.

- **Smooth scroll:** Lenis, with lerp 0.1.
- **Buttons:** on hover the label rolls to a second line (200ms inOutCubic), the colours swap (gold to dark green, with gold text), and the button drifts ±3px toward the cursor.
- **Hero:** the headline rises line by line and the text and buttons fade up. Harsh's photo slides in from the right in a gold frame, and its name tag pops in. On desktop the photo leans up to 14px toward the cursor. The headline is sized so "Jewellery insurance," always stays on one line.
- **Partners:** the two main logos stay still. The logo row beside them scrolls on its own in an endless loop (about 47px a second, faded at both edges) and pauses while the cursor is over it. With "reduce motion" on, it shows every logo once, in still rows.
- **Claims:** two rows of three photos, each wider than the page, slide through their overflow in opposite directions as you scroll, with a progress bar from 10% to 100%.
- **Numbers under the hero:** the panel's figures and the four cards' figures roll together: they start at the same moment (when the panel is half on screen) and stop at the same moment.
- **Closing CTA:** the envelope rotates from 50° to 0° and the phone slides in from −100px.
- **Language switch:** the knob slides to the chosen language (200ms outQuart), then the old page fades off the new one (200ms outQuart). Only the old page fades: the browser's own cross-fade moves both and can flash. The hero's entrance and the count-ups do not play again, the logo row carries on from where it was, and the bar and WhatsApp button stay put.
- **Nav:** sits on the page at the top, hides when scrolling down, and comes back pinned when scrolling up. On phones it opens a full-screen menu with a circular reveal.
- **Other:** scroll reveals, the FAQ accordion, the statements slider (auto-advancing, swipeable, pauses on hover) and a floating WhatsApp button.
- **Reduced motion:** with "reduce motion" turned on, everything rests in its final state.

Checked at 1920, 1536, 1440, 1280, 1024, 992, 820, 768, 600, 480, 414, 390, 375, 360 and 320px, in both languages:
- no horizontal overflow, no text cut off or overlapping, no broken images or dead links, and no console errors
- the menu, FAQ, statements slider, chapter 3 pop-ups, review checklist, form checks and language switch all work (tried at 390 and 1280px)
- every scroll animation reaches its end state, including the closing section
- the floating WhatsApp button never covers the footer's small print, and the closing section's two characters stand clear of its buttons at every width
- the language switch was filmed frame by frame in 15 places (desktop, tablet and phone, both ways): once the new page appears no text moves and nothing flashes, and it opens in the right place even with a slow processor and a slow stylesheet. Tested in Chrome only, so try it once in Safari on an iPhone

## Please confirm with the client before launch
- The partners section shows the ten insurer logos the client sent, with IndusInd and ICICI Lombard as the main two. Confirm the client may display them and that the list matches the insurers they place business with. The about collage photo also shows the IFFCO-TOKIO and ICICI Lombard logos, from the current site.
- The statements slider holds brand lines, not testimonials. Swap in real client reviews, with permission, when available.
- The old site's testimonials, envato logos and Australian footer address were template leftovers and are left out.
- Add the GSTIN and the Facebook and Instagram links in `lib/site.ts`.
- The Client Vault app from the proposal isn't mentioned on the page yet. Add a section when it is ready.
- Have the client read the Hindi page (`/hi/`). Chapters 1 and 2 (storybook) and chapter 3 (brochure) are their own text; everything else is our translation.
- Chapter 3 repairs a few slips in the brochure's Hindi. Ask the client to confirm them: section 12 came out garbled and was rebuilt, with "हमारे प्रतिष्ठान" written as "आपके प्रतिष्ठान" like the other sections; section 14's first line was cut off, and the start "आपकी दुकान में लगे कांच" was put back; section 6's last line had words missing ("जिनका ... कर्मचारियों पर").
- The four numbers under the hero are the client's (December 2026). They replaced the old site's 17 years, 5,700 jewellers and 578+ claims everywhere, and match "since 2002" in chapter 5.
- The review checklist's WhatsApp greeting ("Hello Jewellery Insure, I'd like a review of my jewellery insurance." and its Hindi) is ours: the storybook's button opened WhatsApp with no message. Ask the client to approve it (`review.msgIntro` in `lib/content/en.ts` and `hi.ts`).
- The brochure's Important Note lists "Subsidence And / Or Overflowing of Water Tanks"; the standard wording is "Bursting And / Or Overflowing". The page shows it as the brochure prints it, so the client should correct the brochure and the page together.
- The chapter 3 videos are Google Drive files. They play only while each file stays shared as "anyone with the link". Sections 10 and 11 share one video in the brochure.
- The storybook has more chapters (who we protect, the person behind the cover, partners, promise and contact). Chapters 1 and 2 come from it; chapter 3 now uses the brochure's 20 sections in place of the storybook's eight.
