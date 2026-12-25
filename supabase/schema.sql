-- ROBLOXSTAR database starter schema
-- Run in Supabase SQL Editor after creating a project.
-- This schema stores only a user's RobloxSTAR favorites and optional suggestions.
-- Never put the service_role key in browser code.

create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 100),
  destination_url text not null check (char_length(destination_url) <= 2048),
  created_at timestamptz not null default now()
);

create index if not exists favorites_user_created_idx
  on public.favorites (user_id, created_at desc);

alter table public.favorites enable row level security;

drop policy if exists "Users can read their own favorites" on public.favorites;
create policy "Users can read their own favorites"
  on public.favorites for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can add their own favorites" on public.favorites;
create policy "Users can add their own favorites"
  on public.favorites for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete their own favorites" on public.favorites;
create policy "Users can delete their own favorites"
  on public.favorites for delete to authenticated
  using ((select auth.uid()) = user_id);

create table if not exists public.suggestions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  message text not null check (char_length(message) between 5 and 1000),
  created_at timestamptz not null default now()
);

alter table public.suggestions enable row level security;

-- Authenticated users may submit a suggestion only as themselves.
drop policy if exists "Users can submit suggestions" on public.suggestions;
create policy "Users can submit suggestions"
  on public.suggestions for insert to authenticated
  with check ((select auth.uid()) = user_id);

-- No public read/update/delete policies are created for suggestions.
-- Review and moderate suggestions from the Supabase dashboard.
