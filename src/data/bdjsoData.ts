export type Discipline = 'Physics' | 'Chemistry' | 'Biology';
export type OlympiadCategory = 'Primary' | 'Junior' | 'Secondary';
export type PageRoute =
  | 'home'
  | 'events'
  | 'preparation'
  | 'quiz-arena'
  | 'blog'
  | 'executives'
  | 'result'
  | 'ijso'
  | 'sponsors'
  | 'payment'
  | 'contact';

export type QuizTrack = 'weekly' | 'monthly';

export interface QuizQuestion {
  id: string;
  track: QuizTrack;
  discipline: Discipline;
  category: OlympiadCategory;
  yearTag: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface PastPaperItem {
  id: string;
  title: string;
  year: number;
  round: 'Regional' | 'National' | 'Camp Selection';
  category: string;
  language: 'Bangla' | 'English';
  durationMinutes: number;
  questionCount: number;
  topics: string[];
  sampleProblems: {
    discipline: Discipline;
    question: string;
    solution: string;
  }[];
}

export interface EventItem {
  id: string;
  title: string;
  status: 'Upcoming' | 'Completed';
  date: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
  imageUrl: string;
  fallbackImage: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  topic: string;
  imageUrl: string;
  fallbackImage: string;
  excerpt: string;
  content: string[];
}

export interface CommitteeMember {
  id: string;
  name: string;
  role: string;
  affiliation: string;
  discipline: string;
  panel: 'coordinators' | 'core_team' | 'volunteers';
  year: string;
  initials: string;
}

export interface PartnerLogo {
  id: string;
  name: string;
  role: string;
  logoUrl: string;
  websiteUrl: string;
}

export interface IjsoYearRecord {
  year: string;
  host: string;
  silver: number;
  bronze: number;
  note: string;
  pending?: boolean;
}

export interface BookItem {
  title: string;
  author: string;
  publisher?: string;
  notes: string;
}

export interface BookSubjectGroup {
  subject: string;
  books: BookItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  fallbackUrl: string;
  caption: string;
}

export const BDJSO_MEDIA = {
  logo: '/assets/bdjso/media/bdjso-logo.png',
  heroMain: '/assets/bdjso/media/hero-main.jpg',
  heroNight: '/assets/bdjso/media/hero-night.jpg',
  aboutPhoto: '/assets/bdjso/media/about-photo.jpg',
  campPhoto: '/assets/bdjso/media/camp-photo.jpg',
  ijsoTeamPhoto: '/assets/bdjso/media/ijso-2026-team.jpg',
  ijso2026Press: '/assets/bdjso/media/ijso-2026-press.jpg',
  ijso2026Squad: '/assets/bdjso/media/ijso-2026-squad.jpg',
  ijso2025Team: '/assets/bdjso/media/ijso-2025-team.jpg',
  ijso2025Mentors: '/assets/bdjso/media/ijso-2025-mentors.jpg',
  nationalRoundPhoto: '/assets/bdjso/media/hero-night.jpg',
  nationalRound2: '/assets/bdjso/media/national-round-2.jpg',
  schoolOlympiadPhoto: '/assets/bdjso/media/school-olympiad.jpg',
  chunarughatPhoto: '/assets/bdjso/media/school-chunarughat.jpg',
  netrokonaPhoto: '/assets/bdjso/media/netrokona.jpg',
  prepHallPhoto: '/assets/bdjso/media/prep-hall.jpg',
  teamGroupPhoto: '/assets/bdjso/media/team-group.jpg',
  fallbackLab: '/assets/bdjso/media/hero-main.jpg',
  fallbackHall: '/assets/bdjso/media/national-round-2.jpg',
  fallbackChem: '/assets/bdjso/media/camp-photo.jpg',
  fallbackMedals: '/assets/bdjso/media/ijso-2025-team.jpg',
};

export const OFFICIAL_RESOURCES = {
  registrationUrl: '#register',
  rulesPdf: '/assets/bdjso/pdfs/BDJSO_Statutes_and_Regulations.pdf',
  oldQuestionsPdf: '/assets/bdjso/pdfs/BdJSO_Categorized_Links.pdf',
  bookListPdf: '/assets/bdjso/pdfs/BDJSO_Recommended_Reading_List.pdf',
  primaryResultPdf: '/assets/bdjso/pdfs/BdJSO_2026_Result_Primary.pdf',
  juniorResultPdf: '/assets/bdjso/pdfs/BdJSO_2026_Result_Junior.pdf',
  secondaryResultPdf: '/assets/bdjso/pdfs/BdJSO_2026_Result_Secondary.pdf',
};

export const PARTNER_LOGOS: PartnerLogo[] = [
  {
    id: 'p-spsb',
    name: 'Society for the Popularization of Science, Bangladesh (SPSB)',
    role: 'Principal Organizer',
    logoUrl: '/assets/bdjso/partners/spsb.png',
    websiteUrl: 'https://spsb.org',
  },
  {
    id: 'p-bff',
    name: 'Bangladesh Freedom Foundation (BFF)',
    role: 'Co-Organizer',
    logoUrl: '/assets/bdjso/partners/bff.png',
    websiteUrl: 'https://freedomfound.org',
  },
  {
    id: 'p-ijso',
    name: 'International Junior Science Olympiad (IJSO)',
    role: 'Global Body',
    logoUrl: '/assets/bdjso/partners/ijso.png',
    websiteUrl: 'https://www.ijsoweb.org',
  },
  {
    id: 'p-bdosn',
    name: 'Bangladesh Open Source Network (BdOSN)',
    role: 'Outreach Partner',
    logoUrl: '/assets/bdjso/partners/bdosn.png',
    websiteUrl: 'https://bdosn.org',
  },
  {
    id: 'p-rokomari',
    name: 'Rokomari',
    role: 'Book Partner',
    logoUrl: '/assets/bdjso/partners/rokomari.png',
    websiteUrl: 'https://www.rokomari.com',
  },
  {
    id: 'p-jamuna',
    name: 'Jamuna TV',
    role: 'Broadcast Partner',
    logoUrl: '/assets/bdjso/partners/jamuna.png',
    websiteUrl: 'https://www.jamuna.tv',
  },
  {
    id: 'p-tbs',
    name: 'The Business Standard',
    role: 'Media Partner',
    logoUrl: '/assets/bdjso/partners/tbs.png',
    websiteUrl: 'https://www.tbsnews.net',
  },
  {
    id: 'p-maslab',
    name: 'Maksudul Alam Science Laboratory (MASLab)',
    role: 'Practical Lab Partner',
    logoUrl: '/assets/bdjso/partners/partner-1.png',
    websiteUrl: 'https://spsb.org/MASLab',
  },
  {
    id: 'p-bigganchinta',
    name: 'BigganChinta (বিজ্ঞানচিন্তা)',
    role: 'Science Magazine Partner',
    logoUrl: '/assets/bdjso/partners/partner-2.png',
    websiteUrl: 'https://www.bigganchinta.com',
  },
  {
    id: 'p-kishoralo',
    name: 'Kishor Alo (কিশোর আলো)',
    role: 'Youth Magazine Partner',
    logoUrl: '/assets/bdjso/partners/partner-3.png',
    websiteUrl: 'https://www.kishoralo.com',
  },
  {
    id: 'p-odommo',
    name: 'Odommo Medhabi Program (ACI)',
    role: 'Scholarship & Outreach Partner',
    logoUrl: '/assets/bdjso/partners/partner-4.png',
    websiteUrl: 'https://www.aci-bd.com',
  },
  {
    id: 'p-iubat',
    name: 'International University of Business Agriculture and Technology (IUBAT)',
    role: 'National Host Partner',
    logoUrl: '/assets/bdjso/partners/partner-5.png',
    websiteUrl: 'https://iubat.edu',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g-1',
    url: BDJSO_MEDIA.heroMain,
    fallbackUrl: BDJSO_MEDIA.fallbackLab,
    caption: 'BdJSO 2026 National Delegation & Olympiad Highlights',
  },
  {
    id: 'g-2',
    url: BDJSO_MEDIA.nationalRoundPhoto,
    fallbackUrl: BDJSO_MEDIA.fallbackHall,
    caption: '12th BdJSO 2026 National Round at IUBAT Campus, Uttara, Dhaka',
  },
  {
    id: 'g-3',
    url: BDJSO_MEDIA.ijsoTeamPhoto,
    fallbackUrl: BDJSO_MEDIA.fallbackMedals,
    caption: '6-Member Team Bangladesh for 23rd IJSO 2026 in Sofia, Bulgaria',
  },
  {
    id: 'g-4',
    url: '/assets/bdjso/events/glimpse-national-1.jpg',
    fallbackUrl: BDJSO_MEDIA.fallbackHall,
    caption: 'National Round Prize Giving & Winners Celebration at IUBAT',
  },
  {
    id: 'g-5',
    url: BDJSO_MEDIA.campPhoto,
    fallbackUrl: BDJSO_MEDIA.fallbackChem,
    caption: 'National Science Camp laboratory and analytical training',
  },
  {
    id: 'g-6',
    url: BDJSO_MEDIA.schoolOlympiadPhoto,
    fallbackUrl: BDJSO_MEDIA.fallbackHall,
    caption: 'Chunarughat School Olympiad — Habiganj District',
  },
  {
    id: 'g-7',
    url: BDJSO_MEDIA.netrokonaPhoto,
    fallbackUrl: BDJSO_MEDIA.fallbackHall,
    caption: 'BdJSO Regional Outreach Session in Netrokona',
  },
  {
    id: 'g-8',
    url: BDJSO_MEDIA.teamGroupPhoto,
    fallbackUrl: BDJSO_MEDIA.fallbackLab,
    caption: 'BdJSO Academic Team, Volunteers & Mentors',
  },
  {
    id: 'g-9',
    url: '/assets/bdjso/events/glimpse-national-2.jpg',
    fallbackUrl: BDJSO_MEDIA.fallbackHall,
    caption: 'Students competing intently during the National Analytical Round',
  },
  {
    id: 'g-10',
    url: '/assets/bdjso/events/glimpse-national-3.jpg',
    fallbackUrl: BDJSO_MEDIA.fallbackHall,
    caption: 'Opening assembly & scientific orientation across categories',
  },
  {
    id: 'g-11',
    url: '/assets/bdjso/events/glimpse-camp-1.jpg',
    fallbackUrl: BDJSO_MEDIA.fallbackLab,
    caption: 'Hands-on wet-lab physics & chemistry training session',
  },
  {
    id: 'g-12',
    url: '/assets/bdjso/events/glimpse-ijso-stage.jpg',
    fallbackUrl: BDJSO_MEDIA.fallbackMedals,
    caption: 'Team Bangladesh carrying the red-and-green flag at IJSO',
  },
  {
    id: 'g-13',
    url: '/assets/bdjso/events/savar-2026.jpg',
    fallbackUrl: BDJSO_MEDIA.fallbackHall,
    caption: 'Savar Activation Workshop — Preparing regional school participants',
  },
  {
    id: 'g-14',
    url: '/assets/bdjso/events/keraniganj-2026.jpg',
    fallbackUrl: BDJSO_MEDIA.fallbackHall,
    caption: 'Keraniganj District Outreach & Olympiad Orientation',
  },
  {
    id: 'g-15',
    url: '/assets/bdjso/events/lalkuthi-2026.jpg',
    fallbackUrl: BDJSO_MEDIA.fallbackHall,
    caption: 'Lalkuthi Primary Science Workshop — Early scientific inquiry',
  },
  {
    id: 'g-16',
    url: '/assets/bdjso/events/ijso-2025-reception.jpg',
    fallbackUrl: BDJSO_MEDIA.fallbackMedals,
    caption: '22nd IJSO 2025 Sochi Bronze-Winning Delegation Reception',
  },
];

export const LEADERSHIP_SPOTLIGHT = {
  name: 'Farseem Mannan Mohammady',
  role: 'General Secretary, SPSB & Country Coordinator, IJSO',
  organization: 'Bangladesh Junior Science Olympiad',
  imageUrl: BDJSO_MEDIA.teamGroupPhoto,
  fallbackImage: BDJSO_MEDIA.fallbackLab,
  quote:
    'Since its inception in 2015, the Bangladesh Junior Science Olympiad has been dedicated to discovering, inspiring, and nurturing young scientific talents through Olympiad-based learning. With 48 international medals across twelve editions, our goal is simple: to help every curious student across Bangladesh move beyond memorization and ask "Why?" and "How?" on the global scientific stage.',
};

export const MENTORS_TABS = [
  {
    id: 'munir',
    execId: 'coord-munir-hasan',
    name: 'Munir Hasan',
    role: 'President, SPSB & Chief Organizer',
    affiliation: 'Society for the Popularization of Science, Bangladesh',
    imageUrl:
      'https://drive.google.com/thumbnail?id=1hpsFRz85BRz2TTttxCzVxtbiQhn4I_I7&sz=w1000',
    fallbackImage: BDJSO_MEDIA.fallbackHall,
    message:
      'Over the past 12 editions, BdJSO has grown into a nationwide movement engaging tens of thousands of students from schools, colleges, and madrasahs across 64 districts—completely free of registration cost so no talent is left behind.',
  },
  {
    id: 'farseem',
    execId: 'lead-farseem',
    name: 'Farseem Mannan Mohammady',
    role: 'General Secretary, SPSB & IJSO Country Coordinator',
    affiliation: 'Academic & International Delegation Leadership',
    imageUrl:
      'https://drive.google.com/thumbnail?id=1S2A6zpfgZsz4YgytPqocO2jwJ8GE6FyU&sz=w1000',
    fallbackImage: BDJSO_MEDIA.fallbackMedals,
    message:
      'From the Online Preliminary and Dhaka National Round at IUBAT to the National Camp and Team Selection Camp, our continuous holistic evaluation ensures the six students sent to Sofia, Bulgaria represent the very best of Bangladesh.',
  },
  {
    id: 'rezaul',
    execId: 'lead-rezaul',
    name: 'Rezaul Islam',
    role: 'Organizing Secretary & SPSB Program Executive',
    affiliation: 'National & District Operations',
    imageUrl:
      'https://drive.google.com/thumbnail?id=1L1-eMdeJmwQoe41yvPznqJ0IfYQ4FtAS&sz=w1000',
    fallbackImage: BDJSO_MEDIA.fallbackHall,
    message:
      'Through regional school olympiads like Chunarughat and online nationwide rounds, our volunteers and mentors bring hands-on scientific problem solving to every corner of the country.',
  },
  {
    id: 'mahmud',
    execId: 'lead-mahmud-mim',
    name: 'Mahmud Mim',
    role: 'Coordinator & Advisor, SPSB',
    affiliation: 'BdJSO Scientific & Academic Wing',
    imageUrl:
      'https://drive.google.com/thumbnail?id=1VgFnKLnKcc3zwdM3-jhAAi0EYE-qfE3Y&sz=w1000',
    fallbackImage: BDJSO_MEDIA.fallbackChem,
    message:
      'We evaluate students not on a single exam score alone, but across written tests, wet-laboratory experiments, problem-solving sessions, teamwork, and curiosity throughout the residential National and Team Selection Camps.',
  },
];

export interface RoadToBdjsoStep {
  step: string;
  phase: 'Access' | 'Screening' | 'National' | 'Training' | 'Global';
  title: string;
  titleBn: string;
  date: string;
  venue: string;
  funnelMetric: string;
  funnelPercent: number;
  format: string;
  categories: string;
  description: string;
  highlights: string[];
  actionLabel: string;
  actionTarget: PageRoute | string;
}

export const ROAD_TO_BDJSO_STEPS: RoadToBdjsoStep[] = [
  {
    step: '01',
    phase: 'Access',
    title: 'Registration (Online & Activation Schools Offline)',
    titleBn: 'অনলাইন নিবন্ধন ও অ্যাক্টিভেশন স্কুলে সরাসরি (অফলাইন) নিবন্ধন',
    date: 'Annual Registration Window',
    venue: 'online.bdjso.org & Volunteer-Visited Activation Schools',
    funnelMetric: '18,000+ Registrants',
    funnelPercent: 100,
    format: 'Online Portal + Offline at Activation Schools (৳0 Fee)',
    categories: 'Primary (3–5) · Junior (6–8) · Secondary (9–11 & SSC)',
    description:
      'Registration is conducted online at online.bdjso.org. Additionally, at selected schools where BdJSO activation programs take place and volunteers visit in person, students can complete offline registration directly on campus.',
    highlights: [
      'Primary registration happens online via online.bdjso.org (৳0 free)',
      'Offline registration is available only at activation schools visited by volunteers',
      'Equal opportunity across Bangla Medium, English Version, English Medium & Madrasah',
    ],
    actionLabel: 'Open Registration Portal',
    actionTarget: 'https://online.bdjso.org',
  },
  {
    step: '02',
    phase: 'Screening',
    title: 'Online Screening Round (For All Registrants)',
    titleBn: 'সবার জন্য অনলাইন বাছাই পর্ব',
    date: 'After Registration Closes',
    venue: 'online.bdjso.org · All Registered Students',
    funnelMetric: 'All Registrants Compete',
    funnelPercent: 86,
    format: 'Nationwide Online Preliminary Test',
    categories: 'All Categories · Separate Question Sets',
    description:
      'Once registration closes, every registered student takes part in a nationwide online screening round. Only students selected from this online screening advance to the Regional Olympiad stage.',
    highlights: [
      'Mandatory online screening round open to all registered participants',
      'Tests conceptual reasoning in Physics, Chemistry, and Biology',
      'Only selected qualifiers earn eligibility for Regional & E-Olympiad rounds',
    ],
    actionLabel: 'Practice in Quiz Arena',
    actionTarget: 'quiz-arena',
  },
  {
    step: '03',
    phase: 'Screening',
    title: 'Regional, Combined Online & Remote School Olympiads',
    titleBn: 'আঞ্চলিক, সমন্বিত অনলাইন ও প্রত্যন্ত স্কুল অলিম্পিয়াড',
    date: 'Post-Screening Stage',
    venue: 'Regional Host Cities · online.bdjso.org · Remote Schools',
    funnelMetric: '3 Qualification Tracks',
    funnelPercent: 68,
    format: 'Physical Regional · Combined Online · School Club Rounds',
    categories: 'Qualifiers from Step 02 + Remote School Entrants',
    description:
      'Students selected from the online screening compete in physical Regional Olympiads. In areas without a physical regional host, all qualified students compete together in a combined Online Olympiad—alongside local School Olympiads run in remote areas by schools or science clubs.',
    highlights: [
      'Online screening qualifiers compete in designated Regional Olympiads',
      'Regions without a physical venue join a combined Online Olympiad together',
      'Remote schools & science clubs host dedicated grassroots School Olympiads',
    ],
    actionLabel: 'Explore 2026 Events',
    actionTarget: 'events',
  },
  {
    step: '04',
    phase: 'National',
    title: 'National Olympiad Festival',
    titleBn: 'জাতীয় পর্ব (নির্ধারিত ভেন্যুতে)',
    date: 'Annual National Round',
    venue: 'Selected Host Institution / Venue (Announced Yearly)',
    funnelMetric: '~500 Finalists · 59 Winners',
    funnelPercent: 50,
    format: 'Day-Long Written Exam & Science Festival',
    categories: 'Primary · Junior · Secondary · Special',
    description:
      'Only students selected from the Regional Olympiads, combined Online Olympiad, and School Olympiads qualify to participate in the National Round—hosted at a designated institution announced each year, where national winners are recognized and top performers advance to camp.',
    highlights: [
      'Strictly open to selected qualifiers from Regional, Online & School rounds',
      'Hosted jointly by SPSB & BFF at an announced host venue each year',
      'Recognizes national winners; top scorers advance to the National Camp',
    ],
    actionLabel: 'View Latest National Results',
    actionTarget: 'result',
  },
  {
    step: '05',
    phase: 'Training',
    title: 'National Science Camp',
    titleBn: 'জাতীয় বিজ্ঞান ক্যাম্প',
    date: 'Post-National Camp',
    venue: 'Residential Training Venue & Science Lab',
    funnelMetric: 'Top ~50–60 Campers',
    funnelPercent: 36,
    format: 'Problem Solving & Hands-On Lab Clinics',
    categories: 'IJSO-Eligible Age Cohort (Under 16)',
    description:
      'The highest-scoring national finalists enter an intensive residential camp featuring lectures by university faculty, conceptual problem sets, and experimental foundations across all three core sciences.',
    highlights: [
      'Mentorship led by university faculty & veteran IJSO medalist alumni',
      'Covers mechanics, optics, titration, stoichiometry & microscopy',
      'Bridges school theory directly with international Olympiad rigor',
    ],
    actionLabel: 'Explore Past Papers & Books',
    actionTarget: 'preparation',
  },
  {
    step: '06',
    phase: 'Training',
    title: 'Team Selection Camp',
    titleBn: 'টিম সিলেকশন ক্যাম্প',
    date: 'Selection Camp Window',
    venue: 'Designated Laboratory & Academic Center',
    funnelMetric: 'Final Shortlist Cohort',
    funnelPercent: 26,
    format: 'Advanced Theory & Wet-Lab Tasks',
    categories: 'Eligible Under-16 Cohort (IJSO Rule)',
    description:
      'Shortlisted campers complete high-intensity mock IJSO papers and real laboratory experiments evaluated strictly by the BdJSO Scientific Committee.',
    highlights: [
      'Dedicated wet-lab prep addressing 40% practical IJSO weighting',
      'Calibrated optical benches, burette readings & error analysis',
      'Timed written tests mirror official international exam length',
    ],
    actionLabel: 'See Events & Camps',
    actionTarget: 'events',
  },
  {
    step: '07',
    phase: 'Training',
    title: 'Continuous Holistic Evaluation',
    titleBn: 'ধারাবাহিক ও সামগ্রিক মূল্যায়ন',
    date: 'Throughout Camp Season',
    venue: 'Academic & Scientific Committee Review',
    funnelMetric: 'Multi-Factor Merit Ranking',
    funnelPercent: 18,
    format: 'Written · Practical · Teamwork · Interview',
    categories: 'Individual & Collaborative Scoring',
    description:
      'Rather than selecting solely from a single exam score, mentors evaluate consistency across theory exams, laboratory precision, collaborative teamwork, analytical growth, and interviews.',
    highlights: [
      'Prevents single-day test luck from deciding global selection',
      'Measures lab safety, precision graphing & peer collaboration',
      'Tracks continuous improvement across every camp assignment',
    ],
    actionLabel: 'Read Camp Guides & Stories',
    actionTarget: 'blog',
  },
  {
    step: '08',
    phase: 'National',
    title: 'Team Bangladesh Announcement',
    titleBn: 'চূড়ান্ত ৬ সদস্যের বাংলাদেশ দল ঘোষণা',
    date: 'Pre-Departure Season',
    venue: 'Official Press Briefing & Pre-Departure Lab',
    funnelMetric: '6 Official Delegates',
    funnelPercent: 12,
    format: 'Official Announcement & Pre-Departure Training',
    categories: '6 Students + Team Leaders',
    description:
      'Six top young scientists are unveiled as Team Bangladesh at the official press briefing before completing final pre-departure experimental polishing under SPSB leaders.',
    highlights: [
      'Unveiled jointly by SPSB & BFF leadership and academic mentors',
      'Intensive pre-departure wet-lab bootcamps prior to travel',
      'Guided by the official IJSO Country Coordinator & team leaders',
    ],
    actionLabel: 'Meet Team Bangladesh',
    actionTarget: 'ijso',
  },
  {
    step: '09',
    phase: 'Global',
    title: 'International Junior Science Olympiad (IJSO)',
    titleBn: 'আন্তর্জাতিক জুনিয়র সায়েন্স অলিম্পিয়াড (IJSO)',
    date: 'December (Annually)',
    venue: 'Host Country Announced Each Year · ~50 Nations',
    funnelMetric: 'Global Podium · 48 Medals So Far',
    funnelPercent: 100,
    format: 'MCQ · Theoretical · Team Experimental',
    categories: 'Official International Olympiad Stage',
    description:
      'Team Bangladesh competes against under-16 delegates from around 50 countries in the annual host nation across three international rounds—carrying forward a legacy of 48 IJSO medals (15 Silver, 33 Bronze) since 2015.',
    highlights: [
      '30% MCQ + 30% Theory + 40% Group Experimental assessment',
      'Held annually in a different host country around the world',
      'Representing Bangladesh’s scientific curiosity on the global stage',
    ],
    actionLabel: 'Explore IJSO Medal History',
    actionTarget: 'ijso',
  },
];

export const PREP_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'First Stage (Foundation)',
    description:
      'Finish your current class science book first. Try to understand every concept deeply by cultivating the habit of asking "Why?" and "How?"',
  },
  {
    step: '02',
    title: 'Second Stage (Advanced)',
    description:
      'Learn the science and math textbooks for the next higher grade—focusing on mathematical problem solving, geometry, logic, and scientific thinking.',
  },
  {
    step: '03',
    title: 'Third Stage (Reference)',
    description:
      'Study selected chapters from international reference texts such as Campbell Biology, University Physics (Young & Freedman), and Ebbing-Gammon Chemistry.',
  },
  {
    step: '04',
    title: 'Fourth Stage (Verification)',
    description:
      'Identify and fix weaknesses by practicing past regional, national, and IJSO question banks from previous years.',
  },
];

export const RECOMMENDED_BOOKS: BookSubjectGroup[] = [
  {
    subject: 'Physics',
    books: [
      {
        title: 'Physics 1st Part (Padarthabigyaner Prothom Path)',
        author: 'Muhammad Zafar Iqbal',
        publisher: 'Tamrolipi',
        notes:
          'Written for grades 9–10; read the entire book and attempt all end-of-chapter problems to build rock-solid intuition.',
      },
      {
        title: 'University Physics With Modern Physics (14th Edition)',
        author: 'Young and Freedman',
        publisher: 'Pearson',
        notes:
          'Focus chapters: 1–8, 11 (excl. Torque), 12 (excl. Bernoulli), 13, 14 (excl. Physical pendulum), 17–19, 21, 23, 25, 26, 27 (right-hand rule), and 34.',
      },
    ],
  },
  {
    subject: 'Chemistry',
    books: [
      {
        title: 'General Chemistry (Parts 1–4)',
        author: 'Ebbing & Gammon',
        publisher: 'Cengage Learning',
        notes:
          'Written in an accessible style; reading the first four parts solidifies foundational atomic, bonding, and reaction concepts.',
      },
      {
        title: 'Chemistry (Selected Chapters)',
        author: 'Raymond Chang',
        publisher: 'McGraw-Hill Education',
        notes:
          'Focus chapters: 1–6, 8, 9, 11–16, 19, and 23, paired with end-of-chapter quantitative problems aligned with the IJSO syllabus.',
      },
    ],
  },
  {
    subject: 'Biology',
    books: [
      {
        title: 'Higher Secondary Zoology & Botany',
        author: 'Gazi Azmal & Abul Hasan',
        publisher: 'Gazi Publisher / Hasan Book House',
        notes:
          'Essential Bangladeshi higher-secondary reference texts for taxonomy, physiology, genetics, and plant science.',
      },
      {
        title: 'Campbell Biology',
        author: 'Reece, Urry, Cain',
        publisher: 'Pearson',
        notes:
          'Comprehensive visual progression from cell structure to scientific skills and experimental problem solving.',
      },
      {
        title: 'Biology',
        author: 'Raven, Johnson, Mason, Losos, Singer',
        publisher: 'McGraw-Hill Higher Education',
        notes:
          'Completes advanced theoretical and experimental preparation alongside Campbell Biology.',
      },
    ],
  },
];

export const EVENTS_LIST: EventItem[] = [
  {
    id: 'evt-ijso-2026',
    title: '23rd International Junior Science Olympiad (IJSO 2026)',
    status: 'Upcoming',
    date: 'December 2 – 9, 2026',
    location: 'Sofia, Bulgaria',
    type: 'Announcement',
    imageUrl: BDJSO_MEDIA.ijsoTeamPhoto,
    fallbackImage: BDJSO_MEDIA.fallbackMedals,
    summary:
      'A six-member team of young Bangladeshi scientists is set to fly the red-and-green flag at the 23rd IJSO 2026 in Sofia, competing with ~50 countries.',
    highlights: [
      '6-member Bangladesh National Team selected via National & Selection Camps',
      'Evaluates under-16 students across MCQ, Theoretical, and Team Experimental rounds',
      'Won 3 Bronze medals at the 23rd IJSO 2026 — lifting Bangladesh to 48 medals (15 Silver, 33 Bronze)',
    ],
  },
  {
    id: 'evt-nat-2026',
    title: '12th BdJSO 2026 National Round — IUBAT Campus',
    status: 'Completed',
    date: 'August 28, 2026',
    location: 'IUBAT Campus, Uttara, Dhaka',
    type: 'Event',
    imageUrl: BDJSO_MEDIA.nationalRoundPhoto,
    fallbackImage: BDJSO_MEDIA.fallbackHall,
    summary:
      'Approximately 400 students selected through School Olympiads and the Online Preliminary Round competed in Dhaka, producing 59 National Winners.',
    highlights: [
      '400+ national finalists across Primary, Junior, Secondary & Special categories',
      '59 National Winners awarded and ~40 invited to the National Science Camp',
      'Integrated Physics, Chemistry, and Biology analytical problems',
    ],
  },
  {
    id: 'evt-online-2026',
    title: '12th BdJSO Online Preliminary Round',
    status: 'Completed',
    date: 'August 22, 2026',
    location: 'online.bdjso.org (Nationwide)',
    type: 'Announcement',
    imageUrl: BDJSO_MEDIA.aboutPhoto,
    fallbackImage: BDJSO_MEDIA.fallbackLab,
    summary:
      'Over 11,000+ registered students from Bangla Medium, English Version, English Medium, and madrasahs participated simultaneously online.',
    highlights: [
      '100% free registration across all 64 districts of Bangladesh',
      'Open to Class 3–10, SSC 2026 examinees, and Class 11 (born on/after Jan 1, 2011)',
      'Direct qualification gateway to the Dhaka National Round',
    ],
  },
  {
    id: 'evt-chunarughat-2026',
    title: 'Chunarughat School Olympiad — Habiganj District',
    status: 'Completed',
    date: 'August 14, 2026',
    location: 'Dakshina Charan Pilot High School, Habiganj',
    type: 'School Olympiad',
    imageUrl: BDJSO_MEDIA.schoolOlympiadPhoto,
    fallbackImage: BDJSO_MEDIA.fallbackHall,
    summary:
      'The opening School Olympiad of the 12th BdJSO 2026 season brought rural science enthusiasts together with hands-on mentorship and quiz sessions.',
    highlights: [
      'Grassroots district outreach led by SPSB volunteers and mentors',
      'On-spot science workshops and conceptual orientation for school students',
      'Part of BdJSO’s 64-district inclusive science popularization mission',
    ],
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-ijso-2026-sofia',
    title: 'Six-Member Bangladesh Squad Ready for 23rd IJSO in Sofia, Bulgaria',
    author: 'BdJSO Academic Desk',
    authorRole: 'Society for the Popularization of Science, Bangladesh (SPSB)',
    date: 'November 26, 2026',
    readTime: '4 min read',
    topic: 'IJSO Delegation',
    imageUrl: BDJSO_MEDIA.ijsoTeamPhoto,
    fallbackImage: '/assets/bdjso/events/ijso-2026-press-full.jpg',
    excerpt:
      'Bangladesh sends Abrar Jahin Pathan, Ahmed Saad, Mohammad Saifan Haydar, Kazi Sunehra Islam Samriddhi, Marzana Manha, and Nashwan Haq Mahir to Sofia (Dec 2–9).',
    content: [
      'A six-member team of young Bangladeshi scientists is set to represent the country at the 23rd International Junior Science Olympiad (IJSO 2026) in Sofia, Bulgaria from December 2 to 9, 2026, competing against under-16 students from ~50 nations.',
      'The six delegates are Abrar Jahin Pathan (Maple Leaf International School), Ahmed Saad (St. Joseph International School), Mohammad Saifan Haydar (St. Joseph International School), Kazi Sunehra Islam Samriddhi (S.F.X. Green Herald International School), Junior National Champion Marzana Manha (S.F.X. Green Herald International School), and Nashwan Haq Mahir (Dhaka Residential Model College).',
      'Led by Team Leader Dr. Farseem Mannan Mohammady (Professor of EEE, BUET & General Secretary, SPSB) alongside Assistant Team Leader Md. Rezaul Islam and Academic Coordinator Farzana Akter, the squad was introduced at a press conference on November 26 at Bishwo Shahitto Kendro attended by Munir Hasan (President, SPSB), Sazzadur Rahman Chowdhury (Executive Director, BFF), and Nasir Khan (Treasurer, SPSB).',
      'Since 40% of IJSO marks come from experimental tasks, the team completed intensive wet-laboratory training starting September 15 at Masudul Alam Science Laboratory (MassLab) in Dhanmondi.',
    ],
  },
  {
    id: 'blog-iubat-national-2026',
    title: '১২তম বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াডের জাতীয় উৎসবের পর্দা নামল (IUBAT Finale)',
    author: 'SPSB National Desk',
    authorRole: '12th BdJSO National Round · IUBAT, Uttara',
    date: 'August 28, 2026',
    readTime: '4 min read',
    topic: 'National Round',
    imageUrl: '/assets/bdjso/events/national-iubat-banner.jpg',
    fallbackImage: BDJSO_MEDIA.nationalRoundPhoto,
    excerpt:
      'উত্তরার আইইউবিএটি ক্যাম্পাসে ৪০০+ শিক্ষার্থীর অংশগ্রহণে ৫৯ জন জাতীয় বিজয়ী এবং ড. আবেদ চৌধুরীর অনুপ্রেরণামূলক প্রশ্নোত্তর পর্ব অনুষ্ঠিত হয়েছে।',
    content: [
      'উত্তরার ইন্টারন্যাশনাল ইউনিভার্সিটি অব বিজনেস অ্যাগ্রিকালচার অ্যান্ড টেকনোলজি (IUBAT) ক্যাম্পাসে উৎসবমুখর পরিবেশে অনুষ্ঠিত হলো ১২তম বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াড ২০২৬-এর জাতীয় পর্ব। ১১,০০০+ নিবন্ধিত শিক্ষার্থীর মধ্য থেকে অনলাইন ও স্কুল অলিম্পিয়াডের মাধ্যমে বাছাইকৃত প্রায় ৪০০ শিক্ষার্থী চূড়ান্ত পর্বে অংশ নেয়।',
      'সমাপনী অনুষ্ঠানে প্রধান অতিথি ছিলেন আইইউবিএটি-র উপাচার্য অধ্যাপক ড. আব্দুর রব এবং বিশেষ অতিথি হিসেবে উপস্থিত ছিলেন প্রখ্যাত জিনবিজ্ঞানী ড. আবেদ চৌধুরী। ড. আবেদ চৌধুরী তরুণদের কেবল এআই-এর ওপর নির্ভর না করে নিজেদের মেধা খাটিয়ে নতুন নতুন বৈজ্ঞানিক সমস্যার সমাধান করার আহ্বান জানান।',
      'আয়োজনে যৌথভাবে ছিল বাংলাদেশ বিজ্ঞান জনপ্রিয়করণ সমিতি (SPSB) ও বাংলাদেশ ফ্রিডম ফাউন্ডেশন (BFF); ন্যাশনাল হোস্ট হিসেবে আইইউবিএটি এবং প্লাটিনাম স্পন্সর হিসেবে যুক্ত ছিল আনিসুল হক ফাউন্ডেশন। বিজয়ীদের মধ্য থেকে বাছাইকৃতরা জাতীয় ক্যাম্প ও টিম সিলেকশন ক্যাম্পে অংশগ্রহণ করে।',
    ],
  },
  {
    id: 'blog-chunarughat-school',
    title: 'চুনারুঘাটে অনুষ্ঠিত হলো ১২তম BdJSO-এর প্রথম ‘স্কুল অলিম্পিয়াড’',
    author: 'Seba Science Club & SPSB',
    authorRole: 'Grassroots District Outreach',
    date: 'August 14, 2026',
    readTime: '3 min read',
    topic: 'School Olympiad',
    imageUrl: '/assets/bdjso/events/chunarughat-school-2026.jpg',
    fallbackImage: BDJSO_MEDIA.schoolOlympiadPhoto,
    excerpt:
      'হবিগঞ্জের দক্ষিণা চরণ পাইলট উচ্চ বিদ্যালয়ে জুনিয়র ও সেকেন্ডারি ক্যাটাগরিতে তিন শতাধিক শিক্ষার্থীর অংশগ্রহণে প্রথম স্কুল অলিম্পিয়াড অনুষ্ঠিত হয়েছে।',
    content: [
      'হবিগঞ্জের চুনারুঘাটে দক্ষিণা চরণ পাইলট উচ্চ বিদ্যালয়ে উৎসাহ-উদ্দীপনার মধ্য দিয়ে অনুষ্ঠিত হয় ১২তম বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াড (BdJSO) ২০২৬-এর প্রথম ‘স্কুল অলিম্পিয়াড’। সেবা সায়েন্স ক্লাব স্থানীয় আয়োজক হিসেবে দায়িত্ব পালন করে।',
      'জুনিয়র ও সেকেন্ডারি ক্যাটাগরিতে তিন শতাধিক শিক্ষার্থী বিজ্ঞানভিত্তিক প্রশ্ন সমাধানে অংশগ্রহণ করে, যেখানে সেরা শিক্ষার্থীরা সরাসরি ঢাকায় জাতীয় পর্বে অংশ নেওয়ার সুযোগ অর্জন করে।',
    ],
  },
  {
    id: 'blog-ijso-2025-reception',
    title: '২২তম IJSO ২০২৫ (সোচি, রাশিয়া): ৬টি ব্রোঞ্জ পদকজয়ী বাংলাদেশ দলের সংবর্ধনা',
    author: 'SPSB & BdJSO Editorial',
    authorRole: '22nd IJSO Reception Dispatch',
    date: 'December 13, 2025',
    readTime: '3 min read',
    topic: 'IJSO Delegation',
    imageUrl: '/assets/bdjso/events/ijso-2025-reception.jpg',
    fallbackImage: BDJSO_MEDIA.ijso2025Team,
    excerpt:
      'রাশিয়ার সোচি থেকে ৬ সদস্যের বাংলাদেশ দল শতভাগ ব্রোঞ্জ মেডেল অর্জন করে দেশে ফেরার পর মেন্টর, অভিভাবক ও স্বেচ্ছাসেবকদের নিয়ে সংবর্ধনা অনুষ্ঠিত হয়।',
    content: [
      '২২তম আন্তর্জাতিক জুনিয়র সায়েন্স অলিম্পিয়াড (IJSO 2025) শেষে রাশিয়ার সোচি থেকে দেশে ফেরা বাংলাদেশ দলের সম্মানে এক হৃদয়স্পর্শী সংবর্ধনা অনুষ্ঠানের আয়োজন করা হয়।',
      '৬ সদস্যের বাংলাদেশ দল অংশগ্রহণ করে অর্জন করেছে ৬টি ব্রোঞ্জ মেডেল—যা বাংলাদেশের বৈশ্বিক আইজেএসও পদক সংখ্যাকে ৪৫-এ (১৫ রৌপ্য + ৩০ ব্রোঞ্জ) উন্নীত করে। অনুষ্ঠানে মেন্টর, স্বেচ্ছাসেবক, অভিভাবক ও সংগঠকদের প্রতি কৃতজ্ঞতা জানানো হয়।',
    ],
  },
  {
    id: 'blog-savar-keraniganj-workshops',
    title: 'সাভার, কেরানীগঞ্জ ও রাজশাহীতে ১২তম BdJSO অ্যাক্টিভেশন ওয়ার্কশপ ও স্কুল অলিম্পিয়াড',
    author: 'SPSB Outreach Team',
    authorRole: '64-District Grassroots Expansion',
    date: 'August 20, 2026',
    readTime: '4 min read',
    topic: 'Workshop',
    imageUrl: '/assets/bdjso/events/savar-2026.jpg',
    fallbackImage: '/assets/bdjso/events/keraniganj-2026.jpg',
    excerpt:
      'ঢাকার পার্শ্ববর্তী সাভার ও কেরানীগঞ্জসহ রাজশাহীতে শিক্ষার্থীদের সাথে বিজ্ঞান ও অলিম্পিয়াড কৌশল নিয়ে সরাসরি কর্মশালা অনুষ্ঠিত হয়েছে।',
    content: [
      '১২তম বিডিজেএসও ২০২৬ উপলক্ষ্যে সাভার, কেরানীগঞ্জ এবং রাজশাহী অঞ্চলের একাধিক বিদ্যালয়ে সক্রিয় প্রস্তুতি কর্মশালা ও অ্যাক্টিভেশন প্রোগ্রাম পরিচালিত হয়েছে।',
      'কর্মশালাগুলোতে শিক্ষার্থীরা সরাসরি প্রশ্নোত্তর, পদার্থ-রসায়ন-জীববিজ্ঞানের সমন্বিত চিন্তা এবং অনলাইন প্রিলিমিনারি পরীক্ষার নিয়মাবলি হাতে-কলমে শিখে নিয়েছে।',
    ],
  },
  {
    id: 'blog-lalkuthi-primary',
    title: 'লালকুঠি ও বিভিন্ন প্রাথমিক বিদ্যালয়ে ছোটদের বিজ্ঞান ভাবনা ও অলিম্পিয়াড প্রস্তুতি',
    author: 'BdJSO Primary Outreach',
    authorRole: 'Classes 3–5 Inquiry Initiative',
    date: 'August 11, 2026',
    readTime: '3 min read',
    topic: 'Workshop',
    imageUrl: '/assets/bdjso/events/lalkuthi-2026.jpg',
    fallbackImage: BDJSO_MEDIA.aboutPhoto,
    excerpt:
      'প্রাইমারি ক্যাটাগরির (৩য়–৫ম শ্রেণি) শিক্ষার্থীদের মাঝে “কেন?” ও “কীভাবে?” জানার কৌতূহল ছড়িয়ে দিতে লালকুঠিতে আয়োজিত বিজ্ঞান কর্মশালা।',
    content: [
      'প্রাইমারি ক্যাটাগরির প্রশ্ন সম্পূর্ণ এনসিটিবি প্রাথমিক বিজ্ঞান পাঠ্যবইয়ের ধারণার ওপর ভিত্তি করে তৈরি হয়—তবে মুখস্থবিদ্যা নয়, বরং দৈনন্দিন ঘটনার পেছনের কারণ বোঝাই মূল লক্ষ্য।',
      'লালকুঠি কর্মশালায় কোমলমতি শিক্ষার্থীরা আলো, পানি, উদ্ভিদ ও প্রাকৃতিক পরিবেশ নিয়ে মজার মজার পরীক্ষা-নিরীক্ষায় অংশ নেয়।',
    ],
  },
  {
    id: 'blog-why-and-how',
    title: 'কী পড়বে, কীভাবে পড়বে — Four-Stage BdJSO Study Method',
    author: 'Prof. Dr. Farseem Mannan Mohammady',
    authorRole: 'General Secretary, SPSB & IJSO Country Coordinator',
    date: 'August 30, 2025',
    readTime: '5 min read',
    topic: 'Preparation Strategy',
    imageUrl: BDJSO_MEDIA.prepHallPhoto,
    fallbackImage: '/assets/bdjso/events/glimpse-national-3.jpg',
    excerpt:
      'নিজের শ্রেণির বই থেকে শুরু করে জাফর ইকবালের পদার্থবিজ্ঞান, Young & Freedman, Chang এবং Campbell Biology পর্যন্ত ধাপে ধাপে প্রস্তুতির পূর্ণাঙ্গ গাইড।',
    content: [
      'বিডিজেএসও-তে মুখস্থ করে কোনো লাভ হয় না—তাই বুঝে পড়ো এবং "কেন?" ও "কীভাবে?" প্রশ্ন করার অভ্যাস গড়ে তোলো। প্রথম ধাপে নিজের ক্লাসের বিজ্ঞান বই গভীরভাবে শেষ করো।',
      'দ্বিতীয় ধাপে উপরের শ্রেণির বই ও গাণিতিক সমস্যা (ঐকিক নিয়ম, ত্রিকোণমিতি, জ্যামিতি, লগারিদম, ফাংশন, গ্রাফ ও ভেক্টর) রপ্ত করো। তৃতীয় ধাপে "পদার্থবিজ্ঞানের প্রথম পাঠ" সহ Young & Freedman, Ebbing–Gammon, Raymond Chang, গাজী আজমল, আবুল হাসান এবং Campbell Biology / Raven চর্চা করো।',
      'চতুর্থ ধাপে বিগত বছরের বিডিজেএসও ও আইজেএসও প্রশ্ন সমাধান করে "সমস্যা ও সমাধান সংকেত" বইয়ের সাহায্যে নিজের দুর্বলতা যাচাই করো।',
    ],
  },
  {
    id: 'blog-camp-labs',
    title: 'Inside the 11th BdJSO National & Experimental Camp: Wet Labs, Optics & Teamwork',
    author: 'SPSB Mentors & Lab Team',
    authorRole: 'National Science Camp Dispatch · 2025',
    date: 'September 10, 2025',
    readTime: '4 min read',
    topic: 'Experimental Camp',
    imageUrl: BDJSO_MEDIA.campPhoto,
    fallbackImage: '/assets/bdjso/events/glimpse-national-3.jpg',
    excerpt:
      'Selection at the 2025 National Camp went beyond single test marks—measuring lab precision, analytical graphs, teamwork, and continuous improvement.',
    content: [
      'During the 11th BdJSO National Round and selection camp in September 2025, top performers trained on university-level experimental apparatus across Physics, Chemistry, and Biology.',
      'Campers practiced burette meniscus reading, titration accuracy, thin-lens focal calibration, biological microscopy, and experimental error analysis ahead of the 40%-practical IJSO round.',
      'Evaluation remained holistic and continuous: written tests, practical laboratory accuracy, problem-solving sessions, and collaborative teamwork shaped the squad bound for the 22nd IJSO.',
    ],
  },
  {
    id: 'blog-spsbzone-ecosystem',
    title: 'SPSBZone × BdJSO: শিশু-কিশোর বিজ্ঞান কংগ্রেস, ম্যাসল্যাব ও ২৫ বছরের বিজ্ঞান আন্দোলন',
    author: 'SPSB Community Dispatch',
    authorRole: 'Society for the Popularization of Science, Bangladesh',
    date: 'October 15, 2026',
    readTime: '5 min read',
    topic: 'Preparation Strategy',
    imageUrl: '/assets/bdjso/events/glimpse-national-2.jpg',
    fallbackImage: '/assets/bdjso/events/glimpse-national-1.jpg',
    excerpt:
      '২০০১ সালে প্রতিষ্ঠিত SPSB কীভাবে শিশু-কিশোর বিজ্ঞান কংগ্রেস, কুদরত-ই-খুদা ক্যাম্প, মেঘনাদ সাহা কর্মশালা ও ম্যাসল্যাবের মাধ্যমে বিডিজেএসও তৈরি করেছে।',
    content: [
      '২০০১ সালের ২৫ ডিসেম্বর দেশের প্রথিতযশা বিজ্ঞানী ও শিক্ষাবিদদের উদ্যোগে প্রতিষ্ঠিত হয় বাংলাদেশ বিজ্ঞান জনপ্রিয়করণ সমিতি (SPSB / @SPSBZone)। মুখস্থবিদ্যা পরিহার করে প্রশ্ন করা, পরীক্ষা-নিরীক্ষা ও যুক্তিবাদী বিজ্ঞানমনস্ক প্রজন্ম গড়ে তোলাই এর মূল লক্ষ্য।',
      '২০১৩ সাল থেকে বাংলাদেশ ফ্রিডম ফাউন্ডেশন (BFF)-এর সাথে যৌথভাবে SPSB নিয়মিত আয়োজন করে আসছে দেশের অন্যতম বড় গবেষণামূলক আসর “শিশু-কিশোর বিজ্ঞান কংগ্রেস” (Children’s Science Congress), যেখানে তৃতীয় থেকে দ্বাদশ শ্রেণির শিক্ষার্থীরা বৈজ্ঞানিক পেপার, পোস্টার ও প্রজেক্ট উপস্থাপন করে। এর প্রস্তুতির অংশ হিসেবে দেশজুড়ে পরিচালিত হয় কুদরত-ই-খুদা সামার সায়েন্স ক্যাম্প এবং মেঘনাদ সাহা বিজ্ঞান কর্মশালা।',
      'ঢাকার ধানমন্ডিতে অবস্থিত মাকসুদুল আলম বিজ্ঞানাগার (MassLab) শিক্ষার্থীদের পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞান, রোবোটিক্স ও আইওটি হাতে-কলমে শেখার কেন্দ্র হিসেবে কাজ করছে—যেখানেই আন্তর্জাতিক জুনিয়র সায়েন্স অলিম্পিয়াডের (IJSO) ৪০% ব্যবহারিক নম্বরের চূড়ান্ত ল্যাব প্রস্তুতি সম্পন্ন হয়।',
    ],
  },
];

export const CATEGORY_GUIDES: Record<
  OlympiadCategory,
  {
    name: string;
    grades: string;
    ageRule: string;
    syllabusFocus: string;
    examFormat: string;
    recommendedPrep: string[];
  }
> = {
  Primary: {
    name: 'Primary Category',
    grades: 'Class 3 to Class 5 (2026 academic class)',
    ageRule: 'Open to Bangla Medium, English Version, English Medium & Madrasah students in Grades 3–5',
    syllabusFocus:
      'Based on NCTB Primary Science textbook—testing everyday mechanics, matter, living organisms, and conceptual observation.',
    examFormat: '12–20 conceptual questions · Free registration at online.bdjso.org.',
    recommendedPrep: [
      'NCTB Primary Science textbook with "Why?" and "How?" reasoning',
      'Junior Science Olympiad: Samoshya o Samadhan (SPSB)',
      'Previous years’ Primary round question booklets',
    ],
  },
  Junior: {
    name: 'Junior Category',
    grades: 'Class 6 to Class 8 (2026 academic class)',
    ageRule: 'Enrolled in Grades 6–8 and eligible under IJSO age criteria (born on/after Jan 1, 2011)',
    syllabusFocus:
      'Force, motion, light, atomic structure, acids/bases, cell biology, human physiology, and foundational mathematical reasoning.',
    examFormat: 'Integrated Physics, Chemistry & Biology conceptual problems (Bangla & English).',
    recommendedPrep: [
      'Current & next-grade Science and Math textbooks (geometry & graphs)',
      'Physics 1st Part — Muhammad Zafar Iqbal (Tamrolipi)',
      'BdJSO Regional & National Past Question Archive',
    ],
  },
  Secondary: {
    name: 'Secondary & Special Category',
    grades: 'Class 9, Class 10, SSC 2026 Candidates & Class 11',
    ageRule: 'Born on or after January 1, 2011 for IJSO 2026 team selection (older SSC/Class 9–10 students may join national rounds)',
    syllabusFocus:
      'Full IJSO syllabus: kinematics, circuits, optics, thermodynamics, stoichiometry, equilibrium, genetics, biochemistry, and lab skills.',
    examFormat: 'National round follows IJSO format with integrated Physics, Chemistry & Biology.',
    recommendedPrep: [
      'University Physics (Young & Freedman — selected chapters)',
      'General Chemistry (Ebbing & Gammon) & Chemistry (Raymond Chang)',
      'Campbell Biology, Raven Biology, Gazi Azmal & Abul Hasan',
    ],
  },
};

export const IJSO_YEAR_HISTORY: IjsoYearRecord[] = [
  { year: '2026', host: 'Sofia, Bulgaria', silver: 0, bronze: 3, note: '3 Bronze medals (Abrar, Marjana & Nashwan)' },
  { year: '2025', host: 'Sochi, Russia', silver: 0, bronze: 6, note: 'Full 6-member Bronze sweep' },
  { year: '2024', host: 'Romania', silver: 0, bronze: 0, note: 'Participation disrupted by visa issues' },
  { year: '2023', host: 'Thailand', silver: 3, bronze: 3, note: 'Full 6-member medal sweep' },
  { year: '2022', host: 'Colombia', silver: 0, bronze: 4, note: '4 Bronze medals' },
  { year: '2021', host: 'Abu Dhabi (Hybrid)', silver: 2, bronze: 4, note: 'Full 6-member medal sweep' },
  { year: '2019', host: 'Qatar', silver: 4, bronze: 2, note: 'Highest Silver tally (4 Silver)' },
  { year: '2018', host: 'Botswana', silver: 2, bronze: 4, note: 'Full 6-member medal sweep' },
  { year: '2017', host: 'Netherlands', silver: 1, bronze: 3, note: '4 international medals' },
  { year: '2016', host: 'Indonesia', silver: 3, bronze: 3, note: 'All 6 team members won medals' },
  { year: '2015', host: 'South Korea', silver: 0, bronze: 1, note: 'Bangladesh debut at IJSO' },
];

export const BDJSO_FAQS: FaqItem[] = [
  {
    id: 'faq-who',
    question: 'কারা অংশ নিতে পারবে? (Who can participate?)',
    answer:
      'বাংলাদেশের যেকোন অঞ্চলের যেকোন শিক্ষা প্রতিষ্ঠানের (বাংলা মিডিয়াম, ইংলিশ ভার্সন, ইংলিশ মিডিয়াম ও মাদ্রাসা) শিক্ষার্থীরা যাদের জন্ম তারিখ ১ জানুয়ারি ২০১১ বা তার পরে, তারা অংশ নিতে পারবে। ১. প্রাইমারি: ৩য়–৫ম শ্রেণি, ২. জুনিয়র: ৬ষ্ঠ–৮ম শ্রেণি, ৩. সেকেন্ডারি: ৯ম, ১০ম ও একাদশ শ্রেণি।',
  },
  {
    id: 'faq-before-2011',
    question: 'যাদের জন্ম ১ জানুয়ারি ২০১১-এর পূর্বে কিন্তু ৯ম-১০ম শ্রেণিতে পড়ে বা এ বছরের এসএসসি পরীক্ষার্থী, তারা কি অংশগ্রহণ করতে পারবে?',
    answer:
      'হ্যাঁ, জাতীয় ও আঞ্চলিক পর্যায়ে অংশ নিতে পারবে। তবে আন্তর্জাতিক জুনিয়র সায়েন্স অলিম্পিয়াড (IJSO)-এর বয়সসীমা অনুযায়ী বাংলাদেশ দলের ৬ সদস্যের চূড়ান্ত দলে নির্বাচিত হতে পারবে না।',
  },
  {
    id: 'faq-fee',
    question: 'রেজিস্ট্রেশন ফী কত? (Is there any registration fee?)',
    answer:
      'রেজিস্ট্রেশনের জন্য কোনো ফী প্রদান করতে হবে না — BdJSO-এর নিবন্ধন সম্পূর্ণ বিনামূল্যে (Free) করা যায়।',
  },
  {
    id: 'faq-where',
    question: 'রেজিস্ট্রেশন কোথায় ও কীভাবে করব? (Where and when to register?)',
    answer:
      'অফিশিয়াল পোর্টাল online.bdjso.org অথবা এই ওয়েবসাইটের রেজিস্ট্রেশন বাটনের মাধ্যমে যেকোনো স্মার্টফোন, ট্যাবলেট বা কম্পিউটার থেকে ৫ অগাস্ট ২০২৬ থেকে নিবন্ধন করা যাবে।',
  },
  {
    id: 'faq-same-email',
    question: 'একই ইমেইল দিয়ে কি একাধিক শিক্ষার্থীর রেজিস্ট্রেশন করা যাবে?',
    answer:
      'হ্যাঁ পারবে। সেক্ষেত্রে ভিন্ন ভিন্ন শিক্ষার্থীর জন্য ইউজার নেম এবং পাসওয়ার্ড আলাদা হবে।',
  },
  {
    id: 'faq-when',
    question: 'অলিম্পিয়াড কবে ও কীভাবে অনুষ্ঠিত হয়?',
    answer:
      'অগাস্ট মাসে অনলাইন প্রিলিমিনারি/আঞ্চলিক রাউন্ড (২২ অগাস্ট) এবং ঢাকায় জাতীয় পর্ব (২৮ অগাস্ট, IUBAT ক্যাম্পাস) অনুষ্ঠিত হয়। এরপর সেপ্টেম্বরে ন্যাশনাল ক্যাম্প ও টিম সিলেকশন ক্যাম্পের মাধ্যমে ডিসেম্বরের IJSO-এর জন্য ৬ সদস্যের দল নির্বাচন করা হয়।',
  },
];

export const COMMITTEE_MEMBERS: CommitteeMember[] = [
  {
    id: 'coord-munir-hasan',
    name: 'Munir Hasan',
    role: 'President, SPSB & Chief Organizer',
    affiliation: 'Society for the Popularization of Science, Bangladesh (SPSB)',
    discipline: 'National Outreach & Governance',
    panel: 'coordinators',
    year: '2015–2026',
    initials: 'MH',
  },
  {
    id: 'lead-farseem',
    name: 'Farseem Mannan Mohammady',
    role: 'General Secretary, SPSB & Country Coordinator, IJSO',
    affiliation: 'BUET · International JSO Delegation',
    discipline: 'Physics & Academic Leadership',
    panel: 'coordinators',
    year: '2015–2026',
    initials: 'FM',
  },
  {
    id: 'lead-rezaul',
    name: 'Rezaul Islam',
    role: 'Organizing Secretary & SPSB Program Executive',
    affiliation: 'Society for the Popularization of Science, Bangladesh',
    discipline: 'National & District Coordination',
    panel: 'core_team',
    year: '2019–2026',
    initials: 'RI',
  },
  {
    id: 'lead-mahmud-mim',
    name: 'Mahmud Mim',
    role: 'Coordinator & Advisor, SPSB',
    affiliation: 'Society for the Popularization of Science, Bangladesh',
    discipline: 'Academic Coordination & Camp Strategy',
    panel: 'coordinators',
    year: '2015–2026',
    initials: 'MM',
  },
  {
    id: 'lead-mursaline',
    name: 'Md. Mursaline Parvez',
    role: 'Executive (2025) · Volunteer (2022–2023)',
    affiliation: 'BdJSO Core Team & Portal Operations',
    discipline: 'Technical & Event Coordination',
    panel: 'core_team',
    year: '2022–2026',
    initials: 'MP',
  },
  {
    id: 'core-abidur',
    name: 'Abidur Rahman',
    role: 'Core Team Member',
    affiliation: 'BdJSO Academic & Operations Wing',
    discipline: 'Problem Setting & Camp Support',
    panel: 'core_team',
    year: '2022–2026',
    initials: 'AR',
  },
  {
    id: 'core-preo',
    name: 'Musfiqur Rahman Preo',
    role: 'Core Team Member',
    affiliation: 'BdJSO Academic & Operations Wing',
    discipline: 'Logistics & Student Evaluation',
    panel: 'core_team',
    year: '2022–2026',
    initials: 'MP',
  },
  {
    id: 'core-yousuf',
    name: 'Yousuf Jamil',
    role: 'Core Team Member',
    affiliation: 'BdJSO Academic Wing',
    discipline: 'Olympiad Operations',
    panel: 'core_team',
    year: '2022–2026',
    initials: 'YJ',
  },
  {
    id: 'core-sajidur',
    name: 'Sajidur Rahman Akash',
    role: 'Core Team Member',
    affiliation: 'BdJSO Operations Wing',
    discipline: 'District & Camp Logistics',
    panel: 'core_team',
    year: '2022–2026',
    initials: 'SA',
  },
  {
    id: 'vol-faizer',
    name: 'Md. Faizer Islam',
    role: 'Volunteer Lead',
    affiliation: 'BdJSO Volunteer Corps',
    discipline: 'Exam Hall & Regional Management',
    panel: 'volunteers',
    year: '2022–2026',
    initials: 'FI',
  },
  {
    id: 'vol-abusyed',
    name: 'Md. Abu Syed',
    role: 'Volunteer Lead',
    affiliation: 'BdJSO Volunteer Corps',
    discipline: 'Registration & Helpdesk',
    panel: 'volunteers',
    year: '2022–2026',
    initials: 'AS',
  },
  {
    id: 'vol-shompa',
    name: 'Sabikun Nahar Shompa',
    role: 'Volunteer',
    affiliation: 'BdJSO Volunteer Corps',
    discipline: 'Student Guidance & Logistics',
    panel: 'volunteers',
    year: '2022–2026',
    initials: 'SS',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'phy-1',
    track: 'weekly',
    discipline: 'Physics',
    category: 'Secondary',
    yearTag: 'BdJSO National',
    prompt:
      'A ray of light enters a glass prism (n = 1.50) from air at an angle where it emerges perpendicular to the second face. If the prism apex angle is 30 degrees, what is the angle of incidence at the first face?',
    options: ['15.0 degrees', '30.0 degrees', '48.6 degrees', '60.0 degrees'],
    correctIndex: 2,
    explanation:
      'Since the ray exits perpendicular to the second face, r2 = 0 degrees. Because apex angle A = r1 + r2, we get r1 = 30 degrees. Applying Snell’s law at the first face: sin(i) = 1.50 * sin(30°) = 0.75, giving i = arcsin(0.75) ≈ 48.6 degrees.',
  },
  {
    id: 'chem-1',
    track: 'weekly',
    discipline: 'Chemistry',
    category: 'Secondary',
    yearTag: 'BdJSO Camp',
    prompt:
      'When 25.0 mL of 0.10 M HCl is mixed with 25.0 mL of 0.10 M NaOH in an insulated coffee-cup calorimeter, the temperature rises by ΔT. If you repeat the experiment using 50.0 mL of each 0.10 M solution, what happens to ΔT (neglecting calorimeter heat capacity)?',
    options: [
      'ΔT doubles because twice the heat is released',
      'ΔT stays the same because both heat and total mass double',
      'ΔT halves because total volume doubles',
      'ΔT increases by a factor of √2',
    ],
    correctIndex: 1,
    explanation:
      'Doubling both volumes at the same molarity produces twice as many moles of water (2q heat released), while the total solution mass also doubles (2m). Since ΔT = q / (m·c), the factor of 2 cancels and ΔT remains unchanged.',
  },
  {
    id: 'bio-1',
    track: 'weekly',
    discipline: 'Biology',
    category: 'Secondary',
    yearTag: 'BdJSO Regional',
    prompt:
      'During vigorous muscle activity under low oxygen availability in human skeletal muscle cells, what is the primary purpose of converting pyruvate into lactate?',
    options: [
      'To generate extra ATP directly inside mitochondria',
      'To regenerate NAD+ so glycolysis can continue producing ATP',
      'To release carbon dioxide into the bloodstream',
      'To synthesize glycogen directly from glucose-6-phosphate',
    ],
    correctIndex: 1,
    explanation:
      'Pyruvate reduction to lactate oxidizes NADH back to NAD+. Maintaining an adequate supply of NAD+ is essential for glyceraldehyde-3-phosphate dehydrogenase to keep glycolysis running and producing 2 net ATP per glucose.',
  },
  {
    id: 'phy-2',
    track: 'weekly',
    discipline: 'Physics',
    category: 'Junior',
    yearTag: 'BdJSO Regional',
    prompt:
      'An ice cube containing an embedded steel nut floats in a beaker filled to the brim with water at 0 °C. As the ice melts completely (and the nut sinks to the bottom), what happens to the water level?',
    options: [
      'Water overflows out of the beaker',
      'The water level drops',
      'The water level remains exactly at the brim',
      'It rises first and then returns to the brim',
    ],
    correctIndex: 1,
    explanation:
      'While floating, the steel nut displaces a volume of water equal to its weight (more than its own volume since steel is ~7.8x denser than water). Once the ice melts and the nut sinks, it only displaces its own smaller volume, causing the total water level to drop.',
  },
  {
    id: 'chem-2',
    track: 'weekly',
    discipline: 'Chemistry',
    category: 'Junior',
    yearTag: 'BdJSO National',
    prompt:
      'Which gas sample at standard temperature and pressure (STP) contains the greatest total number of atoms?',
    options: [
      '22.4 L of Helium (He)',
      '11.2 L of Oxygen (O2)',
      '11.2 L of Methane (CH4)',
      '22.4 L of Nitrogen (N2)',
    ],
    correctIndex: 2,
    explanation:
      'At STP, 22.4 L = 1 mol of gas molecules. 22.4 L He = 1 mol atoms; 11.2 L O2 = 0.5 mol × 2 = 1 mol atoms; 22.4 L N2 = 1 mol × 2 = 2 mol atoms; 11.2 L CH4 = 0.5 mol × 5 atoms/molecule = 2.5 mol atoms—the greatest.',
  },
  {
    id: 'bio-2',
    track: 'weekly',
    discipline: 'Biology',
    category: 'Junior',
    yearTag: 'BdJSO Regional',
    prompt:
      'If a red blood cell (internal solute concentration ≈ 0.9% NaCl) is placed in pure distilled water, what occurs and why?',
    options: [
      'It shrinks as water moves outward by osmosis',
      'It swells and may burst as water enters by osmosis',
      'It remains unchanged because the membrane blocks water',
      'Salt diffuses into the cell until equilibrium is reached',
    ],
    correctIndex: 1,
    explanation:
      'Distilled water is hypotonic relative to the cytoplasm. Water moves down its water potential gradient into the cell across the semipermeable membrane; lacking a rigid cell wall, an animal red blood cell swells and undergoes lysis.',
  },
  {
    id: 'phy-3',
    track: 'weekly',
    discipline: 'Physics',
    category: 'Primary',
    yearTag: 'BdJSO Primary',
    prompt:
      'Two identical spoons sit in a room at 25 °C—one wooden spoon and one steel spoon. When you touch both, the steel spoon feels noticeably colder. Why?',
    options: [
      'The steel spoon actually has a lower temperature than the room',
      'Steel conducts heat away from your hand much faster than wood',
      'Wood generates heat internally through friction with air',
      'Steel reflects cold air toward your skin',
    ],
    correctIndex: 1,
    explanation:
      'Both spoons are in thermal equilibrium with the room at 25 °C. Because human skin is around 37 °C and steel has much higher thermal conductivity than wood, steel draws heat from your fingers faster, creating the sensation of cold.',
  },
  {
    id: 'bio-3',
    track: 'weekly',
    discipline: 'Biology',
    category: 'Primary',
    yearTag: 'BdJSO Primary',
    prompt:
      'Why do mangrove trees like Sundari in the Sundarbans grow vertical breathing roots (pneumatophores) that stick up out of the mud?',
    options: [
      'To collect rainwater directly from fog',
      'To absorb oxygen from the air in waterlogged, oxygen-poor soil',
      'To store extra starch for winter',
      'To trap small fish for nutrients',
    ],
    correctIndex: 1,
    explanation:
      'Tidal mudflats in the Sundarbans are waterlogged and hypoxic. Pneumatophores rise above the mud with lenticel pores so the root cells can obtain oxygen directly from the atmosphere for cellular respiration.',
  },
  {
    id: 'chem-4',
    track: 'weekly',
    discipline: 'Chemistry',
    category: 'Primary',
    yearTag: 'BdJSO Primary',
    prompt:
      'A student dissolves two teaspoons of table salt in a glass of water until no salt crystals are visible. Why can the clear solution still conduct electricity much better than pure water?',
    options: [
      'Salt turns into liquid metal inside water',
      'Dissolved Na+ and Cl- ions move freely and carry electric charge',
      'Pure water boils and releases hydrogen gas',
      'Salt molecules block light and push electrons faster',
    ],
    correctIndex: 1,
    explanation:
      'Pure water has very few free ions. When table salt (NaCl) dissolves, it separates into positively charged sodium ions (Na+) and negatively charged chloride ions (Cl-) that move freely to conduct electric current.',
  },
  {
    id: 'phy-m-p1',
    track: 'monthly',
    discipline: 'Physics',
    category: 'Primary',
    yearTag: 'Monthly Primary',
    prompt:
      'A torch shines directly onto an opaque wooden ball placed in front of a white wall. What happens to the size of the ball’s shadow on the wall if you move the ball closer to the torch?',
    options: [
      'The shadow becomes smaller and sharper',
      'The shadow becomes larger on the wall',
      'The shadow disappears completely',
      'The shadow stays the exact same size',
    ],
    correctIndex: 1,
    explanation:
      'Light travels in straight lines. Moving the opaque ball closer to the light source blocks a wider cone of light rays, casting a larger shadow on the wall.',
  },
  {
    id: 'chem-m-p1',
    track: 'monthly',
    discipline: 'Chemistry',
    category: 'Primary',
    yearTag: 'Monthly Primary',
    prompt:
      'Why does a sealed empty plastic bottle partially crumple inward when placed inside a freezer for a few hours?',
    options: [
      'Plastic absorbs cold water vapor from the freezer',
      'Cooling causes the trapped air inside to contract and lower its pressure',
      'Cold temperatures destroy oxygen molecules inside the bottle',
      'The freezer removes air through the plastic cap automatically',
    ],
    correctIndex: 1,
    explanation:
      'When the trapped air inside cools, gas molecules move slower and exert less outward pressure against the walls, so higher outside air pressure pushes the bottle inward.',
  },
  {
    id: 'bio-m-p1',
    track: 'monthly',
    discipline: 'Biology',
    category: 'Primary',
    yearTag: 'Monthly Primary',
    prompt:
      'Why do healthy green plant leaves mostly appear green under daylight?',
    options: [
      'Chlorophyll absorbs green light and turns it into starch',
      'Chlorophyll reflects green wavelengths while absorbing red and blue light',
      'Plant veins pump green sap from soil nutrients',
      'Sunlight contains only green rays during daytime',
    ],
    correctIndex: 1,
    explanation:
      'Chlorophyll pigments absorb red and blue wavelengths of sunlight to power photosynthesis and reflect green wavelengths back to our eyes.',
  },
  {
    id: 'phy-m-j1',
    track: 'monthly',
    discipline: 'Physics',
    category: 'Junior',
    yearTag: 'Monthly Junior',
    prompt:
      'A solid metal sphere weighs 5.0 N in air and 3.8 N when fully submerged in pure water. What is the upward buoyant force acting on the sphere?',
    options: ['1.2 N', '3.8 N', '5.0 N', '8.8 N'],
    correctIndex: 0,
    explanation:
      'By Archimedes’ principle, the apparent loss of weight in fluid equals the upward buoyant force: F_b = 5.0 N − 3.8 N = 1.2 N.',
  },
  {
    id: 'chem-m-j1',
    track: 'monthly',
    discipline: 'Chemistry',
    category: 'Junior',
    yearTag: 'Monthly Junior',
    prompt:
      'Which statement best explains why sprinkling common salt (NaCl) on icy roads helps melt ice below 0 °C?',
    options: [
      'Salt reacts explosively with ice to release heat',
      'Dissolved ions lower the freezing point of water (freezing-point depression)',
      'Salt turns ice directly into water vapor without melting',
      'Sodium ions raise the melting point of ice above 10 °C',
    ],
    correctIndex: 1,
    explanation:
      'Dissolved Na+ and Cl- ions interfere with water molecules forming an ice crystal lattice, lowering water’s freezing point so ice melts even below 0 °C.',
  },
  {
    id: 'bio-m-j1',
    track: 'monthly',
    discipline: 'Biology',
    category: 'Junior',
    yearTag: 'Monthly Junior',
    prompt:
      'Which blood vessel carries freshly oxygenated blood from the lungs directly into the left atrium of the human heart?',
    options: [
      'Pulmonary artery',
      'Pulmonary vein',
      'Superior vena cava',
      'Aorta',
    ],
    correctIndex: 1,
    explanation:
      'Unlike systemic veins, the pulmonary veins carry oxygenated blood from the lungs back into the left atrium so it can be pumped to the body.',
  },
  {
    id: 'chem-3',
    track: 'monthly',
    discipline: 'Chemistry',
    category: 'Secondary',
    yearTag: 'IJSO Experimental',
    prompt:
      'During an acid-base titration at MassLab, a student rinses the burette with distilled water and forgets to rinse it with the 0.10 M NaOH titrant before filling. How does this affect the recorded NaOH volume needed to reach the endpoint?',
    options: [
      'The recorded volume is artificially smaller than true',
      'The recorded volume is artificially larger because NaOH was diluted',
      'There is no effect since distilled water has pH 7',
      'The indicator fails to change color at equivalence',
    ],
    correctIndex: 1,
    explanation:
      'Water droplets clinging inside the burette dilute the NaOH solution slightly below 0.10 M. Because the titrant is now more dilute, a larger volume must be delivered from the burette to supply the exact moles of OH- needed to neutralize the acid.',
  },
  {
    id: 'phy-4',
    track: 'monthly',
    discipline: 'Physics',
    category: 'Secondary',
    yearTag: 'BdJSO National',
    prompt:
      'Three identical incandescent bulbs are connected to a 12 V battery: bulbs A and B are wired in parallel, and that pair is connected in series with bulb C. Which bulb glows the brightest?',
    options: [
      'Bulb A and Bulb B glow brighter than Bulb C',
      'Bulb C glows the brightest',
      'All three bulbs glow with equal brightness',
      'Bulb A glows brightest because it is closest to the positive terminal',
    ],
    correctIndex: 1,
    explanation:
      'All total circuit current I passes directly through bulb C, whereas the parallel branch splits that current equally between A and B (I/2 each). Since power P = I²R and all resistances R are equal, bulb C dissipates four times more power than A or B.',
  },
  {
    id: 'bio-4',
    track: 'monthly',
    discipline: 'Biology',
    category: 'Secondary',
    yearTag: 'IJSO Experimental',
    prompt:
      'In human capillaries of actively exercising leg muscles, local blood pH drops from 7.4 to 7.2 due to dissolved CO2 and lactic acid. According to the Bohr effect, what happens to hemoglobin’s oxygen dissociation curve?',
    options: [
      'It shifts left, increasing oxygen binding affinity',
      'It shifts right, releasing more oxygen to active muscle tissue',
      'Hemoglobin denatures permanently above 37 °C',
      'Carbon dioxide binds to the iron atom in heme directly',
    ],
    correctIndex: 1,
    explanation:
      'Lower pH (higher H+ concentration) and elevated CO2 stabilize the tense (T) state of hemoglobin, shifting the oxygen dissociation curve to the right. This lowers O2 affinity in metabolically active tissues so hemoglobin unloads more oxygen precisely where it is needed.',
  },
];

export const PAST_PAPERS: PastPaperItem[] = [
  {
    id: 'paper-2026-nat',
    title: '12th BdJSO 2026 National Round — IUBAT Paper',
    year: 2026,
    round: 'National',
    category: 'Primary, Junior & Secondary',
    language: 'Bangla',
    durationMinutes: 90,
    questionCount: 20,
    topics: ['Optics', 'Stoichiometry', 'Cellular Energetics', 'Mechanics'],
    sampleProblems: [
      {
        discipline: 'Physics',
        question:
          'A uniform wooden rod of mass 2.0 kg and length 1.2 m is hinged at one end and held horizontally by a vertical spring at the other end. Find the tension in the spring at equilibrium (g = 9.8 m/s²).',
        solution:
          'Taking torques about the hinge: τ_weight = (2.0 × 9.8) × (0.6 m) = 11.76 N·m. Balancing with T × 1.2 m gives T = 11.76 / 1.2 = 9.8 N.',
      },
      {
        discipline: 'Chemistry',
        question:
          'Calculate the mass of CaCO3 required to completely neutralize 200 mL of 0.50 M HCl solution (Ca = 40, C = 12, O = 16).',
        solution:
          'Moles of HCl = 0.200 L × 0.50 M = 0.10 mol. Reaction: CaCO3 + 2 HCl → CaCl2 + H2O + CO2. Moles of CaCO3 = 0.05 mol. Molar mass = 100 g/mol, so mass = 5.0 g.',
      },
    ],
  },
  {
    id: 'paper-2025-reg-en',
    title: '11th BdJSO Regional Screening — English Version',
    year: 2025,
    round: 'Regional',
    category: 'Primary, Junior & Secondary',
    language: 'English',
    durationMinutes: 60,
    questionCount: 20,
    topics: ['Kinematics', 'Acid-Base Indicators', 'Plant Physiology'],
    sampleProblems: [
      {
        discipline: 'Biology',
        question:
          'Explain why stomata in most terrestrial plants open during daylight and close during severe drought stress.',
        solution:
          'Blue light triggers proton pumps in guard cells, driving K+ uptake and osmotic water entry so guard cells swell and open the pore for CO2 intake. During drought, abscisic acid (ABA) causes K+ efflux and water loss, closing stomata to conserve water.',
      },
    ],
  },
  {
    id: 'paper-2024-camp',
    title: 'BdJSO National Camp Selection — Experimental & Theory',
    year: 2024,
    round: 'Camp Selection',
    category: 'Secondary (IJSO Squad)',
    language: 'English',
    durationMinutes: 120,
    questionCount: 18,
    topics: ['Titration Analysis', 'DC Circuits', 'Enzyme Kinetics', 'Thermodynamics'],
    sampleProblems: [
      {
        discipline: 'Chemistry',
        question:
          'In an iodometric titration, 25.0 mL of CuSO4 reacts with excess KI to liberate I2, which requires 20.0 mL of 0.10 M Na2S2O3. Determine the molarity of CuSO4.',
        solution:
          'Stoichiometry: 2 Cu2+ → I2 → 2 S2O3^2-, so moles of Cu2+ equal moles of S2O3^2- = 0.020 L × 0.10 M = 0.0020 mol. Molarity = 0.0020 / 0.025 = 0.080 M.',
      },
    ],
  },
];

export const DISTRICTS = [
  'Dhaka',
  'Chattogram',
  'Rajshahi',
  'Khulna',
  'Sylhet',
  'Rangpur',
  'Barishal',
  'Mymensingh',
  'Habiganj',
  'Netrokona',
  'Cumilla',
  'Narayanganj',
  'Gazipur',
  'Bogura',
  'Jashore',
  'Dinajpur',
  'Other District',
];
