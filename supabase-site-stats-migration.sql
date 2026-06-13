-- Run this in Supabase SQL Editor if you already set up the database earlier.
-- Adds editable hero stats (Happy Tourists, Vehicles, Destinations, Average Rating).

create table if not exists site_stats (
  id text primary key default 'main',
  happy_tourists text not null,
  vehicles text not null,
  destinations text not null,
  average_rating text not null,
  updated_at timestamptz default now()
);

alter table site_stats enable row level security;

create policy "Public read site_stats" on site_stats for select using (true);
create policy "Anon full site_stats" on site_stats for all using (true) with check (true);

insert into site_stats (id, happy_tourists, vehicles, destinations, average_rating) values
('main', '2,400+', '50+', '25+', '4.9★')
on conflict (id) do nothing;

-- Enable realtime auto-refresh (safe to re-run — ignores if already added)
do $$
begin
  alter publication supabase_realtime add table site_stats;
exception when duplicate_object then null;
end $$;
