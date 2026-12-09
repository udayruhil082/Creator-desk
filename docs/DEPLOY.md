# Deploy & daily workflow

## Day to day
```
git checkout main && git pull
git checkout -b feature/short-name
# ...edit in VS Code, test with:  npm run dev   (http://localhost:3000)
npm run check
git add -A && git commit -m "What and why"
git push -u origin feature/short-name
# open a Pull Request on GitHub. Netlify builds a preview link; CI runs. Merge when green.
```
Merging to `main` makes Netlify publish the site automatically.

## One-time: GitHub secrets (repo > Settings > Secrets and variables > Actions)
`SUPABASE_ACCESS_TOKEN`, `SUPABASE_DB_PASSWORD`, `SUPABASE_PROJECT_REF` (= appdoslighvkqifmlyds).

## One-time: let the CLI know the live DB already has the migrations
The live database was created before the CLI existed, so mark existing migrations as applied
(this changes only the history table, not your data):
```
supabase login
supabase link --project-ref appdoslighvkqifmlyds
supabase migration list
supabase migration repair --status applied 20261024000000
supabase migration repair --status applied 20261028000000
supabase migration list     # Local and Remote columns must now match
```
After that, `supabase db push` and the "Deploy backend" action are safe to use.

## Staging environment (recommended before real customers)
Create a second Supabase project (e.g. `creator-desk-staging`), link a Netlify branch deploy to it, and run
new migrations there first. Do this before taking live payments.

## Edge Function secrets
`supabase secrets set JWT_SECRET=... RAZORPAY_KEY_ID=... RAZORPAY_KEY_SECRET=...`
