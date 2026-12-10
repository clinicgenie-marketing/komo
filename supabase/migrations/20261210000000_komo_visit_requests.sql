-- Visit requests from the Contact page's form (api/visit-request.ts).
--
-- Row level security is on and there are no policies: the public keys can
-- neither read nor write this table. Only the site's server function, which
-- holds the server key, adds rows; the team reads them in the Supabase
-- dashboard.

create table if not exists public.komo_visit_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  -- The form's value for the outlet, and the outlet's name.
  outlet text not null,
  outlet_name text not null,
  -- A treatment category's id, or "help" (Help me choose).
  service text not null,
  first_name text not null,
  last_name text,
  phone text not null,
  email text not null,
  message text,
  -- The language of the page the request was sent from: en or zh.
  locale text not null default 'en',
  -- For the team: new, contacted, confirmed, closed.
  status text not null default 'new'
);

alter table public.komo_visit_requests enable row level security;

create index if not exists komo_visit_requests_created_at_idx
  on public.komo_visit_requests (created_at desc);
