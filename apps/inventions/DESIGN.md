# DESIGN.md: Nanashi Inventions

Source of truth for how nanashi-inventions looks and moves. Read this before touching any UI. The decisions behind it (and the why) live in the separate branding repository (`nanashi-branding/nanashi-inventions-website.md`); brand rules live in `nanashi-branding/nanashi-brand-decisions.md`. If this file and those disagree, ask, don't guess.

**Brand update, 3 Dec 2026:** new one-liner (B-02), new seven principles (B-04), open blueprints (B-12, W-19), Join us with two doors (B-14, W-20) and a public problem board (B-15, W-21). This file was brought in line on 5 Dec 2026.

Design system: "Nanashi" design system (Comet Orbit logo, Moon neutrals, Star Gold). Tokens are copied in `design-system/tokens.json`.

---

## 1. Mood

A night-sky showroom with one object under the light: the Nanashi logo. Extravagant, cinematic and calm at the same time. Borrow the *design language* of the references (studio lighting, a single centred object, thin type, restrained UI), never their subject matter (cars, beauty products).

- **Dark only.** No light theme, no toggle.
- **One hero object.** The animated Comet Orbit logo. No giant wordmark behind it.
- **Normal website.** Native scroll, a footer, real sub-pages. Parallax shapes how the home page feels; it never takes over the scroll.

## 2. Color

Use the dark values of the design system. Never hard-code a hex outside the token file.

| Role | Token | Value (dark) |
|---|---|---|
| Page background | `bg` / `night` | #0F0D14 |
| Cards, panels | `surface` | #18161F |
| Raised / hover | `surface-raised` | #221F2D |
| Hairlines | `border` | #2D2A3A |
| Body text | `text` | #EEECF3 |
| Secondary text | `text-muted` | #A29DB2 |
| Actions (buttons, links) | `primary` → `accent-violet` | #A283E6 (hover #B79CF0), text on it `on-primary` #0F0D14 |
| The star, one highlight per screen | `star` | #FFC857 |
| Brand moments (hero light only) | `brand-indigo` | #4B0082 |
| Focus ring | `focus-ring` | #B79CF0 |

**Proportions:** ~80% Moon neutrals, ~15% accent, ≤5% gold.
**Indigo** appears only as the soft light cone/glow behind the hero logo.
**Gold** only on the logo star, the Big Dipper stars and one "new" badge at most.

### Product accents (dark values)
Each product uses its accent only for its labels, edges, highlights and its page's light tint, never for big backgrounds.

| Product | Accent | Dark value |
|---|---|---|
| Chromiq | `accent-comet` (dev tools) | #5EEAD4 |
| Lexi | `accent-tide` (education) | #7DD3FC |
| Nanashi Studio | `accent-nova` (consumer, commerce) | #F9A8D4 |
| Nanashi Home | `accent-orbit` | #A5B4FC |

### Nanashi Software button (the one exception)
The header "Need a website? → Nanashi Software" button must stand out from the violet actions: a solid Star Gold fill (`star` #FFC857) with `on-star` text (#2E1458). It is the only gold button on the site.

## 3. Type

| Use | Family | Notes |
|---|---|---|
| Headings, display | Sora | 600 weight, tight tracking (-0.02em) |
| Body, UI | Plus Jakarta Sans | body 15–17px / 1.6 |
| Code, labels, specs | JetBrains Mono | small uppercase labels with letter-spacing |

Large display type on Home and product pages (around 80–96px desktop, clamp down on mobile). Restrained sizes in Engineering. Headings are always in `text`, never in purple.

**七星 · nana hoshi:** the kanji 七星 followed by "nana hoshi" to its right in muted, small text. Appears above the hero, in the footer and at the top of the principles. Load only those two glyphs (subset a Japanese font or inline them as SVG). Never load a full CJK font.

## 4. Logo

Comet Orbit: a gold star breaking out of an indigo orbit; the wordmark is lowercase "nanashi" with a gold sparkle as the dot of the i.

- The SVGs from the design system's **Logos** group are in `public/brand/`: `nanashi-horizontal-reversed.svg` (header), `nanashi-symbol-reversed.svg` (base for the hero animation), `nanashi-symbol-small-color.svg` (favicon, under 24px), plus the color versions.
- **The animated logo doesn't exist yet; it is built in code from `nanashi-symbol-reversed.svg`** (see §6). Keep the exact paths: the orbit (a filled ring with a tapering gap) and the gold star.
- On this dark site always use the **reversed** files (white orbit and letters, gold star).
- The star is always gold. Never stretch, rotate, recolor, close the orbit's gap, or add glows or shadows to the logo itself (light around it is fine).
- Clear space: a quarter of the symbol's width on every side. Minimum: lockup 120px wide, symbol 24px.

## 5. Layout and pages

Pages (W-13): Home, Inventions, `/inventions/chromiq`, `/inventions/lexi`, Blueprints (`/blueprints`, `/blueprints/chromiq`), Engineering (list + articles), Join us (`/join`), the problem board (`/join/problems`), About, Privacy, Press, 404. Indonesian under `/id/`; which new pages get an Indonesian version is listed under each page below.

Every page is generated at build time. The one exception is the form route `/api/submit` (see "Forms" below), which runs on the server and stores nothing.

### Header (every page)
Logo · Inventions · Blueprints · Engineering · Join us · About (D-17) · sound toggle · EN/ID · gold "Nanashi Software" pill (founder decision, 24 Nov 2026: small gold outline that fills on hover). Phones: logo and the Software pill on the first row, the five page links on a second row; if they don't fit at 360px wide, that row scrolls sideways rather than wrapping. At the top of the page it is full-width and transparent; after scrolling it shrinks into a slim floating pill.

### Home, top to bottom
Follows D-08 (updated 3 Dec 2026). Replaces the 24 Nov order, which the code had already moved away from.
1. **Stage.** The logo under a soft indigo light cone, with a floor glow and reflection. Above it: 七星 · nana hoshi. Below: **"A product lab where real problems become real products."** (B-02), one supporting line, "See the inventions" (primary) and "Email Nanashi" (quiet link). The logo is the 2.5D `Logo3D` by default; `<Stage logo="flat">` switches back to the flat `AnimatedLogo`.
2. **The name.** Nanashi means seven stars (七 nana + 星 hoshi), and the note that it is not 名無し.
3. **The seven stars.** The Big Dipper (北斗七星) stays sticky on one side; the seven principles of B-04 scroll past, word for word (title in bold, its sentence below); each gold star lights as its principle passes. Opening a star shows where an invention proves that principle ("Seen in"), from facts in the product's own docs only; a principle with no honest example shows none. Phones: constellation on top, principles below.
4. **Inventions.** One chapter per live product (Chromiq, then Lexi), then one small "Coming soon" row for Studio and Home (no screenshots, no pages).
5. **Blueprint strip (new).** The six parts as one horizontal line: Problem → Idea → Design → Build → Launch → Result, each with one short line (from B-12), and a "Read the blueprints →" link to `/blueprints`. Phones: the same six parts as a vertical list with a thin connecting line. No icons per step, no cards: numbers ("01"–"06") in JetBrains Mono, as in the invention points.
6. **Engineering.** Two article teasers linking to `/engineering/<slug>`.
7. **Join us band (new).** Headline "Bring a problem. Or help solve one." and the two doors side by side, each a short line and a link: "Send a problem →" and "Build with us →", both to `/join`. Phones: the doors stack.
8. **Founder line.** "Founded by Michael Kimeison." with the email and About links.
9. **Nanashi Software band** (every page, from the layout).
10. **Footer.** Logo + 七星 · nana hoshi, the five page links, Privacy, Press, email, GitHub, LinkedIn, "Founded by Michael Kimeison" (links to michaelkimeison.com), EN/ID.

### Product page
Hero (name in accent color, large screenshot, "Try it") → Problem → What it does → Under the hood → Result → screenshot gallery → traction block (real numbers or "Pre-launch") → link to its Engineering article → link to its blueprint ("Read the blueprint →"). An invention without a blueprint shows the plain label "Blueprint coming" instead, never a placeholder page. Lighter motion than Home.
Lexi's "Try it" opens Lexi's Inbox, not its dashboard.

### Blueprints list (`/blueprints`)
A short intro (what a blueprint is, the six parts, and that from now on the blueprint comes before the code), then one card per invention: name in its accent, one line, status label, "Read the blueprint →". Only inventions with a written blueprint get a card. English first.

### Blueprint page (`/blueprints/<slug>`)
Rendered from the branding repo's `blueprints/<slug>.md`, copied in as MDX (`content/blueprints/<slug>.mdx`), word for word except approved fixes. The Engineering article layout (D-16): narrow text column, side table of contents with the six parts, almost no animation. At the top: name, one line, the status/credit line and the "written after the build" note. The six parts are the six `h2` headings; the Result table is a plain table (`surface`, 1px `border`). No role labels (designer, marketer…) on the page. The Build part links to its Engineering article. English first.

### Join us (`/join`)
Copy from W-20 and B-13. Headline "Bring a problem. Or help solve one." Two doors as two equal panels:
- **Send a problem →** "Something annoys you every day? Tell us in two minutes. No tech knowledge needed." Opens the problem form on this page and links to the board.
- **Build with us →** "Engineers, designers, writers, marketers. Pick a problem, own your part of the blueprint, and ship it with your name on it." Marked as a **waitlist**: the terms aren't written yet (principle 7).
Then three numbered steps: **Pick a problem → Write your part → Ship it, named.** Then the "why join" answer from B-13 and the honest line: "Nanashi is small: one founder today, unpaid for now." Then both forms. English and Indonesian.

### Problem board (`/join/problems`)
A plain note at the top: "We read what we can and pick about one problem a month. We can't build or reply to everything." Then the list, newest first: the problem in the sender's words, the date, the status badge (read · picked · building · shipped, text plus colour, never colour alone) and "Sent by <name>" only when the sender ticked "show my name". A shipped problem links to its invention. Empty state: one honest line, no sample entries. Source: `content/problems.json`, edited by the founder; only approved problems appear. Page text in English and Indonesian; problems stay in the language they were sent in.

### Forms
Two forms, one look: labels above fields, `surface` inputs with a 1px `border`, the violet primary button, errors in text under the field (and announced to screen readers), a clear success message that says what happens next.
- **Send a problem:** the problem, in your own words (required, up to 2,000 characters); your name, for credit (optional); your email, to hear when it ships (optional); "Show my name on the board" (checkbox, off by default).
- **Build with us (waitlist):** name, email, role (engineer, designer, writer, marketer, other), a link to something you've built, a short note (optional, up to 500 characters).
Each form asks only for what it uses (principle 4) and says why under the email field. Both post to `/api/submit`, which checks the fields, drops anything with the hidden honeypot field filled, limits each IP address to a few sends, and emails the submission to the founder. The site itself stores nothing. If sending fails, the form says so and offers the email address instead.

### Engineering article
Calm reading layout inspired by Anthropic's engineering blog: a narrow text column (~65–72 characters), a sticky table of contents on the side (desktop), styled code blocks (JetBrains Mono), diagrams, almost no animation.

### Cards and surfaces
No glassmorphism and no frosted panels. Surfaces are `surface` with a 1px `border`, radius 10px (`radius-md`). Shadows only on menus and modals.

### Phones
Phones get their own layout where it helps: the stage stays full-screen; the seven stars become a vertical sequence (the constellation at the top, the principles below, with stars lighting in order); invention rows stack (screenshot above text). Touch targets at least 44px.

## 6. Motion

Libraries: **Motion** for animation, **Lenis** for smooth scrolling.

| Element | Behavior |
|---|---|
| Hero logo | Infinite loop, 6–8s: the orbit draws itself, the star breaks out and travels along the comet trail, everything settles, repeat. Built as an inline SVG animated with Motion (no GIF, no video, no WebGL; the stage may show it as a CSS-3D "2.5D" object, see Home §1). The orbit is a filled shape, so "drawing" it means revealing it through a mask whose stroked centerline animates `pathLength` 0→1. The resting frame must match the static logo exactly. |
| Big Dipper | Each star fades and scales in as its principle crosses the viewport center. |
| Invention rows | Screenshot parallax (moves ~15–20% slower than the text). |
| Headlines | Word-by-word reveal on first view. |
| Cards and rows | Lift and brighten the accent edge on hover. |
| Buttons | Slight magnetic pull towards the cursor (desktop only). |
| Sections | Fade and rise on scroll into view. |
| Header | Shrinks into the floating pill on scroll. |
| Page transitions | Short crossfade. |
| Blueprint strip | The six parts fade in one after another on first view. Nothing else moves. |

**Not allowed:** custom cursors, scroll-jacking (taking control of the scroll position), sound before the visitor's first click, tap or key press (sound is on by default, founder's call 2 Dec 2026; the preloader shows a "tap for sound" hint until then), animating layout properties (animate only `transform` and `opacity`).

**Reduced motion (accessibility):** when the visitor's device sets `prefers-reduced-motion: reduce`, turn off Lenis, parallax and reveals; show the logo's final frame without looping.

## 7. Performance budget (hard limits)

On a mid-range phone:
- Largest Contentful Paint ≤ 2.5s
- Cumulative Layout Shift ≤ 0.1
- Home page JavaScript: ≤ 150 KB compressed (D-11, restated by the founder 5 Dec 2026; replaces the 24 Nov "no hard limit"). Report the size with each change.

If an effect breaks a limit, simplify the effect. Every page is generated at build time (Next.js static generation). The forms' code loads only on `/join`, never on Home.

## 8. Accessibility

- All text reaches 4.5:1 on its background (the tokens already do).
- Visible 2px focus ring (`focus-ring`) with a 2px offset on everything clickable.
- Status is never shown by color alone (badge text plus color).
- Forms: every field has a visible label, errors are tied to their field and announced, and the whole of `/join` works with the keyboard alone.
- Screenshots have real alt text describing what the screen shows.

## 9. References

In `design-references/` on your machine only: they are other designers' work and are not committed (see that folder's README). Use them for the *feel*, not the content; the table below is enough to work from if the images are missing.

| File | What to take | What to leave |
|---|---|---|
| `car-showroom-dashboard.png` | One object centre stage under studio light, a floor reflection, thin light type, quiet UI at the edges | The car, the glass cards, the side index, the 360° ring, the dashboard widgets |
| `beauty-brand-hero.png` | The product overlapping its background, confident spacing | The giant wordmark, the pink palette, the beauty theme |

## 10. Analytics (W-11)

Vercel Web Analytics, cookieless. Custom events: `email_click`, `try_product` (with `product`), `problem_submit` and `waitlist_join` (sent only after the server accepts the form). No form content is ever sent to analytics.
