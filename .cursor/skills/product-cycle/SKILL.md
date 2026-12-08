---
name: product-cycle
description: Guide a small IT product from idea validation through market research, MVP planning, production release, and a timeboxed post-launch decision. Use when starting a product idea or moving it through a project stage.
---

# Product Cycle

Run the project's product process with short, evidence-based steps. Use the existing files in `docs/`; do not create duplicate plans or invent market evidence.

## Workflow

1. Read `docs/README.md`, `docs/IDEA.md`, `docs/PLAN.md`, and `docs/CHECKLIST.md` as applicable. Keep the product facts in those files.
2. **Discover:** identify the user, problem, current workaround, payer, alternatives, and riskiest assumptions. Separate evidence from guesses. Use `solution-scout` for focused market/OSS research.
3. **Decide:** define one target segment, one main user path, up to three MVP outcomes, a measurable value signal, and a stop condition. If evidence or feasibility is weak, propose a smaller test or stop before full build.
4. **Plan:** set a four-week release target, owners, risk checks, price/payment hypothesis, distribution channel, and release/rollback checks. If the target cannot fit, cut scope or split the release; do not hide the risk.
5. **Build and release:** deliver a testable end-to-end path early, validate it with target users, freeze new features in week three, and use the project's release checklist before production.
6. **Trial:** before release, set a review date, experiment limit, metric, and threshold in `docs/PLAN.md`. At review, recommend grow, one bounded iteration, or move to pet-project status. Record evidence and the decision in `docs/RETRO.md`; do not extend or change success criteria without explicit owner approval.
7. Put only decisions, credentials, or external actions that require the owner in `docs/owner-todo`. Continue independent work.

## Working rules

- Prefer the smallest experiment that can disprove a risky assumption.
- Research only what informs the current decision; timebox it and record sources.
- Reuse existing maintained solutions when license, security, fit, and total cost make them a better choice.
- Work in one agent by default. Do not delegate routine steps; use a skill for repeatable work and delegate only genuinely parallel or independent research.
- Keep docs concise and update the source-of-truth file instead of duplicating information.
