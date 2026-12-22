# The design sheet

A design sheet is one HTML page inside the project that shows every visual decision as working UI. It is the contract: once approved, every page is assembled from it. A sheet beats a document because the user can judge it by eye, and the agent can copy real markup instead of reinterpreting prose.

Files:

```
DESIGN.md                    decisions, tokens table, rules, status and approval
design-system/index.html     the sheet itself
design-system/tokens.css     CSS variables (colour, type, space, radius, motion)
design-system/sheet.css      styles for the sheet page's own layout only
design/BRIEF.md              step 1
design/references/           captures (gitignored) and ANALYSIS.md
```

In a framework project, keep the sheet as a static page or a route (`/design-system`) that imports the real components, so the sheet cannot drift from the product.

## What goes on the sheet

1. **Header:** product name, version, date, one paragraph on the direction and the references it came from, links to DESIGN.md and ANALYSIS.md.
2. **Colour:** every token as a swatch with its name, value and role ("Pen: primary actions and strikes"). One line on the accent rule.
3. **Type:** each step of the scale with its size, weight, tracking and a real line from the product. Fonts named, with where they load from.
4. **Space, radius, depth:** the spacing steps drawn to scale, the radii, and the one rule for borders and shadows.
5. **Icons:** the set, the stroke, every icon the product uses.
6. **Buttons:** primary, secondary, quiet, destructive; resting, hover, press, focus, disabled, loading. Sizes.
7. **Forms:** inputs, selects, checkboxes, radios, toggles, labels, help text, error and success states, a complete small form.
8. **Content blocks:** cards (only if the product has repeated items), list rows, tables, badges and status, avatars.
9. **Navigation:** header, mobile menu, tabs, breadcrumbs, pagination, footer, as the product needs.
10. **Feedback:** toasts, inline notices, modals and confirmation dialogs, empty states, loading and skeletons, error pages.
11. **The product's own pieces:** whatever only this product has (a name generator's result card with its score; a dashboard's main chart; an editor's canvas). Build these properly; they carry the identity.
12. **Page patterns:** two or three key screens or sections assembled from the parts: a hero, a pricing block, a settings page, a dashboard home.
13. **Motion and interaction:** easing and duration tokens, press and hover behaviour, enter and exit, reduced motion. Demonstrate them live.
14. **Rules:** the numbered do and don't list for this product (from the house rules, the study's "leave" list and the user's notes).

Every specimen uses real content. Hovering a specimen can reveal its markup to copy; optional but useful.

## DESIGN.md

Short. Use `templates/DESIGN.md`. It holds the direction, the tokens table, the rules, the references used, false positives from the checkers, and a Status section that ends with the approval line once the user approves. It points to the sheet for everything visual.

## Quality bar before showing the user

- Looks right at 1440 and 390, no overflow, no overlaps.
- Passes the house rules, the taste lint and inspector, and the Impeccable detector (or each finding is noted as a false positive).
- Every colour and size on the page comes from `tokens.css`.
- A stranger could build a new page from it without asking a question.
