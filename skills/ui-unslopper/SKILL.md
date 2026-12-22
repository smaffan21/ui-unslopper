---
name: ui-unslopper
description: Make interfaces that don't look AI-made, with a fixed, checkable process instead of random edits. One skill, three modes. Build sets up an app's design from scratch (understand the app, collect real references, prototype the picks, build an approved design sheet and components, check everything) and then builds every screen from it. Refine takes existing UI that looks generic, sloppy or vibe coded, scans it for the AI tells, and fixes it in rounds with before and after screenshots. Strategy thinks before pixels (who the UI is for, what each screen must do, what the category looks like) and offers two or three directions to choose from. Every run inspects first, writes a plan the user approves, does only what the plan says, checks the result and reports. Use for any website, landing page, web app, mobile app, desktop app, dashboard, component or slide work, and whenever the user says unslop, polish, redesign, "make it not look AI", "set up the UI" or asks how their UI should look.
---

# ui-unslopper

Make UI that looks chosen for its product, not like the average of every AI-made page. It works because every run follows the same order: **inspect, plan, do, verify, report.** Nothing is changed before there is a written plan, and nothing outside the plan is changed at all.

Paths like `modes/...`, `references/...` and `scripts/...` are inside this skill's folder (`<skill>`). Everything the run writes goes into the user's project.

## The run (every mode, every time)

Each run gets a folder: `design/runs/<YYYY-MM-DD>-<mode>-<short-name>/`. Each phase leaves its file there. A phase is not done until its file exists.

| Phase | What happens | Leaves behind |
| --- | --- | --- |
| **1. Inspect** | Find out what is there before deciding anything: the project, its stack, its screens, any `DESIGN.md`, design sheet or past runs, and screenshots of the current UI. Read the mode file's Inspect list. Change nothing. | `1-context.md` and `before/` screenshots |
| **2. Plan** | Choose the mode (below) and say why in one line. Write the plan from the mode file's Plan template: the goal, what is in scope (screens, components, files), what is out of scope, the steps, the checks that will prove it worked, and where the user must decide. | `2-plan.md` |
| **Stop** | Show the plan in a few lines and wait for "go". If the user already said "just do it", post the plan and carry on. Skip this stop only for a one-line fix. | |
| **3. Do** | Follow the mode's steps in order. After each step, add a line to the log: what was done, which files changed, what it produced. Stop at every decision point the plan names. | `3-log.md` plus each step's files |
| **4. Verify** | Run the checks the plan promised (the mode file lists them) and screenshot the result. Fix what fails and run them again, at most three rounds. Record what passed, what was fixed and what was left, with reasons. | `4-checks.md` and `after/` screenshots |
| **5. Report** | Tell the user: what changed, before and after, what is left, what to decide next. Keep it short; the files hold the detail. | `5-report.md` |

Rules that hold for the whole run:

- **Scope lock.** Touch only what `2-plan.md` lists. If something outside it needs changing (another screen, a dependency, a config file, copy that states facts), stop, add it to the plan and ask. Never "while I'm here".
- **No silent decisions.** Fonts, colours, layout direction, reference picks and approval of a design sheet are the user's call. Offer options with a recommendation; don't choose quietly.
- **Facts stay facts.** Do not invent numbers, testimonials, logos or features, and do not rewrite claims. Placeholders that must not ship get a dashed outline.
- **One mode per run.** If the work turns out to need another mode (a refine that really needs a redesign), finish or stop the current run, say so, and plan a new run.
- **Resume, don't restart.** If `design/runs/` already has an unfinished run for this goal, read its files and continue from the last finished phase.

## Pick the mode

| Mode | Use it when | File |
| --- | --- | --- |
| **Strategy** | Before any pixels: "how should this look", "what should the homepage show", "what screens do we need", "plan a redesign", choosing between directions, or a request too vague to build yet. | `modes/strategy.md` |
| **Build** | A new app or surface, a redesign, "set up the UI", or any UI work in a project with no approved design sheet. Also any UI change in a project that has one: it builds from the sheet. | `modes/build.md` |
| **Refine** | The UI exists and looks generic, sloppy, cluttered or AI-made: "polish this", "unslop this", "clean this up", "review my UI", a pass before launch. | `modes/refine.md` |

How to choose, in this order:

1. The project has an approved `DESIGN.md` and the user wants something built or changed: **Build** (building on the sheet), whatever the wording.
2. The user wants a review or polish of what exists and is not asking for a new look: **Refine**.
3. The request is about what the UI should be, or is too vague to build: **Strategy**.
4. Otherwise: **Build**.
5. Still unsure: ask one question: "Should I plan the direction first, set up a design system and build from it, or polish what's there?"

Modes chain: Strategy hands over to Build; Refine can end by offering Build's design sheet so the fix lasts; Build uses Refine's scan in its Verify phase.

## Ground rules for every mode

**Not one house style.** A phone app for parents, a trading dashboard, a game and a fashion site should look nothing alike. The references and the user's taste decide the look. Experiment inside the rules.

**The AI tells are banned.** Part A of `references/house-rules.md`: resting shadows, gradients and glows, pills and badges everywhere, icons in tinted tiles, purple or indigo accents, emoji in UI, eyebrow labels, the template landing page, invented proof, and the AI-default fonts as the identity face (`references/fonts.md`). Part B is defaults that a project may change with a reason.

**References before taste.** Never design from imagination. Look at real, well-made products first (`references/reference-study.md`).

**Past studies, if you have them.** If a `KIT_PATH` file sits in this folder, it points to a kit with a `library/` of past reference studies, prototypes and design sheets from other products. Use them to see what each step should produce; reuse one only when this app is genuinely close to it. No library: skip this.

## The skills this one calls

| Skill | Used for |
| --- | --- |
| `emil-design-eng` | Interaction and motion rules |
| `design-taste-frontend` | Directions for marketing pages; its source checks and `scripts/inspect.mjs` (real-browser check and screenshots) |
| `impeccable` | The detector, `critique`, `audit`, and the refine commands (`polish`, `quieter`, `distill`, `typeset`, `layout`, `clarify`, `harden`, `adapt`); `shape` for planning; `document` and `extract` to write a sheet from existing code |
| `web-design-guidelines` | Accessibility and interface-guideline review of code |
| `frontend-design` | General guidance while building |
| `ux-copy`, `stop-slop` | Every word in the UI |

If one is missing, say so in one line, give the user its install command, note it in `4-checks.md`, and run the rest. The commands:

```
npx skills add emilkowalski/skill --skill emil-design-eng
npx skills add Leonxlnx/taste-skill --skill design-taste-frontend
npx skills add pbakaus/impeccable --skill impeccable
npx skills add anthropics/skills --skill frontend-design
npx skills add vercel-labs/agent-skills --skill web-design-guidelines
npx skills add anthropics/knowledge-work-plugins --skill ux-copy
npx skills add hardikpandya/stop-slop
```

Screenshots without `design-taste-frontend`: `node <skill>/scripts/capture-refs.mjs` captures any URL.

## Files

| File | What it is |
| --- | --- |
| `modes/strategy.md` | Product and users, the category's look, screens and hierarchy, two or three directions |
| `modes/build.md` | Understand the app, references, direction and prototype, motion, design sheet and components, approval, then build from the sheet |
| `modes/refine.md` | The slop scan, ranked findings, fixes in rounds, before and after |
| `references/house-rules.md` | Part A: the AI tells. Part B: defaults. Per-platform notes |
| `references/fonts.md` | AI-default fonts to avoid and good alternatives |
| `references/reference-study.md` | Choosing, capturing and analysing references |
| `references/design-sheet.md` | What a design sheet must show |
| `references/mobile.md` | The mobile path |
| `scripts/capture-refs.mjs` | Capture sites: full page, screen slices, computed styles |
| `scripts/gallery.mjs` | A gallery page to browse captures and mark picks |
| `templates/DESIGN.md`, `templates/plan.md` | DESIGN.md and run plan templates |
