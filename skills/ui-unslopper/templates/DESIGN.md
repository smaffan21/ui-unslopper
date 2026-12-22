# Design

The visual system for <Product>. The living reference is `design-system/index.html` (open it in a browser); its tokens are `design-system/tokens.css`. The reference study is `design/references/ANALYSIS.md`.

## Direction

<One or two sentences: the idea, and which references it comes from.>

Signatures:

- **<Signature 1>:** <what it is and why it belongs to this product>.
- **<Signature 2>:** <optional>.

## Tokens

| Role | Token | Value |
| --- | --- | --- |
| Page | `--bg` | |
| Alt section | `--bg-2` | |
| Ink / secondary / muted | `--ink` / `--ink-2` / `--ink-3` | |
| Lines | `--line` | |
| Accent | `--accent` | (hover: ) |
| Status | `--ok` / `--warn` / `--bad` | |
| Display font | `--font-display` | |
| Body font | `--font-body` | |
| Type scale | `--text-*` | 12 / 14 / 16 / 18 / 24 / 30 / 48 |
| Radius | `--radius-sm` / `--radius` / `--radius-lg` | |
| Spacing | `--space-*` | 4 / 8 / 12 / 16 / 24 / 32 / 48 / 72 / 112 |
| Motion | `--ease-out` / `--dur-press` / `--dur-ui` | cubic-bezier(0.23, 1, 0.32, 1) / 160ms / 200ms |

## Rules

1. One accent; status colours only report status.
2. <Product-specific rule>
3. <...>

House rules apply unless an exception is listed here with its reason.

## Exceptions and checker notes

- <Rule or detector finding> : <why it is right for this product>.

## Status

- v0.1, <date>: sheet built and checked at 1440px and 390px.
- Approved by <name> on <YYYY-MM-DD>.   <-- only the user's approval adds this line
