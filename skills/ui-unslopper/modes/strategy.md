# Strategy mode

Think before pixels. Decide who the UI is for, what each surface must achieve, what the category already looks like, where this product can stand out, and two or three directions to choose from. No production code in this mode; quick mockups are fine.

Follow the run in `SKILL.md`: inspect, plan, stop, do, verify, report. Paths like `references/...` and `scripts/...` are in this skill's folder (`<skill>`). The lasting output is `design/STRATEGY.md` in the user's project.

## 1. Inspect

Write `1-context.md`. Change nothing.

- What the product is, who uses or pays for it, and the situation they are in when they open it. Sources: the codebase, README, docs, the live site, past runs.
- What exists today: screenshots of the main surfaces in `before/`, and what the user says is wrong with it.
- What is fixed: brand assets, platform, stack, content, deadlines, anything that must not change.
- What is unknown. Ask the user once, in one message, only what you could not find, including what success means for this UI (sign-ups, purchases, time to finish a task, trust before paying).

## 2. Plan

Write `2-plan.md` from `templates/plan.md`: the question this run answers, which surfaces it covers, how many category products it will capture, the deliverables (S1 to S5 below), and the decision point (choosing a direction). Stop and wait for "go".

## 3. Do

### S1. Goal → `design/STRATEGY.md` (goal section)

The product in one plain sentence, the users and their situation, and what success means as something measurable.

### S2. The category's look → `design/strategy/refs/` and `design/STRATEGY.md`

1. Capture the first screens of 8 to 15 products in the category and products the same users already love: `node <skill>/scripts/capture-refs.mjs design/strategy/refs <url> ...`, then `node <skill>/scripts/gallery.mjs design/strategy/refs`.
2. **The cliché:** what most of them do (layout, palette, hero line, imagery). This product should not look like that.
3. **The gap:** what none of them show that this product genuinely has. Example: a study of 98 sites for a laptop-video product found that almost none showed a real laptop in a real room, so the page was built around real footage.
4. **The conventions to keep:** what the best of them do that users now expect.

### S3. Surfaces and hierarchy → `design/STRATEGY.md`

- Every surface (page or screen) and its one job.
- For the two or three that matter most: what the visitor must see first, second and third, and the single action wanted.
- The main flows (first run, the core task, paying, coming back) as short numbered steps, with where people hesitate.
- For apps: the shell (navigation, density, light or dark, desktop or phone first). For mobile, read `references/mobile.md`.

### S4. Directions → `design/STRATEGY.md` and optional mockups in `design/strategy/mockups/`

Two or three directions that are genuinely different. Each one:

- the idea in one sentence, tied to something only this product has
- one or two signatures (specific, ownable moves)
- the references from S2 that show it can work
- type and colour in a line, checked against `references/fonts.md` and house rules Part A
- what it costs and risks (effort, content it needs, who it might put off)

A quick mockup of the key screen per direction helps the user choose (one HTML page or a Claude artifact, with a switch between directions). End with a recommendation and why, in two or three sentences tied to the S1 goal.

### S5. Decision → `design/STRATEGY.md` (decision section)

**Decision point:** the user chooses a direction (or a mix). Record the choice and their notes.

## 4. Verify → `4-checks.md`

- Every surface in scope has a job and a hierarchy.
- Each direction is tied to S1's goal and to S2's gap, not to taste alone.
- Every direction passes house rules Part A (fonts and colours included).
- The directions are truly different: if two share layout, type and colour, merge them or replace one.
- Every claim about the product in the strategy is backed by something in Inspect.

## 5. Report → `5-report.md`

The goal, the cliché to avoid, the gap, the directions and the user's choice. Then offer a Build run, which starts from `design/STRATEGY.md` (its B1 is mostly done and the chosen direction feeds B3).
