# Reference study

The point of references is to replace the model's average taste with a specific, proven one. A study takes 20 to 40 minutes and decides most of the design.

## 1. Pick the sites

Aim for 6 to 15. A mix:

| Group | How many | Example (for a habit tracker) |
| --- | --- | --- |
| Sites the user named | all | whatever they said they like |
| Best in the same category | 3 to 6 | the top habit and routine apps, by reviews and design reputation |
| Same audience, other category | 1 to 3 | apps the same people use daily (a journaling app, a fitness app) |
| Taste anchors for the surface type | 2 to 3 | Linear, Stripe or Raycast for a marketing page; Linear, Attio or Notion for an app |

If you have past studies (see `SKILL.md`), look there first to see what a good set looks like. Reuse one's site list, picks and analysis only if it covers a similar product or audience; most of the time this product needs its own.

Finding new ones: search "best <category> apps", Product Hunt top products in the category, and galleries (godly.website, One Page Love, Awwwards, siteinspire, Land-book; Mobbin and Page Flows for app screens). A single designer or studio whose sites share one language is a strong source: one naming tool was built from all 42 sites by a single indie maker, which gave it a coherent voice.

For app screens behind a login, use public product pages, help-centre screenshots, Mobbin, or ask the user for screenshots.

## 2. Capture

Write the list to `design/references/sites.txt`. A `# Group` line puts the sites under it in their own folder, which the gallery turns into a filter:

```
# Same category
habitica https://habitica.com
streaks https://streaksapp.com
# Craft anchors
linear https://linear.app
```

Then:

```
node <skill>/scripts/capture-refs.mjs design/references --list design/references/sites.txt
node <skill>/scripts/gallery.mjs design/references
```

Per site you get `desktop.jpg` (full page), `mobile.jpg`, `desktop-NN.jpg` (one screen each, as a visitor scrolls) and `tokens.json` (computed fonts, sizes, weights, tracking, colours, radii and shadows of headings, body, buttons, inputs, cards, nav and footer). The gallery is `design/references/index.html`: the user opens it, presses Keep on what they like and pastes back the copied list. Save it as `design/references/PICKS.md`.

For app screens behind a login, save screenshots by hand into `design/references/<app>/NN-what-it-shows.jpg` and write one line per screen on what it shows and which pattern it is (composer, settings panel, onboarding, empty state, sign-in...). A good model: 59 screens from 15 apps, each with a one-line note and a pattern tag, and a picker page that filters by pattern.

Read the `desktop-NN.jpg` screens one by one; a full-page image is too small to judge type and spacing. Add `design/references/**/*.jpg` and `**/*.png` to `.gitignore`.

## 3. Write ANALYSIS.md

Four parts. Keep it factual and countable.

**What they share.** A table of traits with counts from `tokens.json` and the screens: page background, display face, H1 size and weight and tracking, H2, body size, button radius and weight, card treatment, shadows, accent use, imagery style. "H1 60px on 6 of 10 sites, weight 700 to 900, tracking about -1.5px" is useful; "modern and clean" is not.

**Vocabulary.** The order of sections on a marketing page, or the structure of the main screens in an app (navigation pattern, density, how tables and forms look, how empty states read).

**Take.** The specific moves this product will use.

**Leave, and why.** What they do that this product will not, each with a reason: it breaks a house rule, it is a cliché in the category, it needs proof the product does not have (testimonials, logos), or it is one site's signature.

Then add **Signatures**: one or two moves that come from this product's own material, not from the references.

## 4. Show the user

Pick the 3 to 5 strongest screens, show them, and say in one line each what you want to take. Ask what they like and dislike. Record their answers at the end of ANALYSIS.md under "Owner notes". Their reactions outrank the study.

## Rules

- Learn principles, proportions and patterns. Never copy copy, logos, illustrations, photos or a site's signature asset.
- Use the references' numbers as a starting point, then fit them to this product.
- If two strong references disagree, pick one and say why; do not average them.
