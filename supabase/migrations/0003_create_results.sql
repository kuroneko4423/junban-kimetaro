create table if not exists public.results (
  id uuid primary key default gen_random_uuid(),
  room_id text not null references public.rooms(id) on delete cascade,
  result_data jsonb not null,
  created_at timestamptz not null default now()
);

create index if not exists results_room_id_created_at_idx
  on public.results (room_id, created_at desc);

alter table public.results enable row level security;

create policy "results are publicly readable"
  on public.results for select using (true);
create policy "results are publicly insertable"
  on public.results for insert with check (true);
