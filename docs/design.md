# Nurospark art direction (second pass)

## What was rejected
The first pass (Cormorant Garamond with DM Sans, cream, forest green, terracotta, little imagery, almost no motion) was rejected by the owner. Do not return to it.

## References inspected and what was measured
All found through the galleries the owner named. Fonts and sizes were read from the live pages, not recalled.
- drjoyce.co (Framer gallery, A1 Gallery): Geist 300 display at 64px, tracking -0.045em, leading 1.02; Geist 400 at 14px for text; Geist Mono uppercase for row labels. A "Science & Spirit" split around one giant ampersand. Grey sentences with key phrases in ink.
- leandra-isler.ch (A1 Gallery, health): one grotesk at very large sizes, tracking -0.045em, leading 0.9; a 51px statement paragraph whose words resolve as you scroll; a full-bleed film still; hairline rules.
- mavehealth.com (Awwwards, health): two-tone headlines (ink plus a dimmed phrase); warm off-white with near-black; one large rounded media block under the headline.
Principles taken, layouts not copied.

## Directions compared
- Split grotesk (chosen as the base): a light grotesk, hairline lists and a giant ampersand map directly onto Nurospark's two equal paths, learning and counselling.
- Cinematic sand: huge type over film stills. Used for the opening photograph and the quote band, not as the whole system.
- Warm product: two-tone headlines and big media. Used for headings and the opening media block.

## Tokens
- Type: Geist 600 for display (owner’s latest preference), Geist 500 italic for the opening’s second phrase. Reference typography is strengthened rather than replaced. Previously Geist 300 for display (tracking -0.045em to -0.05em, leading 0.92 to 1.04), Geist 400 for text (16px, 14px rows), Geist 500 for buttons, Geist 500 at 13px with natural case and gentle tracking for all small labels and supporting topics (superseding the monospaced uppercase treatment). Headings are two-tone: ink, then a dimmed second phrase.
- Colour: bone paper, near-black green ink, the logo's green in buttons, active navigation, a shared rich green band on the homepage teaching section and each inner page (course teaching, counselling steps, About values, career assessment, and Contact visit details), with pale green statement and assessment sections, a pale sage surface, a night green for dark sections. All defined in src/styles.css.
- Shape: 14px on photographs, pill-shaped buttons, hairline rules instead of cards.
- No eyebrow labels, em dashes, decorative numbering, diagonal arrows, floating dots, gradient blobs, glass panels or invented metrics.

## Sections
Opening headline with two equal entry rows, expanding photograph, scroll-read statement, Learn & Be heard split, pinned sideways "how you learn" band, curriculum with photograph, full-bleed student quote, counsellors, assessments with photograph, questions, closing and footer wordmark.

## Pages
Courses (category index with a sticky heading per category), Counselling (split opening, steps, areas of support switcher, portraits and a text directory), About (vision and mission as giant drifting words, student feedback row), Assessments (ledger of tests), Contact (giant phone and email, no form by the owner's choice). Each inner page opens differently: wide photograph, split photograph or type only.

## Motion
Each section moves differently: masked line rise on headings, photograph that widens as you scroll, words that darken with scroll, a rotating ampersand, a pinned band that travels sideways, curtain reveals on photographs, staggered rows, parallax on the quote photograph, header that hides going down and returns going up, button fill and arrow shifts. Reduced motion switches all of it off and content stays visible.

## Imagery
Use real web photography only, never AI-generated imagery (owner’s latest instruction). Forest: Milan Seitler via Unsplash. Learning: Monstera Production via Pexels. Counselling and group discussion: Tima Miroshnichenko via Pexels. Reflection: Mikhail Nilov via Pexels. Contact: MART PRODUCTION via Pexels. Sources are linked in the footer’s photography credits. Stock scenes do not represent Nurospark’s staff, students or premises. Counsellor portraits and business content remain from nurospark.com.

## Neuro motifs
Quiet, static linework drawn from two psychology forms sits behind selected sections: a sagittal brain contour and a pyramidal neuron with soma, dendrites, axon and terminal boutons. The shared decorative `NeuroMotif` component in `src/components/neuro.tsx` is `aria-hidden`, non-interactive and non-selectable. Motifs use the semantic `--neuro-line` token on pale surfaces and `--neuro-line-night` on night or green bands, a softer opacity for secondary branches, and solid nodes at the terminal points. They appear in the homepage statement, the pinned methods band, the assessments body and the shared footer closing. Section content layers above them; small screens reposition and crop them. No motion is added, so reduced-motion behaviour is unchanged.

## Review
Desktop 1280 and mobile 390 browser checks passed: fonts load as Geist, both entry rows reach their sections, course and counsellor links point to nurospark.com, the statement, pinned band, reveals, questions, hiding header and mobile menu behave, and there is no sideways overflow. Course, counsellor, assessment and contact pages remain on nurospark.com and were not exercised.

## Latest refinement
The homepage opens with a calm hero loop across four real, already-credited photographs: the forest overview, learning, counselling and reflection for assessments. The headline and supporting copy change with the photo under a left-weighted night-green scrim. Images advance every 6s and crossfade over 1.1s with a 1.045-to-1 drift, the headline eases in over 0.7s and copy fades in over 0.55s with a small rise. A labeled slide switcher and pause control sit beside the copy; reduced motion stops the loop and transitions while keeping the switcher usable. The two equal entry links remain. Navigation has pill-shaped green active states; the round hamburger transforms into a cross. Buttons lift, fill and compress on press; entry arrows gain a green circular fill. No business content or external journeys change.

Hero loop references inspected: CIID (ciid.dk, Webflow slider with autoplay, hidden arrows and a fixed white headline over rotating workshop photos), Wakasa Town (Awwwards-listed, Swiper.js hero slides with 1920x1080 picture crops), Cornell Botanic Gardens (Swiper hero carousel with overlay heading and pagination), Belmond (full-bleed cinematic hero with a pause control), Inkblot Therapy (Landing Gallery, calm mental-health imagery) and Midlife Engineering (Landing Gallery, Framer, restrained loop concept). The pattern is extended from the existing cinematic hero rather than replacing the page identity.

## Detail pages
Every destination that used to open the old site now has a page in this system: one page per course (two-tone title, facts row with icons, sticky heading beside the overview, modules as hairline accordions on the rich green band), per counsellor (portrait split or type-only opening, definition rows, "works with" list, green session band), per assessment (introduction with icon reminders on green), the career assessment, and Insights (pale green latest article, year index with sticky headings, reading column with a sticky side note). Only the final action (apply, book, answer a test) opens nurospark.com, by the owner's choice. Course fees, outlines, profiles and articles are copied from nurospark.com; its ratings, enrolment counts, discounts and other unverified figures are left out.
