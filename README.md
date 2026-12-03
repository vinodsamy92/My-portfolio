# Vinoth Periyasamy

Portfolio for Vinoth Periyasamy, a senior software engineer. React and Node.js, with freelance work alongside product engineering.

The site is a Next.js App Router application, ready to deploy on Vercel at [vinothperiyasamy.in](https://vinothperiyasamy.in).

## Stack

- Next.js (App Router) and React 19
- TypeScript, strict mode
- Tailwind CSS v4, with theme colors as CSS variables
- MDX design notes (`next-mdx-remote`)
- Ask Vinoth: BM25 over those notes, optional OpenAI-compatible generation
- Fonts self-hosted with `next/font`
- Resend for the contact form
- Vitest, Playwright, axe-core, Lighthouse CI
- GitHub Actions: lint, format, typecheck, unit tests, build, end-to-end tests, Lighthouse

## Theme

One theme: Drafting Table. Paper `#F3EEE4`, midnight ink `#0E131C`, vermilion `#C13F16`, blueprint lines. Fraunces, Instrument Sans, and JetBrains Mono. Light and dark only. Field Ledger and Signal Bench were removed.

Color mode follows the system until Paper or Midnight ink is saved. A head script applies it before paint. Plain view is a second, scannable layout saved the same way.

The home page has three paths: `/hire`, `/build`, and `/read`. Design notes are RFC-shaped. Ask answers only from those notes.

## Career years

The earliest role in the repository is **Software Developer at Parallel Reality in 2018**. No month is recorded, and nothing before 2018 appears in the current site or in older commits.

The site computes full years from 1 January 2018, the earliest reading of that year. On 3 December 2026 that is **8 years**, shown as `Senior Software Engineer · 8+ years`. It is not shown as 9+. A start after 3 December 2018 would still be 7 years on that date.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script              | What it does                                 |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Dev server                                   |
| `npm run build`     | Production build                             |
| `npm run start`     | Serve the production build                   |
| `npm run lint`      | ESLint                                       |
| `npm run format`    | Prettier                                     |
| `npm run typecheck` | `tsc --noEmit`                               |
| `npm run test`      | Vitest (years, contact, retrieval, refusals) |
| `npm run test:e2e`  | Playwright and axe                           |
| `npm run lhci`      | Lighthouse CI against `next start`           |

End-to-end tests start `next dev` locally. In CI they run against `next start` after the build.

## Environment

Copy `.env.example`. The contact route does not crash when these are empty. It returns a clear error and the form keeps the mailto link.

| Variable                         | Required     | Purpose                                                                                                                      |
| -------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`                 | To send mail | Resend API key                                                                                                               |
| `CONTACT_TO_EMAIL`               | To send mail | Inbox that receives messages                                                                                                 |
| `CONTACT_FROM_EMAIL`             | No           | Verified sender. Defaults to Resend’s onboarding sender, which only delivers to the account email until a domain is verified |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | No           | Shows the Cloudflare Turnstile widget on contact and Ask                                                                     |
| `TURNSTILE_SECRET_KEY`           | No           | When set, contact and Ask reject a missing or bad token                                                                      |
| `AI_PROVIDER`                    | No           | Label for the Ask model. Default `openai`                                                                                    |
| `AI_API_KEY`                     | To generate  | When empty, Ask returns BM25 passages and does not generate                                                                  |
| `AI_BASE_URL`                    | No           | OpenAI-compatible base. Default `https://api.openai.com/v1`                                                                  |
| `AI_MODEL`                       | No           | Default `gpt-4o-mini`                                                                                                        |
| `ASK_MONTHLY_BUDGET`             | No           | Generated answers per calendar month. Default 200. Passage-only answers do not count                                         |
| `UPSTASH_REDIS_REST_URL`         | No           | Durable Ask rate limit and budget. In-memory fallback when unset                                                             |
| `UPSTASH_REDIS_REST_TOKEN`       | No           | Token for that Upstash database                                                                                              |
| `KV_REST_API_URL`                | No           | Vercel KV, used when the Upstash pair is empty                                                                               |
| `KV_REST_API_TOKEN`              | No           | Token for Vercel KV                                                                                                          |

Contact rate limiting is an in-memory window of 5 messages per 10 minutes per address. Ask allows 8 questions per 10 minutes, stored in Upstash or Vercel KV when configured, otherwise in memory. A honeypot field drops obvious bots. Questions are limited to 400 characters.

## Deploy on Vercel

1. Import this repository. Framework preset: Next.js. Root directory: the repository root.
2. Add the environment variables above. Leave Turnstile blank until you create a widget.
3. Verify a domain in Resend and set `CONTACT_FROM_EMAIL` to an address on it, for example `Vinoth Periyasamy <hello@vinothperiyasamy.in>`.
4. Attach the domain `vinothperiyasamy.in`. The canonical URL is already `https://vinothperiyasamy.in`.
5. Replace `public/resume.pdf` with the real résumé before pointing the domain at the deployment. The file in the repo is a placeholder so `/resume.pdf` resolves.

## What still needs real content

- **Résumé.** `public/resume.pdf` is a placeholder, generated by `node scripts/write-resume-placeholder.mjs`.
- **Career month and end dates.** Only start years are on file.
- **Walgreens.** Employer, title, dates, team, decisions, and any metric.
- **Agilisium.** Product name, client, team, the real architecture, decisions, and any metric. The diagram is an illustration of the named stack.
- **Adobe IDB.** Team size, sync design, and any metric. Cordova is only hinted at by an old filename.
- **Content protection and detection workspace.** RFC-0004 and RFC-0005. No client, employer, date, decision, or metric.
- **Testimonials.** Not on the page. Older quotes attributed to Nishant Pitha and Marco Pileri are cited only as source notes on the Adobe RFC.
- **Freelance availability.** The services sheet is sample copy. `[availability TBD]`.
- **Organizations that were logos only.** IBM, Accenture, and City of Westminster appeared on an older logo strip with no described engagement, so they are not listed as clients.
- **Portrait.** `src/assets/vinoth.png` is the photo from the previous site. It has a black background and is framed as a small figure.

Case studies must not grow invented numbers. Keep the `[metric TBD]` marks until the figures are real.

## Routes

- `/` three lenses and Ask
- `/hire` recruiter view and job-description match
- `/build` sample services and contact
- `/read` design-note library
- `/read/walgreens-ecommerce`, `/read/adobe-interactive-demo-builder`, `/read/agilisium-retrieval`, `/read/content-protection`, `/read/detection-workspace`
- `/ask`
- `/work` and `/work/:slug` redirect to the library
- `/privacy`, `/terms`
- `/resume.pdf`
- `POST /api/contact`, `POST /api/ask`

## License

[MIT](LICENSE)
