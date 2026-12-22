# Refine mode

The UI exists. Find what makes it look generic or AI-made, fix it in rounds, and show the difference. Refining keeps the product's identity, content and behaviour; it removes the slop and raises the craft. It is not a redesign: if the look itself is wrong, say so in the report and offer a Strategy or Build run.

Follow the run in `SKILL.md`: inspect, plan, stop, do, verify, report. Paths like `references/...` are in this skill's folder (`<skill>`).

## 1. Inspect

Write `1-context.md` and take the before shots. Change nothing.

1. **Scope candidates:** which screen, component, flow or whole app the user means. If they did not say, the most visible surface (home, main screen).
2. **The yardstick:** an approved `DESIGN.md` and design sheet if the project has one (refine toward it); otherwise `references/house-rules.md` and the best products in the category.
3. **Before screenshots** in `before/`: web: `node <design-taste-frontend>/scripts/inspect.mjs <url-or-file> --out design/runs/<run>/before` (1440, 768, 390); apps: each screen in scope. Look at them before reading code.
4. **The slop scan** (read-only). Collect every finding:
   - **AI tells (house rules Part A).** Look at the screenshots, then search the styles and markup:
     - shadows at rest: `box-shadow`, `shadow-` utilities on cards, buttons, images
     - gradients and glows: `gradient`, `bg-gradient`, `drop-shadow`, decorative `blur`, `bg-clip-text text-transparent`
     - purple and indigo: `violet`, `indigo`, `purple`, hexes in the 250 to 290 hue range
     - default fonts as the heading or brand face: `Inter`, `Geist`, `Space Grotesk`, `Instrument Serif`, `Bricolage`, `Fraunces`
     - pills and badges on every row, eyebrow labels, `uppercase` with wide tracking on small text, emoji in UI strings, icons in tinted circles or squares, `01 02 03` numbering, cards in cards, a border on every block
     - the template landing page order (hero, logos, three icon cards, stats, testimonials, pricing, FAQ, CTA)
   - `design-taste-frontend`: its source checks (`scripts/lint.mjs` in older versions; newer versions list their check scripts in their SKILL.md), plus the inspector's findings from the before shots.
   - `impeccable`: `scripts/impeccable detect`, `critique` (scored), `audit` (accessibility, performance, responsive).
   - `emil-design-eng`: press feedback, hover on real pointers only, easing and duration, `transition: all`, entrances, focus, reduced motion.
   - `web-design-guidelines` on the components in scope.
   - `ux-copy` and `stop-slop` on every visible string; standard UI parts in standard wording.
5. **Findings file:** write `findings.md` in the run folder, one line per finding (where, what is wrong, the fix, how big a change it is), ranked:
   1. AI tells
   2. Hierarchy and focus (no focal point, everything the same weight, competing accents)
   3. Type (too many sizes and weights, default faces, headlines over two lines)
   4. Spacing and alignment (uneven gaps, drifting edges, cramped touch targets)
   5. Colour and contrast (decorative colour, text under 4.5:1)
   6. Interaction and motion
   7. Copy
   8. Responsive and accessibility

## 2. Plan

Write `2-plan.md` from `templates/plan.md`:

- **Scope:** the screens and files the fixes will touch, and nothing else.
- **Rounds:** which findings go in round 1, 2 and 3 (three to five each, top of the ranking first).
- **Split the findings in two:**
  - *Removals* that only take slop away (a shadow, a badge, a gradient, an eyebrow): these can go ahead once the plan is approved.
  - *Look changes* (a font, a colour, a layout, a new component): each is listed as a decision for the user, with a recommendation.
- **Checks:** the Verify list below.

Stop: show the top findings in plain words and the plan, and wait for "go" and the user's answers on the look changes.

## 3. Do

For each round in the plan:

1. Apply that round's fixes, and only those. Prefer removing to adding: most slop is extra decoration.
2. Use the impeccable refine command that fits each fix: `quieter` (loud UI), `distill` (clutter), `typeset` (type), `layout` (spacing and rhythm), `clarify` (copy), `harden` (error, empty and edge states), `adapt` (screen sizes), `polish` (the final pass).
3. Stay inside the existing tokens or the approved sheet. A fix that needs a new value adds a token, never a one-off.
4. Screenshot into `round-N/` and log in `3-log.md`: findings fixed, files changed.

## 4. Verify → `4-checks.md` and `after/`

1. Re-run the full slop scan from Inspect on the scope.
2. Every round-1 to round-3 finding is fixed or listed as left, with the reason.
3. No new findings were introduced (compare with `findings.md`).
4. Before and after screenshots at every size, side by side.
5. Nothing outside the plan's scope changed (check the diff).

## 5. Report → `5-report.md`

- Before and after screenshots, what changed, what is left and why.
- If the project has no design sheet: offer a Build run so the fix lasts. `impeccable document` writes a DESIGN.md from the cleaned code and `impeccable extract` pulls its tokens and components, which gives Build a head start.
- If the user corrected a design decision, write it into DESIGN.md.
