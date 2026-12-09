# My Creator Desk: notes for Claude Code

Influencer vetting SaaS (mycreatordesk.co.in) by CREATOR DESK. Founders: Uday Ruhil and Vanshika Juyal
(always "Founder", never "co-founder").

## Stack
- `web/`: plain HTML/CSS/JS single-page app, hash routes, no build step. Served by Netlify (publish dir `web`).
  - `web/js/app.js` main app (login, lookup, dashboard, pricing, Razorpay), `landing.js` + `css/landing.css` landing page,
    `fx.js` click bubbles and scroll motion, `work.js` PDF report, `admin.js` platform admin, `config.js` public settings.
- `supabase/`: Postgres migrations, Edge Functions `api` and `razorpay-webhook` (Deno/TypeScript), tests.
  Project ref `appdoslighvkqifmlyds` (Mumbai). Row Level Security keeps companies apart; never weaken it.
- Meta Graph API (app 1113383891047813) for Instagram Business Discovery. Razorpay (test mode) for billing.
- `netlify.toml` proxies `/sb/*` to Supabase because some Indian ISPs block supabase.co.

## Rules
- Never edit `main` directly. Branch (`feature/...`, `fix/...`), commit, push, open a PR, merge when CI is green.
- Database changes: `supabase migration new <name>`, write SQL. Never edit an existing migration file.
- Never commit secrets. `.env` is ignored; names are in `.env.example`.
- Do NOT change the Facebook login scope in `web/js/app.js` (`q.scope`) without being asked: Meta App Review depends on it.
- Keep `web/js/config.js` keys public-only (anon/publishable key). Service-role key must never reach `web/`.
- Respect `prefers-reduced-motion` for any new animation.

## Design (Walnut & Teal, 60-30-10)
Birch Cream #F3EDE4 (60% background) · Walnut #3B2A20 / Maple #E6D8C4 (30% text, dark sections, cards)
· Deep Teal #17766B, hover #0F5E55 (10% buttons, links) · Amber Honey #E9A23B (tiny highlights).
Fonts: Fraunces (headings), Inter (body). The app is always light.

## Commands
- `npm run dev`: serve `web/` at http://localhost:3000 (`?preview` for sample data, no backend)
- `npm run check`: syntax-check `web/js`
- `bash supabase/tests/run.sh`: backend tests (needs local Postgres + Deno; CI runs them on every PR)
- Backend deploy: GitHub Actions "Deploy backend (Supabase)" (manual). See `docs/DEPLOY.md`.
