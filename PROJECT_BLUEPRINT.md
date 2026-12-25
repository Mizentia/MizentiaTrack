# Money_Tracker — মাস্টার প্রজেক্ট ব্লুপ্রিন্ট, ইকোসিস্টেম আর্কিটেকচার ও ডেভেলপার নির্দেশিকা

> **ফাইলের অবস্থান:** প্রজেক্টের মূল রুট ফোল্ডার (`/PROJECT_BLUEPRINT.md`)  
> **নথির ধরন:** একক চূড়ান্ত প্রামাণ্য নির্দেশিকা (Single Source of Truth — SSOT)  
> **ভার্সন:** 2.0 (পূর্ণাঙ্গ ইকোসিস্টেম + 100% থিওরি ইঞ্জিন + ইউনিভার্সাল গোল ও ফান্ড রেডিনেস ইঞ্জিন)  
> **বাধ্যতামূলক শর্ত:** এই প্রজেক্টে যেকোনো ডেভেলপার বা এআই কোডিং এজেন্ট নতুন কোড লেখা, পুরোনো কোড এডিট করা, বাগ ফিক্স করা বা ফোল্ডার পরিবর্তনের আগে এই নথিটি সম্পূর্ণ পড়ে এর প্রতিটি নিয়ম অক্ষরে অক্ষরে মেনে কাজ করতে বাধ্য।

---

## ১. প্রজেক্ট পরিচিতি, মূল দর্শন ও ইকোসিস্টেম স্তম্ভ

**Money_Tracker** (প্রাথমিক পরিকল্পনার `many_Tracker` থেকে পরিমার্জিত) কেবল একটি সাধারণ আয়-ব্যয়ের হিসাব রাখার অ্যাপ নয়; এটি একটি **পূর্ণাঙ্গ ব্যক্তিগত, প্রজেক্ট-ভিত্তিক এবং পরিবার ও বন্ধুদের আর্থিক নিয়ন্ত্রণ ইকোসিস্টেম (Complete Financial Control Ecosystem)**।

এই সিস্টেমের মূল লক্ষ্য হলো ব্যবহারকারীর প্রতিটি টাকার অবস্থান (ক্যাশ, ব্যাংক, মোবাইল ব্যাংকিং, কার্ড), প্রতিটি প্রজেক্টের প্রকৃত লাভ-লস, পরিবার ও বন্ধুদের সাথে খরচ ও দেনা-পাওনা, ভবিষ্যতের স্বপ্ন ও লক্ষ্যমাত্রার (Goals/Targets) তহবিল প্রস্তুতি এবং ব্যয়ের ওপর **100% থিওরি (100% Theory)**-ভিত্তিক কঠোর আর্থিক শৃঙ্খলা নিশ্চিত করা।

### ইকোসিস্টেমের ৬টি মূল স্তম্ভ (Core Pillars)
1. **100% থিওরি ইঞ্জিন (The 100% Theory Discipline Engine):** প্রতিটি দৈনিক খরচের বিপরীতে মোট ব্যালেন্সে তার ১০০ গুণ রিজার্ভ (অর্থাৎ খরচের আগে ন্যূনতম `খরচ × ১০১`) নিশ্চিত করার নিজস্ব আর্থিক শৃঙ্খলা ইঞ্জিন।
2. **ইউনিভার্সাল গোল ও ফান্ড অ্যাভেলেবিলিটি ইঞ্জিন (Universal Goals & Fund Locator):** ভবিষ্যতের যেকোনো লক্ষ্য বা ইচ্ছার জন্য টাকা জমানো, কোন অ্যাকাউন্টে (ক্যাশ/ব্যাংক/বিকাশ/নগদ/কার্ড) পর্যাপ্ত টাকা আছে তা রিয়েল-টাইমে শনাক্ত করা এবং অ্যাপের যেকোনো জায়গা থেকে লক্ষ্য তৈরি, এডিট বা পূরণ করার পূর্ণ স্বাধীনতা।
3. **ত্রি-মাত্রিক আর্থিক পরিসর (Tri-Scope Ledger):** ব্যক্তিগত (`Personal/Cash`), ব্যবসায়িক বা ব্যক্তিগত প্রকল্প (`Project`) এবং পরিবার ও বন্ধু (`Family & Friends`)—তিনটি পরিসরের স্বতন্ত্র কিন্তু সমন্বিত হিসাব।
4. **জিরো-মিসটেক অ্যাকাউন্টিং (Zero-Mistake Accounting):** জমা, খরচ, অ্যাকাউন্ট ট্রান্সফার, দেনা-পাওনা এবং ভার্চুয়াল গোল অ্যালোকেশন—সবকিছু গাণিতিক সূত্রে আলাদা ও নির্ভুলভাবে সংরক্ষিত।
5. **মুড ও টগল-নিয়ন্ত্রিত অভিজ্ঞতা (Mode & Toggle Control):** তাৎক্ষণিক ভাষা (`বাংলা`/`English`), থিম, ফন্ট এবং তিনটি নিরাপত্তা মুড (`ম্যানুয়াল ইনপুট`, `শুধু মাত্র দেখা`, `দুটোই`)।
6. **কঠোর ১০০-লাইন ফাইল সীমা ও অর্গানিক আর্কিটেকচার:** প্রতিটি সোর্স ফাইল সর্বোচ্চ **১০০ লাইন**। প্রয়োজনে হাজার হাজার ফাইল তৈরি হবে, কিন্তু সব ফাইল অর্গানিকভাবে সঠিক ফোল্ডারে সাজানো থাকবে।

---

## ২. কঠোর ১০০-লাইন ফাইল নীতিমালা ও কোডিং স্ট্যান্ডার্ড

এই প্রজেক্টের কোডবেজ দীর্ঘমেয়াদে পরিষ্কার, বাগ-মুক্ত এবং যেকোনো ডেভেলপার বা এআই এজেন্টের জন্য সহজে এডিটযোগ্য রাখতে **১০০-লাইন হার্ড লিমিট** অলঙ্ঘনীয়ভাবে কার্যকর থাকবে।

### ২.১ লাইন লিমিটের বিস্তারিত মানদণ্ড

| ফাইলের ধরন | সর্বোচ্চ অনুমোদিত লাইন | আদর্শ দৈর্ঘ্য (Target) | ব্যতিক্রম আছে কি? |
| :--- | :--- | :--- | :--- |
| জাভাস্ক্রিপ্ট / টাইপস্ক্রিপ্ট / জেএসএক্স (`.js`, `.jsx`, `.ts`, `.tsx`) | **১০০ লাইন** (কমেন্ট ও ফাঁকা লাইনসহ) | ৪০ – ৮৫ লাইন | **না, কোনো ব্যতিক্রম নেই** |
| স্টাইলশিট (`.css`, `.scss`) | **১০০ লাইন** | ৩০ – ৮০ লাইন | **না** |
| এইচটিএমএল (`.html`) | **১০০ লাইন** | ৩০ – ৭০ লাইন | **না** |
| ভাষা/অনুবাদ ও কনফিগ ফাইল (`.json`) | **১০০ লাইন** | ৩০ – ৮০ লাইন | **না** (মডিউল অনুযায়ী ভাগ হবে) |
| ইউনিট ও ইন্টিগ্রেশন টেস্ট ফাইল (`*.test.js`) | **১০০ লাইন** | ৪০ – ৮৫ লাইন | **না** (প্রতি ফিচারের জন্য আলাদা টেস্ট ফাইল) |
| অটোমেশন স্ক্রিপ্ট (`scripts/*.js`) | **১০০ লাইন** | ৪০ – ৮৫ লাইন | **না** |
| রুট মাস্টার নথি ও লক ফাইল | সীমাহীন | প্রয়োজন অনুযায়ী | শুধুমাত্র `PROJECT_BLUEPRINT.md` এবং `package-lock.json` |
| মোট ফাইল ও ফোল্ডারের সংখ্যা | **সম্পূর্ণ সীমাহীন** | যত খুশি অর্গানিক ফাইল | শত শত বা হাজার হাজার ফাইল নেওয়া সম্পূর্ণ অনুমোদিত |

### ২.২ ফাইল বড় হয়ে গেলে ভাঙার (Refactoring & Splitting) সুনির্দিষ্ট কৌশল
যেকোনো ফাইল ৮০ লাইন অতিক্রম করলেই ডেভেলপারকে সাথে সাথে নিচের নিয়মে সেটি বিভক্ত করতে হবে:

1. **পেজ ও ইউআই কম্পোনেন্ট বিভাজন:**
   - একটি পেজে কখনোই ফর্ম, টেবিল, ফিল্টার, কার্ড এবং স্টেট লজিক একসাথে রাখা যাবে না।
   - প্রতিটি পেজ ফোল্ডারে থাকবে: `Page.jsx` (সর্বোচ্চ ৫০-৭০ লাইন, শুধু লেআউট ও কম্পোনেন্ট জুড়ে দেবে), `Header.jsx`, `SummaryStrip.jsx`, `FilterBar.jsx`, `ListView.jsx`, `ListRow.jsx`, `CreateModal.jsx`, `EditModal.jsx`, `DetailDrawer.jsx`।
2. **হুক ও স্টেট লজিক আলাদা করা:**
   - কম্পোনেন্টের ভেতরে `useState`, `useEffect` ও ডেটা ফেচিং বড় হলে তা `hooks/use<FeatureName>.js` ফাইলে সরিয়ে নিতে হবে।
3. **বিজনেস লজিক, ক্যালকুলেশন ও ভ্যালিডেশন আলাদা করা:**
   - কোনো গাণিতিক সূত্র (যেমন 100% থিওরি হিসাব, প্রজেক্ট ROI, অ্যাকাউন্ট ব্যালেন্স, গোল ফান্ড ম্যাচিং) ইউআই ফাইলে লেখা নিষিদ্ধ। প্রতিটি সূত্রের জন্য নিজস্ব পিওর ফাংশন ফাইল (`calculators/*.js`) থাকবে।
   - প্রতিটি ফর্মের ভ্যালিডেশন নিজস্ব `validators/validate<Entity>.js` ফাইলে থাকবে।
4. **স্টাইলিং বিভাজন:**
   - একটি বড় গ্লোবাল CSS ফাইল তৈরি করা সম্পূর্ণ নিষিদ্ধ। প্রতিটি টোকেন, থিম, ফন্ট এবং কম্পোনেন্টের জন্য আলাদা ছোট CSS ফাইল (`<= 100` লাইন) থাকবে।
5. **অনুবাদ (i18n) বিভাজন:**
   - বাংলা (`bn`) ও ইংরেজি (`en`) অনুবাদ একটি বড় ফাইলে রাখা যাবে না। প্রতিটি মডিউলের প্রতিটি সাব-ফিচারের জন্য আলাদা JSON ফাইল থাকবে (যেমন: `locales/bn/theory100.json`, `locales/bn/goals.json`, `locales/bn/personal.json`)।

### ২.৩ নামকরণ ও ইমপোর্ট শৃঙ্খলা (Naming & Import Discipline)
- **ফোল্ডার:** `kebab-case` (যেমন: `theory-100`, `goals-engine`, `family-friends`, `fund-locator`)।
- **ইউআই কম্পোনেন্ট:** `PascalCase` (যেমন: `TheoryMeterCard.jsx`, `GoalAccountMatcher.jsx`)।
- **সার্ভিস, রিপোজিটরি, ক্যালকুলেটর, ভ্যালিডেটর, হুক:** `camelCase` (যেমন: `evaluateTheory100.js`, `findReadyAccounts.js`, `useUniversalGoals.js`)।
- **কনস্ট্যান্ট:** `UPPER_SNAKE_CASE` (যেমন: `THEORY_MULTIPLIER`, `ENFORCEMENT_MODES`)।
- **সার্কুলার ডিপেন্ডেন্সি নিষিদ্ধ:** `core/` কখনোই `modules/` থেকে ইমপোর্ট করবে না; `shared/` কখনোই `modules/` থেকে ইমপোর্ট করবে না। ডেটা প্রবাহ হবে একমুখী: `core -> shared -> modules -> app`।

---

## ৩. ১০০% থিওরি ইঞ্জিন (The 100% Theory Engine) — সম্পূর্ণ স্পেসিফিকেশন

**100% থিওরি** হলো এই ইকোসিস্টেমের নিজস্ব ও কেন্দ্রীয় আর্থিক শৃঙ্খলা নীতি। এটি কেবল একটি সাধারণ সতর্কবার্তা নয়, বরং পুরো অ্যাপের ব্যয় ব্যবস্থাপনার একটি জীবন্ত গাণিতিক ইঞ্জিন।

### ৩.১ মূল দর্শন ও গাণিতিক সূত্র
ব্যবহারকারীর তৈরি **100% থিওরি**-র মূল কথা হলো:
> **যেকোনো পরিমাণ টাকা খরচ করার পরও সেই খরচের ১০০ গুণ (অর্থাৎ খরচের ১০০% পূর্ণ স্কেল রিজার্ভ) অ্যামাউন্ট ব্যালেন্সে অক্ষত থাকতে হবে। তাই খরচ করার আগে ব্যবহারকারীর সমস্ত অ্যাকাউন্ট মিলিয়ে ন্যূনতম `খরচ + (খরচ × ১০০) = খরচ × ১০১` টাকা থাকতে হবে।**

#### গাণিতিক সমীকরণসমূহ:
- ধরি, পরিকল্পিত খরচ = $E$
- খরচের পর বাধ্যতামূলক অক্ষত রিজার্ভ (Mandatory Post-Spend Reserve):
  $$R_{\text{required}} = E \times 100$$
- খরচ করার আগে ন্যূনতম মোট ব্যালেন্স (Minimum Required Total Balance):
  $$B_{\min} = E + (E \times 100) = E \times 101$$
- বর্তমান মোট যোগ্য ব্যালেন্স $B$ হলে, **নিরাপদ সর্বোচ্চ খরচের সীমা (Safe-to-Spend Limit)**:
  $$E_{\max} = \frac{B}{101}$$
  *(পূর্ণসংখ্যায় হিসাবের ক্ষেত্রে $\lfloor B / 101 \rfloor$, অথবা পয়সা/দশমিকসহ ২ ঘর পর্যন্ত `floorToTwoDecimals(B / 101)`)*
- ব্যালেন্স ঘাটতি (Shortfall) — যদি $B < E \times 101$ হয়:
  $$\text{Shortfall} = (E \times 101) - B$$
- থিওরি অনুপালন অনুপাত (Theory Coverage Ratio):
  $$\text{Coverage \%} = \min\left(100,\; \frac{B}{E \times 101} \times 100\right)$$

### ৩.২ 100% থিওরির উদাহরণ সারণি (Reference Truth Table)

| পরিকল্পিত খরচ ($E$) | খরচের পর বাধ্যতামূলক রিজার্ভ ($E \times 100$) | খরচের আগে ন্যূনতম মোট ব্যালেন্স ($E \times 101$) | উদাহরণ ব্যাখ্যা |
| :--- | :--- | :--- | :--- |
| ১ টাকা | ১০০ টাকা | **১০১ টাকা** | ১ টাকা খরচ করার পর ১০০ টাকা অবশিষ্ট থাকবে |
| ১০ টাকা | ১,০০০ টাকা | **১,০১০ টাকা** | ১০ টাকা খরচ করার পর ১,০০০ টাকা অবশিষ্ট থাকবে |
| ৫০ টাকা | ৫,০০০ টাকা | **৫,০৫০ টাকা** | ৫০ টাকা খরচ করার পর ৫,০০০ টাকা অবশিষ্ট থাকবে |
| ১০০ টাকা | ১০,০০০ টাকা | **১০,১০০ টাকা** | ১০০ টাকা খরচ করার পর ১০,০০০ টাকা অবশিষ্ট থাকবে |
| ৫০০ টাকা | ৫০,০০০ টাকা | **৫০,৫০০ টাকা** | ৫০০ টাকা খরচ করার পর ৫০,০০০ টাকা অবশিষ্ট থাকবে |
| ১,০০০ টাকা | ১,০০,০০০ টাকা | **১,০১,০০০ টাকা** | ১,০০০ টাকা খরচ করার পর ১,০০,০০০ টাকা অবশিষ্ট থাকবে |
| ১০,০০০ টাকা | ১০,০০,০০০ টাকা | **১০,১০,০০০ টাকা** | ১০,০০০ টাকা খরচ করার পর ১০,০০,০০০ টাকা অবশিষ্ট থাকবে |

### ৩.৩ ব্যালেন্স স্কোপ ও দৈনিক খরচের হিসাব পদ্ধতি
1. **মোট ব্যালেন্সের পরিসর (Eligible Balance Scope):**
   - ডিফল্টভাবে `ALL_ACCOUNTS_COMBINED` সক্রিয় থাকবে—অর্থাৎ ব্যবহারকারীর **ক্যাশ + ব্যাংক + বিকাশ/নগদ/রকেট + কার্ড**—সমস্ত অ্যাকাউন্ট মিলিয়ে মোট টাকা $B$ হিসেবে গণ্য হবে।
   - সেটিংসে অপশনাল টগল থাকবে:
     - `includeProjectAccounts` (ডিফল্ট: `true` — তবে চাইলে ব্যবসায়িক প্রজেক্ট ফান্ড বাদ দিয়ে শুধু ব্যক্তিগত সম্পদ হিসাব করা যাবে)।
     - `excludeLockedGoalFunds` (ডিফল্ট: `false` — চালু করলে গোলের জন্য লক করা টাকা বাদ দিয়ে ফ্রি ব্যালেন্সের ওপর 100% থিওরি প্রযোজ্য হবে)।
2. **দৈনিক খরচের দুই স্তরের যাচাই (Daily Expense Evaluation Modes):**
   - **সমষ্টিগত দৈনিক চেক (Cumulative Daily Check — ডিফল্ট ও প্রস্তাবিত):**
     - আজকের দিনে আগে খরচ হয়েছে $E_{\text{today\_spent}}$ এবং নতুন খরচ করতে চাচ্ছেন $E_{\text{new}}$।
     - আজকের মোট দৈনিক খরচ হবে $E_{\text{daily\_total}} = E_{\text{today\_spent}} + E_{\text{new}}$।
     - এই নতুন খরচ করার পর মোট ব্যালেন্স থাকবে $B_{\text{after}} = B_{\text{current}} - E_{\text{new}}$।
     - **শর্ত:** $B_{\text{after}} \ge E_{\text{daily\_total}} \times 100$ হতে হবে।
     - *(অর্থাৎ আজকে প্রথমে ১০ টাকা খরচ করে আবার ৫ টাকা খরচ করতে চাইলে মোট দৈনিক খরচ ১৫ টাকা; তাই দ্বিতীয় খরচের পর ব্যালেন্সে কমপক্ষে ১,৫০০ টাকা থাকতে হবে।)*
   - **একক লেনদেন চেক (Per-Transaction Check — অপশনাল):**
     - প্রতিটি আলাদা লেনদেনের জন্য শুধু ওই লেনদেনের ওপর $B_{\text{current}} \ge E_{\text{new}} \times 101$ যাচাই করবে।

### ৩.৪ থিওরি এনফোর্সমেন্ট লেভেল (Enforcement Modes)
ব্যবহারকারী সেটিংস থেকে 100% থিওরির কঠোরতা নিয়ন্ত্রণ করতে পারবেন:

| এনফোর্সমেন্ট মোড | আচরণ (Behavior) | কখন ব্যবহৃত হবে |
| :--- | :--- | :--- |
| **`STRICT_BLOCK`** | ব্যালেন্স $E \times 101$-এর কম হলে খরচ সেভ বাটন ব্লক থাকবে এবং কত টাকা ঘাটতি আছে তা লাল কার্ডে দেখাবে। | সর্বোচ্চ আর্থিক শৃঙ্খলা মেনে চলতে চাইলে |
| **`SOFT_WARN` (ডিফল্ট)** | ব্যালেন্স কম হলে লাল সতর্কবার্তা, ঘাটতির পরিমাণ এবং রিজার্ভ ঝুঁকি দেখাবে। তবে জরুরি প্রয়োজনে `Emergency Override` চেকবক্স ও কারণ লিখে সেভ করা যাবে। | বাস্তব জীবনে জরুরি (যেমন চিকিৎসা) খরচ সামলাতে |
| **`ADVISORY_ONLY`** | কোনো খরচ আটকাবে না, কিন্তু প্রতিটি খরচের পাশে `Theory Passed` (সবুজ) বা `Theory Breached` (লাল) ব্যাজ ও ড্যাশবোর্ডে স্কোর দেখাবে। | শুধু অভ্যাস পর্যবেক্ষণ করার জন্য |

### ৩.৫ 100% থিওরির উন্নত সাব-ফিচারসমূহ
- **লাইভ সেফ-টু-স্পেন্ড মিটার (Live Safe-to-Spend Gauge):** ড্যাশবোর্ডের একদম শীর্ষে দেখাবে—*"বর্তমান মোট ব্যালেন্স অনুযায়ী আজ আপনি সর্বোচ্চ ৳ X টাকা খরচ করতে পারবেন (বাকি ৳ Y আজকে ইতিমধ্যে খরচ হয়েছে, অবশিষ্ট নিরাপদ সীমা ৳ Z)"*।
- **প্রি-স্পেন্ড সিমুলেটর (Pre-Spend Affordability Simulator):** যেকোনো জিনিস কেনা বা খরচ করার আগে টাকার অঙ্ক লিখে তাৎক্ষণিক চেক করা যাবে:
  - এটি কিনতে ন্যূনতম কত ব্যালেন্স লাগবে (`Amount × 101`)।
  - বর্তমান ব্যালেন্স দিয়ে অনুমোদিত কি না।
  - ঘাটতি থাকলে আর কত টাকা জমাতে হবে।
- **ডিসিপ্লিন স্ট্রিক (Discipline Streak Counter):** টানা কত দিন কোনো লঙ্ঘন ছাড়া 100% থিওরি মেনে চলা হয়েছে তার দিন গণনা ও মাসিক আনুগত্যের শতকরা হার (`Compliance Score %`)।
- **লঙ্ঘন ও ওভাররাইড লগ (Override Audit Log):** কখনো `SOFT_WARN` মোডে ওভাররাইড করে খরচ করলে তার তারিখ, পরিমাণ, কারণ এবং কত টাকা ঘাটতি ছিল তা আলাদা হিস্ট্রিতে থাকবে।
- **ট্রান্সফার ও লোন ব্যতিক্রম:** নিজের এক অ্যাকাউন্ট থেকে আরেক অ্যাকাউন্টে ট্রান্সফার করলে (মূল অ্যামাউন্ট) 100% থিওরি ট্রিগার হবে না; তবে ট্রান্সফার ফি/চার্জ থাকলে সেটি খরচ হিসেবে থিওরি চেকে যুক্ত হবে।

---

## ৪. ইউনিভার্সাল টার্গেট, গোল ও ফান্ড অ্যাভেলেবিলিটি ইঞ্জিন (`modules/goals-engine`)

ব্যবহারকারীর ভবিষ্যতের যেকোনো ইচ্ছা, স্বপ্ন, কেনাকাটা, প্রজেক্ট ফান্ডিং বা পারিবারিক লক্ষ্য (Goals & Targets) অত্যন্ত নমনীয় ও শক্তিশালীভাবে পরিচালনার জন্য এই কেন্দ্রীয় ইঞ্জিনটি তৈরি হবে।

### ৪.১ গোল ও টার্গেটের ধরন (Universal Goal Types)
1. **ভবিষ্যৎ ইচ্ছা / কেনাকাটা গোল (`WISHLIST_PURCHASE`):** যেমন—নতুন ল্যাপটপ, বাইক, ফোন, স্টুডিও গিয়ার বা ভ্রমণ।
2. **সঞ্চয় ও ইমার্জেন্সি ফান্ড (`SAVINGS_RESERVE`):** যেমন—৬ মাসের ইমার্জেন্সি ফান্ড বা 100% থিওরির মূল রিজার্ভ বাড়ানো।
3. **ব্যয় সীমা টার্গেট (`SPENDING_LIMIT`):** কোনো ক্যাটাগরি, প্রজেক্ট বা ব্যক্তির জন্য সর্বোচ্চ খরচের সীমা।
4. **প্রজেক্ট লাভ বা মূলধন টার্গেট (`PROJECT_TARGET`):** নির্দিষ্ট প্রজেক্টে কাঙ্ক্ষিত মূলধন জমানো বা লাভ অর্জন।
5. **ফ্যামিলি ও ফ্রেন্ডস টার্গেট (`FAMILY_FRIEND_TARGET`):** পরিবারের নির্দিষ্ট প্রয়োজন বা মাসিক সহায়তার লক্ষ্য।

### ৪.২ স্মার্ট ফান্ড অ্যাভেলেবিলিটি ও অ্যাকাউন্ট লোকেটর (Smart Account Locator)
প্রতিটি গোল/টার্গেট কার্ডে সিস্টেম রিয়েল-টাইমে ব্যবহারকারীর সব অ্যাকাউন্ট স্ক্যান করে দেখাবে টাকা কোথায় কতটুকু প্রস্তুত আছে:

1. **একক অ্যাকাউন্ট প্রস্তুতি (Single-Account Match):**
   - সিস্টেম প্রতিটি অ্যাকাউন্ট (ক্যাশ, ব্যাংক, বিকাশ, নগদ, রকেট, কার্ড) আলাদাভাবে পরীক্ষা করবে।
   - যেসব অ্যাকাউন্টে একা ওই টার্গেট পূরণ করার মতো পর্যাপ্ত টাকা আছে, সেগুলোকে সবুজ ব্যাজে দেখাবে—যেমন: *"ব্যাংক অ্যাকাউন্টে পর্যাপ্ত টাকা আছে (ব্যালেন্স ৳ ৪৫,০০০ / প্রয়োজন ৳ ৩০,০০০)"*।
2. **সম্মিলিত অ্যাকাউন্ট প্রস্তুতি (Multi-Account Combined Match):**
   - যদি কোনো একটি অ্যাকাউন্টে একা পর্যাপ্ত টাকা না থাকে, কিন্তু একাধিক অ্যাকাউন্ট মিলিয়ে (যেমন: ক্যাশ + বিকাশ + ব্যাংক) প্রয়োজনীয় টাকা পূর্ণ হয়ে যায়, তবে সিস্টেম সেরা কম্বিনেশন সাজেস্ট করবে—যেমন: *"একক অ্যাকাউন্টে নেই, তবে ব্যাংক (৳ ২০,০০০) + বিকাশ (৳ ১০,০০০) মিলিয়ে টার্গেট পূরণ সম্ভব"*।
3. **ঘাটতি ও ফোরকাস্ট (Shortfall & ETA):**
   - সব অ্যাকাউন্ট মিলিয়েও পর্যাপ্ত না হলে দেখাবে আরও কত টাকা বাকি, ডেডলাইন অনুযায়ী প্রতিদিন/প্রতি সপ্তাহে কত টাকা জমাতে হবে, এবং বর্তমান মাসিক সঞ্চয়ের গড় হার অনুযায়ী আনুমানিক কোন তারিখে টার্গেট পূরণ হবে।
4. **ডুয়াল রেডিনেস ব্যাজ (Dual Readiness — Raw vs 100% Theory):**
   - প্রতিটি গোলে দুটি আলাদা স্ট্যাটাস একসাথে দেখাবে:
     - **দাম প্রস্তুতি (Direct Price Ready):** গোলের সমপরিমাণ টাকা ($G$) অ্যাকাউন্টে জমেছে কি না।
     - **100% থিওরি প্রস্তুতি (Theory-Safe Ready):** গোলের জিনিসটা কেনার পরও 100% থিওরি বজায় থাকবে কি না (অর্থাৎ মোট ব্যালেন্স $\ge G \times 101$ কি না)।

### ৪.৩ ভার্চুয়াল পকেট ও ফান্ড অ্যালোকেশন (Virtual Savings Pockets)
- ব্যবহারকারী চাইলে বাস্তবে টাকা ব্যাংক বা বিকাশে রেখেই সফটওয়্যারের ভেতর থেকে নির্দিষ্ট গোলের জন্য টাকা **অ্যালোকেট/রিজার্ভ** করে রাখতে পারবেন।
- প্রতিটি অ্যাকাউন্টে দুটি সংখ্যা দেখাবে:
  - **মোট ব্যালেন্স (Actual Balance):** অ্যাকাউন্টে বাস্তবে যত টাকা আছে।
  - **ফ্রি ব্যালেন্স (Unallocated Balance):** গোলের জন্য রিজার্ভ করা টাকা বাদে যে টাকা মুক্তভাবে ব্যবহারযোগ্য।
- এক গোল থেকে আরেক গোলে তাৎক্ষণিকভাবে রিজার্ভ টাকা স্থানান্তর (Re-allocate) করা যাবে।

### ৪.৪ যেকোনো জায়গা থেকে অ্যাক্সেস ও লক্ষ্য পূরণ (Access Anywhere & One-Click Fulfillment)
- **গ্লোবাল কুইক গোল ড্রয়ার (Global Goal Drawer):** অ্যাপের যেকোনো পেজ (Dashboard, Personal, Projects, Family & Friends, Accounts, Manual Input Hub) থেকে হেডার আইকন বা শর্টকাট বাটনে ক্লিক করে তাৎক্ষণিক যেকোনো গোল দেখা, টাকা যোগ করা, এডিট করা বা নতুন গোল তৈরি করা যাবে।
- **অটো-সেভ রুল (Optional Auto-Contribution):** নতুন আয় (Deposit) এন্ট্রি করার সময় অপশনালভাবে "এই আয়ের X% অমুক গোলে অ্যালোকেট করো" সুবিধা থাকবে।
- **লক্ষ্য পূরণ ফ্লো (Fulfill / Complete Goal):**
  - কোনো গোল সম্পন্ন হলে `Mark as Fulfilled` বাটনে ক্লিক করলে সিস্টেম জিজ্ঞেস করবে: কোন অ্যাকাউন্ট (বা একাধিক অ্যাকাউন্ট) থেকে টাকা পরিশোধ করা হয়েছে।
  - নিশ্চিত করলে সেটি স্বয়ংক্রিয়ভাবে সংশ্লিষ্ট অ্যাকাউন্ট থেকে খরচ (`EXPENSE`) হিসেবে লেজারে যুক্ত হবে, গোলের রিজার্ভ মুক্ত হবে, 100% থিওরি স্ট্যাটাস আপডেট হবে এবং গোলটি `ACHIEVED` আর্কাইভে সংরক্ষিত হবে।

---

## ৫. সম্পূর্ণ অর্গানিক ফোল্ডার ও ফাইল আর্কিটেকচার

নিচের অর্গানিক ফোল্ডার কাঠামোটি পুরো `Money_Tracker` ইকোসিস্টেমকে ধারণ করবে। প্রতিটি ফাইল সর্বোচ্চ **১০০ লাইন**। প্রয়োজনে যেকোনো ফোল্ডারের ভেতরে আরও সাব-ফোল্ডার ও ফাইল যোগ করা যাবে।

```text
/ (Project Root)
  PROJECT_BLUEPRINT.md
  index.html
  manifest.json
  package.json
  service-worker.js
  scripts/
    checkLineLimit.js
    verifyFolderStructure.js
    validateLocalesSync.js
  src/
    main.js
    app/
      App.jsx
      AppProviders.jsx
      AppRouter.jsx
      guards/
        ModeWriteGuard.js
        PinLockGuard.jsx
        TheoryCheckMiddleware.js
      layout/
        MainLayout.jsx
        SidebarNav.jsx
        MobileBottomNav.jsx
        TopHeaderBar.jsx
        QuickActionFab.jsx
        GlobalGoalDrawerTrigger.jsx
    core/
      constants/
        appModes.js
        theoryConstants.js
        goalTypes.js
        transactionTypes.js
        accountTypes.js
        projectStatuses.js
        loanDirections.js
        currencies.js
        themes.js
        fonts.js
        notificationTypes.js
      database/
        dbInterface.js
        indexedDbAdapter.js
        localStorageAdapter.js
        cloudSyncAdapter.js
        dbMigrations.js
        dbTransactionRunner.js
        dbBackupSerializer.js
      security/
        pinHashUtil.js
        sessionLockManager.js
        autoLockTimer.js
      utils/
        moneyMath.js
        dateFormatter.js
        numberLocalizer.js
        idGenerator.js
        searchMatcher.js
        sortHelpers.js
        imageCompressor.js
      events/
        eventBus.js
        eventNames.js
        subscribeAllRecalculators.js
    locales/
      index.js
      bn/
        common.json
        dashboard.json
        theory100.json
        goals.json
        accounts.json
        personal.json
        project.json
        familyFriends.json
        categories.json
        recurring.json
        analytics.json
        notifications.json
        auditLog.json
        settings.json
        toggles.json
        modes.json
      en/
        common.json
        dashboard.json
        theory100.json
        goals.json
        accounts.json
        personal.json
        project.json
        familyFriends.json
        categories.json
        recurring.json
        analytics.json
        notifications.json
        auditLog.json
        settings.json
        toggles.json
        modes.json
    styles/
      reset.css
      tokens-spacing.css
      tokens-radius.css
      tokens-shadows.css
      theme-light.css
      theme-dark.css
      theme-amoled.css
      fonts-family.css
      fonts-scale.css
      layout-shell.css
      theory-badges.css
      goal-cards.css
      utilities.css
    shared/
      components/
        Button.jsx
        IconButton.jsx
        TextInput.jsx
        AmountInput.jsx
        DateInput.jsx
        SelectDropdown.jsx
        ModalDialog.jsx
        SlideDrawer.jsx
        ConfirmDialog.jsx
        ToastBanner.jsx
        ProgressBar.jsx
        CircularGauge.jsx
        StatCard.jsx
        StatusBadge.jsx
        EmptyState.jsx
        ReceiptUploader.jsx
        SearchBar.jsx
      hooks/
        useTranslation.js
        useTheme.js
        useFont.js
        useCurrency.js
        useAppMode.js
        useTheoryStatus.js
        useDebounce.js
    modules/
      dashboard/
        pages/DashboardPage.jsx
        components/NetWorthCard.jsx
        components/TheoryLiveMeterCard.jsx
        components/MonthlyFlowCard.jsx
        components/GoalsReadinessStrip.jsx
        components/ProjectSummaryCard.jsx
        components/DebtSummaryCard.jsx
        components/RecentTransactionsList.jsx
        services/getDashboardMetrics.js
        hooks/useDashboardData.js
      theory-100/
        pages/Theory100Page.jsx
        components/SafeToSpendGauge.jsx
        components/PreSpendSimulator.jsx
        components/TheoryEnforcementModal.jsx
        components/TheoryStreakCard.jsx
        components/ViolationLogList.jsx
        components/TheoryConfigPanel.jsx
        calculators/calculateSafeToSpend.js
        calculators/evaluatePlannedExpense.js
        calculators/calculateDailySpent.js
        calculators/calculateTheoryStreak.js
        services/theoryConfigStore.js
        services/violationLogRepository.js
        services/enforceTheoryOnExpense.js
      goals-engine/
        pages/GoalsHubPage.jsx
        pages/GoalDetailPage.jsx
        components/GlobalGoalDrawer.jsx
        components/GoalCard.jsx
        components/GoalFormModal.jsx
        components/GoalAccountMatcherCard.jsx
        components/GoalAllocateModal.jsx
        components/GoalReallocateModal.jsx
        components/GoalFulfillModal.jsx
        components/GoalMilestoneList.jsx
        components/GoalDualReadinessBadge.jsx
        calculators/findReadyAccounts.js
        calculators/findCombinedAccountMatch.js
        calculators/calculateGoalEta.js
        calculators/calculateFreeBalance.js
        services/goalRepository.js
        services/goalAllocationService.js
        services/fulfillGoalService.js
        validators/validateGoal.js
        validators/validateAllocation.js
      accounts/
        pages/AccountsPage.jsx
        components/AccountCard.jsx
        components/AccountFormModal.jsx
        components/TransferFormModal.jsx
        components/AccountLedgerModal.jsx
        components/AccountAllocationBreakdown.jsx
        services/accountRepository.js
        services/createTransfer.js
        calculators/computeAccountBalance.js
        calculators/computeAllAccountsTotal.js
        validators/validateAccount.js
        validators/validateTransfer.js
      personal/
        pages/PersonalPage.jsx
        components/PersonalTabs.jsx
        deposit/
          DepositList.jsx
          DepositItem.jsx
          DepositFormModal.jsx
          AutoGoalSplitToggle.jsx
          depositService.js
          validateDeposit.js
        expense/
          ExpenseList.jsx
          ExpenseItem.jsx
          ExpenseFormModal.jsx
          expenseService.js
          validateExpense.js
        target/
          PersonalTargetBridge.jsx
        budget/
          MonthlyBudgetList.jsx
          BudgetAlertBanner.jsx
          budgetService.js
      projects/
        pages/ProjectsPage.jsx
        pages/ProjectDetailPage.jsx
        components/ProjectCard.jsx
        components/ProjectFormModal.jsx
        components/ProjectStatusBadge.jsx
        components/ProjectEntryModal.jsx
        components/ProjectLedgerTable.jsx
        components/ProjectTargetPanel.jsx
        components/ProjectPartnerSplitCard.jsx
        services/projectRepository.js
        services/projectEntryService.js
        calculators/calculateProjectProfitLoss.js
        calculators/calculateProjectRoi.js
        validators/validateProject.js
      family-friends/
        pages/FamilyFriendsPage.jsx
        pages/PersonDetailPage.jsx
        people/
          PersonList.jsx
          PersonCard.jsx
          PersonFormModal.jsx
          PersonProfileHeader.jsx
          personRepository.js
          validatePerson.js
        expense/
          PersonExpenseList.jsx
          PersonExpenseFormModal.jsx
          personExpenseService.js
        target/
          PersonTargetCard.jsx
          PersonTargetFormModal.jsx
          personTargetService.js
        loans/
          LoanList.jsx
          LoanCard.jsx
          LoanFormModal.jsx
          RepaymentModal.jsx
          DueReminderBanner.jsx
          loanRepository.js
          calculateLoanBalance.js
          validateLoan.js
      categories/
        pages/CategoriesPage.jsx
        components/CategoryList.jsx
        components/CategoryFormModal.jsx
        components/IconColorPicker.jsx
        services/categoryRepository.js
        constants/defaultCategories.js
      recurring/
        pages/RecurringPage.jsx
        components/RecurringList.jsx
        components/RecurringFormModal.jsx
        services/recurringRepository.js
        services/processDueRecurring.js
        calculators/getNextRunDate.js
      analytics/
        pages/AnalyticsPage.jsx
        components/DateRangeFilter.jsx
        components/IncomeExpenseChart.jsx
        components/CategoryPieChart.jsx
        components/ProjectComparisonChart.jsx
        components/TheoryComplianceChart.jsx
        components/CashflowForecastCard.jsx
        components/LedgerSearchTable.jsx
        calculators/aggregateByPeriod.js
        calculators/aggregateByCategory.js
        calculators/forecastNext30Days.js
        services/exportReportCsv.js
        services/buildPrintableSummary.js
      notifications/
        components/NotificationBell.jsx
        components/NotificationDrawer.jsx
        services/notificationRepository.js
        services/generateSmartAlerts.js
      audit-log/
        pages/AuditLogPage.jsx
        pages/RecycleBinPage.jsx
        components/AuditLogRow.jsx
        components/TrashItemRow.jsx
        services/auditLogRepository.js
        services/trashRestoreService.js
        services/undoRedoManager.js
      settings/
        pages/SettingsPage.jsx
        database/
          DatabaseStatusCard.jsx
          ResetDatabaseModal.jsx
          CloudSyncPanel.jsx
          databaseMaintenanceService.js
        import/
          ImportDataModal.jsx
          parseJsonBackup.js
          parseCsvTransactions.js
          validateImportSchema.js
          executeDataImport.js
        export/
          ExportDataModal.jsx
          buildJsonBackup.js
          buildCsvExport.js
          downloadFileHelper.js
        share/
          ShareCenterModal.jsx
          buildTextSummary.js
          buildPersonStatement.js
          buildProjectSnapshot.js
          buildGoalCardSnapshot.js
          webShareAdapter.js
        security/
          PinSetupModal.jsx
          AutoLockSettings.jsx
          CurrencySelector.jsx
      toggles/
        components/ToggleBar.jsx
        language/
          LanguageToggle.jsx
          languageStore.js
        theme/
          ThemeToggle.jsx
          themeStore.js
          applyThemeTokens.js
        font/
          FontSelector.jsx
          FontSizeSlider.jsx
          fontStore.js
          applyFontTokens.js
      modes/
        components/ModeSwitcher.jsx
        components/ModeIndicatorBanner.jsx
        pages/ManualInputHubPage.jsx
        services/modeStore.js
        services/assertWriteAllowed.js
```

---

## ৬. সমস্ত মডিউলের বিস্তারিত ফিচার স্পেসিফিকেশন (১৪টি পূর্ণাঙ্গ মডিউল)

### ৬.১ মডিউল ১: ড্যাশবোর্ড ও লাইভ কমান্ড সেন্টার (`modules/dashboard`)
- **নেট ওয়ার্থ ও অ্যাকাউন্ট স্ট্রিপ:** মোট ব্যালেন্স (সব অ্যাকাউন্ট মিলিয়ে), রিজার্ভড গোল ব্যালেন্স বনাম ফ্রি ব্যালেন্স।
- **100% থিওরি লাইভ মিটার:** আজকের সর্বোচ্চ নিরাপদ খরচ, আজকের ব্যয়িত অ্যামাউন্ট, অবশিষ্ট নিরাপদ সীমা এবং ডিসিপ্লিন স্ট্রিক।
- **গোল রেডিনেস প্রিভিউ:** সবচেয়ে কাছাকাছি থাকা ৩টি টার্গেট এবং কোন অ্যাকাউন্টে টাকা প্রস্তুত আছে তার এক-লাইনের ইন্ডিকেটর।
- **মাসিক ক্যাশ-ফ্লো:** চলতি মাসের মোট জমা, মোট খরচ, নিট সঞ্চয় ও সঞ্চয়ের হার (%)।
- **প্রজেক্ট ও দেনা-পাওনা সংক্ষিপ্তসার:** সক্রিয় প্রজেক্টগুলোর মোট লাভ/লস এবং মানুষের কাছে পাওনা বনাম দেনার তুলনা।
- **কুইক অ্যাকশন ও সাম্প্রতিক লেজার:** এক ক্লিকে জমা, খরচ, ট্রান্সফার, গোল অ্যালোকেশন বা দেনা-পাওনা এন্ট্রি এবং সর্বশেষ ১০টি লেনদেনের তালিকা।

### ৬.২ মডিউল ২: অ্যাকাউন্ট, ওয়ালেট ও ট্রান্সফার (`modules/accounts`)
- **অ্যাকাউন্টের ধরন:** `CASH`, `BANK`, `MFS` (বিকাশ, নগদ, রকেট, উপায়), `CARD`, `OTHER`।
- **ব্যালেন্স বিভাজন:** প্রতিটি অ্যাকাউন্ট কার্ডে ৩টি তথ্য স্পষ্ট থাকবে—মোট ব্যালেন্স, গোলের জন্য রিজার্ভ করা টাকা এবং মুক্ত (Free) ব্যালেন্স।
- **ইন্টার-অ্যাকাউন্ট ট্রান্সফার:** এক অ্যাকাউন্ট থেকে অন্য অ্যাকাউন্টে টাকা স্থানান্তর। ট্রান্সফার চার্জ/ফি আলাদা ফিল্ডে যাবে (শুধুমাত্র ফি-টুকু `EXPENSE` ও 100% থিওরিতে গণ্য হবে)।
- **অ্যাকাউন্ট আর্কাইভ:** পুরোনো বা অব্যবহৃত অ্যাকাউন্ট ডিলিট না করে আর্কাইভ করা যাবে যাতে অতীতের হিসাব অক্ষুণ্ণ থাকে।

### ৬.৩ মডিউল ৩: পার্সোনাল বা ক্যাশ (`modules/personal`)
- **জমা (Deposit):** অ্যামাউন্ট, তারিখ, অ্যাকাউন্ট, ক্যাটাগরি, নোট, রশিদ এবং ঐচ্ছিক **Auto-Goal Split** (এই আয়ের নির্দিষ্ট অংশ বা % সরাসরি কোনো গোলে অ্যালোকেট করার সুবিধা)।
- **খরচ (Expense):** অ্যামাউন্ট, তারিখ, অ্যাকাউন্ট, ক্যাটাগরি, ট্যাগ, নোট, রশিদ। সেভ করার আগে স্বয়ংক্রিয়ভাবে **100% থিওরি চেকার** ও **মাসিক বাজেট চেকার** রান করবে।
- **টার্গেট ও মাসিক বাজেট:** ক্যাটাগরি-ভিত্তিক মাসিক খরচের সীমা (৮০% ও ১০০% সতর্কতা) এবং ইউনিভার্সাল গোল ইঞ্জিনের সাথে সরাসরি সংযোগ।

### ৬.৪ মডিউল ৪: প্রজেক্ট ম্যানেজমেন্ট (`modules/projects`)
- **প্রজেক্ট প্রোফাইল:** নাম, বিবরণ, প্রারম্ভিক মূলধন (`capital`), স্ট্যাটাস (`ACTIVE`, `PAUSED`, `COMPLETED`, `CANCELLED`), শুরুর ও শেষের তারিখ।
- **প্রজেক্ট আয়, খরচ ও মূলধন:** প্রতিটি লেনদেন কোনো না কোনো আসল অ্যাকাউন্টের সাথে লিংকড থাকবে।
- **স্বয়ংক্রিয় লাভ-লস ও ROI:** `মোট আয় - মোট খরচ` রিয়েল-টাইমে হিসাব হয়ে লাভ (সবুজ) বা লস (লাল) দেখাবে। সরাসরি লাভ/লস অ্যাডজাস্টমেন্ট এন্ট্রির অপশনও থাকবে।
- **প্রজেক্ট টার্গেট ও পার্টনার শেয়ার:** প্রজেক্টের বাজেট লিমিট, কাঙ্ক্ষিত লাভের লক্ষ্যমাত্রা এবং প্রজেক্টে পার্টনার থাকলে শতকরা হার (`%`) অনুযায়ী প্রত্যেকের লাভ/লসের ভাগ হিসাব।

### ৬.৫ মডিউল ৫: ফ্যামিলি অ্যান্ড ফ্রেন্ডস (`modules/family-friends`)
- **লোকজন CRUD:** নাম, সম্পর্ক (`Family`, `Friend`, `Colleague`, `Client`, `Other`), ফোন, নোট, অ্যাভাটার রঙ—অ্যাড, ভিউ, এডিট ও সফট-রিমুভ।
- **ব্যক্তিভিত্তিক খরচ ও টার্গেট:** কার পেছনে কত খরচ হয়েছে এবং কার জন্য মাসিক/এককালীন কত টার্গেট রাখা আছে।
- **দেনা-পাওনা (Loans):** ধার দেওয়া (`LENT` / পাওনা) ও ধার নেওয়া (`BORROWED` / দেনা), ধাপে ধাপে আংশিক পরিশোধ (`Partial Repayments`), অবশিষ্ট ব্যালেন্স এবং পরিশোধের তারিখের রিমাইন্ডার।

### ৬.৬ মডিউল ৬ ও ৭: ইউনিভার্সাল গোল হাব ও 100% থিওরি সেন্টার
- বিস্তারিত স্পেসিফিকেশন ওপরে **সেকশন ৩** এবং **সেকশন ৪**-এ বর্ণিত হয়েছে। উভয় মডিউলের নিজস্ব ডেডিকেটেড পেজ থাকবে এবং পুরো অ্যাপের অন্যান্য মডিউলের সাথে রিয়েল-টাইম ইভেন্ট বাস দিয়ে যুক্ত থাকবে।

### ৬.৭ মডিউল ৮: ক্যাটাগরি, ট্যাগ, রিকারিং ও রশিদ ভল্ট (`modules/categories`, `modules/recurring`)
- কাস্টম ক্যাটাগরি CRUD (বাংলা ও ইংরেজি নাম, আইকন, রঙ)।
- মাল্টি-ট্যাগ সাপোর্ট (যেমন: `#জরুরি`, `#অফিস`, `#ভ্রমণ`)।
- নিয়মিত লেনদেন (দৈনিক, সাপ্তাহিক, মাসিক, বার্ষিক) অটো-রিমাইন্ডার বা অটো-পোস্ট।
- কমপ্রেসড রশিদ/মেমো ইমেজ অ্যাটাচমেন্ট ও প্রিভিউ।

### ৬.৮ মডিউল ৯: অ্যাডভান্সড অ্যানালিটিক্স ও ফোরকাস্টিং (`modules/analytics`)
- দৈনিক, সাপ্তাহিক, মাসিক, ত্রৈমাসিক, বার্ষিক ও কাস্টম ডেট রেঞ্জ রিপোর্ট।
- আয় বনাম খরচ চার্ট, ক্যাটাগরি ব্রেকডাউন পাই চার্ট, প্রজেক্ট লাভ-লস তুলনামূলক চার্ট এবং **100% থিওরি কমপ্লায়েন্স ট্রেন্ড চার্ট**।
- **৩০-দিনের ক্যাশ-ফ্লো ফোরকাস্ট:** নিয়মিত (রিকারিং) আয়-ব্যয় ও গড় দৈনিক খরচের ওপর ভিত্তি করে আগামী ৩০ দিনের সম্ভাব্য ব্যালেন্স পূর্বাভাস।
- উন্নত সার্চ ও মাল্টি-ফিল্টার লেজার টেবিল।

### ৬.৯ মডিউল ১০ ও ১১: স্মার্ট নোটিফিকেশন, অডিট লগ ও রিসাইকেল বিন (`modules/notifications`, `modules/audit-log`)
- **স্মার্ট অ্যালার্ট:** দেনা-পাওনার তারিখ অতিক্রম হলে, কোনো গোলের জন্য অ্যাকাউন্টে পর্যাপ্ত টাকা জমে গেলে, বাজেট ৮০% ছাড়ালে বা রিকারিং বিল বাকি থাকলে ইন-অ্যাপ নোটিফিকেশন বেল-এ অ্যালার্ট দেখাবে।
- **অডিট লগ:** প্রতিটি গুরুত্বপূর্ণ কাজের (এন্ট্রি, এডিট, ডিলিট, থিওরি ওভাররাইড, গোল ফুলফিল, ইম্পোর্ট, মুড পরিবর্তন) সময়সহ হিস্ট্রি।
- **রিসাইকেল বিন ও আনডু:** ভুল করে ডিলিট করা লেনদেন, ব্যক্তি, প্রজেক্ট বা গোল ৩০ দিন পর্যন্ত রিসাইকেল বিন থেকে এক ক্লিকে রিস্টোর করা যাবে।

### ৬.১০ মডিউল ১২: সেটিংস (`modules/settings`)
- **ডেটাবেজ:** স্টোরেজ ব্যবহার, রেকর্ড সংখ্যা, অটো-ব্যাকআপ রিমাইন্ডার, ক্লিনআপ, ফ্যাক্টরি রিসেট (ডাবল কনফার্মেশন ও বাধ্যতামূলক ব্যাকআপ প্রম্পটসহ), এবং প্লাগএবল ক্লাউড সিঙ্ক অ্যাডাপ্টার (`Firebase RTDB` / `Firestore` / কাস্টম)।
- **ইম্পোর্ট:** JSON ফুল ব্যাকআপ রিস্টোর (`Replace` / `Merge`) ও CSV বাল্ক ট্রানজেকশন ইম্পোর্ট—কঠোর স্কিমা ভ্যালিডেশনসহ।
- **এক্সপোর্ট:** JSON ফুল ব্যাকআপ, CSV/Excel শীট এবং প্রিন্ট/PDF সামারি রিপোর্ট।
- **শেয়ার:** ব্যক্তির দেনা-পাওনা স্টেটমেন্ট, প্রজেক্টের লাভ-লস সারাংশ, মাসিক রিপোর্ট বা গোলের প্রগ্রেস কার্ড—টেক্সট বা ইমেজ/ফাইল আকারে শেয়ার (`Web Share API` / কপি)।
- **সিকিউরিটি ও কারেন্সি:** ৪/৬ ডিজিট PIN লক (সাল্টেড হ্যাশ), অটো-লক টাইমার, কারেন্সি সিম্বল ও ফরম্যাট (`৳ BDT` ডিফল্ট, `$ USD` ও কাস্টম)।

### ৬.১১ মডিউল ১৩ ও ১৪: টগল সিস্টেম ও মুড সিস্টেম (`modules/toggles`, `modules/modes`)
- **টগল (তাৎক্ষণিক, রিলোড ছাড়া):**
  - **ভাষা:** বাংলা (`bn`) ও ইংরেজি (`en`), সাথে বাংলা/ইংরেজি অঙ্ক টগল (`১২৩` বনাম `123`)।
  - **থিম:** `Light`, `Dark`, `AMOLED Black`, `System` (শতভাগ CSS ভ্যারিয়েবল ভিত্তিক)।
  - **ফন্ট:** ফন্ট ফ্যামিলি (`Hind Siliguri`, `Noto Sans Bengali`, `Inter`, `System UI`) এবং ফন্ট সাইজ স্কেল (`90%`, `100%`, `112%`, `125%`)।
- **মুড (ইউআই + সার্ভিস লেয়ার এনফোর্সড):**
  - **`MANUAL_INPUT` (ম্যানুয়াল ইনপুট):** দ্রুত এন্ট্রি ফোকাসড হাব; ভারী চার্ট লুকানো থাকবে, সামনে শুধু ফর্ম ও কুইক বাটন।
  - **`VIEW_ONLY` (শুধু মাত্র দেখা):** সম্পূর্ণ রিড-অনলি; সব অ্যাড/এডিট/ডিলিট/ইম্পোর্ট বাটন হাইড ও সার্ভিস লেয়ারে `assertWriteAllowed()` দিয়ে রাইট ব্লক।
  - **`BOTH` (দুটোই):** পূর্ণাঙ্গ ড্যাশবোর্ড, অ্যানালিটিক্স এবং এন্ট্রি/এডিট কন্ট্রোল একসাথে সক্রিয়।

---

## ৭. পূর্ণাঙ্গ ডেটাবেজ স্কিমা ও ডেটা ডিকশনারি (Exhaustive Data Schema)

সকল কালেকশন/টেবিলে নিচের সার্বজনীন মেটাডেটা ফিল্ডগুলো বাধ্যতামূলকভাবে থাকবে:
- `id` (`string`, UUID/ULID, Primary Key)
- `createdAt` (`string`, ISO-8601 UTC timestamp)
- `updatedAt` (`string`, ISO-8601 UTC timestamp)
- `isDeleted` (`boolean`, ডিফল্ট `false`)
- `deletedAt` (`string | null`, সফট-ডিলিটের সময়)

> **টাকার মান সংরক্ষণের নিয়ম:** প্রতিটি আর্থিক ফিল্ড (`amount`, `openingBalance`, `targetAmount`, `principalAmount`, `fee` ইত্যাদি) ফ্লোটিং-পয়েন্ট এরর এড়াতে **Minor Units (পয়সা/সেন্ট)** হিসেবে পূর্ণসংখ্যা (`integer`) আকারে সংরক্ষণ করতে হবে (যেমন: ৳ ১০০.৫০ সংরক্ষিত হবে `10050` হিসেবে), এবং প্রদর্শনের সময় `moneyMath.js` দিয়ে ফরম্যাট করা হবে।

### ৭.১ কোর কালেকশনসমূহ

| কালেকশন | ফিল্ডসমূহ (টাইপ ও ব্যাখ্যা) | মূল সম্পর্ক ও ভ্যালিডেশন |
| :--- | :--- | :--- |
| **`accounts`** | `name` (string), `type` (`CASH`/`BANK`/`MFS`/`CARD`/`OTHER`), `openingBalance` (int), `currency` (string), `icon` (string), `color` (string), `includeInTheory100` (boolean, default `true`), `isArchived` (boolean), `note` (string) | নাম খালি হতে পারবে না; আর্কাইভড অ্যাকাউন্টে নতুন এন্ট্রি বন্ধ থাকবে |
| **`transactions`** | `scope` (`PERSONAL`/`PROJECT`/`FAMILY_FRIEND`), `type` (`DEPOSIT`/`EXPENSE`/`TRANSFER`), `amount` (int > 0), `fee` (int >= 0), `accountId` (ref `accounts.id`), `toAccountId` (ref `accounts.id` বা null), `categoryId` (ref `categories.id`), `projectId` (ref `projects.id` বা null), `personId` (ref `people.id` বা null), `goalId` (ref `goals.id` বা null), `tags` (string[]), `date` (ISO string), `note` (string), `receiptRef` (string/blobId বা null), `theoryStatus` (`PASSED`/`OVERRIDDEN`/`EXEMPT`) | `TRANSFER` হলে `accountId !== toAccountId` বাধ্যতামূলক; `EXPENSE` হলে `theoryStatus` বাধ্যতামূলক |
| **`projects`** | `name` (string), `description` (string), `capital` (int >= 0), `status` (`ACTIVE`/`PAUSED`/`COMPLETED`/`CANCELLED`), `startDate` (ISO), `endDate` (ISO বা null), `budgetLimit` (int বা null), `targetProfit` (int বা null), `partners` (`[{ name, sharePercent }]`) | পার্টনার থাকলে সব `sharePercent`-এর যোগফল `<= 100` হতে হবে |
| **`people`** | `name` (string), `relation` (`FAMILY`/`FRIEND`/`COLLEAGUE`/`CLIENT`/`OTHER`), `phone` (string), `avatarColor` (string), `monthlyTarget` (int বা null), `note` (string) | বকেয়া `OPEN`/`PARTIAL` লোন থাকলে ডিলিটের আগে সতর্কতা দেখাবে |
| **`loans`** | `personId` (ref `people.id`), `direction` (`LENT`/`BORROWED`), `principalAmount` (int > 0), `accountId` (ref `accounts.id`), `date` (ISO), `dueDate` (ISO বা null), `status` (`OPEN`/`PARTIAL`/`SETTLED`), `note` (string) | `LENT` হলে `accountId` থেকে ব্যালেন্স কমবে; `BORROWED` হলে বাড়বে |
| **`loanRepayments`** | `loanId` (ref `loans.id`), `amount` (int > 0), `accountId` (ref `accounts.id`), `date` (ISO), `note` (string) | মোট পরিশোধ `principalAmount`-এর বেশি হতে পারবে না |

### ৭.২ ইউনিভার্সাল গোল ও 100% থিওরি কালেকশনসমূহ

| কালেকশন | ফিল্ডসমূহ (টাইপ ও ব্যাখ্যা) | মূল সম্পর্ক ও ভ্যালিডেশন |
| :--- | :--- | :--- |
| **`goals`** | `title` (string), `description` (string), `goalType` (`WISHLIST_PURCHASE`/`SAVINGS_RESERVE`/`SPENDING_LIMIT`/`PROJECT_TARGET`/`FAMILY_FRIEND_TARGET`), `scope` (`PERSONAL`/`PROJECT`/`FAMILY_FRIEND`/`GLOBAL`), `refId` (projectId বা personId বা null), `targetAmount` (int > 0), `priority` (`HIGH`/`MEDIUM`/`LOW`), `deadline` (ISO বা null), `preferredAccountId` (ref `accounts.id` বা null), `autoSavePercent` (number 0-100), `status` (`ACTIVE`/`PAUSED`/`ACHIEVED`/`CANCELLED`), `achievedAt` (ISO বা null), `fulfillmentTxId` (ref `transactions.id` বা null), `icon` (string), `color` (string) | যেকোনো জায়গা থেকে এডিট, পজ, ফান্ড অ্যালোকেট ও ফুলফিল করা যাবে |
| **`goalAllocations`** | `goalId` (ref `goals.id`), `accountId` (ref `accounts.id`), `allocatedAmount` (int >= 0), `lastUpdatedAt` (ISO), `note` (string) | কোনো অ্যাকাউন্টের মোট `allocatedAmount` ওই অ্যাকাউন্টের প্রকৃত ব্যালেন্সের বেশি হতে পারবে না |
| **`goalMilestones`** | `goalId` (ref `goals.id`), `title` (string), `milestoneAmount` (int > 0), `isReached` (boolean), `reachedAt` (ISO বা null) | বড় লক্ষ্যকে ছোট ধাপে ভাগ করার জন্য |
| **`theoryConfig`** | `enabled` (boolean, default `true`), `reserveMultiplier` (int, default `100`, অর্থাৎ প্রি-স্পেন্ড রেশিও `101`), `evaluationMode` (`CUMULATIVE_DAILY`/`PER_TRANSACTION`), `enforcementMode` (`STRICT_BLOCK`/`SOFT_WARN`/`ADVISORY_ONLY`), `balanceScope` (`ALL_ACCOUNTS`/`PERSONAL_ONLY`), `excludeLockedGoalFunds` (boolean, default `false`), `streakDays` (int), `lastCheckedDate` (YYYY-MM-DD) | ডিফল্ট `reserveMultiplier = 100` (100% থিওরি: `E * 101`) |
| **`theoryViolations`** | `transactionId` (ref `transactions.id`), `date` (ISO), `expenseAmount` (int), `dailyTotalAtTime` (int), `requiredBalance` (int), `actualBalance` (int), `shortfall` (int), `overrideReason` (string) | `SOFT_WARN` বা `ADVISORY_ONLY`-তে লঙ্ঘন ঘটলে স্বয়ংক্রিয়ভাবে রেকর্ড হবে |

### ৭.৩ সাপোর্ট, অডিট ও সেটিংস কালেকশনসমূহ

| কালেকশন | ফিল্ডসমূহ (টাইপ ও ব্যাখ্যা) | বিবরণ |
| :--- | :--- | :--- |
| **`categories`** | `nameBn` (string), `nameEn` (string), `type` (`DEPOSIT`/`EXPENSE`), `icon` (string), `color` (string), `monthlyBudget` (int বা null), `isSystem` (boolean) | আয়-ব্যয়ের ক্যাটাগরি ও মাসিক বাজেট সীমা |
| **`recurringRules`** | `title` (string), `scope` (string), `type` (`DEPOSIT`/`EXPENSE`), `amount` (int > 0), `accountId` (ref), `categoryId` (ref), `frequency` (`DAILY`/`WEEKLY`/`MONTHLY`/`YEARLY`), `nextRunDate` (YYYY-MM-DD), `autoPost` (boolean), `isActive` (boolean) | নিয়মিত ফিক্সড আয় ও খরচ |
| **`notifications`** | `type` (`GOAL_READY`/`THEORY_RISK`/`LOAN_DUE`/`BUDGET_ALERT`/`RECURRING_DUE`), `titleKey` (string), `payload` (object), `isRead` (boolean), `actionRoute` (string) | স্মার্ট ইন-অ্যাপ রিমাইন্ডার ও অ্যালার্ট |
| **`auditLogs`** | `entityType` (string), `entityId` (string), `action` (`CREATE`/`UPDATE`/`DELETE`/`RESTORE`/`MODE_CHANGE`/`IMPORT`/`THEORY_OVERRIDE`/`GOAL_FULFILL`), `summary` (string), `timestamp` (ISO) | প্রতিটি পরিবর্তনের স্বচ্ছ ইতিহাস |
| **`appSettings`** | `schemaVersion` (int), `language` (`bn`/`en`), `numberLocale` (`bn`/`en`), `theme` (`LIGHT`/`DARK`/`AMOLED`/`SYSTEM`), `fontFamily` (string), `fontScale` (number), `appMode` (`MANUAL_INPUT`/`VIEW_ONLY`/`BOTH`), `currencyCode` (string), `currencySymbol` (string), `pinHash` (string বা null), `pinSalt` (string বা null), `autoLockMinutes` (int), `lastBackupAt` (ISO বা null) | অ্যাপের সমস্ত গ্লোবাল সেটিংস, টগল ও মুড |

---

## ৮. অ্যাকাউন্টিং ইনভ্যারিয়েন্টস, গাণিতিক সূত্র ও এজ-কেস হ্যান্ডলিং

এই সূত্রগুলো `src/core/utils/` এবং সংশ্লিষ্ট মডিউলের `calculators/` ফোল্ডারে পিওর ফাংশন হিসেবে ইমপ্লিমেন্ট করতে হবে। কোনো ইউআই কম্পোনেন্টে সরাসরি গণনা করা যাবে না।

### ৮.১ চূড়ান্ত গাণিতিক সূত্রাবলী
1. **অ্যাকাউন্ট প্রকৃত ব্যালেন্স (Actual Account Balance):**
   `ActualBalance(A) = A.openingBalance + Σ(DEPOSIT to A) + Σ(TRANSFER to A) + Σ(LOAN_BORROWED to A) + Σ(LOAN_REPAYMENT_IN to A) - Σ(EXPENSE from A) - Σ(TRANSFER from A) - Σ(TRANSFER_FEE from A) - Σ(LOAN_LENT from A) - Σ(LOAN_REPAYMENT_OUT from A)`
2. **অ্যাকাউন্ট ফ্রি ব্যালেন্স (Unallocated Free Balance):**
   `FreeBalance(A) = ActualBalance(A) - Σ(goalAllocations where accountId == A)`
3. **100% থিওরির যোগ্য মোট ব্যালেন্স ($B_{\text{eligible}}$):**
   - `balanceScope === ALL_ACCOUNTS` হলে: সকল সক্রিয় ও `includeInTheory100 === true` অ্যাকাউন্টের `ActualBalance`-এর যোগফল।
   - `excludeLockedGoalFunds === true` হলে: `ActualBalance`-এর বদলে `FreeBalance`-এর যোগফল।
4. **100% থিওরি অনুমোদন শর্ত (CUMULATIVE_DAILY):**
   - ধরি আজকের পূর্বের খরচ = $E_{\text{prev}}$, নতুন খরচ = $E_{\text{new}}$।
   - আজকের মোট খরচ = $E_{\text{total}} = E_{\text{prev}} + E_{\text{new}}$।
   - খরচের পর ব্যালেন্স = $B_{\text{after}} = B_{\text{eligible}} - E_{\text{new}}$।
   - বাধ্যতামূলক রিজার্ভ = $R_{\text{req}} = E_{\text{total}} \times 100$।
   - **অনুমোদিত হবে যদি এবং কেবল যদি:** $B_{\text{after}} \ge R_{\text{req}}$।
   - আজকের অবশিষ্ট নিরাপদ খরচের সীমা:
     `RemainingSafeToday = max(0, floor((B_eligible - (E_prev * 100)) / 101))`
     *(যাচাই: আজকে যদি আগে খরচ ০ হয় এবং ব্যালেন্স ১,০১০ টাকা হয়, তবে `floor(1010 / 101) = 10` টাকা। আজকে যদি ইতিমধ্যে ২ টাকা খরচ হয়ে থাকে ও বর্তমান ব্যালেন্স ১,০০৮ টাকা হয়, তবে `floor((1008 - 200) / 101) = floor(808 / 101) = 8` টাকা—মোট ২ + ৮ = ১০ টাকা খরচ করার পরও ঠিক ১,০০০ টাকা অবশিষ্ট থাকবে!)*
5. **গোল ফান্ড রেডিনেস (Goal Readiness Check):**
   - **Single Account Ready:** এমন সকল অ্যাকাউন্ট $A$ যেখানে `FreeBalance(A) + Allocated(Goal, A) >= Goal.targetAmount`।
   - **Combined Accounts Ready:** `Σ(FreeBalance(all) + Allocated(Goal, all)) >= Goal.targetAmount`।
   - **Theory-Safe Ready:** `B_eligible >= Goal.targetAmount * 101`।
6. **প্রজেক্ট লাভ, লস ও ROI:**
   - `ProjectRevenue = Σ(transactions where projectId == P and type == DEPOSIT)`
   - `ProjectExpense = Σ(transactions where projectId == P and type == EXPENSE)`
   - `NetResult = ProjectRevenue - ProjectExpense`
   - `ROI (%) = ProjectExpense > 0 ? ((NetResult / ProjectExpense) * 100) : 0`

### ৮.২ গুরুত্বপূর্ণ এজ-কেস (Edge Cases) ও সমাধান
- **খরচের ফলে অ্যাকাউন্ট ব্যালেন্স গোলের রিজার্ভের নিচে নেমে গেলে:** কোনো অ্যাকাউন্ট থেকে খরচ করার পর যদি `ActualBalance(A) < TotalAllocated(A)` হয়ে যায়, তবে সিস্টেম সতর্কবার্তা দেবে এবং স্বয়ংক্রিয়ভাবে অথবা ইউজারের অনুমতি নিয়ে অতিরিক্ত রিজার্ভ সমন্বয় (Rebalance) করার অপশন দেখাবে।
- **একাধিক অ্যাকাউন্ট থেকে একটি গোল পূরণ করা:** কোনো গোলের দাম ৳ ৫০,০০০, যা ব্যাংক (৳ ৩০,০০০) ও বিকাশ (৳ ২০,০০০) মিলিয়ে পরিশোধ করা হয়েছে—`GoalFulfillModal` স্প্লিট পেমেন্ট (একাধিক অ্যাকাউন্ট থেকে আংশিক পেমেন্ট) সাপোর্ট করবে।
- **পুরোনো তারিখের (Backdated) খরচ এন্ট্রি:** আজকের বদলে আগের কোনো তারিখের খরচ এন্ট্রি করলে সেটি আজকের `E_prev`-এ যোগ না হয়ে ওই নির্দিষ্ট তারিখের দৈনিক 100% থিওরি হিসেবে হিসাব হবে।
- **জিরো-ব্যালেন্স বা নতুন ব্যবহারকারী:** অ্যাপ প্রথমবার চালুর পর ব্যবহারকারীর ব্যালেন্স ০ থাকলে একটি সহজ **Onboarding Wizard** প্রথমে ক্যাশ/ব্যাংক/বিকাশের প্রারম্ভিক ব্যালেন্স (Opening Balance) সেট করতে সাহায্য করবে যাতে প্রথম দিন থেকেই 100% থিওরি সঠিকভাবে কাজ করে।

---

## ৯. স্টেট ম্যানেজমেন্ট, ইভেন্ট বাস ও রিয়েল-টাইম ডেটা ফ্লো

মডিউলগুলোকে একে অপরের সাথে সরাসরি জড়িয়ে (Tight Coupling) না ফেলে একটি হালকা **Event Bus (`src/core/events/eventBus.js`)** ব্যবহার করতে হবে।

| ইভেন্টের নাম | কখন ট্রিগার হবে | কোন কোন মডিউল স্বয়ংক্রিয়ভাবে আপডেট হবে |
| :--- | :--- | :--- |
| `TRANSACTION_CHANGED` | যেকোনো জমা, খরচ বা ট্রান্সফার তৈরি/এডিট/ডিলিট হলে | `accounts` (ব্যালেন্স), `dashboard`, `theory-100` (সেফ-টু-স্পেন্ড ও স্ট্রিক), `goals-engine` (ফান্ড রেডিনেস), `projects` (লাভ-লস), `notifications`, `audit-log` |
| `LOAN_CHANGED` | ধার দেওয়া, নেওয়া বা কিস্তি পরিশোধ হলে | `accounts`, `family-friends`, `dashboard`, `theory-100`, `notifications`, `audit-log` |
| `GOAL_CHANGED` | গোল তৈরি, এডিট, অ্যালোকেশন বা ফুলফিল হলে | `goals-engine`, `accounts` (ফ্রি ব্যালেন্স), `dashboard`, `notifications`, `audit-log` |
| `MODE_CHANGED` | মুড (`MANUAL_INPUT`/`VIEW_ONLY`/`BOTH`) বদলালে | `app/guards`, `layout`, `modes`, `audit-log` |
| `SETTINGS_CHANGED` | ভাষা, থিম, ফন্ট, কারেন্সি বা থিওরি কনফিগ বদলালে | `toggles`, `styles`, `theory-100`, `dashboard` |
| `DATA_IMPORTED_OR_RESET` | JSON/CSV ইম্পোর্ট বা ডেটাবেজ রিসেট হলে | পুরো অ্যাপের সকল স্টোর ও ক্যাশ রিলোড |

---

## ১০. সিকিউরিটি, প্রাইভেসি, অফলাইন PWA ও পারফরম্যান্স স্ট্যান্ডার্ড

- **১০০% লোকাল প্রাইভেসি:** ব্যবহারকারী নিজে ক্লাউড সিঙ্ক চালু না করা পর্যন্ত কোনো আর্থিক ডেটা কোনো থার্ড-পার্টি সার্ভারে যাবে না।
- **PIN ও সেশন সুরক্ষা:** PIN কখনো প্লেইন টেক্সটে `localStorage` বা `IndexedDB`-তে রাখা যাবে না। Web Crypto API (`SHA-256` + র‍্যান্ডম `salt`) দিয়ে হ্যাশ করে সংরক্ষণ করতে হবে।
- **অফলাইন PWA সাপোর্ট:** `manifest.json` এবং `service-worker.js` থাকবে যাতে মোবাইল ও ডেস্কটপে অ্যাপটি নেটিভ অ্যাপের মতো ইনস্টল করা যায় এবং ইন্টারনেট ছাড়াই শতভাগ কাজ করে।
- **কম র‍্যাম ও লো-এন্ড ডিভাইস পারফরম্যান্স:** ভারী অ্যানিমেশন বা অপ্রয়োজনীয় বড় লাইব্রেরি এড়িয়ে চলতে হবে। বড় লেনদেন তালিকায় প্যাজিনেশন বা ভার্চুয়াল লিস্টিং এবং সার্চ ইনপুটে `useDebounce` (২৫০ মিলিসেকেন্ড) ব্যবহার করতে হবে।

---

## ১১. ইউআই/ইউএক্স ডিজাইন সিস্টেম ও নেভিগেশন ম্যাপ

### ১১.১ মূল নেভিগেশন কাঠামো
- **ডেস্কটপ সাইডবার (`SidebarNav`):**
  1. ড্যাশবোর্ড (`Dashboard`)
  2. ১০০% থিওরি (`100% Theory`)
  3. গোল ও টার্গেট (`Goals & Targets`)
  4. অ্যাকাউন্ট ও ট্রান্সফার (`Accounts`)
  5. পার্সোনাল / ক্যাশ (`Personal`)
  6. প্রজেক্ট (`Projects`)
  7. ফ্যামিলি ও ফ্রেন্ডস (`Family & Friends`)
  8. অ্যানালিটিক্স ও রিপোর্ট (`Analytics`)
  9. ক্যাটাগরি ও রিকারিং (`Categories & Recurring`)
  10. অডিট লগ ও ট্র্যাশ (`Audit & Trash`)
  11. সেটিংস (`Settings`)
- **টপ হেডার বার (`TopHeaderBar`):** কুইক মুড সুইচার (`Manual` / `View Only` / `Both`), গ্লোবাল গোল ড্রয়ার বাটন, নোটিফিকেশন বেল, এবং কুইক টগল বার (ভাষা, থিম, ফন্ট)।
- **মোবাইল বটম ন্যাভ (`MobileBottomNav`):** ড্যাশবোর্ড, পার্সোনাল, `+ কুইক অ্যাড` (মাঝখানে হাইলাইটেড), গোল ও থিওরি, এবং মোর/মেনু।

### ১১.২ কালার সিমান্টিকস (Semantic Color Tokens)
- জমা / লাভ / 100% থিওরি পাস / গোল প্রস্তুত: সবুজ (`--color-success`)
- খরচ / লস / 100% থিওরি ভঙ্গ / দেনা: লাল (`--color-danger`)
- সতর্কতা / বাজেট ৮০%+ / আংশিক প্রস্তুত: কমলা/অ্যাম্বার (`--color-warning`)
- ট্রান্সফার / তথ্য / প্রাইমারি অ্যাকশন: নীল/ইন্ডিগো (`--color-primary`)
- ভার্চুয়াল গোল রিজার্ভ: বেগুনি/টিল (`--color-reserve`)

---

## ১২. অটোমেটেড কোয়ালিটি গার্ড ও টেস্টিং স্ট্র্যাটেজি

### ১২.১ বাধ্যতামূলক ৩টি অটোমেটেড ভেরিফিকেশন স্ক্রিপ্ট (`scripts/`)
1. **`scripts/checkLineLimit.js` (<= 100 লাইন):** `src/` ও `scripts/`-এর প্রতিটি ফাইল স্ক্যান করবে; একটি ফাইলও `> 100` লাইন হলে বিল্ড/কমিট ফেল করবে (`exit 1`)।
2. **`scripts/verifyFolderStructure.js` (<= 100 লাইন):** নিশ্চিত করবে যে কোনো কোড ফাইল রুট ফোল্ডারে এলোমেলোভাবে রাখা হয়নি এবং প্রতিটি মডিউল সঠিক ফোল্ডার কাঠামো মানছে।
3. **`scripts/validateLocalesSync.js` (<= 100 লাইন):** `locales/bn/` এবং `locales/en/`-এর প্রতিটি ফাইলের কী (Key) শতভাগ মিল আছে কি না তা যাচাই করবে যাতে কোনো অনুবাদ বাদ না পড়ে।

### ১২.২ বাধ্যতামূলক ইউনিট টেস্ট কাভারেজ
প্রতিটি কোর ক্যালকুলেটরের জন্য আলাদা ছোট টেস্ট ফাইল (`<= 100` লাইন) থাকতে হবে:
- `evaluatePlannedExpense.test.js`: ১ টাকা -> ১০১ টাকা, ১০ টাকা -> ১,০১০ টাকা, ক্রমবর্ধমান দৈনিক খরচ এবং ওভাররাইড কেস।
- `findReadyAccounts.test.js`: একক অ্যাকাউন্ট ম্যাচ, একাধিক অ্যাকাউন্ট কম্বাইন্ড ম্যাচ, ফ্রি ব্যালেন্স বনাম লকড গোল ব্যালেন্স।
- `computeAccountBalance.test.js`: জমা, খরচ, ট্রান্সফার, ট্রান্সফার ফি ও লোনের পর সঠিক ব্যালেন্স।
- `calculateProjectProfitLoss.test.js`: লাভ, লস, ব্রেক-ইভেন ও ROI%।
- `assertWriteAllowed.test.js`: `VIEW_ONLY` মুডে প্রতিটি রাইট সার্ভিস ব্লক হচ্ছে কি না।

---

## ১৩. ডেভেলপার ও এআই এজেন্টদের জন্য চূড়ান্ত ও অলঙ্ঘনীয় নির্দেশনাবলী (Final Mandatory Directive)

> **চূড়ান্ত আদেশ:** এই প্রজেক্টে যুক্ত হওয়া প্রতিটি মানুষ ডেভেলপার এবং প্রতিটি এআই কোডিং এজেন্টকে নিচের নিয়মগুলো শতভাগ মেনে কাজ করতে হবে। এই নিয়মের বাইরে কোনো কোড গ্রহণযোগ্য নয়।

1. **এই রুট ব্লুপ্রিন্ট দেখেই সব কাজ করতে হবে:** প্রজেক্টের কোনো অংশে হাত দেওয়ার আগে এই `/PROJECT_BLUEPRINT.md` নথিটি রেফারেন্স হিসেবে ব্যবহার করতে হবে। এখানে বর্ণিত মডিউল, স্কিমা, 100% থিওরি সূত্র, গোল ইঞ্জিন ও মুড সিস্টেমের বাইরে মনগড়া লজিক লেখা নিষিদ্ধ।
2. **প্রতিটি প্রজেক্ট ফাইলের কঠোর সীমা ১০০ লাইন:** প্রজেক্টের কোনো কোড, স্টাইল, কনফিগ বা অনুবাদ ফাইল **কোনো অবস্থাতেই ১০০ লাইনের উপরে যেতে পারবে না**। ১০১ লাইন মানেই হার্ড ভায়োলেশন—কাজ শেষ করার আগেই ফাইলটিকে ভেঙে একাধিক ছোট, অর্গানিক ফাইলে বিভক্ত করতে হবে।
3. **যত খুশি তত ফাইল নেওয়ার পূর্ণ স্বাধীনতা:** ১০০ লাইন সীমা বজায় রেখে পরিষ্কার কোড লিখতে যদি শত শত বা হাজার হাজার ফাইল তৈরি করতে হয়, তবে নির্দ্বিধায় তা তৈরি করতে হবে। ফাইলের সংখ্যা কমানোর অজুহাতে কখনোই কোনো ফাইলকে ১০০ লাইনের বড় করা যাবে না।
4. **অর্গানিক ফোল্ডার বিন্যাস বাধ্যতামূলক:** প্রতিটি ফাইল তার নিজস্ব মডিউল ও দায়িত্ব অনুযায়ী সঠিক ফোল্ডারে সাজিয়ে রাখতে হবে (`components/`, `pages/`, `services/`, `calculators/`, `validators/`, `hooks/`, `constants/`, `locales/`)।
5. **100% থিওরি ও গোল ইঞ্জিন ইন্টিগ্রেশন:** যেকোনো খরচ (`EXPENSE`) সেভ হওয়ার আগে 100% থিওরি চেক (`E × 101` নিয়ম) এবং যেকোনো ব্যালেন্স পরিবর্তনের পর গোল ফান্ড অ্যাভেলেবিলিটি রিক্যালকুলেশন নিশ্চিত করতে হবে।
6. **কাজ শেষ করার আগে বাধ্যতামূলক প্রি-কমিট চেকলিস্ট:**
   - [ ] `checkLineLimit.js` রান করে নিশ্চিত করা হয়েছে যে কোনো সোর্স ফাইল ১০০ লাইনের বেশি নয়।
   - [ ] সকল নতুন ফাইল অর্গানিকভাবে সঠিক ফোল্ডারে রাখা হয়েছে।
   - [ ] 100% থিওরি (`1 -> 101`, `10 -> 1010`, `E -> E × 101`) এবং দৈনিক সমষ্টিগত হিসাব সঠিকভাবে কাজ করছে।
   - [ ] ইউনিভার্সাল গোল ড্রয়ার থেকে যেকোনো জায়গা থেকে টার্গেট তৈরি, এডিট, অ্যাকাউন্ট রেডিনেস দেখা ও ফুলফিল করা যাচ্ছে।
   - [ ] `VIEW_ONLY` মুডে ইউআই ও সার্ভিস—উভয় স্তরে ডেটা পরিবর্তন সম্পূর্ণ ব্লক আছে।
   - [ ] বাংলা (`bn`) ও ইংরেজি (`en`) অনুবাদ, থিম ভ্যারিয়েবল এবং ফন্ট স্কেলিং প্রতিটি নতুন কম্পোনেন্টে যুক্ত আছে।
   - [ ] কোনো নতুন ফিচার বা স্কিমা পরিবর্তন হলে আগে এই `PROJECT_BLUEPRINT.md` আপডেট করা হয়েছে।