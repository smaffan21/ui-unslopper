<p align="center"><img src="assets/banner.png" alt="ui-unslopper: a blue pencil for your coding agent's UI" width="100%"></p>

```sh
npx skills add smaffan21/ui-unslopper
```

**ui-unslopper** is a skill for coding agents (Claude Code, Codex, Cursor and others) that stops them shipping UI that looks AI-made.

Ask an agent for a landing page with no direction and you get the average of every page it has seen: Inter, a purple gradient, a soft shadow under every card, a pill on every row, three icons in tinted squares, "Supercharge your workflow". ui-unslopper replaces those defaults with a process: look at real products first, plan before touching anything, build a design system the user approves, and check the result before calling it done.

<p align="center"><img src="assets/before-after.png" alt="A card an agent makes by default, marked up in blue pencil, next to the same card after ui-unslopper" width="100%"></p>

## How it works

One skill, three modes. The skill picks the mode from what you ask and what is in the project.

| Mode | For | What you get |
| --- | --- | --- |
| **Strategy** | Before any pixels: what should this look like, what should each screen do | The category's cliché to avoid, the gap to own, the hierarchy of each key screen, two or three directions with a recommendation |
| **Build** | Setting up an app's design, a redesign, or any change once a design system exists | A references folder from real products with a gallery to pick from, a clickable prototype of the options, components in your stack, a design sheet you approve, then every screen built from it |
| **Refine** | UI that already exists and looks generic or vibe coded | A ranked list of what gives it away, fixes in rounds, before and after screenshots |

Every run, in every mode, follows the same order, and each step leaves a file in `design/runs/` in your project:

1. **Inspect.** Read the project, screenshot what is there. Change nothing.
2. **Plan.** Write down the mode, the goal, exactly which screens and files are in scope, the steps, and the checks that will prove it worked. Wait for your go.
3. **Do.** Only what the plan says. Anything outside it means stopping to ask.
4. **Verify.** Run the checks it promised, screenshot the result, fix what fails.
5. **Report.** What changed, before and after, what is left.

It stops for you where the decision is yours: the plan, the references you like, the direction, and the design sheet.

## What it bans, and what it leaves open

The hard bans are the patterns people now read as "AI made this": resting shadows, gradients and glows, pills and badges everywhere, icons in tinted circles or squircles, purple and indigo accents, emoji in UI, small uppercase labels above every heading, the template landing page, invented testimonials and numbers, and the default AI fonts (Inter, Geist, Space Grotesk, Instrument Serif and friends) as a product's identity. [`references/fonts.md`](skills/ui-unslopper/references/fonts.md) has the list and better choices.

Everything else is open. A phone app for parents, a trading dashboard and a fashion site should look nothing alike, so there is no house style: each product gets its own look from its references and its owner's taste.

## Install

```sh
npx skills add smaffan21/ui-unslopper
```

That installs the skill for Claude Code, Codex, Cursor and the other agents the [skills CLI](https://github.com/vercel-labs/skills) supports. ui-unslopper calls seven design skills by other authors; install the ones you don't have the same way:

```sh
npx skills add emilkowalski/skill --skill emil-design-eng
npx skills add Leonxlnx/taste-skill --skill design-taste-frontend
npx skills add pbakaus/impeccable --skill impeccable
npx skills add anthropics/skills --skill frontend-design
npx skills add vercel-labs/agent-skills --skill web-design-guidelines
npx skills add anthropics/knowledge-work-plugins --skill ux-copy
npx skills add hardikpandya/stop-slop
```

If one is missing, the skill says so and carries on with the rest.

**Or everything in one go,** with this repo's installer (needs git and Node 18 or newer):

```sh
git clone https://github.com/smaffan21/ui-unslopper.git
node ui-unslopper/install.mjs
```

It installs ui-unslopper and fetches the seven companions from their authors' repositories, for Claude Code (`~/.claude/skills`) and Codex (`~/.agents/skills`). It never overwrites a skill folder it did not create.

| Option | Does |
| --- | --- |
| `--claude`, `--codex` | Install for one agent only |
| `--rules` | Also add a short rule to `~/.claude/CLAUDE.md` or `~/.codex/AGENTS.md`, so every UI task goes through the skill |
| `--no-deps` | Only ui-unslopper, without the companion skills |
| `--update-deps` | Refresh the companion skills |
| `--dry-run` | Show what would change |
| `--uninstall` | Remove everything it added |

The screenshot and reference-capture scripts need Node 22 and Chrome, Edge or Chromium.

## Use it

Open your agent in a project and ask in plain words:

- "Set up the UI for this app with ui-unslopper."
- "Unslop the homepage."
- "How should the dashboard look? Give me a few directions."
- "Review the onboarding screens before launch."

What it writes into your project:

| Path | What it is |
| --- | --- |
| `design/runs/<date>-<mode>-<name>/` | The run: context, plan, log, checks, report, before and after screenshots |
| `design/APP.md` | What the app is, its screens and the components it needs |
| `design/references/` | Captured reference products, `ANALYSIS.md`, a gallery page and your picks |
| `design/STRATEGY.md` | Directions and the one you chose |
| `DESIGN.md`, `design-system/` | The approved design system and the sheet every screen is built from |

Reference screenshots are other companies' work: the skill gitignores them and uses them only to study proportions and patterns.

## What's in the skill

```
skills/ui-unslopper/
  SKILL.md                 the run order and how a mode is chosen
  modes/                   strategy.md, build.md, refine.md
  references/              house rules, fonts, reference study, design sheet, mobile
  scripts/capture-refs.mjs capture sites: full page, screen slices, computed styles
  scripts/gallery.mjs      a page to browse captures and mark the ones you like
  templates/               DESIGN.md and run plan
```

## Built on

ui-unslopper is the process; these skills do a lot of the work inside it, and the installer fetches them from their authors:

- [emil-design-eng](https://github.com/emilkowalski/skill) by Emil Kowalski: interaction and motion craft
- [taste-skill](https://github.com/Leonxlnx/taste-skill) by Leonxlnx: art direction and a real-browser inspector (its browser client is also used by the capture script, under MIT)
- [impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus: the slop detector, critique, audit and refine commands
- [frontend-design](https://github.com/anthropics/skills) by Anthropic
- [web-design-guidelines](https://github.com/vercel-labs/agent-skills) by Vercel
- [ux-copy](https://github.com/anthropics/knowledge-work-plugins) by Anthropic
- [stop-slop](https://github.com/hardikpandya/stop-slop) by Hardik Pandya

## Licence

MIT for ui-unslopper. The companion skills keep their own licences. Brand assets are in `assets/`; their source is `brand/index.html` (`node brand/render.mjs` re-renders them), and the reference study behind them is `brand/references/ANALYSIS.md`.

Made by [Syed Affan](https://x.com/smaffan21).
