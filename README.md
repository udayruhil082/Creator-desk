# My Creator Desk

Influencer vetting for brands and agencies: look up an Instagram creator by handle, check audience quality and
engagement, and share a PDF report. Multi-company, with plans and Razorpay billing.
Live: https://mycreatordesk.co.in

```
web/        website (static, served by Netlify)
supabase/   database migrations, Edge Functions, tests
legacy/     old Apps Script backend (unused)
docs/       architecture and deploy runbook
scripts/    small dev helpers
.github/    CI and deploy workflows
```

## Run locally
```
npm run dev      # website on http://localhost:3000 (add ?preview for sample data)
npm run check    # syntax-check the website scripts
```
Backend tests: see `supabase/README.md`. Workflow and deploys: `docs/DEPLOY.md`. Big picture: `docs/ARCHITECTURE.md`.
