# House rules

Two kinds of rule live here.

- **Part A, the AI tells.** Hard bans. These are the patterns that make people say "this was vibe coded" at a glance. A project can break one only if the user asks for it by name.
- **Part B, defaults.** Good starting points, not law. A design sheet can change any of them on purpose: write the change and the reason in DESIGN.md.

Everything not listed is open. Different products need different looks: a phone app, a game, a kids' product, a data tool and a fashion site should not look alike. Experiment with layout, colour, type, imagery, motion and structure. The only test is that the result looks chosen for this product, not like the average of every AI-made page.

## Part A: the AI tells (hard bans)

**Surfaces**
- Soft shadow under every card or button at rest. (Floating things such as menus, sheets, popovers and toasts may have one shadow.)
- Gradients, glows and coloured shadows on buttons, cards and backgrounds. Glassmorphism panels everywhere.
- Every item in its own floating rounded card; cards inside cards; a border around every component.
- Blobs, waves, glowing orbs, mesh gradients and grain overlays as background decoration.

**Pills, badges and icons**
- A pill or badge on every row, heading or card ("New", "Popular", status pills on every list item). Use words on the meta line, and colour only for the exception.
- An eyebrow pill above the hero headline ("Introducing ...", "Now with AI").
- Icons in tinted circles or rounded squares (squircle tiles) as the default way to show features. A plain icon beside its words, or no icon.
- Emoji in headings, labels, buttons or empty states. Sparkle icons for "AI".

**Colour**
- Violet or indigo as the brand accent; purple-to-pink or blue-to-purple gradients; gradient text.
- Cream background with terracotta or serif-italic accents (the "tasteful AI" look).
- Dark navy with neon cyan or green "tech" glow.

**Type**
- The AI default faces as the identity of the product (headings, hero, brand). See `fonts.md` for the list and alternatives.
- A serif italic word dropped into a sans headline for flavour.
- Tiny all-caps tracked labels; monospace for ordinary UI text.
- Small text above every heading (eyebrow labels), and a heading plus a slogan plus a label for one subject.

**Layout and content**
- The template landing page: centred hero with two buttons, logo strip, three feature cards with icons, stats row, testimonials grid, pricing, FAQ, CTA band, all in that order.
- Greeting banners ("Good morning, Alex!") with stat tiles on app home screens.
- Numbered steps or cards (01, 02, 03) when the order means nothing.
- Decorative lines: bars under titles, rules between every block, coloured stripes on card edges.
- Invented proof: fake users, ratings, testimonials, logos, savings or crossed-out prices that never existed.
- Shimmering skeletons, bouncing entrances, everything fading up on scroll.

**Copy**
- "Unlock", "Seamless", "Elevate", "Supercharge", "Effortless", "Revolutionize", "Next-level", "Your all-in-one ...". Not-X-but-Y lines. Three-word slogan triplets. Em dashes in UI copy.

## Part B: defaults (change them with a reason)

**Type**
- At most two families. A closed type scale. Hierarchy from size, spacing and contrast before weight.
- Sentence case for headings and buttons.
- Headlines two lines or fewer on desktop. If there is room on the line, use it: no narrow `max-width` forcing early breaks.
- Load the real fonts before judging layout.

**Colour**
- One accent, used sparingly. Status colours report status only.
- No icon on a tile of its own colour family; no dark text on a strong saturated fill.
- Body text contrast 4.5:1 or more.

**Surfaces and layout**
- Lift with a border, a tone step or a blur rather than a shadow.
- Full-width bands or unframed layouts for sections; cards for real repeated items.
- One content width and one left edge across the product.

**Motion and interaction** (from Emil Kowalski's rules; see the `emil-design-eng` skill)
- Press feedback (`scale(0.97)`, about 120 to 160 ms, strong ease-out).
- Hover only on real pointers (`@media (hover: hover) and (pointer: fine)`), and never moving layout.
- Visible focus rings. Never `transition: all`. Never ease-in for things entering. Respect reduced motion.
- Motion confirms an action or explains a change; it does not perform.

**Copy**
- Plain words that say what it does. Standard UI parts (cookie banners, sign-in, errors, empty states, confirmations, footers) use the wording people know from well-known products, for example "We use cookies to improve your experience and understand how the site is used." with Accept and Decline.
- Public UI never shows internal notes, test instructions or editorial reminders.

**Images**
- Real photos and real product screens over illustration and stock 3D. Product screens on pages or slides are rebuilt at a readable size, not shrunk screenshots.

## Per platform

The tells above apply everywhere. What "good" looks like changes by platform; pick the matching path in the design sheet.

| Platform | Start from | Notes |
| --- | --- | --- |
| Marketing site | References in the same category plus craft anchors | The most room for expression. Big type, real imagery, one signature move. |
| Web app, dashboard | Linear, Attio, Notion, the best tools in the category | Density, scanability, consistency. Brand lives in small precise details. |
| Mobile app (iOS, Android, React Native, Flutter) | `mobile.md`, platform guidelines, the best apps in the category | Native patterns first: tab bars, sheets, large titles, system font allowed, 44 to 48 pt touch targets. |
| Desktop app | The OS's own apps and best-in-class tools | Native window chrome and keyboard shortcuts; quiet surfaces. |
| Slides and reports | The deck's references | Little text, one accent, vary backgrounds, no footers or rules unless needed. |
| Games, kids, playful products | References from that world | Colour, illustration and motion can go much further; Part A still applies. |

## Checking

Screenshot at the real sizes (1440 and 390 for web, the target phone for mobile) and look before calling it done: no overlaps, no clipped labels, no horizontal scroll, nothing jumping on hover or press.
