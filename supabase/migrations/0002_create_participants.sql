create table if not exists public.participants (
  id uuid primary key default gen_random_uuid(),
  room_id text not null references public.rooms(id) on delete cascade,
  name text not null,
  created_at timestamptz not null default now()
);

create index if not exists participants_room_id_idx on public.participants (room_id);

alter table public.participants enable row level security;

create policy "participants are publicly readable"
  on public.participants for select using (true);
create policy "participants are publicly insertable"
  on public.participants for insert with check (true);
