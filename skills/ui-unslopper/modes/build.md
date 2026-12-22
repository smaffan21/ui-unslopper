# Build mode

Set up an app's design and build from it. The rule: **no UI is built before there is an approved design sheet, and every UI after that is built from the sheet.**

There are two kinds of Build run. Decide which in Inspect:

- **Set-up run:** the project has no approved sheet. Steps B1 to B7 below. Long; the user decides at three points.
- **Sheet run:** the project has an approved sheet (`DESIGN.md` contains `Approved by ... on <date>`). Steps S1 to S3 below. Short.

Follow the run in `SKILL.md`: inspect, plan, stop, do, verify, report. Paths like `references/...` are in this skill's folder (`<skill>`); `design/...` and `design-system/...` are in the user's project.

## 1. Inspect

Write `1-context.md` with:

- Is there a `DESIGN.md`, a design sheet, a `design/STRATEGY.md` from a Strategy run, or unfinished runs in `design/runs/`? Approved or not?
- What the app is and who it is for (README, AGENTS.md or CLAUDE.md, docs, landing copy, package files).
- Platform and stack: framework, styling system, where styles and components live today.
- Every screen or section, from the routes or navigation, with its one job.
- Screenshots of the main screens now, in `before/` (web: `node <design-taste-frontend>/scripts/inspect.mjs <url> --out design/runs/<run>/before`).
- For a sheet run: which tokens and components the request needs, and whether the sheet already has them.

## 2. Plan

Write `2-plan.md` from `templates/plan.md`. For a set-up run the steps are B1 to B7 and the decision points are: reference picks (B2), the direction (B3), the sheet (B7). For a sheet run the steps are S1 to S3, and the decision point is any new pattern the sheet lacks.

Stop and wait for "go".

## 3. Do: set-up run

### B1. Understand the app → `design/APP.md`

1. What it is and who it is for, in plain sentences.
2. Platform and stack.
3. Every screen with its one job.
4. What exists today: current colours, fonts and components, and what already works and must be kept.
5. The components it needs: buttons, inputs, lists, cards, navigation, sheets, tables, charts, empty and loading states, and the product's own pieces.
6. What only this product has: its name and what it means, real numbers, materials, the one constraint.
7. Surface type: persuade (marketing), operate (app, dashboard), read (docs) or experience (portfolio). For mobile also read `references/mobile.md`.

Ask the user, in one message, only what you could not find out, including: "Any apps or sites whose look you like for this?"

### B2. References → `design/references/` (method: `references/reference-study.md`)

1. If you have past studies (see `SKILL.md`), open one or two to see what good looks like. Reuse one only if this app is in the same category or serves the same people.
2. Choose 10 to 40 sites: the user's favourites; the best in the same category; products the same users love; two or three craft anchors for the surface type. Write them to `design/references/sites.txt` (`slug url` per line, `# Group` lines between groups).
3. Capture: `node <skill>/scripts/capture-refs.mjs design/references --list design/references/sites.txt`. App screens behind a login: save screenshots by hand into `design/references/<app>/`, one line each on what it shows.
4. Gallery: `node <skill>/scripts/gallery.mjs design/references`.
5. **Decision point:** the user opens `design/references/index.html`, presses Keep on what they like and pastes the list back. Save it as `design/references/PICKS.md`. Do not continue without picks.
6. Read the picked sites' screens one by one and write `design/references/ANALYSIS.md`: what they share (numbers from `tokens.json`), the screen or section vocabulary, what we take, what we leave and why, and one or two signatures that come from this product.
7. Add `design/references/**/*.jpg` and `**/*.png` to `.gitignore`. Learn principles and proportions; never copy copy, logos, illustrations or signature assets.

### B3. Direction and prototype → `DESIGN.md` (direction) and `design/prototype/`

1. Write two or three directions in one or two sentences each, with signatures, type (checked against `references/fonts.md`) and colour. If a Strategy run already chose one, start from it.
2. Build a quick clickable prototype of the main screen (one HTML page, or a Claude artifact where available) with a switch for each open question: the direction, light or dark, where settings sit, how a picker shows, the type pairing.
3. **Decision point:** the user tries the switches and chooses. Record every choice in DESIGN.md (template: `templates/DESIGN.md`).

### B4. Interaction and motion → `DESIGN.md` (motion section)

Load `emil-design-eng` and decide: easing curves, durations, what animates and what never does, press feedback, hover only on real pointers, enter and exit, focus, popovers, sheets, toasts, reduced motion. Write them as tokens (`--ease-out`, `--dur-press`, `--dur-ui`) and short rules.

### B5. Tokens and components → the project's own code

- Tokens in code: colour roles, type scale, spacing, radii, borders, motion (CSS variables, a Tailwind theme, a React Native theme object, Flutter ThemeData).
- Components in the project's component folder: every part listed in `design/APP.md`, in every state (rest, hover, press, focus, disabled, loading, error, empty), plus the product's own pieces.
- A guard against drift: a lint rule or theme hook that blocks raw colours and sizes outside the tokens.

### B6. The design sheet → `design-system/` and `DESIGN.md`

The sheet shows the real components: `design-system/index.html`, or a `/design-system` route that imports them. Contents: `references/design-sheet.md` (foundations, every component in every state, two or three key screens assembled from the parts, motion shown live, the numbered rules). Real content from the app, never lorem ipsum. Fill in DESIGN.md: direction, tokens table, rules, references used, exceptions.

### B7. Approval → `DESIGN.md` (status)

Runs after Verify (below). **Decision point:** show the sheet (screenshots and the path or URL) with three lines: the direction, which references it came from, what the checks found and fixed. Apply changes to the sheet and components, not to pages, and check again. When the user approves, add `Approved by <name> on <YYYY-MM-DD>.` to DESIGN.md's Status, and add to the project's CLAUDE.md or AGENTS.md:

> UI: follow DESIGN.md and design-system/. Read both before any UI change. New patterns go into the sheet first and need approval.

Never mark a sheet approved yourself.

## 3. Do: sheet run

- **S1.** Read DESIGN.md and the sheet. List the tokens and components the change uses.
- **S2.** Anything the sheet lacks: **decision point.** Add it to the sheet and components first, in the same style, show the user, then use it. A trivially consistent addition (one more icon from the same set) can go in with a note in the log.
- **S3.** Build the change from the sheet's tokens and components only. No new colours, sizes, radii, shadows or one-off components.

## 4. Verify → `4-checks.md` and `after/`

Run every check on what this run built (the sheet and components in a set-up run, the changed screens in a sheet run):

1. House rules Part A (`references/house-rules.md`): every item passes. Part B changes have a reason in DESIGN.md.
2. `design-taste-frontend`: its browser inspector `scripts/inspect.mjs` at 1440, 768 and 390, and its source checks (`scripts/lint.mjs` in older versions; newer versions list their check scripts in their SKILL.md). A failing check means not done.
3. `impeccable`: `scripts/impeccable detect`, then `critique` (scored) and `audit` (accessibility, responsive).
4. `emil-design-eng`: every interaction against the B4 rules.
5. `web-design-guidelines` on the changed components.
6. `ux-copy` and `stop-slop` on every new or changed string.
7. Sheet run only: screenshot the new screen next to the sheet; it must look like the same product.
8. Look at the `after/` screenshots yourself and fix the three worst problems. At most three rounds.

Record pass, fixed or left (with the reason) for each. False positives get a line in DESIGN.md.

## 5. Report → `5-report.md`

Set-up run: the direction, the references it came from, what the checks caught, the sheet's location, and the approval status. Sheet run: what was built, the before and after, and any sheet additions. When the user corrects a design decision, update DESIGN.md and the sheet in the same run.
