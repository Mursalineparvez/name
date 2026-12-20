export type YearlyStageType =
  | 'National'
  | 'Regional'
  | 'School Olympiad'
  | 'Activation';

export interface YearlyTimelineEvent {
  date: string;
  title: string;
  detail: string;
}

export interface YearlyPhotoMoment {
  src: string;
  caption: string;
  figureCode: string;
}

export interface YearlyStageDispatch {
  id: string;
  year: string;
  edition: string;
  stage: YearlyStageType;
  stageBn: string;
  title: string;
  titleBn: string;
  dateLabel: string;
  venueOrScope: string;
  sourceLabel: string;
  sourceUrl: string;
  /** Genuine, non-repeating photograph strictly matching this exact year. */
  imageUrl?: string;
  fallbackImage?: string;
  excerpt: string;
  highlights: string[];
  fullStory: string[];
}

export interface BdjsoYearEditionArchive {
  year: string;
  editionNumber: string;
  editionBn: string;
  ijsoLink: string;
  ijsoOutcome: string;
  reachLabel: string;
  organizers: string;
  summary: string;
  timelineEvents: YearlyTimelineEvent[];
  featuredMoments?: YearlyPhotoMoment[];
  stages: YearlyStageDispatch[];
}

export const YEARLY_STAGE_ORDER: YearlyStageType[] = [
  'National',
  'Regional',
  'School Olympiad',
  'Activation',
];

export const BDJSO_YEARLY_ARCHIVES: BdjsoYearEditionArchive[] = [
  {
    year: '2026',
    editionNumber: '12th BdJSO',
    editionBn: '১২তম বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াড ২০২৬',
    ijsoLink: '23rd IJSO · Sofia, Bulgaria',
    ijsoOutcome: '6-Member Active Squad · Dec 2–9, 2026',
    reachLabel: '11,000+ Registrants · 64 Districts · 59 National Winners',
    organizers: 'SPSB & Bangladesh Freedom Foundation (BFF)',
    summary:
      'From August school drives in Chunarughat, Savar, Keraniganj, and Rajshahi to 11,000+ online preliminary competitors and 400+ finalists at IUBAT, the 12th BdJSO fielded two returning Sochi Bronze medalists alongside four new talents for the 23rd IJSO in Sofia.',
    timelineEvents: [
      {
        date: 'Aug 6',
        title: 'নিবন্ধন ও দ্বিভাষিক প্রিলিমিনারি ট্র্যাক উদ্বোধন',
        detail: 'online.bdjso.org-এ ৬৪ জেলার ১১,০০০+ শিক্ষার্থীর নিবন্ধন ও বাংলা-ইংরেজি ট্র্যাক চালু।',
      },
      {
        date: 'Aug 11–17',
        title: 'মাঠপর্যায়ের স্কুল অলিম্পিয়াড ও অ্যাক্টিভেশন',
        detail: 'লালকুঠি প্রাইমারি, চুনারুঘাট, সাভার GTFC, কেরানীগঞ্জ জিনজিরা ও রাজশাহী মডেল স্কুলে পরীক্ষা ও কর্মশালা।',
      },
      {
        date: 'Aug 22 & 28',
        title: 'অনলাইন প্রিলিমিনারি ও IUBAT জাতীয় উৎসব',
        detail: '৪০০+ ফাইনালিস্টের অংশগ্রহণে ৫৯ জন জাতীয় বিজয়ী; বিশেষ অতিথি ছিলেন জিনবিজ্ঞানী ড. আবেদ চৌধুরী।',
      },
      {
        date: 'Sep 15 & Nov 26',
        title: 'MassLab ক্যাম্প ও ২৩তম IJSO সোফিয়া দল ঘোষণা',
        detail: 'বিশ্বসাহিত্য কেন্দ্রে সংবাদ সম্মেলনে সোফিয়াগামী ৬ সদস্যের চূড়ান্ত বাংলাদেশ দল পরিচিতি।',
      },
    ],
    featuredMoments: [
      {
        src: '/assets/bdjso/events/glimpse-national-1.jpg',
        caption: 'IUBAT National Stage Award · Aug 28, 2026',
        figureCode: 'Fig. 12.1',
      },
      {
        src: '/assets/bdjso/media/ijso-2026-press.jpg',
        caption: 'Sofia Send-Off Press Conference · Nov 26, 2026',
        figureCode: 'Fig. 12.2',
      },
      {
        src: '/assets/bdjso/media/school-olympiad.jpg',
        caption: '12th BdJSO Registration Banner · Aug 2026',
        figureCode: 'Fig. 12.3',
      },
      {
        src: '/assets/bdjso/media/school-chunarughat.jpg',
        caption: 'Dakshina Charan Pilot School Round · Aug 13, 2026',
        figureCode: 'Fig. 12.4',
      },
    ],
    stages: [
      {
        id: 'y2026-national',
        year: '2026',
        edition: '12th BdJSO',
        stage: 'National',
        stageBn: 'জাতীয় পর্ব, ম্যাসল্যাব ক্যাম্প ও সংবাদ সম্মেলন',
        title: '59 National Winners Crowned & 23rd IJSO Sofia Squad Unveiled',
        titleBn: '৫৯ জন জাতীয় বিজয়ী ও বুলগেরিয়ার সোফিয়াগামী বাংলাদেশ দলের সংবাদ সম্মেলন',
        dateLabel: 'Aug 28 – Nov 26, 2026',
        venueOrScope: 'IUBAT Uttara, MassLab & Bishwo Shahitto Kendro',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso',
        imageUrl: '/assets/bdjso/events/ijso-2026-press-full.jpg',
        fallbackImage: '/assets/bdjso/events/ijso-2026-announcement.jpg',
        excerpt:
          'Champions Prothom Priyanshu Riddhi Roy, Marzana Manha, and Mahir Arib led 59 national winners into the Sept 15 MassLab wet-lab camp ahead of the Nov 26 Sofia send-off press conference.',
        highlights: [
          '59 National Winners honored across Primary, Junior, Secondary & Special tiers',
          'Wet-lab camp hosted at Maksudul Alam Science Laboratory (MassLab) from Sept 15',
          'Final 6-member Sofia squad presented Nov 26 at Bishwo Shahitto Kendro',
        ],
        fullStory: [
          'On August 28, 2026, the International University of Business Agriculture and Technology (IUBAT) campus in Uttara, Dhaka hosted the grand National Round of the 12th Bangladesh Junior Science Olympiad.',
          'Fifty-nine students earned national awards, led by Category Champions Prothom Priyanshu Riddhi Roy (Primary — BAF Shaheen College Chattogram), Marzana Manha (Junior — S.F.X. Green Herald), and Mahir Arib (Secondary — Dhaka Residential Model College).',
          'Following wet-lab training from September 15 at MassLab, the 6-member Team Bangladesh for the 23rd IJSO in Sofia, Bulgaria was introduced on November 26 at Bishwo Shahitto Kendro by Team Leader Dr. Farseem Mannan Mohammady.',
        ],
      },
      {
        id: 'y2026-regional',
        year: '2026',
        edition: '12th BdJSO',
        stage: 'Regional',
        stageBn: 'আঞ্চলিক সমন্বয় ও অনলাইন প্রাথমিক বাছাই',
        title: '11,000+ Students Across 8 Divisions in Aug 22 Online Preliminary',
        titleBn: '২২ আগস্ট অনলাইন প্রাথমিক বাছাই ও ৮ বিভাগীয় অঞ্চলে ১১,০০০+ নিবন্ধন',
        dateLabel: 'Aug 6 – Aug 22, 2026',
        venueOrScope: 'All 64 Districts · online.bdjso.org',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso',
        imageUrl: '/assets/bdjso/events/reg-start-2026.jpg',
        fallbackImage: '/assets/bdjso/media/ijso-2026-squad.jpg',
        excerpt:
          'Opening registration on August 6, eight regional volunteer grids connected Bangla, English-medium, and Madrasa learners for the simultaneous August 22 online preliminary round.',
        highlights: [
          'Unified Bangla & English preliminary slots launched via online.bdjso.org',
          '8 divisional coordination desks supported remote upazilas across 64 districts',
          'Selected ~400 top scorers into the Aug 28 IUBAT National Round',
        ],
        fullStory: [
          'Opening registration on August 6, 2026, BdJSO mobilized student coordinators across Dhaka, Chattogram, Rajshahi, Khulna, Barishal, Sylhet, Rangpur, and Mymensingh divisions.',
          'On August 22, more than 11,000 young learners sat the timed Preliminary Round on online.bdjso.org, advancing ~400 qualifiers to Dhaka.',
        ],
      },
      {
        id: 'y2026-school',
        year: '2026',
        edition: '12th BdJSO',
        stage: 'School Olympiad',
        stageBn: 'সাভার ও কেরানীগঞ্জ স্কুল অলিম্পিয়াড',
        title: 'Savar GTFC & Keraniganj Jinzira Pilot School Olympiads',
        titleBn: 'সাভার জিটিএফসি ও কেরানীগঞ্জ জিনজিরা পাইলট স্কুলে ১২তম বিডিজেএসও-এর স্কুল অলিম্পিয়াড',
        dateLabel: 'Aug 13 – Aug 14, 2026',
        venueOrScope: 'GTFC School & College (Savar) · Jinzira Pilot High School',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso',
        imageUrl: '/assets/bdjso/events/keraniganj-2026.jpg',
        fallbackImage: '/assets/bdjso/events/glimpse-national-1.jpg',
        excerpt:
          'Dedicated 2026 campus rounds brought printed Olympiad exam papers and fast-track National seats directly to schoolyards in Savar and Keraniganj.',
        highlights: [
          'In-campus Olympiad exams held at GTFC School & College (Savar) and Jinzira Pilot High School',
          'On-site conceptual review sessions helped first-time school entrants master reasoning',
          'Awarded direct National qualification passes to standout campus scorers',
        ],
        fullStory: [
          'To ensure talented suburban and peri-urban learners could qualify directly from their classrooms, the 2026 field squad ran live School Olympiads at Pir Mohammad & Jinzira Pilot High School (Keraniganj, Aug 13) and GTFC School & College (Savar, Aug 14).',
          'Students solved Physics, Chemistry, and Biology puzzles inside their own classrooms and reviewed tricky reasoning immediately afterward with SPSB trainers.',
        ],
      },
      {
        id: 'y2026-activation',
        year: '2026',
        edition: '12th BdJSO',
        stage: 'Activation',
        stageBn: 'রাজশাহী ও ঢাকা অ্যাক্টিভেশন কর্মশালা',
        title: 'Rajshahi Education Board Model & River View School Activations',
        titleBn: '১৭ আগস্ট রাজশাহী শিক্ষা বোর্ড মডেল ও রিভার ভিউ স্কুলে অ্যাক্টিভেশন কর্মশালা',
        dateLabel: 'Aug 11 – Aug 17, 2026',
        venueOrScope: 'Rajshahi Govt. Model School, River View & Lalkuthi Primary',
        sourceLabel: 'SPSBZone × BdJSO',
        sourceUrl: 'https://www.facebook.com/SPSBZone',
        imageUrl: '/assets/bdjso/events/rajshahi-2026.jpg',
        fallbackImage: '/assets/bdjso/events/chunarughat-2026.jpg',
        excerpt:
          'On August 17, twin Rajshahi classroom workshops plus Lalkuthi Primary’s Aug 11 drive equipped hundreds of Class 3–10 pupils with problem booklets and registration support.',
        highlights: [
          'Aug 17 Rajshahi workshops at Education Board Govt. Model & River View Schools',
          'Aug 11 Primary Activation sparked early inquiry among Class 3–5 learners',
          'Tabletop demos & online sign-up desks removed technical barriers for newcomers',
        ],
        fullStory: [
          'SPSBZone’s 2026 activation schedule kicked off with Primary students at Lalkuthi Primary School on August 11 before expanding to Rajshahi on August 17 with twin classroom workshops at Rajshahi Education Board Government Model School and River View Collectorate School.',
          'Each workshop blended interactive curiosity demonstrations with hands-on help completing online.bdjso.org profiles.',
        ],
      },
    ],
  },
  {
    year: '2025',
    editionNumber: '11th BdJSO',
    editionBn: '১১তম বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াড ২০২৫',
    ijsoLink: '22nd IJSO · Sochi (Sirius), Russia',
    ijsoOutcome: '6/6 Bronze Sweep · 45 Total Medals Milestone',
    reachLabel: '17,000+ Record National Reach · 40+ District Workshops',
    organizers: 'SPSB & Bangladesh Freedom Foundation (BFF)',
    summary:
      'A landmark year celebrating Bangladesh’s highest-ever 17,000+ student mobilization, 40+ district preparation drives across July, physical Regional rounds in Dhaka, Chattogram, Rangpur & Netrokona, a ~600-finalist National Round at IUBAT, and a 6/6 Bronze sweep in Sochi.',
    timelineEvents: [
      {
        date: 'Jul 16–31',
        title: '৪০+ জেলায় রেকর্ড প্রস্তুতি ক্যাম্পেইন',
        detail: 'কুড়িগ্রাম ও পঞ্চগড় থেকে ভোলা-বাগেরহাট পর্যন্ত ৪০+ জেলায় কর্মশালা; ১৭,০০০+ রেকর্ড নিবন্ধন।',
      },
      {
        date: 'Jul 30–Aug 30',
        title: 'স্কুল অলিম্পিয়াড ও ৪ শহর আঞ্চলিক উৎসব',
        detail: 'বাগেরহাট-মোংলা স্কুল রাউন্ড; উদয়ন (ঢাকা), রংপুর জিলা, নেত্রকোণা ও চট্টগ্রামে (৬২ বিজয়ী) আঞ্চলিক পরীক্ষা।',
      },
      {
        date: 'Sep 5 & Sep 7',
        title: 'IUBAT-এ ৬০০ ফাইনালিস্ট ও আপন উদ্যোগ ক্যাম্প',
        detail: '১১তম জাতীয় পর্ব শেষে প্রফেসর ফারসীম মান্নান মোহাম্মদীর তত্ত্বাবধানে জাতীয় ক্যাম্প শুরু।',
      },
      {
        date: 'Nov 23–Dec 13',
        title: 'রাশিয়ার সোচিতে ৬/৬ ব্রোঞ্জ জয় ও সংবর্ধনা',
        detail: '২২তম IJSO সিরিয়াস-সোচিতে শতভাগ পদক অর্জনে বাংলাদেশের মোট পদক দাঁড়ায় ৪৫-এ।',
      },
    ],
    featuredMoments: [
      {
        src: '/assets/bdjso/media/netrokona.jpg',
        caption: 'Netrokona Dutta High School Regional · Aug 29, 2025',
        figureCode: 'Fig. 11.1',
      },
      {
        src: '/assets/bdjso/media/ijso-2025-mentors.jpg',
        caption: '22nd IJSO Sirius Delegation Leaders · Nov 2025',
        figureCode: 'Fig. 11.2',
      },
      {
        src: '/assets/bdjso/media/ijso-2025-team.jpg',
        caption: '6/6 Sochi Bronze Medal Squad · Nov 2025',
        figureCode: 'Fig. 11.3',
      },
      {
        src: '/assets/bdjso/events/glimpse-national-3.jpg',
        caption: '11th National Exam Hall at IUBAT · Sep 5, 2025',
        figureCode: 'Fig. 11.4',
      },
    ],
    stages: [
      {
        id: 'y2025-national',
        year: '2025',
        edition: '11th BdJSO',
        stage: 'National',
        stageBn: 'আইইউবিএটি জাতীয় পর্ব, আপন উদ্যোগ ক্যাম্প ও সোচি বিশ্বমঞ্চ',
        title: '600 Finalists at IUBAT, Apon Udyog Camp & Sochi 6/6 Medal Sweep',
        titleBn: 'আইইউবিএটিতে ১১তম জাতীয় পর্ব, আপন উদ্যোগ ক্যাম্প ও সোচিতে ৬/৬ ব্রোঞ্জ জয়',
        dateLabel: 'Sep 5 – Dec 1, 2025',
        venueOrScope: 'IUBAT Uttara · Apon Udyog Foundation · Sirius, Russia',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso',
        imageUrl: '/assets/bdjso/events/glimpse-ijso-stage.jpg',
        fallbackImage: '/assets/bdjso/media/ijso-2025-mentors.jpg',
        excerpt:
          'Sept 5 saw ~600 regional champions compete at IUBAT before the Apon Udyog Camp prepared Abrar, Vihan, Ahnaf, Alif, Nashwan & Ruffa to win 6 Bronze medals in Sirius, Russia.',
        highlights: [
          'Sept 5 National Round hosted ~600 top qualifiers across IUBAT Uttara halls',
          'Sept 7–onward National Camp held at Apon Udyog Foundation under Prof. Farseem',
          'All 6 delegates won Bronze in Sirius (Nov 23 – Dec 1), hitting Bangladesh’s 45th medal',
        ],
        fullStory: [
          'On September 5, 2025, IUBAT welcomed nearly 600 regional and E-Olympiad champions for the 11th BdJSO National Round, launching directly into the National Camp at Apon Udyog Foundation starting September 7.',
          'At the 22nd IJSO in Sochi (Sirius), Russia (Nov 23 – Dec 1), all six Bangladeshi delegates—Abrar Jahin Pathan, Vihan Pal, Ahnaf Ahmed Sinan, H. M. Azizur Rahman Alif, Nashwan Haque Mahir, and Ruffa Noor Jariyah—earned Bronze medals, lifting Bangladesh’s cumulative tally to 45.',
        ],
      },
      {
        id: 'y2025-regional',
        year: '2025',
        edition: '11th BdJSO',
        stage: 'Regional',
        stageBn: 'ঢাকা, চট্টগ্রাম, রংপুর, নেত্রকোণা ও ই-অলিম্পিয়াড',
        title: 'Dhaka (Aug 23), Chattogram (Aug 30), Rangpur & Netrokona Regionals',
        titleBn: '২৩–৩০ আগস্ট ঢাকা (উদয়ন), চট্টগ্রাম (সিডিএ), রংপুর ও নেত্রকোণা আঞ্চলিক পর্ব',
        dateLabel: 'Aug 16 – Aug 30, 2025',
        venueOrScope: 'Udayan Dhaka, CDA Chattogram, Rangpur Zilla, Dutta Netrokona',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso',
        imageUrl: '/assets/bdjso/media/team-group.jpg',
        fallbackImage: '/assets/bdjso/media/netrokona.jpg',
        excerpt:
          'Following the Aug 16 E-Olympiad, packed regional rounds ran Aug 23 at Udayan School (Dhaka) & Rangpur Zilla School, Aug 29 at Netrokona, and Aug 30 at CDA School (Chattogram — 62 winners).',
        highlights: [
          'Aug 23 Regional Rounds held at Udayan Uchcha Madhyamik Bidyalaya & Rangpur Zilla School',
          'Aug 29 Netrokona Regional at Dutta High School selected northern regional winners',
          'Aug 30 Chattogram Regional at CDA Public School crowned 62 division winners (15P · 26J · 21S)',
        ],
        fullStory: [
          'The 2025 regional season kicked off online on August 16 with the E-Olympiad before moving into vibrant physical exam halls nationwide.',
          'On August 23, Dhaka (Udayan Uchcha Madhyamik Bidyalaya) and Rangpur (Rangpur Zilla School) hosted packed morning rounds; August 29–30 saw Netrokona (Dutta High School) and Chattogram (CDA Public School & College, honoring 62 winners alongside Prof. Adnan Mannan, Prof. Ujjal Kumar Deb & SPSB President Munir Hasan) complete the regional circuit.',
        ],
      },
      {
        id: 'y2025-school',
        year: '2025',
        edition: '11th BdJSO',
        stage: 'School Olympiad',
        stageBn: 'উদ্বোধন ও বাগেরহাট-মোংলা স্কুল অলিম্পিয়াড',
        title: '11th BdJSO School Inaugural, Bagerhat & Mongla School Olympiads',
        titleBn: '১১তম বিডিজেএসও-এর শুভ উদ্বোধন এবং বাগেরহাট ও মোংলায় স্কুল অলিম্পিয়াড',
        dateLabel: 'Jul 30 – Aug 13, 2025',
        venueOrScope: 'Badar Shamsu Bidyaniketan (Bagerhat) · Mongla & School Hubs',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso',
        imageUrl: '/assets/bdjso/media/about-photo.jpg',
        fallbackImage: '/assets/bdjso/events/glimpse-national-3.jpg',
        excerpt:
          'Festive balloon openings launched the 11th season alongside dedicated July 30–31 coastal School Olympiads in Bagerhat (Uddipon Badar Shamsu Bidyaniketan) and Mongla.',
        highlights: [
          'Jul 30 School Olympiad held at Uddipon Badar Shamsu Bidyaniketan, Bagerhat',
          'Jul 31 Mongla School Olympiad engaged coastal secondary students in hands-on science',
          'Festive school ribbon inaugurations inspired 2025’s record 17,000+ registration wave',
        ],
        fullStory: [
          'Launching the 11th BdJSO season with joyful schoolyard inaugurations, SPSB field volunteers ran coastal School Olympiads in Bagerhat (July 30) and Mongla (July 31).',
          'Local winners earned instant recognition and direct mentorship, contributing significantly to 2025’s all-time high 17,000+ participant reach.',
        ],
      },
      {
        id: 'y2025-activation',
        year: '2025',
        edition: '11th BdJSO',
        stage: 'Activation',
        stageBn: '৪০+ জেলায় জুলাই প্রস্তুতি কর্মশালা ও ক্যাম্পেইন',
        title: '40+ District Preparation Caravan (Jul 16–31) & Academic Workshops',
        titleBn: '১৬–৩১ জুলাই দেশের ৪০টিরও বেশি জেলায় প্রস্তুতি কর্মশালা ও নিবন্ধন কর্মসূচি',
        dateLabel: 'Jul 16 – Jul 31, 2025',
        venueOrScope: 'Manikganj to Panchagarh, Sunamganj, Bhola & Patuakhali',
        sourceLabel: 'SPSBZone × BdJSO',
        sourceUrl: 'https://www.facebook.com/SPSBZone',
        imageUrl: '/assets/bdjso/events/glimpse-camp-1.jpg',
        fallbackImage: '/assets/bdjso/media/ijso-2025-mentors.jpg',
        excerpt:
          'In two intense July weeks, SPSBZone & BdJSO teams covered 40+ districts—from Kurigram, Lalmonirhat, and Panchagarh to Bhola, Patuakhali, Habiganj, and Sunamganj.',
        highlights: [
          '40+ documented July preparation workshops & offline/online registration drives',
          'Delivered school invitation letters & interactive science Q&A clinics nationwide',
          'Powered Bangladesh’s highest single-year BdJSO turnout of 17,000+ entrants',
        ],
        fullStory: [
          'Between July 16 and July 31, 2025, SPSBZone and BdJSO pulled off Bangladesh’s widest grassroots activation tour—visiting Manikganj, Rajbari, Narsingdi, Kurigram, Meherpur, Bogura, Thakurgaon, Jhenaidah, Rangpur, Barishal, Patuakhali, Gopalganj, Sunamganj, Savar, Naogaon, Chuadanga, Feni, Noakhali, Narayanganj, Tangail, Kishoreganj, Joypurhat, Chapainawabganj, Shariatpur, Moulvibazar, Panchagarh, Pirojpur, Sirajganj, Lalmonirhat, Rajshahi, Pabna, Natore, Magura, Gaibandha, Kushtia, Habiganj, Mymensingh, Bhola, Brahmanbaria, Bagerhat, Chattogram, and Dinajpur.',
        ],
      },
    ],
  },
  {
    year: '2024',
    editionNumber: '10th BdJSO',
    editionBn: '১০ম বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াড ২০২৪',
    ijsoLink: '21st IJSO · Bucharest, Romania',
    ijsoOutcome: '6-Member Squad Selected (Visa Disruption)',
    reachLabel: '15,000+ Nationwide Contestants · 64 Districts',
    organizers: 'SPSB, BFF & Al-Arafah Islami Bank',
    summary:
      'Celebrating a decade of BdJSO, 2024 saw 15,000+ registrants compete across all four school categories. Adapting flexibly to national circumstances, SPSB conducted the decisive unified online round on September 13 and trained a full 6-member Bucharest team.',
    timelineEvents: [
      {
        date: 'May–Aug',
        title: '১০ বছর পূর্তি ফেসবুক লাইভ ও প্রস্তুতি ক্লিনিক',
        detail: 'বিজ্ঞানচিন্তা, কিশোর আলো ও SPSBZone-এর যৌথ লাইভে ২০১৫–২৩ প্রশ্ন বিশ্লেষণ ও ম্যাসল্যাব সেশন।',
      },
      {
        date: 'Aug–Sep',
        title: '১৫,০০০+ শিক্ষার্থীর ৬৪ জেলা ডিজিটাল সংযুক্তি',
        detail: 'পরিবর্তিত শিক্ষাসূচির মাঝেও online.bdjso.org সম্প্রসারণ করে দেশের সব জেলার অংশগ্রহণ নিশ্চিত।',
      },
      {
        date: 'Sep 13',
        title: 'একযোগে ১০ম বিডিজেএসও-এর সমন্বিত জাতীয় মূল্যায়ন',
        detail: 'শুক্রবার সকাল ১০টায় প্রাইমারি থেকে স্পেশাল চার ক্যাটাগরিতে একযোগে দেশব্যাপী জাতীয় পরীক্ষা।',
      },
      {
        date: 'Oct–Nov',
        title: 'আবাসিক ও MassLab ক্যাম্প ও বুখারেস্ট স্কোয়াড',
        detail: '২১তম IJSO রোমানিয়াগামী ৬ সদস্যের চূড়ান্ত প্রশিক্ষণ (ভিসা জটিলতায় যাত্রা স্থগিত হলেও ২০২৫ জয়ের ভিত্তি তৈরি)।',
      },
    ],
    stages: [
      {
        id: 'y2024-national',
        year: '2024',
        edition: '10th BdJSO',
        stage: 'National',
        stageBn: 'জাতীয় পর্ব (১৩ সেপ্টেম্বর) ও আইজেএসও নির্বাচনী ক্যাম্প',
        title: 'Unified Sept 13 National Selection & MassLab Residential Camp',
        titleBn: '১৩ সেপ্টেম্বর ১০ম বিডিজেএসও-এর জাতীয় মূল্যায়ন ও আবাসিক নির্বাচনী ক্যাম্প',
        dateLabel: 'Sep 13 – Nov 2024',
        venueOrScope: 'Unified National Assessment · Dhaka & MassLab Camp',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso/posts/pfbid0xuFGqXknyDs5SRAFTk5LH542GSzgryKkZ9a89GqjjnABqLSNm3ALDQUjhR34GjYel',
        imageUrl: '/assets/bdjso/stages/y2024-national.jpg',
        fallbackImage: '/assets/bdjso/media/team-group.jpg',
        excerpt:
          'Following the Friday, September 13 unified examination across Primary to Special tiers, top national winners completed full wet-lab & theory camps for the 21st IJSO in Bucharest, Romania.',
        highlights: [
          'Unified National examination held Sept 13, 2024 at 10:00 AM across all categories',
          'Full residential & wet-lab training camp delivered in Dhaka for camp finalists',
          'Resilience through external Schengen visa hurdle fueled 2025’s 6/6 Russia comeback',
        ],
        fullStory: [
          'To protect fairness amid rapidly shifting academic schedules in mid-2024, the 10th BdJSO consolidated its selection pathway into a nationwide online round held on Friday, September 13, 2024.',
          'Six finalists completed full experimental and theoretical preparation for the 21st IJSO in Bucharest, Romania, forging the determination that carried Bangladesh straight back onto the podium in 2025.',
        ],
      },
      {
        id: 'y2024-regional',
        year: '2024',
        edition: '10th BdJSO',
        stage: 'Regional',
        stageBn: '৬৪ জেলার সমন্বিত অনলাইন আঞ্চলিক বাছাই',
        title: '64-District Online Regional Screening Architecture',
        titleBn: '৬৪ জেলার শিক্ষার্থীদের জন্য সমন্বিত অনলাইন আঞ্চলিক বাছাই ব্যবস্থা',
        dateLabel: 'Aug – Sep 2024',
        venueOrScope: 'Nationwide 8-Division Digital Hub · online.bdjso.org',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso/posts/pfbid02ebWFjyKhvnBKpRwusL5czQVF278ikNPuCvnDujL6tHrZy2LMXkTypKXvvrw5VHoil',
        imageUrl: '/assets/bdjso/stages/y2024-regional.jpg',
        fallbackImage: '/assets/bdjso/media/team-group.jpg',
        excerpt:
          'Rather than excluding districts during mid-year disruptions, BdJSO scaled its server capacity so 15,000+ students across all 64 districts participated simultaneously.',
        highlights: [
          'Integrated regional registration seamlessly into online.bdjso.org',
          'Zero-fee participation preserved access across Bangla, English & Madrasa media',
          'Regional volunteer coordinators ran remote troubleshooting & mock practice drills',
        ],
        fullStory: [
          'When physical regional gatherings faced logistical uncertainty in mid-2024, SPSB’s technical wing upgraded online.bdjso.org to absorb over 15,000 registrations across every Bangladeshi district.',
        ],
      },
      {
        id: 'y2024-school',
        year: '2024',
        edition: '10th BdJSO',
        stage: 'School Olympiad',
        stageBn: 'স্কুল সায়েন্স ক্লাব ও প্রস্তুতিমূলক পরীক্ষা',
        title: 'BigganChinta & School Science Club Practice Tests',
        titleBn: 'বিজ্ঞানচিন্তা, কিশোর আলো ও স্কুল সায়েন্স ক্লাবে প্রস্তুতি পরীক্ষা ও প্রচারণা',
        dateLabel: 'Jun – Sep 2024',
        venueOrScope: 'Partner High Schools & Local Science Clubs',
        sourceLabel: 'SPSBZone × BdJSO',
        sourceUrl: 'https://www.facebook.com/bdjso/posts/pfbid02ZaMKBfCYtoe1BtevJWgT9WXjv7KqXtckWW18dd8EGTivwnGf3cDpf3Ptqb2kqpHel',
        imageUrl: '/assets/bdjso/stages/y2024-school.jpg',
        fallbackImage: '/assets/bdjso/media/team-group.jpg',
        excerpt:
          'School-based science clubs partnered with SPSB, BigganChinta, and Kishor Alo to circulate sample problem packs and rally Class 3–11 entrants nationwide.',
        highlights: [
          'Classroom-level sample problem sets circulated via teachers & club captains',
          'Online practice quizzes simulated BdJSO scoring before the September exam',
          'Balanced turnout from rural high schools, cadet colleges & urban campuses',
        ],
        fullStory: [
          'School science clubs collaborated closely with SPSBZone, BigganChinta, and Kishor Alo throughout mid-2024 to share 10th BdJSO notice boards and sample reasoning questions.',
        ],
      },
      {
        id: 'y2024-activation',
        year: '2024',
        edition: '10th BdJSO',
        stage: 'Activation',
        stageBn: '১০ বছর পূর্তি লাইভ ওরিয়েন্টেশন ও ম্যাসল্যাব',
        title: '10-Year Milestone Live Q&A & SPSBZone Science Activation',
        titleBn: 'বিডিজেএসও-এর ১০ বছর পূর্তি লাইভ ওরিয়েন্টেশন ও বিজ্ঞান কর্মশালা',
        dateLabel: 'May – Sep 2024',
        venueOrScope: 'SPSBZone Facebook Live · MassLab Dhaka',
        sourceLabel: 'facebook.com/SPSBZone',
        sourceUrl: 'https://www.facebook.com/bdjso/posts/pfbid026U42wrHFA7QX1EpJxjgYpU2nb2Xzn2tpXLeRRawg1JyNNCsyozWe8SE6neazU7vDl',
        imageUrl: '/assets/bdjso/stages/y2024-activation.jpg',
        fallbackImage: '/assets/bdjso/media/team-group.jpg',
        excerpt:
          'SPSB alumni medalists and BUET/DU mentors hosted interactive Facebook Live orientation clinics, syllabus breakdowns, and MassLab experiment showcases.',
        highlights: [
          'Facebook Live clinics unpacked 2015–2023 past BdJSO & IJSO questions',
          'MassLab weekend open-lab sessions reconnected students with experimental gear',
          'Bilingual registration helpdesk drove 15,000+ nationwide entries',
        ],
        fullStory: [
          'Marking a decade of BdJSO, SPSBZone turned Facebook Live into a nationwide interactive workshop led by past IJSO Silver and Bronze medalists.',
        ],
      },
    ],
  },
  {
    year: '2023',
    editionNumber: '9th BdJSO',
    editionBn: '৯ম বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াড ২০২৩',
    ijsoLink: '20th IJSO · Bangkok, Thailand',
    ijsoOutcome: '6/6 Sweep · 3 Silver, 3 Bronze (54 Nations)',
    reachLabel: 'National Science & Technology Complex · 64 Districts',
    organizers: 'SPSB, BFF & Al-Arafah Islami Bank',
    summary:
      'Featuring physical Regional Olympiads across the country and a packed National Round at Agargaon’s National Science & Technology Complex, the 9th BdJSO forged a formidable squad that swept 3 Silver and 3 Bronze medals against 54 countries in Bangkok.',
    timelineEvents: [
      {
        date: 'Jun–Aug',
        title: 'জিলা স্কুল, বালিকা বিদ্যালয় ও শিক্ষক ওরিয়েন্টেশন',
        detail: 'আঞ্চলিক স্কুল অলিম্পিয়াডে ছাত্রী অংশগ্রহণ বাড়াতে বিশেষ প্রচারণা ও SPSBZone কর্মশালা।',
      },
      {
        date: 'Aug–Sep',
        title: '৮ বিভাগে সরাসরি আঞ্চলিক উৎসব ও ই-অলিম্পিয়াড',
        detail: 'ঢাকা, চট্টগ্রাম, রাজশাহী, কুমিল্লা, খুলনাসহ দেশব্যাপী অফলাইন কেন্দ্রের পাশাপাশি ই-অলিম্পিয়াড।',
      },
      {
        date: 'Sep',
        title: 'আগারগাঁও বিজ্ঞান ও প্রযুক্তি কমপ্লেক্সে ৯ম জাতীয় পর্ব',
        detail: 'শত শত আঞ্চলিক বিজয়ীর অংশগ্রহণে জাতীয় পর্ব ও ম্যাসল্যাবে নির্বাচনী ক্যাম্প।',
      },
      {
        date: 'Dec 1–10',
        title: 'ব্যাংককে ২০তম IJSO-তে ৬/৬ পদক (৩ রৌপ্য + ৩ ব্রোঞ্জ)',
        detail: '৫৪ দেশের মাঝে ফাইজ, মানামী ও সামীনের রৌপ্য এবং শুভাশিস, তাসলিমা ও সাবিলের ব্রোঞ্জ জয়।',
      },
    ],
    stages: [
      {
        id: 'y2023-national',
        year: '2023',
        edition: '9th BdJSO',
        stage: 'National',
        stageBn: 'আগারগাঁও বিজ্ঞান কমপ্লেক্স জাতীয় পর্ব ও ব্যাংকক জয়',
        title: '9th National at Agargaon Science Complex & 6/6 Bangkok Sweep',
        titleBn: 'আগারগাঁও বিজ্ঞান কমপ্লেক্সে ৯ম জাতীয় পর্ব ও ব্যাংকক আইজেএসওতে ৬/৬ পদক জয়',
        dateLabel: 'Sep – Dec 10, 2023',
        venueOrScope: 'National Science & Technology Complex, Agargaon · Bangkok',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso/posts/pfbid02Bie5b6EgP39VsK6iymjC78HVrPbWRtP2MBYbvg5KZwoAsiFah7wBwvxGGakFusZGl',
        imageUrl: '/assets/bdjso/stages/y2023-national.jpg',
        fallbackImage: '/assets/bdjso/media/team-group.jpg',
        excerpt:
          'Held in September at Agargaon’s National Science & Technology Complex, the 9th National Round launched the team that captured 3 Silver & 3 Bronze medals in Bangkok against 54 nations.',
        highlights: [
          'National Round hosted at National Science & Technology Complex, Agargaon',
          'Silver: Faiz Ahmed (Rajshahi), Manami Zaman (Dhaka) & Sirazus Salekin Sameen (Cumilla)',
          'Bronze: Shubashish Halder, Taslima Tasnim Lamia & Sabil Islam (5th 6/6 sweep)',
        ],
        fullStory: [
          'In September 2023, hundreds of regional qualifiers competed at the National Science & Technology Complex in Agargaon, Dhaka.',
          'Competed at the 20th IJSO in Bangkok, Thailand (Dec 1–10, 2023) against 54 countries, capturing 3 Silver and 3 Bronze medals—every single Bangladeshi student standing on the podium.',
        ],
      },
      {
        id: 'y2023-regional',
        year: '2023',
        edition: '9th BdJSO',
        stage: 'Regional',
        stageBn: 'দেশব্যাপী বিভাগীয় আঞ্চলিক ও ই-অলিম্পিয়াড',
        title: 'Multi-Division Physical Regionals + Online E-Olympiad',
        titleBn: 'বিভাগীয় শহরগুলোতে সরাসরি আঞ্চলিক পর্ব ও অনলাইন ই-অলিম্পিয়াড',
        dateLabel: 'Aug – Sep 2023',
        venueOrScope: 'Dhaka, Ctg, Rajshahi, Khulna, Barishal, Sylhet, Rangpur & Mymensingh',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso/posts/pfbid02ubaiYdJAFDrvm8Rc59p4gi2zisM8EHYg2je54S4fZJB4tWUboajgvLYTcvoz6eCPl',
        imageUrl: '/assets/bdjso/stages/y2023-regional.jpg',
        fallbackImage: '/assets/bdjso/media/team-group.jpg',
        excerpt:
          '2023 saw the energetic return of full-scale regional festival venues nationwide, unlocking standout medalists from Rajshahi Govt. Lab, Cumilla Victoria, and Dhaka campuses.',
        highlights: [
          'Physical regional halls spanning Rajshahi, Cumilla, Chattogram, Khulna & Dhaka',
          'Parallel E-Olympiad track ensured access from distant districts',
          'Concept-driven papers rewarded analytical intuition across all 3 sciences',
        ],
        fullStory: [
          'With Bangkok medalists hailing from Rajshahi, Cumilla, and Dhaka, 2023’s combined physical + digital regional grid proved its strength across Bangladesh.',
        ],
      },
      {
        id: 'y2023-school',
        year: '2023',
        edition: '9th BdJSO',
        stage: 'School Olympiad',
        stageBn: 'জিলা স্কুল ও বালিকা বিদ্যালয়ে স্কুল অলিম্পিয়াড',
        title: 'District Zilla School & Girls’ High School Qualifiers',
        titleBn: 'দেশের বিভিন্ন জিলা স্কুল ও বালিকা বিদ্যালয়ে স্কুল অলিম্পিয়াড আয়োজন',
        dateLabel: 'Jul – Aug 2023',
        venueOrScope: '64-District Partner Schools & BigganChinta Clubs',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso/posts/pfbid05U4fah4BTsprvt76CkPMuUwPMtdJoeeyT7VjimaDzKTTXbHSfNyZhdvkfm7mJZ32l',
        imageUrl: '/assets/bdjso/stages/y2023-school.jpg',
        fallbackImage: '/assets/bdjso/media/team-group.jpg',
        excerpt:
          'Targeted School Olympiads encouraged stronger female participation—culminating in two female IJSO medalists (Silver & Bronze) in Bangkok.',
        highlights: [
          'Dedicated pre-regional School Olympiads across urban & district schools',
          'Girls’ school outreach contributed directly to Manami (Silver) & Taslima (Bronze)',
          'Student mentor Q&A circles followed every campus mock exam',
        ],
        fullStory: [
          'District visits across Girls’ High Schools and Zilla Schools mid-2023 broadened female and regional STEM participation ahead of the Bangkok Olympiad.',
        ],
      },
      {
        id: 'y2023-activation',
        year: '2023',
        edition: '9th BdJSO',
        stage: 'Activation',
        stageBn: 'এসপিএসবিজোন কর্মশালা ও শিক্ষক ওরিয়েন্টেশন',
        title: 'SPSBZone Inquiry Workshops & Teacher Orientation Drives',
        titleBn: 'এসপিএসবিজোন বিজ্ঞান কর্মশালা, শিক্ষক ওরিয়েন্টেশন ও নিবন্ধন প্রচারণা',
        dateLabel: 'Jun – Aug 2023',
        venueOrScope: 'SPSBZone Field Teams · MassLab & District Auditoriums',
        sourceLabel: 'facebook.com/SPSBZone',
        sourceUrl: 'https://www.facebook.com/bdjso/posts/pfbid0ksqBgXf8EkjM6i9XzUmFgbEkaui4AeSxxCYotCAVKsox63KkVMDXc9EV8s4dDeD4l',
        imageUrl: '/assets/bdjso/stages/y2023-activation.jpg',
        fallbackImage: '/assets/bdjso/media/team-group.jpg',
        excerpt:
          'Through SPSBZone’s Kudrat-e-Khuda & Meghnad Saha workshops, teachers and students practiced "Why & How" problem-solving and wet-lab methodology.',
        highlights: [
          'Teacher Orientation clinics helped local educators nurture Olympiad problem-solvers',
          'Hands-on experimental workshops bridged theory textbooks with real lab instrumentation',
          'Circulated updated Somossa o Somadhan Songket study volumes nationwide',
        ],
        fullStory: [
          'SPSBZone’s 2023 workshops integrated Children’s Science Congress experimental thinking directly with BdJSO problem solving for both students and educators.',
        ],
      },
    ],
  },
  {
    year: '2022',
    editionNumber: '8th BdJSO',
    editionBn: '৮ম বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াড ২০২২',
    ijsoLink: '19th IJSO · Bogotá, Colombia',
    ijsoOutcome: '4 Bronze Medals · Post-Pandemic Return',
    reachLabel: 'Post-COVID In-Person Revival · IUBAT National Round',
    organizers: 'SPSB, BFF & Al-Arafah Islami Bank',
    summary:
      'Marking Bangladesh’s joyful return to full in-person Olympiads after two COVID-19 online seasons, the 8th BdJSO brought students back together at regional centers and IUBAT Dhaka before flying to Bogotá, Colombia for 4 Bronze medals.',
    timelineEvents: [
      {
        date: 'Jun–Aug',
        title: '“ব্যাক টু ল্যাব” ক্যাম্পেইনে ম্যাসল্যাব পুনরুজ্জীবন',
        detail: 'দুই বছর পর ম্যাসল্যাব ও জেলা বিজ্ঞান ক্লাবগুলোতে সরাসরি টাইট্রেশন, অপটিক্স ও অনুবীক্ষণ অনুশীলন।',
      },
      {
        date: 'Jul–Sep',
        title: 'হাইব্রিড আঞ্চলিক পর্ব ও খুলনা-কুমিল্লার দাপট',
        detail: 'অফলাইন বিভাগীয় কেন্দ্র ও online.bdjso.org মিলিয়ে জেলা শহরগুলোতে সরাসরি স্কুল মিনি-অলিম্পিয়াড।',
      },
      {
        date: 'Sep',
        title: 'উত্তরার IUBAT-এ সরাসরি ৮ম জাতীয় পর্বে প্রত্যাবর্তন',
        detail: '২০১৯-এর পর প্রথম সরাসরি জাতীয় উৎসব ও আবাসিক টিম সিলেকশন ক্যাম্প।',
      },
      {
        date: 'Dec 2–12',
        title: 'কলম্বিয়ার বোগোতায় ১৯তম IJSO-তে ৪টি ব্রোঞ্জ পদক',
        detail: 'আজমাঈন আদিব, নাফিস নূর তাসীন, কাজী নাদিদ ও এস এম আব্দুল ফাত্তাহর ব্রোঞ্জ অর্জন।',
      },
    ],
    stages: [
      {
        id: 'y2022-national',
        year: '2022',
        edition: '8th BdJSO',
        stage: 'National',
        stageBn: 'আইইউবিএটিতে সরাসরি জাতীয় পর্ব ও কলম্বিয়া জয়',
        title: 'In-Person National Return at IUBAT & 19th IJSO in Bogotá',
        titleBn: 'আইইউবিএটিতে সরাসরি জাতীয় পর্বে প্রত্যাবর্তন ও কলম্বিয়ায় ৪ ব্রোঞ্জ জয়',
        dateLabel: 'Sep – Dec 12, 2022',
        venueOrScope: 'IUBAT Campus, Uttara, Dhaka · Bogotá, Colombia',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso/posts/pfbid02ESfeWMLZjNHefAJyHi9z9a4q1q7qj7rCmHZyynA7C5gHor5R89mPUkH6nTAKpVmMl',
        imageUrl: '/assets/bdjso/stages/y2022-national.jpg',
        fallbackImage: '/assets/bdjso/media/team-group.jpg',
        excerpt:
          'After two virtual years, finalists reunited in person at IUBAT for the 8th National Round, selecting the 6-student team that earned 4 Bronze medals in Bogotá, Colombia.',
        highlights: [
          'First post-pandemic in-person National Round hosted at IUBAT, Uttara',
          'Azmaeen Adib, Nafis Noor Taseen, Kazi Nadid Hossain & S. M. Abdul Fattah won Bronze',
          'Serazus Salekin Sameen gained vital Bogotá experience ahead of his 2023 Silver',
        ],
        fullStory: [
          'In 2022, national finalists returned to IUBAT in Uttara, Dhaka for Bangladesh’s first in-person BdJSO National Round since 2019.',
          'The National Camp rebuilt hands-on teamwork skills before the squad flew across the globe to Bogotá, Colombia (Dec 2–12), earning 4 Bronze medals.',
        ],
      },
      {
        id: 'y2022-regional',
        year: '2022',
        edition: '8th BdJSO',
        stage: 'Regional',
        stageBn: 'হাইব্রিড ও বিভাগীয় আঞ্চলিক পুনর্মিলন',
        title: 'Hybrid In-Person & Online Regional Revival Across Divisions',
        titleBn: 'সরাসরি ও অনলাইন সমন্বয়ে দেশের আঞ্চলিক কেন্দ্রগুলোতে পুনর্মিলন',
        dateLabel: 'Aug – Sep 2022',
        venueOrScope: 'Divisional Regional Hubs & online.bdjso.org',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso/posts/pfbid0GVGdhfsyNRZiZRuKEEeNyALGe8SVxv6UHwvt6NGjG4rs8jhnnneKX7a3kqAKwZiNl',
        imageUrl: '/assets/bdjso/stages/y2022-regional.jpg',
        fallbackImage: '/assets/bdjso/media/team-group.jpg',
        excerpt:
          'BdJSO paired newly reopened divisional regional centers with online.bdjso.org access so students recovering from school closures could re-enter competition smoothly.',
        highlights: [
          'In-person regional exams resumed alongside the digital E-Olympiad channel',
          'Khulna Zilla School, Cumilla Zilla School & Dhaka centers posted top qualifiers',
          'Bridged pandemic learning gaps through progressive category ladders',
        ],
        fullStory: [
          'Keeping both in-person regional centers and online.bdjso.org active in 2022 allowed students across every district to reconnect comfortably with science competitions.',
        ],
      },
      {
        id: 'y2022-school',
        year: '2022',
        edition: '8th BdJSO',
        stage: 'School Olympiad',
        stageBn: 'স্কুল খোলার পর সরাসরি স্কুল অলিম্পিয়াড',
        title: 'Classroom Reopening School Olympiad Series',
        titleBn: 'স্কুল খোলার পর শ্রেণীকক্ষে সরাসরি জুনিয়র সায়েন্স স্কুল অলিম্পিয়াড',
        dateLabel: 'Jul – Aug 2022',
        venueOrScope: 'Partner High Schools Across District Towns',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso/posts/pfbid02m8ntDqWz9vuDZUBxCDzMAmsdK6pv1YA6sQ1vXsLUCRvRBmGTPasQcvtkmApNUN34l',
        imageUrl: '/assets/bdjso/stages/y2022-school.jpg',
        fallbackImage: '/assets/bdjso/media/team-group.jpg',
        excerpt:
          'As schools reopened nationwide in 2022, SPSB alumni visited classrooms to host brisk mini-olympiads and spark post-lockdown curiosity.',
        highlights: [
          'Revived on-campus printed exams & science club notice-board drives',
          'Mentored Classes 6–9 cohorts taking their first live school science exam',
          'Connected promising school scorers with regional camp trainers',
        ],
        fullStory: [
          'Mid-2022 campus visits gave pandemic-era middle schoolers their very first experience sitting an in-person Olympiad examination.',
        ],
      },
      {
        id: 'y2022-activation',
        year: '2022',
        edition: '8th BdJSO',
        stage: 'Activation',
        stageBn: '‘ব্যাক টু ল্যাব’ ম্যাসল্যাব ও জেলা কর্মশালা',
        title: '“Back to Lab” SPSBZone Activation & MassLab Revival',
        titleBn: '‘ব্যাক টু ল্যাব’ স্লোগানে ম্যাসল্যাব ও জেলাভিত্তিক বিজ্ঞান কর্মশালা',
        dateLabel: 'Jun – Aug 2022',
        venueOrScope: 'MassLab Dhaka · SPSBZone Chapters',
        sourceLabel: 'facebook.com/SPSBZone',
        sourceUrl: 'https://www.facebook.com/bdjso/posts/pfbid0NmGUbAQodPCXh2H9e4j7ycK6U5CH7oxv49g7AqBt5EzF2U97jMhtwBRFCqx4ZpvGl',
        imageUrl: '/assets/bdjso/stages/y2022-activation.jpg',
        fallbackImage: '/assets/bdjso/media/team-group.jpg',
        excerpt:
          'SPSBZone reactivated physical science camps and MassLab wet-lab benches, helping students rebuild titration, optics, and microscope confidence.',
        highlights: [
          'In-person Kudrat-e-Khuda Science Camps & MassLab bench workshops resumed',
          'Distributed past-paper solution compendiums and hands-on lab checklists',
          'Recruited new university student volunteers from BUET & Dhaka University',
        ],
        fullStory: [
          'Reopening MassLab laboratory benches after two years of closures was SPSBZone’s top mid-2022 mission—restoring hands-on scientific craft ahead of Colombia.',
        ],
      },
    ],
  },
  {
    year: '2021',
    editionNumber: '7th BdJSO',
    editionBn: '৭ম বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াড ২০২১',
    ijsoLink: '18th IJSO · Dubai, UAE (Hybrid)',
    ijsoOutcome: '6/6 Hybrid Sweep · 2 Silver, 4 Bronze',
    reachLabel: 'Khulna Zilla School 3-Medalist Feat · Monitored Hybrid Format',
    organizers: 'SPSB, BFF & Al-Arafah Islami Bank',
    summary:
      'Running its entire domestic season digitally during ongoing 2021 pandemic restrictions, the 7th BdJSO remarkably produced Bangladesh’s 4th 6/6 medal sweep (2 Silver, 4 Bronze) in the monitored Dubai-hosted 18th IJSO Hybrid edition.',
    timelineEvents: [
      {
        date: 'Jun–Aug',
        title: 'ম্যাসল্যাব থেকে সরাসরি লাইভ ল্যাব ও জুম স্কুল ক্লাস্টার',
        detail: 'শিক্ষাপ্রতিষ্ঠান বন্ধ থাকায় ল্যাব ডেমো লাইভ স্ট্রিম এবং খুলনা-ময়মনসিংহে ভার্চুয়াল স্টাডি সার্কেল।',
      },
      {
        date: 'Aug–Sep',
        title: '৬৪ জেলায় মাল্টি-শিফট ডিজিটাল আঞ্চলিক ও জাতীয় পর্ব',
        detail: 'স্মার্টফোন ও ডেস্কটপ উপযোগী অনলাইন পরীক্ষায় প্রাইমারি থেকে স্পেশাল চার ক্যাটাগরিতে বাছাই।',
      },
      {
        date: 'Oct–Nov',
        title: 'খুলনা জিলা স্কুলের ৩ জনের নজিরবিহীন টিম সিলেকশন',
        detail: 'একই স্কুল থেকে ফাত্তাহ, স্বাধীন রায় ও নাদিদ এবং বরিশাল ক্যাডেটের মুহতাসিন আল কাফির ক্যাম্প।',
      },
      {
        date: 'Dec 12–21',
        title: 'দুবাই (UAE) হাইব্রিড ১৮তম IJSO-তে ৬/৬ পদক (২ রৌপ্য + ৪ ব্রোঞ্জ)',
        detail: 'ঢাকায় ভিডিও-প্রোক্টরড ওয়েট-ল্যাবে মুহতাসিন (২য় রৌপ্য) ও ফাত্তাহর রৌপ্যসহ শতভাগ পদক জয়।',
      },
    ],
    stages: [
      {
        id: 'y2021-national',
        year: '2021',
        edition: '7th BdJSO',
        stage: 'National',
        stageBn: 'অনলাইন জাতীয় পর্ব ও দুবাই হাইব্রিড ৬/৬ জয়',
        title: 'Online National Finals & 6/6 UAE Hybrid IJSO Podium Sweep',
        titleBn: 'অনলাইন জাতীয় পর্ব ও সংযুক্ত আরব আমিরাত হাইব্রিড আইজেএসওতে ৬/৬ পদক জয়',
        dateLabel: 'Sep – Dec 21, 2021',
        venueOrScope: 'online.bdjso.org · Monitored Hybrid Exam Center, Dhaka',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso/posts/pfbid02XMUzukFbFwdTo6k9vZYf3S8PCQCNn7DF5H6HbGLAfbZ3wgW3ZmsDZdaVJgmRZHLzl',
        imageUrl: '/assets/bdjso/stages/y2021-national.jpg',
        fallbackImage: '/assets/bdjso/media/team-group.jpg',
        excerpt:
          'Muhtasin Al Kafi (2nd Silver) & S. M. Abdul Fattah led a 6-for-6 sweep (2 Silver, 4 Bronze)—with Khulna Zilla School remarkably placing three students onto one team.',
        highlights: [
          'All 6 delegates medaled under strictly monitored UAE hybrid rules (Dec 12–21)',
          'Muhtasin Al Kafi (Barishal Cadet) won his second career IJSO Silver medal',
          'Khulna Zilla School placed 3 teammates: Fattah (Silver), Swadhin Roy & Nadid (Bronze)',
        ],
        fullStory: [
          'Under international video-proctored Hybrid protocols hosted by Dubai, UAE, Bangladesh captured 2 Silver and 4 Bronze medals—achieving its 4th full 6-for-6 podium sweep.',
          'Khulna Zilla School remarkably contributed three of the six national medalists (Fattah, Swadhin Roy, and Kazi Nadid Hossain) alongside Barishal Cadet, Mymensingh Zilla, and Akij Foundation.',
        ],
      },
      {
        id: 'y2021-regional',
        year: '2021',
        edition: '7th BdJSO',
        stage: 'Regional',
        stageBn: '২য় ডিজিটাল আঞ্চলিক বাছাই',
        title: 'Multi-Shift Online Regional Screening Across All 8 Divisions',
        titleBn: 'সারা দেশের ৮ বিভাগে অনলাইন আঞ্চলিক বাছাই পরীক্ষা',
        dateLabel: 'Aug – Sep 2021',
        venueOrScope: 'online.bdjso.org · Nationwide Virtual Regions',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso/posts/pfbid02heke2uFvfriDP13D8MGsfGQovmPcqhiyTcY1NVLGMxNfVfBm5YXpmkXs8qLducrel',
        imageUrl: '/assets/bdjso/stages/y2021-regional.png',
        fallbackImage: '/assets/bdjso/media/team-group.jpg',
        excerpt:
          'Building on 2020’s custom platform, BdJSO delivered multi-slot online regional exams across 64 districts with fair proctoring and mobile-friendly access.',
        highlights: [
          'Separated Primary, Junior, Secondary & Special virtual testing slots',
          'Enabled smartphone and desktop participation during prolonged school closures',
          'Unlocked standout merit lists across Khulna, Barishal, Mymensingh & Dhaka',
        ],
        fullStory: [
          'Multi-shift online screening at online.bdjso.org kept the 7th edition seamless for learners across coastal and rural districts.',
        ],
      },
      {
        id: 'y2021-school',
        year: '2021',
        edition: '7th BdJSO',
        stage: 'School Olympiad',
        stageBn: 'ভার্চুয়াল স্কুল ক্লাস্টার অলিম্পিয়াড',
        title: 'Virtual School Olympiad Clusters via Zoom & Local Teachers',
        titleBn: 'জুম ও স্থানীয় শিক্ষকদের সমন্বয়ে ভার্চুয়াল স্কুল অলিম্পিয়াড ক্লাস্টার',
        dateLabel: 'Jul – Aug 2021',
        venueOrScope: 'Virtual School Hubs · Khulna, Barishal & Nationwide',
        sourceLabel: 'SPSBZone × BdJSO',
        sourceUrl: 'https://www.facebook.com/bdjso/posts/pfbid02fW32JgzQK3LhJFXFnibRsNBPiwVo4rGRdEJdbJCJtVMFm3uthLQfRGHncJmDHtLFl',
        imageUrl: '/assets/bdjso/stages/y2021-school.jpg',
        fallbackImage: '/assets/bdjso/media/team-group.jpg',
        excerpt:
          'School science clubs organized online mock Olympiads via Zoom and Facebook groups, keeping peers studying science collaboratively from home.',
        highlights: [
          'Cluster-based online school quizzes mentored by former BdJSO medalists',
          'Khulna & Mymensingh peer circles studied together ahead of Regionals',
          'Guided students smoothly onto official online.bdjso.org sign-up',
        ],
        fullStory: [
          'Virtual school clusters hosted by local teachers and SPSB alumni kept peer study circles thriving while classrooms remained closed.',
        ],
      },
      {
        id: 'y2021-activation',
        year: '2021',
        edition: '7th BdJSO',
        stage: 'Activation',
        stageBn: 'ম্যাসল্যাব ভিডিও ডেমো ও অনলাইন প্রস্তুতি সপ্তাহ',
        title: 'MassLab Live Experiment Streams & Pandemic Prep Week',
        titleBn: 'ম্যাসল্যাব থেকে সরাসরি পরীক্ষাগার ডেমো ও অনলাইন প্রস্তুতি সপ্তাহ',
        dateLabel: 'Jun – Aug 2021',
        venueOrScope: 'SPSBZone Live · MassLab Studio, Dhaka',
        sourceLabel: 'facebook.com/SPSBZone',
        sourceUrl: 'https://www.facebook.com/bdjso/posts/pfbid0tpG69jyrQSSG1YxPMq4aADbGbq5gDCAmGcuXwotrHm2cVzzAnLsq2cjKkTbdRmZml',
        imageUrl: '/assets/bdjso/stages/y2021-activation.jpg',
        fallbackImage: '/assets/bdjso/media/team-group.jpg',
        excerpt:
          'Mentors streamed live chemistry titrations, physics optics setups, and biology dissections from MassLab directly to locked-down students nationwide.',
        highlights: [
          'Bridged IJSO practical readiness despite nationwide school laboratory closures',
          'Bilingual Q&A clinics on physics vectors, stoichiometry & genetics',
          'Prepared finalists to handle real physical experimental kits cleanly in December',
        ],
        fullStory: [
          'Because Dubai’s Hybrid IJSO still tested practical data analysis, MassLab mentors broadcast real lab setups live onto students’ screens throughout mid-2021.',
        ],
      },
    ],
  },
  {
    year: '2020',
    editionNumber: '6th BdJSO',
    editionBn: '৬ষ্ঠ বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াড ২০২০',
    ijsoLink: '17th IJSO Deferred (COVID-19)',
    ijsoOutcome: 'Zero-Interruption Digital Platform Launch',
    reachLabel: 'Custom online.bdjso.org Born · 4 Category E-Olympiads',
    organizers: 'SPSB, BFF & Al-Arafah Islami Bank',
    summary:
      'When COVID-19 shut down schools worldwide and forced the deferral of the 17th IJSO in Frankfurt, SPSB refused to let young curiosity stall—building online.bdjso.org from scratch to host Bangladesh’s first fully online 6th BdJSO.',
    timelineEvents: [
      {
        date: 'Mar–Jun',
        title: 'লকডাউনে SPSBZone-এর ফেসবুক লাইভ ও হোম-ল্যাব সিরিজ',
        detail: 'ড. ফারসীম ও মুনির হাসানের লাইভে ঘরবন্দি শিক্ষার্থীদের জন্য দৈনন্দিন বিজ্ঞান ও সমস্যা সমাধান আড্ডা।',
      },
      {
        date: 'Mid 2020',
        title: '১৭তম IJSO ফ্রাঙ্কফুর্ট স্থগিত ও নিজস্ব online.bdjso.org নির্মাণ',
        detail: 'আন্তর্জাতিক আসর স্থগিত হলেও দেশে ধারাবাহিকতা রাখতে শূন্য থেকে নিজস্ব অনলাইন পরীক্ষা ইঞ্জিন তৈরি।',
      },
      {
        date: 'Jul–Oct',
        title: 'বিশেষ থিম্যাটিক ই-অলিম্পিয়াড ও ৬৪ জেলার অনলাইন বাছাই',
        detail: 'যাতায়াত খরচ ছাড়াই প্রত্যন্ত উপজেলার হাজার হাজার শিক্ষার্থী প্রথমবার সরাসরি অলিম্পিয়াডে যুক্ত হয়।',
      },
      {
        date: 'Late 2020',
        title: 'ঐতিহাসিক ৬ষ্ঠ বিডিজেএসও-এর প্রথম পূর্ণাঙ্গ ডিজিটাল জাতীয় পর্ব',
        detail: 'প্রাইমারি থেকে স্পেশাল চার ক্যাটাগরিতে পদক ও বই পুরস্কারসহ ২০২৬ অবধি চলমান অনলাইন যুগের সূচনা।',
      },
    ],
    stages: [
      {
        id: 'y2020-national',
        year: '2020',
        edition: '6th BdJSO',
        stage: 'National',
        stageBn: 'প্রথম ডিজিটাল জাতীয় পর্ব',
        title: 'Historic Digital 6th BdJSO National Round on online.bdjso.org',
        titleBn: 'করোনাকালে অনলাইনে ৬ষ্ঠ বিডিজেএসও-এর ঐতিহাসিক জাতীয় পর্ব অনুষ্ঠিত',
        dateLabel: 'Late 2020',
        venueOrScope: 'online.bdjso.org (Nationwide Digital Exam)',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso',
        excerpt:
          'Even after IJSO 2020 Frankfurt was deferred globally, SPSB hosted the complete 6th BdJSO National E-Olympiad across Primary, Junior, Secondary & Special tiers.',
        highlights: [
          'Launched Bangladesh’s enduring custom exam engine at online.bdjso.org',
          'Awarded National medals, certificates & books across all four age tiers',
          'Created the digital backbone still serving 11,000+ entrants in 2026',
        ],
        fullStory: [
          'When lockdowns deferred the 17th IJSO in Frankfurt, SPSB built online.bdjso.org from scratch so thousands of quarantined Bangladeshi students could compete safely from home across all four categories.',
        ],
      },
      {
        id: 'y2020-regional',
        year: '2020',
        edition: '6th BdJSO',
        stage: 'Regional',
        stageBn: 'প্রথম শতভাগ অনলাইন ই-অলিম্পিয়াড',
        title: 'First Special E-Olympiads & Nationwide Online Regional Qualifier',
        titleBn: 'বিশেষ ই-অলিম্পিয়াড ও ৬৪ জেলার প্রথম শতভাগ অনলাইন আঞ্চলিক বাছাই',
        dateLabel: 'Mid – Late 2020',
        venueOrScope: 'Virtual Nationwide Access Across 64 Districts',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso',
        excerpt:
          'Students from remote upazilas who couldn’t travel to big cities joined their first-ever BdJSO through 2020’s online regional track.',
        highlights: [
          'First 100% online regional selection uniting all 64 districts',
          'Series of Special Thematic E-Olympiads kept curiosity vibrant mid-lockdown',
          'Unlocked permanent online inclusion for remote districts in later seasons',
        ],
        fullStory: [
          '2020’s digital regional shift permanently opened BdJSO to upazila students without requiring city travel—an E-Olympiad innovation retained every year since.',
        ],
      },
      {
        id: 'y2020-school',
        year: '2020',
        edition: '6th BdJSO',
        stage: 'School Olympiad',
        stageBn: 'হোম-বেসড স্কুল সায়েন্স চ্যালেঞ্জ',
        title: 'Stay-at-Home School Science Quiz & Club Engagement',
        titleBn: 'লকডাউনে ঘরবন্দি শিক্ষার্থীদের জন্য অনলাইন স্কুল সায়েন্স চ্যালেঞ্জ',
        dateLabel: 'Apr – Sep 2020',
        venueOrScope: 'School Science Groups & BigganChinta Circles',
        sourceLabel: 'SPSBZone × BdJSO',
        sourceUrl: 'https://www.facebook.com/SPSBZone',
        excerpt:
          'Partner schools shared weekly conceptual science puzzles and E-Olympiad notices via student digital learning groups during lockdown.',
        highlights: [
          'Engaged Classes 3–11 school students isolated by prolonged campus closures',
          'Weekly micro-quizzes kept curiosity bright inside home study routines',
          'Built online peer links connecting rural schools with Dhaka alumni',
        ],
        fullStory: [
          'During months of shuttered hallways, school science teachers circulated E-Olympiad challenges online so students stayed connected to scientific reasoning.',
        ],
      },
      {
        id: 'y2020-activation',
        year: '2020',
        edition: '6th BdJSO',
        stage: 'Activation',
        stageBn: 'এসপিএসবিজোন ডিজিটাল বিজ্ঞান উৎসব ও লাইভ',
        title: 'SPSBZone Lockdown Science Live Series & Digital Mentorship',
        titleBn: 'লকডাউনে এসপিএসবিজোনের ফেসবুক লাইভ কর্মশালা ও বিজ্ঞানীদের আড্ডা',
        dateLabel: 'Mar – Nov 2020',
        venueOrScope: 'facebook.com/SPSBZone · facebook.com/bdjso',
        sourceLabel: 'facebook.com/SPSBZone',
        sourceUrl: 'https://www.facebook.com/SPSBZone',
        excerpt:
          'SPSBZone live broadcasts featured Prof. Dr. Farseem Mannan Mohammady, Munir Hasan, and past medalists exploring everyday kitchen-table science.',
        highlights: [
          'Free Facebook Live sessions reached households nationwide during lockdowns',
          'Home-safe kitchen experiments inspired Children’s Science Congress ideas',
          'Step-by-step live walkthroughs onboarded thousands onto online.bdjso.org',
        ],
        fullStory: [
          'Beginning in March 2020, SPSBZone turned Facebook Live into an open youth science studio, hosting lively "Ask a Scientist" and Olympiad strategy broadcasts.',
        ],
      },
    ],
  },
  {
    year: '2019',
    editionNumber: '5th BdJSO',
    editionBn: '৫ম বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াড ২০১৯',
    ijsoLink: '16th IJSO · Doha, Qatar',
    ijsoOutcome: 'Record 4 Silver, 2 Bronze · 6/6 Full Sweep',
    reachLabel: 'Milestone College National · Strong Divisional & Female Podium',
    organizers: 'SPSB, BFF & Al-Arafah Islami Bank',
    summary:
      'Bangladesh’s finest Silver medal harvest to date: the 5th BdJSO ran vibrant regional rounds across divisions before hosting its National Round at Milestone College, Uttara—sending a balanced team to Doha, Qatar that captured a record 4 Silver and 2 Bronze medals.',
    timelineEvents: [
      {
        date: 'Jun–Aug',
        title: '৯ অঞ্চলে স্কুল ক্যাম্পেইন, বই মেলা ও ডেমো ক্যারাভান',
        detail: 'সিলেট ও ময়মনসিংহসহ জেলা শহরগুলোর বালিকা বিদ্যালয় ও জিলা স্কুলে সরাসরি প্রশ্নোত্তর ও হাতে-কলমে কর্মশালা।',
      },
      {
        date: 'Aug–Sep',
        title: 'বৃহত্তর ৯ আঞ্চলিক উৎসব থেকে ৪ বিভাগীয় পদকজয়ীর আবিষ্কার',
        detail: 'বিনামূল্যে নিবন্ধনে সিলেট, ময়মনসিংহ, বরিশাল, দিনাজপুর ও লক্ষ্মীপুর থেকে জাতীয় মেধাতালিকায় ঝড়।',
      },
      {
        date: 'Oct',
        title: 'উত্তরার মাইলস্টোন কলেজে জাঁকজমকপূর্ণ ৫ম জাতীয় পর্ব',
        detail: 'ক্যাম্প শেষে অভিষেক, মুহতাসিন, তাসফিয়া, জাকিয়া, জুহায়ের ও আনামকে নিয়ে শক্তিশালী দল গঠন।',
      },
      {
        date: 'Dec 3–12',
        title: 'কাতারের দোহায় ১৬তম IJSO-তে রেকর্ড ৪ রৌপ্য + ২ ব্রোঞ্জ (৬/৬)',
        detail: 'তাসফিয়া (ময়মনসিংহ) ও জাকিয়ার (সিলেট) রৌপ্যসহ বাংলাদেশের সর্বকালের সেরা রৌপ্য পদক সংগ্রহ।',
      },
    ],
    stages: [
      {
        id: 'y2019-national',
        year: '2019',
        edition: '5th BdJSO',
        stage: 'National',
        stageBn: 'মাইলস্টোন কলেজ জাতীয় পর্ব ও দোহা রেকর্ড ৪ রুপা',
        title: '5th BdJSO National at Milestone College & Record 4 Silver in Doha',
        titleBn: 'মাইলস্টোন কলেজে ৫ম জাতীয় পর্ব ও কাতার আইজেএসওতে রেকর্ড ৪টি রৌপ্যপদক',
        dateLabel: 'Oct – Dec 12, 2019',
        venueOrScope: 'Milestone College, Uttara, Dhaka · Doha, Qatar',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso',
        excerpt:
          'Milestone College hosted the October 2019 National Round, launching the squad that won a record 4 Silver & 2 Bronze medals in Doha—highlighted by female Silver medalists from Mymensingh & Sylhet.',
        highlights: [
          'National Round hosted in October 2019 at Milestone College, Uttara',
          '4 Silver: Abhishek Majumdar, Muhtasin Al Kafi, Kazi Tasfia Zahin & Zakia Tajnur',
          '2 Bronze: Zuhayer Mahdiul Alam Ashfi & Ahmed Al Zubayer Anam (3rd 6/6 sweep)',
        ],
        fullStory: [
          'Milestone College in Uttara hosted the October 2019 National Round before Team Bangladesh competed at the 16th IJSO in Doha, Qatar (Dec 3–12).',
          'Capturing a record 4 Silver and 2 Bronze medals (100% 6-for-6 podium), female champions Kazi Tasfia Zahin (Mymensingh) and Zakia Tajnur Chowdhury (Sylhet) stood alongside Barishal and Dhaka teammates.',
        ],
      },
      {
        id: 'y2019-regional',
        year: '2019',
        edition: '5th BdJSO',
        stage: 'Regional',
        stageBn: 'সিলেট-ময়মনসিংহ-বরিশাল-ঢাকা আঞ্চলিক উৎসব',
        title: 'Multi-Division Regional Festivals Fuel Historic Divisional Podium',
        titleBn: 'বিভাগীয় ও জেলা শহরগুলোতে ৫ম বিডিজেএসও আঞ্চলিক উৎসব',
        dateLabel: 'Aug – Sep 2019',
        venueOrScope: 'Dhaka, Ctg, Rajshahi, Khulna, Barishal, Sylhet, Mymensingh, Dinajpur & Lakshmipur',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso',
        excerpt:
          '2019’s divisional rounds across Sylhet, Mymensingh, Barishal, Dinajpur, Chattogram, Rajshahi, Khulna & Dhaka directly discovered 4 of the 6 Doha medalists.',
        highlights: [
          'Sylhet & Mymensingh centers nurtured two IJSO Silver medalists',
          'Zero-fee regional registration welcomed thousands outside Dhaka',
          'Same-day Q&A discussions turned exam day into a divisional science festival',
        ],
        fullStory: [
          'When four of Bangladesh’s six Doha medalists came from Barishal, Mymensingh, and Sylhet divisions, 2019 proved BdJSO’s 9-hub regional network was unlocking true national talent.',
        ],
      },
      {
        id: 'y2019-school',
        year: '2019',
        edition: '5th BdJSO',
        stage: 'School Olympiad',
        stageBn: 'স্কুল ক্যাম্পেইন ও মিনি-অলিম্পিয়াড',
        title: 'Nationwide School Qualifiers & Zilla School Science Drives',
        titleBn: 'বিভিন্ন জিলা স্কুল ও আঞ্চলিক শিক্ষাপ্রতিষ্ঠানে স্কুল পর্যায়ের অলিম্পিয়াড',
        dateLabel: 'Jul – Aug 2019',
        venueOrScope: 'Sylhet, Mymensingh, Barishal, Dhaka & District Schools',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso',
        excerpt:
          'On-campus school drives ahead of regional rounds drew enthusiastic entries from girls’ colleges, cadet colleges, and Bangla/English-medium academies.',
        highlights: [
          'Focused girls’ school outreach in Mymensingh & Sylhet ahead of Regionals',
          'Printed sample problem booklets reviewed inside school assembly halls',
          'Paired school science teachers directly with SPSB regional coordinators',
        ],
        fullStory: [
          'Mid-2019 school outreach visits energized hundreds of classrooms, encouraging especially young women in division towns to step onto the Olympiad stage.',
        ],
      },
      {
        id: 'y2019-activation',
        year: '2019',
        edition: '5th BdJSO',
        stage: 'Activation',
        stageBn: 'অ্যাক্টিভেশন ক্যারাভান ও বই মেলা',
        title: 'District Activation Caravan, Book Stalls & Volunteer Workshops',
        titleBn: 'জেলায় জেলায় অ্যাক্টিভেশন ক্যাম্পেইন, বই মেলা ও কর্মশালা',
        dateLabel: 'Jun – Aug 2019',
        venueOrScope: 'SPSBZone Chapters & Al-Arafah Activation Support',
        sourceLabel: 'facebook.com/SPSBZone',
        sourceUrl: 'https://www.facebook.com/SPSBZone',
        excerpt:
          'SPSB volunteers traveled with problem compendiums, demonstration kits, and activation banners to inspire pre-teen learners before registration closed.',
        highlights: [
          'Tabletop physics & chemistry demos sparked excitement in school courtyards',
          'Distributed early volumes of Somossa o Somadhan Songket guides',
          'Grew SPSB’s university volunteer corps across Dhaka & divisional campuses',
        ],
        fullStory: [
          'SPSBZone’s 2019 caravan turned regional pre-registration weeks into joyful hands-on science festivals.',
        ],
      },
    ],
  },
  {
    year: '2018',
    editionNumber: '4th BdJSO',
    editionBn: '৪র্থ বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াড ২০১৮',
    ijsoLink: '15th IJSO · Gaborone, Botswana',
    ijsoOutcome: '6/6 Full Sweep · 2 Silver, 4 Bronze (44 Nations)',
    reachLabel: 'ULAB Dhanmondi National · Second 100% Podium Sweep',
    organizers: 'SPSB, BFF & Al-Arafah Islami Bank',
    summary:
      'Featuring a memorable National Round at ULAB’s Dhanmondi campus and a wide regional spread reaching Barishal, Dinajpur, and Bogura, the 4th BdJSO delivered Bangladesh’s second 6/6 full podium sweep (2 Silver, 4 Bronze) in Gaborone, Botswana.',
    timelineEvents: [
      {
        date: 'May–Jul',
        title: 'শিশু-কিশোর বিজ্ঞান কংগ্রেস স্কুল সার্কেল ও ম্যাসল্যাব ক্লিনিক',
        detail: 'উত্তরাঞ্চল ও উপকূলীয় স্কুলে বাংলায় নমুনা প্রশ্ন বিতরণ এবং গ্রাফিং ও ত্রুটি বিশ্লেষণ প্রশিক্ষণ।',
      },
      {
        date: 'Jul–Aug',
        title: 'বরিশাল, দিনাজপুর ও বগুড়াসহ ৯+ কেন্দ্রে আঞ্চলিক বিস্তার',
        detail: 'জুনিয়র ও প্রাইমারি পর্যায়ের প্রশ্নমান আরও শাণিত করে একই দিনেই মূল্যায়ন ফল প্রকাশ।',
      },
      {
        date: 'Sep',
        title: 'ধানমন্ডির ULAB ক্যাম্পাসে ৪র্থ জাতীয় পর্ব অনুষ্ঠিত',
        detail: 'পরিবেশ ও উদ্ভাবন থিমভিত্তিক পরীক্ষাগার অনুশীলনের মাধ্যমে ৬ সদস্যের চূড়ান্ত দল বাছাই।',
      },
      {
        date: 'Dec 2–11',
        title: 'বতসোয়ানার গ্যাবোরোনে ১৫তম IJSO-তে ২ রৌপ্য + ৪ ব্রোঞ্জ (৬/৬)',
        detail: '৪৪ দেশের ২৭৬ প্রতিযোগীর মাঝে বাংলাদেশের দ্বিতীয় শতভাগ পদক অর্জনের কীর্তি।',
      },
    ],
    stages: [
      {
        id: 'y2018-national',
        year: '2018',
        edition: '4th BdJSO',
        stage: 'National',
        stageBn: 'ইউল্যাব ধানমন্ডি জাতীয় পর্ব ও বতসোয়ানা জয়',
        title: '4th BdJSO National at ULAB & 6/6 Medal Sweep in Botswana',
        titleBn: 'ইউল্যাব ক্যাম্পাসে ৪র্থ জাতীয় পর্ব ও বতসোয়ানা আইজেএসওতে ৬/৬ পদক জয়',
        dateLabel: 'Aug – Dec 11, 2018',
        venueOrScope: 'ULAB Dhanmondi Campus, Dhaka · Gaborone, Botswana',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso',
        excerpt:
          'Hosted at ULAB in Dhanmondi, the 4th National Round trained the squad that beat competitors from 44 territories in Gaborone, Botswana for 2 Silver & 4 Bronze medals.',
        highlights: [
          'National Round held at University of Liberal Arts Bangladesh (ULAB), Dhanmondi',
          'Second 6-for-6 full-team sweep in Bangladesh history (2 Silver, 4 Bronze)',
          'Mastered "Discovery, Innovation & Environment" experimental modules',
        ],
        fullStory: [
          'ULAB’s Dhanmondi campus hosted the 4th BdJSO National Round, launching the squad to Gaborone, Botswana (Dec 2–11, 2018) against 276 students from 44 nations—winning 2 Silver and 4 Bronze medals.',
        ],
      },
      {
        id: 'y2018-regional',
        year: '2018',
        edition: '4th BdJSO',
        stage: 'Regional',
        stageBn: 'বরিশাল-দিনাজপুর-বগুড়ায় আঞ্চলিক বিস্তার',
        title: 'Expanded Regional Network Reaching Barishal, Dinajpur & Bogura',
        titleBn: 'বরিশাল, দিনাজপুর ও বগুড়াসহ দেশজুড়ে বিস্তৃত আঞ্চলিক পর্ব',
        dateLabel: 'Jul – Aug 2018',
        venueOrScope: 'Dhaka, Ctg, Rajshahi, Khulna, Barishal, Sylhet, Dinajpur, Mymensingh & Bogura',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso',
        excerpt:
          'Regional exam centers deepened reach across northern and southern belts—bringing hundreds from Barishal, Dinajpur, and Bogura into the national pipeline.',
        highlights: [
          'Expanded physical regional hubs across 9+ divisional & district zones',
          'Refined Primary & Junior difficulty tiers for under-13 beginners',
          'Standardized transparent same-day grading & merit lists',
        ],
        fullStory: [
          'Strengthening hubs in Dinajpur, Bogura, Barishal, Khulna, and Sylhet helped 2018 double down on rural-urban fairness.',
        ],
      },
      {
        id: 'y2018-school',
        year: '2018',
        edition: '4th BdJSO',
        stage: 'School Olympiad',
        stageBn: 'স্কুল ক্লাব ও বিজ্ঞান কংগ্রেস সংযোগ',
        title: 'School Qualifiers Linked with Children’s Science Congress Circles',
        titleBn: 'শিশু-কিশোর বিজ্ঞান কংগ্রেসের স্কুল সার্কেলগুলোর সাথে স্কুল অলিম্পিয়াড সংযোগ',
        dateLabel: 'Jun – Jul 2018',
        venueOrScope: 'Partner High Schools in Northern & Coastal Districts',
        sourceLabel: 'SPSBZone × BdJSO',
        sourceUrl: 'https://www.facebook.com/SPSBZone',
        excerpt:
          'SPSB integrated campus pre-olympiads with local Children’s Science Congress school circles, turning science fair kids into Olympiad thinkers.',
        highlights: [
          'Connected mini classroom tests with regional school science fairs',
          'Circulated free printed Bengali-medium sample sets to school libraries',
          'Sparked active new school science clubs in northern and coastal towns',
        ],
        fullStory: [
          'Bridging SPSB’s Children’s Science Congress (est. 2013) with BdJSO school circles in 2018 cultivated strong experimental habits early.',
        ],
      },
      {
        id: 'y2018-activation',
        year: '2018',
        edition: '4th BdJSO',
        stage: 'Activation',
        stageBn: 'ম্যাসল্যাব ল্যাব মডিউল ও কর্মশালা',
        title: 'MassLab Hands-On Modules & District Science Club Activations',
        titleBn: 'ম্যাসল্যাব ব্যবহারিক মডিউল ও জেলা বিজ্ঞান ক্লাব অ্যাক্টিভেশন',
        dateLabel: 'May – Aug 2018',
        venueOrScope: 'MassLab Dhaka & Partner District Clubs',
        sourceLabel: 'facebook.com/SPSBZone',
        sourceUrl: 'https://www.facebook.com/SPSBZone',
        excerpt:
          'SPSBZone emphasized practical laboratory fluency—graphing, titration, and optics error bounds—across 2018 club meetups.',
        highlights: [
          'Introduced systematic error analysis & graphing clinics early',
          'Partnered university science clubs with local middle-schoolers',
          'Supported consistent 6/6 international readiness in Botswana',
        ],
        fullStory: [
          'Prioritizing practical lab apparatus literacy ahead of Gaborone’s environmental theme ensured every Bangladeshi team member felt at home in wet-lab tasks.',
        ],
      },
    ],
  },
  {
    year: '2017',
    editionNumber: '3rd BdJSO',
    editionBn: '৩য় বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াড ২০১৭',
    ijsoLink: '14th IJSO · Arnhem & Nijmegen, Netherlands',
    ijsoOutcome: '1 Silver, 3 Bronze · 4 Divisions on Global Podium',
    reachLabel: '9 Official Regional Cities · UAP National Round (Aug 12)',
    organizers: 'SPSB, BFF & Al-Arafah Islami Bank (Title Sponsor Joined)',
    summary:
      'A pivotal growth year: Al-Arafah Islami Bank joined as title sponsor, empowering SPSB & BFF to launch 9 regional centers nationwide and host the August 12 National Round at UAP—yielding 4 IJSO medals from four distinct Bangladeshi divisions.',
    timelineEvents: [
      {
        date: 'May–Jul',
        title: 'টাইটেল স্পন্সর আল-আরাফাহ ব্যাংক ও বিজ্ঞানচিন্তা অংশীদারিত্ব',
        detail: '৯ অঞ্চলে স্বেচ্ছাসেবক প্রশিক্ষণ এবং স্কুল ওয়ার্ম-আপ পরীক্ষার মাধ্যমে জেলা পর্যায়ে প্রাতিষ্ঠানিক বিস্তার।',
      },
      {
        date: 'Jul–Aug',
        title: 'লক্ষ্মীপুর ও দিনাজপুরসহ প্রথম আনুষ্ঠানিক ৯-অঞ্চল আঞ্চলিক উৎসব',
        detail: 'ঢাকা, চট্টগ্রাম, খুলনা, রাজশাহী, বরিশাল, সিলেট, ময়মনসিংহ, দিনাজপুর ও লক্ষ্মীপুরে একযোগে বাছাই।',
      },
      {
        date: 'Aug 12',
        title: 'গ্রিন রোডের UAP ক্যাম্পাসে ৩য় বিডিজেএসও জাতীয় পর্ব',
        detail: 'চারটি ভিন্ন বিভাগ থেকে উঠে আসা তরুণ বিজ্ঞানীদের নিয়ে ক্যাম্প ও চূড়ান্ত দল গঠন।',
      },
      {
        date: 'Dec 3–12',
        title: 'নেদারল্যান্ডসে ১৪তম IJSO-তে ১ রৌপ্য ও ৩ ব্রোঞ্জ জয়',
        detail: 'আবসার খান সিয়ামের রৌপ্য; নাফিস ফারহান, রুবায়েত (রাজশাহী) ও ইমতিয়াজের (বরিশাল) ব্রোঞ্জ অর্জন।',
      },
    ],
    stages: [
      {
        id: 'y2017-national',
        year: '2017',
        edition: '3rd BdJSO',
        stage: 'National',
        stageBn: '১২ আগস্ট ইউএপি জাতীয় পর্ব ও নেদারল্যান্ডস জয়',
        title: '3rd BdJSO National at UAP (Aug 12) & 4 Medals in Netherlands',
        titleBn: '১২ আগস্ট ইউএপিতে ৩য় জাতীয় পর্ব ও নেদারল্যান্ডসে ১ রুপা ও ৩ ব্রোঞ্জ জয়',
        dateLabel: 'Aug 12 – Dec 12, 2017',
        venueOrScope: 'University of Asia Pacific (UAP), Green Road · Netherlands',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso',
        excerpt:
          'Held on August 12 at UAP, the 3rd National Round produced medalists from Dhaka, Chattogram, Rajshahi & Barishal who won 1 Silver and 3 Bronze in Arnhem & Nijmegen.',
        highlights: [
          'National Round held Aug 12, 2017 at University of Asia Pacific (UAP)',
          'Absar Khan Siam won Silver; Ahmed Nafis Farhan earned back-to-back Bronze',
          'Rubayat Jalal (Rajshahi) & Imtiaz Tanvir Rahim (Barishal) brought medals outside Dhaka/Ctg',
        ],
        fullStory: [
          'On August 12, 2017, University of Asia Pacific (UAP) welcomed qualifiers from nine cities before Team Bangladesh won 1 Silver & 3 Bronze at the 14th IJSO in the Netherlands.',
        ],
      },
      {
        id: 'y2017-regional',
        year: '2017',
        edition: '3rd BdJSO',
        stage: 'Regional',
        stageBn: 'প্রথম ৯টি অঞ্চলে আঞ্চলিক পর্ব সূচনা',
        title: 'Landmark 9-Zone Regional Grid Launch Across Bangladesh',
        titleBn: 'ঢাকা, চট্টগ্রাম, খুলনা, রাজশাহী, বরিশাল, সিলেট, ময়মনসিংহ, দিনাজপুর ও লক্ষ্মীপুরে আঞ্চলিক পর্ব',
        dateLabel: 'Jul – Aug 2017',
        venueOrScope: '9 Official Regional Zones Nationwide',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso',
        excerpt:
          'For the first time, BdJSO staged formal Regional Olympiads in 9 cities—adding Dinajpur and Lakshmipur alongside major divisional capitals.',
        highlights: [
          'First formal 9-region physical competition network across Bangladesh',
          'Lakshmipur & Dinajpur centers brought coastal and northern schools onboard',
          'Directly powered 2017’s 4-division international medal haul',
        ],
        fullStory: [
          'Title sponsorship from Al-Arafah Islami Bank enabled SPSB & BFF to open nine simultaneous regional fronts in mid-2017.',
        ],
      },
      {
        id: 'y2017-school',
        year: '2017',
        edition: '3rd BdJSO',
        stage: 'School Olympiad',
        stageBn: 'স্কুল প্রাক-বাছাই ও নোটিশ প্রচারণা',
        title: 'Pre-Regional School Warm-Ups & District Club Outreach',
        titleBn: '৯টি আঞ্চলিক কেন্দ্রের আওতাভুক্ত বিদ্যালয়গুলোতে স্কুল পর্যায়ের প্রস্তুতি পরীক্ষা',
        dateLabel: 'Jun – Jul 2017',
        venueOrScope: 'Schools Surrounding the 9 Regional Zones',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso',
        excerpt:
          'Local organizers circulated printed invitations and hosted warm-up quizzes inside district high schools prior to the 9-zone Regional Olympiads.',
        highlights: [
          'Introduced hundreds of district schools to international science olympiads',
          'Printed Bengali-medium question samplers eliminated language anxiety',
          'Discovered rising champions in Barishal Zilla & Rajshahi University Schools',
        ],
        fullStory: [
          'Pre-regional school warm-ups around all 9 regional centers broadened BdJSO’s reach deep into regional campuses.',
        ],
      },
      {
        id: 'y2017-activation',
        year: '2017',
        edition: '3rd BdJSO',
        stage: 'Activation',
        stageBn: '৯ অঞ্চলে স্বেচ্ছাসেবক প্রশিক্ষণ ও বিজ্ঞানচিন্তা',
        title: '9-Region Volunteer Mobilization & BigganChinta Features',
        titleBn: '৯ অঞ্চলে স্বেচ্ছাসেবক কর্মশালা ও বিজ্ঞানচিন্তায় জুনিয়র সায়েন্স ফিচার',
        dateLabel: 'May – Jul 2017',
        venueOrScope: 'SPSBZone & Print Media Awareness Campaign',
        sourceLabel: 'facebook.com/SPSBZone',
        sourceUrl: 'https://www.facebook.com/SPSBZone',
        excerpt:
          'SPSB trained regional student volunteers on exam integrity while BigganChinta published strategy features for young readers.',
        highlights: [
          'Unified academic mentors with district student organizers',
          'Shared sample questions & Water/Sustainability briefings nationwide',
          'Built lasting organizational stability with BFF & title sponsors',
        ],
        fullStory: [
          'SPSBZone’s 9-zone volunteer briefings established consistent exam quality and festival spirit across every host city.',
        ],
      },
    ],
  },
  {
    year: '2016',
    editionNumber: '2nd BdJSO',
    editionBn: '২য় বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াড ২০১৬',
    ijsoLink: '13th IJSO · Bali, Indonesia',
    ijsoOutcome: 'First 6/6 Full Medal Sweep · 3 Silver, 3 Bronze',
    reachLabel: 'UAP National Round · Multi-City Debut Outside Dhaka',
    organizers: 'SPSB & Bangladesh Freedom Foundation (BFF)',
    summary:
      'In just its second year, the 2nd BdJSO expanded outside Dhaka to discover top talent from Pabna, Cumilla, and Chattogram—culminating in a historic first 100% 6/6 podium sweep (3 Silver, 3 Bronze) at the 13th IJSO in Bali, Indonesia.',
    timelineEvents: [
      {
        date: 'May–Jul',
        title: 'বুয়েট-ঢাবি মেন্টর রোডশো ও বাংলা সমাধান সংকেত গাইড',
        detail: '২০১৫ দ্যাগু আসরের ল্যাব অভিজ্ঞতা বিশ্লেষণ করে ব্যবহারিক ওয়েট-ল্যাব প্রস্তুতি মডিউল তৈরি।',
      },
      {
        date: 'Jul–Aug',
        title: 'ঢাকার বাইরে চট্টগ্রাম, রাজশাহী, খুলনা ও জেলা শহরে প্রথম বিস্তার',
        detail: 'পাবনা জিলা স্কুলের সাদমান আবির এবং কুমিল্লা ও চট্টগ্রামের মেধাবীদের আবির্ভাব।',
      },
      {
        date: 'Aug',
        title: 'গ্রিন রোডের UAP-তে ২য় জাতীয় পর্ব ও নিবিড় ক্যাম্প',
        detail: 'বৈশ্বিক মানের টাইট্রেশন ও ল্যাব ইরর বিশ্লেষণ অনুশীলনের মাধ্যমে বালির দল প্রস্তুত।',
      },
      {
        date: 'Dec 2–11',
        title: 'ইন্দোনেশিয়ার বালিতে ১৩তম IJSO-তে ঐতিহাসিক প্রথম ৬/৬ পদক জয়',
        detail: 'তাহমিদ, ফারদিম ও আবিরের ৩ রৌপ্য এবং ফারহান, পরশ ও সাআদির ৩ ব্রোঞ্জ — শতভাগ দলীয় জয়।',
      },
    ],
    stages: [
      {
        id: 'y2016-national',
        year: '2016',
        edition: '2nd BdJSO',
        stage: 'National',
        stageBn: 'ইউএপি জাতীয় পর্ব ও বালিতে প্রথম ৬/৬ পদক জয়',
        title: '2nd BdJSO National at UAP & Historic First 6/6 Sweep in Bali',
        titleBn: 'ইউএপিতে ২য় জাতীয় পর্ব ও ইন্দোনেশিয়ার বালিতে বাংলাদেশের প্রথম ৬/৬ পদক জয়',
        dateLabel: 'Aug – Dec 11, 2016',
        venueOrScope: 'University of Asia Pacific (UAP), Green Road · Bali, Indonesia',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso',
        excerpt:
          'UAP hosted the 2nd National Round, selecting the iconic Bali squad—Tahmid, Fardim, Abir (Silver) & Farhan, Parosh, Saadi (Bronze)—that achieved a 100% medal sweep.',
        highlights: [
          'First 6-for-6 full-team podium sweep in Bangladesh history (3 Silver, 3 Bronze)',
          'Silver: Tahmid Mosaddek, Fardim Munir & AKM Sadman Mahmud Abir (Pabna)',
          'Bronze: Ahmed Nafis Farhan (Ctg), Nihal Zuhaer Parosh (Cumilla) & Miraz Ahmed Saadi',
        ],
        fullStory: [
          'UAP Green Road hosted the 2nd National Round before six young scientists stunned veteran countries at the 13th IJSO in Bali, Indonesia (Dec 2–11, 2016) by winning 3 Silver and 3 Bronze medals—every single team member standing on the podium.',
        ],
      },
      {
        id: 'y2016-regional',
        year: '2016',
        edition: '2nd BdJSO',
        stage: 'Regional',
        stageBn: 'ঢাকার বাইরে প্রথম আঞ্চলিক বিস্তার',
        title: 'First Expansion Outside Dhaka to Chattogram, Rajshahi, Khulna & Hubs',
        titleBn: 'ঢাকার বাইরে চট্টগ্রাম, রাজশাহী, খুলনা ও জেলা শহরগুলোতে প্রথম আঞ্চলিক বিস্তার',
        dateLabel: 'Jul – Aug 2016',
        venueOrScope: 'Dhaka, Chattogram, Rajshahi, Khulna, Sylhet & Partner Hubs',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso',
        excerpt:
          '2016 took BdJSO outside Dhaka for the first time, uncovering standout champions from Pabna Zilla School, Cumilla Zilla School, and Nasirabad Govt. High School.',
        highlights: [
          'First multi-city outreach directly produced Bali medalists from Pabna & Cumilla',
          'Standardized unified MCQ + analytical problems across regional hubs',
          'Laid the institutional blueprint for Bangladesh’s 64-district footprint',
        ],
        fullStory: [
          'Opening regional centers outside Dhaka in 2016 immediately paid off when AKM Sadman Mahmud Abir (Pabna Zilla School) won Silver and Cumilla/Chattogram delegates captured Bronze in Bali.',
        ],
      },
      {
        id: 'y2016-school',
        year: '2016',
        edition: '2nd BdJSO',
        stage: 'School Olympiad',
        stageBn: 'স্কুল প্রাক-বাছাই ও প্রশ্ন পরিচিতি',
        title: 'Early School-Level Qualifier Drives & Lab Awareness Clinics',
        titleBn: 'বিদ্যালয় পর্যায়ে প্রথম দিকের প্রাক-বাছাই ও প্রশ্ন পরিচিতি উদ্যোগ',
        dateLabel: 'Jun – Jul 2016',
        venueOrScope: 'Partner Bangla & English-Medium Schools',
        sourceLabel: 'SPSBZone × BdJSO',
        sourceUrl: 'https://www.facebook.com/SPSBZone',
        excerpt:
          'School visits introduced students to multi-disciplinary MCQ + Theory + Practical testing, removing fear around IJSO exam formats.',
        highlights: [
          'Featured inspiring 2015 Daegu debut stories inside partner classrooms',
          'Encouraged Class 6–10 students to explore integrated Physics-Chem-Bio questions',
          'Boosted second-year entries sharply across Dhaka and district hubs',
        ],
        fullStory: [
          '2015 veterans visiting partner schools in mid-2016 demystified the IJSO challenge and inspired thousands of newcomers.',
        ],
      },
      {
        id: 'y2016-activation',
        year: '2016',
        edition: '2nd BdJSO',
        stage: 'Activation',
        stageBn: 'বিশ্ববিদ্যালয় মেন্টর রোডশো ও সমাধান সংকেত',
        title: 'BUET-DU Mentor Activation Roadshows & Somadhan Songket Kickoff',
        titleBn: 'বুয়েট-ঢাবি স্বেচ্ছাসেবকদের ক্যাম্পেইন ও সমস্যা-সমাধান সংকেত প্রস্তুতি ক্লিনিক',
        dateLabel: 'May – Jul 2016',
        venueOrScope: 'SPSB Volunteer Network & University Circles',
        sourceLabel: 'facebook.com/SPSBZone',
        sourceUrl: 'https://www.facebook.com/SPSBZone',
        excerpt:
          'University mentors compiled Bangladesh’s earliest BdJSO problem guides and lab drills—turning 2015 lessons straight into 2016’s 6/6 sweep.',
        highlights: [
          'Diagnosed 2015 Daegu bottlenecks and overhauled wet-lab camp drills',
          'Created open-access Bangla study notes explaining experimental accuracy',
          'Built a lasting alumni-to-junior mentorship chain',
        ],
        fullStory: [
          'Analyzing Daegu 2015 scores led SPSB mentors to build structured bilingual study guides and practical drills that yielded six medals out of six in Bali.',
        ],
      },
    ],
  },
  {
    year: '2015',
    editionNumber: '1st BdJSO',
    editionBn: '১ম বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াড ২০১৫',
    ijsoLink: '12th IJSO · Daegu, South Korea',
    ijsoOutcome: 'Historic Debut · 1st Ever IJSO Bronze Medal',
    reachLabel: 'Inaugural Aug 20 Edition · Teachers’ Training College, Dhaka',
    organizers: 'SPSB & Bangladesh Freedom Foundation (BFF)',
    summary:
      'Where it all began: Following Bangladesh’s 2013 IJSO entry, SPSB and BFF launched the historic 1st BdJSO on August 20, 2015 at Govt. Teachers’ Training College, Dhaka—sending six pioneer delegates to Daegu, South Korea where Mohammad Farhan Rawnak won Bangladesh’s maiden IJSO medal.',
    timelineEvents: [
      {
        date: '2013–Early 2015',
        title: '‘জার্নী টু আইজেএসও’ প্রতিষ্ঠা ও স্বেচ্ছাসেবক কোর গঠন',
        detail: '২০১৩-তে বাংলাদেশের IJSO সদস্যপদ লাভের পর SPSB ও BFF-এর যৌথ পরিচালনা ও বুয়েট-ঢাবি মেন্টর দল গঠন।',
      },
      {
        date: 'Jun–Jul 2015',
        title: 'শিশু-কিশোর বিজ্ঞান কংগ্রেস স্কুল নেটওয়ার্কে প্রথম আমন্ত্রণ',
        detail: 'বাংলা ও ইংরেজি মাধ্যমের শিক্ষার্থীদের হাতে দেশের প্রথম দ্বিভাষিক BdJSO নমুনা প্রশ্ন তুলে দেওয়া।',
      },
      {
        date: 'Aug 20, 2015',
        title: 'ঢাকার টিচার্স ট্রেনিং কলেজে ঐতিহাসিক ১ম বিডিজেএসও উদ্বোধন',
        detail: 'ড. ফারসীম মান্নান মোহাম্মদী ও মুনির হাসানের নেতৃত্বে বাংলাদেশের প্রথম জুনিয়র সায়েন্স অলিম্পিয়াড।',
      },
      {
        date: 'Dec 2–11, 2015',
        title: 'দক্ষিণ কোরিয়ার দ্যাগুতে ১২তম IJSO অভিষেক ও প্রথম পদক',
        detail: '৬ সদস্যের অভিষেক দলে মোহাম্মদ ফারহান রওনকের ঐতিহাসিক ব্রোঞ্জ — বিশ্বমঞ্চে বাংলাদেশের সূচনা।',
      },
    ],
    stages: [
      {
        id: 'y2015-national',
        year: '2015',
        edition: '1st BdJSO',
        stage: 'National',
        stageBn: '২০ আগস্ট টিচার্স ট্রেনিং কলেজে ঐতিহাসিক ১ম জাতীয় পর্ব',
        title: 'Inaugural 1st BdJSO at Teachers’ Training College & Daegu Debut Medal',
        titleBn: '২০ আগস্ট ঢাকার টিচার্স ট্রেনিং কলেজে ঐতিহাসিক ১ম বিডিজেএসও ও দ্যাগুতে প্রথম পদক',
        dateLabel: 'Aug 20 – Dec 11, 2015',
        venueOrScope: 'Govt. Teachers’ Training College, Dhaka · Daegu, South Korea',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso',
        excerpt:
          'Inaugurated on August 20, 2015 in Dhaka by SPSB & BFF, the 1st BdJSO fielded Bangladesh’s first six-member IJSO team in Daegu—yielding Mohammad Farhan Rawnak’s historic maiden Bronze.',
        highlights: [
          'Inaugurated Aug 20, 2015 at Govt. Teachers’ Training College, Dhaka',
          'Mohammad Farhan Rawnak won Bangladesh’s very first IJSO Bronze medal in Daegu',
          'Pioneer squad: Rawnak, Tahmid Mosaddek, Fardim Munir, Bhumika Sal Sabil, Rubayat Ecolo & Eram Shamshad',
        ],
        fullStory: [
          'On August 20, 2015 at Government Teachers’ Training College in Dhaka, SPSB and Bangladesh Freedom Foundation (BFF) inaugurated the very first Bangladesh Junior Science Olympiad.',
          'Led by Country Coordinator Dr. Farseem Mannan Mohammady and SPSB President Munir Hasan, Bangladesh debuted at the 12th IJSO in Daegu, South Korea (Dec 2–11), where Mohammad Farhan Rawnak captured the nation’s maiden IJSO Bronze medal.',
        ],
      },
      {
        id: 'y2015-regional',
        year: '2015',
        edition: '1st BdJSO',
        stage: 'Regional',
        stageBn: 'প্রথম কেন্দ্রীয় ও প্রারম্ভিক বাছাই',
        title: 'Pioneer Selection Network Anchoring National Debut',
        titleBn: '১ম আসরের কেন্দ্রীয় ও প্রারম্ভিক বাছাই প্রক্রিয়ার সূচনা',
        dateLabel: 'Jul – Aug 2015',
        venueOrScope: 'Dhaka Hub & Early Regional Coordinates',
        sourceLabel: 'facebook.com/bdjso',
        sourceUrl: 'https://www.facebook.com/bdjso',
        excerpt:
          'Centered initially in Dhaka, invitations opened across both Bangla-version and English-medium school networks to select the pioneer IJSO delegation.',
        highlights: [
          'Established under-16 age & 3-subject (Physics, Chemistry, Biology) rules',
          'Welcomed Bangla and English-medium contestants on equal footing',
          'Inspired nationwide demand that sparked 2016’s regional expansion',
        ],
        fullStory: [
          'On a tight maiden schedule in mid-2015, central selection in Dhaka brought together top eager school learners and sparked immediate calls for divisional rounds outside the capital.',
        ],
      },
      {
        id: 'y2015-school',
        year: '2015',
        edition: '1st BdJSO',
        stage: 'School Olympiad',
        stageBn: 'পাইওনিয়ার স্কুল আমন্ত্রণ ও বিজ্ঞান কংগ্রেস সেতু',
        title: 'Pioneer School Invitationals Across Bangla & English-Medium Schools',
        titleBn: 'বাংলা ও ইংরেজি মাধ্যমের প্রথম সারির বিদ্যালয়ে বিডিজেএসও আমন্ত্রণ ও বাছাই',
        dateLabel: 'Jun – Aug 2015',
        venueOrScope: 'Partner Schools & Children’s Science Congress Alumni',
        sourceLabel: 'SPSBZone × BdJSO',
        sourceUrl: 'https://www.facebook.com/SPSBZone',
        excerpt:
          'SPSB leaned on its Children’s Science Congress (est. 2013) school network to introduce BdJSO directly to curious 12–15-year-old learners.',
        highlights: [
          'Connected Bangla & English-medium schools with international IJSO syllabi',
          'Printed and distributed Bangladesh’s very first bilingual BdJSO sample papers',
          'Guided young researchers from school science fairs toward olympiad rigor',
        ],
        fullStory: [
          'Drawing from SPSB’s Children’s Science Congress school alumni gave the inaugural 2015 BdJSO an eager, prepared base of young experimenters.',
        ],
      },
      {
        id: 'y2015-activation',
        year: '2015',
        edition: '1st BdJSO',
        stage: 'Activation',
        stageBn: '‘জার্নী টু আইজেএসও’ প্রতিষ্ঠা ও স্বেচ্ছাসেবক দল',
        title: '“Journey to IJSO” Launch Briefings & Founding SPSB Volunteer Corps',
        titleBn: 'বাংলাদেশে আইজেএসও যাত্রার সূচনা ঘোষণা ও প্রতিষ্ঠাতা স্বেচ্ছাসেবক দল গঠন',
        dateLabel: '2013 Admission – Aug 2015 Launch',
        venueOrScope: 'SPSB & BFF Headquarters · BUET & DU Mentors',
        sourceLabel: 'facebook.com/SPSBZone',
        sourceUrl: 'https://www.facebook.com/SPSBZone',
        excerpt:
          'Following Bangladesh’s 2013 IJSO entry, SPSB founders, university faculty, and communicators built the founding volunteer core that ignited BdJSO.',
        highlights: [
          'Formalized joint governance between SPSB & Bangladesh Freedom Foundation',
          'Mobilized founding BUET & University of Dhaka question setters',
          'Started an unbroken 12-year youth science movement through 2026',
        ],
        fullStory: [
          'After Bangladesh’s 2013 IJSO admission, Munir Hasan, Dr. Farseem Mannan Mohammady, BFF leaders, and university science volunteers laid the foundation in early 2015 that still powers Bangladesh’s 17,000+ youth science community.',
        ],
      },
    ],
  },
];
