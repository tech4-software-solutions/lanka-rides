-- ============================================================
-- LANKA RIDES — Supabase Schema
-- Run this in your Supabase project → SQL Editor → New Query
-- ============================================================

-- VEHICLES
create table if not exists vehicles (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  type text not null,
  seats integer not null,
  price_per_day integer not null,
  image_url text not null,
  features text[] default '{}',
  available boolean default true,
  created_at timestamptz default now()
);

-- ROUTES
create table if not exists routes (
  id uuid default gen_random_uuid() primary key,
  from_city text not null,
  to_city text not null,
  distance_km integer not null,
  duration_hours numeric(4,1) not null,
  price_from integer not null,
  image_url text not null,
  highlights text[] default '{}',
  created_at timestamptz default now()
);

-- REVIEWS
create table if not exists reviews (
  id uuid default gen_random_uuid() primary key,
  author_name text not null,
  country text not null,
  country_flag text not null,
  rating integer not null check (rating between 1 and 5),
  content text not null,
  avatar_initials text not null,
  created_at timestamptz default now()
);

-- HERO STATS (homepage counters — single row, editable in admin)
create table if not exists site_stats (
  id text primary key default 'main',
  happy_tourists text not null,
  vehicles text not null,
  destinations text not null,
  average_rating text not null,
  updated_at timestamptz default now()
);

-- INQUIRIES
create table if not exists inquiries (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  phone text,
  pickup_city text not null,
  pickup_date date not null,
  return_date date not null,
  vehicle_type text not null,
  message text,
  estimated_amount integer default 0,
  status text default 'new' check (status in ('new','contacted','booked','cancelled')),
  created_at timestamptz default now()
);

-- Enable RLS (Row Level Security) — allow public reads, restrict writes
alter table vehicles enable row level security;
alter table routes enable row level security;
alter table reviews enable row level security;
alter table inquiries enable row level security;
alter table site_stats enable row level security;

-- Public can read vehicles, routes, reviews, site stats
create policy "Public read vehicles" on vehicles for select using (true);
create policy "Public read routes" on routes for select using (true);
create policy "Public read reviews" on reviews for select using (true);
create policy "Public read site_stats" on site_stats for select using (true);

-- Anyone can submit an inquiry (public insert)
create policy "Public insert inquiries" on inquiries for insert with check (true);

-- Admin can do everything (anon key — for demo purposes)
create policy "Anon full vehicles" on vehicles for all using (true) with check (true);
create policy "Anon full routes" on routes for all using (true) with check (true);
create policy "Anon full reviews" on reviews for all using (true) with check (true);
create policy "Anon full inquiries" on inquiries for all using (true) with check (true);
create policy "Anon full site_stats" on site_stats for all using (true) with check (true);

-- ── Seed Data ──────────────────────────────────────────────────

insert into site_stats (id, happy_tourists, vehicles, destinations, average_rating) values
('main', '2,400+', '50+', '25+', '4.9★')
on conflict (id) do nothing;

-- Enable realtime auto-refresh on the website when admin updates data
alter publication supabase_realtime add table vehicles;
alter publication supabase_realtime add table routes;
alter publication supabase_realtime add table reviews;
alter publication supabase_realtime add table site_stats;
alter publication supabase_realtime add table inquiries;

insert into vehicles (name, type, seats, price_per_day, image_url, features, available) values
('Toyota Corolla AC', 'Sedan', 4, 6500, 'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800', ARRAY['AC','English Driver','WiFi Hotspot','Water Bottles'], true),
('Toyota Fortuner 4x4', 'SUV', 7, 12000, 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800', ARRAY['AC','4x4 Off-road','English Driver','USB Charging'], true),
('Toyota HiAce Van', 'Minivan', 14, 16000, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', ARRAY['AC','Group Travel','English Driver','Luggage Space'], true),
('Mercedes E-Class', 'Luxury', 4, 22000, 'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800', ARRAY['Premium AC','Chauffeur','Leather Seats','Complimentary Water'], true);

insert into routes (from_city, to_city, distance_km, duration_hours, price_from, image_url, highlights) values
('Colombo', 'Kandy', 116, 3.5, 7500, 'https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=800', ARRAY['Temple of the Tooth','Peradeniya Gardens','Scenic Hills']),
('Colombo', 'Galle Fort', 126, 2.5, 7000, 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=800', ARRAY['Dutch Fort','Lighthouse','Whale Watching']),
('Kandy', 'Ella', 140, 4.5, 9500, 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', ARRAY['Nine Arch Bridge','Ella Rock','Tea Plantations']),
('Colombo', 'Sigiriya', 169, 4.0, 10000, 'https://images.unsplash.com/photo-1588598198321-9735fd788054?w=800', ARRAY['Lion Rock Fortress','Dambulla Cave','Cultural Triangle']),
('Airport', 'Colombo', 35, 1.0, 3500, 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800', ARRAY['Meet & Greet','Flight Tracker','24/7 Service']),
('Colombo', 'Mirissa', 155, 3.0, 8500, 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', ARRAY['Whale Watching','Blue Beach','Surfing']);

insert into reviews (author_name, country, country_flag, rating, content, avatar_initials) values
('Emma Wilson', 'United Kingdom', '🇬🇧', 5, 'Booked a sedan for 5 days around the island. Driver was excellent, car was spotless, and they helped us find amazing local restaurants. Absolutely brilliant service!', 'EW'),
('Raj Kumar', 'India', '🇮🇳', 5, 'Very easy to book online. The minivan fit our whole family comfortably. Great value compared to other options we found. Driver spoke perfect English!', 'RK'),
('Marie Schneider', 'Germany', '🇩🇪', 5, 'Used Lanka Rides for airport transfer and a 3-day tour. Punctual, professional, and so helpful with tips on what to see. Will definitely book again!', 'MS'),
('James Chen', 'Australia', '🇦🇺', 5, 'The SUV was perfect for our group of 6. Driver knew every hidden gem on the island. Best decision we made for our Sri Lanka trip!', 'JC'),
('Sophie Martin', 'France', '🇫🇷', 5, 'Magnifique service! The luxury car for our anniversary trip was perfect. Chauffeur was discreet, professional and knowledgeable. Highly recommend!', 'SM');
