export type DelegateMedal =
  | 'Silver'
  | 'Bronze'
  | 'Participant'
  | 'Active Squad';

export interface IjsoDelegateEntry {
  name: string;
  school: string;
  medal: DelegateMedal;
  note?: string;
}

export interface IjsoEditionChronicle {
  year: string;
  edition: string;
  hostCountry: string;
  hostCity: string;
  dates: string;
  theme?: string;
  silver: number;
  bronze: number;
  totalMedals: number;
  isFullSweep: boolean;
  statusTag: string;
  summary: string;
  teamLeaders: string[];
  highlights: string[];
  delegates: IjsoDelegateEntry[];
}

export interface SpsbEcosystemProgram {
  id: string;
  tag: string;
  title: string;
  titleBn: string;
  founded: string;
  summary: string;
  highlights: string[];
  sourceLabel: string;
  sourceUrl: string;
  targetRoute: 'ijso' | 'preparation' | 'events' | 'quiz-arena' | 'blog';
  ctaLabel: string;
}

export const IJSO_COMPLETE_CHRONICLE: IjsoEditionChronicle[] = [
  {
    year: '2015',
    edition: '12th IJSO',
    hostCountry: 'South Korea',
    hostCity: 'Daegu',
    dates: 'December 2 – 11, 2015',
    silver: 0,
    bronze: 1,
    totalMedals: 1,
    isFullSweep: false,
    statusTag: 'Historic Debut · 1st Medal',
    summary:
      'Bangladesh made its historic world debut at the 12th IJSO in Daegu following the inaugural 1st Bangladesh Junior Science Olympiad (BdJSO 2015), organized jointly by SPSB and BFF. Mohammad Farhan Rawnak brought home Bangladesh’s very first IJSO Bronze medal.',
    teamLeaders: [
      'Dr. Farseem Mannan Mohammady (Country Coordinator & Team Leader, BUET)',
      'Munir Hasan (Founder Organizer & President, SPSB)',
    ],
    highlights: [
      'First-ever six-member Bangladeshi junior science contingent at the global Olympiad',
      'Mohammad Farhan Rawnak earned Bangladesh’s maiden IJSO Bronze medal',
      'Launched a permanent nationwide pathway across Bangla & English medium schools',
    ],
    delegates: [
      {
        name: 'Mohammad Farhan Rawnak',
        school: 'Bangladesh National Contingent',
        medal: 'Bronze',
        note: 'Bangladesh’s first-ever IJSO medalist',
      },
      { name: 'Tahmid Mosaddek', school: 'Bangladesh National Contingent', medal: 'Participant' },
      { name: 'Fardim Munir', school: 'Bangladesh National Contingent', medal: 'Participant' },
      { name: 'Bhumika Sal Sabil', school: 'Bangladesh National Contingent', medal: 'Participant' },
      { name: 'Rubayat Ecolo', school: 'Bangladesh National Contingent', medal: 'Participant' },
      { name: 'Eram Shamshad', school: 'Bangladesh National Contingent', medal: 'Participant' },
    ],
  },
  {
    year: '2016',
    edition: '13th IJSO',
    hostCountry: 'Indonesia',
    hostCity: 'Bali',
    dates: 'December 2 – 11, 2016',
    silver: 3,
    bronze: 3,
    totalMedals: 6,
    isFullSweep: true,
    statusTag: '6/6 Full Medal Sweep',
    summary:
      'In only its second appearance, Team Bangladesh achieved a breakthrough 100% podium sweep in Bali—every single delegate returned with a medal, capturing 3 Silver and 3 Bronze medals across MCQ, Theory, and Experimental rounds.',
    teamLeaders: [
      'Prof. Dr. Farseem Mannan Mohammady (BUET & General Secretary, SPSB)',
      'SPSB Academic & Lab Mentors',
    ],
    highlights: [
      'First 6-for-6 full medal sweep in Bangladesh IJSO history',
      '3 Silver & 3 Bronze medals against international under-16 contingents',
      'Tahmid Mosaddek & Fardim Munir upgraded their 2015 debut experience into Silver',
    ],
    delegates: [
      {
        name: 'Tahmid Mosaddek',
        school: 'Notre Dame College, Dhaka',
        medal: 'Silver',
      },
      {
        name: 'Fardim Munir',
        school: 'Sir John Wilson School, Dhaka',
        medal: 'Silver',
      },
      {
        name: 'AKM Sadman Mahmud Abir',
        school: 'Pabna Zilla School',
        medal: 'Silver',
      },
      {
        name: 'Ahmed Nafis Farhan',
        school: 'Nasirabad Govt. High School, Chattogram',
        medal: 'Bronze',
      },
      {
        name: 'Nihal Zuhaer Parosh Miaji',
        school: 'Cumilla Zilla School',
        medal: 'Bronze',
      },
      {
        name: 'Miraz Ahmed Saadi',
        school: 'BAF Shaheen School, Dhaka',
        medal: 'Bronze',
      },
    ],
  },
  {
    year: '2017',
    edition: '14th IJSO',
    hostCountry: 'Netherlands',
    hostCity: 'Arnhem & Nijmegen',
    dates: 'December 3 – 12, 2017',
    theme: 'Water and Sustainability',
    silver: 1,
    bronze: 3,
    totalMedals: 4,
    isFullSweep: false,
    statusTag: '4 Global Medals · Nationwide Spread',
    summary:
      'Competing under the theme "Water and Sustainability" in the Netherlands, Bangladeshi students from Dhaka, Chattogram, Rajshahi, and Barishal clinched 1 Silver and 3 Bronze medals, reflecting BdJSO’s expanding reach across regional divisions.',
    teamLeaders: [
      'Prof. Dr. Farseem Mannan Mohammady (BUET & General Secretary, SPSB)',
    ],
    highlights: [
      '1 Silver medal won by Absar Khan Siam (Motijheel Ideal School & College)',
      'Ahmed Nafis Farhan earned back-to-back IJSO Bronze medals (2016 & 2017)',
      'Medalists represented four distinct divisions: Dhaka, Chattogram, Rajshahi & Barishal',
    ],
    delegates: [
      {
        name: 'Absar Khan Siam',
        school: 'Motijheel Ideal School & College, Dhaka',
        medal: 'Silver',
      },
      {
        name: 'Ahmed Nafis Farhan',
        school: 'Nasirabad Govt. High School, Chattogram',
        medal: 'Bronze',
        note: 'Back-to-back IJSO medalist (2016 & 2017)',
      },
      {
        name: 'Rubayat Jalal',
        school: 'Rajshahi University School',
        medal: 'Bronze',
      },
      {
        name: 'Imtiaz Tanvir Rahim',
        school: 'Barishal Zilla School',
        medal: 'Bronze',
      },
    ],
  },
  {
    year: '2018',
    edition: '15th IJSO',
    hostCountry: 'Botswana',
    hostCity: 'Gaborone',
    dates: 'December 2 – 11, 2018',
    theme: 'Discovery, Innovation and Environment',
    silver: 2,
    bronze: 4,
    totalMedals: 6,
    isFullSweep: true,
    statusTag: '6/6 Full Medal Sweep · 44 Nations',
    summary:
      'Competing against 276 young scientists from 44 countries and territories in Gaborone, Botswana, all six Bangladeshi delegates stood on the podium—securing 2 Silver and 4 Bronze medals.',
    teamLeaders: [
      'Jointly coordinated by SPSB & BFF with Al-Arafah Islami Bank sponsorship',
    ],
    highlights: [
      '2nd full 6-for-6 team medal sweep for Bangladesh',
      '2 Silver & 4 Bronze medals earned across MCQ, Theory & Practical tasks',
      'Tested on cross-disciplinary environmental and experimental challenges',
    ],
    delegates: [],
  },
  {
    year: '2019',
    edition: '16th IJSO',
    hostCountry: 'Qatar',
    hostCity: 'Doha',
    dates: 'December 3 – 12, 2019',
    silver: 4,
    bronze: 2,
    totalMedals: 6,
    isFullSweep: true,
    statusTag: 'Record 4 Silver · 6/6 Sweep',
    summary:
      'Bangladesh posted its highest-ever Silver medal haul at the 16th IJSO in Doha, Qatar—capturing 4 Silver and 2 Bronze medals with remarkable representation from Barishal, Mymensingh, Sylhet, and Dhaka.',
    teamLeaders: [
      'Prof. Dr. Farseem Mannan Mohammady (BUET)',
      'SPSB & BdJSO Academic Camp Mentors',
    ],
    highlights: [
      'Highest single-year Silver tally in Bangladesh history (4 Silver, 2 Bronze)',
      'All 6 delegates medaled, marking Bangladesh’s 3rd full 6-for-6 sweep',
      'Strong leadership from female delegates Kazi Tasfia Zahin & Zakia Tajnur Chowdhury (both Silver)',
    ],
    delegates: [
      {
        name: 'Abhishek Majumdar',
        school: 'Birshreshtha Noor Mohammad Public College, Dhaka',
        medal: 'Silver',
      },
      {
        name: 'Muhtasin Al Kafi',
        school: 'Barishal Cadet College',
        medal: 'Silver',
      },
      {
        name: 'Kazi Tasfia Zahin',
        school: 'Muminunnesa Govt. Women’s College, Mymensingh',
        medal: 'Silver',
      },
      {
        name: 'Zakia Tajnur Chowdhury',
        school: 'Blue Bird School & College, Sylhet',
        medal: 'Silver',
      },
      {
        name: 'Zuhayer Mahdiul Alam Ashfi',
        school: 'Mymensingh Zilla School',
        medal: 'Bronze',
      },
      {
        name: 'Ahmed Al Zubayer Anam',
        school: 'Green Field International School & College',
        medal: 'Bronze',
      },
    ],
  },
  {
    year: '2020',
    edition: 'COVID-19 Year (17th Deferred)',
    hostCountry: 'Online National Shift',
    hostCity: 'Nationwide Digital BdJSO',
    dates: '2020 Season',
    silver: 0,
    bronze: 0,
    totalMedals: 0,
    isFullSweep: false,
    statusTag: 'Digital Olympiad Pivot',
    summary:
      'While the 17th IJSO 2020 (originally scheduled in Frankfurt, Germany) was cancelled globally due to the COVID-19 pandemic, SPSB and BdJSO engineered Bangladesh’s custom online examination platform (online.bdjso.org) so thousands of students could keep learning safely from home.',
    teamLeaders: [
      'SPSB Technical & Academic Team',
    ],
    highlights: [
      'Launched 6th BdJSO Online Screening & Special Thematic E-Olympiads',
      'Zero interruption to nationwide youth science engagement during school closures',
      'Built digital infrastructure still serving 11,000+ registrants across 64 districts',
    ],
    delegates: [],
  },
  {
    year: '2021',
    edition: '18th IJSO',
    hostCountry: 'United Arab Emirates',
    hostCity: 'Dubai (Hybrid Format)',
    dates: 'December 12 – 21, 2021',
    silver: 2,
    bronze: 4,
    totalMedals: 6,
    isFullSweep: true,
    statusTag: '6/6 Hybrid Sweep · 2 Silver, 4 Bronze',
    summary:
      'Under pandemic hybrid protocols monitored locally with Dubai host coordination, all six members of Team Bangladesh medaled again (2 Silver, 4 Bronze). Khulna Zilla School remarkably contributed three of the six national delegates.',
    teamLeaders: [
      'Prof. Dr. Farseem Mannan Mohammady (Team Leader, BUET)',
    ],
    highlights: [
      '4th full 6-for-6 podium sweep under monitored hybrid exam conditions',
      'Muhtasin Al Kafi secured his second consecutive career IJSO Silver medal (2019 & 2021)',
      'Khulna Zilla School produced 3 national medalists in a single squad (Fattah, Swadhin, Nadid)',
    ],
    delegates: [
      {
        name: 'Muhtasin Al Kafi',
        school: 'Barishal Cadet College',
        medal: 'Silver',
        note: '2nd career IJSO Silver (2019 & 2021)',
      },
      {
        name: 'S. M. Abdul Fattah',
        school: 'Khulna Zilla School',
        medal: 'Silver',
      },
      {
        name: 'Swadhin Roy',
        school: 'Khulna Zilla School',
        medal: 'Bronze',
      },
      {
        name: 'Kazi Nadid Hossain',
        school: 'Khulna Zilla School',
        medal: 'Bronze',
      },
      {
        name: 'Amlan Dey',
        school: 'Mymensingh Zilla School',
        medal: 'Bronze',
      },
      {
        name: 'Abdur Rahman',
        school: 'Akij Foundation School & College',
        medal: 'Bronze',
      },
    ],
  },
  {
    year: '2022',
    edition: '19th IJSO',
    hostCountry: 'Colombia',
    hostCity: 'Bogotá',
    dates: 'December 2 – 12, 2022',
    silver: 0,
    bronze: 4,
    totalMedals: 4,
    isFullSweep: false,
    statusTag: '4 Bronze · South America Return',
    summary:
      'Returning to full in-person international competition after the pandemic in Bogotá, Colombia, the six-student Bangladesh contingent earned 4 Bronze medals on South American soil.',
    teamLeaders: [
      'Prof. Dr. Farseem Mannan Mohammady (BUET)',
      'SPSB & BdJSO Delegation Leaders',
    ],
    highlights: [
      'First full in-person post-pandemic IJSO journey across the globe to Colombia',
      'S. M. Abdul Fattah & Kazi Nadid Hossain earned their 2nd consecutive IJSO medals',
      'Serazus Salekin Sameen gained foundational experience before winning Silver in 2023',
    ],
    delegates: [
      {
        name: 'Azmaeen Adib',
        school: 'Udayan Uchcha Madhyamik Bidyalaya, Dhaka',
        medal: 'Bronze',
      },
      {
        name: 'Md. Nafis Noor Taseen',
        school: 'Birshreshtha Noor Mohammad Public College, Dhaka',
        medal: 'Bronze',
      },
      {
        name: 'Kazi Nadid Hossain',
        school: 'Khulna Zilla School',
        medal: 'Bronze',
        note: '2nd consecutive IJSO Bronze',
      },
      {
        name: 'S. M. Abdul Fattah',
        school: 'Khulna Zilla School',
        medal: 'Bronze',
        note: '2nd career IJSO medal (2021 Silver + 2022 Bronze)',
      },
      {
        name: 'Serazus Salekin Sameen',
        school: 'Cumilla Zilla School',
        medal: 'Participant',
        note: 'Later won Silver at 20th IJSO 2023',
      },
      {
        name: 'Marzuq Rahman',
        school: 'Cantonment English School & College',
        medal: 'Participant',
      },
    ],
  },
  {
    year: '2023',
    edition: '20th IJSO',
    hostCountry: 'Thailand',
    hostCity: 'Bangkok',
    dates: 'December 1 – 10, 2023',
    silver: 3,
    bronze: 3,
    totalMedals: 6,
    isFullSweep: true,
    statusTag: '6/6 Sweep · 54 Countries',
    summary:
      'Selected through the 9th BdJSO, Team Bangladesh returned to Bangkok, Thailand and defeated stiff competition from 54 countries—matching its 2016 benchmark with 3 Silver and 3 Bronze medals across all six delegates.',
    teamLeaders: [
      'Prof. Dr. Farseem Mannan Mohammady (Team Leader, BUET)',
      'Abidur Rahman (Co-Leader, BdJSO Academic Wing)',
      'Jalal Ahmed (Co-Leader, Al-Arafah Islami Bank)',
    ],
    highlights: [
      '5th full 6-for-6 podium sweep against 54 participating countries',
      '3 Silver (Faiz Ahmed, Manami Zaman, Sirazus Salekin Sameen) & 3 Bronze',
      'Cumilla Victoria Govt. College & Rajshahi Govt. Lab produced standout medalists',
    ],
    delegates: [
      {
        name: 'Faiz Ahmed',
        school: 'Govt. Laboratory High School, Rajshahi',
        medal: 'Silver',
      },
      {
        name: 'Manami Zaman',
        school: 'Viqarunnisa Noon School & College, Dhaka',
        medal: 'Silver',
      },
      {
        name: 'Sirazus Salekin Sameen',
        school: 'Cumilla Victoria Govt. College',
        medal: 'Silver',
        note: '2-time IJSO delegate (2022 & 2023 Silver)',
      },
      {
        name: 'Shubashish Halder',
        school: 'Notre Dame College, Dhaka',
        medal: 'Bronze',
      },
      {
        name: 'Taslima Tasnim Lamia',
        school: 'Cumilla Victoria Govt. College',
        medal: 'Bronze',
      },
      {
        name: 'Sabil Islam',
        school: 'Dhaka Residential Model College',
        medal: 'Bronze',
      },
    ],
  },
  {
    year: '2024',
    edition: '21st IJSO',
    hostCountry: 'Romania',
    hostCity: 'Bucharest (POLITEHNICA)',
    dates: 'December 2 – 11, 2024',
    silver: 0,
    bronze: 0,
    totalMedals: 0,
    isFullSweep: false,
    statusTag: 'Visa Disruption · 15,000+ Domestic Reach',
    summary:
      'Although the 10th BdJSO achieved a record domestic reach of 15,000+ students across all 64 districts and completed intensive residential selection camps, Bangladesh’s 6-member delegation could not compete in Bucharest due to external Schengen visa processing hurdles.',
    teamLeaders: [
      'Prof. Dr. Farseem Mannan Mohammady (BUET)',
      'SPSB & BdJSO National Organizing Committee',
    ],
    highlights: [
      '10th BdJSO drew 15,000+ nationwide registrants and regional events across Bangladesh',
      'Full 6-member team completed national camp & lab preparation despite external travel disruption',
      'Fueled fierce determination that led directly to 2025’s 6-for-6 Bronze comeback in Sochi',
    ],
    delegates: [],
  },
  {
    year: '2025',
    edition: '22nd IJSO',
    hostCountry: 'Russia',
    hostCity: 'Sochi (Sirius)',
    dates: 'November 23 – December 1, 2025',
    silver: 0,
    bronze: 6,
    totalMedals: 6,
    isFullSweep: true,
    statusTag: '6/6 Bronze Sweep · 45 Total Medals',
    summary:
      'Bouncing back strongly in Sochi (Sirius), Russia, all six young Bangladeshi scientists won Bronze medals—lifting Bangladesh’s 11-year global tally to 45 official medals (15 Silver, 30 Bronze).',
    teamLeaders: [
      'Prof. Dr. Farseem Mannan Mohammady (BUET)',
      'SPSB Mentors, Alumni Trainers & BFF Leadership',
    ],
    highlights: [
      '6th full 6-for-6 podium sweep in Bangladesh IJSO history',
      'Pushed cumulative international haul to 45 medals (15 Silver + 30 Bronze)',
      'Celebrated at a Dhaka Homecoming Reception on December 13, 2025',
    ],
    delegates: [
      {
        name: 'Abrar Jahin Pathan',
        school: 'Maple Leaf International School',
        medal: 'Bronze',
        note: 'Also selected for 23rd IJSO 2026 Sofia',
      },
      { name: 'Vihan Pal', school: 'Bangladesh National Team', medal: 'Bronze' },
      { name: 'Ahnaf Ahmed Sinan', school: 'Bangladesh National Team', medal: 'Bronze' },
      { name: 'H. M. Azizur Rahman Alif', school: 'Bangladesh National Team', medal: 'Bronze' },
      {
        name: 'Nashwan Haque Mahir',
        school: 'Dhaka Residential Model College',
        medal: 'Bronze',
        note: 'Also selected for 23rd IJSO 2026 Sofia',
      },
      { name: 'Ruffa Noor Jariyah', school: 'Bangladesh National Team', medal: 'Bronze' },
    ],
  },
  {
    year: '2026',
    edition: '23rd IJSO',
    hostCountry: 'Bulgaria',
    hostCity: 'Sofia',
    dates: 'December 2 – 9, 2026',
    silver: 0,
    bronze: 3,
    totalMedals: 3,
    isFullSweep: false,
    statusTag: '3 Bronze Medals · Sofia 2026',
    summary:
      'Selected from 11,000+ registrants through the 12th BdJSO, Team Bangladesh earned 3 Bronze medals at the 23rd IJSO 2026 in Sofia, Bulgaria (Abrar Zahin Pathan, Marjana Manha, and Nashwan Haque Mahir), lifting Bangladesh’s cumulative tally to 48 international medals (15 Silver + 33 Bronze).',
    teamLeaders: [
      'Dr. Farseem Mannan Mohammady (Team Leader · BUET & General Secretary, SPSB)',
      'Md. Rezaul Islam (Assistant Team Leader · Coordinator, BdJSO)',
      'Farzana Akter (Academic Coordinator · BdJSO & SPSB)',
    ],
    highlights: [
      '3 Bronze medals won by Abrar Zahin Pathan, Marjana Manha & Nashwan Haque Mahir',
      'Back-to-back IJSO Bronze medals for Abrar Zahin Pathan & Nashwan Haque Mahir (2025 & 2026)',
      'Raised Bangladesh’s all-time IJSO tally to 48 medals (15 Silver + 33 Bronze)',
    ],
    delegates: [
      {
        name: 'Abrar Zahin Pathan',
        school: 'Maple Leaf International School',
        medal: 'Bronze',
        note: '2026 Bronze Medal · Back-to-back medalist (2025 & 2026)',
      },
      {
        name: 'Marjana Manha',
        school: 'S.F.X. Green Herald International School',
        medal: 'Bronze',
        note: '2026 Bronze Medal · Junior Category National Champion',
      },
      {
        name: 'Nashwan Haque Mahir',
        school: 'Dhaka Residential Model College',
        medal: 'Bronze',
        note: '2026 Bronze Medal · Back-to-back medalist (2025 & 2026)',
      },
      {
        name: 'Ahmed Saad',
        school: 'St. Joseph International School',
        medal: 'Participant',
      },
      {
        name: 'Mohammad Saifan Haydar',
        school: 'St. Joseph International School',
        medal: 'Participant',
      },
      {
        name: 'Kazi Sunehra Islam Samriddhi',
        school: 'S.F.X. Green Herald International School',
        medal: 'Participant',
      },
    ],
  },
];

export const SPSB_ECOSYSTEM_PROGRAMS: SpsbEcosystemProgram[] = [
  {
    id: 'spsb-congress',
    tag: 'Flagship Since 2013',
    title: 'Children’s Science Congress',
    titleBn: 'শিশু-কিশোর বিজ্ঞান কংগ্রেস',
    founded: 'Jointly with BFF',
    summary:
      'Bangladesh’s premier youth research conference where Class 3–12 students work like real scientists—writing scientific papers, designing experiments, and defending research posters before university faculty.',
    highlights: [
      'Research Paper, Poster & Science Project tracks',
      'Mentorship connecting school researchers to national fairs',
    ],
    sourceLabel: 'SPSB Official Hub',
    sourceUrl: 'https://www.facebook.com/SPSBZone',
    targetRoute: 'events',
    ctaLabel: 'Explore Events',
  },
  {
    id: 'spsb-bdjso',
    tag: 'Global Gateway',
    title: 'Bangladesh Junior Science Olympiad',
    titleBn: 'বাংলাদেশ জুনিয়র সায়েন্স অলিম্পিয়াড',
    founded: '12 Editions · 2015–2026',
    summary:
      'SPSB and BFF’s flagship under-16 Physics, Chemistry, and Biology olympiad reaching all 64 districts for free—sending Team Bangladesh to IJSO with 48 medals won so far.',
    highlights: [
      '11,000+ registrants in 2026 across Bangla & English media',
      '6 full-team podium sweeps in 2016, 2018, 2021, 2023 & 2025',
    ],
    sourceLabel: 'BdJSO Official Page',
    sourceUrl: 'https://www.facebook.com/bdjso',
    targetRoute: 'ijso',
    ctaLabel: 'IJSO Chronicle',
  },
  {
    id: 'spsb-masslab',
    tag: 'Practical Hands-On Lab',
    title: 'Maksudul Alam Science Lab (MassLab)',
    titleBn: 'মাকসুদুল আলম বিজ্ঞানাগার',
    founded: 'Dhanmondi, Dhaka',
    summary:
      'Named after renowned Bangladeshi genome scientist Dr. Maksudul Alam, MassLab gives school students hands-on wet-lab titration, optics, microscopy, electronics, IoT, and robotics experience.',
    highlights: [
      'Hosts final 40%-practical lab prep for IJSO national teams',
      'Bridges textbook theory with real scientific apparatus',
    ],
    sourceLabel: 'SPSBZone Labs',
    sourceUrl: 'https://spsb.org',
    targetRoute: 'preparation',
    ctaLabel: 'Prep & Books',
  },
  {
    id: 'spsb-camps',
    tag: 'Research & Inquiry Camps',
    title: 'Kudrat-e-Khuda & Meghnad Saha Workshops',
    titleBn: 'কুদরত-ই-খুদা ক্যাম্প ও মেঘনাদ সাহা কর্মশালা',
    founded: 'Nationwide Activation',
    summary:
      'Multi-day science camps and regional workshops teaching scientific method, experimental error analysis, mathematical modeling, and problem-solving beyond rote memorization.',
    highlights: [
      'Cultivates "Why?" & "How?" inquiry habits in local schools',
      'Led by SPSB alumni medalists, BUET & DU mentors',
    ],
    sourceLabel: 'SPSB Programs',
    sourceUrl: 'https://www.facebook.com/SPSBZone',
    targetRoute: 'quiz-arena',
    ctaLabel: 'Practice Quiz',
  },
  {
    id: 'spsb-teachers',
    tag: '64-District Grassroots',
    title: 'School Olympiads & Teacher Training',
    titleBn: 'স্কুল অলিম্পিয়াড ও শিক্ষক প্রশিক্ষণ',
    founded: 'Since Dec 25, 2001',
    summary:
      'From Chunarughat and Savar to Netrokona and Rajshahi, SPSB volunteers run district School Olympiads alongside STEM pedagogy workshops empowering local science teachers.',
    highlights: [
      '90+ district dispatches & school activation drives archived',
      'Free Bangla & English question papers for every school',
    ],
    sourceLabel: 'BdJSO Outreach',
    sourceUrl: 'https://www.facebook.com/bdjso',
    targetRoute: 'events',
    ctaLabel: 'View 90+ Events',
  },
  {
    id: 'spsb-outreach',
    tag: 'Books & Sky Observation',
    title: 'Popular Science Publishing & Space Outreach',
    titleBn: 'বিজ্ঞান প্রকাশনা, বই ও আকাশ পর্যবেক্ষণ',
    founded: 'SPSB Community',
    summary:
      'Produces the official "Somossa o Somadhan Songket" problem books alongside World Space Week observances, astronomy nights, and National Science Day drives across Bangladesh.',
    highlights: [
      '3 official BdJSO solution guides by national team trainers',
      'Encourages young thinkers from Primary Class 3 upward',
    ],
    sourceLabel: 'SPSBZone Community',
    sourceUrl: 'https://www.facebook.com/SPSBZone',
    targetRoute: 'blog',
    ctaLabel: 'Read Stories',
  },
];

export const SPSB_OFFICIAL_LINKS = [
  {
    label: 'SPSB Official Facebook (SPSBZone)',
    handle: 'facebook.com/SPSBZone',
    url: 'https://www.facebook.com/SPSBZone',
  },
  {
    label: 'BdJSO Official Facebook',
    handle: 'facebook.com/bdjso',
    url: 'https://www.facebook.com/bdjso',
  },
  {
    label: 'SPSB Organization Portal',
    handle: 'spsb.org',
    url: 'https://spsb.org',
  },
  {
    label: 'BdJSO Official Website',
    handle: 'bdjso.org',
    url: 'https://bdjso.org',
  },
];
