-- Nexidia site schema: content tables editable from the admin dashboard,
-- plus the allowlist mechanism restricting writes to the two founders.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Allowlist: the only two accounts permitted to write to content tables.
-- ---------------------------------------------------------------------------
create table admin_users (
  email text primary key
);

alter table admin_users enable row level security;
-- No policies defined on purpose: admin_users is only readable/writable via
-- the Supabase dashboard, a migration, or the service-role key. Nobody can
-- select/insert/update/delete it through the anon or authenticated roles.

create function is_allowlisted() returns boolean as $$
  select exists (
    select 1 from admin_users where email = auth.jwt() ->> 'email'
  );
$$ language sql stable security definer set search_path = public;

-- updated_at trigger, shared by every content table
create function set_updated_at() returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- ---------------------------------------------------------------------------
-- Helper macro (applied per-table below): standard RLS policies.
--   public_read_published: anyone can select published rows
--   allowlisted_write: only the two founders can insert/update/delete
-- ---------------------------------------------------------------------------

-- capabilities ("What We Build" grid, 8 rows)
create table capabilities (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  icon_key text not null,
  accent text not null,
  order_index integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- featured_projects (Lumen / Pulse / Cargo)
create table featured_projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  letter text not null,
  subtitle text not null,
  description text not null,
  tech text[] not null default '{}',
  accent text not null,
  mockup_type text not null,
  app_store_url text,
  google_play_url text,
  case_study_url text,
  align text not null default 'left',
  order_index integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table featured_project_metrics (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references featured_projects(id) on delete cascade,
  label text not null,
  value numeric not null,
  prefix text,
  suffix text,
  color_token text not null,
  order_index integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- performance_highlights (the 2 before/after cards)
create table performance_highlights (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  badge_label text not null,
  before_value text not null,
  before_unit text not null,
  before_bar_percent numeric not null default 100,
  after_value text not null,
  after_unit text not null,
  after_bar_percent numeric not null,
  after_color_from text not null,
  after_color_to text not null,
  order_index integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- performance_reductions (the 6-card reduction grid)
create table performance_reductions (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  display_type text not null, -- 'percent_bar' | 'fps_arrow' | 'static_note'
  target_value numeric,
  prefix text,
  suffix text,
  from_value numeric,
  bar_percent numeric,
  color_token text,
  note_text text,
  order_index integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- architecture_nodes (Complete Systems diagram, 4 rows / 8 boxes)
create table architecture_nodes (
  id uuid primary key default gen_random_uuid(),
  row_index integer not null,
  title text not null,
  subtitle text not null,
  icon_key text not null,
  accent text not null,
  width_span text not null default 'narrow', -- 'narrow' | 'wide'
  order_index integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- portfolio_apps (searchable grid, 9 rows)
create table portfolio_apps (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  letter text not null,
  category text not null, -- 'iOS' | 'Android' | 'Backend' | 'Web'
  year text not null,
  description text not null,
  tech text[] not null default '{}',
  keywords text not null default '',
  bg_gradient_from text not null,
  bg_gradient_to text not null,
  icon_gradient_from text not null,
  icon_gradient_to text not null,
  app_store_url text,
  website_url text,
  order_index integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- process_steps (7 fixed steps)
create table process_steps (
  id uuid primary key default gen_random_uuid(),
  step_number integer not null,
  title text not null,
  caption text not null,
  order_index integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- testimonials
create table testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null,
  author_name text not null,
  author_role text not null,
  avatar_gradient_from text,
  avatar_gradient_to text,
  avatar_url text,
  rating integer not null default 5,
  order_index integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- founders (2 rows)
create table founders (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role_title text not null,
  bio text not null,
  skills text[] not null default '{}',
  photo_url text,
  tile_gradient_from text not null,
  tile_gradient_to text not null,
  order_index integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- faq_items (drag-reorderable)
create table faq_items (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  order_index integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- site_settings (single row, id fixed to 1)
create table site_settings (
  id integer primary key default 1,
  hero_apps_shipped_count integer not null default 40,
  hero_crash_free_percent numeric not null default 99.9,
  hero_users_reached_millions numeric not null default 2,
  contact_email text not null default 'hello@nexidia.dev',
  calendly_url text,
  linkedin_url text,
  github_url text,
  footer_tagline text not null default 'Complete digital products, engineered.',
  nav_cta_label text not null default 'Start a Project',
  availability_pill_text text not null default 'Available for new partnerships · 2026',
  updated_at timestamptz not null default now(),
  constraint site_settings_singleton check (id = 1)
);

-- contact_submissions (leads from the public contact form)
create table contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  project_type text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- updated_at triggers
-- ---------------------------------------------------------------------------
create trigger set_updated_at before update on capabilities for each row execute function set_updated_at();
create trigger set_updated_at before update on featured_projects for each row execute function set_updated_at();
create trigger set_updated_at before update on featured_project_metrics for each row execute function set_updated_at();
create trigger set_updated_at before update on performance_highlights for each row execute function set_updated_at();
create trigger set_updated_at before update on performance_reductions for each row execute function set_updated_at();
create trigger set_updated_at before update on architecture_nodes for each row execute function set_updated_at();
create trigger set_updated_at before update on portfolio_apps for each row execute function set_updated_at();
create trigger set_updated_at before update on process_steps for each row execute function set_updated_at();
create trigger set_updated_at before update on testimonials for each row execute function set_updated_at();
create trigger set_updated_at before update on founders for each row execute function set_updated_at();
create trigger set_updated_at before update on faq_items for each row execute function set_updated_at();
create trigger set_updated_at before update on site_settings for each row execute function set_updated_at();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table capabilities enable row level security;
alter table featured_projects enable row level security;
alter table featured_project_metrics enable row level security;
alter table performance_highlights enable row level security;
alter table performance_reductions enable row level security;
alter table architecture_nodes enable row level security;
alter table portfolio_apps enable row level security;
alter table process_steps enable row level security;
alter table testimonials enable row level security;
alter table founders enable row level security;
alter table faq_items enable row level security;
alter table site_settings enable row level security;
alter table contact_submissions enable row level security;

-- public read (published only) + allowlisted write, for every content table
create policy "public_read_published" on capabilities for select using (is_published = true);
create policy "allowlisted_write" on capabilities for all using (is_allowlisted()) with check (is_allowlisted());

create policy "public_read_published" on featured_projects for select using (is_published = true);
create policy "allowlisted_write" on featured_projects for all using (is_allowlisted()) with check (is_allowlisted());

-- metrics inherit visibility from their parent project
create policy "public_read_published" on featured_project_metrics for select using (
  exists (select 1 from featured_projects p where p.id = project_id and p.is_published = true)
);
create policy "allowlisted_write" on featured_project_metrics for all using (is_allowlisted()) with check (is_allowlisted());

create policy "public_read_published" on performance_highlights for select using (is_published = true);
create policy "allowlisted_write" on performance_highlights for all using (is_allowlisted()) with check (is_allowlisted());

create policy "public_read_published" on performance_reductions for select using (is_published = true);
create policy "allowlisted_write" on performance_reductions for all using (is_allowlisted()) with check (is_allowlisted());

create policy "public_read_published" on architecture_nodes for select using (is_published = true);
create policy "allowlisted_write" on architecture_nodes for all using (is_allowlisted()) with check (is_allowlisted());

create policy "public_read_published" on portfolio_apps for select using (is_published = true);
create policy "allowlisted_write" on portfolio_apps for all using (is_allowlisted()) with check (is_allowlisted());

create policy "public_read_published" on process_steps for select using (is_published = true);
create policy "allowlisted_write" on process_steps for all using (is_allowlisted()) with check (is_allowlisted());

create policy "public_read_published" on testimonials for select using (is_published = true);
create policy "allowlisted_write" on testimonials for all using (is_allowlisted()) with check (is_allowlisted());

create policy "public_read_published" on founders for select using (is_published = true);
create policy "allowlisted_write" on founders for all using (is_allowlisted()) with check (is_allowlisted());

create policy "public_read_published" on faq_items for select using (is_published = true);
create policy "allowlisted_write" on faq_items for all using (is_allowlisted()) with check (is_allowlisted());

-- site_settings: single row, always readable
create policy "public_read" on site_settings for select using (true);
create policy "allowlisted_write" on site_settings for all using (is_allowlisted()) with check (is_allowlisted());

-- contact_submissions: public insert-only, allowlisted read
create policy "public_insert" on contact_submissions for insert with check (true);
create policy "allowlisted_read" on contact_submissions for select using (is_allowlisted());

-- seed the singleton settings row so the app always has exactly one to read
insert into site_settings (id) values (1);

-- ---------------------------------------------------------------------------
-- Storage: founder headshots / future app screenshots
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('site-assets', 'site-assets', true)
on conflict (id) do nothing;

create policy "public_read_site_assets" on storage.objects for select
  using (bucket_id = 'site-assets');

create policy "allowlisted_write_site_assets" on storage.objects for all
  using (bucket_id = 'site-assets' and is_allowlisted())
  with check (bucket_id = 'site-assets' and is_allowlisted());
