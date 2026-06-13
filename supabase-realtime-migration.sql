-- Run in Supabase SQL Editor to enable live auto-refresh on the website.
-- Safe to re-run — skips tables already in the publication.

do $$
begin
  alter publication supabase_realtime add table vehicles;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table routes;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table reviews;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table site_stats;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table inquiries;
exception when duplicate_object then null;
end $$;
