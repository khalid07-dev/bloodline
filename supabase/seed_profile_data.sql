-- seed_profile_data.sql
-- ২৩ জন ডোনারের প্রোফাইল তথ্য: ডেমো ছবি + বাবার নাম + মায়ের নাম + বিকল্প নম্বর।
-- চালানোর আগে migration 003_donor_profile_fields.sql চালানো থাকতে হবে।
-- ফোন নম্বর দিয়ে মেলানো হয়েছে, তাই ডোনারের id না জানলেও চলবে।

update public.blood_donors set photo_url = '/donor-photos/donor-01.jpg', father_name = 'মোঃ আব্দুল করিম', mother_name = 'মোছাঃ রাবেয়া বেগম', alt_phone = '01711223344' where phone = '01755223366';
update public.blood_donors set photo_url = '/donor-photos/donor-02.jpg', father_name = 'মোঃ আনোয়ার হোসেন', mother_name = 'মোছাঃ শাহনাজ বেগম', alt_phone = '01822334455' where phone = '01712345678';
update public.blood_donors set photo_url = '/donor-photos/donor-03.jpg', father_name = 'মোঃ সাইফুল ইসলাম', mother_name = 'মোছাঃ ফাতেমা বেগম', alt_phone = '01933445566' where phone = '01823456789';
update public.blood_donors set photo_url = '/donor-photos/donor-04.jpg', father_name = 'মোঃ আব্দুর রহিম', mother_name = 'মোছাঃ নাজমা বেগম', alt_phone = '01744556677' where phone = '01934567890';
update public.blood_donors set photo_url = '/donor-photos/donor-05.jpg', father_name = 'মোঃ জাহাঙ্গীর আলম', mother_name = 'মোছাঃ রেহানা বেগম', alt_phone = '01855667799' where phone = '01745678901';
update public.blood_donors set photo_url = '/donor-photos/donor-06.jpg', father_name = 'মোঃ শফিকুল ইসলাম', mother_name = 'মোছাঃ জাহানারা বেগম', alt_phone = '01966778800' where phone = '01656789012';
update public.blood_donors set photo_url = '/donor-photos/donor-07.jpg', father_name = 'মোঃ মিজানুর রহমান', mother_name = 'মোছাঃ সালমা বেগম', alt_phone = '01677889911' where phone = '01767890123';
update public.blood_donors set photo_url = '/donor-photos/donor-08.jpg', father_name = 'মোঃ কামরুল হাসান', mother_name = 'মোছাঃ রোকেয়া বেগম', alt_phone = '01788990022' where phone = '01978901234';
update public.blood_donors set photo_url = '/donor-photos/donor-09.jpg', father_name = 'মোঃ ফজলুল হক', mother_name = 'মোছাঃ মরিয়ম বেগম', alt_phone = '01899001133' where phone = '01889012345';
update public.blood_donors set photo_url = '/donor-photos/donor-10.jpg', father_name = 'মোঃ আব্দুল মালেক', mother_name = 'মোছাঃ আমেনা বেগম', alt_phone = '01900112244' where phone = '01790123456';
update public.blood_donors set photo_url = '/donor-photos/donor-11.jpg', father_name = 'মোঃ আব্দুল কাদের', mother_name = 'মোছাঃ হালিমা বেগম', alt_phone = '01711224455' where phone = '01901234567';
update public.blood_donors set photo_url = '/donor-photos/donor-12.jpg', father_name = 'মোঃ রফিক উদ্দিন', mother_name = 'মোছাঃ সখিনা বেগম', alt_phone = '01822335566' where phone = '01712349876';
update public.blood_donors set photo_url = '/donor-photos/donor-13.jpg', father_name = 'মোঃ আব্দুল হামিদ', mother_name = 'মোছাঃ খাদিজা বেগম', alt_phone = '01933446677' where phone = '01823450987';
update public.blood_donors set photo_url = '/donor-photos/donor-14.jpg', father_name = 'মোঃ নূরুল ইসলাম', mother_name = 'মোছাঃ শিরিন আক্তার', alt_phone = '01744557788' where phone = '01734567890';
update public.blood_donors set photo_url = '/donor-photos/donor-15.jpg', father_name = 'মোঃ মাহমুদ আলী', mother_name = 'মোছাঃ রুবিনা বেগম', alt_phone = '01855668899' where phone = '01834567890';
update public.blood_donors set photo_url = '/donor-photos/donor-16.jpg', father_name = 'মোঃ আব্দুল আজিজ', mother_name = 'মোছাঃ জরিনা বেগম', alt_phone = '01966779900' where phone = '01789012345';
update public.blood_donors set photo_url = '/donor-photos/donor-17.jpg', father_name = 'মোঃ জহিরুল ইসলাম', mother_name = 'মোছাঃ মনোয়ারা বেগম', alt_phone = '01677880011' where phone = '01765432109';
update public.blood_donors set photo_url = '/donor-photos/donor-18.jpg', father_name = 'মোঃ রাশেদ আলী', mother_name = 'মোছাঃ ফরিদা বেগম', alt_phone = '01788991122' where phone = '01911223344';
update public.blood_donors set photo_url = '/donor-photos/donor-19.jpg', father_name = 'মোঃ শাব্বির হোসেন', mother_name = 'মোছাঃ নাসরিন আক্তার', alt_phone = '01899002233' where phone = '01855667788';
update public.blood_donors set photo_url = '/donor-photos/donor-20.jpg', father_name = 'মোঃ নাঈম উদ্দিন', mother_name = 'মোছাঃ আয়েশা বেগম', alt_phone = '01900113344' where phone = '01799887766';
update public.blood_donors set photo_url = '/donor-photos/donor-21.jpg', father_name = 'মোঃ শরীফ আহমেদ', mother_name = 'মোছাঃ রহিমা বেগম', alt_phone = '01711225566' where phone = '01933445566';
update public.blood_donors set photo_url = '/donor-photos/donor-22.jpg', father_name = 'মোঃ ইমরান আলী', mother_name = 'মোছাঃ শাহিদা বেগম', alt_phone = '01822336677' where phone = '01677889900';
update public.blood_donors set photo_url = '/donor-photos/donor-23.jpg', father_name = 'মোঃ ফারুক হোসেন', mother_name = 'মোছাঃ নূরজাহান বেগম', alt_phone = '01933447788' where phone = '01722334455';
