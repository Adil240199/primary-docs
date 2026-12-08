# Design system

## Product direction

The product has two connected screens: a clear product presentation and a careful document review workspace. A warm mineral background, deep pine ink and a small chartreuse accent make the brand feel current and distinct while the original document stays central. Marketing claims must stay within the prototype: arithmetic and human review are present; OCR, registry checks and 1C exchange are not.

A small, reskinnable design system and app shell shared by every demo built from
`project-flow`. The goal is a demo that looks considered and current on day one —
elegant, minimal, with quiet motion — while the architecture (tokens → base →
components → layout) carries straight into the real product.

> This is the **starting point**, not the brand. Set the direction for each product
> below, then reskin by editing tokens — not components.

## Direction

State the product's register in one paragraph when you reskin: who uses it, in what
setting, and the feeling to aim for. Keep the default instincts: **restraint over
decoration** — one accent, hairline borders, generous whitespace, a tight type
scale. Let the data and the primary action be the only loud things on screen.

## How it is built (token-first, like mature product teams)

Everything flows one direction, so a change upstream is felt everywhere and nothing
is styled twice:

```
tokens.css  →  base.css  →  components.css  →  layout.css
(roles)        (reset,       (buttons, cards,    (review workspace)
               type, a11y)    inputs, chart…)
landing.css  →  presentation page only
```

- **`tokens.css` owns the workspace theme.** Colour, type, spacing, radius,
  shadow, motion and layout are semantic roles (`--surface`, `--accent`, `--text`…).
  Components read roles, never raw values, so one edit retints the whole product in
  both themes.
- Colour is authored in **OKLCH** (perceptually uniform). The accent pivots on one
  hue angle, `--h-accent` — change it and the accent, soft tints and chart series
  all move together.
- **No build step, no framework, no web-font request.** Plain HTML/CSS/JS: instant
  to host on a free static tier, fast, private, and trivial to hand to a developer.

## Colour

Semantic roles only (defined for light and **re-stepped** for dark — never an
automatic inversion):

- Surfaces: `--bg`, `--bg-elevated`, `--surface`, `--surface-2`, `--surface-3`
- Lines: `--hairline`, `--hairline-strong`
- Text: `--text`, `--text-muted`, `--text-subtle`, `--text-on-accent`
- Accent: `--accent`, `--accent-hover`, `--accent-soft`, `--accent-ring`
- Status (reserved, fixed hues): `--success`, `--warning`, `--danger` (+ `-soft`)

Rules: one accent hue carries identity and the single primary action. Status colours
are reserved for state and always ship with an icon or text — **never colour alone**.
Hold contrast to **WCAG 2.2 AA** (body text ≥ 4.5:1). To rebrand, change `--h-accent`
first; only touch individual roles if the hue needs a nudge for contrast.

## Typography

One system sans (`--font-sans`: Inter if installed, else the system stack). A tight
scale (`--text-xs … --text-4xl`) with negative tracking on large headings. Body stays
under ~70 characters per line. No display or serif face — large numbers use the same
sans with proportional figures; reserve `tabular-nums` for columns that must align.

## Layout & components

- **Presentation**: product purpose, three interactive workflow steps, a live VAT example, user segment, 100-document pilot and explicit prototype limits. Main action opens `review.html`.
- **Workspace**: document queue, original and editable fields in one review screen. At 1060px the queue moves above the review panels; the sidebar becomes a drawer below 860px; at 740px the original and fields stack.
- **Kit**: buttons, inputs, status chips, tables and toasts. Compose these; add a component only when a repeated need appears.
## Motion

The presentation includes a user-triggered VAT correction, workflow steps, pricing hypothesis switch, details disclosure and compact mobile menu. Hover, focus and theme transitions stay short; the global reduced-motion guard turns them off.
## Data visualisation

The starter kit includes a mini chart for future screens that need real data; it is not used on the document review screen. Follow the project dataviz guidance before adding charts, including a table view and an accessible description of the trend.
## Accessibility checklist (every screen)

Manual preview on 07.12.2026 covered wide layout, 320px layout and light/dark themes. The VAT warning remained visible until the amount matched the selected rate and the accountant checked manual confirmation. Zoomed 200% and keyboard-only use still need a dedicated accessibility pass before a production pilot.

- [ ] Visible keyboard focus on all interactive elements; logical tab order; skip link.
- [ ] Semantic HTML and ARIA (`aria-current`, `role="switch"`/`tab`, live region for toasts).
- [ ] Text contrast ≥ AA; status never by colour alone.
- [ ] Works at 320px and zoomed to 200%; honours reduced-motion and dark mode.
- [ ] All controls reachable and operable without a pointer.
