---
name: motion-system
description: How DataLens moves. Read before adding or changing any animation, transition or landing-page effect in this repo.
---

# DataLens motion system

Motion here has a job: show what the product does, or confirm what the user just did. Decoration that
moves on its own is the exception, and there is exactly one of it per page.

## The signature moment
The landing hero replays the bundled public/sample/orders.csv being profiled (src/components/ProfileReplay.tsx): columns land one by one with a stamped type, null bars fill, distinct counts tick up and four real issues get flagged (40 duplicate ids, 10.9% missing ratings, mixed types in delivery_days, a constant currency). Recompute the figures if the sample changes.

Keep it a pure function of elapsed time (derive every state from `t`), pause it when off-screen
(IntersectionObserver), and show its most telling frame, static, under `prefers-reduced-motion`.

## Where motion lives
- Landing: ProfileReplay (signature). Everything else on the landing page stays still.
- Workspace: tab and view switches, chart entrances (ECharts), cleaning recipe confirmations, button press feedback (they press into their hard shadow).

## Tokens
Neo-brutalist: 2px black borders, hard offset shadows (6-8px), signal yellow --accent #efe904, --magenta for type problems, --bad for issues. Display font var(--display) uppercase for headlines, var(--mono) for anything computed.

## Rules
- Animate `transform` and `opacity` only (`clip-path` and SVG `stroke-dashoffset` are fine). Never `width`, `height`, `top`, `left` or `transition: all`.
- Curves: entering/exiting `cubic-bezier(0.23, 1, 0.32, 1)`; moving on screen `cubic-bezier(0.77, 0, 0.175, 1)`; colour/hover `ease`; constant motion `linear`. Never `ease-in` on UI.
- Durations: press 100-160 ms, popovers 150-250 ms, panels 200-400 ms. Explanatory landing motion may be longer.
- Enter from `scale(0.95-0.97)` + `opacity: 0`, never `scale(0)`. Exit the way you entered.
- Hover motion only inside `@media (hover: hover) and (pointer: fine)`. Buttons get press feedback (`scale(0.97)` on `:active`).
- No fade-and-slide-up on every section and no hover lift on every card: that is the generic look this project avoids.
- Anything a user can trigger repeatedly uses transitions (they retarget), not keyframes (they restart).
- Every animation ships with its `prefers-reduced-motion` variant: fewer and gentler, opacity instead of movement.
- Check the result in a browser: watch it at 2-5x slower, and on a phone width.
