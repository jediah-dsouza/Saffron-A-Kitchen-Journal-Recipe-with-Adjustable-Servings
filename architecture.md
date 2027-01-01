# Architecture & design

## Design exploration

- Sun-washed Tuscan farmhouse recipe journal — 0.06
- **Botanical modernist culinary journal (selected)** — 0.08
- Midnight test-kitchen neon — 0.04

The probabilities are intentionally small draws from the tail of the design distribution; the confirmed brief gives no preset visual theme, so the botanical editorial direction is selected for an individual, memorable identity.

## Product and architecture

Saffron is a static, dependency-free recipe page served by a small Node HTTP server. Semantic HTML carries the content; one JavaScript module owns serving state and recalculates quantities from an immutable two-serving base; CSS provides responsive layout and focus styling. No account, server-side state, external font, or framework is needed. A custom food photograph is referenced from project-managed public storage. A small Node build script assembles the publishable files and root route manifest into `dist/`. The README explains the phone layout and keyboard and screen-reader behavior.

## Design system

- **Design movement:** Botanical modernism crossed with a contemporary independent food journal: expressive print-inspired composition, disciplined typography, and tactile food photography.
- **Core principles:** (1) Give the dish appetite appeal without burying the recipe. (2) Make every control and amount precise and calm. (3) Preserve parallel access to ingredients and instructions on phones. (4) Prefer rich material detail over ornament for ornament's sake.
- **Color philosophy:** A warm parchment ground feels like a well-loved recipe page; deep forest ink brings quiet confidence; a bright saffron-citrus accent carries warmth and points the eye to useful actions. A muted herb green reinforces freshness. Contrast remains high for small text and focus indicators.
- **Layout paradigm:** A magazine-like asymmetric frame: compact masthead and breadcrumb, an image-led dish introduction, then a strong two-column recipe workspace with the ingredient rail on the left and a generous numbered method on the right. On narrow screens the recipe workspace remains a compact two-column split rather than stacking; the document scrolls vertically as one reading surface.
- **Signature elements:** An imperfect circular saffron sun mark in the wordmark; small botanical section labels with hairline rules; large outlined step numerals for cooking instructions.
- **Interaction philosophy:** A simple, visible serving stepper; each single-step change immediately recalculates every ingredient from the base recipe. No hidden submit action. Focus is clearly visible and remains on the operated control; each change is announced through a polite status region.
- **Animation:** A restrained 180 ms ease-out tint on the serving display and quantity values; honor `prefers-reduced-motion` and avoid movement that shifts reading position.
- **Typography system:** System serif stack for editorial display headings; system sans stack for body copy, controls, and quantities. Use `clamp()` for large headings and compact labels on mobile. No font download or layout shift.
- **Brand essence:** A small-batch digital kitchen journal for home cooks who want beautiful recipes that stay practical; **lively, grounded, exact**.
- **Brand voice:** Sensory and concise, never precious. Example lines: “Bright lemon. Toasty butter. One good pan.” and “Set the table; the orzo is nearly there.”
- **Wordmark & logo:** Lowercase Saffron set in a stately serif, preceded by a custom four-petal saffron-sun glyph formed from a filled center and offset oval rays.
- **Signature brand color:** Deep forest `#203d30`, balanced by citrus `#e6a92c`, parchment `#f5f0e6`, herb `#76806a`, and paprika `#ad5b43`.

## Content and accessibility

The signature dish is lemon and brown-butter orzo with peas, greens, and toasted breadcrumbs. Its canonical ingredients are defined for two servings in `app.js`. Scaling supports one to eight servings in whole-number increments. Ingredient labels are semantic list items with their updated amount in ordinary text. A polite, atomic status message explicitly confirms the new yield on every adjustment. The stepper buttons have descriptive names, accurate disabled states, and visible keyboard focus.

At 320px viewport width the ingredient list and method remain side by side in the same viewport-level recipe workspace; concise measures and wrapping labels avoid horizontal overflow. At larger widths the two columns gain generous breathing room. The README documents the layout choice and rationale.

## Source tree

- `index.html`: accessible recipe document, landmarks, and copy.
- `styles.css`: visual system, responsive two-column recipe workspace, focus states, and reduced-motion support.
- `app.js`: ingredient data, serving controls, deterministic scaling, and live announcement.
- Hero image: custom recipe photograph referenced at its project-managed public-storage URL in `index.html`.
- `assets/saffron-mark.png` and `app.config.ts`: committed project branding mark and logo metadata.
- `scripts/build.mjs`: dependency-free static output assembly; the generated publication bundle is `dist/`.
- `server.mjs`: tiny same-origin static-file server for Preview.
- `public/manus-routes.json`: home route manifest.
- `README.md`: run, accessibility, and narrow-screen design notes.
- `requirements.md`: concise acceptance criteria.
