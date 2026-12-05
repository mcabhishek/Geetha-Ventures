-- Production PostgreSQL / Supabase Schema for Geetha Ventures
-- Run in Supabase SQL Editor if deploying with Supabase instead of built-in SQLite

create table if not exists public.enquiries (
  id bigint generated always as identity primary key,
  property_type text not null,
  property_size text not null,
  spaces text not null,
  style text not null,
  budget text not null,
  city text not null,
  area text not null,
  full_name text not null,
  phone text not null,
  email text not null,
  notes text default '',
  source text default 'configurator',
  status text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id bigint generated always as identity primary key,
  slug text unique not null,
  title text not null,
  category text not null,
  location text not null,
  style text not null,
  area_sqft integer not null,
  description text not null,
  full_story text not null,
  cover_image text not null,
  before_image text default '',
  after_image text default '',
  gallery_images jsonb not null default '[]'::jsonb,
  materials_used jsonb not null default '[]'::jsonb,
  featured boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.services (
  id bigint generated always as identity primary key,
  slug text unique not null,
  title text not null,
  tagline text not null,
  description text not null,
  image text not null,
  highlights jsonb not null default '[]'::jsonb,
  display_order integer not null default 0
);

create table if not exists public.testimonials (
  id bigint generated always as identity primary key,
  client_name text not null,
  location text not null,
  category text not null,
  quote text not null,
  project_image text default '',
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.enquiries enable row level security;
alter table public.projects enable row level security;
alter table public.services enable row level security;
alter table public.testimonials enable row level security;

create policy "Allow public enquiry submission" on public.enquiries for insert with check (true);
create policy "Allow public project read" on public.projects for select using (true);
create policy "Allow public services read" on public.services for select using (true);
create policy "Allow public published testimonials read" on public.testimonials for select using (published = true);
