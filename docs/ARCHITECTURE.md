# Architecture

```
You (VS Code) ── git push ──▶ GitHub (single source of truth)
                                 │
              ┌──────────────────┼───────────────────────┐
              ▼                  ▼                       ▼
        Netlify (auto)     GitHub Actions CI       GitHub Actions deploy
        serves web/        syntax + backend tests   Supabase db + functions
              │                                          │
              ▼                                          ▼
   mycreatordesk.co.in ──▶ Supabase (Postgres + Auth + Edge Functions) ──▶ Meta Graph API, Razorpay
```

| Folder | What | Deployed by |
|---|---|---|
| `web/` | Website (static HTML/CSS/JS) | Netlify, automatically on push to `main` |
| `supabase/migrations/` | Every database change as SQL | Actions "Deploy backend" (manual) |
| `supabase/functions/` | Edge Functions `api`, `razorpay-webhook` | Actions "Deploy backend" (manual) |
| `supabase/tests/` | Security and API tests | CI on every PR |
| `legacy/apps-script/` | Old Google Sheets backend, not used by the live site | nothing |
| `docs/` | Notes, runbooks | nothing |

## Rules
1. Nothing is edited directly in the Supabase or Netlify dashboards. Change the code, open a pull request, merge.
2. `main` is always live. Work on branches like `feature/xyz`; merge only when CI is green.
3. Database changes: `supabase migration new what_changed`, write SQL, never edit an old migration.
4. Secrets are never in the repo (see `.env.example`).
