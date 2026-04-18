-- Run this once in the Supabase SQL Editor.

create table if not exists applications (
  id uuid default gen_random_uuid() primary key,
  company text not null,
  role text not null,
  link text,
  stack text[],
  salary_estimated integer,
  status text not null default 'applied'
    check (status in ('applied', 'screening', 'interview', 'offer', 'rejected', 'withdrawn')),
  applied_at timestamp with time zone default now(),
  notes text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create index if not exists applications_status_idx on applications(status);
create index if not exists applications_applied_at_idx on applications(applied_at desc);

create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists update_applications_updated_at on applications;
create trigger update_applications_updated_at
  before update on applications
  for each row
  execute function update_updated_at_column();

alter table applications enable row level security;

drop policy if exists "Allow all operations for now" on applications;
create policy "Allow all operations for now"
  on applications for all
  using (true)
  with check (true);
