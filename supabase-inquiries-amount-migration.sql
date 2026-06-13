-- Adds estimated booking value for income/revenue dashboard calculations.
-- Run in Supabase SQL Editor if your database was created before this update.

alter table inquiries add column if not exists estimated_amount integer default 0;
