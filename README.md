# Vinoth Periyasamy

Portfolio for Vinoth Periyasamy, a senior software engineer. React and Node.js, with freelance work alongside product engineering.

The site is a Next.js App Router application, ready to deploy on Vercel at [vinothperiyasamy.in](https://vinothperiyasamy.in).

## Stack

- Next.js (App Router) and React 19
- TypeScript, strict mode
- Tailwind CSS v4, with theme colors as CSS variables
- MDX case studies (`next-mdx-remote`)
- Fonts self-hosted with `next/font`
- Resend for the contact form
- Vitest, Playwright, axe-core, Lighthouse CI
- GitHub Actions: lint, format, typecheck, unit tests, build, end-to-end tests, Lighthouse

## Themes

Three sheet sets share one layout. **Drafting Table is the default.** The others are previews so a single theme can be chosen later. Remove the footer switcher after that choice if you want the control gone. The query parameter keeps working either way.

| Theme          | Query             | Light                | Dark                   | Fonts                                     |
| -------------- | ----------------- | -------------------- | ---------------------- | ----------------------------------------- |
| Drafting Table | `?theme=drafting` | Paper `#F3EEE4`      | Midnight ink `#0E131C` | Fraunces, Instrument Sans, JetBrains Mono |
| Field Ledger   | `?theme=ledger`   | Day book `#F6F1E7`   | Night book `#121614`   | Newsreader, Figtree, IBM Plex Mono        |
| Signal Bench   | `?theme=bench`    | Shop light `#ECEAE3` | Night shift `#121418`  | Bricolage Grotesque, Public Sans, DM Mono |

Drafting Table uses vermilion `#C13F16` as the signal and blueprint blue for diagrams. Small link text uses a deeper vermilion in light mode (`#9A3412`) and a lighter one in dark mode (`#F0A48C`) so the pairs clear WCAG AA. Diagram lines use `#7EACDE` on midnight ink for the same reason. The other themes adjust their signal and diagram shades the same way.

Color mode follows the operating system until a Paper / Midnight (or the equivalent) choice is saved in `localStorage`. A short script in the document head applies the choice before paint.

### Drafting Table, light

![Drafting Table hero, light](docs/themes/drafting-light-hero.png)

![Drafting Table case study, light](docs/themes/drafting-light-case.png)

### Drafting Table, midnight ink

![Drafting Table hero, dark](docs/themes/drafting-dark-hero.png)

![Drafting Table case study, dark](docs/themes/drafting-dark-case.png)

### Field Ledger

![Field Ledger hero](docs/themes/ledger-hero.png)

![Field Ledger case study](docs/themes/ledger-case.png)

### Signal Bench

![Signal Bench hero](docs/themes/bench-hero.png)

![Signal Bench case study](docs/themes/bench-case.png)

## Career years

The earliest role in the repository is **Software Developer at Parallel Reality in 2018**. No month is recorded, and nothing before 2018 appears in the current site or in older commits.

The hero computes full years from 1 January 2018, the earliest reading of that year. On 3 December 2026 that is **8 years**, shown as `Senior · 8+ years`. It is not shown as 9+. A start after 3 December 2018 would still be 7 years on that date. The hero says the month is not on file.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script              | What it does                                   |
| ------------------- | ---------------------------------------------- |
| `npm run dev`       | Dev server                                     |
| `npm run build`     | Production build                               |
| `npm run start`     | Serve the production build                     |
| `npm run lint`      | ESLint                                         |
| `npm run format`    | Prettier                                       |
| `npm run typecheck` | `tsc --noEmit`                                 |
| `npm run test`      | Vitest (years, contact validation, rate limit) |
| `npm run test:e2e`  | Playwright and axe                             |
| `npm run lhci`      | Lighthouse CI against `next start`             |

End-to-end tests start `next dev` locally. In CI they run against `next start` after the build.

## Environment

Copy `.env.example`. The contact route does not crash when these are empty. It returns a clear error and the form keeps the mailto link.

| Variable                         | Required     | Purpose                                                                                                                      |
| -------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`                 | To send mail | Resend API key                                                                                                               |
| `CONTACT_TO_EMAIL`               | To send mail | Inbox that receives messages                                                                                                 |
| `CONTACT_FROM_EMAIL`             | No           | Verified sender. Defaults to Resend’s onboarding sender, which only delivers to the account email until a domain is verified |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | No           | Shows the Cloudflare Turnstile widget                                                                                        |
| `TURNSTILE_SECRET_KEY`           | No           | When set, submissions without a valid token are rejected                                                                     |

Rate limiting is an in-memory window of 5 messages per 10 minutes per address. On Vercel each instance counts on its own. A honeypot field drops obvious bots.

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
- **Content protection and detection workspace.** No public URL was on file, so those rows are not linked. Dates and employers are unknown.
- **Testimonials.** The cards are placeholders. The previous site had quotes attributed to Nishant Pitha (Adobe Experience Platform) and Marco Pileri (Intellidesign). They were not carried onto the page because this version asked for marked placeholders. The Adobe case study cites them only as source notes for the role.
- **Freelance availability.** The services sheet is sample copy. `[availability TBD]`.
- **Organizations that were logos only.** IBM, Accenture, and City of Westminster appeared on an older logo strip with no described engagement, so they are not listed as clients.
- **Portrait.** `src/assets/vinoth.png` is the photo from the previous site. It has a black background and is framed as a small figure.

Case studies must not grow invented numbers. Keep the `[metric TBD]` marks until the figures are real.

## Routes

- `/` cover sheet
- `/work` register
- `/work/walgreens-ecommerce`
- `/work/adobe-interactive-demo-builder`
- `/work/agilisium-retrieval`
- `/privacy`, `/terms`
- `/resume.pdf`
- `POST /api/contact`

## License

[MIT](LICENSE)
