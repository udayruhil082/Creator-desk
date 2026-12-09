-- Campaign analysis: each Instagram campaign post keeps its latest content review
-- (performance vs the creator's own recent posts, caption, timing, format and disclosure checks).
alter table public.campaign_posts add column if not exists analysis jsonb;
