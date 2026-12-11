# André Alvarado — Portfolio

Personal portfolio showcasing academic projects, software development, data analysis, Machine Learning, interests and learning journey.

## Stack
- Next.js (App Router) · React · TypeScript
- Tailwind CSS v4
- Git / GitHub · Vercel

## Run locally
1. Install Node.js LTS.
2. Clone your repository.
3. Install packages: `npm install`
4. Start development server: `npm run dev`
5. Open http://localhost:3000

## Contact API
`POST /api/contact` accepts JSON `{name,email,message}` and validates required fields, length and email format. It then delivers the message to the owner's inbox (`andrecalvarado2704@gmail.com` by default) using credentials from environment variables — no per-message activation:

- Option A (Resend): set `RESEND_API_KEY`. Optional `CONTACT_FROM_EMAIL` and `CONTACT_TO_EMAIL`.
- Option B (SMTP, e.g. Brevo/Gmail): set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` and optionally `SMTP_FROM`.

Create `.env.local` with those values for local development (never commit it). Without any credentials configured, the endpoint returns `503` instead of simulating a send.

## Before publishing
- Update GitHub and LinkedIn URLs and email in `app/page.tsx`.
- Replace project placeholder links (`#`) in `data/projects.ts`.
- Add real screenshots and evidence to `public/projects/` and update the project detail pages.
- Confirm project descriptions, tools and results are accurate.
- Deploy via Vercel by importing this repository.

## Deployment
Push to GitHub and import the repository in Vercel. Framework preset should detect Next.js automatically. Add the email credentials from the Contact API section as environment variables in Vercel (same names) so the deployed form can send.

## Learning reflection
This project brings together interface design, component-based development, TypeScript, responsive CSS, routing and API validation. The portfolio is designed as an evolving record of learning: projects should show process, evidence, decisions and limitations—not only polished outcomes.
