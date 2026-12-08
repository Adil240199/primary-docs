---
name: design-system
description: Reskin and extend the project's starter design system and app shell (tokens → components → app.html/index.html) into a presentable, modern, minimal demo. Use when building or polishing any web UI for the product, choosing colours/type/motion, or adding a UI component.
---

# Design System

Every project ships with a framework-free starter design system (`assets/css/tokens.css`,
`base.css`, `components.css`, `layout.css`; `index.html` — an app shell; `DESIGN.md`).
Reskin it — do **not** rebuild a UI from scratch or add a framework.

## Workflow

1. Read `DESIGN.md` and skim `assets/css/tokens.css`. Write the product's direction
   (user, setting, feeling) at the top of `DESIGN.md` in one paragraph.
2. **Reskin by tokens, not components.** In `tokens.css` change `--h-accent` (one hue)
   first; adjust individual roles only if contrast needs it. Update the favicon fill.
   Keep the restraint: one accent, hairline borders, a tight type scale.
3. **Compose the one flow the demo must prove** from existing components and the shell.
   Replace placeholder copy/data. Delete screens and parts the story doesn't need.
4. Add a component only for a real, repeated need — put it in `components.css` using
   tokens, so it themes automatically. Don't fork styles into a page.
5. Before any chart, follow the project's `dataviz` guidance. Hand real charts both a
   hover layer and a table view, and describe the trend in the plot's `aria-label`.
6. Verify before sharing (keep the `DESIGN.md` checklist green): light **and** dark,
   320px → wide, keyboard focus + tab order, `prefers-reduced-motion`, AA contrast,
   status never by colour alone.

## Working rules

- Motion is short, eased and purposeful, and always collapses under reduced-motion.
  Never gate meaning or content on an animation.
- No build step, no runtime framework, no remote web-font — the demo stays instant to
  host and fast to open.
- One source of truth per decision: a colour/space/type value lives in `tokens.css`,
  referenced by role everywhere else.
- Record the hosting choice and demo plan in `docs/PLAN.md`; owner decisions in
  `docs/owner-todo`.
