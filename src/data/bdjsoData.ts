export type Discipline = 'Physics' | 'Chemistry' | 'Biology';
export type OlympiadCategory = 'Primary' | 'Junior' | 'Secondary';
export type PageRoute =
  | 'home'
  | 'events'
  | 'preparation'
  | 'quiz-arena'
  | 'portal'
  | 'blog'
  | 'executives'
  | 'result'
  | 'ijso'
  | 'sponsors'
  | 'payment'
  | 'contact';

export type QuizTrack = 'weekly' | 'monthly';
export type QuestionLanguage = 'Bangla' | 'English';
export type QuizQuestionType = 'mcq' | 'written';

export interface QuizQuestion {
  id: string;
  track: QuizTrack;
  discipline: Discipline;
  category: OlympiadCategory;
  yearTag: string;
  questionType?: QuizQuestionType;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  modelAnswer?: string;
  promptBn?: string;
  optionsBn?: [string, string, string, string];
  explanationBn?: string;
  modelAnswerBn?: string;
  promptEn?: string;
  optionsEn?: [string, string, string, string];
  explanationEn?: string;
  modelAnswerEn?: string;
}

const BANGLA_CHAR_RE = /[\u0980-\u09FF]/;
const LATIN_CHAR_RE = /[A-Za-z]/;

function extractBilingualLines(raw: string, language: QuestionLanguage): string {
  const lines = raw
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  if (lines.length <= 1) return raw;
  const bnLines = lines.filter((line) => BANGLA_CHAR_RE.test(line));
  const enLines = lines.filter(
    (line) => !BANGLA_CHAR_RE.test(line) && LATIN_CHAR_RE.test(line),
  );
  if (bnLines.length > 0 && enLines.length > 0) {
    return language === 'Bangla' ? bnLines.join('\n') : enLines.join('\n');
  }
  return raw;
}

function extractBilingualSlash(raw: string, language: QuestionLanguage): string {
  const parts = raw.split(' / ');
  if (parts.length !== 2) return raw;
  const [left, right] = parts.map((part) => part.trim());
  const leftHasBn = BANGLA_CHAR_RE.test(left);
  const rightHasBn = BANGLA_CHAR_RE.test(right);
  const leftHasEn = LATIN_CHAR_RE.test(left);
  const rightHasEn = LATIN_CHAR_RE.test(right);
  if (leftHasBn && !rightHasBn && rightHasEn) {
    return language === 'Bangla' ? left : right;
  }
  if (rightHasBn && !leftHasBn && leftHasEn) {
    return language === 'Bangla' ? right : left;
  }
  return raw;
}

export function getLocalizedQuizQuestion(
  question: QuizQuestion,
  language: QuestionLanguage,
): QuizQuestion {
  const prompt =
    language === 'Bangla'
      ? question.promptBn ?? extractBilingualLines(question.prompt, 'Bangla')
      : question.promptEn ?? extractBilingualLines(question.prompt, 'English');

  const options: [string, string, string, string] =
    language === 'Bangla' && question.optionsBn
      ? question.optionsBn
      : language === 'English' && question.optionsEn
        ? question.optionsEn
        : [
            extractBilingualSlash(question.options[0], language),
            extractBilingualSlash(question.options[1], language),
            extractBilingualSlash(question.options[2], language),
            extractBilingualSlash(question.options[3], language),
          ];

  const explanation =
    language === 'Bangla'
      ? question.explanationBn ??
        extractBilingualSlash(question.explanation, 'Bangla')
      : question.explanationEn ??
        extractBilingualSlash(question.explanation, 'English');

  const modelAnswer = question.modelAnswer
    ? language === 'Bangla'
      ? question.modelAnswerBn ??
        extractBilingualLines(
          extractBilingualSlash(question.modelAnswer, 'Bangla'),
          'Bangla',
        )
      : question.modelAnswerEn ??
        extractBilingualLines(
          extractBilingualSlash(question.modelAnswer, 'English'),
          'English',
        )
    : undefined;

  return {
    ...question,
    prompt,
    options,
    explanation,
    modelAnswer,
  };
}

export interface ShuffledOptionEntry {
  canonicalIndex: number;
  text: string;
}

function hashSeedFnv1a(seed: string): number {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function getShuffledQuestionOptions(
  question: QuizQuestion,
  shuffleSeed: string,
): ShuffledOptionEntry[] {
  const indices = question.options.map((_, idx) => idx);
  if (indices.length <= 1) {
    return indices.map((idx) => ({
      canonicalIndex: idx,
      text: question.options[idx],
    }));
  }

  let state = hashSeedFnv1a(`${shuffleSeed}:${question.id}`);
  const nextRand = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  for (let i = indices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(nextRand() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }

  // Ensure every question displays a visibly shuffled option order
  if (indices.every((val, pos) => val === pos)) {
    const swapIdx = 1 + (hashSeedFnv1a(shuffleSeed) % (indices.length - 1));
    [indices[0], indices[swapIdx]] = [indices[swapIdx], indices[0]];
  }

  return indices.map((canonicalIndex) => ({
    canonicalIndex,
    text: question.options[canonicalIndex],
  }));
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
    promptBn:
      'একটি আলোক রশ্মি বায়ু থেকে কাঁচের প্রিজমে (n = 1.50) এমন কোণে প্রবেশ করে যে এটি দ্বিতীয় তল থেকে লম্বভাবে নির্গত হয়। প্রিজমের শীর্ষ কোণ 30° হলে, প্রথম তলে আপতন কোণ কত?',
    options: ['15.0 degrees', '30.0 degrees', '48.6 degrees', '60.0 degrees'],
    optionsBn: ['১৫.০ ডিগ্রি', '৩০.০ ডিগ্রি', '৪৮.৬ ডিগ্রি', '৬০.০ ডিগ্রি'],
    correctIndex: 2,
    explanation:
      'Since the ray exits perpendicular to the second face, r2 = 0 degrees. Because apex angle A = r1 + r2, we get r1 = 30 degrees. Applying Snell’s law at the first face: sin(i) = 1.50 * sin(30°) = 0.75, giving i = arcsin(0.75) ≈ 48.6 degrees.',
    explanationBn:
      'রশ্মিটি দ্বিতীয় তল দিয়ে লম্বভাবে নির্গত হওয়ায় r₂ = 0°। শীর্ষ কোণ A = r₁ + r₂ হওয়ায় r₁ = 30°। প্রথম তলে স্নেলের সূত্র প্রয়োগ করে পাই: sin(i) = 1.50 × sin(30°) = 0.75 ⇒ i = arcsin(0.75) ≈ 48.6°।',
  },
  {
    id: 'chem-1',
    track: 'weekly',
    discipline: 'Chemistry',
    category: 'Secondary',
    yearTag: 'BdJSO Camp',
    prompt:
      'When 25.0 mL of 0.10 M HCl is mixed with 25.0 mL of 0.10 M NaOH in an insulated coffee-cup calorimeter, the temperature rises by ΔT. If you repeat the experiment using 50.0 mL of each 0.10 M solution, what happens to ΔT (neglecting calorimeter heat capacity)?',
    promptBn:
      'একটি তাপ-অন্তরক ক্যালোরিমিটারে 25.0 mL 0.10 M HCl এবং 25.0 mL 0.10 M NaOH মেশালে তাপমাত্রা ΔT পরিমাণ বৃদ্ধি পায়। যদি একই ঘনমাত্রার (0.10 M) উভয় দ্রবণ 50.0 mL করে নিয়ে পরীক্ষাটি পুনরাবৃত্তি করা হয়, তবে ΔT-এর কী পরিবর্তন হবে (ক্যালোরিমিটারের তাপধারকত্ব নগণ্য ধরে)?',
    options: [
      'ΔT doubles because twice the heat is released',
      'ΔT stays the same because both heat and total mass double',
      'ΔT halves because total volume doubles',
      'ΔT increases by a factor of √2',
    ],
    optionsBn: [
      'দ্বিগুণ তাপ উৎপন্ন হওয়ায় ΔT দ্বিগুণ হয়',
      'উৎপন্ন তাপ ও মোট ভর উভয়ই দ্বিগুণ হওয়ায় ΔT অপরিবর্তিত থাকে',
      'মোট আয়তন দ্বিগুণ হওয়ায় ΔT অর্ধেক হয়ে যায়',
      'ΔT √2 গুণ বৃদ্ধি পায়',
    ],
    correctIndex: 1,
    explanation:
      'Doubling both volumes at the same molarity produces twice as many moles of water (2q heat released), while the total solution mass also doubles (2m). Since ΔT = q / (m·c), the factor of 2 cancels and ΔT remains unchanged.',
    explanationBn:
      'একই মোলারিটিতে উভয় দ্রবণের আয়তন দ্বিগুণ করলে দ্বিগুণ মোল পানি ও দ্বিগুণ তাপ (2q) উৎপন্ন হয়, কিন্তু দ্রবণের মোট ভরও দ্বিগুণ (2m) হয়। যেহেতু ΔT = q/(m·c), তাই 2 গুণনীয়ক কেটে গিয়ে ΔT অপরিবর্তিত থাকে।',
  },
  {
    id: 'bio-1',
    track: 'weekly',
    discipline: 'Biology',
    category: 'Secondary',
    yearTag: 'BdJSO Regional',
    prompt:
      'During vigorous muscle activity under low oxygen availability in human skeletal muscle cells, what is the primary purpose of converting pyruvate into lactate?',
    promptBn:
      'তীব্র শারীরিক পরিশ্রমের সময় অক্সিজেনের ঘাটতিতে মানবদেহের কঙ্কাল পেশি কোষে পাইরুভেটকে ল্যাকটেটে রূপান্তর করার প্রধান উদ্দেশ্য কী?',
    options: [
      'To generate extra ATP directly inside mitochondria',
      'To regenerate NAD+ so glycolysis can continue producing ATP',
      'To release carbon dioxide into the bloodstream',
      'To synthesize glycogen directly from glucose-6-phosphate',
    ],
    optionsBn: [
      'মাইটোকন্ড্রিয়ার ভেতরে সরাসরি অতিরিক্ত ATP তৈরি করা',
      'NAD⁺ পুনরুৎপাদন করা যাতে গ্লাইকোলাইসিস প্রক্রিয়া চলমান থেকে ATP তৈরি করতে পারে',
      'রক্তপ্রবাহে কার্বন ডাইঅক্সাইড নির্গত করা',
      'গ্লুকোজ-৬-ফসফেট থেকে সরাসরি গ্লাইকোজেন সংশ্লেষ করা',
    ],
    correctIndex: 1,
    explanation:
      'Pyruvate reduction to lactate oxidizes NADH back to NAD+. Maintaining an adequate supply of NAD+ is essential for glyceraldehyde-3-phosphate dehydrogenase to keep glycolysis running and producing 2 net ATP per glucose.',
    explanationBn:
      'পাইরুভেট ল্যাকটেটে বিজারিত হওয়ার সময় NADH জারিত হয়ে পুনরায় NAD⁺ তৈরি হয়। গ্লাইকোলাইসিস চালু রেখে প্রতি গ্লুকোজ থেকে ২টি নিট ATP উৎপাদনের জন্য পর্যাপ্ত NAD⁺ সরবরাহ বজায় রাখা অপরিহার্য।',
  },
  {
    id: 'phy-2',
    track: 'weekly',
    discipline: 'Physics',
    category: 'Junior',
    yearTag: 'BdJSO Regional',
    prompt:
      'An ice cube containing an embedded steel nut floats in a beaker filled to the brim with water at 0 °C. As the ice melts completely (and the nut sinks to the bottom), what happens to the water level?',
    promptBn:
      '0 °C তাপমাত্রায় কানায় কানায় পানিপূর্ণ একটি বিকারে ভেতরে একটি ইস্পাতের নাট আটকে থাকা এক টুকরো বরফ ভাসছে। বরফ সম্পূর্ণ গলে গেলে (এবং নাটটি তলায় ডুবে গেলে) পানির উচ্চতার কী হবে?',
    options: [
      'Water overflows out of the beaker',
      'The water level drops',
      'The water level remains exactly at the brim',
      'It rises first and then returns to the brim',
    ],
    optionsBn: [
      'বিকার থেকে পানি উপচে পড়ে যাবে',
      'পানির উচ্চতা নিচে নেমে যাবে',
      'পানির উচ্চতা ঠিক কানায় কানায় অপরিবর্তিত থাকবে',
      'প্রথমে বাড়বে এবং পরে আবার কানায় ফিরে আসবে',
    ],
    correctIndex: 1,
    explanation:
      'While floating, the steel nut displaces a volume of water equal to its weight (more than its own volume since steel is ~7.8x denser than water). Once the ice melts and the nut sinks, it only displaces its own smaller volume, causing the total water level to drop.',
    explanationBn:
      'ভাসমান অবস্থায় ইস্পাতের নাটটি তার ওজনের সমান ওজনের পানি অপসারণ করে (যা তার নিজের আয়তনের চেয়ে প্রায় ৭.৮ গুণ বেশি)। বরফ গলে নাটটি ডুবে গেলে সেটি কেবল নিজের আয়তনের সমান পানি অপসারণ করে, ফলে পানির উচ্চতা কমে যায়।',
  },
  {
    id: 'chem-2',
    track: 'weekly',
    discipline: 'Chemistry',
    category: 'Junior',
    yearTag: 'BdJSO National',
    prompt:
      'Which gas sample at standard temperature and pressure (STP) contains the greatest total number of atoms?',
    promptBn:
      'প্রমাণ তাপমাত্রা ও চাপে (STP) নিচের কোন গ্যাসের নমুনায় মোট পরমাণুর সংখ্যা সবচেয়ে বেশি?',
    options: [
      '22.4 L of Helium (He)',
      '11.2 L of Oxygen (O2)',
      '11.2 L of Methane (CH4)',
      '22.4 L of Nitrogen (N2)',
    ],
    optionsBn: [
      '22.4 L হিলিয়াম (He)',
      '11.2 L অক্সিজেন (O₂)',
      '11.2 L মিথেন (CH₄)',
      '22.4 L নাইট্রোজেন (N₂)',
    ],
    correctIndex: 2,
    explanation:
      'At STP, 22.4 L = 1 mol of gas molecules. 22.4 L He = 1 mol atoms; 11.2 L O2 = 0.5 mol × 2 = 1 mol atoms; 22.4 L N2 = 1 mol × 2 = 2 mol atoms; 11.2 L CH4 = 0.5 mol × 5 atoms/molecule = 2.5 mol atoms—the greatest.',
    explanationBn:
      'STP-তে 22.4 L = 1 মোল অণু। 22.4 L He = 1 মোল পরমাণু; 11.2 L O₂ = 0.5×2 = 1 মোল; 22.4 L N₂ = 1×2 = 2 মোল; কিন্তু 11.2 L CH₄ = 0.5 মোল × 5 পরমাণু = 2.5 মোল পরমাণু—যা সর্বোচ্চ।',
  },
  {
    id: 'bio-2',
    track: 'weekly',
    discipline: 'Biology',
    category: 'Junior',
    yearTag: 'BdJSO Regional',
    prompt:
      'If a red blood cell (internal solute concentration ≈ 0.9% NaCl) is placed in pure distilled water, what occurs and why?',
    promptBn:
      'একটি লোহিত রক্তকণিকাকে (অভ্যন্তরীণ দ্রব ঘনত্ব ≈ 0.9% NaCl) বিশুদ্ধ পাতিত পানিতে রাখলে কী ঘটবে এবং কেন?',
    options: [
      'It shrinks as water moves outward by osmosis',
      'It swells and may burst as water enters by osmosis',
      'It remains unchanged because the membrane blocks water',
      'Salt diffuses into the cell until equilibrium is reached',
    ],
    optionsBn: [
      'অভিস্রবণের ফলে পানি বাইরে বেরিয়ে যাওয়ায় এটি সংকুচিত হয়',
      'অভিস্রবণের ফলে পানি ভেতরে প্রবেশ করায় এটি ফুলে ওঠে এবং ফেটে যেতে পারে',
      'কোষঝিল্লি পানি প্রবেশে বাধা দেওয়ায় এটি অপরিবর্তিত থাকে',
      'সাম্যাবস্থায় পৌঁছানো পর্যন্ত লবণ কোষের ভেতরে ব্যাপিত হয়',
    ],
    correctIndex: 1,
    explanation:
      'Distilled water is hypotonic relative to the cytoplasm. Water moves down its water potential gradient into the cell across the semipermeable membrane; lacking a rigid cell wall, an animal red blood cell swells and undergoes lysis.',
    explanationBn:
      'সাইটোপ্লাজমের তুলনায় পাতিত পানি হাইপোটনিক। তাই অর্ধভেদ্য ঝিল্লি ভেদ করে পানি কোষের ভেতরে প্রবেশ করে; দৃঢ় কোষপ্রাচীর না থাকায় প্রাণীকোষটি ফুলে ওঠে ও ফেটে যেতে পারে।',
  },
  {
    id: 'phy-3',
    track: 'weekly',
    discipline: 'Physics',
    category: 'Primary',
    yearTag: 'BdJSO Primary',
    prompt:
      'Two identical spoons sit in a room at 25 °C—one wooden spoon and one steel spoon. When you touch both, the steel spoon feels noticeably colder. Why?',
    promptBn:
      '25 °C তাপমাত্রার একটি ঘরে একই রকম দুটি চামচ রাখা আছে—একটি কাঠের এবং একটি স্টিলের। উভয়টি স্পর্শ করলে স্টিলের চামচটি বেশি ঠান্ডা মনে হয় কেন?',
    options: [
      'The steel spoon actually has a lower temperature than the room',
      'Steel conducts heat away from your hand much faster than wood',
      'Wood generates heat internally through friction with air',
      'Steel reflects cold air toward your skin',
    ],
    optionsBn: [
      'স্টিলের চামচের তাপমাত্রা ঘরের চেয়ে আসলে কম',
      'কাঠের তুলনায় স্টিল আমাদের হাত থেকে অনেক দ্রুত তাপ পরিবহন করে সরিয়ে নেয়',
      'বাতাসের ঘর্ষণে কাঠের ভেতরে তাপ উৎপন্ন হয়',
      'স্টিল ত্বকের দিকে ঠান্ডা বাতাস প্রতিফলিত করে',
    ],
    correctIndex: 1,
    explanation:
      'Both spoons are in thermal equilibrium with the room at 25 °C. Because human skin is around 37 °C and steel has much higher thermal conductivity than wood, steel draws heat from your fingers faster, creating the sensation of cold.',
    explanationBn:
      'উভয় চামচই 25 °C ঘরের তাপমাত্রায় রয়েছে। মানুষের শরীরের তাপমাত্রা প্রায় 37 °C এবং স্টিলের তাপ পরিবাহিতা কাঠের চেয়ে অনেক বেশি হওয়ায় স্টিল হাত থেকে দ্রুত তাপ শুষে নেয়, ফলে ঠান্ডা অনুভূত হয়।',
  },
  {
    id: 'bio-3',
    track: 'weekly',
    discipline: 'Biology',
    category: 'Primary',
    yearTag: 'BdJSO Primary',
    prompt:
      'Why do mangrove trees like Sundari in the Sundarbans grow vertical breathing roots (pneumatophores) that stick up out of the mud?',
    promptBn:
      'সুন্দরবনের সুন্দরী গাছের মতো ম্যানগ্রোভ উদ্ভিদের শ্বাসমূল (pneumatophores) কাদার ভেতর থেকে সোজা উপরের দিকে বের হয়ে থাকে কেন?',
    options: [
      'To collect rainwater directly from fog',
      'To absorb oxygen from the air in waterlogged, oxygen-poor soil',
      'To store extra starch for winter',
      'To trap small fish for nutrients',
    ],
    optionsBn: [
      'কুয়াশা থেকে সরাসরি বৃষ্টির পানি সংগ্রহ করতে',
      'জলাবদ্ধ ও অক্সিজেন-স্বল্প মাটিতে বাতাস থেকে অক্সিজেন শোষণ করতে',
      'শীতকালের জন্য অতিরিক্ত শ্বেতসার সঞ্চয় করতে',
      'পুষ্টির জন্য ছোট মাছ আটকাতে',
    ],
    correctIndex: 1,
    explanation:
      'Tidal mudflats in the Sundarbans are waterlogged and hypoxic. Pneumatophores rise above the mud with lenticel pores so the root cells can obtain oxygen directly from the atmosphere for cellular respiration.',
    explanationBn:
      'জোয়ার-ভাটার কারণে সুন্দরবনের মাটি জলাবদ্ধ ও অক্সিজেনশূন্য থাকে। শ্বাসমূল কাদার উপরে উঠে লেন্টিসেলের মাধ্যমে বাতাস থেকে সরাসরি অক্সিজেন গ্রহণ করে শ্বসন চালায়।',
  },
  {
    id: 'chem-4',
    track: 'weekly',
    discipline: 'Chemistry',
    category: 'Primary',
    yearTag: 'BdJSO Primary',
    prompt:
      'A student dissolves two teaspoons of table salt in a glass of water until no salt crystals are visible. Why can the clear solution still conduct electricity much better than pure water?',
    promptBn:
      'একজন শিক্ষার্থী এক গ্লাস পানিতে দুই চামচ খাবার লবণ সম্পূর্ণ গলিয়ে নিল। স্বচ্ছ এই দ্রবণটি বিশুদ্ধ পানির চেয়ে অনেক ভালোভাবে বিদ্যুৎ পরিবহন করতে পারে কেন?',
    options: [
      'Salt turns into liquid metal inside water',
      'Dissolved Na+ and Cl- ions move freely and carry electric charge',
      'Pure water boils and releases hydrogen gas',
      'Salt molecules block light and push electrons faster',
    ],
    optionsBn: [
      'লবণ পানির ভেতরে তরল ধাতুতে পরিণত হয়',
      'দ্রবীভূত Na⁺ এবং Cl⁻ আয়ন মুক্তভাবে চলাচল করে ও তড়িৎ আধান বহন করে',
      'বিশুদ্ধ পানি ফুটে হাইড্রোজেন গ্যাস নির্গত করে',
      'লবণের অণু আলো আটকে ইলেকট্রনকে দ্রুত ঠেলে দেয়',
    ],
    correctIndex: 1,
    explanation:
      'Pure water has very few free ions. When table salt (NaCl) dissolves, it separates into positively charged sodium ions (Na+) and negatively charged chloride ions (Cl-) that move freely to conduct electric current.',
    explanationBn:
      'বিশুদ্ধ পানিতে মুক্ত আয়ন খুবই কম থাকে। খাবার লবণ (NaCl) পানিতে দ্রবীভূত হলে ধনাত্মক Na⁺ এবং ঋণাত্মক Cl⁻ আয়নে ভেঙে যায়, যারা মুক্তভাবে চলাচল করে বিদ্যুৎ পরিবহন করে।',
  },
  {
    id: 'phy-m-p1',
    track: 'monthly',
    discipline: 'Physics',
    category: 'Primary',
    yearTag: 'Monthly Primary',
    prompt:
      'A torch shines directly onto an opaque wooden ball placed in front of a white wall. What happens to the size of the ball’s shadow on the wall if you move the ball closer to the torch?',
    promptBn:
      'একটি সাদা দেয়ালের সামনে রাখা অস্বচ্ছ কাঠের বলের উপর একটি টর্চলাইট দিয়ে আলো ফেলা হচ্ছে। বলটিকে টর্চের আরও কাছে সরালে দেয়ালে বলটির ছায়ার আকারের কী পরিবর্তন হবে?',
    options: [
      'The shadow becomes smaller and sharper',
      'The shadow becomes larger on the wall',
      'The shadow disappears completely',
      'The shadow stays the exact same size',
    ],
    optionsBn: [
      'ছায়াটি ছোট ও আরও স্পষ্ট হবে',
      'দেয়ালে ছায়াটি আরও বড় হবে',
      'ছায়াটি সম্পূর্ণ অদৃশ্য হয়ে যাবে',
      'ছায়ার আকার ঠিক একই থাকবে',
    ],
    correctIndex: 1,
    explanation:
      'Light travels in straight lines. Moving the opaque ball closer to the light source blocks a wider cone of light rays, casting a larger shadow on the wall.',
    explanationBn:
      'আলো সরলরেখায় চলে। অস্বচ্ছ বলটিকে আলোর উৎসের কাছে আনলে এটি আলোক রশ্মির আরও প্রশস্ত কোণ আটকে দেয়, ফলে দেয়ালে ছায়া বড় হয়।',
  },
  {
    id: 'chem-m-p1',
    track: 'monthly',
    discipline: 'Chemistry',
    category: 'Primary',
    yearTag: 'Monthly Primary',
    prompt:
      'Why does a sealed empty plastic bottle partially crumple inward when placed inside a freezer for a few hours?',
    promptBn:
      'মুখ বন্ধ করা একটি খালি প্লাস্টিকের বোতল কয়েক ঘণ্টা ফ্রিজারে রাখলে ভেতরের দিকে কিছুটা চুপসে যায় কেন?',
    options: [
      'Plastic absorbs cold water vapor from the freezer',
      'Cooling causes the trapped air inside to contract and lower its pressure',
      'Cold temperatures destroy oxygen molecules inside the bottle',
      'The freezer removes air through the plastic cap automatically',
    ],
    optionsBn: [
      'প্লাস্টিক ফ্রিজার থেকে ঠান্ডা জলীয় বাষ্প শোষণ করে',
      'ঠান্ডা হওয়ার ফলে ভেতরের আবদ্ধ বাতাস সংকুচিত হয় এবং চাপ কমে যায়',
      'ঠান্ডা তাপমাত্রায় বোতলের অক্সিজেন অণু ধ্বংস হয়ে যায়',
      'ফ্রিজার স্বয়ংক্রিয়ভাবে ঢাকনার ভেতর দিয়ে বাতাস বের করে দেয়',
    ],
    correctIndex: 1,
    explanation:
      'When the trapped air inside cools, gas molecules move slower and exert less outward pressure against the walls, so higher outside air pressure pushes the bottle inward.',
    explanationBn:
      'বোতলের ভেতরের বাতাস ঠান্ডা হলে গ্যাসীয় অণুর বেগ ও চাপ কমে যায়; ফলে বাইরের বেশি বায়ুচাপ বোতলটিকে ভেতরের দিকে চেপে চুপসে দেয়।',
  },
  {
    id: 'bio-m-p1',
    track: 'monthly',
    discipline: 'Biology',
    category: 'Primary',
    yearTag: 'Monthly Primary',
    prompt:
      'Why do healthy green plant leaves mostly appear green under daylight?',
    promptBn:
      'দিনের আলোতে সুস্থ সবুজ উদ্ভিদের পাতা প্রধানত সবুজ দেখায় কেন?',
    options: [
      'Chlorophyll absorbs green light and turns it into starch',
      'Chlorophyll reflects green wavelengths while absorbing red and blue light',
      'Plant veins pump green sap from soil nutrients',
      'Sunlight contains only green rays during daytime',
    ],
    optionsBn: [
      'ক্লোরোফিল সবুজ আলো শোষণ করে শ্বেতসারে পরিণত করে',
      'ক্লোরোফিল লাল ও নীল আলো শোষণ করে এবং সবুজ তরঙ্গদৈর্ঘ্যের আলো প্রতিফলিত করে',
      'উদ্ভিদের শিরা মাটি থেকে সবুজ রস পাম্প করে',
      'দিনের বেলায় সূর্যালোকে কেবল সবুজ রশ্মি থাকে',
    ],
    correctIndex: 1,
    explanation:
      'Chlorophyll pigments absorb red and blue wavelengths of sunlight to power photosynthesis and reflect green wavelengths back to our eyes.',
    explanationBn:
      'ক্লোরোফিল রঞ্জক সালোকসংশ্লেষণের জন্য সূর্যালোকের লাল ও নীল আলো শোষণ করে এবং সবুজ আলো প্রতিফলিত করে আমাদের চোখে পাঠায়।',
  },
  {
    id: 'phy-m-j1',
    track: 'monthly',
    discipline: 'Physics',
    category: 'Junior',
    yearTag: 'Monthly Junior',
    prompt:
      'A solid metal sphere weighs 5.0 N in air and 3.8 N when fully submerged in pure water. What is the upward buoyant force acting on the sphere?',
    promptBn:
      'একটি নিরেট ধাতব গোলকের ওজন বাতাসে 5.0 N এবং বিশুদ্ধ পানিতে সম্পূর্ণ নিমজ্জিত অবস্থায় 3.8 N। গোলকটির উপর ক্রিয়াশীল ঊর্ধ্বমুখী প্লবতা বল কত?',
    options: ['1.2 N', '3.8 N', '5.0 N', '8.8 N'],
    optionsBn: ['1.2 N', '3.8 N', '5.0 N', '8.8 N'],
    correctIndex: 0,
    explanation:
      'By Archimedes’ principle, the apparent loss of weight in fluid equals the upward buoyant force: F_b = 5.0 N − 3.8 N = 1.2 N.',
    explanationBn:
      'আর্কিমিডিসের নীতি অনুযায়ী, তরলে বস্তুর আপাত ওজন হ্রাস ঊর্ধ্বমুখী প্লবতা বলের সমান: F_b = 5.0 N − 3.8 N = 1.2 N।',
  },
  {
    id: 'chem-m-j1',
    track: 'monthly',
    discipline: 'Chemistry',
    category: 'Junior',
    yearTag: 'Monthly Junior',
    prompt:
      'Which statement best explains why sprinkling common salt (NaCl) on icy roads helps melt ice below 0 °C?',
    promptBn:
      '0 °C-এর নিচেও বরফাচ্ছন্ন রাস্তায় খাবার লবণ (NaCl) ছিটিয়ে দিলে বরফ গলতে সাহায্য করে কেন?',
    options: [
      'Salt reacts explosively with ice to release heat',
      'Dissolved ions lower the freezing point of water (freezing-point depression)',
      'Salt turns ice directly into water vapor without melting',
      'Sodium ions raise the melting point of ice above 10 °C',
    ],
    optionsBn: [
      'লবণ বরফের সাথে বিস্ফোরক বিক্রিয়া করে তাপ উৎপন্ন করে',
      'দ্রবীভূত আয়নসমূহ পানির হিমাঙ্ক কমিয়ে দেয় (হিমাঙ্ক অবনমন)',
      'লবণ বরফকে না গলিয়ে সরাসরি জলীয় বাষ্পে পরিণত করে',
      'সোডিয়াম আয়ন বরফের গলনাঙ্ক 10 °C-এর উপরে উঠিয়ে দেয়',
    ],
    correctIndex: 1,
    explanation:
      'Dissolved Na+ and Cl- ions interfere with water molecules forming an ice crystal lattice, lowering water’s freezing point so ice melts even below 0 °C.',
    explanationBn:
      'দ্রবীভূত Na⁺ ও Cl⁻ আয়ন পানির অণুগুলোর বরফ স্ফটিক গঠনে বাধা দেয়, ফলে পানির হিমাঙ্ক 0 °C-এর নিচে নেমে যায় এবং বরফ গলে যায়।',
  },
  {
    id: 'bio-m-j1',
    track: 'monthly',
    discipline: 'Biology',
    category: 'Junior',
    yearTag: 'Monthly Junior',
    prompt:
      'Which blood vessel carries freshly oxygenated blood from the lungs directly into the left atrium of the human heart?',
    promptBn:
      'মানবদেহে কোন রক্তনালী ফুসফুস থেকে অক্সিজেনসমৃদ্ধ রক্ত সরাসরি হৃদপিণ্ডের বাম অলিন্দে নিয়ে আসে?',
    options: [
      'Pulmonary artery',
      'Pulmonary vein',
      'Superior vena cava',
      'Aorta',
    ],
    optionsBn: [
      'পালমোনারি ধমনী (ফুসফুসীয় ধমনী)',
      'পালমোনারি শিরা (ফুসফুসীয় শিরা)',
      'ঊর্ধ্ব মহাশিরা (Superior vena cava)',
      'মহাধমনী (Aorta)',
    ],
    correctIndex: 1,
    explanation:
      'Unlike systemic veins, the pulmonary veins carry oxygenated blood from the lungs back into the left atrium so it can be pumped to the body.',
    explanationBn:
      'সাধারণ শিরার ব্যতিক্রম হিসেবে পালমোনারি (ফুসফুসীয়) শিরা ফুসফুস থেকে অক্সিজেনযুক্ত রক্ত হৃদপিণ্ডের বাম অলিন্দে বহন করে আনে।',
  },
  {
    id: 'chem-3',
    track: 'monthly',
    discipline: 'Chemistry',
    category: 'Secondary',
    yearTag: 'IJSO Experimental',
    prompt:
      'During an acid-base titration at MassLab, a student rinses the burette with distilled water and forgets to rinse it with the 0.10 M NaOH titrant before filling. How does this affect the recorded NaOH volume needed to reach the endpoint?',
    promptBn:
      'ম্যাসল্যাবে অ্যাসিড-ক্ষার টাইট্রেশনের সময় একজন শিক্ষার্থী বুরেটটি পাতিত পানি দিয়ে ধোয়ার পর 0.10 M NaOH দ্রবণ দিয়ে রিন্স (ধুয়ে) না করেই পূর্ণ করে ফেলে। এতে শেষবিন্দুতে পৌঁছাতে প্রয়োজনীয় NaOH-এর রেকর্ডকৃত আয়তনে কী প্রভাব পড়বে?',
    options: [
      'The recorded volume is artificially smaller than true',
      'The recorded volume is artificially larger because NaOH was diluted',
      'There is no effect since distilled water has pH 7',
      'The indicator fails to change color at equivalence',
    ],
    optionsBn: [
      'রেকর্ডকৃত আয়তন প্রকৃত মানের চেয়ে কম দেখাবে',
      'NaOH লঘু হয়ে যাওয়ায় রেকর্ডকৃত আয়তন প্রকৃত মানের চেয়ে বেশি দেখাবে',
      'পাতিত পানির pH 7 হওয়ায় কোনো প্রভাব পড়বে না',
      'প্রশমন বিন্দুতে নির্দেশক রঙ পরিবর্তন করবে না',
    ],
    correctIndex: 1,
    explanation:
      'Water droplets clinging inside the burette dilute the NaOH solution slightly below 0.10 M. Because the titrant is now more dilute, a larger volume must be delivered from the burette to supply the exact moles of OH- needed to neutralize the acid.',
    explanationBn:
      'বুরেটের ভেতরে লেগে থাকা পানির ফোঁটা NaOH দ্রবণকে কিছুটা লঘু করে দেয়। তাই অ্যাসিড প্রশমনের জন্য নির্দিষ্ট মোল OH⁻ সরবরাহ করতে বুরেট থেকে তুলনামূলক বেশি আয়তন NaOH যোগ করতে হয়।',
  },
  {
    id: 'phy-4',
    track: 'monthly',
    discipline: 'Physics',
    category: 'Secondary',
    yearTag: 'BdJSO National',
    prompt:
      'Three identical incandescent bulbs are connected to a 12 V battery: bulbs A and B are wired in parallel, and that pair is connected in series with bulb C. Which bulb glows the brightest?',
    promptBn:
      'একই রোধের তিনটি বাল্ব একটি 12 V ব্যাটারির সাথে যুক্ত আছে: A ও B বাল্ব দুটি সমান্তরালে এবং তাদের সাথে C বাল্বটি শ্রেণি সমবায়ে যুক্ত। কোন বাল্বটি সবচেয়ে উজ্জ্বলভাবে জ্বলবে?',
    options: [
      'Bulb A and Bulb B glow brighter than Bulb C',
      'Bulb C glows the brightest',
      'All three bulbs glow with equal brightness',
      'Bulb A glows brightest because it is closest to the positive terminal',
    ],
    optionsBn: [
      'A এবং B বাল্ব C-এর চেয়ে বেশি উজ্জ্বলভাবে জ্বলবে',
      'C বাল্বটি সবচেয়ে উজ্জ্বলভাবে জ্বলবে',
      'তিনটি বাল্বই সমান উজ্জ্বলতায় জ্বলবে',
      'ধনাত্মক প্রান্তের কাছে থাকায় A বাল্ব সবচেয়ে উজ্জ্বল হবে',
    ],
    correctIndex: 1,
    explanation:
      'All total circuit current I passes directly through bulb C, whereas the parallel branch splits that current equally between A and B (I/2 each). Since power P = I²R and all resistances R are equal, bulb C dissipates four times more power than A or B.',
    explanationBn:
      'বর্তনীর সম্পূর্ণ তড়িৎপ্রবাহ I সরাসরি C বাল্বের মধ্য দিয়ে যায়, যেখানে সমান্তরাল শাখায় A ও B-তে তা অর্ধেক (I/2) হয়ে ভাগ হয়। যেহেতু ক্ষমতা P = I²R, তাই C বাল্বটি A ও B-এর চেয়ে চার গুণ বেশি ক্ষমতা ব্যয় করে সবচেয়ে উজ্জ্বলভাবে জ্বলবে।',
  },
  {
    id: 'bio-4',
    track: 'monthly',
    discipline: 'Biology',
    category: 'Secondary',
    yearTag: 'IJSO Experimental',
    prompt:
      'In human capillaries of actively exercising leg muscles, local blood pH drops from 7.4 to 7.2 due to dissolved CO2 and lactic acid. According to the Bohr effect, what happens to hemoglobin’s oxygen dissociation curve?',
    promptBn:
      'দ্রুত ব্যায়ামের সময় পায়ের পেশির কৈশিকনালীতে CO₂ ও ল্যাকটিক অ্যাসিডের কারণে রক্তের pH 7.4 থেকে কমে 7.2 হয়। বোর প্রভাব (Bohr effect) অনুযায়ী হিমোগ্লোবিনের অক্সিজেন বিয়োজন লেখচিত্রের কী ঘটবে?',
    options: [
      'It shifts left, increasing oxygen binding affinity',
      'It shifts right, releasing more oxygen to active muscle tissue',
      'Hemoglobin denatures permanently above 37 °C',
      'Carbon dioxide binds to the iron atom in heme directly',
    ],
    optionsBn: [
      'এটি বাম দিকে সরে যায় এবং অক্সিজেন আসক্তি বৃদ্ধি পায়',
      'এটি ডান দিকে সরে যায় এবং সক্রিয় পেশিকলায় বেশি অক্সিজেন মুক্ত করে',
      '37 °C-এর উপরে হিমোগ্লোবিন স্থায়ীভাবে নষ্ট হয়ে যায়',
      'কার্বন ডাইঅক্সাইড সরাসরি হিমের আয়রন পরমাণুর সাথে যুক্ত হয়',
    ],
    correctIndex: 1,
    explanation:
      'Lower pH (higher H+ concentration) and elevated CO2 stabilize the tense (T) state of hemoglobin, shifting the oxygen dissociation curve to the right. This lowers O2 affinity in metabolically active tissues so hemoglobin unloads more oxygen precisely where it is needed.',
    explanationBn:
      'কম pH (বেশি H⁺) ও বেশি CO₂ হিমোগ্লোবিনের T-অবস্থাকে স্থিতিশীল করে অক্সিজেন বিয়োজন লেখচিত্রকে ডান দিকে সরিয়ে দেয়। ফলে সক্রিয় পেশিকলায় অক্সিজেনের আসক্তি কমে এবং সেখানে বেশি অক্সিজেন সরবরাহ হয়।',
  },
  // ── BdJSO 2025 Chemistry (Primary, Junior, Secondary) ─────────────────────
  {
    id: 'bdjso25-chem-p1',
    track: 'weekly',
    discipline: 'Chemistry',
    category: 'Primary',
    yearTag: 'BdJSO 2025',
    prompt:
      'যদি একটি গ্যাসের তাপমাত্রা দ্বিগুণ করা হয় এবং ভলিউম স্থির থাকে, তবে এর চাপে কী হবে?\nIf the temperature of a gas is doubled while the volume remains constant, what happens to its pressure?',
    options: [
      'অর্ধেক হয়ে যায় / Halves',
      'অপরিবর্তিত থাকে / Stays the same',
      'দ্বিগুণ হয় / Doubles',
      'চারগুণ হয় / Quadruples',
    ],
    correctIndex: 2,
    explanation:
      'স্থির আয়তনে গ্যাসের চাপ পরম তাপমাত্রার সমানুপাতিক (P ∝ T)। তাই তাপমাত্রা দ্বিগুণ হলে চাপও দ্বিগুণ হয়। / At constant volume, gas pressure is directly proportional to absolute temperature (P ∝ T), so doubling temperature doubles pressure.',
  },
  {
    id: 'bdjso25-chem-p2',
    track: 'weekly',
    discipline: 'Chemistry',
    category: 'Primary',
    yearTag: 'BdJSO 2025',
    prompt:
      'যখন ভিনেগার (এসিটিক অ্যাসিড) বেকিং সোডা (সোডিয়াম বাইকার্বোনেট) এর সাথে প্রতিক্রিয়া করে, তখন কোন গ্যাস উৎপন্ন হয়?\nWhat gas is produced when vinegar (acetic acid) reacts with baking soda (sodium bicarbonate)?',
    options: [
      'কার্বন ডাইঅক্সাইড / Carbon dioxide',
      'হাইড্রোজেন / Hydrogen',
      'অক্সিজেন / Oxygen',
      'নাইট্রোজেন / Nitrogen',
    ],
    correctIndex: 0,
    explanation:
      'এসিটিক অ্যাসিড সোডিয়াম বাইকার্বোনেটের সাথে বিক্রিয়া করে কার্বন ডাইঅক্সাইড (CO₂) গ্যাস উৎপন্ন করে। / Vinegar (acetic acid) reacts with baking soda (NaHCO₃) to release carbon dioxide gas (CO₂).',
  },
  {
    id: 'bdjso25-chem-p3',
    track: 'monthly',
    discipline: 'Chemistry',
    category: 'Primary',
    yearTag: 'BdJSO 2025',
    prompt:
      'কোনো রাসায়নিক প্রতিক্রিয়ার মাধ্যমে 2 মোল পানি (H₂O) তৈরি করতে হাইড্রোজেন (H₂) এবং অক্সিজেন (O₂) কত মোল প্রয়োজন?\nHow many moles of hydrogen (H₂) and oxygen (O₂) are required to produce 2 moles of water (H₂O) through a chemical reaction?',
    options: [
      '1 মোল H₂ এবং 1 মোল O₂ / 1 mole H₂ and 1 mole O₂',
      '2 মোল হাইড্রোজেন (H₂) এবং 1 মোল অক্সিজেন (O₂) / Hydrogen (H₂): 2 moles, Oxygen (O₂): 1 mole',
      '1 মোল H₂ এবং 2 মোল O₂ / 1 mole H₂ and 2 moles O₂',
      '2 মোল H₂ এবং 2 মোল O₂ / 2 moles H₂ and 2 moles O₂',
    ],
    correctIndex: 1,
    explanation:
      'সুষম বিক্রিয়া 2H₂ + O₂ → 2H₂O অনুযায়ী 2 মোল পানি তৈরি করতে 2 মোল H₂ এবং 1 মোল O₂ প্রয়োজন। / From the balanced equation 2H₂ + O₂ → 2H₂O, 2 moles of H₂ and 1 mole of O₂ are required.',
  },
  {
    id: 'bdjso25-chem-p4',
    track: 'monthly',
    discipline: 'Chemistry',
    category: 'Primary',
    yearTag: 'BdJSO 2025',
    prompt:
      'পরমাণুর চিত্র অনুযায়ী, প্রোটন ও নিউট্রন কোথায় অবস্থিত?\nIn the diagram of an atom, where are the protons and neutrons located?',
    options: [
      'পরমাণুর বাইরে / Outside the atom',
      'ইলেকট্রন মেঘে / In the electron cloud',
      'কেন্দ্রে নিউক্লিয়াসে / In the nucleus at the center',
      'কক্ষপথে ঘুরছে / Moving in orbits',
    ],
    correctIndex: 2,
    explanation:
      'চিত্র অনুযায়ী প্রোটন ও নিউট্রন পরমাণুর কেন্দ্রে নিউক্লিয়াসে অবস্থান করে এবং ইলেকট্রন কক্ষপথে ঘোরে। / As illustrated in the atom diagram, protons and neutrons reside in the central nucleus while electrons orbit outside.',
  },
  {
    id: 'bdjso25-chem-j1',
    track: 'weekly',
    discipline: 'Chemistry',
    category: 'Junior',
    yearTag: 'BdJSO 2025',
    prompt:
      'গ্রাফের C বিন্দুটি কী প্রকাশ করছে?\nWhat does point C on the graph represent?',
    options: [
      'বিক্রিয়ার শুরু / Start of the reaction',
      'ফরওয়ার্ড বিক্রিয়ার সর্বোচ্চ হার / Maximum rate of forward reaction',
      'ডায়নামিক সাম্যাবস্থা / Dynamic equilibrium',
      'বিক্রিয়ার সমাপ্তি / End of the reaction',
    ],
    correctIndex: 2,
    explanation:
      'C বিন্দুতে সম্মুখমুখী ও বিপরীতমুখী বিক্রিয়ার হার সমান হয় এবং অপরিবর্তিত থাকে, যা ডায়নামিক সাম্যাবস্থা নির্দেশ করে। / At point C, forward and reverse reaction rates become equal and stay steady—representing dynamic equilibrium.',
  },
  {
    id: 'bdjso25-chem-j2',
    track: 'weekly',
    discipline: 'Chemistry',
    category: 'Junior',
    yearTag: 'BdJSO 2025',
    prompt:
      'কোন রাসায়নিক বন্ধনে ইলেকট্রন জোড় ভাগ করে নেওয়া হয়?\nIn which type of chemical bond are electron pairs shared?',
    options: [
      'আয়নিক বন্ধন / Ionic bond',
      'কোভেলেন্ট বন্ধন / Covalent bond',
      'ধাতব বন্ধন / Metallic bond',
      'হাইড্রোজেন বন্ধন / Hydrogen bond',
    ],
    correctIndex: 1,
    explanation:
      'কোভেলেন্ট বা সমযোজী বন্ধনে পরমাণুগুলো নিজেদের মধ্যে ইলেকট্রন জোড় ভাগ (share) করে স্থিতিশীল হয়। / In a covalent bond, atoms share electron pairs to achieve stability.',
  },
  {
    id: 'bdjso25-chem-j3',
    track: 'monthly',
    discipline: 'Chemistry',
    category: 'Junior',
    yearTag: 'BdJSO 2025',
    prompt:
      'কোন ধাতুর সাথে অক্সিজেন প্রতিক্রিয়া করে জ্বালানি হিসেবে ব্যবহৃত হয়?\nWhich metal reacts with oxygen to be used as a fuel?',
    options: [
      'সোডিয়াম / Sodium',
      'ম্যাগনেসিয়াম / Magnesium',
      'অ্যালুমিনিয়াম / Aluminum',
      'লৌহ / Iron',
    ],
    correctIndex: 1,
    explanation:
      'ম্যাগনেসিয়াম অক্সিজেনের সাথে দ্রুত বিক্রিয়া করে প্রচুর তাপ ও আলো উৎপন্ন করে (2Mg + O₂ → 2MgO), তাই এটি ধাতব জ্বালানি হিসেবে ব্যবহৃত হয়। / Magnesium burns intensely with oxygen, releasing high thermal energy as a metal fuel.',
  },
  {
    id: 'bdjso25-chem-j4',
    track: 'monthly',
    discipline: 'Chemistry',
    category: 'Junior',
    yearTag: 'BdJSO 2025',
    prompt:
      'কোন বিক্রিয়া দ্রবণে NaCl তৈরি করে?\nWhich reaction produces NaCl in solution?',
    options: [
      'HCl + NaOH',
      'H₂SO₄ + Na₂CO₃',
      'NaHCO₃ + H₂O',
      'NH₃ + HCl',
    ],
    correctIndex: 0,
    explanation:
      'HCl এবং NaOH প্রশমন বিক্রিয়া করে জলীয় দ্রবণে NaCl এবং H₂O উৎপন্ন করে: HCl + NaOH → NaCl + H₂O। / HCl and NaOH neutralize each other in aqueous solution to produce NaCl and water.',
  },
  {
    id: 'bdjso25-chem-s1',
    track: 'weekly',
    discipline: 'Chemistry',
    category: 'Secondary',
    yearTag: 'BdJSO 2025',
    prompt:
      '0.01 M Pb²⁺ ধারণকারী একটি অ্যাসিডীয় দ্রবণ 0.1 M H₂S দিয়ে স্যাচুরেটেড। PbS এর অবক্ষেপণ রোধ করার জন্য H⁺ এর ন্যূনতম মোলার ঘনত্ব (M) কত হবে? দেওয়া আছে: Ksp (PbS) = 1 × 10⁻²⁸ এবং H₂S এর সামগ্রিক বিচ্ছেদ ধ্রুবক, K_NET = K₁K₂ = 1 × 10⁻²⁰।\nAn acidified solution contains 0.01 M Pb²⁺ and is saturated with 0.1 M H₂S. What is the minimum molar concentration (M) of H⁺ required to prevent the precipitation of PbS? Use Ksp (PbS) = 1 × 10⁻²⁸ and K_NET = K₁K₂ = 1 × 10⁻²⁰.',
    options: ['0.10 M', '0.32 M', '1.00 M', '3.16 M'],
    correctIndex: 1,
    explanation:
      'অবক্ষেপণ রোধে [Pb²⁺][S²⁻] ≤ Ksp(PbS) এবং [S²⁻] = K_NET·[H₂S]/[H⁺]² শর্ত ব্যবহার করে BdJSO 2025 উত্তরপত্র অনুযায়ী সঠিক মান 0.32 M। / Using the solubility product and H₂S dissociation equilibrium, the BdJSO 2025 answer key gives 0.32 M.',
  },
  {
    id: 'bdjso25-chem-s2',
    track: 'weekly',
    discipline: 'Chemistry',
    category: 'Secondary',
    yearTag: 'BdJSO 2025',
    prompt:
      'A থেকে B বিন্দু পর্যন্ত প্রক্রিয়ায় গ্যাস ১০ পাসকাল ধ্রুব চাপে সম্প্রসারিত হয়েছে। এই প্রক্রিয়াটি কী ধরনের তাপগতীয় প্রক্রিয়া?\nIn the P-V diagram from point A to point B, the pressure remains constant at 10 Pa while the gas expands. What kind of thermodynamic process is taking place?',
    options: [
      'সমতাপ প্রক্রিয়া / Isothermal process',
      'সমচাপ প্রক্রিয়া / Isobaric process',
      'সমআয়তন প্রক্রিয়া / Isochoric process',
      'নিরোধ প্রক্রিয়া / Adiabatic process',
    ],
    correctIndex: 1,
    explanation:
      'P-V চিত্রে A থেকে B পর্যন্ত চাপ ধ্রুব (10 Pa) থাকে, তাই এটি একটি সমচাপ (Isobaric) প্রক্রিয়া। / Pressure stays constant along A → B on the P-V diagram, making it an isobaric process.',
  },
  {
    id: 'bdjso25-chem-s3',
    track: 'monthly',
    discipline: 'Chemistry',
    category: 'Secondary',
    yearTag: 'BdJSO 2025',
    prompt:
      '25°C তাপমাত্রায় অ্যাসিটিক অ্যাসিডের pKₐ = 4.76। 5.0 pH এর বাফার দ্রবণ তৈরি করতে সোডিয়াম অ্যাসিটেট ও অ্যাসিটিক অ্যাসিডের অনুপাত কত হতে হবে?\nAt 25°C, the pKₐ of acetic acid is 4.76. To prepare a buffer solution with pH 5.0, what should be the ratio of sodium acetate to acetic acid?',
    options: ['0.575 : 1', '1.240 : 1', '1.738 : 1', '2.400 : 1'],
    correctIndex: 2,
    explanation:
      'হেন্ডারসন-হ্যাসেলব্যাল্‌ক সমীকরণ: pH = pKₐ + log([Salt]/[Acid]) ⇒ log(Ratio) = 5.0 − 4.76 = 0.24 ⇒ Ratio = 10⁰·²⁴ ≈ 1.738 : 1। / Using Henderson-Hasselbalch, [Salt]/[Acid] = 10^(5.0 − 4.76) = 10^0.24 ≈ 1.738 : 1.',
  },
  {
    id: 'bdjso25-chem-s4',
    track: 'monthly',
    discipline: 'Chemistry',
    category: 'Secondary',
    yearTag: 'BdJSO 2025',
    prompt:
      'নিচের কোন দ্রবণটি একটি বাফার দ্রবণ?\nWhich of the following is a buffer solution?',
    options: [
      '0.2 M 10 mL CH₃COOH + 0.2 M 10 mL NaOH',
      '0.1 M 10 mL HCl + 0.1 M 10 mL NaOH',
      '0.2 M 10 mL CH₃COOH + 0.1 M 10 mL NaOH',
      'কোনোটিই নয় / None',
    ],
    correctIndex: 2,
    explanation:
      '0.2 M 10 mL CH₃COOH (2 mmol দুর্বল অ্যাসিড) এবং 0.1 M 10 mL NaOH (1 mmol সবল ক্ষার) মিশ্রণে 1 mmol CH₃COOH ও 1 mmol CH₃COONa অবশিষ্ট থাকে, যা অ্যাসিডীয় বাফার তৈরি করে। / Weak acid CH₃COOH in 2:1 molar excess over NaOH forms a CH₃COOH/CH₃COO⁻ buffer pair.',
  },
  // ── BdJSO 2025 Biology (Primary, Junior, Secondary) ───────────────────────
  {
    id: 'bdjso25-bio-p1',
    track: 'weekly',
    discipline: 'Biology',
    category: 'Primary',
    yearTag: 'BdJSO 2025',
    prompt:
      'একটি উদ্ভিদের কোষ বিভাজনের হার প্রতি ২৪ ঘণ্টায় দ্বিগুণ হয়। যদি প্রাথমিকভাবে ১০০টি কোষ থাকে এবং অক্সিন হরমোন এই হারকে ৫০% বাড়িয়ে দেয়, তবে ৪৮ ঘণ্টা পর কোষের সংখ্যা কত হবে?\nA plant’s cell division rate doubles every 24 hours. If there are initially 100 cells and auxin hormone increases this rate by 50%, how many cells will there be after 48 hours?',
    options: ['400 cells', '600 cells', '900 cells', '1200 cells'],
    correctIndex: 2,
    explanation:
      'দ্বিগুণ হার (×2) ৫০% বৃদ্ধি পেলে প্রতি ২৪ ঘণ্টায় কোষ ৩ গুণ (2 × 1.5 = 3) হয়। ৪৮ ঘণ্টায় (২ ধাপে) মোট কোষ = 100 × 3 × 3 = 900টি। / Increasing the doubling rate by 50% yields a 3× factor every 24 hours, giving 100 × 3² = 900 cells after 48 hours.',
  },
  {
    id: 'bdjso25-bio-p2',
    track: 'weekly',
    discipline: 'Biology',
    category: 'Primary',
    yearTag: 'BdJSO 2025',
    prompt:
      'কোন খাবারে সাধারণত আয়রন বেশি থাকে?\nWhich food typically contains a high amount of iron?',
    options: [
      'পালং শাক / Spinach',
      'চাল / Rice',
      'আলু / Potato',
      'চিনি / Sugar',
    ],
    correctIndex: 0,
    explanation:
      'পালং শাকে প্রচুর আয়রন থাকে, যা দেহে রক্তের হিমোগ্লোবিন তৈরিতে সাহায্য করে। / Spinach is rich in dietary iron, essential for forming hemoglobin.',
  },
  {
    id: 'bdjso25-bio-p3',
    track: 'monthly',
    discipline: 'Biology',
    category: 'Primary',
    yearTag: 'BdJSO 2025',
    prompt:
      'নিচের কোনটি একটি সত্যিকারের দ্রবণের উদাহরণ?\nWhich of the following is an example of a true solution?',
    options: [
      'চিনি ও পানি / Sugar and water',
      'তেল ও পানি / Oil and water',
      'কাদামাটি ও পানি / Mud and water',
      'বালি ও পানি / Sand and water',
    ],
    correctIndex: 0,
    explanation:
      'চিনি পানিতে সম্পূর্ণরূপে দ্রবীভূত হয়ে একটি সমসত্ত্ব সত্যিকারের দ্রবণ তৈরি করে। / Sugar dissolves completely in water to form a clear homogeneous true solution.',
  },
  {
    id: 'bdjso25-bio-p4',
    track: 'monthly',
    discipline: 'Biology',
    category: 'Primary',
    yearTag: 'BdJSO 2025',
    prompt:
      'কোন ভিটামিন হাড়ের স্বাস্থ্যের জন্য অপরিহার্য এবং ক্যালসিয়াম শোষণে সাহায্য করে?\nWhich vitamin is essential for bone health and helps in calcium absorption?',
    options: [
      'ভিটামিন ই / Vitamin E',
      'ভিটামিন বি১২ / Vitamin B12',
      'ভিটামিন ডি / Vitamin D',
      'ভিটামিন সি / Vitamin C',
    ],
    correctIndex: 2,
    explanation:
      'ভিটামিন ডি ক্যালসিয়াম শোষণে সাহায্য করে এবং হাড়ের সুস্বাস্থ্য বজায় রাখে। / Vitamin D enables calcium absorption and keeps bones strong.',
  },
  {
    id: 'bdjso25-bio-j1',
    track: 'weekly',
    discipline: 'Biology',
    category: 'Junior',
    yearTag: 'BdJSO 2025',
    prompt:
      'রিয়া অক্সিন হরমোন-প্ররোচিত উদ্ভিদের কান্ডের বৃদ্ধি নিয়ে পরীক্ষা করছে। পরিবেশ S-এ অক্সিনের ঘনত্ব T-এর চেয়ে বেশি কিন্তু U-এর চেয়ে কম। পরিবেশ T-তে আলোর তীব্রতা S-এর চেয়ে বেশি কিন্তু সর্বোত্তমের নিচে। পরিবেশ U-তে তাপমাত্রা সর্বোত্তম (25°C), কিন্তু মাটির আর্দ্রতা কম। দুই সপ্তাহ পর, কোন পরিবেশে গাছের কান্ডের বৃদ্ধি সবচেয়ে বেশি হবে?\nRiya studies auxin-induced stem growth in three environments (S, T, U). In S, auxin is higher than in T but lower than in U. In T, light intensity is higher than in S but suboptimal. In U, temperature is optimal (25°C), though soil moisture is lower. Nutrients and CO₂ are sufficient in all. Which environment will show the highest stem growth?',
    options: [
      'S',
      'T',
      'U',
      'সব পরিবেশে বৃদ্ধির হার সমান / Growth rate is the same in all environments',
    ],
    correctIndex: 2,
    explanation:
      'পরিবেশ U-তে অক্সিনের ঘনত্ব সর্বাধিক এবং তাপমাত্রা সর্বোত্তম (25°C), যা কান্ডের সর্বোচ্চ বৃদ্ধি নিশ্চিত করে। / Environment U combines the highest auxin concentration with optimal 25°C temperature, resulting in maximum stem growth.',
  },
  {
    id: 'bdjso25-bio-j2',
    track: 'weekly',
    discipline: 'Biology',
    category: 'Junior',
    yearTag: 'BdJSO 2025',
    prompt:
      'উদ্ভিদের পাতায় ক্লোরোফিল কী কাজ করে?\nWhat is the function of chlorophyll in plant leaves?',
    options: [
      'পানি শোষণ / Absorbs water',
      'আলো শোষণ / Absorbs light',
      'কার্বন ডাইঅক্সাইড উৎপাদন / Produces carbon dioxide',
      'অক্সিজেন শোষণ / Absorbs oxygen',
    ],
    correctIndex: 1,
    explanation:
      'ক্লোরোফিল সূর্যের আলো শোষণ করে সালোকসংশ্লেষণ প্রক্রিয়ায় খাদ্য তৈরিতে সহায়তা করে। / Chlorophyll captures sunlight energy needed for photosynthesis.',
  },
  {
    id: 'bdjso25-bio-j3',
    track: 'monthly',
    discipline: 'Biology',
    category: 'Junior',
    yearTag: 'BdJSO 2025',
    prompt:
      'কার্বন মনোক্সাইড গ্যাসে ভরা একটি ঘরে প্রবেশ করলে শরীরে কী ঘটবে?\nWhat happens to the body upon entering a room filled with carbon monoxide gas?',
    options: [
      'রক্তে অক্সিজেন বৃদ্ধি পাবে / Oxygen in blood increases',
      'রক্তে হিমোগ্লোবিনের কার্যকারিতা কমে যাবে / Hemoglobin function decreases',
      'রক্তে নাইট্রোজেন বৃদ্ধি পাবে / Nitrogen in blood increases',
      'শ্বাস-প্রশ্বাস বন্ধ হয়ে যাবে / Breathing stops immediately',
    ],
    correctIndex: 1,
    explanation:
      'কার্বন মনোক্সাইড (CO) হিমোগ্লোবিনের সাথে দৃঢ়ভাবে আবদ্ধ হয়ে কার্বক্সিহিমোগ্লোবিন তৈরি করে, ফলে হিমোগ্লোবিনের অক্সিজেন পরিবহন ক্ষমতা কমে যায়। / CO binds tightly to hemoglobin, reducing its ability to carry oxygen.',
  },
  {
    id: 'bdjso25-bio-j4',
    track: 'monthly',
    discipline: 'Biology',
    category: 'Junior',
    yearTag: 'BdJSO 2025',
    prompt:
      'চিত্রে মা এবং বাবা দুজনেই Tt জেনোটাইপের অধিকারী (T = লম্বা, t = খাটো)। Punnett স্কোয়ারের ভিত্তিতে সন্তানদের জেনোটাইপ হওয়ার সম্ভাবনা কত?\nBased on the genetic cross between Mother (Tt) and Father (Tt) shown in the diagram, what is the probability of their child’s genotypes (TT, Tt, tt)?',
    options: [
      'TT = ২৫%, Tt = ৫০%, tt = ২৫% / TT = 25%, Tt = 50%, tt = 25%',
      'TT = ৫০%, Tt = ২৫%, tt = ২৫% / TT = 50%, Tt = 25%, tt = 25%',
      'TT = ২৫%, Tt = ২৫%, tt = ৫০% / TT = 25%, Tt = 25%, tt = 50%',
      'TT = ০%, Tt = ১০০%, tt = ০% / TT = 0%, Tt = 100%, tt = 0%',
    ],
    correctIndex: 0,
    explanation:
      'Tt × Tt ক্রসে চারটি সম্ভাব্য ফলাফল হলো TT, Tt, Tt, tt—অর্থাৎ TT = ২৫%, Tt = ৫০% এবং tt = ২৫%। / Crossing Tt × Tt produces 1 TT : 2 Tt : 1 tt (25%, 50%, and 25%).',
  },
  {
    id: 'bdjso25-bio-s1',
    track: 'weekly',
    discipline: 'Biology',
    category: 'Secondary',
    yearTag: 'BdJSO 2025',
    prompt:
      'স্নায়ু আবেগ সঞ্চালন (অ্যাকশন পটেনশিয়াল এবং সিনাপটিক সঞ্চালন) সম্পর্কিত নিম্নলিখিত বিবৃতিগুলোর মধ্যে কোনটি সত্য?\nWhich of the following statements regarding nerve impulse transmission is true?',
    options: [
      'অ্যাকশন পটেনশিয়ালের সময় সোডিয়াম আয়ন নিউরনের বাইরে প্রবেশ করে / Sodium ions exit during action potential',
      'সোডিয়াম-পটাশিয়াম পাম্প অ্যাকশন পটেনশিয়াল উৎপন্ন করে / Sodium-potassium pump generates action potential',
      'নিউরোট্রান্সমিটার নির্গমন ক্যালসিয়াম আয়নের প্রবেশের উপর নির্ভর করে / Neurotransmitter release depends on the influx of calcium ions',
      'ভোল্টেজ-গেটেড পটাশিয়াম চ্যানেল ডিপোলারাইজেশনের সময় খোলে / Voltage-gated K⁺ channels open during depolarization',
    ],
    correctIndex: 2,
    explanation:
      'অ্যাক্সন টার্মিনালে আবেগ পৌঁছালে ভোল্টেজ-গেটেড Ca²⁺ চ্যানেল খুলে যায় এবং Ca²⁺ প্রবেশের ফলেই নিউরোট্রান্সমিটার নিঃসৃত হয়। / Calcium ion influx through voltage-gated channels at the axon terminal triggers neurotransmitter release.',
  },
  {
    id: 'bdjso25-bio-s2',
    track: 'weekly',
    discipline: 'Biology',
    category: 'Secondary',
    yearTag: 'BdJSO 2025',
    prompt:
      'একটি ডিপ্লয়েড প্রাণীকোষে (2n = 6, তিন জোড়া ক্রোমোজোম) মিয়োসিস I-এর সময় একটি জোড়া ক্রোমোজোম (C এবং C’) পৃথক না হয়ে উভয়ই একটি অপত্য কোষে চলে যায়। মিয়োসিস II ও সাইটোকাইনেসিস স্বাভাবিকভাবে ঘটলে, নিম্নলিখিত বিবৃতিগুলোর মধ্যে কোনটি সত্য?\nSuppose a diploid animal cell (2n = 6) undergoes meiosis, and one pair of homologous chromosomes fails to separate in meiosis I, while meiosis II and cytokinesis occur normally. Which statement is true?',
    options: [
      'একটি অপত্য কোষে ৫টি ক্রোমোজোম থাকবে / One daughter cell will have 5 chromosomes',
      'একটি অপত্য কোষে ৪টি ক্রোমোজোম থাকবে / One daughter cell will have 4 chromosomes',
      'একটি অপত্য কোষে ৩টি ক্রোমোজোম থাকবে / One daughter cell will have 3 chromosomes',
      'সব অপত্য কোষে ৩টি করে ক্রোমোজোম থাকবে / All daughter cells will have 3 chromosomes each',
    ],
    correctIndex: 1,
    explanation:
      'মিয়োসিস I-এ ননডিসজাংশন হলে একটি কোষে n + 1 = 4টি এবং অন্য কোষে n − 1 = 2টি ক্রোমোজোম যায়; মিয়োসিস II-এর পর অপত্য কোষগুলোতে ৪, ৪, ২ ও ২টি ক্রোমোজোম থাকে। / Nondisjunction at meiosis I produces cells with n+1 = 4 and n−1 = 2 chromosomes after normal meiosis II.',
  },
  {
    id: 'bdjso25-bio-s3',
    track: 'monthly',
    discipline: 'Biology',
    category: 'Secondary',
    yearTag: 'BdJSO 2025',
    prompt:
      'একটি সিলিন্ডারে অক্সিজেনের ঘনত্ব ৫০% এবং বাকি গ্যাসগুলো নিষ্ক্রিয়। যদি একজন ব্যক্তি এই গ্যাস শ্বাস নেয়, তবে তার রক্তে অক্সিজেনের পরিমাণ স্বাভাবিকের তুলনায় কী হবে?\nIn a cylinder, the oxygen concentration is 50%, and the remaining gases are inert. If a person breathes this gas, what will happen to the oxygen concentration in their blood compared to normal?',
    options: [
      'বেড়ে যাবে / Increase',
      'কমে যাবে / Decrease',
      'একই থাকবে / Remains Same',
      'বেড়ে অক্সিজেন টক্সিসিটি হবে / Would increase and cause oxygen toxicity',
    ],
    correctIndex: 0,
    explanation:
      'স্বাভাবিক বায়ুতে অক্সিজেন ~২১% থাকে; ৫০% অক্সিজেনযুক্ত বায়ু শ্বাস নিলে অ্যালভিওলার আংশিক চাপ বেড়ে রক্তে অক্সিজেনের পরিমাণ বৃদ্ধি পায়। / Breathing 50% oxygen instead of normal ~21% increases alveolar partial pressure and elevates blood oxygen concentration.',
  },
  {
    id: 'bdjso25-bio-s4',
    track: 'monthly',
    discipline: 'Biology',
    category: 'Secondary',
    yearTag: 'BdJSO 2025',
    prompt:
      'উপরে প্রদত্ত ইউক্যারিওট ও প্রোক্যারিওট কোষের তুলনামূলক চিত্র অনুযায়ী নিচের কোন বিবৃতিগুলো সঠিক?\n(A) প্রোক্যারিওট কোষে সুসংগঠিত নিউক্লিয়াস থাকে।\n(B) ইউক্যারিওট কোষে মাইটোকন্ড্রিয়া থাকে না।\n(C) উভয় প্রকার কোষেই রাইবোজোম বিদ্যমান।\n(D) প্রোক্যারিওট কোষে গলজি বডির মতো ঝিল্লিবদ্ধ অঙ্গাণু থাকে।\nChoose the correct option based on the Eukaryotic vs Prokaryotic cell comparison diagram:',
    promptBn:
      'উপরে প্রদত্ত ইউক্যারিওট ও প্রোক্যারিওট কোষের তুলনামূলক চিত্র অনুযায়ী নিচের কোন বিবৃতিটি সঠিক?\n(A) প্রোক্যারিওট কোষে একটি সুসংগঠিত নিউক্লিয়াস থাকে।\n(B) ইউক্যারিওট কোষে মাইটোকন্ড্রিয়া থাকে না।\n(C) উভয় প্রকার কোষেই রাইবোজোম বিদ্যমান।\n(D) প্রোক্যারিওট কোষে গলজি বডির মতো ঝিল্লিবদ্ধ অঙ্গাণু থাকে।',
    promptEn:
      'Which of the following statements is correct based on the Eukaryotic vs Prokaryotic cell comparison diagram?\n(A) Prokaryotic cells have a well-defined nucleus.\n(B) Eukaryotic cells do not contain mitochondria.\n(C) Ribosomes are present in both prokaryotic and eukaryotic cells.\n(D) Prokaryotic cells contain membrane-bound organelles like Golgi bodies.',
    options: [
      '(A) ও (C) / (A) and (C) only',
      '(C) শুধুমাত্র / (C) only',
      '(B) ও (D) / (B) and (D) only',
      '(A), (B) ও (C) / (A), (B), and (C)',
    ],
    correctIndex: 1,
    explanation:
      'প্রোক্যারিওট কোষে সুসংগঠিত নিউক্লিয়াস বা গলজি বডি থাকে না এবং ইউক্যারিওট কোষে মাইটোকন্ড্রিয়া থাকে; তবে উভয় কোষেই রাইবোজোম বিদ্যমান—তাই শুধুমাত্র (C) সঠিক। / Only (C) is true: ribosomes occur in both cell types, whereas eukaryotes have mitochondria/nucleus and prokaryotes lack membrane-bound organelles.',
  },
  // ── BdJSO 2025 Physics (Primary, Junior, Secondary) ───────────────────────
  {
    id: 'bdjso25-phy-p1',
    track: 'weekly',
    discipline: 'Physics',
    category: 'Primary',
    yearTag: 'BdJSO 2025',
    prompt:
      'একটি গাড়ি প্রতি 30 মিনিটে 20 কিলোমিটার যায় এবং 5 মিনিট বিশ্রাম নেয়। 60 কিলোমিটার যেতে মোট কত মিনিট লাগবে?\nA car travels 20 kilometers every 30 minutes and takes a 5-minute break. How many minutes will it take to travel 60 kilometers?',
    options: [
      '95 মিনিট / 95 minutes',
      '100 মিনিট / 100 minutes',
      '105 মিনিট / 105 minutes',
      '115 মিনিট / 115 minutes',
    ],
    correctIndex: 2,
    explanation:
      'প্রতি 20 কিমি ধাপে 30 মিনিট চলা + 5 মিনিট বিশ্রাম = 35 মিনিট। 60 কিমি (৩ ধাপ) যেতে মোট 3 × 35 = 105 মিনিট লাগে। / Taking 30 min travel + 5 min break per 20 km gives 35 min per segment, or 3 × 35 = 105 minutes for 60 km.',
  },
  {
    id: 'bdjso25-phy-p2',
    track: 'weekly',
    discipline: 'Physics',
    category: 'Primary',
    yearTag: 'BdJSO 2025',
    prompt:
      '10 কেজি ভরের একটি ব্লক একটি ঘর্ষণহীন আনত তলে রয়েছে, যা অনুভূমিকের সাথে 30° কোণ করে। আনত তলের সমান্তরালভাবে 50 N বল প্রয়োগ করে ব্লকটি উপরে টানা হচ্ছে (g = 10 m/s²)। ব্লকের ত্বরণ কত?\nA block of mass 10 kg is on a frictionless inclined plane making an angle of 30° with the horizontal. A force of 50 N is applied parallel to the incline to pull the block upward (g = 10 m/s²). What is the acceleration of the block?',
    options: ['0 m/s²', '2 m/s²', '3 m/s²', '5 m/s²'],
    correctIndex: 0,
    explanation:
      'নিচের দিকে অভিকর্ষজ বলের উপাংশ = mg sin(30°) = 10 × 10 × 0.5 = 50 N। উপরের বলও 50 N হওয়ায় লব্ধি বল শূন্য ও ত্বরণ 0 m/s²। / The downward component mg sin(30°) = 50 N cancels the 50 N upward pull, leaving zero net force and 0 m/s² acceleration.',
  },
  {
    id: 'bdjso25-phy-p3',
    track: 'monthly',
    discipline: 'Physics',
    category: 'Primary',
    yearTag: 'BdJSO 2025',
    prompt:
      'ছবিটি দেখো। যদি সুইচটি বন্ধ (off) করে দেওয়া হয়, তাহলে কী হবে?\nLook at the picture. What will happen if the switch is turned off?',
    options: [
      'বাতিটি জ্বলে উঠবে / The bulb will glow',
      'বাতিটি জ্বলবে না / The bulb will not glow',
      'ব্যাটারি বিস্ফোরিত হবে / The battery will explode',
      'বাতিটি আরও উজ্জ্বল হবে / The bulb will become brighter',
    ],
    correctIndex: 1,
    explanation:
      'সুইচটি বন্ধ (off / খোলা) থাকলে বর্তনী অসম্পূর্ণ থাকে এবং বিদ্যুৎ প্রবাহিত হয় না, তাই বাতিটি জ্বলবে না। / When the switch is off, the circuit is open so no current flows and the bulb will not glow.',
  },
  {
    id: 'bdjso25-phy-p4',
    track: 'monthly',
    discipline: 'Physics',
    category: 'Primary',
    yearTag: 'BdJSO 2025',
    prompt:
      'একটি পুলি ব্যবস্থায়, 2 কেজি এবং 3 কেজি ভরের দুটি ব্লক একটি ঘর্ষণহীন সমতল টেবিলে একটি ভারহীন দড়ি দ্বারা সংযুক্ত, যা ঘর্ষণহীন পুলির মাধ্যমে গেছে। 4 কেজি একটি ব্লক উল্লম্বভাবে ঝুলছে। ব্যবস্থার ত্বরণ নির্ণয় করুন (g = 10 m/s²)।\nIn a pulley system, two blocks of masses 2 kg and 3 kg are on a frictionless horizontal table, connected by a massless string over a massless, frictionless pulley. A 4 kg block hangs vertically. Calculate the acceleration of the system (take g = 10 m/s²).',
    options: ['2.22 m/s²', '4.44 m/s²', '5.00 m/s²', '8.88 m/s²'],
    correctIndex: 1,
    explanation:
      'ঝুলন্ত 4 kg ভরের ওজন = 4 × 10 = 40 N এবং মোট ভর = 2 + 3 + 4 = 9 kg। সুতরাং ত্বরণ a = 40 / 9 ≈ 4.44 m/s²। / Driving weight 40 N divided by total mass 9 kg gives acceleration a = 40/9 ≈ 4.44 m/s².',
  },
  {
    id: 'bdjso25-phy-j1',
    track: 'weekly',
    discipline: 'Physics',
    category: 'Junior',
    yearTag: 'BdJSO 2025',
    prompt:
      'একটি ফোটন, যার তরঙ্গদৈর্ঘ্য 0.01 nm, একটি স্থির ইলেকট্রনের সাথে কম্পটন বিক্ষেপণে অংশ নেয়, যেখানে বিক্ষেপণ কোণ 90°। বিক্ষিপ্ত ফোটনের তরঙ্গদৈর্ঘ্য পরিবর্তন (উত্তরপত্রের প্রদত্ত মান, nm-এ) নির্ণয় কর।\nA photon with a wavelength of 0.01 nm undergoes Compton scattering with a stationary electron at a scattering angle of 90°. Calculate the Compton wavelength value reported in the answer key (in nm).',
    options: ['0.001213 nm', '0.002426 nm', '0.004852 nm', '0.010000 nm'],
    correctIndex: 1,
    explanation:
      '90° কোণে কম্পটন তরঙ্গদৈর্ঘ্য সরণ Δλ = (h / m_e c)(1 − cos 90°) = 0.002426 nm (প্রদত্ত উত্তরপত্রে এই মানটিই উত্তর; আর মোট বিক্ষিপ্ত তরঙ্গদৈর্ঘ্য λ′ = λ + Δλ = 0.012426 nm)। / At 90°, Compton shift Δλ = h/(m_e c) = 0.002426 nm (as keyed in the PDF; total λ′ = 0.012426 nm).',
  },
  {
    id: 'bdjso25-phy-j2',
    track: 'weekly',
    discipline: 'Physics',
    category: 'Junior',
    yearTag: 'BdJSO 2025',
    prompt:
      'রূপার এবং তামার দুটি রড, প্রতিটির দৈর্ঘ্য ২০ সেমি, গরম পানিতে ডুবিয়ে গলানো হয়। ৫ মিনিট পর রূপার রড ১২ সেমি এবং তামার রড ৯ সেমি থাকে। রূপার ও তামার তাপ পরিবহন ক্ষমতার অনুপাত কত?\nTwo metal rods, silver and copper, each 20 cm long, are melted by immersing one end in hot water. After 5 minutes, the silver rod is 12 cm, and the copper rod is 9 cm. What is the ratio of the thermal conductivity of silver to copper?',
    options: ['8/11', '12/9', '11/8', '9/12'],
    correctIndex: 0,
    explanation:
      '৫ মিনিটে রূপার রডের গলিত অংশ 20 − 12 = 8 সেমি এবং তামার রডের গলিত অংশ 20 − 9 = 11 সেমি, যা প্রদত্ত উত্তর অনুযায়ী 8/11 অনুপাত দেয়। / In 5 minutes, 20 − 12 = 8 cm of silver and 20 − 9 = 11 cm of copper melted, giving the ratio 8/11.',
  },
  {
    id: 'bdjso25-phy-j3',
    track: 'monthly',
    discipline: 'Physics',
    category: 'Junior',
    yearTag: 'BdJSO 2025',
    prompt:
      'একটি রাবার বল উচ্চতা h থেকে পড়ে এবং h/3 উচ্চতা পর্যন্ত উঠে আসে। প্রাথমিক অবস্থার মোট শক্তির শতকরা ক্ষতি এবং বলটি মাটিতে আঘাত করার আগে এর বেগ যথাক্রমে হলো:\nA rubber ball falls from a height h and rebounds up to a height of h/3. The percentage loss of total energy of the initial system as well as the velocity of the ball before it strikes the ground, respectively, are:',
    options: [
      '67%, √(2gh)',
      '60%, √(gh)',
      '50%, √(3gh)',
      '33%, √(4gh)',
    ],
    correctIndex: 0,
    explanation:
      'শক্তির ক্ষতি = (h − h/3)/h = 2/3 ≈ 67% এবং h উচ্চতা থেকে পড়ার পর মাটি স্পর্শের মুহূর্তে বেগ v = √(2gh)। / Energy loss is (h − h/3)/h = 2/3 ≈ 67%, and impact speed from height h is √(2gh).',
  },
  {
    id: 'bdjso25-phy-j4',
    track: 'monthly',
    discipline: 'Physics',
    category: 'Junior',
    yearTag: 'BdJSO 2025',
    prompt:
      'প্রদত্ত ব্যবস্থায়, ব্লক P (ভর m₁ = 2 kg) এবং ব্লক Q (ভর m₂ = 3 kg) একটি ঘর্ষণহীন সমতল পৃষ্ঠে ভারহীন দড়ি দ্বারা সংযুক্ত হয়ে ভারহীন ও ঘর্ষণহীন পুলির মাধ্যমে গেছে। ব্লক R (ভর m₃ = 4 kg) উল্লম্বভাবে ঝুলছে। g = 10 m/s² ধরে ব্যবস্থার ত্বরণ নির্ণয় করুন।\nIn the given system, block P (m₁ = 2 kg) and block Q (m₂ = 3 kg) are on a frictionless horizontal surface connected by a massless string passing over a frictionless pulley to vertically hanging block R (m₃ = 4 kg). Assuming g = 10 m/s², calculate the acceleration of the system.',
    options: ['3.33 m/s²', '4.44 m/s²', '6.67 m/s²', '8.88 m/s²'],
    correctIndex: 1,
    explanation:
      'মোট চালক বল m₃g = 4 × 10 = 40 N এবং মোট ভর = 2 + 3 + 4 = 9 kg। সুতরাং ত্বরণ a = 40 / 9 ≈ 4.44 m/s²। / Net driving force is 40 N over total mass 9 kg, yielding a = 40/9 ≈ 4.44 m/s².',
  },
  {
    id: 'bdjso25-phy-s1',
    track: 'weekly',
    discipline: 'Physics',
    category: 'Secondary',
    yearTag: 'BdJSO 2025',
    prompt:
      'একটি সিলিন্ডারে রক্ষিত অক্সিজেন গ্যাসের আয়তন 1×10⁻² m³, তাপমাত্রা 100 K এবং চাপ 3.5×10⁵ N/m²। তাপমাত্রা স্থির রেখে কিছু অক্সিজেন ব্যবহার করায় চাপ কমে 1.3×10⁵ N/m² হলো। ব্যবহৃত অক্সিজেনের ভর নির্ণয় কর (R = 8.31 J·K⁻¹·mol⁻¹)।\nOxygen gas is kept in a cylinder having a volume of 1×10⁻² m³, temperature 100 K, and initial pressure 3.5×10⁵ N/m². Some oxygen is used at constant temperature, decreasing pressure to 1.3×10⁵ N/m². Find the mass of oxygen used (R = 8.31 J·K⁻¹·mol⁻¹).',
    options: [
      '0.0424 kg (≈ 42.4 g)',
      '0.0848 kg (≈ 84.8 g)',
      '0.1320 kg (≈ 132.0 g)',
      '0.2200 kg (≈ 220.0 g)',
    ],
    correctIndex: 1,
    explanation:
      'Δn = (ΔP·V)/(R·T) = (2.2×10⁵ × 10⁻²)/(8.31 × 100) ≈ 2.65 mol। অক্সিজেন (O₂) এর মোলার ভর 32 g/mol হওয়ায় ব্যবহৃত ভর ≈ 84.8 g = 0.0848 kg। / From Δn = ΔP·V/(R·T) ≈ 2.65 mol of O₂ (32 g/mol), used mass ≈ 84.8 g (0.0848 kg).',
  },
  {
    id: 'bdjso25-phy-s2',
    track: 'weekly',
    discipline: 'Physics',
    category: 'Secondary',
    yearTag: 'BdJSO 2025',
    prompt:
      '0.05 mm পুরু কাগজকে পরাবিদ্যুৎ (dielectric) হিসেবে ব্যবহার করে 1 μF ধারকত্বের একটি সমান্তরাল পাত ধারক তৈরি করা হলো। এর জন্য 0.2 m ব্যাসের গোলাকার ধাতব চাকতি কতটি প্রয়োজন হবে? (কাগজের পরাবৈদ্যুতিক ধ্রুবক k = 4, ε₀ = 8.9 × 10⁻¹² C²/N·m²)\nA parallel plate capacitor of capacitance 1 μF is made using paper of thickness 0.05 mm as the dielectric. How many circular metal plates of diameter 0.2 m are required? (k = 4, ε₀ = 8.9 × 10⁻¹² C²/(N·m²))',
    options: ['N = 43', 'N = 64', 'N = 86', 'N = 128'],
    correctIndex: 2,
    explanation:
      'প্রদত্ত পুরুত্ব 0.05 mm, ব্যাস 0.2 m ও k = 4 মানের জন্য BdJSO 2025 উত্তরপত্র অনুযায়ী প্রয়োজনীয় ধাতব চাকতির সংখ্যা N = 86। / With thickness 0.05 mm, diameter 0.2 m, and k = 4, the BdJSO 2025 answer key gives N = 86 plates.',
  },
  {
    id: 'bdjso25-phy-s3',
    track: 'monthly',
    discipline: 'Physics',
    category: 'Secondary',
    yearTag: 'BdJSO 2025',
    prompt:
      'দুইজন সাইকেল আরোহী P এবং Q পার্ক থেকে বাড়ি ফেরার অবস্থান-সময় গ্রাফ নিচে দেখানো হয়েছে।\n(A) P পার্কের কাছাকাছি থাকে\n(B) Q, P এর চেয়ে কম সময়ে বাড়ি পৌঁছায়\n(C) Q, P এর চেয়ে দ্রুত চলে\n(D) P, Q এর চেয়ে দ্রুত চলে\n(E) Q পার্ক থেকে দূরে থাকে\nThe position-time graphs for two cyclists P and Q returning from the park to their homes are shown. Choose the correct option:',
    promptBn:
      'দুইজন সাইকেল আরোহী P এবং Q পার্ক থেকে বাড়ি ফেরার অবস্থান-সময় গ্রাফ চিত্রে দেখানো হয়েছে। নিচের কোন কোন বিবৃতি সঠিক?\n(A) P পার্কের কাছাকাছি থাকে\n(B) Q, P এর চেয়ে কম সময়ে বাড়ি পৌঁছায়\n(C) Q, P এর চেয়ে দ্রুত চলে\n(D) P, Q এর চেয়ে দ্রুত চলে\n(E) Q পার্ক থেকে দূরে থাকে',
    promptEn:
      'The position-time graphs for two cyclists P and Q returning from the park to their homes are shown in the figure. Which statements are correct?\n(A) P lives closer to the park\n(B) Q reaches home faster than P\n(C) Q travels faster than P\n(D) P travels faster than Q\n(E) Q lives farther from the park',
    options: [
      '(A), (B) এবং (D) / (A), (B), and (D) only',
      '(A), (C) এবং (E) / (A), (C), and (E) only',
      '(B), (C) এবং (E) / (B), (C), and (E) only',
      '(A) এবং (C) / (A) and (C) only',
    ],
    correctIndex: 1,
    explanation:
      'অবস্থান-সময় গ্রাফে Q-এর ঢাল বেশি (দ্রুত চলে — C) এবং Q বেশি দূরত্ব অতিক্রম করে (দূরে থাকে — E, অর্থাৎ P কাছে থাকে — A)। তাই (A), (C) এবং (E) সঠিক। / Cyclist Q has a steeper slope (faster speed, C) and reaches a farther position (E, while P is closer, A).',
  },
  {
    id: 'bdjso25-phy-s4',
    track: 'monthly',
    discipline: 'Physics',
    category: 'Secondary',
    yearTag: 'BdJSO 2025',
    prompt:
      'একটি চাকতি (disc) একটি অনুভূমিক পৃষ্ঠে স্লিপ ছাড়াই গড়াচ্ছে। চাকতির ব্যাসার্ধ R। প্রাথমিকভাবে বিন্দু A চাকতির সর্বোচ্চ স্থানে অবস্থিত। যখন চাকতিটি অর্ধেক ঘূর্ণন সম্পন্ন করে, তখন বিন্দু A এর প্রাথমিক অবস্থান থেকে সরণ (displacement) কত হবে?\nA disc is rolling without slipping on a horizontal surface with radius R. Initially, point A is at the topmost point. When the disc completes half of its rotation, what is the displacement of point A from its initial position?',
    options: ['2R', 'πR', 'R√(π² + 2)', 'R√(π² + 4)'],
    correctIndex: 3,
    explanation:
      'স্লিপ ছাড়া অর্ধেক ঘূর্ণনে কেন্দ্র πR দূরত্ব সামনে যায় এবং বিন্দু A সর্বোচ্চ স্থান (2R) থেকে ভূমিতে নেমে আসে; তাই সরণ = √((πR)² + (2R)²) = R√(π² + 4)। / In half a roll without slipping, A advances horizontally by πR and drops by 2R, giving displacement √((πR)² + (2R)²) = R√(π² + 4).',
  },
  {
    id: 'bdjso-written-p1',
    track: 'weekly',
    discipline: 'Biology',
    category: 'Primary',
    yearTag: 'Written · BdJSO',
    questionType: 'written',
    prompt:
      'উদ্ভিদ খাদ্য তৈরি করতে কেন সূর্যালোক, পানি ও কার্বন ডাইঅক্সাইড ব্যবহার করে? ২–৩ বাক্যে লিখো।\nWhy do plants need sunlight, water, and carbon dioxide to make food? Explain briefly in 2–3 sentences.',
    options: ['Written', 'Written', 'Written', 'Written'],
    correctIndex: 0,
    modelAnswer:
      'উদ্ভিদ সালোকসংশ্লেষণ প্রক্রিয়ায় সূর্যালোকের শক্তি ব্যবহার করে পানি (H₂O) ও কার্বন ডাইঅক্সাইড (CO₂) থেকে গ্লুকোজ (খাদ্য) তৈরি করে এবং অক্সিজেন (O₂) নির্গত করে। পাতার ক্লোরোফিল সূর্যালোক শোষণ করে এই প্রক্রিয়া সম্পন্ন করে।\nDuring photosynthesis, plants use energy from sunlight absorbed by chlorophyll to combine water (H₂O) and carbon dioxide (CO₂) into glucose (food) and release oxygen (O₂).',
    explanation:
      'সালোকসংশ্লেষণের মূল সমীকরণ: 6CO₂ + 6H₂O + সূর্যালোক → C₆H₁₂O₆ + 6O₂। / Photosynthesis equation: 6CO₂ + 6H₂O + sunlight → C₆H₁₂O₆ + 6O₂.',
  },
  {
    id: 'bdjso-written-j1',
    track: 'weekly',
    discipline: 'Chemistry',
    category: 'Junior',
    yearTag: 'Written · BdJSO 2026',
    questionType: 'written',
    prompt:
      '২০০ mL ০.৫০ M HCl দ্রবণকে সম্পূর্ণ প্রশমিত করতে কত গ্রাম CaCO₃ প্রয়োজন? সমাধানের ধাপসহ লিখো। (Ca = 40, C = 12, O = 16)\nCalculate the mass of CaCO₃ required to completely neutralize 200 mL of 0.50 M HCl solution. Show your steps. (Ca = 40, C = 12, O = 16)',
    options: ['Written', 'Written', 'Written', 'Written'],
    correctIndex: 0,
    modelAnswer:
      'HCl-এর মোল সংখ্যা = 0.200 L × 0.50 M = 0.10 mol। বিক্রিয়া: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂। তাই CaCO₃ লাগবে 0.10 / 2 = 0.05 mol। CaCO₃-এর মোলার ভর = 100 g/mol, সুতরাং ভর = 0.05 × 100 = 5.0 g।\nMoles of HCl = 0.200 L × 0.50 M = 0.10 mol. Reaction: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. Moles of CaCO₃ = 0.05 mol. Molar mass = 100 g/mol, so mass = 5.0 g.',
    explanation:
      'স্টোইকিওমেট্রি অনুপাত CaCO₃ : HCl = 1 : 2 ব্যবহার করে সরাসরি ভর নির্ণয় করা যায়। / Use the 1:2 stoichiometry ratio of CaCO₃ to HCl to compute mass.',
  },
  {
    id: 'bdjso-written-s1',
    track: 'weekly',
    discipline: 'Physics',
    category: 'Secondary',
    yearTag: 'Written · BdJSO 2026',
    questionType: 'written',
    prompt:
      '২.০ kg ভরের এবং ১.২ m দৈর্ঘ্যের একটি সুষম কাঠের দণ্ড এক প্রান্তে কব্জাবদ্ধ এবং অন্য প্রান্তে উল্লম্ব স্প্রিং দিয়ে অনুভূমিকভাবে ধরে রাখা হয়েছে। সাম্যাবস্থায় স্প্রিংয়ের টান (tension) কত? (g = 9.8 m/s²)\nA uniform wooden rod of mass 2.0 kg and length 1.2 m is hinged at one end and held horizontally by a vertical spring at the other end. Find the tension in the spring at equilibrium. (g = 9.8 m/s²)',
    options: ['Written', 'Written', 'Written', 'Written'],
    correctIndex: 0,
    modelAnswer:
      'কব্জার সাপেক্ষে টর্ক সাম্য: ওজনের টর্ক = (2.0 × 9.8) × 0.6 = 11.76 N·m। স্প্রিংয়ের টর্ক = T × 1.2। অতএব T = 11.76 / 1.2 = 9.8 N।\nTaking torques about the hinge: τ_weight = (2.0 × 9.8) × (0.6 m) = 11.76 N·m. Balancing with T × 1.2 m gives T = 11.76 / 1.2 = 9.8 N.',
    explanation:
      'সুষম দণ্ডের ভরকেন্দ্র মাঝখানে (L/2 = 0.6 m) অবস্থিত বলে স্প্রিংয়ে মোট ওজনের অর্ধেক (mg/2 = 9.8 N) বল লাগে। / Because the center of mass is at L/2, the spring supports half the weight (mg/2 = 9.8 N).',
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
