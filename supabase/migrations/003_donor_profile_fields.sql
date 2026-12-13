-- 003_donor_profile_fields.sql
-- ডোনার প্রোফাইলের বাড়তি তথ্য: বাবার নাম, মায়ের নাম, বিকল্প মোবাইল নম্বর।
-- RLS বদল দরকার নেই — blood_donors টেবিলের ৪টি authenticated-only
-- পলিসি (migration 002) টেবিলের সব কলামেই প্রযোজ্য।

alter table public.blood_donors add column if not exists father_name text;
alter table public.blood_donors add column if not exists mother_name text;
alter table public.blood_donors add column if not exists alt_phone text;
