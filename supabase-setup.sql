-- Run this ONCE in your Supabase project: Dashboard → SQL Editor → New query → paste → Run
-- The table name must match "wishesTable" in src/config.js

create table if not exists public.wedding_wishes (
  id          bigint generated always as identity primary key,
  name        text not null check (char_length(name) between 1 and 100),
  message     text not null check (char_length(message) between 1 and 1000),
  created_at  timestamptz not null default now()
);

alter table public.wedding_wishes enable row level security;

-- Guests can read all wishes
create policy "Anyone can read wishes"
  on public.wedding_wishes for select
  to anon, authenticated
  using (true);

-- Guests can add a wish (but cannot edit or delete)
create policy "Anyone can add a wish"
  on public.wedding_wishes for insert
  to anon, authenticated
  with check (true);
