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
  | 'contact';

export interface QuizQuestion {
  id: string;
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
}

export interface IjsoYearRecord {
  year: string;
  host: string;
  silver: number;
  bronze: number;
  note: string;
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
  logo: 'https://bdjso.org/wp-content/uploads/2026/08/bdjso_logo_2026-01-1-scaled.png',
  heroMain: 'https://bdjso.org/wp-content/uploads/2026/09/1000008326-scaled.jpg',
  heroNight: 'https://bdjso.org/wp-content/uploads/2026/08/1000007740-scaled-e1788085273489.jpg',
  aboutPhoto: 'https://bdjso.org/wp-content/uploads/2026/08/IMG-20250809-WA0055.jpg',
  campPhoto: 'https://bdjso.org/wp-content/uploads/2025/09/MG_3374.jpg',
  ijsoTeamPhoto: 'https://bdjso.org/wp-content/uploads/2026/11/photo_2026-11-26_17-58-47.jpg',
  nationalRoundPhoto: 'https://bdjso.org/wp-content/uploads/2026/08/1000007740-scaled-e1788085273489.jpg',
  schoolOlympiadPhoto: 'https://bdjso.org/wp-content/uploads/2026/08/1000006434.jpg',
  netrokonaPhoto: 'https://bdjso.org/wp-content/uploads/2025/08/BdJSO_Netrokoma_03.jpeg',
  prepHallPhoto: 'https://bdjso.org/wp-content/uploads/2025/09/9313bcd3-283c-4360-81ca-6642b3b893c1.jpeg',
  teamGroupPhoto: 'https://bdjso.org/wp-content/uploads/2026/08/IMG-20250823-WA0017.jpg',
  fallbackLab: '/src/assets/images/hero_bdjso_lab_1797351773543.jpg',
  fallbackHall: '/src/assets/images/bdjso_national_round_1797351771673.jpg',
  fallbackChem: '/src/assets/images/bdjso_chemistry_camp_1797351771535.jpg',
  fallbackMedals: '/src/assets/images/bdjso_ijso_medals_1797351772338.jpg',
};

export const OFFICIAL_RESOURCES = {
  registrationUrl: 'https://online.bdjso.org/register',
  rulesPdf: 'https://bdjso.org/wp-content/uploads/2026/08/BDJSO_Statutes_and_Regulations.pdf',
  oldQuestionsPdf: 'https://bdjso.org/wp-content/uploads/2026/08/BdJSO_Categorized_Links.pdf',
  bookListPdf: 'https://bdjso.org/wp-content/uploads/2026/08/BDJSO_Recommended_Reading_List.pdf',
};

export const PARTNER_LOGOS: PartnerLogo[] = [
  {
    id: 'p-spsb',
    name: 'SPSB',
    role: 'Principal Organizer',
    logoUrl: 'https://bdjso.org/wp-content/uploads/2026/07/SPSB-Full-Logo-scaled.png',
  },
  {
    id: 'p-bff',
    name: 'Bangladesh Freedom Foundation (BFF)',
    role: 'Co-Organizer',
    logoUrl: 'https://bdjso.org/wp-content/uploads/2026/07/bff_logo-01-scaled.png',
  },
  {
    id: 'p-ijso',
    name: 'International JSO',
    role: 'Global Body',
    logoUrl: 'https://bdjso.org/wp-content/uploads/2026/08/IJSO-LOGO.png',
  },
  {
    id: 'p-bdosn',
    name: 'BdOSN',
    role: 'Outreach Partner',
    logoUrl: 'https://bdjso.org/wp-content/uploads/2026/08/bangladesh-open-source-network-bdosn-logo-495BF48AEF-seeklogo.com_.png',
  },
  {
    id: 'p-rokomari',
    name: 'Rokomari',
    role: 'Book Partner',
    logoUrl: 'https://bdjso.org/wp-content/uploads/2026/08/rokomari_logo-01-scaled.png',
  },
  {
    id: 'p-jamuna',
    name: 'Jamuna TV',
    role: 'Broadcast Partner',
    logoUrl: 'https://bdjso.org/wp-content/uploads/2026/08/Jamuna_Tv_logo_freekaj.png',
  },
  {
    id: 'p-tbs',
    name: 'The Business Standard',
    role: 'Media Partner',
    logoUrl: 'https://bdjso.org/wp-content/uploads/2026/08/the-business-standard-logo-png_seeklogo-519129.png',
  },
  {
    id: 'p-partner-1',
    name: 'Institutional Partner',
    role: 'Sponsor',
    logoUrl: 'https://bdjso.org/wp-content/uploads/2026/07/Logos-02.png',
  },
  {
    id: 'p-partner-2',
    name: 'Science Partner',
    role: 'Collaborator',
    logoUrl: 'https://bdjso.org/wp-content/uploads/2026/08/Logos-09.png',
  },
  {
    id: 'p-partner-3',
    name: 'Academic Partner',
    role: 'Collaborator',
    logoUrl: 'https://bdjso.org/wp-content/uploads/2026/08/Logos-10.png',
  },
  {
    id: 'p-partner-4',
    name: 'Media Partner',
    role: 'Press',
    logoUrl: 'https://bdjso.org/wp-content/uploads/2026/08/logo_web-01.png',
  },
  {
    id: 'p-partner-5',
    name: 'Community Partner',
    role: 'Outreach',
    logoUrl: 'https://bdjso.org/wp-content/uploads/2026/08/logo_web-02.png',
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
    url: BDJSO_MEDIA.aboutPhoto,
    fallbackUrl: BDJSO_MEDIA.fallbackHall,
    caption: 'Students competing across Physics, Chemistry & Biology rounds',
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
];

export const LEADERSHIP_SPOTLIGHT = {
  name: 'Farseem Mannan Mohammady',
  role: 'General Secretary, SPSB & Country Coordinator, IJSO',
  organization: 'Bangladesh Junior Science Olympiad',
  imageUrl: BDJSO_MEDIA.teamGroupPhoto,
  fallbackImage: BDJSO_MEDIA.fallbackLab,
  quote:
    'Since its inception in 2015, the Bangladesh Junior Science Olympiad has been dedicated to discovering, inspiring, and nurturing young scientific talents through Olympiad-based learning. With 45 international medals across eleven years, our goal is simple: to help every curious student across Bangladesh move beyond memorization and ask "Why?" and "How?" on the global scientific stage.',
};

export const MENTORS_TABS = [
  {
    id: 'munir',
    name: 'Munir Hasan',
    role: 'President, SPSB & Chief Organizer',
    affiliation: 'Society for the Popularization of Science, Bangladesh',
    imageUrl: BDJSO_MEDIA.aboutPhoto,
    fallbackImage: BDJSO_MEDIA.fallbackHall,
    message:
      'Over the past 12 editions, BdJSO has grown into a nationwide movement engaging tens of thousands of students from schools, colleges, and madrasahs across 64 districts—completely free of registration cost so no talent is left behind.',
  },
  {
    id: 'farseem',
    name: 'Farseem Mannan Mohammady',
    role: 'General Secretary, SPSB & IJSO Country Coordinator',
    affiliation: 'Academic & International Delegation Leadership',
    imageUrl: BDJSO_MEDIA.ijsoTeamPhoto,
    fallbackImage: BDJSO_MEDIA.fallbackMedals,
    message:
      'From the Online Preliminary and Dhaka National Round at IUBAT to the National Camp and Team Selection Camp, our continuous holistic evaluation ensures the six students sent to Sofia, Bulgaria represent the very best of Bangladesh.',
  },
  {
    id: 'mahmud',
    name: 'Mahmud Mim',
    role: 'Coordinator & Advisor, SPSB',
    affiliation: 'BdJSO Scientific & Academic Wing',
    imageUrl: BDJSO_MEDIA.campPhoto,
    fallbackImage: BDJSO_MEDIA.fallbackChem,
    message:
      'We evaluate students not on a single exam score alone, but across written tests, wet-laboratory experiments, problem-solving sessions, teamwork, and curiosity throughout the residential National and Team Selection Camps.',
  },
  {
    id: 'rezaul',
    name: 'Rezaul Islam',
    role: 'Organizing Secretary & SPSB Program Executive',
    affiliation: 'National & District Operations',
    imageUrl: BDJSO_MEDIA.schoolOlympiadPhoto,
    fallbackImage: BDJSO_MEDIA.fallbackHall,
    message:
      'Through regional school olympiads like Chunarughat and online nationwide rounds, our volunteers and mentors bring hands-on scientific problem solving to every corner of the country.',
  },
];

export const ROAD_TO_BDJSO_STEPS = [
  {
    step: '01',
    title: 'Online Registration',
    date: 'August 5 – August 21, 2026',
    description:
      'Register free of cost at online.bdjso.org using any smartphone, tablet, or computer. Open to Primary, Junior, and Secondary categories.',
  },
  {
    step: '02',
    title: 'Regional / Online Preliminary',
    date: 'August 22, 2026',
    description:
      'Over 11,000+ registered students solve conceptual Physics, Chemistry, and Biology problems testing understanding rather than rote memorization.',
  },
  {
    step: '03',
    title: 'National Olympiad (IUBAT, Dhaka)',
    date: 'August 28, 2026',
    description:
      'Approximately 400 regional qualifiers gather in Dhaka. 59 National Winners are recognized, and top performers advance to the National Camp.',
  },
  {
    step: '04',
    title: 'National Science Camp',
    date: 'September 1 – 3, 2026',
    description:
      'Intensive residential lectures, wet-lab experiments, and regular assessments across Physics, Chemistry, and Biology.',
  },
  {
    step: '05',
    title: 'Team Selection Camp',
    date: 'September 4 – 5, 2026',
    description:
      'Advanced theoretical and laboratory training evaluated continuously by the BdJSO Scientific Committee.',
  },
  {
    step: '06',
    title: 'Continuous Holistic Evaluation',
    date: 'Throughout Camp',
    description:
      'Students are evaluated on written exams, practical lab precision, teamwork, discipline, and analytical growth.',
  },
  {
    step: '07',
    title: 'National Team Announcement',
    date: 'September – November 2026',
    description:
      'Six brilliant under-16 students are selected as Team Bangladesh to carry the red-and-green flag globally.',
  },
  {
    step: '08',
    title: '23rd IJSO in Sofia, Bulgaria',
    date: 'December 2 – 9, 2026',
    description:
      'Team Bangladesh competes against ~50 countries worldwide at the 23rd International Junior Science Olympiad.',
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
      'Builds on Bangladesh’s 11-year legacy of 45 IJSO medals (15 Silver, 30 Bronze)',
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
    title: 'Six-Member Bangladesh Squad Ready for 23rd IJSO in Sofia',
    author: 'BdJSO Academic Desk',
    authorRole: 'Society for the Popularization of Science, Bangladesh (SPSB)',
    date: 'September 12, 2026',
    readTime: '4 min read',
    topic: 'IJSO Delegation',
    imageUrl: BDJSO_MEDIA.ijsoTeamPhoto,
    fallbackImage: BDJSO_MEDIA.fallbackMedals,
    excerpt:
      'After intense National and Team Selection Camps, six under-16 young scientists will represent Bangladesh in Sofia, Bulgaria from Dec 2–9.',
    content: [
      'The red-and-green flag is set to fly high once again on the global stage of science at the 23rd International Junior Science Olympiad (IJSO 2026) in Sofia, Bulgaria.',
      'Following online screening among 11,000+ participants, 400 finalists competed at IUBAT in Dhaka, leading to 59 National Winners and intensive September training camps.',
      'Across 11 years since 2015, Bangladesh has won 45 international medals—15 Silver and 30 Bronze—including a 6-for-6 Bronze sweep in 2025.',
    ],
  },
  {
    id: 'blog-why-and-how',
    title: 'The Four-Stage BdJSO Study Method: Why & How Beats Memorization',
    author: 'Prof. Dr. Farseem Mannan Mohammady',
    authorRole: 'General Secretary, SPSB & IJSO Country Coordinator',
    date: 'August 30, 2026',
    readTime: '5 min read',
    topic: 'Preparation Strategy',
    imageUrl: BDJSO_MEDIA.prepHallPhoto,
    fallbackImage: BDJSO_MEDIA.fallbackLab,
    excerpt:
      'How to move step by step from your class textbook and Zafar Iqbal’s Physics to Young & Freedman, Chang, and Campbell Biology.',
    content: [
      'BdJSO recommends four disciplined stages: first master your own school textbook by constantly asking "Why?" and "How?".',
      'Second, study the science and mathematics textbooks of the next grade—building fluency in geometry, trigonometry, logarithms, graphs, and logical reasoning.',
      'Third, explore selected chapters of Young & Freedman, Ebbing-Gammon, Raymond Chang, and Campbell Biology before verifying your progress with past BdJSO & IJSO question archives.',
    ],
  },
  {
    id: 'blog-camp-labs',
    title: 'Inside the BdJSO National Camp: Wet Labs, Optics & Teamwork',
    author: 'SPSB Mentors & Lab Team',
    authorRole: 'National Science Camp',
    date: 'September 05, 2026',
    readTime: '4 min read',
    topic: 'Experimental Camp',
    imageUrl: BDJSO_MEDIA.campPhoto,
    fallbackImage: BDJSO_MEDIA.fallbackChem,
    excerpt:
      'Selection at the camp goes beyond single test marks—measuring lab precision, analytical graphs, teamwork, and continuous improvement.',
    content: [
      'During the September 1–5 National and Team Selection Camps, roughly 40 top performers experience university-level experimental apparatus across Physics, Chemistry, and Biology.',
      'Students learn proper burette meniscus reading, thin-lens focal calibration, biological microscopy, and experimental error bars.',
      'Evaluation is continuous: written tests, practical laboratory accuracy, problem-solving sessions, and collaborative teamwork determine the final six-member squad.',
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
  { year: '2015', host: 'South Korea', silver: 0, bronze: 1, note: 'Bangladesh debut at IJSO' },
  { year: '2016', host: 'Indonesia', silver: 3, bronze: 3, note: 'All 6 team members won medals' },
  { year: '2017', host: 'Netherlands', silver: 1, bronze: 3, note: '4 international medals' },
  { year: '2018', host: 'Botswana', silver: 2, bronze: 4, note: 'Full 6-member medal sweep' },
  { year: '2019', host: 'Qatar', silver: 4, bronze: 2, note: 'Highest Silver tally (4 Silver)' },
  { year: '2021', host: 'Abu Dhabi (Hybrid)', silver: 2, bronze: 4, note: 'Full 6-member medal sweep' },
  { year: '2022', host: 'Colombia', silver: 0, bronze: 4, note: '4 Bronze medals' },
  { year: '2023', host: 'Thailand', silver: 3, bronze: 3, note: 'Full 6-member medal sweep' },
  { year: '2024', host: 'Romania', silver: 0, bronze: 0, note: 'Participation disrupted by visa issues' },
  { year: '2025', host: 'Sochi, Russia', silver: 0, bronze: 6, note: 'Full 6-member Bronze sweep' },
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
