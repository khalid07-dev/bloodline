-- BloodLine 002 — ডোনার ডেটা সম্পূর্ণ বন্ধ করা
-- এখন থেকে শুধু লগইন করা অ্যাডমিনই ডোনার পড়তে/যুক্ত করতে/বদলাতে/মুছতে পারবে।
-- নতুন BloodLine Supabase প্রজেক্টের SQL Editor-এ চালান। CCMS প্রজেক্টে নয়।

drop policy if exists "blood_donors_public_read" on public.blood_donors;
drop policy if exists "blood_donors_anon_insert" on public.blood_donors;

create policy "blood_donors_auth_read"
  on public.blood_donors for select
  to authenticated
  using (true);

create policy "blood_donors_auth_insert"
  on public.blood_donors for insert
  to authenticated
  with check (true);

-- আগের auth_update / auth_delete নীতিমালা আগের মতোই authenticated-শুধু আছে।

revoke select, insert on public.blood_donors from anon;
grant select, insert, update, delete on public.blood_donors to authenticated;
