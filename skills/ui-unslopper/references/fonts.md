# Fonts

A typeface is the fastest tell. Ask an agent for a landing page with no direction and it picks from a short list, because those faces fill its training data (shadcn, Vercel templates, Tailwind starters, Awwwards clones). People now recognise that list on sight.

The rule: **never let an AI-default face be the product's identity** (headings, hero, logo-adjacent type). Some of them are fine as a quiet body or interface face when chosen on purpose, which the tables say.

Checked against posts on X and design write-ups, December 2026. Refresh this list now and then: as agents learn to avoid one face they converge on the next.

## The AI defaults

| Face | Why it reads as AI | Still OK as |
| --- | --- | --- |
| Inter | The default of defaults; named first in nearly every "AI slop" list | Body and UI text in dense apps (tables, settings) with tabular numbers, under a different display face |
| Geist, Geist Mono | Vercel and shadcn starters | Same as Inter, sparingly |
| Space Grotesk | What models switch to when told "not Inter" | Nothing; pick something else |
| Instrument Serif | The serif-italic accent word in every AI hero | Nothing; designers complain it has been worn out |
| Bricolage Grotesque | Named on X as one of three faces to ban from agents | Nothing new |
| Fraunces | Same X list; the "tasteful" serif on cream pages | Nothing new |
| Plus Jakarta Sans, Manrope, Sora | The next ring of defaults in generated UI | Body text, if the display face carries identity |
| Poppins, Montserrat | Template and Canva defaults | Nothing new |
| Satoshi, Telegraf, Barlow | Passed around on X as "fonts for AI designs", so agents and their users converge on them | Only with a strong reason |
| DM Sans | Common in generated UI | A clean body face under a characterful display face |
| JetBrains Mono, any mono | Used for labels to look "technical" | Code, IDs, aligned numbers only |
| Roboto, Arial, system-ui on the web | The fallback when no font was chosen | Native Android (Roboto is the platform face) |

## Good choices

Free unless marked. Check every licence for your use.

**Sans for interface and body**
- IBM Plex Sans (also Plex Serif and Plex Mono): sturdy, a bit mechanical, very complete. Free.
- Public Sans, Source Sans 3, Libre Franklin, Work Sans, Archivo: plain, honest workhorses. Free.
- Hanken Grotesk, Schibsted Grotesk, Familjen Grotesk, Albert Sans, Onest, Golos Text: grotesks that are not yet worn out. Free.
- Atkinson Hyperlegible: for products where reading matters most (health, education, accessibility). Free.
- Red Hat Text and Red Hat Display: friendly but firm. Free.
- Inter or DM Sans: as said above, as the quiet body face only.

**Display and identity**
- PP Neue Montreal (Pangram Pangram): neutral, Swiss, modern. Free to try for personal use; commercial use needs a licence.
- Pangram Pangram's other faces (PP Mori, PP Editorial New, PP Formula): same licensing model.
- Söhne, Untitled Sans (Klim), GT America, GT Walsheim (Grilli Type), ABC Diatype, ABC Favorit (Dinamo), Suisse Int'l (Swiss Typefaces), Neue Haas Grotesk: what well-known product companies actually use. Paid.
- General Sans, Switzer, Supreme (Fontshare): free for commercial use, less seen than Satoshi.
- Archivo Black, Anton for loud condensed display; Familjen Grotesk or Schibsted Grotesk at heavy weights.

**Serif**
- Newsreader, Literata, Source Serif 4, Spectral, Crimson Pro, Gelasio, Young Serif: for reading-heavy products and editorial pages. Free.
- GT Sectra, Tiempos (Klim), Canela: paid editorial serifs.

**Native mobile**
- iOS: SF Pro (the system face) is not slop; it is native. A brand face for large titles is optional.
- Android: Roboto or Google Sans Flex as the system face; same logic.

## How to choose

1. Look at what the references in the study use (`tokens.json` lists fonts per site). Take the kind of face, not the exact face, unless it is licensed for you.
2. Pick the identity face first (headings), then a body face that stays out of its way. One family for both is often best.
3. Set real sample lines from the product at each step of the scale on the design sheet, and judge them at 1440 and 390.
4. Self-host or use `next/font` so text does not jump when the font loads.
5. Record the choice, where it loads from and its licence in DESIGN.md.
