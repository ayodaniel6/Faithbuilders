-- Faithbuilders database. Paste into the Supabase SQL Editor and run once.

create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create table public.categories (
  slug text primary key,
  name text not null,
  description text not null default ''
);

create table public.series (
  slug text primary key,
  title text not null,
  description text not null default ''
);

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (title <> ''),
  excerpt text not null default '',
  body text not null default '',
  image jsonb,
  youtube_url text not null default '',
  categories text[] not null default '{}',
  series text references public.series (slug) on update cascade on delete set null,
  series_order integer,
  featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  seo_title text not null default '',
  seo_description text not null default '',
  updated_at timestamptz not null default now(),
  check (status = 'draft' or published_at is not null)
);

-- True when the signed-in user is listed in public.admins.
create function public.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

alter table public.admins enable row level security;
alter table public.categories enable row level security;
alter table public.series enable row level security;
alter table public.posts enable row level security;

-- Nobody can read or change the admin list through the API.
revoke all on public.admins from anon, authenticated;
revoke all on public.categories, public.series, public.posts from anon, authenticated;
grant select on public.categories, public.series, public.posts to anon;
grant select, insert, update, delete
  on public.categories, public.series, public.posts to authenticated;

create policy "Anyone can read categories" on public.categories
  for select using (true);
create policy "Anyone can read series" on public.series
  for select using (true);
create policy "Anyone can read published posts" on public.posts
  for select using (status = 'published');

create policy "Admins manage categories" on public.categories
  for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins manage series" on public.series
  for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins manage posts" on public.posts
  for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- Pictures: anyone can view them, only admins can add them.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('images', 'images', true, 5242880, array['image/jpeg']);

create policy "Admins upload images" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'images' and (select public.is_admin()));
