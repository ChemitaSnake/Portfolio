# Portfolio 2026 — Design System

A design system extracted from **“Portfolio 2026”**, the personal portfolio / CV of
**María José Miranda Delgado**, a digital-arts & video-game design student. The source
is a quiet, editorial, black-and-white website: generous whitespace, Inter throughout,
8px radii, whisper-soft shadows, and full-bleed imagery.

On top of that faithful base this system adds — **at the user’s request** — a vivid
**“lava” brand palette**, a **crystal-clear glass** surface motif, and a **trippy,
slow-drifting lava-lamp** backdrop. These are additive: the portfolio’s core layouts
stay calm and neutral; the lava/glass motif is reserved for hero and brand moments.

## Sources

- **Figma:** `Portfolio.fig` (mounted). Page *Page-1* → frames *Landing page, About,
  Educación, Product detail page, Proyectos*. All token/type/geometry values in this
  system are transcribed verbatim from that file.
- **GitHub:** https://github.com/ChemitaSnake/Portfolio — the author’s CV repo. It was
  **empty / inaccessible** at build time (tree endpoint 409); explore it yourself for
  more context if it later has content.
- **Uploaded font:** `Eternalo.ttf` — used as the display / brand face.
- **Added palette (user brief):** `#F50272 #1E0256 #31C1AF #7AEC8E #BEB7A4`.

> No logo ships in the source file. The brand name is therefore set in type everywhere a
> mark would go (Inter Medium for lockups, Eternalo for hero moments). **Do not invent a
> logo.**

---

## CONTENT FUNDAMENTALS

- **Language:** Primarily **Spanish** (Mexican), with English UI-kit boilerplate carried
  over from the template (“Add to cart”, “First name”, “Related products”). Real portfolio
  copy is Spanish: *“Cónoceme”, “Proyectos”, “Educación”, “Contáctame”, “¡Hola!”*.
- **Voice:** First-person, warm, reflective, humble-confident. Speaks *as* María José:
  *“Mi pasión se centra en el desarrollo y diseño de videojuegos…”*, *“Me llamo María
  José y me encanta explorar el mundo.”*
- **Tone:** Personal and sincere, not corporate. Short declarative sentences; occasional
  exclamation (*“¡Hola!”*). Emphasises adaptability, curiosity, creative problem-solving.
- **Casing:** Sentence case for headings and body. No ALL-CAPS. Titles are nouns
  (*Experiencia, Educación, Proyectos*).
- **Person:** “I / me” about herself; “you”-address is minimal.
- **Emoji:** **None** in the source. Do not add emoji.
- **Numbers / dates:** Parenthetical year ranges — *“Tutorías de Inglés (2024–2025)”,
  “LAGS (2025)”*.
- **Vibe:** A student’s creative portfolio — earnest, exploratory, quietly proud.

---

## VISUAL FOUNDATIONS

- **Colour:** The base is nearly monochrome — pure black `#000` text, muted grey `#828282`
  for secondary text, `#454545` for icons, off-whites `#f7f7f7` and hairlines
  `#e6e6e6 / #e0e0e0`, on white. The **lava palette** (magenta `#F50272`, violet `#1E0256`,
  teal `#31C1AF`, green `#7AEC8E`, sand `#BEB7A4`) is an accent layer: CTAs, hover states,
  glass tints, and the lava-lamp backdrop — **never body text**.
- **Type:** **Inter** for everything, with a tight display scale: display 64/700
  (-0.02em), H1 48/600 (-0.02em), H2 40/600, H3 32/600, lead 24/500, body-lg 20, body 16 —
  all line-height 1.5 except display/H1 (1.0) and H2 (1.2). **Eternalo** is the display /
  brand face for hero titles. These are the file’s exact values — do not snap to an 8px grid.
- **Spacing:** From the Figma variable set — 8 / 24 / 32 / 48, plus 4 / 12 / 16 / 40 / 64
  seen in frames. Page gutter **80px**, max width **1440**, nav height **164** in the source
  (the UI kit uses a lighter 88px sticky nav for interactivity).
- **Backgrounds:** Mostly plain white with the occasional `#f7f7f7` band. Imagery is
  **full-bleed, cover-fit, warm-toned** stock (red/amber studio portraits). The lava-lamp
  backdrop is the one exuberant background, used behind the hero.
- **Radii:** icon 4 · base 8 (buttons, cards, inputs) · lg 12 (product hero image) ·
  glass 20 (crystal surfaces) · pill 999.
- **Cards:** No border, no heavy shadow — just a rounded cover image (8px) above a title +
  muted caption, stacked with a 24px gap. Hover: a gentle 1.5% image scale.
- **Borders:** 1px hairlines `#e6e6e6` for dividers; inputs use a 1px **inset** ring
  `#e0e0e0`.
- **Shadows:** Deliberately faint — `0 1px 2px rgba(0,0,0,0.05)` on buttons/cards; inputs
  add that plus the inset border. Deeper `md/lg` shadows exist for lifted surfaces.
- **Glass (crystal-clear):** translucent white fill (10–22%), saturated backdrop-blur
  (~18px, saturate 160%), a bright diagonal top-highlight, a white hairline, and a
  violet-tinted drop shadow. Used over imagery / lava.
- **Animation:** Understated. `--ease-out` (cubic-bezier .22,1,.36,1) for hovers,
  240ms default. The lava-lamp blobs drift on 18–28s loops with a slow hue-rotate; it
  honours `prefers-reduced-motion`.
- **Hover states:** Links & nav ease **black → lava magenta** with a growing underline;
  buttons brighten ~8%; icon buttons go grey → black (or a lava tint).
- **Press states:** Buttons scale to 0.97.
- **Transparency / blur:** Reserved for the glass motif and the sticky nav (82% white +
  12px blur). Body surfaces stay opaque.
- **Layout rules:** Centered max-width columns, 40–80px gutters, 2- and 3-up grids,
  sticky translucent header.

---

## ICONOGRAPHY

- The source uses **solid, single-colour glyphs**, 24px inside a 40×40 rounded-4 target,
  filled `#828282` at rest. The one brand glyph that ships is **Facebook**
  (`assets/icons/facebook.svg`); other social slots in the footer reuse it as a
  placeholder in the file.
- Icons recolour via `currentColor` (rendered as a CSS mask in `IconButton`), so grey →
  black on hover, or a lava tint via `accent`.
- **No icon font, no emoji, no unicode-glyph icons.** If you need more social/UI marks,
  pull a like-weighted **filled** set (e.g. simple-icons for brands) and keep the 24-in-40
  sizing. **Flag any substitution** to the user.
- `assets/icons/facebook.svg` is the only real mark; everything else is type.

---

## Components (`window.PortfolioDesignSystem_ac093f`)

Core primitives (`components/core/`):
- **Button** — primary / secondary / accent / glass, sizes sm·md·lg.
- **IconButton** — 40×40 icon target with mask recolouring + lava hover tints.
- **Card** — project card: cover image + title + muted caption (optional `glass`).
- **Input** — labelled field / textarea with a lava-magenta focus ring.
- **NavLink** — header link with a growing magenta underline.
- **Heading** — the whole type scale (display / h1 / h2 / h3 / lead), `brand` = Eternalo.
- **FooterLinks** — stacked footer link column with an optional heading.

Motif primitives (`components/motif/`) — *intentional additions* (see below):
- **GlassPanel** — the crystal-clear frosted surface.
- **LavaLamp** — the trippy animated lava-lamp backdrop.

### Intentional additions
The source defines no formal component set (0 Figma components; the frames reuse local
instances). Components above marked *motif* — **GlassPanel** and **LavaLamp** — are
additions requested in the brief (“crystal clear inspired… trippy lava-lamp background”).
Everything else is a direct reification of a reusable piece in the frames (button, card,
input, nav item, footer item, headings).

---

## Index / manifest

- `styles.css` — **global entry point** (link this). `@import`s only:
  - `tokens/fonts.css` — Inter (Google Fonts) + `@font-face` Eternalo.
  - `tokens/colors.css` — neutrals, lava palette, semantic aliases.
  - `tokens/typography.css` — scale, weights, line-heights + `.ds-*` utility classes.
  - `tokens/spacing.css` — spacing scale, radii, page geometry.
  - `tokens/effects.css` — shadows, glass tokens, lava gradient, motion.
- `components/core/` — Button, IconButton, Card, Input, NavLink, Heading, FooterLinks
  (`.jsx` + `.d.ts` + `.prompt.md`, plus `core.card.html`).
- `components/motif/` — GlassPanel, LavaLamp (+ `motif.card.html`).
- `foundations/` — specimen cards (Colors, Type, Spacing, Brand).
- `ui_kits/portfolio/` — interactive site recreation (`index.html` + Nav/Footer + 5
  screens: Landing, About, Proyectos, Educación, Product detail).
- `assets/` — `icons/facebook.svg`, `fonts/Eternalo.ttf`, `img/` (portrait, hero, 7
  project images copied from the file).
- `SKILL.md` — Agent-Skills wrapper.

The Design System tab renders every `@dsCard`-tagged file. Bundle/manifest files
(`_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json`) are generated
automatically — don’t edit them.
