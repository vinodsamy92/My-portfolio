# Personal Portfolio

## Project overview

Portfolio for Vinoth Periyasamy, senior software engineer. Next.js App Router, TypeScript, Tailwind CSS v4. The default theme is Drafting Table (paper and midnight ink). Two alternate themes, Field Ledger and Signal Bench, are previewable with `?theme=`.

## Tech stack

- **Framework:** Next.js (App Router) and React 19
- **Language:** TypeScript, strict
- **Styling:** Tailwind CSS v4, design tokens as CSS variables
- **Content:** MDX case studies in `content/case-studies`
- **Fonts:** self-hosted with `next/font` (Fraunces, Instrument Sans, JetBrains Mono by default)
- **Mail:** Resend, via `app/api/contact`

## Commands

```bash
npm run dev          # localhost:3000
npm run build
npm run lint
npm run typecheck
npm run test         # Vitest
npm run test:e2e     # Playwright
npm run format
```

## Content

Career facts, projects, and skills live in `lib/profile.ts` and the MDX case studies. Do not invent metrics. Unknowns stay marked `[metric TBD]` or similar.

## Themes

Tokens are in `app/globals.css` under `[data-theme]`. Drafting Table is the default. Do not introduce a dark-indigo glass look.

## Tooling

`.agents/` and `.claude/` are kept on purpose.
