-- Portfolio content is stored as a single JSONB document so the admin panel can
-- read/write the whole validated portfolio in one statement.
create table if not exists public.portfolio_content (
  id text primary key,
  content jsonb not null,
  updated_at timestamptz not null default now()
);

-- RLS is enabled with no policies: only the server-side service_role key
-- (used by the Next.js admin actions) can read or write this table.
alter table public.portfolio_content enable row level security;

-- Public bucket for uploaded project cover images. Files are written by the
-- server using the service_role key and served through the public object URL.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'project-images',
  'project-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public read access for project images" on storage.objects;

create policy "Public read access for project images"
  on storage.objects for select
  using (bucket_id = 'project-images');
