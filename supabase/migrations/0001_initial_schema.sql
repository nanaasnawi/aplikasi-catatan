-- Initial schema for aplikasi-catatan
-- Run: supabase db push

create table if not exists expenses (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  title text not null,
  amount numeric not null default 0,
  category text not null default 'Lainnya',
  date date not null default current_date,
  note text,
  image_url text,
  image_path text,
  created_at timestamptz default now()
);

alter table expenses enable row level security;

create policy "Users can view own expenses"
  on expenses for select
  using (auth.uid() = user_id);

create policy "Users can insert own expenses"
  on expenses for insert
  with check (auth.uid() = user_id);

create policy "Users can update own expenses"
  on expenses for update
  using (auth.uid() = user_id);

create policy "Users can delete own expenses"
  on expenses for delete
  using (auth.uid() = user_id);

insert into storage.buckets (id, name, public)
values ('expense-images', 'expense-images', true)
on conflict (id) do nothing;

create policy "Public can view expense images"
  on storage.objects for select
  using (bucket_id = 'expense-images');

create policy "Authenticated users can upload images"
  on storage.objects for insert
  with check (bucket_id = 'expense-images' and auth.role() = 'authenticated');

create policy "Authenticated users can update images"
  on storage.objects for update
  using (bucket_id = 'expense-images' and auth.role() = 'authenticated');

create policy "Authenticated users can delete images"
  on storage.objects for delete
  using (bucket_id = 'expense-images' and auth.role() = 'authenticated');
