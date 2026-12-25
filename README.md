# 🛡️ MoneyTrack (MizentiaTrack v2.0)

[PROJECT_BLUEPRINT.md](./PROJECT_BLUEPRINT.md) অনুযায়ী নির্মিত অফলাইন-ফার্স্ট **PWA**, **Firebase (RTDB & Firestore)** সিঙ্ক, **100% Theory**, **Universal Goals**, এবং **১৪-মডিউল** মোবাইল-অপ্টিমাইজড আর্থিক নিয়ন্ত্রণ ইকোসিস্টেম।

## মূল বৈশিষ্ট্যসমূহ
- **কঠোর ১০০-লাইন ফাইল লিমিট:** `PROJECT_BLUEPRINT.md` ও `package-lock.json` ব্যতীত প্রতিটি কোড, স্টাইল, কনফিগ, লোকাল ও টেস্ট ফাইল `<= 100` লাইন।
- **১০০% অফলাইন PWA + মোবাইল অপ্টিমাইজেশন:** Service Worker অফলাইন ক্যাশিং, `MoneyTrack` শর্ট নেম ও অ্যাডাপটিভ অ্যাপ আইকন (`192px` / `512px` / `maskable` / `apple-touch-icon`), সেফ-এরিয়া ইনসেট, ৪৪px+ টাচ টার্গেট, বটম-শিট মডাল ও মোবাইল মেনু ড্রয়ার।
- **ফায়ারবেস ডাটাবেস সিঙ্ক (Opt-In):** Settings → Firebase & Offline Sync থেকে **Firebase Realtime Database (RTDB)** অথবা **Cloud Firestore** কনফিগ পেস্ট করে অটো-সিঙ্ক, পুশ ও পুল সুবিধা (অফলাইনে করা সব পরিবর্তন অনলাইনে ফিরলেই অটো-সিঙ্ক হয়)।
- **100% থিওরি ও ইউনিভার্সাল গোলস:** `E × 101` রিজার্ভ চেক, সমষ্টিগত দৈনিক হিসাব, ডুয়াল রেডিনেস ব্যাজ ও গ্লোবাল গোল ড্রয়ার।
- **১৪টি মডিউল ও সিকিউরিটি:** Dashboard, 100% Theory, Goals, Accounts, Personal, Projects, Family & Friends, Categories, Recurring, Analytics, Notifications, Audit Log & Recycle Bin, Settings, Toggles & Modes (`VIEW_ONLY` সার্ভিস-লেয়ার ব্লক ও `SHA-256 + salt` PIN লক)।

## কমান্ডসমূহ
```bash
npm install
npm run dev       # ডেভেলপমেন্ট সার্ভার চালু করুন
npm run preview   # অফলাইন প্রোডাকশন PWA প্রিভিউ
npm run verify    # লাইন লিমিট, ফোল্ডার স্ট্রাকচার, লোকাল সিঙ্ক, টেস্ট ও বিল্ড যাচাই
```
