export type CuratedTopicId =
  | 'ijso-global'
  | 'prep-syllabus'
  | 'national-regional'
  | 'labs-camps'
  | 'outreach-special';

export interface CuratedTopicMeta {
  id: CuratedTopicId;
  code: string;
  title: string;
  titleBn: string;
  description: string;
  descriptionBn: string;
}

export interface CuratedBlogPost {
  id: string;
  topicId: CuratedTopicId;
  date: string; // YYYY-MM-DD
  dateLabel: string;
  year: '2026' | '2025' | '2024' | '2023' | '2022' | '2021';
  title: string;
  subtitleBn: string;
  author: string;
  readTime: string;
  featuredRank?: number;
  /** Verified authentic photo downloaded directly from each official BdJSO Facebook post. */
  imageUrl?: string;
  fallbackImage?: string;
  imageCaption?: string;
  postUrl: string;
  excerpt: string;
  highlights: string[];
  content: string[];
}

export const CURATED_TOPICS: CuratedTopicMeta[] = [
  {
    id: 'ijso-global',
    code: '01',
    title: 'IJSO & Global Pride',
    titleBn: 'আন্তর্জাতিক সাফল্য ও আইজেএসও',
    description:
      'Bangladesh medal breakthroughs at IJSO (Sofia 2026, Sochi 2025, Bangkok 2023, Bogota 2022, Dubai 2021), Asia-Pacific AI Olympiad golds, and mentor honors.',
    descriptionBn:
      'বুলগেরিয়া, রাশিয়া, থাইল্যান্ড, কলম্বিয়া ও দুবাই আইজেএসও-তে বাংলাদেশের পদক জয়, এশিয়া-প্যাসিফিক এআই স্বর্ণপদক ও বিজ্ঞানীদের সম্মাননা।',
  },
  {
    id: 'prep-syllabus',
    code: '02',
    title: 'Preparation, Syllabus & Practice',
    titleBn: 'প্রস্তুতি, সিলেবাস ও অনুশীলন',
    description:
      'Official BdJSO exam format, Q&A answers, category-wise booklists from NCTB to Campbell & Young–Freedman, Olympiad problem-solving logic, and practice sets.',
    descriptionBn:
      'পরীক্ষা পদ্ধতি, সাধারণ প্রশ্নের উত্তর, ক্যাটাগরিভিত্তিক সহায়ক বইয়ের তালিকা, ‘মাথা খাটাও’ নমুনা প্রশ্ন এবং সমস্যা ও সমাধান সংকেত গাইড।',
  },
  {
    id: 'national-regional',
    code: '03',
    title: 'National, Regional & School Rounds',
    titleBn: 'জাতীয়, আঞ্চলিক ও স্কুল অলিম্পিয়াড',
    description:
      'Highlights from IUBAT National Finales, the 45-member National Camp, Khulna & Barishal rounds, Chunarughat, and Lama Bandarban hill-district outreach.',
    descriptionBn:
      'আইইউবিএটি জাতীয় উৎসব, ৪৫ জনের জাতীয় ক্যাম্প, খুলনা আঞ্চলিক, চুনারুঘাট, বিরল, কক্সবাজার এবং বান্দরবানের লামা-সরই স্কুল অলিম্পিয়াড।',
  },
  {
    id: 'labs-camps',
    code: '04',
    title: 'Science Labs, Biotech & Camps',
    titleBn: 'বিজ্ঞান ক্যাম্প, বায়োইনফরমেটিক্স ও ল্যাব',
    description:
      'ASI School of Life (CRISPR & mRNA), School of Bioinformatics (Python & DNA), Khelte Khelte Biggan wet labs, ESP32 IoT electronics, and Na Shekhanor Class.',
    descriptionBn:
      'স্কুল অফ লাইফ, বায়োইনফরমেটিক্স, খেলতে খেলতে বিজ্ঞান ল্যাব কর্মশালা, ইলেকট্রনিকস ও আইওটি, দ্বিজেন শর্মা প্রকৃতিপাঠ এবং না শেখানোর ক্লাস।',
  },
  {
    id: 'outreach-special',
    code: '05',
    title: 'Astronomy, Women in STEM & Outreach',
    titleBn: 'আকাশ, নারী বিজ্ঞানী ও বিশেষ দিবস',
    description:
      'Night-sky camps in Thanchi & Kaptai, Chattogram Astronomy & Nobel Science Lectures, International Day of Light, and Bangladeshi girls leading STEM.',
    descriptionBn:
      'থানচি ও কাপ্তাইয়ে আকাশ পর্যবেক্ষণ, নোবেল বিজ্ঞান বক্তৃতা, আন্তর্জাতিক আলোক দিবস, রোবট অলিম্পিয়াডে আরিয়েত্তি ও বিজ্ঞানে নারীদের সাফল্য।',
  },
];

export const CURATED_BLOG_POSTS: CuratedBlogPost[] = [
  // =========================================================================
  // TOPIC 01: IJSO & GLOBAL PRIDE
  // =========================================================================
  {
    id: 'curated-ijso-2026-sofia-medals',
    topicId: 'ijso-global',
    date: '2026-12-09',
    dateLabel: 'December 9, 2026',
    year: '2026',
    featuredRank: 1,
    title: '23rd IJSO Sofia, Bulgaria: Bangladesh Team Wins 3 Bronze Medals',
    subtitleBn:
      'বুলগেরিয়ার সোফিয়ায় ২৩তম আন্তর্জাতিক জুনিয়র সায়েন্স অলিম্পিয়াডে বাংলাদেশের ৩টি ব্রোঞ্জ পদক জয়',
    author: 'BdJSO Official Dispatch',
    readTime: '3 min read',
    imageUrl: '/assets/bdjso/curated/curated-ijso-2026-sofia-medals.jpg',
    fallbackImage: '/assets/bdjso/events/ijso-2026-press-full.jpg',
    imageCaption:
      '23rd IJSO 2026 Bronze Medalists Abrar Zahin Pathan, Marjana Manha & Nashwan Haque Mahir in Sofia, Bulgaria.',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid02GP9tELMXnmHXetqT6fsyHbBKWsfbz3TyLK8TNgoRgvEkhToAviexxoz4r3YJi8Bal',
    excerpt:
      'Competing against under-16 scientists from ~50 countries in Sofia (Dec 2–9, 2026), Bangladesh earned 3 Bronze Medals — bringing total IJSO medals to 48.',
    highlights: [
      'Bronze Medalists: Abrar Zahin Pathan, Marjana Manha & Nashwan Haque Mahir',
      'Cumulative Bangladesh IJSO tally rises to 48 medals (15 Silver + 33 Bronze)',
      'Backed by MassLab practical training & Bishwo Shahitto Kendro National Camp',
    ],
    content: [
      'বুলগেরিয়ার রাজধানী সোফিয়ায় ২ থেকে ৯ ডিসেম্বর ২০২৬ পর্যন্ত অনুষ্ঠিত ২৩তম আন্তর্জাতিক জুনিয়র সায়েন্স অলিম্পিয়াডে (IJSO 2026) বাংলাদেশ দলের শিক্ষার্থীরা ৩টি ব্রোঞ্জ পদক অর্জন করেছে।',
      'পদার্থবিজ্ঞান, রসায়ন ও জীববিজ্ঞানের এমসিকিউ, তত্ত্বীয় এবং দলগত ব্যবহারিক পর্বে বিশ্বের প্রায় ৫০টি দেশের অনূর্ধ্ব-১৬ প্রতিযোগীদের সাথে প্রতিদ্বন্দ্বিতা করে বাংলাদেশের হয়ে ব্রোঞ্জ পদক জয় করেন আবরার জাহিন পাঠান, মারজানা মানহা ও নাশওয়ান হক মাহির।',
      'দীর্ঘ বাছাই, অনলাইন ও স্কুল অলিম্পিয়াডের ১২,০০০+ শিক্ষার্থীর অংশগ্রহণ, আইইউবিএটিতে জাতীয় পর্ব এবং ম্যাসল্যাবে নিবিড় ব্যবহারিক প্রশিক্ষণ শেষে গঠিত এই ৬ সদস্যের দলের নেতৃত্বে ছিলেন বুয়েটের অধ্যাপক ড. ফারসীম মান্নান মোহাম্মদী ও মেন্টরবৃন্দ।',
    ],
  },
  {
    id: 'curated-ijso-2026-press-conf',
    topicId: 'ijso-global',
    date: '2026-11-26',
    dateLabel: 'November 26, 2026',
    year: '2026',
    title:
      'Sofia-Bound 6-Member Bangladesh Squad Introduced After Overcoming Visa Hurdles',
    subtitleBn:
      '৬৪ জেলার ১২ হাজার+ শিক্ষার্থীর বাছাই পেরিয়ে সোফিয়াযাত্রার প্রাক্কালে বিডিজেএসও সংবাদ সম্মেলন',
    author: 'SPSB & BFF Joint Press Desk',
    readTime: '4 min read',
    imageUrl: '/assets/bdjso/curated/curated-ijso-2026-press-conf.jpg',
    fallbackImage: '/assets/bdjso/events/ijso-2026-press-full.jpg',
    imageCaption:
      'Press Conference at Bishwo Shahitto Kendro introducing the 6-member IJSO 2026 Bangladesh delegation.',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid02neAFuCwngw774jkgM5ab1hskc65CFupGq6tDBd7BS3QU3dmdf9JgdoLX4rApru4xl',
    excerpt:
      'Introduced at Bishwo Shahitto Kendro, the 6-member IJSO 2026 squad completed wet-lab camps and secured all Bulgarian visas after months of preparation.',
    highlights: [
      '6 Delegates: Abrar, Ahmed Saad, Saifan Haydar, Samriddhi, Marzana Manha & Nashwan',
      'Over 12,000+ participants engaged across 64 districts in the 12th BdJSO 2026 cycle',
      'Jointly organized by SPSB and Bangladesh Freedom Foundation (BFF)',
    ],
    content: [
      '২৩তম আন্তর্জাতিক জুনিয়র সায়েন্স অলিম্পিয়াডে (IJSO 2026) অংশগ্রহণের প্রাক্কালে বিশ্বসাহিত্য কেন্দ্রে আয়োজিত সংবাদ সম্মেলনে আনুষ্ঠানিকভাবে পরিচয় করিয়ে দেওয়া হয় ৬ সদস্যের বাংলাদেশ দলকে।',
      'দলের ছয় সদস্য—আবরার জাহিন পাঠান, আহমেদ সাদ, কাজী সুনেহরা ইসলাম সমৃদ্ধি, মোহাম্মদ সাইফান হায়দার, মারজানা মানহা ও নাশওয়ান হক মাহির—দেশের ৬৪ জেলা থেকে প্রায় ১২ হাজারের বেশি শিক্ষার্থীর অংশগ্রহণে বিভিন্ন ধাপের পরীক্ষা ও জাতীয় ক্যাম্প পেরিয়ে নির্বাচিত হয়েছেন।',
      'সংবাদ সম্মেলনে দলের প্রস্তুতি, আন্তর্জাতিক ভিসা প্রক্রিয়ার নানা চ্যালেঞ্জ কাটিয়ে ওঠার গল্প এবং বিগত ১১ বছরে বাংলাদেশের বিজ্ঞান শিক্ষার্থীদের ধারাবাহিক সাফল্যের প্রেক্ষাপট তুলে ধরা হয়।',
    ],
  },
  {
    id: 'curated-ijso-decade-tally-2015-2025',
    topicId: 'ijso-global',
    date: '2026-08-12',
    dateLabel: 'August 12, 2026',
    year: '2026',
    featuredRank: 2,
    title: 'A Decade on the Global Stage: IJSO 2015–2025 Medal Chronicle (45 Medals)',
    subtitleBn:
      'আন্তর্জাতিক মঞ্চে বাংলাদেশের বিজ্ঞানজয়: ২০১৫–২০২৫ সময়ে ১৫ সিলভার ও ৩০ ব্রোঞ্জসহ ৪৫ পদকের ইতিহাস',
    author: 'BdJSO Historical Desk',
    readTime: '4 min read',
    imageUrl: '/assets/bdjso/curated/curated-ijso-decade-tally-2015-2025.jpg',
    fallbackImage: '/assets/bdjso/media/ijso-2025-team.jpg',
    imageCaption:
      'Bangladesh delegation carrying the red-and-green flag on the IJSO stage.',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid037TAn7rkK6nvf8fUPjKGar1AVZRr6KeKo1mnaRyxf2otAVciztJQm3yiYApdrZ83Bl',
    excerpt:
      'From South Korea’s first Bronze in 2015 to a 6/6 medal sweep in Sochi 2025, trace Bangladesh’s 11-year climb to 45 (now 48) IJSO medals.',
    highlights: [
      '2015 Korea (1B) → 2016 Bali (3S, 3B) → 2017 Netherlands (1S, 3B) → 2018 Botswana (2S, 4B)',
      '2019 Qatar (4S, 2B) → 2021 Dubai (2S, 4B) → 2022 Bogota (4B) → 2023 Bangkok (3S, 3B)',
      '2025 Sochi (6/6 Bronze) brought the 2015–2025 total to 15 Silver + 30 Bronze = 45 medals',
    ],
    content: [
      '২০১৫ সালে দক্ষিণ কোরিয়ায় প্রথমবারের মতো IJSO-তে অংশগ্রহণ করে বাংলাদেশ দল এবং প্রথম আসরেই ১টি ব্রোঞ্জ পদক অর্জন করে। দ্বিতীয়বার ২০১৬ সালে ইন্দোনেশিয়ায় এসেই আসে বড় সাফল্য—৩টি সিলভার ও ৩টি ব্রোঞ্জ পদক।',
      'এরপর নেদারল্যান্ডস (১ সিলভার, ৩ ব্রোঞ্জ), বতসোয়ানা (২ সিলভার, ৪ ব্রোঞ্জ), কাতার (৪ সিলভার, ২ ব্রোঞ্জ), দুবাই ২০২১ (২ সিলভার, ৪ ব্রোঞ্জ), কলম্বিয়া ২০২২ (৪ ব্রোঞ্জ) ও থাইল্যান্ড ২০২৩ (৩ সিলভার, ৩ ব্রোঞ্জ)-এ ধারাবাহিক পদক জয়ের ইতিহাস রচিত হয়।',
      '২০২৫ সালে রাশিয়ার সোচিতে ২২তম IJSO-তে বাংলাদেশের ৬ সদস্যের প্রত্যেকেই ব্রোঞ্জ পদক জয় করে শতভাগ সাফল্য ধরে রাখে। ২০১৫ থেকে ২০২৫ পর্যন্ত মোট অর্জন দাঁড়ায় ১৫টি সিলভার ও ৩০টি ব্রোঞ্জসহ ৪৫টি পদক (যা ২০২৬ সালে ৪৮-এ উন্নীত হয়েছে)।',
    ],
  },
  {
    id: 'curated-apaio-2026-gold',
    topicId: 'ijso-global',
    date: '2026-06-27',
    dateLabel: 'June 27, 2026',
    year: '2026',
    title: 'Bangladesh AI Team Wins 3 Gold Medals at 1st Asia-Pacific AI Olympiad',
    subtitleBn:
      'প্রথম এশিয়া-প্যাসিফিক এআই অলিম্পিয়াডে বাংলাদেশের ৩টি স্বর্ণপদক অর্জন ও বিশ্ব র‍্যাংকিংয়ে ৪র্থ, ৫ম ও ৯ম স্থান',
    author: 'BdJSO & BdOSN Desk',
    readTime: '3 min read',
    imageUrl: '/assets/bdjso/curated/curated-apaio-2026-gold.jpg',
    fallbackImage: '/assets/bdjso/events/ijso-2026-announcement.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid02BtuVa9BVeQoLSswUjc7CPb4ba5Lmr8KhcjkRzF8JndAtyhwMkpiCouQihC6JNfYZl',
    excerpt:
      'In their debut Asia-Pacific AI Olympiad, Bangladeshi students swept 3 Gold Medals finishing 4th, 5th & 9th overall with mentorship from BDAIO, BdOSN & SPSB.',
    highlights: [
      'Gold Medalists: Labib Shahriar (4th), Md. Saiduzzaman Araf (5th) & Tridib Roy Arjo (9th)',
      'Joint science & computing mentorship by BdOSN, BDAIO, and SPSB',
      'Historic debut performance placing three Bangladeshis inside the Asia-Pacific Top 10',
    ],
    content: [
      'প্রথম এশিয়া-প্যাসিফিক এআই অলিম্পিয়াডে অংশ নিয়েই বাংলাদেশের তরুণ শিক্ষার্থীরা ৩টি স্বর্ণপদক অর্জন করে ইতিহাস সৃষ্টি করেছে।',
      'হোমনা আদর্শ উচ্চ বিদ্যালয়ের দশম শ্রেণির লাবিব শাহরিয়ার, মৌলভীবাজার সরকারি কলেজের একাদশ শ্রেণির মো: সাইদুজ্জামান আরাফ এবং নটর ডেম কলেজের একাদশ শ্রেণির শিক্ষার্থী ত্রিদিব রায় আর্য আন্তর্জাতিক এই আসরের চূড়ান্ত র‍্যাংকিংয়ে যথাক্রমে ৪র্থ, ৫ম ও ৯ম স্থান অধিকার করেন।',
      'Bangladesh Open Source Network (BdOSN), Bangladesh Artificial Intelligence Olympiad (BDAIO) এবং বাংলাদেশ বিজ্ঞান জনপ্রিয়করণ সমিতি (SPSB)-র সম্মিলিত মেন্টরশিপে এই ঐতিহাসিক সাফল্য অর্জিত হয়।',
    ],
  },
  {
    id: 'curated-farseem-bangla-academy-2026',
    topicId: 'ijso-global',
    date: '2026-02-23',
    dateLabel: 'February 23, 2026',
    year: '2026',
    title: 'Dr. Farseem Mannan Mohammady Receives Bangla Academy Literary Award in Science',
    subtitleBn:
      'বিজ্ঞানে অসামান্য অবদানের স্বীকৃতিতে বাংলা একাডেমি সাহিত্য পুরস্কারে ভূষিত ড. ফারসীম মান্নান মোহাম্মদী',
    author: 'BdJSO Community',
    readTime: '2 min read',
    imageUrl: '/assets/bdjso/curated/curated-farseem-bangla-academy-2026.jpg',
    fallbackImage: '/assets/bdjso/media/about-photo.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid02niXdDK8mpqF23AeuMJVErR71iH5ewXiqkpagjuSxz92pUusJd2wGSt5pbHsVTT6El',
    excerpt:
      'IJSO Bangladesh Country Coordinator & SPSB General Secretary Prof. Dr. Farseem Mannan Mohammady honored with the Bangla Academy Literary Award for science writing.',
    highlights: [
      'Recognized for decades of Bengali popular science literature and academic mentorship',
      'Leads Bangladesh’s IJSO delegation and BdJSO academic framework since 2015',
    ],
    content: [
      'বিজ্ঞানে অসামান্য অবদানের স্বীকৃতি হিসেবে বাংলা একাডেমি সাহিত্য পুরস্কার অর্জন করেছেন বাংলাদেশ প্রকৌশল বিশ্ববিদ্যালয়ের অধ্যাপক, বাংলাদেশ বিজ্ঞান জনপ্রিয়করণ সমিতি (SPSB)-এর সাধারণ সম্পাদক এবং বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াডের কান্ট্রি কোঅর্ডিনেটর ড. ফারসীম মান্নান মোহাম্মদী।',
      'বাংলাদেশে বিজ্ঞানচর্চা, বাংলায় মৌলিক বিজ্ঞান সাহিত্য রচনা এবং ২০১৫ সাল থেকে আন্তর্জাতিক জুনিয়র সায়েন্স অলিম্পিয়াডে বাংলাদেশের তরুণদের পথপ্রদর্শক হিসেবে তাঁর ভূমিকা বিজ্ঞানমনস্ক প্রজন্ম গঠনে নতুন উদ্দীপনা জোগাচ্ছে।',
    ],
  },
  {
    id: 'curated-ijso-2025-sochi-reception',
    topicId: 'ijso-global',
    date: '2025-12-13',
    dateLabel: 'December 13, 2025',
    year: '2025',
    title: '22nd IJSO 2025 Sochi, Russia: 6/6 Bronze Medal Sweep & Dhaka Reception',
    subtitleBn:
      '২২তম IJSO সোচি, রাশিয়ায় ৬ সদস্যের শতভাগ ব্রোঞ্জ জয় ও দেশে ফিরে সংবর্ধনা অনুষ্ঠান',
    author: 'SPSB Editorial Desk',
    readTime: '3 min read',
    imageUrl: '/assets/bdjso/curated/curated-ijso-2025-sochi-reception.jpg',
    fallbackImage: '/assets/bdjso/media/ijso-2025-team.jpg',
    imageCaption:
      '22nd IJSO 2025 Sochi team members, mentors, parents, and volunteers at the Dhaka reception.',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid034Y16ih2KDcyZvDEZwCY9aGaGzKSsFsyJkbhuhg5WESFWYMPPpyMjwFfEMsyhX7pal',
    excerpt:
      'Every single one of Bangladesh’s 6 delegates returned from Sochi, Russia (Nov 23 – Dec 2, 2025) with a Bronze Medal, celebrated with mentors and families.',
    highlights: [
      '6 students, 3 team leaders, and 1 observer represented Bangladesh among 24 participating nations',
      '100% medal efficiency — all 6 Bangladeshi students captured Bronze Medals',
    ],
    content: [
      '২২তম আন্তর্জাতিক জুনিয়র সায়েন্স অলিম্পিয়াড (IJSO 2025) রাশিয়ার সোচিতে ২৩ নভেম্বর থেকে ২ ডিসেম্বর ২০২৫ পর্যন্ত অনুষ্ঠিত হয়। বিশ্বমঞ্চের এই আসরে ২৪টি দেশের সাথে প্রতিযোগিতা করে বাংলাদেশের ৬ সদস্যের দলের ৬ জনই ব্রোঞ্জ পদক অর্জন করেন।',
      'দেশে ফেরার পর ১৩ ডিসেম্বর শিক্ষার্থী, মেন্টর, অভিভাবক এবং স্বেচ্ছাসেবকদের সম্মিলিত পরিশ্রমকে সম্মান জানাতে এক আন্তরিক সংবর্ধনা অনুষ্ঠানের আয়োজন করে এসপিএসবি ও বিডিজেএসও পরিবার।',
    ],
  },
  {
    id: 'curated-ijso-2023-bangkok-archive',
    topicId: 'ijso-global',
    date: '2023-12-09',
    dateLabel: 'December 9, 2023',
    year: '2023',
    title: '20th IJSO Bangkok, Thailand: 3 Silver & 3 Bronze Among 54 Nations',
    subtitleBn:
      'ব্যাংককে ২০তম আইজেএসও ২০২৩-এ ৫৪ দেশের সাথে লড়াই করে বাংলাদেশের ৩টি রৌপ্য ও ৩টি ব্রোঞ্জ পদক জয়',
    author: 'BdJSO 2023 Archive',
    readTime: '3 min read',
    imageUrl: '/assets/bdjso/curated/curated-ijso-2023-bangkok-archive.jpg',
    fallbackImage: '/assets/bdjso/media/team-group.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid066KbEjzFqxuXHZ98MGZJmHEPkmr8YuL1rN3zb8fiC2TiHtw1CELpR8QySmwpF6HKl',
    excerpt:
      'All six delegates struck medals in Bangkok during Victory Month December 2023 — 3 Silvers and 3 Bronzes after two months of intensive selection camp training.',
    highlights: [
      'Silver: Sirajus Salekin Sameen, Faez Ahmad & Monamee Zaman',
      'Bronze: Subhashish Halder, Taslima Tasnim Lamia & Sabil Islam',
      '6/6 medals across 54 competing nations in Bangkok, Thailand',
    ],
    content: [
      'ব্যাংককে অনুষ্ঠিত ২০তম আন্তর্জাতিক জুনিয়র সায়েন্স অলিম্পিয়াড (IJSO 2023)-এ বিজয়ের মাসে ৫৪টি দেশের সাথে প্রতিদ্বন্দ্বিতা করে বাংলাদেশ দল ৩টি রৌপ্য ও ৩টি ব্রোঞ্জ পদক অর্জন করে।',
      'রৌপ্যপদক জয় করেন কুমিল্লা ভিক্টোরিয়া সরকারি কলেজের সিরাজুস সালেকিন সামীন, রাজশাহী গভঃ ল্যাবরেটরী হাইস্কুলের ফায়েজ আহমদ এবং ভিকারুননিসা নূন স্কুল অ্যান্ড কলেজের মনামী জামান।',
      'ব্রোঞ্জপদক জয় করেন নটরডেম কলেজের শুভাশীষ হালদার, কুমিল্লা ভিক্টোরিয়ার তাসলিমা তাসনিম লামিয়া এবং ঢাকা রেসিডেনসিয়াল মডেল কলেজের সাবিল ইসলাম।',
    ],
  },
  {
    id: 'curated-ijso-2021-dubai-hybrid',
    topicId: 'ijso-global',
    date: '2021-12-21',
    dateLabel: 'December 21, 2021',
    year: '2021',
    title:
      'Behind the Scenes of Hybrid IJSO 2021 (Dubai): 2 Silvers, 4 Bronzes & Overnight Lab Building',
    subtitleBn:
      '১৮তম হাইব্রিড আইজেএসও দুবাই: ২ রৌপ্য ও ৪ ব্রোঞ্জ জয়ের পাশাপাশি ঢাকায় মধ্যরাতে ল্যাব ও সল্যুশন তৈরির গল্প',
    author: 'Prof. Dr. Farseem Mannan Mohammady',
    readTime: '4 min read',
    imageUrl: '/assets/bdjso/curated/curated-ijso-2021-dubai-hybrid.jpg',
    fallbackImage: '/assets/bdjso/media/team-group.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid0tG9s3PjDJfaGXxqHwRVaZhgjFWoAaZLf88LmRLrY52or8RHb8jhan2Jzf7PGVU7Fl',
    excerpt:
      'Inside the extraordinary 12-hour moderation meetings, 1-hour answer-script scans to Dubai, and overnight chemical solution prep that yielded 6/6 medals in 2021.',
    highlights: [
      'Silver: Muhtasin Al Qafi & S M Abdul Fattah | Bronze: Swadhin, Kazi Nadid, Amlan & Abdur Rahman',
      'Teams coordinated across 3 locations with international lab reagents sourced locally',
      'Maintained Bangladesh’s 100% medal streak across 365 global contestants',
    ],
    content: [
      'আরব আমিরাতের দুবাইয়ে হাইব্রিড পদ্ধতিতে ৩৬৫ জন শিক্ষার্থীর অংশগ্রহণে অনুষ্ঠিত ১৮তম আন্তর্জাতিক জুনিয়র সায়েন্স অলিম্পিয়াডে (IJSO 2021) বাংলাদেশ দল ২টি রৌপ্য ও ৪টি ব্রোঞ্জ পদক অর্জন করে।',
      'রৌপ্য পদক জয় করেন মুহতাসিন আল ক্বাফি (বরিশাল ক্যাডেট কলেজ) ও এস এম আবদুল ফাত্তাহ (খুলনা জিলা স্কুল)। ব্রোঞ্জ পদক লাভ করেন স্বাধীন রায় সানি, কাজী নাদিদ হোসেন, অম্লান দে অভীক ও আবদুর রহমান।',
      'দলনেতা ড. ফারসীম মান্নান মোহাম্মদী জানান, ৩টি ভিন্ন স্থান থেকে সমন্বয়, ১২–১৩ ঘণ্টার মডারেশন মিটিং, পরীক্ষা শেষে ১ ঘণ্টার মধ্যে খাতা স্ক্যান করে দুবাই পাঠানো এবং পরীক্ষার আগের রাতে আন্তর্জাতিক মানের কেমিক্যাল সল্যুশন ও নতুন ল্যাব সেটআপ তৈরি করে দলকে এই সাফল্যে পৌঁছে দেওয়া হয়।',
    ],
  },

  // =========================================================================
  // TOPIC 02: PREPARATION, SYLLABUS & PRACTICE
  // =========================================================================
  {
    id: 'curated-prep-2026-exam-format',
    topicId: 'prep-syllabus',
    date: '2026-08-18',
    dateLabel: 'August 18, 2026',
    year: '2026',
    featuredRank: 1,
    title: '12th BdJSO 2026 Official Exam Structure, Question Types & Time Allocation',
    subtitleBn:
      '১২তম বিডিজেএসও ২০২৬-এর পূর্ণাঙ্গ পরীক্ষা পদ্ধতি: প্রশ্নের ধরন, সিলেবাস ও ক্যাটাগরিভিত্তিক সময়বণ্টন',
    author: 'BdJSO Academic Board',
    readTime: '4 min read',
    imageUrl: '/assets/bdjso/curated/curated-prep-2026-exam-format.jpg',
    fallbackImage: '/assets/bdjso/events/glimpse-national-3.jpg',
    imageCaption:
      'Students solving integrated Physics, Chemistry & Biology Olympiad questions.',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid01ZeUybe1iVyJ3yfjeP1G4FgTSGTEDJf9ef2EBb3A55XCZqce19PNQJFoZ8zpkJ5l',
    excerpt:
      'Complete breakdown of Physics, Chemistry & Biology questions (4–5 per subject plus interdisciplinary problems), Preliminary vs. National formats, and duration rules.',
    highlights: [
      'Preliminary Round: 1h–1h 30m based on school textbooks + short/MCQ conceptual items',
      'National Round: 1h 30m–2h 30m following the full IJSO international syllabus',
      'Covers 4–5 problems per subject plus integrated Physics–Chemistry–Biology puzzles',
    ],
    content: [
      '১২তম বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াডে প্রশ্ন থাকে তিনটি বিষয়—পদার্থবিজ্ঞান, রসায়ন ও জীববিজ্ঞান থেকে। প্রতিটি বিষয় থেকে সাধারণত ৪–৫টি প্রশ্ন থাকে এবং অনেক সময় একাধিক বিষয় মিলিয়ে সমন্বিত প্রশ্নও করা হয়।',
      'অনলাইন বাছাই পর্বের মূল উৎস শিক্ষার্থীদের বিদ্যালয়ের পাঠ্যবই। প্রাইমারি ক্যাটাগরিতে বহু নির্বাচনী ও সংক্ষিপ্ত প্রশ্ন এবং অন্যান্য ক্যাটাগরিতে সংক্ষিপ্ত প্রশ্ন থাকে। জাতীয় পর্বের প্রশ্ন পুরোপুরি IJSO সিলেবাস অনুসরণ করে সংক্ষিপ্ত ও ব্যাখ্যামূলক ধাঁচে প্রণীত হয়।',
      'পরীক্ষার সময়কাল: অনলাইন বাছাই পর্বে ক্যাটাগরি অনুযায়ী ১ ঘণ্টা থেকে ১ ঘণ্টা ৩০ মিনিট এবং জাতীয় পর্বে ১ ঘণ্টা ৩০ মিনিট থেকে ২ ঘণ্টা ৩০ মিনিট। প্রস্তুতির মূল মন্ত্র—তথ্য মুখস্থ না করে নিজ শ্রেণির ও উপরের শ্রেণির বইয়ের ধারণা বুঝে প্রয়োগ করা।',
    ],
  },
  {
    id: 'curated-prep-booklist-guide',
    topicId: 'prep-syllabus',
    date: '2025-07-20',
    dateLabel: 'July 20, 2025',
    year: '2025',
    featuredRank: 2,
    title: 'Complete Category-Wise Booklist: From NCTB Science to Campbell & Young–Freedman',
    subtitleBn:
      'প্রাইমারি, জুনিয়র ও সেকেন্ডারি ক্যাটাগরির জন্য বিডিজেএসও-এর পূর্ণাঙ্গ প্রস্তুতি সহায়ক বইয়ের তালিকা',
    author: 'BdJSO Mentors & Alumni',
    readTime: '5 min read',
    imageUrl: '/assets/bdjso/curated/curated-prep-booklist-guide.jpg',
    fallbackImage: '/assets/bdjso/media/prep-hall.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid0eaJdzxvM9XutVdGW9NyvVSFXMYuT3xqW6hpHpt64fymyLF3HLGvkK59m2hZYBQ1Jl',
    excerpt:
      'Essential Bengali and international reference books curated for Primary (Classes 3–5), Junior (6–8), and Secondary (9–11) contestants.',
    highlights: [
      'Primary: NCTB Primary Science (3–5) & General Science (6–8)',
      'Junior: Physics 1st Part (Zafar Iqbal), জীববিজ্ঞানের যত জিজ্ঞাসা, রসায়নের মজা ও শত গল্প',
      'Secondary: Shahjahan Tapan, Young & Freedman, Raymond Chang, Gazi Azmal & Campbell Biology',
    ],
    content: [
      'প্রাইমারি ক্যাটাগরির (৩য়–৫ম শ্রেণি) প্রস্তুতির জন্য এনসিটিবি প্রাথমিক বিজ্ঞান (৩য়–৫ম) এবং সাধারণ বিজ্ঞান (৬ষ্ঠ–৮ম) পাঠ্যবইয়ের মৌলিক ধারণা আয়ত্ত করাই যথেষ্ট।',
      'জুনিয়র ক্যাটাগরির (৬ষ্ঠ–৮ম শ্রেণি) শিক্ষার্থীরা এনসিটিবি ৬ষ্ঠ–১০ম শ্রেণির বিজ্ঞান বইয়ের পাশাপাশি পড়তে পারে সৌমিত্র চক্রবর্তীর ‘জীববিজ্ঞানের যত জিজ্ঞাসা’ ও ‘জীবকোষ তা নয় যা তুমি ভাবছো’, মুহম্মদ জাফর ইকবালের ‘পদার্থবিজ্ঞানের প্রথম পাঠ’ ও ‘দেখা আলো না দেখা রূপ’, এবং প্রফেসর নিশীথ কুমার পালের ‘রসায়নের মজা মজার রসায়ন’।',
      'সেকেন্ডারি ক্যাটাগরির জন্য উচ্চ মাধ্যমিক পদার্থবিজ্ঞান (শাহজাহান তপন), রসায়ন (সঞ্জিত কুমার গুহ), প্রাণিবিজ্ঞান (গাজী আজমল) ও উদ্ভিদবিজ্ঞানের (আবুল হাসান) পাশাপাশি আন্তর্জাতিক স্তরের জন্য Young & Freedman, Halliday–Resnick–Krane, Ebbing–Gammon, Raymond Chang এবং Campbell Biology / Raven অনুসরণ করা হয়।',
    ],
  },
  {
    id: 'curated-prep-olympiad-mindset-ch2o',
    topicId: 'prep-syllabus',
    date: '2025-08-02',
    dateLabel: 'August 2, 2025',
    year: '2025',
    title: 'Textbook Exercises vs. Olympiad Problems: The Empirical Formula Mindset Shift',
    subtitleBn:
      'অনুশীলনীর মুখস্থ অঙ্ক নয়: CH₂O/CH/N₂O ও ৯৬ ইলেকট্রন সমস্যায় অলিম্পিয়াডের আসল চিন্তাভাবনা',
    author: 'BdJSO Academic Mentors',
    readTime: '4 min read',
    imageUrl: '/assets/bdjso/curated/curated-prep-olympiad-mindset-ch2o.jpg',
    fallbackImage: '/assets/bdjso/media/prep-hall.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid02ya1rGFnd7FADvoavjT1xuEK12zWtfFw37wSLXDfaajfejMvts46Yyi17JRnksWuml',
    excerpt:
      'Why Olympiad questions can never be memorized: solving a puzzle where a compound has 96 electrons and empirical formula CH₂O, CH, or N₂O using factor logic.',
    highlights: [
      'School exercises have one fixed recipe; Olympiad problems require synthesizing new paths',
      'Combines stoichiometry, electron–proton counting, and integer divisibility in one question',
      'Builds genuine scientific reasoning rather than rote formula plugging',
    ],
    content: [
      'স্কুল পরীক্ষার অনুশীলনীতে নির্দিষ্ট একটি নিয়মে উত্তর বের করা যায়—যেমন H₂SO₄-এর আণবিক ভর নির্ণয়। কিন্তু অলিম্পিয়াডের প্রশ্নে সমাধানের কোনো পূর্বনির্ধারিত ছক থাকে না; পরিচিত সূত্রকেই বুদ্ধি খাটিয়ে নতুনভাবে জোড়া লাগাতে হয়।',
      'উদাহরণ: একটি যৌগের স্থূল সংকেত CH₂O, CH অথবা N₂O। যৌগটির একটি অণুতে মোট ইলেকট্রন ৯৬টি হলে এর আণবিক সংকেত কী? এখানে কেবল স্থূল সংকেত জানলেই হবে না—প্রতিটি এককে ইলেকট্রন সংখ্যা গুনে ৯৬-এর উৎপাদক (factor) মিলিয়ে সঠিক অণুটি বের করতে হবে।',
      'এ কারণেই অলিম্পিয়াডের প্রতিটি প্রশ্ন শিক্ষার্থীদের নতুন পদ্ধতিতে ভাবতে ও যুক্তির ধাপগুলো নিজেই সাজাতে শেখায়।',
    ],
  },
  {
    id: 'curated-prep-qa-clinic-2026',
    topicId: 'prep-syllabus',
    date: '2026-08-22',
    dateLabel: 'August 22, 2026',
    year: '2026',
    title: 'BdJSO 2026 Official Q&A Clinic: Difficulty, Answer Keys & Category Rules',
    subtitleBn:
      'অনলাইন বাছাইয়ের আগে পরীক্ষার্থীদের প্রশ্নোত্তর (Q&A): উত্তরপত্র কেন দেওয়া হয় না ও কীভাবে চর্চা করবে',
    author: 'BdJSO Coordination Desk',
    readTime: '3 min read',
    imageUrl: '/assets/bdjso/curated/curated-prep-qa-clinic-2026.jpg',
    fallbackImage: '/assets/bdjso/events/reg-start-2026.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid023Rnf6k8zmeQPZxMa7BwnV8Mf3BaUAfdqTsVjDx2bavb52VQLFvYNo6PpBJK6GMefl',
    excerpt:
      'Answers to the most common student questions: why official answer sheets aren’t distributed, how difficulty scales per category, and mock test rules.',
    highlights: [
      'Questions emphasize understanding core concepts in new situations, not textbook recall',
      'Primary, Junior, and Secondary categories receive tailored question papers',
      'Online mock tests mirror exact login & timing flow prior to Preliminary selection',
    ],
    content: [
      '২০২৬ সালের অনলাইন বাছাই পর্বের আগে শিক্ষার্থীদের শত শত মন্তব্য থেকে সবচেয়ে গুরুত্বপূর্ণ প্রশ্নগুলো নিয়ে প্রকাশিত হয় ‘BdJSO 2026 Q&A উত্তর পর্ব’।',
      'অলিম্পিয়াডের প্রশ্ন কঠিন কেন—এর উত্তরে একাডেমিক টিম ব্যাখ্যা করে যে এখানে বই থেকে হুবহু প্রশ্ন না করে মৌলিক ধারণার নতুন পরিস্থিতিতে প্রয়োগ যাচাই করা হয়।',
      'আলাদাভাবে মুখস্থ করার জন্য সরাসরি উত্তরপত্র না দিয়ে শিক্ষার্থীদের নিজেদের চিন্তা, যুক্তি ও মেন্টরদের সংকেতের মাধ্যমে সমাধান খুঁজে বের করার অভ্যাস গড়ে তোলা হয়।',
    ],
  },
  {
    id: 'curated-prep-physics-foundation-2026',
    topicId: 'prep-syllabus',
    date: '2026-04-02',
    dateLabel: 'April 2, 2026',
    year: '2026',
    title: 'BdJSO Physics Foundation Camp 2026: 12 Sessions Led by IJSO Medalists',
    subtitleBn:
      '২০১৫–২০২৫ সালের IJSO পদকজয়ী মেন্টরদের তত্ত্বাবধানে ১২ সেশনের ‘বিডিজেএসও ফিজিক্স ফাউন্ডেশন ক্যাম্প ২০২৬’',
    author: 'BdJSO Foundation Camp Team',
    readTime: '3 min read',
    imageUrl: '/assets/bdjso/curated/curated-prep-physics-foundation-2026.jpg',
    fallbackImage: '/assets/bdjso/media/prep-hall.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid0uyKHCBPURZTiNmr2Lh6EbkB8SfnS7ZHB4AXzrmTiwTLjvZietxCqipQ6zd5nmX3rl',
    excerpt:
      'Junior (6–8) and Secondary (9–10) students trained across 12 live Physics sessions and an orientation dialog with Bangladeshi IJSO medalists.',
    highlights: [
      'Taught directly by former Bangladesh IJSO medalists (2015–2025 cohorts)',
      '6 tailored Physics sessions each for Junior and Secondary tracks plus Camp Test',
      'Top 3 scorers per category awarded science books alongside completion certificates',
    ],
    content: [
      '১২তম বিডিজেএসও ২০২৬-এর প্রস্তুতির ধারাবাহিক অংশ হিসেবে এপ্রিল মাসে আয়োজিত হয় ‘বিডিজেএসও ফিজিক্স ফাউন্ডেশন ক্যাম্প ২০২৬’। জুনিয়র (৬ষ্ঠ–৮ম) এবং সেকেন্ডারি (৯ম–১০ম) ক্যাটাগরির জন্য ৬টি করে মোট ১২টি বিষয়ভিত্তিক ক্লাস ও একটি ওরিয়েন্টেশন সেশন নেওয়া হয়।',
      'সেশনগুলো পরিচালনা করেন ২০১৫ থেকে ২০২৫ সাল পর্যন্ত আন্তর্জাতিক জুনিয়র সায়েন্স অলিম্পিয়াডে দেশের হয়ে পদকজয়ী প্রাক্তন অলিম্পিয়ান মেন্টররা।',
      '২৫ এপ্রিল অনুষ্ঠিত ক্যাম্প টেস্ট ও নিয়মিত অংশগ্রহণের মাধ্যমে প্রতি ক্যাটাগরির সেরা শিক্ষার্থীদের বিজ্ঞান বই পুরস্কার ও সনদপত্র প্রদান করা হয়।',
    ],
  },
  {
    id: 'curated-prep-matha-khatao-ep3',
    topicId: 'prep-syllabus',
    date: '2025-07-18',
    dateLabel: 'July 18, 2025',
    year: '2025',
    title: 'Matha Khatao Ep. 3: 6 Real Dhaka Regional Practice Problems Across All Categories',
    subtitleBn:
      'মাথা খাটাও (পর্ব ৩): ঢাকা আঞ্চলিক পর্বের প্রাইমারি, জুনিয়র ও সেকেন্ডারি ক্যাটাগরির ৬টি নমুনা সমস্যা',
    author: 'BdJSO Problem Archive',
    readTime: '4 min read',
    imageUrl: '/assets/bdjso/curated/curated-prep-matha-khatao-ep3.jpg',
    fallbackImage: '/assets/bdjso/media/prep-hall.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid02XQYMdRPHFYPaaQKMSuvcFCFMwuctDXC2zfXyUJxtFsiPAoJKTrJ2VGdDjCDrFJ77l',
    excerpt:
      'Test yourself with 6 real problems from the 2023 Dhaka Regional round — from hypothetical planetary vitamins and evaporation kinetics to hydrocarbon combustion & noble-gas balloons.',
    highlights: [
      'Primary: Hypothetical Vitamin logic & Bacterial vs. Viral (Interferon) diagnosis',
      'Junior: Molecular evaporation rate from a 0.05 mL droplet & Zebra–Oxpecker symbiosis',
      'Secondary: Hydrocarbon combustion empirical formula & Iron–H₂SO₄ helium balloon mass puzzle',
    ],
    content: [
      'প্রাইমারি ক্যাটাগরি (১) ‘স্বপ্নপুরি’ গ্রহের ৪ ধরনের ভিটামিন (ক-দৃষ্টিশক্তি, খ-পেশী, গ-চর্মরোগ, ঘ-স্ট্যামিনা) থেকে ঘুমের সমস্যার সাথে যুক্ত যুক্তিনির্ভর প্রশ্ন; (২) অ্যান্টিব্যাকটেরিয়াল ও ইন্টারফেরনের মধ্যে কোভিড-১৯ রোগীর জন্য সঠিক চিকিৎসা পরামর্শ নির্ণয়।',
      'জুনিয়র ক্যাটাগরি (১) ঘরের তাপমাত্রায় 1 g/mL ঘনত্বের 0.05 mL গোলকাকার পানির ফোঁটা এক ঘণ্টায় বাষ্পীভূত হলে প্রতি সেকেন্ডে তরল পৃষ্ঠ ত্যাগকারী অণুর সংখ্যা নির্ণয়; (২) জেব্রা ও অক্সপেকার পাখির পরস্পর উপকারী সম্পর্কের বাস্তুসংস্থানিক নাম (মিউচুয়ালিজম)।',
      'সেকেন্ডারি ক্যাটাগরি (১) 2.00 g হাইড্রোকার্বন পূর্ণ দহনে 6.76 g CO₂ উৎপন্ন হলে স্থূল সংকেত নির্ণয়; (২) স্পর্শ পদ্ধতিতে তৈরি এসিড ও রক্তের হিমোগ্লোবিনের ধাতু (লোহা) ব্যবহার করে বেলুনে ন্যূনতম 1.5 kg হিলিয়াম (ক্ষুদ্রতম নোবেল গ্যাস) রেখে উৎপন্ন হাইড্রোজেন গ্যাসের ৮০% কাজে লাগাতে কতটুকু অবিশুদ্ধ (৯৭−১ = ৯৬%) ধাতু লাগবে তা গণনা।',
    ],
  },
  {
    id: 'curated-prep-somashya-book-2022',
    topicId: 'prep-syllabus',
    date: '2022-03-02',
    dateLabel: 'March 2, 2022',
    year: '2022',
    title: 'Somashya o Somadhan Songket: Twin BdJSO Problem Books at Ekushey Book Fair',
    subtitleBn:
      'অমর একুশে বইমেলায় ‘জুনিয়র সায়েন্স অলিম্পিয়াড: সমস্যা ও সমাধান-সংকেত’ (আঞ্চলিক ও জাতীয় খণ্ড)',
    author: 'BdJSO Publications',
    readTime: '2 min read',
    imageUrl: '/assets/bdjso/curated/curated-prep-somashya-book-2022.png',
    fallbackImage: '/assets/bdjso/media/team-group.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid0SoxeEhLUhHo8jG3eb1E5iJWbUDoQfEMZqGgEMRdrHEY13cLQXggmxKiqZrjfFeixl',
    excerpt:
      'Edited by Farseem Mannan Mohammady and Munir Hasan with IJSO medalist contributors, these two companion volumes compile past Regional & National hints.',
    highlights: [
      'Two separate volumes covering BdJSO Regional Round and National Round problems',
      'Published by Anupam Prokashoni and compiled by former IJSO medalists & camp mentors',
    ],
    content: [
      'বিডিজেএসও প্রস্তুতি নেওয়া শিক্ষার্থীদের জন্য ড. ফারসীম মান্নান মোহাম্মদী ও মুনির হাসানের সম্পাদনায় প্রকাশিত হয়েছে ‘জুনিয়র সায়েন্স অলিম্পিয়াড সমস্যা ও সমাধান-সংকেত’ (আঞ্চলিক পর্ব ও জাতীয় পর্ব) বই যুগল।',
      'বই দুটিতে বিগত বছরগুলোর বিডিজেএসও প্রশ্ন এবং সেগুলো সমাধানের সরাসরি উত্তর নয়—বরং ভাবনার সংকেত ও দিকনির্দেশনা সংকলন করেছেন প্রাক্তন আইজেএসও পদকজয়ী ও মেন্টরবৃন্দ। অনুপম প্রকাশনীর মাধ্যমে বইমেলা ও রকমারিতে বই দুটি পাওয়া যায়।',
    ],
  },

  // =========================================================================
  // TOPIC 03: NATIONAL, REGIONAL & SCHOOL ROUNDS
  // =========================================================================
  {
    id: 'curated-nat-2026-iubat-finale',
    topicId: 'national-regional',
    date: '2026-08-28',
    dateLabel: 'August 28, 2026',
    year: '2026',
    featuredRank: 1,
    title: '12th BdJSO 2026 National Finale at IUBAT: 400 Finalists & 59 National Winners',
    subtitleBn:
      'উত্তরার IUBAT ক্যাম্পাসে ৪০০ শিক্ষার্থীর উৎসব ও ৫৯ জন জাতীয় বিজয়ী নিয়ে ১২তম বিডিজেএসও-এর পর্দা নামল',
    author: 'BdJSO National Organizing Desk',
    readTime: '3 min read',
    imageUrl: '/assets/bdjso/curated/curated-nat-2026-iubat-finale.jpg',
    fallbackImage: '/assets/bdjso/media/national-round-2.jpg',
    imageCaption:
      '12th BdJSO 2026 National Finale stage and award ceremony at IUBAT Campus, Uttara.',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid034pZ548RxMasa5Lk6TnxAmRSfpqFUiRR3ys98hg4M7cthLrSuAEYYcindU9hRedul',
    excerpt:
      'Selected from 12,000+ nationwide applicants, ~400 students gathered at IUBAT Dhaka for exams, science lectures, quiz, and awards naming 59 winners.',
    highlights: [
      'Hosted at IUBAT Campus, Uttara with 59 winners awarded across Primary, Junior & Secondary',
      'Featured science lectures, interactive Q&A with researchers, and cultural segments',
      'Winners advanced to the Aug 31 – Sep 2 National Camp for Sofia IJSO selection',
    ],
    content: [
      'রাজধানীর উত্তরায় ইন্টারন্যাশনাল ইউনিভার্সিটি অব বিজনেস অ্যাগ্রিকালচার অ্যান্ড টেকনোলজি (IUBAT) ক্যাম্পাসে দিনব্যাপী উৎসবমুখর পরিবেশে সফলভাবে অনুষ্ঠিত হলো ১২তম বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াড ২০২৬-এর জাতীয় পর্ব।',
      'সারা দেশের বাছাই পর্ব থেকে নির্বাচিত প্রায় ৪০০ শিক্ষার্থী অলিম্পিয়াড পরীক্ষা, বিজ্ঞান বক্তৃতা, কুইজ ও সাংস্কৃতিক আয়োজনে অংশ নেয়। তিনটি ক্যাটাগরিতে মোট ৫৯ জন শিক্ষার্থীকে জাতীয় বিজয়ী ঘোষণা করা হয়।',
      'বিজয়ীদের মধ্য থেকে বাছাইকৃতরা ৩১ আগস্ট থেকে ২ সেপ্টেম্বর জাতীয় ক্যাম্পে অংশ নিয়ে বুলগেরিয়ার সোফিয়ায় অনুষ্ঠেয় ২৩তম IJSO ২০২৬-এর ৬ সদস্যের দল গঠনের লড়াইয়ে অবতীর্ণ হন।',
    ],
  },
  {
    id: 'curated-nat-2026-national-camp-45',
    topicId: 'national-regional',
    date: '2026-08-31',
    dateLabel: 'August 31, 2026',
    year: '2026',
    title: '45 National Finalists Enter 12th BdJSO National Camp & Team Selection Test',
    subtitleBn:
      'জাতীয় পর্বের সেরা ৪৫ শিক্ষার্থী নিয়ে শুরু হলো বিডিজেএসও ন্যাশনাল ক্যাম্প ও টিম সিলেকশন প্রক্রিয়া',
    author: 'BdJSO Camp Academic Desk',
    readTime: '3 min read',
    imageUrl: '/assets/bdjso/curated/curated-nat-2026-national-camp-45.jpg',
    fallbackImage: '/assets/bdjso/events/national-iubat-banner.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid0U94bw1pTxmiy8K51YCg2QY5ixqQ3dKWfVkQ3xv3wUgtEHW2tsi3NgsVc1XnW78psl',
    excerpt:
      'Beyond raw exam scores, 45 finalists underwent holistic problem-solving classes, lab checks, and Team Selection Tests leading to Sofia.',
    highlights: [
      '45 top National Round performers invited for intensive Aug 31 – Sep 2 evaluation',
      'Holistic selection assessing analytical thinking, teamwork, and lab readiness',
    ],
    content: [
      '১২তম বিডিজেএসও ২০২৬-এর জাতীয় পর্ব থেকে বাছাইকৃত সেরা ৪৫ জন শিক্ষার্থীকে নিয়ে শুরু হয় BdJSO National Camp। ৩১ আগস্ট থেকে ২ সেপ্টেম্বর পর্যন্ত চলে নিবিড় ক্লাস, পরীক্ষা এবং ধারাবাহিক মূল্যায়ন।',
      'শুধু একক পরীক্ষার নম্বর নয়, সমস্যা সমাধানের গতিশীলতা, বিশ্লেষণী দক্ষতা ও দলীয় সমন্বয় যাচাই করেই পরবর্তীতে Team Selection Test-এর মাধ্যমে বুলগেরিয়ার সোফিয়াগামী ৬ সদস্যের চূড়ান্ত IJSO ২০২৬ দল নির্বাচিত হয়।',
    ],
  },
  {
    id: 'curated-school-2026-chunarughat',
    topicId: 'national-regional',
    date: '2026-08-13',
    dateLabel: 'August 13, 2026',
    year: '2026',
    title: 'First School Olympiad of 12th BdJSO 2026 Draws 300+ Students in Chunarughat',
    subtitleBn:
      'হবিগঞ্জের চুনারুঘাটে ৩ শতাধিক শিক্ষার্থীর অংশগ্রহণে ১২তম বিডিজেএসও ২০২৬-এর প্রথম স্কুল অলিম্পিয়াড',
    author: 'Seba Science Club & SPSB',
    readTime: '3 min read',
    imageUrl: '/assets/bdjso/curated/curated-school-2026-chunarughat.jpg',
    fallbackImage: '/assets/bdjso/media/school-chunarughat.jpg',
    imageCaption:
      'Students competing at Dakshina Charan Pilot High School in Chunarughat, Habiganj.',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid02x91sLEBuYhDLiMMWsc4i3kXjPwwGyHccpxkKLwYE6DJ4TivZr2CGTDpz17tnf5DKl',
    excerpt:
      'Hosted at Dakshina Charan Pilot High School with local partner Seba Science Club, over 300 Junior and Secondary students competed for direct Dhaka National tickets.',
    highlights: [
      '300+ students across Junior & Secondary categories in Habiganj district',
      'Top performers qualified directly for the Dhaka National Finale',
    ],
    content: [
      'হবিগঞ্জের চুনারুঘাটের দক্ষিণা চরণ পাইলট উচ্চ বিদ্যালয়ে অনুষ্ঠিত হয় ১২তম বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াড ২০২৬-এর প্রথম ‘স্কুল অলিম্পিয়াড’। স্থানীয় আয়োজক হিসেবে যুক্ত ছিল সেবা সায়েন্স ক্লাব, চুনারুঘাট।',
      'জুনিয়র ও সেকেন্ডারি ক্যাটাগরিতে তিন শতাধিক শিক্ষার্থী বিজ্ঞানভিত্তিক প্রশ্ন সমাধানের এই প্রতিযোগিতায় অংশ নেয়, যেখান থেকে সেরা শিক্ষার্থীরা সরাসরি ঢাকায় জাতীয় পর্বে অংশ নেওয়ার সুযোগ অর্জন করে।',
    ],
  },
  {
    id: 'curated-regional-2025-khulna',
    topicId: 'national-regional',
    date: '2025-08-09',
    dateLabel: 'August 9, 2025',
    year: '2025',
    title: 'Khulna Regional Finale at Khulna Zilla School: 61 Winners & University Professor Q&A',
    subtitleBn:
      'পর্দা নামল ১১তম বিডিজেএসও খুলনা আঞ্চলিক পর্বের: ৬১ বিজয়ী ও বিশ্ববিদ্যালয়ের অধ্যাপকদের সাথে প্রশ্নোত্তর',
    author: 'BdJSO Regional Desk',
    readTime: '3 min read',
    imageUrl: '/assets/bdjso/curated/curated-regional-2025-khulna.jpg',
    fallbackImage: '/assets/bdjso/media/school-olympiad.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid02kNfsZxc36MsdmDFTwo95TgxEyELVGa5zueQwg3r5Wn16vuWNSu9LpW3pF4BmDWk4l',
    excerpt:
      'Khulna Zilla School hosted 61 winners (12 Primary, 22 Junior, 27 Secondary) alongside lively science Q&A with BUET & Khulna University professors.',
    highlights: [
      '61 Winners: 12 Primary + 22 Junior + 27 Secondary advancing directly to Dhaka Nationals',
      'Interactive science Q&A led by Dr. Farseem Mannan (BUET), Dr. Didarul Islam & Dr. Tariqul Islam (KU)',
      'Attended by Khulna Deputy Commissioner Mohammad Saiful Islam',
    ],
    content: [
      'উৎসবমুখর পরিবেশে পর্দা নামে ১১তম বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াড ২০২৫-এর খুলনা আঞ্চলিক পর্বের।',
      'পরীক্ষার পাশাপাশি ‘প্রশ্নোত্তর পর্ব’-এ শিক্ষার্থীদের বিজ্ঞানবিষয়ক কৌতূহলের উত্তর দেন বুয়েটের অধ্যাপক ড. ফারসীম মান্নান মোহাম্মদী এবং খুলনা বিশ্ববিদ্যালয়ের অধ্যাপক ড. কাজী মো. দিদারুল ইসলাম ও ড. মো. তারিকুল ইসলাম।',
      'প্রাইমারিতে ১২, জুনিয়রে ২২ এবং সেকেন্ডারিতে ২৭ জনসহ মোট ৬১ জন বিজয়ী পদক ও সনদপত্র অর্জন করে সরাসরি জাতীয় পর্বে অংশগ্রহণের সুযোগ পায়।',
    ],
  },
  {
    id: 'curated-school-2025-barishal-rain',
    topicId: 'national-regional',
    date: '2025-08-04',
    dateLabel: 'August 4, 2025',
    year: '2025',
    title: '400 Students Defy Heavy Rain at Barishal Zilla School Olympiad',
    subtitleBn:
      'প্রবল বৃষ্টি উপেক্ষা করে বরিশাল জিলা স্কুলে ৪০০ শিক্ষার্থীর অংশগ্রহণে স্কুল অলিম্পিয়াড',
    author: 'BdJSO Field Team',
    readTime: '3 min read',
    imageUrl: '/assets/bdjso/curated/curated-school-2025-barishal-rain.jpg',
    fallbackImage: '/assets/bdjso/media/prep-hall.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid026MwKWW1sAfsrKTCvNtusGTt9mHzmvMVfCVvk2NmthEFataBRvLLJGJGtu3AGPJMRl',
    excerpt:
      'Despite relentless morning rain, ~400 students across 5 Barishal schools solved 12 Physics, Chemistry & Biology Olympiad questions in 75 minutes.',
    highlights: [
      'Participating schools included Barishal Zilla School, Govt Girls High, Halima Khatun & Kaunia Govt High',
      '13 Primary, 220 Junior, and 130+ Secondary examinees tackled 12 conceptual questions in 1h 15m',
    ],
    content: [
      'সকাল থেকে শুরু হওয়া প্রবল বৃষ্টিপাত সত্ত্বেও বরিশাল জিলা স্কুলে ১১তম বিডিজেএসও ২০২৫-এর প্রথম ‘স্কুল অলিম্পিয়াড’-এ অংশ নেয় প্রায় চার শতাধিক শিক্ষার্থী।',
      'বরিশালের ৫টি শিক্ষাপ্রতিষ্ঠানের প্রাইমারি, জুনিয়র ও সেকেন্ডারি ক্যাটাগরির শিক্ষার্থীরা ১ ঘণ্টা ১৫ মিনিটে পদার্থবিজ্ঞান, রসায়ন ও জীববিজ্ঞানের ১২টি মৌলিক প্রশ্নের সমাধান করে প্রমাণ করেছে—বিজ্ঞানচর্চা কখনো বিরূপ আবহাওয়ার কাছে হার মানে না।',
    ],
  },
  {
    id: 'curated-school-2023-lama-bandarban',
    topicId: 'national-regional',
    date: '2023-08-12',
    dateLabel: 'August 12, 2023',
    year: '2023',
    title:
      'Science in the Hills: 245 Pahari & Underprivileged Students Compete in Lama, Bandarban',
    subtitleBn:
      'বান্দরবানের লামার সরইয়ে ২২টি পাহাড়ি ক্ষুদ্র নৃগোষ্ঠী ও ২৪৫ শিক্ষার্থীর স্কুল অলিম্পিয়াড',
    author: 'BdJSO 2023 Hill Outreach',
    readTime: '2 min read',
    imageUrl: '/assets/bdjso/curated/curated-school-2023-lama-bandarban.jpg',
    fallbackImage: '/assets/bdjso/media/team-group.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid02GEXTZ66EcMS6VBU6LUwFQjvWfDmzwDb5eAHscBWD7ai2xXsjfLDuz3CdbXouyAE7l',
    excerpt:
      'Bringing BdJSO to 22 indigenous hill communities in Sarai Union, Lama (Bandarban), 245 students solved 12 Physics, Chemistry & Biology questions for National slots.',
    highlights: [
      '245 students representing 22 indigenous communities & rural Bangla families',
      'Hosted at Quantum Cosmo School (Boys & Girls) & Bodhichhara Public School',
      '12 conceptual science questions qualified top hill students for Dhaka Nationals',
    ],
    content: [
      '২২টি পাহাড়ি ক্ষুদ্র নৃগোষ্ঠী ও সুবিধাবঞ্চিত বাঙালি শিক্ষার্থীদের মাঝে জুনিয়র সায়েন্স অলিম্পিয়াডকে জনপ্রিয় করতে বান্দরবানের লামার সরই ইউনিয়নে অনুষ্ঠিত হয় ৯ম বিডিজেএসও-এর স্কুল অলিম্পিয়াড।',
      'কোয়ান্টাম কসমো স্কুল বালক শাখা, বধিছড়া পাবলিক স্কুল ও কোয়ান্টাম কসমো স্কুল বালিকা শাখার ২৪৫ জন শিক্ষার্থী পদার্থবিজ্ঞান, রসায়ন ও জীববিজ্ঞানের ১২টি প্রশ্ন সমাধান করে ঢাকায় জাতীয় পর্বের টিকিট অর্জন করে।',
    ],
  },

  // =========================================================================
  // TOPIC 04: SCIENCE LABS, BIOTECH & CAMPS
  // =========================================================================
  {
    id: 'curated-lab-2026-asi-school-of-life',
    topicId: 'labs-camps',
    date: '2026-10-08',
    dateLabel: 'October 8, 2026',
    year: '2026',
    featuredRank: 1,
    title:
      'ASI School of Life 2026: CRISPR, mRNA Vaccines, Bioremediation & DU Research Lab Visits',
    subtitleBn:
      'স্কুল অফ লাইফ ২০২৬: গাছের অদৃশ্য যোগাযোগ, CRISPR জিন এডিটিং, মাইক্রোবায়োম ও ঢাকা বিশ্ববিদ্যালয় ল্যাব পরিদর্শন',
    author: 'MASLab, SPSB & GNOBB',
    readTime: '4 min read',
    imageUrl: '/assets/bdjso/curated/curated-lab-2026-asi-school-of-life.jpg',
    fallbackImage: '/assets/bdjso/events/glimpse-camp-1.jpg',
    imageCaption:
      'Hands-on laboratory modules and research mentorship at Masudul Alam Science Laboratory (MassLab).',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid047DMm8VoLmWjmFa6Nan2vQ98jwQVor6s7gQPvEb8ibq1L9QBHrmDe678UUHz45FSl',
    excerpt:
      'Classes 6–12 explored plant communication, CRISPR gene editing, mRNA immunity, and bioremediation before top 25–30 campers entered DU research labs & MassLab.',
    highlights: [
      '5 frontier modules: Plant CRISPR, Gut Microbiome, mRNA Immunology, DNA Ethics & Soil Bioremediation',
      '25–30 top students selected for MassLab hands-on labs and 4 Dhaka University research lab tours',
      'Outstanding project ideas received direct research internship opportunities with professors',
    ],
    content: [
      'ষষ্ঠ থেকে দ্বাদশ শ্রেণির শিক্ষার্থীদের বইয়ের গণ্ডির বাইরের আধুনিক জীববিজ্ঞান হাতে-কলমে শেখাতে আয়োজিত হয় ‘ASI School of Life 2026’।',
      'পাঁচটি গভীর বিষয়বস্তু—গাছের অদৃশ্য যোগাযোগ ও CRISPR, Gut Microbiome ও প্যাথোজেন বিবর্তন, ইমিউনিটি ও mRNA ভ্যাকসিন প্রযুক্তি, DNA ও জিন এডিটিংয়ের নৈতিকতা এবং পরিবেশ দূষণ রোধে Soil Bioremediation নিয়ে অনলাইনে ক্লাস করেন দেশ-বিদেশের অধ্যাপকরা।',
      'মূল্যায়নের মাধ্যমে নির্বাচিত ২৫–৩০ জন শিক্ষার্থী MassLab-এ ব্যবহারিক ল্যাব ক্যাম্প এবং ঢাকা বিশ্ববিদ্যালয়ের চারটি গবেষণাগার পরিদর্শনের পাশাপাশি গবেষকদের সাথে ইন্টার্নশিপের সুযোগ লাভ করে।',
    ],
  },
  {
    id: 'curated-lab-2025-bioinformatics-school',
    topicId: 'labs-camps',
    date: '2025-11-29',
    dateLabel: 'November 29, 2025',
    year: '2025',
    featuredRank: 2,
    title: 'School of Bioinformatics 2025: From Mendel’s Genetics to Python Coding & DNA Sequencing',
    subtitleBn:
      'স্কুল অফ বায়োইনফরমেটিক্স ২০২৫: মেন্ডেলের জেনেটিক্স থেকে Python প্রোগ্রামিং ও জিনগত ডেটা বিশ্লেষণ',
    author: 'MASLab Bioinformatics Team',
    readTime: '3 min read',
    imageUrl: '/assets/bdjso/curated/curated-lab-2025-bioinformatics-school.jpg',
    fallbackImage: '/assets/bdjso/media/about-photo.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid02hiFLHPQiNqpDnc5joJexEYWUn1S92DhisUD7on4oDJjTBjaeeiRxBB1kftHd94fFl',
    excerpt:
      'An 8-day intensive bootcamp at MassLab merging Molecular Biology with Python programming—calculating Mendelian inheritance probabilities and analyzing real DNA sequences.',
    highlights: [
      'Junior (Classes 6–8) & Senior (Class 9 – University 2nd Year) cohorts at MassLab Dhaka',
      'Merged Mendelian genetics, DNA sequencing & BLAST tools with live Python coding exercises',
    ],
    content: [
      'জীববিজ্ঞান ও কম্পিউটার বিজ্ঞানের সমন্বয়ে ঢাকায় মাসুদুর রহমান—সরি, ধানমন্ডির মাকসুদুল আলম বিজ্ঞানাগারে (MASLab) ১১–২৩ ডিসেম্বর ২০২৫ অনুষ্ঠিত হয় ৮ দিনব্যাপী ‘School of Bioinformatics 2025’।',
      'কর্মশালায় জুনিয়র (৬ষ্ঠ–৮ম) ও সিনিয়র (৯ম থেকে বিশ্ববিদ্যালয় ২য় বর্ষ) শিক্ষার্থীরা মেন্ডেলের বংশগতির সূত্র শুধু কাগজে নয়—বরং পাইথন (Python) প্রোগ্রামিংয়ের মাধ্যমে জিনগত বৈশিষ্ট্যের সম্ভাবনা হিসাব ও বাস্তব DNA সিকোয়েন্স বিশ্লেষণ হাতে-কলমে শিখে নেয়।',
    ],
  },
  {
    id: 'curated-lab-2025-khelte-khelte-ep15',
    topicId: 'labs-camps',
    date: '2025-12-15',
    dateLabel: 'December 15, 2025',
    year: '2025',
    title: 'Khelte Khelte Biggan Ep. 15: Hands-On Titration, Onion Microscopy & Circuits at MassLab',
    subtitleBn:
      'খেলতে খেলতে বিজ্ঞান – ১৫তম পর্ব: স্ক্রু গজ, রক্তের গ্রুপ নির্ণয়, অম্ল-ক্ষার টাইট্রেশন ও মাইক্রোস্কোপি',
    author: 'MassLab Practical Instructors',
    readTime: '3 min read',
    imageUrl: '/assets/bdjso/curated/curated-lab-2025-khelte-khelte-ep15.jpg',
    fallbackImage: '/assets/bdjso/media/camp-photo.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid02AZhDvraqHjP2CG1GahKGmkjER8Vnq26oivkiYmvEX5jEnfeSca2sWFbSoVWzvoanl',
    excerpt:
      '6th–9th graders ran real IJSO-style practicals over 5 days: screw gauge & slide calipers precision, electric circuits, blood grouping, sphygmomanometer & plasmolysis.',
    highlights: [
      'Physics: Electric current & voltage circuits, Screw Gauge & Slide Calipers measurement',
      'Chemistry & Bio: Acid–base titration, solution prep, blood grouping & onion cell plasmolysis',
    ],
    content: [
      'বার্ষিক পরীক্ষার ছুটিতে ৬ষ্ঠ–৯ম শ্রেণির শিক্ষার্থীদের ল্যাবে বসে ব্যবহারিক বিজ্ঞান শেখার ৫ দিনের বিশেষ কর্মশালা ‘খেলতে খেলতে বিজ্ঞান – পর্ব ১৫’ অনুষ্ঠিত হয় ধানমন্ডির ম্যাসল্যাবে।',
      'শিক্ষার্থীরা হাতে-কলমে স্ক্রু গজ ও স্লাইড ক্যালিপার্সের মাপজোখ, তড়িৎ সার্কিট তৈরি, দ্রবণ প্রস্তুতি, অম্ল–ক্ষার টাইট্রেশন, রক্তের গ্রুপ নির্ণয়, স্ফিগমোম্যানোমিটার ও স্টেথোস্কোপের ব্যবহার এবং মাইক্রোস্কোপে পেঁয়াজ কোষ ও প্লাজমোলাইসিস পর্যবেক্ষণ করে।',
    ],
  },
  {
    id: 'curated-lab-2026-electronics-esp32',
    topicId: 'labs-camps',
    date: '2026-09-29',
    dateLabel: 'September 29, 2026',
    year: '2026',
    title: 'Electronics e Hatekhari: Kids Aged 8–12 Build ESP32 IoT Sensors & Bluetooth Automation',
    subtitleBn:
      '‘ইলেকট্রনিকস এ হাতেখড়ি’: ৮–১২ বছর বয়সীদের জন্য ESP32, LDR, DHT11 ও মোটর নিয়ে রোবোটিকস ক্যাম্প',
    author: 'MassLab Robotics Desk',
    readTime: '3 min read',
    imageUrl: '/assets/bdjso/curated/curated-lab-2026-electronics-esp32.jpg',
    fallbackImage: '/assets/bdjso/media/about-photo.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid02D5bhMcujbLP1sEqK5dzdu2icPyVq79tDtYgESRtLYtuxH4CbkB4bruBA2wtky8j7l',
    excerpt:
      'No prior robotics experience required — young learners coded ESP32 web servers, ultrasonic smart doors, gas MQ-5 alarms, and Bluetooth-controlled motors.',
    highlights: [
      'Segment 1: ESP32 Web Server, LDR Smart Streetlight, PWM DC/Servo Motors & Ultrasonic Doors',
      'Segment 2: DHT11 Temp/Humidity, MQ-5 Gas Sensor, I2C LCD Display & Wireless Bluetooth Automation',
    ],
    content: [
      '৮ থেকে ১২ বছর বয়সী শিশু-কিশোরদের কোনো পূর্ব অভিজ্ঞতা ছাড়াই হাতে-কলমে ইলেকট্রনিকস ও রোবোটিকসের জগতে প্রবেশের সুযোগ করে দেয় ‘ইলেকট্রনিকস এ হাতেখড়ি’ কর্মশালা।',
      'দুইটি সেগমেন্টে শিক্ষার্থীরা নিজের হাতে তৈরি করে ESP32 ওয়েব সার্ভার ও স্মার্ট হোম অটোমেশন, LDR সেন্সরের স্বয়ংক্রিয় স্ট্রিটলাইট, সার্ভো ও ডিসি মোটর কন্ট্রোল, আল্ট্রাসনিক স্মার্ট ডোর, DHT11 তাপমাত্রা-আর্দ্রতা সেন্সর এবং ব্লুটুথ অটোমেশন প্রজেক্ট।',
    ],
  },
  {
    id: 'curated-lab-2026-na-shekhanor-class',
    topicId: 'labs-camps',
    date: '2026-03-09',
    dateLabel: 'March 9, 2026',
    year: '2026',
    title: '‘Na Shekhanor Class’: Teaching Children to Ask Questions Like Young Scientists',
    subtitleBn:
      '‘না শেখানোর ক্লাস’: বড়দের উত্তর মুখস্থ নয়, নিজে প্রশ্ন করে ও যুক্তিতে খুঁজে পাওয়ার ৪ দিনের ব্যতিক্রমী ক্যাম্প',
    author: 'SPSB Pedagogy Lab',
    readTime: '3 min read',
    imageUrl: '/assets/bdjso/curated/curated-lab-2026-na-shekhanor-class.jpg',
    fallbackImage: '/assets/bdjso/events/lalkuthi-2026.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid0vkrdph7VZ5cHg19G5MjtTNVZC9jM7aKtqnHwo2hvpUuJBBFSTeu26SbZPdgmDbPJl',
    excerpt:
      'Inspired by how Euclid, Newton, and Einstein learned through inquiry, this 12-seat workshop helped Classes 3–7 discover patterns, puzzles, and live data.',
    highlights: [
      '5 inquiry pillars: Math Pattern Logic, Investigative Puzzles, Mini Experiments, Data Analysis & Group Debate',
      'Designed specifically for Classes 3–7 (ages 8–12) in intimate 12-student cohorts',
    ],
    content: [
      'শিশু-কিশোরদের জন্য অধিকাংশ আয়োজনে শেখানো হয় কীভাবে বড়দের জানা উত্তর মুখস্থ করতে হয়। কিন্তু আইনস্টাইন, নিউটন বা ইউক্লিড কীভাবে শিখেছিলেন? সেই প্রশ্নের উত্তর খুঁজতেই ১৪–১৭ মার্চ ম্যাসল্যাবে অনুষ্ঠিত হয় ব্যতিক্রমী ক্যাম্প ‘না শেখানোর ক্লাস’।',
      '৩য় থেকে ৭ম শ্রেণির মাত্র ১২ জন শিক্ষার্থী নিয়ে চার দিনের এই কর্মশালায় বাচ্চারা শুধু উত্তর না শিখে নিজেই প্রশ্ন করা, গণিতের প্যাটার্ন ও লজিক চ্যালেঞ্জ, অনুসন্ধানমূলক ধাঁধা, সহজ ডেটা সংগ্রহ এবং দলীয় যুক্তি-তর্কের মধ্য দিয়ে ছোট ছোট আবিষ্কারের আনন্দ পায়।',
    ],
  },
  {
    id: 'curated-lab-2026-dwijen-sharma-ramna',
    topicId: 'labs-camps',
    date: '2026-04-25',
    dateLabel: 'April 25, 2026',
    year: '2026',
    title: 'Dwijen Sharma Prokritipath at Ramna Park: Field Botany & Sapling Gifts for Young Naturalists',
    subtitleBn:
      'রমনা উদ্যানে ‘দ্বিজেন শর্মা প্রকৃতিপাঠ’: বৃক্ষ, পরাগায়ন ও পরিবেশ-বিজ্ঞান চিনে চারাগাছ হাতে ঘরে ফেরা',
    author: 'SPSB Nature & Ecology Wing',
    readTime: '3 min read',
    imageUrl: '/assets/bdjso/curated/curated-lab-2026-dwijen-sharma-ramna.jpg',
    fallbackImage: '/assets/bdjso/media/about-photo.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid03576P9LM8MZQHfKXm2vimDthp3ocBxQ9Ca4FfnBVk7LUGBu6WaZk4bN2DvNKr4QPil',
    excerpt:
      'Honoring naturalist Dwijen Sharma’s legacy, students studied soil–sunlight plant physiology hands-on in Ramna Park and left with saplings of their own.',
    highlights: [
      'Outdoor botany trail examining native trees, pollination ecology, and plant physiology',
      'Every participating student received a sapling to nurture nature at home',
    ],
    content: [
      'নিসর্গসখা দ্বিজেন শর্মার প্রকৃতিপ্রেম নতুন প্রজন্মের মাঝে ছড়িয়ে দিতে রমনা উদ্যানে আয়োজিত হয় ‘দ্বিজেন শর্মা প্রকৃতিপাঠ’।',
      'মাটি ও সূর্যের আলোর সাথে উদ্ভিদের শারীরবৃত্তীয় সম্পর্ক, পরাগায়ন ও বাস্তুসংস্থানের জটিল বিষয়গুলো শিশুরা বইয়ের পাতার বদলে সরাসরি গাছপালা পর্যবেক্ষণের মাধ্যমে বুঝে নেয় এবং শেষে প্রত্যেকের হাতে একটি করে চারাগাছ তুলে দেওয়া হয়।',
    ],
  },

  // =========================================================================
  // TOPIC 05: ASTRONOMY, WOMEN IN STEM & OUTREACH
  // =========================================================================
  {
    id: 'curated-outreach-2026-pahare-biggan-kaptai',
    topicId: 'outreach-special',
    date: '2026-11-14',
    dateLabel: 'November 14, 2026',
    year: '2026',
    featuredRank: 1,
    title: 'Pahare Biggan in Kaptai, Rangamati: Genetics, Robotics & Shows for 150+ Hill Students',
    subtitleBn:
      'রাঙামাটির কাপ্তাইয়ে ‘পাহাড়ে বিজ্ঞান’: পাহাড়ি, আদিবাসী ও চা-শ্রমিক পরিবারের ১৫০+ শিক্ষার্থীর বিজ্ঞান উৎসব',
    author: 'SPSB Inclusive Science Desk',
    readTime: '3 min read',
    imageUrl: '/assets/bdjso/curated/curated-outreach-2026-pahare-biggan-kaptai.jpg',
    fallbackImage: '/assets/bdjso/media/team-group.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid0238kXP8Q9wbdudySUYwv7EnpCiS8vakGbioc65ry2Xy1BLouyGEpG4RjAye28mjmBl',
    excerpt:
      'Over 150 students from indigenous hill and tea-worker families in Kaptai explored genes, robotics, quizzes, and live science demonstrations.',
    highlights: [
      'Hosted at Boroichhari Karnaphuli Nurul Huda Kaderi High School, Kaptai, Rangamati',
      'Sessions covered genetics, biotechnology, robotics, live experiments & quizzes',
    ],
    content: [
      '১৪ নভেম্বর রাঙামাটির কাপ্তাইয়ের বরইছড়ি কর্ণফুলী নুরুল হুদা কাদেরী উচ্চ বিদ্যালয়ে অনুষ্ঠিত হয় ‘পাহাড়ে বিজ্ঞান’ উৎসব।',
      'পাহাড়ি, আদিবাসী ও চা-শ্রমিক পরিবারের দেড় শতাধিক শিক্ষার্থীর অংশগ্রহণে দিনব্যাপী আয়োজনে ছিল জিন ও জীবপ্রযুক্তি, রোবটের বিস্ময়কর দুনিয়া, বিজ্ঞানের চোখধাঁধানো প্রদর্শনী ও কুইজ প্রতিযোগিতা।',
    ],
  },
  {
    id: 'curated-outreach-2026-thanchi-astronomy',
    topicId: 'outreach-special',
    date: '2026-10-10',
    dateLabel: 'October 10, 2026',
    year: '2026',
    featuredRank: 2,
    title: 'Taray Taray Khachito 2026: Hilltop Stargazing & Space Week in Thanchi & Mirinja Valley',
    subtitleBn:
      'বিশ্ব মহাকাশ সপ্তাহ ২০২৬: বান্দরবানের থানচি ও মিরিঞ্জা ভ্যালির পাহাড়চূড়ায় ‘তারায় তারায় খচিত’ ও আকাশ পর্যবেক্ষণ',
    author: 'SPSB Astronomy Wing',
    readTime: '2 min read',
    imageUrl: '/assets/bdjso/curated/curated-outreach-2026-thanchi-astronomy.jpg',
    fallbackImage: '/assets/bdjso/media/hero-main.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid0poRdStXSxofwcQX4ESBFqxw6L5DNwNWuD4ZavhdbV7UL1BAkKbWZwc6XmhHNY7DDl',
    excerpt:
      'To mark World Space Week 2026, over a hundred students in Thanchi & Mirinja Valley attended astronomy workshops and peered through telescopes on hilltops.',
    highlights: [
      'World Space Week 2026 outreach in remote Bandarban hill districts',
      'Collaborated with Durbīn, Chhut, BigganChinta & Thanchi Upazila Administration',
    ],
    content: [
      'বিশ্ব মহাকাশ সপ্তাহ ২০২৬ উপলক্ষে বান্দরবানের দুর্গম থানচি ও মিরিঞ্জা ভ্যালিতে আয়োজিত হয় ‘তারায় তারায় খচিত’।',
      'শতাধিক শিক্ষার্থীর অংশগ্রহণে দিনব্যাপী জ্যোতির্বিজ্ঞান কর্মশালা এবং রাতের আকাশে পাহাড়ের চূড়া থেকে সরাসরি টেলিস্কোপে স্কাই অবজারভেশনের মধ্য দিয়ে পাহাড়ের শিক্ষার্থীদের মাঝে মহাকাশচর্চার নতুন স্বপ্ন বোনা হয়।',
    ],
  },
  {
    id: 'curated-outreach-2026-day-of-light',
    topicId: 'outreach-special',
    date: '2026-05-16',
    dateLabel: 'May 16, 2026',
    year: '2026',
    title: 'International Day of Light 2026: 1,200 Students Nationwide & Dr. Mainul Hossain Lecture',
    subtitleBn:
      'আন্তর্জাতিক আলোক দিবস ২০২৬: ‘আলোর ঝিলিক’ প্রদর্শনী, ১,২০০ শিক্ষার্থী ও ঢাবির ড. মাইনুল হোসেনের বক্তৃতা',
    author: 'SPSB & BFF Light Week',
    readTime: '3 min read',
    imageUrl: '/assets/bdjso/curated/curated-outreach-2026-day-of-light.jpg',
    fallbackImage: '/assets/bdjso/events/glimpse-national-2.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid0VrmgzpFbj2mSmTmmCZwmTetsLfAcevrX17JEFg9ZkJVvPAcUQCuJoX91EQ6zcVZzl',
    excerpt:
      'Week-long optical science demonstrations and quizzes engaged ~1,200 students nationwide, closing with a keynote on photonics in medicine and SDGs.',
    highlights: [
      '1,200+ students engaged across Bangladesh through optics quizzes and "Alor Jhilik" demos',
      'Keynote by Dr. Mainul Hossain (EEE, Dhaka University) on photonics, pollution control & healthcare',
    ],
    content: [
      '১৬ মে আন্তর্জাতিক আলোক দিবস উপলক্ষে বাংলাদেশ বিজ্ঞান জনপ্রিয়করণ সমিতি ও বিএফএফ-এর সপ্তাহব্যাপী কর্মসূচিতে সারাদেশের প্রায় ১,২০০ শিক্ষার্থী ‘আলোর ঝিলিক’ প্রদর্শনী, কুইজ ও বিজ্ঞান বক্তৃতায় অংশগ্রহণ করে।',
      'সমাপনী বিজ্ঞান বক্তৃতায় ঢাকা বিশ্ববিদ্যালয়ের তড়িৎ ও ইলেকট্রনিক কৌশল বিভাগের সহযোগী অধ্যাপক ড. মাইনুল হোসেন টেকসই উন্নয়ন, দূষণ নিয়ন্ত্রণ এবং আধুনিক চিকিৎসাক্ষেত্রে আলোকবিজ্ঞানের প্রয়োগ তুলে ধরেন।',
    ],
  },
  {
    id: 'curated-outreach-2026-nobel-lecture-ctg',
    topicId: 'outreach-special',
    date: '2026-11-09',
    dateLabel: 'November 9, 2026',
    year: '2026',
    title: 'Nobel Science Lecture 2026 in Chattogram: Breaking Down the Year’s Breakthrough Research',
    subtitleBn:
      'চট্টগ্রামে ‘নোবেল বিজ্ঞান বক্তৃতা ২০২৬’: পদার্থ, রসায়ন ও চিকিৎসাবিজ্ঞানের নোবেলজয়ী গবেষণার গল্প',
    author: 'SPSB & CURHS Chattogram',
    readTime: '3 min read',
    imageUrl: '/assets/bdjso/curated/curated-outreach-2026-nobel-lecture-ctg.jpg',
    fallbackImage: '/assets/bdjso/events/rajshahi-2026.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid0c6UWr3wAV7qsTMPjPWnEgvc1efTfBMSqPftLaXUYKSPDNBiJHvvCuHmywctAPtqDl',
    excerpt:
      'Ahead of World Science Day, Theatre Institute Chattogram hosted researchers, poster presentations, and science quizzes unpacking the 2026 Nobel Prizes.',
    highlights: [
      'Co-organized with Chittagong University Research & Higher Study Society (CURHS)',
      'Covered 2026 Nobel discoveries across Medicine, Physics & Chemistry for school–university youth',
    ],
    content: [
      'বিশ্ব বিজ্ঞান দিবস উপলক্ষে চট্টগ্রামের থিয়েটার ইনস্টিটিউটে চিটাগং ইউনিভার্সিটি রিসার্চ অ্যান্ড হায়ার স্টাডি সোসাইটি (CURHS) ও এসপিএসবি-র অংশীদারিত্বে আয়োজিত হয় ‘নোবেল বিজ্ঞান বক্তৃতা ২০২৬’।',
      'বিভিন্ন বিশ্ববিদ্যালয়ের গবেষক ও শিক্ষাবিদরা ২০২৬ সালের চিকিৎসাবিজ্ঞান, পদার্থবিজ্ঞান ও রসায়নে নোবেলজয়ী আবিষ্কারগুলোর পেছনের গল্প ও বাস্তব প্রয়োগ শিক্ষার্থীদের সামনে সহজ ভাষায় তুলে ধরেন।',
    ],
  },
  {
    id: 'curated-outreach-2025-arrietty-robot',
    topicId: 'outreach-special',
    date: '2025-03-09',
    dateLabel: 'March 9, 2025',
    year: '2025',
    title: 'The 8-Year Marvel: Arrietty Islam Wins Gold & Silver Solo at World Robot Olympiad',
    subtitleBn:
      '৮ বছরের বিস্ময় আরিয়েত্তির বিশ্বজয়: বুসান আন্তর্জাতিক রোবট অলিম্পিয়াডে একা লড়ে স্বর্ণ ও রৌপ্য পদক',
    author: 'SPSB STEM Spotlight',
    readTime: '3 min read',
    imageUrl: '/assets/bdjso/curated/curated-outreach-2025-arrietty-robot.avif',
    fallbackImage: '/assets/bdjso/media/team-group.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid0vghwGzS4H5oDB7hc1XNrVnykpbPgMKXwEcuqi22XcH1ufcVAUSq1zFMkmEq6HAQLl',
    excerpt:
      'Competing solo against multi-member international squads in Busan, South Korea, 8-year-old Arrietty Islam won both Gold and Silver medals for Bangladesh.',
    highlights: [
      'Won Gold and Silver in Busan competing individually against team-based international rivals',
      'Started Scratch coding and voice-typing science stories at age 4 before mastering robotics',
    ],
    content: [
      'মাত্র ৮ বছর বয়সেই দক্ষিণ কোরিয়ার বুসানে অনুষ্ঠিত ইন্টারন্যাশনাল রোবট অলিম্পিয়াডের বিশ্বমঞ্চে যেখানে অন্যরা দলবদ্ধভাবে অংশ নেয়, সেখানে একাই লড়ে স্বর্ণ ও রৌপ্য পদক জয় করেছেন বাংলাদেশের আরিয়েত্তি ইসলাম।',
      '৪ বছর বয়সে ভয়েস টাইপিংয়ে গল্প লেখা, এরপর স্ক্র্যাচ প্রোগ্রামিংয়ে হাতেখড়ি এবং রোবট তৈরির মাধ্যমে তাঁর অসাধারণ STEM যাত্রা নতুন প্রজন্মের মেয়েদের জন্য অনুপ্রেরণার আলোকবর্তিকা হয়ে উঠেছে।',
    ],
  },
  {
    id: 'curated-outreach-2024-women-in-science',
    topicId: 'outreach-special',
    date: '2024-02-11',
    dateLabel: 'February 11, 2024',
    year: '2024',
    title: 'Girls Leading Science Olympiads: IJSO Female Medalists Mentor Students Worldwide',
    subtitleBn:
      'বিজ্ঞান অলিম্পিয়াডে মেয়েদের অর্জন: আন্তর্জাতিক নারী ও মেয়ে বিজ্ঞান দিবসে IJSO পদকজয়ী কন্যাদের অভিজ্ঞতা',
    author: 'SPSB Women in STEM',
    readTime: '3 min read',
    imageUrl: '/assets/bdjso/curated/curated-outreach-2024-women-in-science.jpg',
    fallbackImage: '/assets/bdjso/media/team-group.jpg',
    postUrl:
      'https://www.facebook.com/bdjso/posts/pfbid024NPkW5WJxL55Dm8CUub5Q5qMGxXWtQEBZ1fhK5T8QSeB49dcn9CD76ewmYPUrvgpl',
    excerpt:
      'To celebrate the International Day of Women and Girls in Science, female IJSO medalists now studying at Reed College and beyond guided school & college girls.',
    highlights: [
      'Featured 2017 IJSO medalist Rubaiyat Jalal Hridi (Reed College, USA) and fellow alumni',
      'Guided girls across Bangladesh on Math, Physics, and Junior Science Olympiad pathways & scholarships',
    ],
    content: [
      'বিজ্ঞানে নারী ও মেয়ে বিষয়ক আন্তর্জাতিক দিবস উপলক্ষে স্কুল-কলেজ পড়ুয়া মেয়েদের নিয়ে এসপিএসবি আয়োজন করে বিশেষ অনলাইন আড্ডা ‘বিজ্ঞান অলিম্পিয়াডে মেয়েদের অর্জন’।',
      '২০১৭ সালে আন্তর্জাতিক জুনিয়র সায়েন্স অলিম্পিয়াডে পদকজয়ী ও যুক্তরাষ্ট্রের রিড কলেজের শিক্ষার্থী রুবায়াত জালাল হৃদিসহ প্রাক্তন নারী অলিম্পিয়ানরা অংশগ্রহণকারী মেয়েদের অলিম্পিয়াড প্রস্তুতি এবং দেশ-বিদেশে উচ্চশিক্ষার সুযোগ নিয়ে সরাসরি দিকনির্দেশনা প্রদান করেন।',
    ],
  },
];
