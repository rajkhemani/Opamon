
-- LUXOR9 multi-tenant SaaS schema for Neon or Supabase Postgres.
create extension if not exists pgcrypto;

create table if not exists organizations (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  plan text not null default 'starter',
  status text not null default 'trial',
  license_type text not null default 'saas',
  custom_domain text unique,
  created_at timestamptz default now()
);

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  name text,
  auth_provider text,
  created_at timestamptz default now()
);

create table if not exists memberships (
  organization_id uuid references organizations(id) on delete cascade,
  user_id uuid references users(id) on delete cascade,
  role text not null check (role in ('owner','admin','editor','viewer','client_approver')),
  primary key (organization_id, user_id)
);

create table if not exists subscriptions (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  provider text not null,
  provider_customer_id text,
  provider_subscription_id text,
  plan text not null,
  status text not null,
  current_period_end timestamptz,
  created_at timestamptz default now()
);

create table if not exists licenses (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  license_key_hash text unique not null,
  license_type text not null,
  plan text not null,
  seats int not null,
  brands int not null,
  status text not null default 'active',
  expires_at timestamptz not null,
  created_at timestamptz default now()
);

create table if not exists license_activations (
  id uuid primary key default gen_random_uuid(),
  license_id uuid references licenses(id) on delete cascade,
  machine_id text not null,
  last_heartbeat_at timestamptz default now(),
  status text not null default 'active',
  unique (license_id, machine_id)
);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  name text not null,
  brand jsonb default '{}',
  created_at timestamptz default now()
);

create table if not exists jobs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  project_id uuid references projects(id) on delete set null,
  title text not null,
  type text not null,
  preset text,
  status text not null default 'queued',
  worker text,
  model text,
  payload jsonb default '{}',
  created_at timestamptz default now()
);

create table if not exists usage_events (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  metric text not null,
  amount numeric not null,
  job_id uuid references jobs(id) on delete set null,
  created_at timestamptz default now()
);

create table if not exists audit_logs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  user_id uuid references users(id) on delete set null,
  action text not null,
  payload jsonb default '{}',
  created_at timestamptz default now()
);

create index if not exists idx_jobs_org on jobs(organization_id, created_at desc);
create index if not exists idx_usage_org on usage_events(organization_id, metric, created_at desc);
-- Enable RLS in Supabase and add policies by organization_id membership.


-- v5 live studio
create table if not exists connector_connections (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null,
  connector_slug text not null,
  connected_account_id text,
  status text not null default 'pending',
  scopes text[] default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique (organization_id, connector_slug)
);
create table if not exists agent_threads (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null,
  title text,
  created_at timestamptz default now()
);
create table if not exists agent_messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid references agent_threads(id),
  organization_id uuid not null,
  agent_name text not null,
  role text not null,
  content text not null,
  created_at timestamptz default now()
);
create table if not exists film_jobs (
  id text primary key,
  organization_id uuid,
  tenant_slug text not null,
  brief text not null,
  status text not null default 'queued',
  plan jsonb not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create table if not exists film_job_events (
  id uuid primary key default gen_random_uuid(),
  film_job_id text references film_jobs(id),
  stage text not null,
  status text not null,
  detail jsonb default '{}',
  created_at timestamptz default now()
);
create table if not exists mcp_tokens (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null,
  tenant_slug text not null,
  token_hash text not null unique,
  role text not null default 'viewer',
  scopes text[] default '{}',
  created_at timestamptz default now(),
  revoked_at timestamptz
);


-- v6 real auth, persistence, proof film
alter table users add column if not exists password_hash text;
alter table users add column if not exists email_verified_at timestamptz;
create table if not exists sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  organization_id uuid references organizations(id) on delete cascade,
  token_hash text unique not null,
  expires_at timestamptz not null,
  created_at timestamptz default now()
);
create index if not exists idx_sessions_token on sessions(token_hash, expires_at);
create table if not exists proof_runs (
  id text primary key,
  organization_id uuid references organizations(id) on delete cascade,
  tenant_slug text not null,
  status text not null default 'ready_to_execute',
  brief text not null,
  luxor9_job_id text,
  higgsfield_status text,
  payload jsonb not null default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index if not exists idx_proof_tenant on proof_runs(tenant_slug, created_at desc);


-- v8 creator commercial factory
create table if not exists factory_profiles (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  tenant_slug text not null,
  niche text,
  goal text,
  plan_id text default 'creator_pro',
  approval_mode text default 'human_required',
  schedule jsonb default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create table if not exists content_items (
  id text primary key,
  organization_id uuid references organizations(id) on delete cascade,
  tenant_slug text not null,
  brief text not null,
  duration_sec int default 30,
  status text default 'draft',
  current_version text default 'v1',
  payload jsonb default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create table if not exists content_versions (
  id uuid primary key default gen_random_uuid(),
  content_item_id text references content_items(id) on delete cascade,
  version text not null,
  hash text,
  diff text,
  assets jsonb default '{}',
  created_at timestamptz default now()
);
create table if not exists quality_audits (
  id uuid primary key default gen_random_uuid(),
  tenant_slug text not null,
  content_item_id text,
  mode text,
  score int,
  threshold int,
  pass boolean,
  payload jsonb default '{}',
  created_at timestamptz default now()
);
create table if not exists publish_events (
  id uuid primary key default gen_random_uuid(),
  tenant_slug text not null,
  content_item_id text,
  platform text,
  post_id text,
  status text,
  payload jsonb default '{}',
  created_at timestamptz default now()
);
create table if not exists growth_snapshots (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  tenant_slug text not null,
  platform text,
  post_id text,
  score int,
  payload jsonb default '{}',
  created_at timestamptz default now()
);
create table if not exists automation_runs (
  id text primary key,
  organization_id uuid references organizations(id) on delete cascade,
  tenant_slug text not null,
  phase text,
  status text,
  payload jsonb default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);


-- v9 graded brain and MCP plugins
create table if not exists brain_profiles (
  tenant_slug text primary key,
  organization_id uuid references organizations(id) on delete cascade,
  version text default 'brain_v1',
  status text default 'locked_after_first_setup',
  profile jsonb default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create table if not exists memory_items (
  id uuid primary key default gen_random_uuid(),
  tenant_slug text not null,
  grade text,
  type text,
  field text,
  status text,
  payload jsonb default '{}',
  created_at timestamptz default now()
);
create table if not exists memory_versions (
  id uuid primary key default gen_random_uuid(),
  tenant_slug text not null,
  version text not null,
  profile jsonb default '{}',
  created_at timestamptz default now()
);
create table if not exists memory_change_requests (
  id uuid primary key default gen_random_uuid(),
  tenant_slug text not null,
  grade text,
  field text,
  status text,
  payload jsonb default '{}',
  created_at timestamptz default now()
);
create table if not exists mcp_plugin_installs (
  id uuid primary key default gen_random_uuid(),
  tenant_slug text not null,
  client_id text,
  client_name text,
  scopes jsonb default '[]',
  status text,
  payload jsonb default '{}',
  created_at timestamptz default now()
);
create table if not exists agent_access_logs (
  id uuid primary key default gen_random_uuid(),
  tenant_slug text not null,
  client_id text,
  tool_name text,
  status text,
  payload jsonb default '{}',
  created_at timestamptz default now()
);


-- v10 generation modes and templates
create table if not exists generation_jobs (
  id text primary key,
  organization_id uuid references organizations(id) on delete cascade,
  tenant_slug text not null,
  mode_id text,
  template_id text,
  status text,
  payload jsonb default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create table if not exists template_catalog (
  id text primary key,
  name text,
  category text,
  mode_id text,
  payload jsonb default '{}',
  created_at timestamptz default now()
);
create table if not exists template_runs (
  id uuid primary key default gen_random_uuid(),
  tenant_slug text not null,
  template_id text,
  status text,
  payload jsonb default '{}',
  created_at timestamptz default now()
);


-- v11 all world languages
create table if not exists language_registry (
  tag text primary key,
  code text,
  name text,
  native_name text,
  script text,
  direction text,
  tier text,
  payload jsonb default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create table if not exists tenant_language_profiles (
  tenant_slug text primary key,
  primary_language text,
  secondary_languages jsonb default '[]',
  target_markets jsonb default '[]',
  pronunciation_lexicon jsonb default '{}',
  do_not_translate jsonb default '[]',
  payload jsonb default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create table if not exists localization_jobs (
  id text primary key,
  organization_id uuid references organizations(id) on delete cascade,
  tenant_slug text not null,
  source_language text,
  mode text,
  status text,
  payload jsonb default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create table if not exists language_assets (
  id uuid primary key default gen_random_uuid(),
  tenant_slug text not null,
  job_id text,
  language_tag text,
  asset_type text,
  url text,
  payload jsonb default '{}',
  created_at timestamptz default now()
);
create table if not exists caption_tracks (
  id uuid primary key default gen_random_uuid(),
  tenant_slug text not null,
  job_id text,
  language_tag text,
  format text,
  url text,
  payload jsonb default '{}',
  created_at timestamptz default now()
);
create table if not exists voice_tracks (
  id uuid primary key default gen_random_uuid(),
  tenant_slug text not null,
  job_id text,
  language_tag text,
  provider text,
  url text,
  payload jsonb default '{}',
  created_at timestamptz default now()
);
create table if not exists language_qa_reports (
  id uuid primary key default gen_random_uuid(),
  tenant_slug text not null,
  job_id text,
  language_tag text,
  score int,
  threshold int,
  pass boolean,
  payload jsonb default '{}',
  created_at timestamptz default now()
);
