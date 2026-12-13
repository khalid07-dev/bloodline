-- BloodLine — রক্তদাতাদের তালিকা
-- নতুন BloodLine Supabase প্রজেক্টের SQL Editor-এ চালান।
-- CCMS প্রজেক্টে নয় — BloodLine-এর আলাদা প্রজেক্টে।

create table if not exists public.blood_donors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  blood_group text not null check (blood_group in ('A+','A-','B+','B-','AB+','AB-','O+','O-')),
  district text not null default '',
  address text not null default '',
  last_donation_date date,
  donation_count int not null default 0,
  photo_url text,
  created_at timestamptz not null default now()
);

alter table public.blood_donors enable row level security;

-- RLS নীতিমালা: সবাই পড়তে পারবে, যে কেউ ডোনার হিসেবে যুক্ত হতে পারবে,
-- সম্পাদনা/মুছে ফেলা শুধু লগইন করা অ্যাডমিনের।
drop policy if exists "blood_donors_public_read" on public.blood_donors;
create policy "blood_donors_public_read"
  on public.blood_donors for select
  using (true);

drop policy if exists "blood_donors_anon_insert" on public.blood_donors;
create policy "blood_donors_anon_insert"
  on public.blood_donors for insert
  to anon, authenticated
  with check (true);

drop policy if exists "blood_donors_auth_update" on public.blood_donors;
create policy "blood_donors_auth_update"
  on public.blood_donors for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "blood_donors_auth_delete" on public.blood_donors;
create policy "blood_donors_auth_delete"
  on public.blood_donors for delete
  to authenticated
  using (true);

-- RLS ছাড়া GRANT না থাকলে anon কিছুই পড়তে পারে না — তাই GRANT জরুরি।
grant select on public.blood_donors to anon, authenticated;
grant insert on public.blood_donors to anon, authenticated;
grant update, delete on public.blood_donors to authenticated;

-- খোঁজার গতি বাড়াতে ইনডেক্স
create index if not exists blood_donors_blood_group_idx on public.blood_donors (blood_group);
create index if not exists blood_donors_district_idx on public.blood_donors (district);
create index if not exists blood_donors_last_donation_idx on public.blood_donors (last_donation_date);
