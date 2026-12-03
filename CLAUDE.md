# Personal Portfolio

## Project overview

Portfolio for Vinoth Periyasamy, senior software engineer. Next.js App Router, TypeScript, Tailwind CSS v4. One theme: Drafting Table (paper and midnight ink), with a plain view.

The home page offers three paths: `/hire`, `/build`, and `/read`. Design notes are MDX RFCs. Ask (`/ask` and the home) answers only from those notes.

## Tech stack

- **Framework:** Next.js (App Router) and React 19
- **Language:** TypeScript, strict
- **Styling:** Tailwind CSS v4, design tokens as CSS variables
- **Content:** MDX in `content/case-studies`
- **Fonts:** self-hosted with `next/font` (Fraunces, Instrument Sans, JetBrains Mono)
- **Mail:** Resend, via `app/api/contact`
- **Ask:** BM25 in `lib/ask`, optional OpenAI-compatible generation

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

Career facts, projects, and skills live in `lib/profile.ts` and the MDX notes. Do not invent metrics, decisions, or team sizes. Unknowns stay marked `[metric TBD]`, `[decision TBD]`, or similar.

## Theme

Tokens are in `app/globals.css`. Light and dark only. Do not add a second palette or a dark-indigo glass look.

## Tooling

`.agents/` and `.claude/` are kept on purpose.
