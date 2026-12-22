# Mobile apps

Same process (brief, references, Emil, anti-slop, design sheet, approval), different references and a different sheet.

## References

- The best apps in the same category, plus the best apps the same users open daily. Use Mobbin, Page Flows, App Store and Play Store screenshots, and the apps themselves.
- Apple's Human Interface Guidelines and Material 3 for the platform patterns. Native patterns are not slop; ignoring them is.
- `capture-refs.mjs` works on web apps and marketing pages; for native apps, save screenshots by hand into `design/references/<app>/` and write the same ANALYSIS.md.

## What the mobile sheet shows

- Tokens as on the web, plus: safe areas, touch target minimum (44 pt iOS, 48 dp Android), large-text behaviour (Dynamic Type or font scale to 200%), light and dark.
- A phone frame (about 375 x 812) with the real home screen built from the parts.
- Navigation: tab bar (how the current tab is marked), stack headers, large titles, back behaviour.
- Lists and rows (the main unit of most apps), swipe and long-press actions if used.
- Bottom sheets, confirmations, destructive confirmations, toasts with Undo.
- Inputs with the right keyboard types, pickers, date and time, toggles, segmented controls.
- Empty, loading, offline and error states.
- Motion: press feedback, sheet and toast timing, reduced motion. Haptics, if the app uses them.

## Rules that matter more on a phone

- The answer to "what do I need to do" is visible in about five seconds without scrolling.
- One primary action per screen, within thumb reach.
- Lists over card grids. One card per list with rows split by a quiet rule, not every row floating.
- Words over badges: timing and status go on the meta line; colour only for the exception.
- No floating action button over content unless the platform pattern genuinely calls for it; the example puts Add in the tab bar.
- Titles wrap to two lines, then ellipsis; nothing truncates at 200% text size.
- In code, ban raw colours and sizes (the example uses an ESLint rule that blocks hex values and raw font sizes in screens) and expose tokens through a theme hook and a `<Text variant>` component, so the sheet stays the only source.

## Room to experiment

Phones invite more personality than dashboards: a signature colour for each person or category, playful empty states, a custom tab bar, an illustration style. Fine, as long as Part A of the house rules holds and the platform's basic gestures still work.
