create table if not exists public.rooms (
  id text primary key,
  title text not null,
  mode text not null default 'order' check (mode in ('order', 'team', 'pairing', 'vote')),
  host_name text,
  team_count integer,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '30 days')
);

create index if not exists rooms_created_at_idx on public.rooms (created_at desc);

alter table public.rooms enable row level security;

create policy "rooms are publicly readable"
  on public.rooms for select using (true);
create policy "rooms are publicly insertable"
  on public.rooms for insert with check (true);
