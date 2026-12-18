export interface BilingualFaqItem {
  id: string;
  categoryEn: string;
  categoryBn: string;
  questionEn: string;
  questionBn: string;
  answerEn: string;
  answerBn: string;
}

export interface IjsoSquadMember {
  name: string;
  school: string;
  highlight?: string;
}

export interface LegacyMilestone {
  year: string;
  title: string;
  description: string;
}

export interface OldQuestionLink {
  year: string;
  round: 'Regional & Online' | 'National' | 'School Olympiad';
  label: string;
  url: string;
}

export const BILINGUAL_FAQS: BilingualFaqItem[] = [
  {
    "id": "faq-1",
    "categoryEn": "General Questions",
    "categoryBn": "সাধারণ প্রশ্ন",
    "questionEn": "Who can participate?",
    "questionBn": "কারা অংশগ্রহণ করতে পারবে?",
    "answerEn": "Students from any educational institution in any region of Bangladesh who were born on or after January 1, 2011, are eligible to participate.\n1. Primary – Grades 3 to 5.\n2. Junior – Grades 6 to 8.\n3. Secondary – Grades 9, 10, and 11 (born on or after January 1, 2011)",
    "answerBn": "বাংলাদেশের যেকোনো অঞ্চলের যেকোনো শিক্ষাপ্রতিষ্ঠানের ছাত্রছাত্রী, যাদের জন্ম ১ জানুয়ারি ২০১১ বা তার পরে, তারা অংশগ্রহণের যোগ্য।\n১. প্রাইমারি – ৩য় থেকে ৫ম শ্রেণি।\n২. জুনিয়র – ৬ষ্ঠ থেকে ৮ম শ্রেণি।\n৩. সেকেন্ডারি – ৯ম, ১০ম ও ১১শ শ্রেণি (১ জানুয়ারি ২০১১ বা তার পরে জন্ম)"
  },
  {
    "id": "faq-2",
    "categoryEn": "General Questions",
    "categoryBn": "সাধারণ প্রশ্ন",
    "questionEn": "Can students born before January 1, 2013 who are currently in class 9–10, or who are appearing for this year's SSC exam, participate this year?",
    "questionBn": "যাদের জন্ম ১ জানুয়ারি ২০১৩-এর আগে এবং যারা বর্তমানে ৯ম–১০ম শ্রেণিতে পড়ছে, অথবা এ বছরের এসএসসি পরীক্ষার্থী, তারা কি এ বছর অংশগ্রহণ করতে পারবে?",
    "answerEn": "Yes, they can participate. However, according to the IJSO rules, they cannot be selected as one of the six members of the Bangladesh team.",
    "answerBn": "হ্যাঁ, তারা অংশগ্রহণ করতে পারবে। তবে IJSO-এর নিয়ম অনুযায়ী, তাদের বাংলাদেশ দলের ছয়জন সদস্যের একজন হিসেবে নির্বাচিত করা যাবে না।"
  },
  {
    "id": "faq-3",
    "categoryEn": "General Questions",
    "categoryBn": "সাধারণ প্রশ্ন",
    "questionEn": "From what date can registration be done?",
    "questionBn": "কবে থেকে নিবন্ধন করা যাবে?",
    "answerEn": "From August 5, 2026.",
    "answerBn": "৫ আগস্ট, ২০২৬ থেকে।"
  },
  {
    "id": "faq-4",
    "categoryEn": "General Questions",
    "categoryBn": "সাধারণ প্রশ্ন",
    "questionEn": "Where do I register?",
    "questionBn": "আমি কোথায় নিবন্ধন করব?",
    "answerEn": "online.bdjso.org (details are provided there).",
    "answerBn": "online.bdjso.org (বিস্তারিত সেখানে দেওয়া আছে)।"
  },
  {
    "id": "faq-5",
    "categoryEn": "General Questions",
    "categoryBn": "সাধারণ প্রশ্ন",
    "questionEn": "Until what date can registration be done?",
    "questionBn": "কত তারিখ পর্যন্ত নিবন্ধন করা যাবে?",
    "answerEn": "Until August 20, 2026.",
    "answerBn": "২০ আগস্ট, ২০২৬ পর্যন্ত।"
  },
  {
    "id": "faq-6",
    "categoryEn": "General Questions",
    "categoryBn": "সাধারণ প্রশ্ন",
    "questionEn": "Can multiple students register using the same email address?",
    "questionBn": "একই ইমেইল ঠিকানা ব্যবহার করে কি একাধিক শিক্ষার্থী নিবন্ধন করতে পারবে?",
    "answerEn": "Yes, they can. For that reason, the usernames and passwords for different students will be different.",
    "answerBn": "হ্যাঁ, পারবে। এই কারণে ভিন্ন ভিন্ন শিক্ষার্থীর ইউজারনেম ও পাসওয়ার্ড আলাদা আলাদা হবে।"
  },
  {
    "id": "faq-7",
    "categoryEn": "General Questions",
    "categoryBn": "সাধারণ প্রশ্ন",
    "questionEn": "How much is the registration fee?",
    "questionBn": "নিবন্ধন ফি কত?",
    "answerEn": "No fee is required for registration.",
    "answerBn": "নিবন্ধনের জন্য কোনো ফি প্রয়োজন নেই।"
  },
  {
    "id": "faq-8",
    "categoryEn": "General Questions",
    "categoryBn": "সাধারণ প্রশ্ন",
    "questionEn": "National Round",
    "questionBn": "জাতীয় পর্ব",
    "answerEn": "The national round will be held in the first half of September. The date has not yet been announced. Once the regional round concludes in August, the details will be posted in the announcements section of the website.",
    "answerBn": "জাতীয় পর্ব সেপ্টেম্বরের প্রথমার্ধে অনুষ্ঠিত হবে। তারিখ এখনও ঘোষণা করা হয়নি। আগস্টে আঞ্চলিক পর্ব শেষ হওয়ার পর ওয়েবসাইটের ঘোষণা বিভাগে বিস্তারিত জানানো হবে।"
  },
  {
    "id": "faq-9",
    "categoryEn": "General Questions",
    "categoryBn": "সাধারণ প্রশ্ন",
    "questionEn": "In how many categories will the Olympiad be held?",
    "questionBn": "অলিম্পিয়াড কতটি ক্যাটাগরিতে অনুষ্ঠিত হবে?",
    "answerEn": "Three categories.\n1. Primary – Grades 3 to 5.\n2. Junior – Grades 6 to 8.\n3. Secondary – Grades 9, 10, and 11 (students born after January 1, 2011) and SSC 2026 candidates.",
    "answerBn": "তিনটি ক্যাটাগরিতে।\n১. প্রাইমারি – ৩য় থেকে ৫ম শ্রেণি।\n২. জুনিয়র – ৬ষ্ঠ থেকে ৮ম শ্রেণি।\n৩. সেকেন্ডারি – ৯ম, ১০ম ও ১১শ শ্রেণি (১ জানুয়ারি ২০১১-এর পরে জন্ম) এবং এসএসসি ২০২৬ পরীক্ষার্থী।"
  },
  {
    "id": "faq-10",
    "categoryEn": "General Questions",
    "categoryBn": "সাধারণ প্রশ্ন",
    "questionEn": "How do I prepare for the BdJSO?",
    "questionBn": "BdJSO-এর জন্য কীভাবে প্রস্তুতি নেব?",
    "answerEn": "Details can be found at the following link: bdjso.org/preparation",
    "answerBn": "বিস্তারিত জানতে এই লিংকে যান: bdjso.org/preparation"
  },
  {
    "id": "faq-11",
    "categoryEn": "General Questions",
    "categoryBn": "সাধারণ প্রশ্ন",
    "questionEn": "When will the Olympiad be held?",
    "questionBn": "অলিম্পিয়াড কবে অনুষ্ঠিত হবে?",
    "answerEn": "Once the dates and venues for the regional rounds are finalized, the information will be posted in the announcements section of the website. The regional Olympiads will take place throughout the month of August. Those who have registered within the designated timeframe will be notified via mobile and email.",
    "answerBn": "আঞ্চলিক পর্বের তারিখ ও ভেন্যু চূড়ান্ত হওয়ার পর তথ্য ওয়েবসাইটের ঘোষণা বিভাগে প্রকাশ করা হবে। আঞ্চলিক অলিম্পিয়াডগুলো আগস্ট মাস জুড়ে অনুষ্ঠিত হবে। নির্ধারিত সময়ের মধ্যে যারা নিবন্ধন করেছে তাদের মোবাইল ও ইমেইলের মাধ্যমে জানানো হবে।"
  },
  {
    "id": "faq-12",
    "categoryEn": "Registration Related",
    "categoryBn": "নিবন্ধন সংক্রান্ত",
    "questionEn": "I can't log in. What should I do?",
    "questionBn": "আমি লগইন করতে পারছি না। কী করব?",
    "answerEn": "Refresh the page and try again using your 6-digit username and password.",
    "answerBn": "পেজটি রিফ্রেশ করে আপনার ৬ সংখ্যার ইউজারনেম ও পাসওয়ার্ড দিয়ে আবার চেষ্টা করুন।"
  },
  {
    "id": "faq-13",
    "categoryEn": "Registration Related",
    "categoryBn": "নিবন্ধন সংক্রান্ত",
    "questionEn": "Where can I find the login option?",
    "questionBn": "লগইন অপশন কোথায় পাব?",
    "answerEn": "It is the last option in the right-hand corner of the website online.bdjso.org.",
    "answerBn": "এটি ওয়েবসাইটের ডান পাশের কোণায় শেষ অপশন হিসেবে online.bdjso.org-এ আছে।"
  },
  {
    "id": "faq-14",
    "categoryEn": "Registration Related",
    "categoryBn": "নিবন্ধন সংক্রান্ত",
    "questionEn": "I am a college student. Even if I was born in December 2008, will I not be able to participate?",
    "questionBn": "আমি একজন কলেজ শিক্ষার্থী। আমার জন্ম ডিসেম্বর ২০০৮ হলেও কি আমি অংশ নিতে পারব না?",
    "answerEn": "According to the IJSO rules, only those who will be 16 years of age or younger by December 31, 2025, are eligible to participate.",
    "answerBn": "IJSO-এর নিয়ম অনুযায়ী, শুধুমাত্র যাদের বয়স ৩১ ডিসেম্বর, ২০২৫ তারিখে ১৬ বছর বা তার কম হবে, তারাই অংশগ্রহণের যোগ্য।"
  },
  {
    "id": "faq-15",
    "categoryEn": "Registration Related",
    "categoryBn": "নিবন্ধন সংক্রান্ত",
    "questionEn": "I registered but haven't received a confirmation email. What should I do?",
    "questionBn": "আমি নিবন্ধন করেছি কিন্তু নিশ্চিতকরণ ইমেইল পাইনি। কী করব?",
    "answerEn": "You might have entered an incorrect email address during registration, which is why the email was not sent. If you entered the correct email address, please check the inbox as well as the Social, Updates, Promotions, and Spam folders.",
    "answerBn": "নিবন্ধনের সময় ভুল ইমেইল ঠিকানা দেওয়া হয়ে থাকতে পারে, যে কারণে ইমেইল পাঠানো হয়নি। সঠিক ইমেইল দিয়ে থাকলে, ইনবক্সের পাশাপাশি Social, Updates, Promotions এবং Spam ফোল্ডারও দেখুন।"
  },
  {
    "id": "faq-16",
    "categoryEn": "Registration Related",
    "categoryBn": "নিবন্ধন সংক্রান্ত",
    "questionEn": "I accidentally deleted the email containing my username and password. What should I do now?",
    "questionBn": "ইউজারনেম ও পাসওয়ার্ডসহ ইমেইলটি আমি ভুলবশত ডিলিট করে ফেলেছি। এখন কী করব?",
    "answerEn": "You need to register again before registration closes.",
    "answerBn": "নিবন্ধন শেষ হওয়ার আগেই আপনাকে আবার নিবন্ধন করতে হবে।"
  },
  {
    "id": "faq-17",
    "categoryEn": "Registration Related",
    "categoryBn": "নিবন্ধন সংক্রান্ত",
    "questionEn": "I am unable to log in despite having the correct username and password; what should I do?",
    "questionBn": "সঠিক ইউজারনেম ও পাসওয়ার্ড থাকা সত্ত্বেও লগইন করতে পারছি না; কী করব?",
    "answerEn": "Please double-check to ensure there are no spaces before or after the 6-digit username and password.",
    "answerBn": "দয়া করে নিশ্চিত করুন যে ৬ সংখ্যার ইউজারনেম ও পাসওয়ার্ডের আগে বা পরে কোনো স্পেস নেই।"
  },
  {
    "id": "faq-18",
    "categoryEn": "Registration Related",
    "categoryBn": "নিবন্ধন সংক্রান্ত",
    "questionEn": "I have forgotten my password. What should I do?",
    "questionBn": "আমি আমার পাসওয়ার্ড ভুলে গেছি। কী করব?",
    "answerEn": "Check if the password is saved automatically in your browser. If not, reset your password using the \"Forgot Password\" option that appears during login or by visiting this link: online.bdjso.org/forgot-password.",
    "answerBn": "আপনার ব্রাউজারে পাসওয়ার্ড স্বয়ংক্রিয়ভাবে সংরক্ষিত আছে কিনা দেখুন। না থাকলে, লগইনের সময় প্রদর্শিত \"Forgot Password\" অপশন ব্যবহার করুন অথবা এই লিংকে যান: online.bdjso.org/forgot-password।"
  },
  {
    "id": "faq-19",
    "categoryEn": "Registration Related",
    "categoryBn": "নিবন্ধন সংক্রান্ত",
    "questionEn": "Can't find the 'Forgot Password' option?",
    "questionBn": "'Forgot Password' অপশন খুঁজে পাচ্ছেন না?",
    "answerEn": "You need to reset your password by visiting this link: online.bdjso.org/forgot-password.",
    "answerBn": "এই লিংকে গিয়ে আপনার পাসওয়ার্ড রিসেট করতে হবে: online.bdjso.org/forgot-password।"
  },
  {
    "id": "faq-20",
    "categoryEn": "Registration Related",
    "categoryBn": "নিবন্ধন সংক্রান্ত",
    "questionEn": "I did not receive the 6-digit username and password via email. What should I do?",
    "questionBn": "আমি ইমেইলের মাধ্যমে ৬ সংখ্যার ইউজারনেম ও পাসওয়ার্ড পাইনি। কী করব?",
    "answerEn": "You need to register again. New registrations will not be possible after the deadline.",
    "answerBn": "আপনাকে আবার নিবন্ধন করতে হবে। নির্ধারিত সময়সীমার পর নতুন নিবন্ধন সম্ভব হবে না।"
  },
  {
    "id": "faq-21",
    "categoryEn": "Registration Related",
    "categoryBn": "নিবন্ধন সংক্রান্ত",
    "questionEn": "What will my username be?",
    "questionBn": "আমার ইউজারনেম কী হবে?",
    "answerEn": "The username is the 6-digit number sent to your email during registration. This is your registration number.",
    "answerBn": "নিবন্ধনের সময় আপনার ইমেইলে পাঠানো ৬ সংখ্যার নম্বরটিই আপনার ইউজারনেম। এটিই আপনার নিবন্ধন নম্বর।"
  },
  {
    "id": "faq-22",
    "categoryEn": "Login & Technical",
    "categoryBn": "লগইন ও কারিগরি",
    "questionEn": "I forgot my password. What should I do?",
    "questionBn": "আমি আমার পাসওয়ার্ড ভুলে গেছি। কী করব?",
    "answerEn": "Check if the password is saved automatically in your browser. If not, reset your password using the \"Forgot Password\" option that appears during login or by visiting this link: online.bdjso.org/forgot-password.",
    "answerBn": "আপনার ব্রাউজারে পাসওয়ার্ড স্বয়ংক্রিয়ভাবে সংরক্ষিত আছে কিনা দেখুন। না থাকলে, লগইনের সময় প্রদর্শিত \"Forgot Password\" অপশন ব্যবহার করুন অথবা এই লিংকে যান: online.bdjso.org/forgot-password।"
  },
  {
    "id": "faq-23",
    "categoryEn": "Login & Technical",
    "categoryBn": "লগইন ও কারিগরি",
    "questionEn": "I am unable to log in. What should I do?",
    "questionBn": "আমি লগইন করতে পারছি না। কী করব?",
    "answerEn": "Please refresh the page and try again by entering your 6-digit username and password. Make sure there are no spaces before or after the password.",
    "answerBn": "দয়া করে পেজটি রিফ্রেশ করে আপনার ৬ সংখ্যার ইউজারনেম ও পাসওয়ার্ড দিয়ে আবার চেষ্টা করুন। পাসওয়ার্ডের আগে বা পরে কোনো স্পেস নেই তা নিশ্চিত করুন।"
  },
  {
    "id": "faq-24",
    "categoryEn": "Login & Technical",
    "categoryBn": "লগইন ও কারিগরি",
    "questionEn": "I forgot my username. What should I do?",
    "questionBn": "আমি আমার ইউজারনেম ভুলে গেছি। কী করব?",
    "answerEn": "Visit online.bdjso.org/results and search by entering your name in the search bar. If your details appear, it means your registration was successful. The 6-digit username displayed there is the one you must use to log in.",
    "answerBn": "online.bdjso.org/results-এ গিয়ে সার্চ বারে আপনার নাম লিখে খুঁজুন। আপনার তথ্য দেখা গেলে বুঝবেন আপনার নিবন্ধন সফল হয়েছে। সেখানে প্রদর্শিত ৬ সংখ্যার ইউজারনেমটিই লগইনের জন্য ব্যবহার করতে হবে।"
  },
  {
    "id": "faq-25",
    "categoryEn": "Results",
    "categoryBn": "ফলাফল",
    "questionEn": "How will the results be announced?",
    "questionBn": "ফলাফল কীভাবে ঘোষণা করা হবে?",
    "answerEn": "Regional round results are announced at the venue on the day of the event.",
    "answerBn": "আঞ্চলিক পর্বের ফলাফল অনুষ্ঠানের দিন ভেন্যুতেই ঘোষণা করা হয়।"
  }
];

export const OLD_QUESTION_LINKS: OldQuestionLink[] = [
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Dhaka Primary | English",
    "url": "https://drive.google.com/file/d/1QqHv6eXoWhSILGwML2hPqyqJCFCVtxXF/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Dhaka Junior | English",
    "url": "https://drive.google.com/file/d/1QoUsruY-0Fo8GPy0NjY7PmbONLN1D9wL/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Dhaka Secondary | English",
    "url": "https://drive.google.com/file/d/1d1n7lnqgaMDifXmq1z0B-m4kB7rar-1-/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Dhaka Special | English",
    "url": "https://drive.google.com/file/d/1BG7s06HGxXkBLp-DMIXf_KdZP_cMV1e1/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Dhaka Primary | Bangla",
    "url": "https://drive.google.com/file/d/1QqHv6eXoWhSILGwML2hPqyqJCFCVtxXF/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Dhaka Junior | Bangla",
    "url": "https://drive.google.com/file/d/1y-rw0co4Gh6K22bqHs9rMpH-4rQ1CJKf/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Dhaka Secondary | Bangla",
    "url": "https://drive.google.com/file/d/1xazD__2V4CpK9SxbmZsWTiuH71E-mhK_/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Dhaka Special | Bangla",
    "url": "https://drive.google.com/file/d/1XGAaVDFyROl9lzhv3yABtm6Uw6jwr30y/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Chittagong Primary| English",
    "url": "https://drive.google.com/file/d/17yiInS95737Z974Ts_pViHAtQEFpa3Xb/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Chittagong Junior | English",
    "url": "https://drive.google.com/file/d/1Z8xtyZBiEVChlsCu8PhIko2KOMe8NJ0w/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Chittagong Secondary | English",
    "url": "https://drive.google.com/file/d/124zbAAXWbs-sBxTODA5RMJ0HDwDmt4nK/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Chittagong Special| English",
    "url": "https://drive.google.com/file/d/1KouF92MA9XWRHJ53KUi8umSPk9udZHXb/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Chittagong Primary | Bangla",
    "url": "https://drive.google.com/file/d/17yiInS95737Z974Ts_pViHAtQEFpa3Xb/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Chittagong Junior | Bangla",
    "url": "https://drive.google.com/file/d/1KjidsgEwNHIM0VsTYJQIiTzb3vCDT719/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Chittagong Secondary | Bangla",
    "url": "https://drive.google.com/file/d/1oTD0pWQhiM4zJ4APtj8pyPmzXK7zYqEJ/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Chittagong Special | Bangla",
    "url": "https://drive.google.com/file/d/1fLQASodOsxgCeMNiCdu0EzMArEI43IOw/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Netrokona Primary | English",
    "url": "https://drive.google.com/file/d/1V_LmTPa_EeyglCrSKRlTZnicPP_SgnSE/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Netrokona Junior | English",
    "url": "https://drive.google.com/file/d/10uj5fXPUyPIoog3F5TF_VFUIoG54tV_W/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Netrokona Secondary | English",
    "url": "https://drive.google.com/file/d/1fnRz7PKOhWgT3FobxS8hQeDmDE_oW8nq/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Netrokona Special | English",
    "url": "https://drive.google.com/file/d/1hK6Ith_w4CjbXgE8ASSk-qwQtO1OPk3D/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Netrokona Primary | Bangla",
    "url": "https://drive.google.com/file/d/1V_LmTPa_EeyglCrSKRlTZnicPP_SgnSE/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Netrokona Junior | Bangla",
    "url": "https://drive.google.com/file/d/1_sQNf3AoZzA1EDSzzapH_xQXP6vtnU1I/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Netrokona Secondary | Bangla",
    "url": "https://drive.google.com/file/d/1H6faTKA-djO-AWMq76Lrp99T_Kbdr0Lv/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Netrokona Special | Bangla",
    "url": "https://drive.google.com/file/d/1b8iZGOlYkV1SWMGGwGXiB43aIG-YcQ98/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Khulna Primary | English",
    "url": "https://drive.google.com/file/d/1AbYG7Q45GH6h66nkphAtfVcMii7SXlPR/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Khulna Junior | English",
    "url": "https://drive.google.com/file/d/1q7E2gNXB4lt7L-Lq6rjjIkFecASmHflk/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Khulna Secondary | English",
    "url": "https://drive.google.com/file/d/1XJgLFdVOgJ9K8KZ1d-1zOdJjOt4lqzPD/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Khulna Special | English",
    "url": "https://drive.google.com/file/d/1K3fkQZK2SRTHRWxV91fmKQ5OtZMUrG_i/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Khulna Primary | Bangla",
    "url": "https://drive.google.com/file/d/1AbYG7Q45GH6h66nkphAtfVcMii7SXlPR/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Khulna Junior | Bangla",
    "url": "https://drive.google.com/file/d/13TGmPI1jndIX12kUAJ3r6QbIhJLE3eQk/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Khulna Secondary | Bangla",
    "url": "https://drive.google.com/file/d/1xVK3_96tbr49XaVOAmA99X42Ayj_A1hQ/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Khulna Special | Bangla",
    "url": "https://drive.google.com/file/d/1HO9MASBkJ2n8wSUaa8nGJ3L5KELFToWl/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Junior",
    "url": "https://drive.google.com/file/d/1Vcle8SG3WbYOqb5VBYkacmogZ8uM3c2M/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "Regional & Online",
    "label": "Secondary",
    "url": "https://drive.google.com/file/d/1T6fTJwdPXkHxfPT81R1QOh7eMtwm-Pjb/view?usp=drive_link"
  },
  {
    "year": "2022",
    "round": "Regional & Online",
    "label": "Dhaka Primary | English",
    "url": "https://drive.google.com/file/d/1jvhxqNF7t1Czut6QjSnkrORV5OmM0diY/view?usp=drive_link"
  },
  {
    "year": "2022",
    "round": "Regional & Online",
    "label": "Dhaka Junior | English",
    "url": "https://drive.google.com/file/d/1ozcSqkBC6ssUR7TcSKGqEa1EuLOdeYnr/view?usp=drive_link"
  },
  {
    "year": "2022",
    "round": "Regional & Online",
    "label": "Dhaka Secondary | English",
    "url": "https://drive.google.com/file/d/1X7ew4dLlDzc0TOgKeRkiiSJz7YLDrNuR/view?usp=drive_link"
  },
  {
    "year": "2022",
    "round": "Regional & Online",
    "label": "Dhaka Primary | Bangla",
    "url": "https://drive.google.com/file/d/1bL-nDjfH6lpilBw4Nz0YN5tGQ3U8k_Pj/view?usp=drive_link"
  },
  {
    "year": "2022",
    "round": "Regional & Online",
    "label": "Dhaka Junior | Bangla",
    "url": "https://drive.google.com/file/d/1gf2-sXassnkX0o_gaYTanY73c-X3f55K/view?usp=drive_link"
  },
  {
    "year": "2022",
    "round": "Regional & Online",
    "label": "Dhaka Secondary | Bangla",
    "url": "https://drive.google.com/file/d/1OrudIzgbJKtagFG5PZelA-OVBKqiYyTT/view?usp=drive_link"
  },
  {
    "year": "2022",
    "round": "Regional & Online",
    "label": "Chittagong Primary | English",
    "url": "https://drive.google.com/file/d/1gE4NbczYXTIQf8Pved4umiVWH0suR4rb/view?usp=drive_link"
  },
  {
    "year": "2022",
    "round": "Regional & Online",
    "label": "Chittagong Junior | English",
    "url": "https://drive.google.com/file/d/1oFQz336Zyeyy5-DvDrquYNdgzrl2lvtu/view?usp=drive_link"
  },
  {
    "year": "2022",
    "round": "Regional & Online",
    "label": "Chittagong Secondary | English",
    "url": "https://drive.google.com/file/d/1GHhohRsUbpg6hm-Fp4HS5PnQpZiwb4DJ/view?usp=drive_link"
  },
  {
    "year": "2022",
    "round": "Regional & Online",
    "label": "Chittagong Primary | Bangla",
    "url": "https://drive.google.com/file/d/1b-TA4oqkiILMVi3xhi0z6euvXivTs4FW/view?usp=drive_link"
  },
  {
    "year": "2022",
    "round": "Regional & Online",
    "label": "Chittagong Junior | Bangla",
    "url": "https://drive.google.com/file/d/1QPAE1H3PL1FPtznk-Ki-sSiA0Jb89Onw/view?usp=drive_link"
  },
  {
    "year": "2022",
    "round": "Regional & Online",
    "label": "Chittagong Secondary | Bangla",
    "url": "https://drive.google.com/file/d/1Zb6cZqMQ_NhTVoot5VgjjylAqjUgCnxU/view?usp=drive_link"
  },
  {
    "year": "2022",
    "round": "Regional & Online",
    "label": "Junior | Bangla",
    "url": "https://drive.google.com/file/d/1k-h2FYeB74SKTJ-UNr9e4pUKaL8OABDE/view?usp=drive_link"
  },
  {
    "year": "2022",
    "round": "Regional & Online",
    "label": "Secondary | Bangla",
    "url": "https://drive.google.com/file/d/1HkZEQkxZR-X-qA10Bu2nRFx6J1D6Tf2d/view?usp=drive_link"
  },
  {
    "year": "2021",
    "round": "Regional & Online",
    "label": "অনলাইন",
    "url": "https://drive.google.com/file/d/1dk5nBphecWyxjFEypI-qVhgKxU2D-gmM/view?usp=sharing"
  },
  {
    "year": "2021",
    "round": "Regional & Online",
    "label": "Online",
    "url": "https://drive.google.com/file/d/1NQ_9FnAsBOl4xMMSs7goH8WQWP6hObuj/view?usp=sharing"
  },
  {
    "year": "2021",
    "round": "Regional & Online",
    "label": "অনলাইন",
    "url": "https://drive.google.com/file/d/1G5SNkXqdC2g_jV8m6Ilh7pVc9e7JJkTp/view?usp=sharing"
  },
  {
    "year": "2021",
    "round": "Regional & Online",
    "label": "Online",
    "url": "https://drive.google.com/file/d/1ROzrCAphNF-fxWQLArqBgPCyYMxUdYPa/view?usp=sharing"
  },
  {
    "year": "2021",
    "round": "Regional & Online",
    "label": "অনলাইন",
    "url": "https://drive.google.com/file/d/1GRBRMw84w6JEz3n5GHGq1Z7MDC2tNfPX/view?usp=sharing"
  },
  {
    "year": "2021",
    "round": "Regional & Online",
    "label": "Online",
    "url": "https://drive.google.com/file/d/1dOoihOi39VJQLc8qk73mc1UXdV2YCIoK/view?usp=sharing"
  },
  {
    "year": "2020",
    "round": "Regional & Online",
    "label": "অনলাইন",
    "url": "https://drive.google.com/file/d/1FcmzLO9a1RsmitV_tYNHc6eK1a9CHtln/view?usp=sharing"
  },
  {
    "year": "2020",
    "round": "Regional & Online",
    "label": "Online",
    "url": "https://drive.google.com/file/d/1ydnvZmK37SZYRbicBU2ZDKNs2-hksPvr/view?usp=sharing"
  },
  {
    "year": "2020",
    "round": "Regional & Online",
    "label": "অনলাইন",
    "url": "https://drive.google.com/file/d/1a7HelleY5y9VlD1oYit7RwO7rBA7R67m/view?usp=sharing"
  },
  {
    "year": "2020",
    "round": "Regional & Online",
    "label": "Online",
    "url": "https://drive.google.com/file/d/1d3FL-xFw4ad_4fQDzU7r4G1QTVMYsG7M/view?usp=sharing"
  },
  {
    "year": "2020",
    "round": "Regional & Online",
    "label": "অনলাইন",
    "url": "https://drive.google.com/file/d/12jOMb68V5xC_slqK1t1R2jZF_XyVafVV/view?usp=sharing"
  },
  {
    "year": "2020",
    "round": "Regional & Online",
    "label": "Online",
    "url": "https://drive.google.com/file/d/19xgBJUq2-kc9SU9FnLOCRhxXe7ndTVS4/view?usp=sharing"
  },
  {
    "year": "2019",
    "round": "Regional & Online",
    "label": "ঢাকা",
    "url": "https://drive.google.com/file/d/146ljC_vEBn1e2YrkfKOf0ZDweHULkA_L/view?usp=sharing"
  },
  {
    "year": "2019",
    "round": "Regional & Online",
    "label": "Dhaka",
    "url": "https://drive.google.com/file/d/17XvtMYGhTwsais-h4wzTCAP6pjticAtl/view?usp=sharing"
  },
  {
    "year": "2019",
    "round": "Regional & Online",
    "label": "বরিশাল",
    "url": "https://drive.google.com/file/d/1vjfDWQUzrf_wOW0PXqTVmx8zTzra4ZRn/view?usp=sharing"
  },
  {
    "year": "2019",
    "round": "Regional & Online",
    "label": "Barishal",
    "url": "https://drive.google.com/file/d/1DWN9JQwAkHIpTHqMP4rGzDJJejtP-L34/view?usp=sharing"
  },
  {
    "year": "2019",
    "round": "Regional & Online",
    "label": "চট্টগ্রাম",
    "url": "https://drive.google.com/file/d/14bIs2GrUIgvV7n-csTnox-LAog-lEtiq/view?usp=sharing"
  },
  {
    "year": "2019",
    "round": "Regional & Online",
    "label": "Chittagong",
    "url": "https://drive.google.com/file/d/1ChE1vwrC5oEDtZ1bI7tOlyrzUUBhqg0g/view?usp=sharing"
  },
  {
    "year": "2019",
    "round": "Regional & Online",
    "label": "বান্দরবান",
    "url": "https://drive.google.com/file/d/1LXd3Ro0RMEsSCtHPcJGfDhFta6zZonFE/view?usp=sharing"
  },
  {
    "year": "2019",
    "round": "Regional & Online",
    "label": "বরিশাল",
    "url": "https://drive.google.com/file/d/1DWN9JQwAkHIpTHqMP4rGzDJJejtP-L34/view?usp=sharing"
  },
  {
    "year": "2019",
    "round": "Regional & Online",
    "label": "Barishal",
    "url": "https://drive.google.com/file/d/1Z4UTURE_1-QHbJWropAFr4pabPcqUq1w/view?usp=sharing"
  },
  {
    "year": "2019",
    "round": "Regional & Online",
    "label": "চট্টগ্রাম",
    "url": "https://drive.google.com/file/d/1tVeJWEraGjR-PpofacYfwbOxPzcxdLW-/view?usp=sharing"
  },
  {
    "year": "2019",
    "round": "Regional & Online",
    "label": "Chittagong",
    "url": "https://drive.google.com/file/d/1cD7_SP4WfvptVLNb8ypQ-DyLZI3tfVjH/view?usp=sharing"
  },
  {
    "year": "2019",
    "round": "Regional & Online",
    "label": "বান্দরবান",
    "url": "https://drive.google.com/file/d/1-edweiG8S-I_PSfQ1x42JzoJd7dRPR-x/view?usp=sharing"
  },
  {
    "year": "2019",
    "round": "Regional & Online",
    "label": "টাঙ্গাইল",
    "url": "https://drive.google.com/file/d/1H_YqLfUqEp1h2R_EnK9nu7ORgger_xTT/view?usp=sharing"
  },
  {
    "year": "2018",
    "round": "Regional & Online",
    "label": "বরিশাল",
    "url": "https://drive.google.com/file/d/1hnt26VWj4g3s46SPreqRtVc_bBjTdooA/view?usp=sharing"
  },
  {
    "year": "2018",
    "round": "Regional & Online",
    "label": "Barishal",
    "url": "https://drive.google.com/file/d/1kAtLEuNAyzSvHKXXKKUYlcJsrm6Ptsfr/view?usp=sharing"
  },
  {
    "year": "2018",
    "round": "Regional & Online",
    "label": "দিনাজপুর",
    "url": "https://drive.google.com/file/d/1u0GB79VG3FjQu9VKo6GEAuIqFZS-c9TX/view?usp=sharing"
  },
  {
    "year": "2018",
    "round": "Regional & Online",
    "label": "Dinajpur",
    "url": "https://drive.google.com/file/d/1QaDJ11iJOfC2EqscsPY7dsoAwwmNlJHb/view?usp=sharing"
  },
  {
    "year": "2017",
    "round": "Regional & Online",
    "label": "খুলনা",
    "url": "https://drive.google.com/file/d/1_Cj3s6HgraX9-rV3ydzquVnWL1DGZ3Dv/view?usp=sharing"
  },
  {
    "year": "2017",
    "round": "Regional & Online",
    "label": "খুলনা",
    "url": "https://drive.google.com/file/d/1aVxaZvet6etgz8XgsJyI0LgPjk2mxNi4/view?usp=sharing"
  },
  {
    "year": "2023",
    "round": "National",
    "label": "Primary | English",
    "url": "https://drive.google.com/file/d/1K6m5HDSc2d1chCfLl27oyi6EayKn1lvh/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "National",
    "label": "Junior | English",
    "url": "https://drive.google.com/file/d/1375c-bO8WdnKgaCaIH7JhmDZ5oY_tCq6/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "National",
    "label": "Secondary | English",
    "url": "https://drive.google.com/file/d/13fWUBZxePEBqi2krMY2QQfuHwNDd0m85/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "National",
    "label": "Special | English",
    "url": "https://drive.google.com/file/d/1L5cr7zPhoEU8L5WW3lPPwjkD-qqx8lg_/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "National",
    "label": "Primary | Bangla",
    "url": "https://drive.google.com/file/d/1y2qtrrSWlJSVjzUcH5fvsxBAwAcVhT9R/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "National",
    "label": "Junior | Bangla",
    "url": "https://drive.google.com/file/d/1CAWwk3RVCJUiPbsZkcXNM1QFb2WwtVRf/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "National",
    "label": "Secondary | Bangla",
    "url": "https://drive.google.com/file/d/1E6BS8LxCDmonitLlK3YLWxWRtEO7FUTL/view?usp=drive_link"
  },
  {
    "year": "2023",
    "round": "National",
    "label": "Special | Bangla",
    "url": "https://drive.google.com/file/d/1k6jzpbWppa2Lhbt4phntKbEwWDnq_oEF/view?usp=drive_link"
  },
  {
    "year": "2022",
    "round": "National",
    "label": "Primary | English",
    "url": "https://drive.google.com/file/d/10T22pnMdM3WS2MS-ZgmYrnVGzHMj5CtG/view?usp=drive_link"
  },
  {
    "year": "2022",
    "round": "National",
    "label": "Junior | English",
    "url": "https://drive.google.com/file/d/1MS9AeXPsjpOr38m73NqgnxFzTJqlMloR/view?usp=drive_link"
  },
  {
    "year": "2022",
    "round": "National",
    "label": "Secondary | English",
    "url": "https://drive.google.com/file/d/1EA9yanwwe80Wc1b5DCx6TnNCALWKKMUg/view?usp=drive_link"
  },
  {
    "year": "2022",
    "round": "National",
    "label": "Primary | Bangla",
    "url": "https://drive.google.com/file/d/1oUE5v625tckUq4VMRt9lvbC1cSWKMVLF/view?usp=drive_link"
  },
  {
    "year": "2022",
    "round": "National",
    "label": "Junior | Bangla",
    "url": "https://drive.google.com/file/d/1dWy6m28wFC5jABsaOcfg5lEaVmviIZzf/view?usp=drive_link"
  },
  {
    "year": "2022",
    "round": "National",
    "label": "Secondary | Bangla",
    "url": "https://drive.google.com/file/d/1Jpz04XwIXtWPyAGbwN37wNf_wnRJkUj7/view?usp=drive_link"
  },
  {
    "year": "2021",
    "round": "National",
    "label": "প্রাইমারি",
    "url": "https://drive.google.com/file/d/13PHdMSJ-IOd5btOoaj_ok0O4M1Sa7Dcj/view?usp=sharing"
  },
  {
    "year": "2021",
    "round": "National",
    "label": "Primary",
    "url": "https://drive.google.com/file/d/1jsYjtyZrCA8w4MXVE0YN73NXjbCVspio/view?usp=sharing"
  },
  {
    "year": "2021",
    "round": "National",
    "label": "জুনিয়র",
    "url": "https://drive.google.com/file/d/1V8Su9P-lA1PFgkt9LWzDsHE_b9uBKDFD/view?usp=sharing"
  },
  {
    "year": "2021",
    "round": "National",
    "label": "Junior",
    "url": "https://drive.google.com/file/d/11KK9pcepg50UANUgbfTjakV5FybKrLlq/view?usp=sharing"
  },
  {
    "year": "2021",
    "round": "National",
    "label": "সেকেন্ডারি/স্পেশাল",
    "url": "https://drive.google.com/file/d/1540gI2wZkxiy-sNk1T4H8TihtWgZP-18/view?usp=sharing"
  },
  {
    "year": "2021",
    "round": "National",
    "label": "Secondary/Special",
    "url": "https://drive.google.com/file/d/1Yh9s7opxSHl8N0L8zOo-UkYQZzoLLml7/view?usp=sharing"
  },
  {
    "year": "2020",
    "round": "National",
    "label": "প্রাইমারি",
    "url": "https://drive.google.com/file/d/1Sn0FpAVg4p7zWoj5DW4sqTfxta1mvRU7/view?usp=sharing"
  },
  {
    "year": "2020",
    "round": "National",
    "label": "Primary",
    "url": "https://drive.google.com/file/d/1ET3q5qRAu3jaZ6Se0LuMglZ-VpVudR7h/view?usp=sharing"
  },
  {
    "year": "2020",
    "round": "National",
    "label": "জুনিয়র",
    "url": "https://drive.google.com/file/d/1tHhmOuezS4_OLyUeiZylcmkoZr_V8Q02/view?usp=sharing"
  },
  {
    "year": "2020",
    "round": "National",
    "label": "Junior",
    "url": "https://drive.google.com/file/d/16Vs_hpsl2zJ4SfrKHS4UtXo-Z6e9HZmz/view?usp=sharing"
  },
  {
    "year": "2020",
    "round": "National",
    "label": "সেকেন্ডারি/স্পেশাল",
    "url": "https://drive.google.com/file/d/1UjGxR3iUjqrGFWvvt4biXbu4Z_Y92763/view?usp=sharing"
  },
  {
    "year": "2020",
    "round": "National",
    "label": "Secondary/Special",
    "url": "https://drive.google.com/file/d/1pxolQI9trUfH2YmG25va48REopCHRNzI/view?usp=sharing"
  },
  {
    "year": "2019",
    "round": "National",
    "label": "প্রাইমারি",
    "url": "https://drive.google.com/file/d/1N3VQe3RjlVamNvZiIqR4ugf44U31fiQ9/view?usp=sharing"
  },
  {
    "year": "2019",
    "round": "National",
    "label": "Primary",
    "url": "https://drive.google.com/file/d/1lVNTAC1XR9oLfwGZsxJ0Mx-jGdrgvXxs/view?usp=sharing"
  },
  {
    "year": "2019",
    "round": "National",
    "label": "জুনিয়র",
    "url": "https://drive.google.com/file/d/1l3W_KL9KrvFiuYIDOJZ19ZI2R5M24lGF/view?usp=sharing"
  },
  {
    "year": "2019",
    "round": "National",
    "label": "Junior",
    "url": "https://drive.google.com/file/d/1mRhZiAq75Hoy2eyY5K_3FHR0LumsMJf4/view?usp=sharing"
  },
  {
    "year": "2019",
    "round": "National",
    "label": "সেকেন্ডারি/স্পেশাল",
    "url": "https://drive.google.com/file/d/1GFWz-T7Z5qKbFtSSq0MVjsxC819JggK8/view?usp=sharing"
  },
  {
    "year": "2019",
    "round": "National",
    "label": "Secondary/Special",
    "url": "https://drive.google.com/file/d/19oscSDFnxc0lk6mQGHrexNyln5BZo54e/view?usp=sharing"
  }
];

export const ABOUT_LEGACY_TIMELINE: LegacyMilestone[] = [
  {
    year: '2015',
    title: 'The Beginning',
    description: 'First national junior science olympiad held by SPSB & BFF, sending Bangladesh’s debut team to IJSO in South Korea and winning our first Bronze.',
  },
  {
    year: '2017',
    title: 'Rising Podium Presence',
    description: 'Bangladesh secured 4 international medals (1 Silver, 3 Bronze) at IJSO in the Netherlands, cementing steady national growth.',
  },
  {
    year: '2020',
    title: 'Digital Leap',
    description: 'Transitioned to nationwide online screening platforms so students from every district could compete remotely without barriers.',
  },
  {
    year: '2024',
    title: 'Record Nationwide Reach',
    description: 'Over 15,000 students registered across 64 districts, expanding grassroots School Olympiads alongside regional centers.',
  },
  {
    year: '2025',
    title: 'Sochi 6-for-6 Bronze Sweep',
    description: 'All 6 Bangladesh team members returned from Sochi, Russia with Bronze medals, raising Bangladesh’s total to 45 IJSO medals.',
  },
  {
    year: '2026',
    title: '12th BdJSO & 23rd IJSO Sofia',
    description: '11,000+ participants, 400+ IUBAT finalists, 59 National Winners, MassLab wet-lab training, and 6 delegates bound for Sofia, Bulgaria.',
  },
];

export const IJSO_2026_DELEGATION = {
  edition: '23rd International Junior Science Olympiad (IJSO 2026)',
  dates: 'December 2 – 9, 2026',
  hostCity: 'Sofia, Bulgaria',
  countriesCount: '~50 countries',
  departureDate: 'November 29 – December 1, 2026',
  pressConference: 'November 26, 2026 at Bishwo Shahitto Kendro, Dhaka',
  practicalLabNote: 'Specialized camp began September 15 at Masudul Alam Science Laboratory (MassLab), Dhanmondi; 40% of IJSO scoring evaluates wet-laboratory practicals.',
  members: [
    { name: 'Abrar Jahin Pathan', school: 'Maple Leaf International School' },
    { name: 'Ahmed Saad', school: 'St. Joseph International School' },
    { name: 'Mohammad Saifan Haydar', school: 'St. Joseph International School' },
    { name: 'Kazi Sunehra Islam Samriddhi', school: 'S.F.X. Green Herald International School' },
    { name: 'Marzana Manha', school: 'S.F.X. Green Herald International School', highlight: 'Junior Category National Champion' },
    { name: 'Nashwan Haq Mahir', school: 'Dhaka Residential Model College' },
  ] as IjsoSquadMember[],
  leaders: [
    { name: 'Dr. Farseem Mannan Mohammady', role: 'Team Leader · Professor, EEE, BUET & General Secretary, SPSB' },
    { name: 'Md. Rezaul Islam', role: 'Assistant Team Leader · Coordinator, BdJSO' },
    { name: 'Farzana Akter', role: 'Academic Coordinator · BdJSO & SPSB' },
  ],
  pressDignitaries: [
    'Munir Hasan — President, SPSB',
    'Dr. Farseem Mannan Mohammady — General Secretary, SPSB & IJSO Country Coordinator',
    'Sazzadur Rahman Chowdhury — Executive Director, Bangladesh Freedom Foundation (BFF)',
    'Nasir Khan — Treasurer, SPSB',
  ],
};

export const OFFICIAL_STATUTES_SECTIONS = [
  {
    title: 'Eligibility & Categories (যোগ্যতা ও ক্যাটাগরি)',
    points: [
      'Students from any educational institution across Bangladesh (Bangla Medium, English Version, English Medium, and Madrasah) born on or after January 1, 2011.',
      'Primary Category: Class 3 to Class 5 (based on 2026 academic class).',
      'Junior Category: Class 6 to Class 8 (based on 2026 academic class).',
      'Secondary Category: Class 9, Class 10, SSC 2026 candidates & Class 11 (born on or after Jan 1, 2011 for IJSO eligibility).',
      'Registration is 100% free nationwide.',
    ],
  },
  {
    title: 'Question Format & Language (প্রশ্নের ধরন ও ভাষা)',
    points: [
      'Regional / Online Round: 12 to 20 conceptual short and analytical questions across Physics, Chemistry, and Biology.',
      'National Round (IUBAT): Follows IJSO integrated format mixing Physics, Chemistry, and Biology inside multi-part problems.',
      'Primary Category questions are based strictly on the NCTB Primary Science textbook concepts.',
      'Question papers are provided in both Bangla and English.',
    ],
  },
  {
    title: 'Timing, Marking & Progression (সময়, নম্বর ও পরবর্তী ধাপ)',
    points: [
      'Exam duration: 1 to 1.5 hours (90 minutes for National Round).',
      'Individual problem marks may vary; negative marking may apply in Regional screening.',
      'Top ~40 under-16 performers advance from the National Round to the residential National Science Camp and Team Selection Camp.',
      '6 students represent Bangladesh at the 23rd IJSO in Sofia, Bulgaria (40% of IJSO marks come from Team Practical Labs).',
    ],
  },
];

export interface DetailedBookEntry {
  title: string;
  author: string;
  publisher?: string;
  notes?: string;
  chapters?: string;
  url?: string;
}

export interface BookCategoryTab {
  id: 'primary' | 'junior' | 'secondary' | 'solutions';
  label: string;
  labelBn: string;
  subtitle: string;
  groups: {
    groupTitle: string;
    books: DetailedBookEntry[];
  }[];
}

export const COMPLETE_BOOKLIST_DATA: BookCategoryTab[] = [
  {
    id: 'primary',
    label: 'Primary (Classes 3–5)',
    labelBn: 'প্রাইমারি (৩য়–৫ম শ্রেণি)',
    subtitle: 'Foundational NCTB board science texts for primary division students.',
    groups: [
      {
        groupTitle: 'Core Textbooks (এনসিটিবি পাঠ্যবই)',
        books: [
          {
            title: 'প্রাথমিক বিজ্ঞান (৩য় – ৫ম শ্রেণি)',
            author: 'এনসিটিবি (NCTB)',
            publisher: 'জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড',
            notes: 'Primary Category questions are strictly rooted in Class 3–5 Primary Science concepts. Focus on why phenomena happen rather than memorizing definitions.',
          },
          {
            title: 'সাধারণ বিজ্ঞান (৬ষ্ঠ – ৮ম শ্রেণি)',
            author: 'এনসিটিবি (NCTB)',
            publisher: 'জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড',
            notes: 'Recommended next step once Class 5 science is mastered to broaden intuition in matter, energy, and life.',
          },
        ],
      },
    ],
  },
  {
    id: 'junior',
    label: 'Junior (Classes 6–8)',
    labelBn: 'জুনিয়র (৬ষ্ঠ–৮ম শ্রেণি)',
    subtitle: 'NCTB secondary foundations plus the beloved Bengali popular-science problem books recommended on bdjso.org/booklist.',
    groups: [
      {
        groupTitle: 'NCTB Core Texts (৬ষ্ঠ – ১০ম শ্রেণি)',
        books: [
          { title: 'সাধারণ বিজ্ঞান (৬ষ্ঠ – ৮ম শ্রেণি)', author: 'এনসিটিবি (NCTB)', publisher: 'NCTB Bangladesh' },
          { title: 'পদার্থবিজ্ঞান (৯ম – ১০ম শ্রেণি)', author: 'এনসিটিবি (NCTB)', publisher: 'NCTB Bangladesh' },
          { title: 'রসায়ন (৯ম – ১০ম শ্রেণি)', author: 'এনসিটিবি (NCTB)', publisher: 'NCTB Bangladesh' },
          { title: 'জীববিজ্ঞান (৯ম – ১০ম শ্রেণি)', author: 'এনসিটিবি (NCTB)', publisher: 'NCTB Bangladesh' },
        ],
      },
      {
        groupTitle: 'Bengali Science & Problem-Solving Books (সহায়ক বাংলা বই)',
        books: [
          {
            title: 'পদার্থবিজ্ঞানের প্রথম পাঠ',
            author: 'মুহম্মদ জাফর ইকবাল',
            publisher: 'তাম্রলিপি',
            notes: 'Read thoroughly before or alongside Class 9–10 Physics and attempt every end-of-chapter problem.',
          },
          {
            title: 'দেখা আলো না দেখা রূপ',
            author: 'মুহম্মদ জাফর ইকবাল',
            notes: 'Builds intuitive mental models of light, optics, and electromagnetic wave behavior.',
          },
          {
            title: 'জীববিজ্ঞানের যত জিজ্ঞাসা',
            author: 'সৌমিত্র চক্রবর্তী',
            notes: 'Addresses conceptual biological puzzles beyond textbook rote memorization.',
          },
          {
            title: 'জীবকোষ তা নয় যা তুমি ভাবছো',
            author: 'সৌমিত্র চক্রবর্তী',
            notes: 'Clarifies common misconceptions about cell biology, organelles, and metabolism.',
          },
          {
            title: 'রসায়নের মজা মজার রসায়ন',
            author: 'প্রফেসর ড. নিশীথ কুমার পাল',
            notes: 'Explores everyday chemistry experiments, reactions, and atomic intuition.',
          },
          {
            title: 'রসায়নের শত গল্প',
            author: 'লেভ ভ্লাসভ, দমিত্রিই ত্রিফোনভ',
            notes: 'Classic curated stories illustrating chemical discoveries and periodic trends.',
          },
          {
            title: 'গণিত এবং আরো গণিত',
            author: 'মুহম্মদ জাফর ইকবাল',
            notes: 'Strengthens unitary method, algebra, and logical problem solving needed for physics & chemistry calculations.',
          },
          {
            title: 'বিজ্ঞানের ১০০ মজার খেলা',
            author: 'মুহম্মদ জাফর ইকবাল',
            notes: 'Hands-on scientific reasoning puzzles and at-home inquiry activities.',
          },
        ],
      },
    ],
  },
  {
    id: 'secondary',
    label: 'Secondary & IJSO (Classes 9–11)',
    labelBn: 'সেকেন্ডারি ও আইজেএসও প্রস্তুতি',
    subtitle: 'Higher Secondary (HSC) Bangla textbooks paired with exact international Olympiad references and chapter lists.',
    groups: [
      {
        groupTitle: 'Physics (পদার্থবিজ্ঞান)',
        books: [
          {
            title: 'পদার্থবিজ্ঞান (৯ম–১০ম শ্রেণি) ও উচ্চ মাধ্যমিক পদার্থবিজ্ঞান ১ম ও ২য় পত্র',
            author: 'এনসিটিবি / শাহজাহান তপন',
            notes: 'Complete mastery of mechanics, waves, heat, electrostatics, circuits, and optics in Bangla.',
          },
          {
            title: 'University Physics With Modern Physics (14th Edition)',
            author: 'Young & Freedman',
            publisher: 'Pearson',
            chapters: 'Priority Chapters: 1–8, 11 (excl. Torque), 12 (excl. Bernoulli), 13, 14 (excl. Physical Pendulum), 17–19, 21, 23, 25, 26, 27 (right-hand rule), 34',
            notes: 'Written in clear language; accessible right after Class 9–10 Physics.',
          },
          {
            title: 'Physics (Volume 1 & 2)',
            author: 'Halliday, Resnick, Krane',
            publisher: 'Wiley',
            notes: 'Classic deeper reference for Olympiad mechanics, thermodynamics, and electromagnetism.',
          },
        ],
      },
      {
        groupTitle: 'Chemistry (রসায়ন)',
        books: [
          {
            title: 'রসায়ন (৯ম–১০ম শ্রেণি) ও উচ্চ মাধ্যমিক রসায়ন ১ম ও ২য় পত্র',
            author: 'এনসিটিবি / সঞ্জিত কুমার গুহ',
            notes: 'Bangla medium foundational reference covering stoichiometry, bonding, equilibrium, and organic basics.',
          },
          {
            title: 'General Chemistry',
            author: 'Ebbing & Gammon',
            publisher: 'Cengage Learning',
            chapters: 'Recommended: Parts 1–4',
            notes: 'Clean structured transition from school chemistry to quantitative Olympiad problem solving.',
          },
          {
            title: 'Chemistry',
            author: 'Raymond Chang',
            publisher: 'McGraw-Hill Education',
            chapters: 'Priority Chapters: 1–6, 8, 9, 11–16, 19, 23',
            notes: 'Renowned for crystal-clear explanations and rich end-of-chapter problems aligned with IJSO.',
          },
          {
            title: 'Cambridge International AS & A Level Chemistry Coursebook',
            author: 'Roger Norris',
            publisher: 'Cambridge University Press',
          },
        ],
      },
      {
        groupTitle: 'Biology (জীববিজ্ঞান)',
        books: [
          {
            title: 'উচ্চ মাধ্যমিক প্রাণিবিজ্ঞান ও উদ্ভিদবিজ্ঞান',
            author: 'গাজী আজমল (গাজী পাবলিশার্স) ও আবুল হাসান (হাসান বুক হাউজ)',
            notes: 'Essential HSC Bangla reference texts alongside Class 9–10 NCTB Biology.',
          },
          {
            title: 'Campbell Biology (English & Bangla Translation Vol. 1)',
            author: 'Reece, Urry, Cain · বাংলা অনুবাদ: রফিকুল ইসলাম (ল্যাববাংলা প্রকাশনী)',
            publisher: 'Pearson / LabBangla',
            notes: 'Scientific Skills Exercise & Problem Solving Exercise directly support the IJSO Experimental round.',
          },
          {
            title: 'Biology',
            author: 'Raven, Johnson, Mason, Losos, Singer',
            publisher: 'McGraw-Hill Higher Education',
          },
          {
            title: 'Cambridge O Level & A Level Biology Coursebooks',
            author: 'Mary Jones',
            publisher: 'Cambridge University Press',
          },
        ],
      },
    ],
  },
  {
    id: 'solutions',
    label: 'Official BdJSO Solution Books',
    labelBn: 'বিডিজেএসও প্রশ্ন ও সমাধান সংকেত',
    subtitle: 'Official problem compilations and worked solution guides authored by Bangladesh IJSO National Team Trainers.',
    groups: [
      {
        groupTitle: 'Trainers Official Guides (আইজেএসও বাংলাদেশ দলের ট্রেইনারবৃন্দ)',
        books: [
          {
            title: 'জুনিয়র সায়েন্স অলিম্পিয়াড : সমস্যা ও সমাধান সংকেত — আঞ্চলিক পর্ব',
            author: 'আইজেএসও বাংলাদেশ জাতীয় দলের ট্রেইনারবৃন্দ',
            url: 'https://www.rokomari.com/book/423145/junior-science-olympiad-somossa-o-somadhan-songket',
            notes: 'Past Regional Olympiad problems paired with guided solution hints.',
          },
          {
            title: 'জুনিয়র সায়েন্স অলিম্পিয়াড : সমস্যা ও সমাধান সংকেত — জাতীয় পর্ব',
            author: 'আইজেএসও বাংলাদেশ জাতীয় দলের ট্রেইনারবৃন্দ',
            url: 'https://www.rokomari.com/book/423147/junior-science-olympiad-somossa-o-somadhan-songket',
            notes: 'Past National Round integrative multi-subject problems with official trainer hints.',
          },
          {
            title: 'জুনিয়র সায়েন্স অলিম্পিয়াড : সমস্যা ও সমাধান সংকেত (মূল খণ্ড)',
            author: 'আইজেএসও বাংলাদেশ জাতীয় দলের ট্রেইনারবৃন্দ',
            url: 'https://www.rokomari.com/book/228499/junior-science-olympiad-somossa-o-somadhan-songket',
            notes: 'Foundational archive compilation of BdJSO problems and solution strategies.',
          },
        ],
      },
    ],
  },
];

export const SYLLABUS_TOPICS = {
  mathematics: [
    'Arithmetic & Number Theory',
    'Geometry & Spatial Sense',
    'Algebra & Pattern Recognition',
    'Data Analysis & Statistics',
    'Combinatorics & Probability',
    'Recreational Mathematics (plus Unitary Method, Trigonometry, Logs, Functions, Graphs & Vectors)',
  ],
  science: [
    'Scientific Method & Experimental Design',
    'Life Science & Cell Biology',
    'Physical Science (Mechanics, Optics, Electricity & Matter)',
    'Earth and Solar System',
    'Geography and Environment',
    'Biotechnology & Chemical Reactions',
  ],
};

export const EXAM_PROTOCOL_CARDS = [
  {
    title: 'Question Types',
    detail: '12–20 conceptual MCQs & analytical tasks across Physics, Chemistry & Biology. National round uses IJSO multi-part integrated problems.',
  },
  {
    title: 'Language Options',
    detail: 'Question papers provided in both Bangla and English; students choose their preferred language during registration.',
  },
  {
    title: 'Marking & Timing',
    detail: 'Exam duration: 1.5 hours (90 minutes). Individual problem weights vary; negative marking applies in Regional screening to discourage guessing.',
  },
  {
    title: 'Selection & Results',
    detail: 'Official merit lists publish within 72 hours. Composite National scores qualify ~40 finalists for Camp. Academic jury decisions are final.',
  },
];

export const BANGLA_PREP_GUIDE = {
  title: 'কী পড়বে, কীভাবে পড়বে — প্রস্তুতির ৪টি ধাপ',
  intro: 'ক্লাসের বইয়ে অনেক কিছুই মুখস্থ করতে বলা হয়, কিন্তু প্রায় প্রতিটির পেছনেই চমৎকার বৈজ্ঞানিক ব্যাখ্যা আছে। বিডিজেএসও-তে মুখস্থ করে কোনো লাভ হয় না—তাই বুঝে পড়ো এবং "কেন?" ও "কীভাবে?" প্রশ্ন করার অভ্যাস গড়ে তোলো।',
  stages: [
    {
      step: 'প্রথম ধাপ (ছোটোদের জন্য)',
      body: 'প্রথমে নিজের ক্লাসের বিজ্ঞান বই বুঝে শেষ করতে হবে। প্রয়োজনে শিক্ষক, বড় ভাই-বোন বা বন্ধুদের সাথে আলোচনা করে সমাধান করো। আলোর স্পষ্ট ধারণার জন্য মুহম্মদ জাফর ইকবালের "দেখা আলো না দেখা রূপ" পড়া যেতে পারে।',
    },
    {
      step: 'দ্বিতীয় ধাপ (আরেকটু বড়দের জন্য)',
      body: 'নিজের শ্রেণির বই শেষ হলে উপরের শ্রেণির বই ও গাণিতিক সমস্যা নিজে চেষ্টা করো। ত্রিকোণমিতি, জ্যামিতি, লগারিদম, ফাংশন, গ্রাফ, ভেক্টর এবং বিশেষ করে পাটিগণিতের "ঐকিক নিয়ম" খুব ভালোভাবে রপ্ত করো—পদার্থবিজ্ঞান ও রসায়নের সমস্যা সমাধানে এটি অত্যন্ত কার্যকর।',
    },
    {
      step: 'তৃতীয় ধাপ (অষ্টম শ্রেণি ও তদূর্ধ্ব)',
      body: 'মুহম্মদ জাফর ইকবালের "পদার্থবিজ্ঞানের প্রথম পাঠ" পড়ে অনুশীলনীর সব সমস্যা সমাধান করো। এরপর Young & Freedman (Ch 1–8, 11–14, 17–19, 21, 23, 25–27, 34), Ebbing–Gammon (Parts 1–4), Raymond Chang (Ch 1–6, 8–9, 11–16, 19, 23), গাজী আজমল, আবুল হাসান এবং Campbell Biology / Raven অনুশীলন করো।',
    },
    {
      step: 'চতুর্থ ধাপ (যাচাই ও অনুশীলন)',
      body: 'পুরোনো প্রশ্ন ও IJSO প্রশ্ন সমাধান করো এবং "সমস্যা ও সমাধান সংকেত" বই থেকে মিলিয়ে নাও। প্রথমবারেই না পারলে উত্তর দেখে ফেলবে না—৫, ১০ বা ৫০ বার চেষ্টা করলে তবেই মস্তিষ্ক সত্যিকারের চিন্তা করতে শিখবে!',
    },
  ],
  proTipTitle: 'সমস্যা সমাধানের সৌন্দর্য (Pro Tip)',
  proTipQuote: 'দ্রুত সমাধান করে ফেলার চেয়ে সমাধান বের করার চেষ্টা গুরুত্বপূর্ণ! "The effort put into finding a solution is more important than the solution itself." — উত্তরের থেকেও বেশি গুরুত্বপূর্ণ হলো প্রশ্ন!',
};

export interface AnnouncementFeedItem {
  id: string;
  tag: string;
  category: 'upcoming' | 'results' | 'archive';
  date: string;
  title: string;
  location: string;
  summary: string;
  ctaType: 'results' | 'register' | 'events';
}

export const ANNOUNCEMENT_FEED_ITEMS: AnnouncementFeedItem[] = [
  {
    id: 'ann-2026-nat-result',
    tag: 'Result Published',
    category: 'results',
    date: '28 August 2026',
    title: '12th BdJSO 2026 National Round Result Published (59 Winners)',
    location: 'IUBAT Campus, Uttara, Dhaka',
    summary: '59 National Winners across Primary, Junior, and Secondary tiers have been published alongside Online Preliminary (469) and School Olympiad (41) selection sheets.',
    ctaType: 'results',
  },
  {
    id: 'ann-2026-online-prelim',
    tag: 'Online Preliminary Round',
    category: 'upcoming',
    date: '17 August 2026',
    title: 'Online Preliminary Round Scheduled for August 22 — Direct Entry to IUBAT Nationals',
    location: 'Online Portal (11,000+ Registrants)',
    summary: 'Jointly organized by SPSB and BFF for Classes 3–10, SSC 2026 & Class 11 (born on/after Jan 1, 2011). Due to constraints, in-person regionals shifted to an all-country online screening on Aug 22 leading to the Dhaka National Round on Aug 28.',
    ctaType: 'results',
  },
  {
    id: 'ann-2026-chunarughat',
    tag: 'School Olympiad',
    category: 'results',
    date: '14 August 2026',
    title: 'Chunarughat School Olympiad Launched the 12th BdJSO 2026 Season',
    location: 'Dakshina Charan Pilot High School, Habiganj',
    summary: 'The first School Olympiad of 12th BdJSO 2026 took place with huge enthusiasm in Chunarughat, Habiganj, advancing top young scientists toward Dhaka Nationals.',
    ctaType: 'events',
  },
  {
    id: 'ann-2026-reg-open',
    tag: 'Online Registration',
    category: 'upcoming',
    date: '6 August 2026',
    title: '12th Bangladesh Junior Science Olympiad (BdJSO 2026) Registration Open',
    location: 'Nationwide · 64 Districts',
    summary: 'Free registration opened Aug 5–21 across Primary (3–5), Junior (6–8), and Secondary (9–11) categories on the road to 23rd IJSO in Sofia, Bulgaria (Building on 45 IJSO medals: 15 Silver, 30 Bronze).',
    ctaType: 'register',
  },
  {
    id: 'ann-2024-e-olympiad',
    tag: 'Archive · ই-অলিম্পিয়াড',
    category: 'archive',
    date: '১৭ আগস্ট ২০২৪ / ২০২৫',
    title: 'ই-অলিম্পিয়াড ও আঞ্চলিক পর্বের ফলাফল আর্কাইভ',
    location: 'অনলাইন · ৭টি আঞ্চলিক কেন্দ্র',
    summary: 'ঢাকা, চট্টগ্রাম, খুলনা, রাজশাহী, রংপুর, নেত্রকোনা এবং ই-অলিম্পিয়াডের নির্বাচিত ৫০৬ শিক্ষার্থীর আর্কাইভ তালিকা এখন ফলাফল পাতায় অফলাইনে অনুসন্ধানযোগ্য।',
    ctaType: 'results',
  },
];

export const IJSO_2025_SOCHI_RECEPTION = {
  title: '২২তম আন্তর্জাতিক জুনিয়র সায়েন্স অলিম্পিয়াড (IJSO 2025) সংবর্ধনা',
  date: 'December 13, 2025',
  imageUrl: '/assets/bdjso/events/ijso-2025-reception.jpg',
  paragraphs: [
    '২২তম আন্তর্জাতিক জুনিয়র সায়েন্স অলিম্পিয়াড (IJSO 2025) শেষে রাশিয়ার সোচি থেকে দেশে ফেরা বাংলাদেশ দলের সম্মানে এক হৃদয়স্পর্শী সংবর্ধনা অনুষ্ঠানের আয়োজন করা হয়। ৬ সদস্যের বাংলাদেশ দল অংশগ্রহণ করে অর্জন করেছে ৬টি ব্রোঞ্জ মেডেল—যা দেশের বিজ্ঞান শিক্ষার জন্য একটি গুরুত্বপূর্ণ মাইলফলক।',
    'অনুষ্ঠানে মেন্টর, স্বেচ্ছাসেবক, অভিভাবক ও সংগঠকদের প্রতি কৃতজ্ঞতা জানানো হয় এবং শিক্ষার্থীরা তাদের আন্তর্জাতিক অভিজ্ঞতা, দীর্ঘ প্রস্তুতি ও ভবিষ্যৎ গবেষণার স্বপ্ন তুলে ধরে।',
  ],
};

export interface SyllabusDisciplineModule {
  id: 'physics' | 'chemistry' | 'biology' | 'experimental' | 'mathematics';
  label: string;
  labelBn: string;
  weightLabel: string;
  summary: string;
  units: {
    title: string;
    topics: string[];
  }[];
  keyTextbooks: string;
}

export const IJSO_SYLLABUS_MODULES: SyllabusDisciplineModule[] = [
  {
    id: 'physics',
    label: 'Physics',
    labelBn: 'পদার্থবিজ্ঞান',
    weightLabel: 'Core Natural Science · Theoretical & MCQ',
    summary:
      'Follows the official IJSO Baku syllabus and BdJSO framework—testing conceptual mechanics, optics, circuits, and thermodynamics beyond formula memorization.',
    units: [
      {
        title: 'Mechanics, Motion & Gravitation',
        topics: [
          'Kinematics (1D & 2D motion, velocity-time & acceleration-time graphs)',
          'Newton’s Laws, friction, circular motion & torque equilibrium',
          'Work, kinetic/potential energy, conservation laws & momentum collisions',
          'Archimedes’ principle, buoyancy, fluid pressure & density',
        ],
      },
      {
        title: 'Waves, Optics, Thermal & Electricity',
        topics: [
          'Geometric optics: Snell’s law, prisms, reflection, thin lenses & magnification',
          'Sound waves, frequency, Doppler basics & resonance',
          'Calorimetry, heat transfer, thermal expansion & ideal gas law (PV = nRT)',
          'DC circuits, Ohm’s law, Kirchhoff’s loops, series/parallel power & right-hand rule',
        ],
      },
    ],
    keyTextbooks:
      'NCTB Class 9–10 Physics · Padarthabigyaner Prothom Path (Zafar Iqbal) · University Physics (Young & Freedman)',
  },
  {
    id: 'chemistry',
    label: 'Chemistry',
    labelBn: 'রসায়ন',
    weightLabel: 'Core Natural Science · Theoretical & Lab',
    summary:
      'Connects atomic behavior and periodic trends to quantitative stoichiometry, solution equilibrium, energetics, and acid-base titrations.',
    units: [
      {
        title: 'Matter, Structure & Stoichiometry',
        topics: [
          'Atomic models, electron configuration, isotopes & periodic table trends',
          'Ionic, covalent, metallic & hydrogen bonding; molecular polarity',
          'Mole concept, limiting reagents, empirical formulas & percentage yield',
          'Gas stoichiometry at STP and molar concentration (Molarity / Normality)',
        ],
      },
      {
        title: 'Reactions, Acids/Bases & Energetics',
        topics: [
          'Acid-base theories, pH calculations, buffers & titration indicators',
          'Redox reactions, oxidation states, electrochemistry & activity series',
          'Exothermic/endothermic enthalpy ΔH, Hess’s law & reaction rate factors',
          'Chemical equilibrium (Le Chatelier’s principle) & foundational organic functional groups',
        ],
      },
    ],
    keyTextbooks:
      'NCTB Class 9–10 Chemistry · General Chemistry (Ebbing & Gammon) · Chemistry (Raymond Chang)',
  },
  {
    id: 'biology',
    label: 'Biology',
    labelBn: 'জীববিজ্ঞান',
    weightLabel: 'Core Natural Science · Conceptual & Experimental',
    summary:
      'Examines life from cellular organelles and metabolic pathways to organism physiology, Mendelian genetics, ecology, and biodiversity.',
    units: [
      {
        title: 'Cell Biology, Genetics & Biochemistry',
        topics: [
          'Prokaryotic vs eukaryotic ultrastructure, membranes, osmosis & active transport',
          'Enzyme kinetics, cellular respiration (glycolysis, Krebs, ATP) & photosynthesis',
          'Mitosis, meiosis, DNA replication, transcription & translation basics',
          'Mendelian genetics, pedigree analysis, blood groups & sex-linked traits',
        ],
      },
      {
        title: 'Physiology, Taxonomy & Ecology',
        topics: [
          'Plant vascular transport (xylem/phloem), stomatal regulation & tropisms',
          'Human circulatory, respiratory (Bohr effect), nervous & excretory systems',
          'Classification taxonomy, dichotomous keys & Bangladesh ecosystem adaptations',
          'Food webs, biogeochemical cycles & foundational biotechnology tools',
        ],
      },
    ],
    keyTextbooks:
      'NCTB Biology · Gazi Azmal & Abul Hasan · Campbell Biology (Reece et al.) · Raven Biology',
  },
  {
    id: 'experimental',
    label: 'IJSO Lab Skills',
    labelBn: 'ব্যবহারিক ও ল্যাব',
    weightLabel: '40% of IJSO Global Score · MassLab Camp',
    summary:
      'At the international IJSO, 40% of total points come from 3-member team wet-laboratory investigations—trained intensively at MassLab in Dhanmondi.',
    units: [
      {
        title: 'Wet-Lab Apparatus & Measurement',
        topics: [
          'Burette meniscus precision, volumetric pipetting & endpoint titration repeatability',
          'Optical bench alignment, focal length determination & vernier/micrometer zero error',
          'Compound light microscopy, wet-mount slide preparation & biological scaling diagrams',
        ],
      },
      {
        title: 'Scientific Data & Error Analysis',
        topics: [
          'Significant figures, propagation of uncertainty & systematic vs random errors',
          'Linearizing experimental curves, slope/intercept regression & unit conversion',
          'Team role division under timed 3-hour multi-disciplinary lab constraints',
        ],
      },
    ],
    keyTextbooks:
      'IJSO Experimental Past Tasks · Campbell Scientific Skills Exercises · MassLab Camp Protocols',
  },
  {
    id: 'mathematics',
    label: 'Math Tools',
    labelBn: 'গাণিতিক ভিত্তি',
    weightLabel: 'Essential Problem-Solving Toolkit',
    summary:
      'Mathematics is not tested separately as an Olympiad subject, but quantitative fluency in these tools unlocks nearly every Physics and Chemistry problem.',
    units: [
      {
        title: 'Core Quantitative Methods',
        topics: [
          'Unitary Method (ঐকিক নিয়ম), ratios, proportions & percentage scaling',
          'Linear/quadratic equations, systems of equations & algebraic manipulation',
          'Plane geometry, similar triangles, circle theorems & vector resolution',
        ],
      },
      {
        title: 'Functions, Logs & Data Sense',
        topics: [
          'Trigonometric identities, sines/cosines in optics & inclined planes',
          'Logarithms & exponentials (essential for pH, decibels & decay rates)',
          'Cartesian graphs, gradient/area interpretation, combinatorics & probability',
        ],
      },
    ],
    keyTextbooks:
      'NCTB Mathematics & Higher Math · Gonit Ebong Aro Gonit (Muhammad Zafar Iqbal)',
  },
];

export interface RegionalHubInfo {
  id: string;
  division: string;
  divisionBn: string;
  centers: string;
  reachNote: string;
  archiveFilterTag: string;
  pastPaperCountNote: string;
}

export const REGIONAL_HUBS: RegionalHubInfo[] = [
  {
    id: 'reg-dhaka',
    division: 'Dhaka',
    divisionBn: 'ঢাকা অঞ্চল',
    centers: 'IUBAT Uttara (National Host) · Savar · Keraniganj · Dhaka City',
    reachNote: 'Hosts the National Round (~400 qualifiers), National Science Camp & MassLab practical labs.',
    archiveFilterTag: 'Dhaka',
    pastPaperCountNote: 'Dhaka Regional & National papers (2017–2026)',
  },
  {
    id: 'reg-chattogram',
    division: 'Chattogram',
    divisionBn: 'চট্টগ্রাম অঞ্চল',
    centers: 'Chattogram City · Cumilla · Feni · Cox’s Bazar',
    reachNote: 'One of BdJSO’s earliest regional hubs with strong school science club mobilization.',
    archiveFilterTag: 'Chittagong',
    pastPaperCountNote: 'Chattogram Primary, Junior, Secondary & Special papers',
  },
  {
    id: 'reg-khulna',
    division: 'Khulna',
    divisionBn: 'খুলনা অঞ্চল',
    centers: 'Khulna City · Jashore · Kushtia · Satkhira',
    reachNote: 'Produced multiple IJSO medalists including three members of the 2021 Dubai squad.',
    archiveFilterTag: 'Khulna',
    pastPaperCountNote: 'Khulna Regional English & Bangla question archive',
  },
  {
    id: 'reg-rajshahi',
    division: 'Rajshahi',
    divisionBn: 'রাজশাহী অঞ্চল',
    centers: 'Rajshahi City · Bogura · Pabna · Naogaon',
    reachNote: 'Active regional screening center with 2025/2026 activation workshops.',
    archiveFilterTag: 'Rajshahi',
    pastPaperCountNote: 'Rajshahi regional problem sets & 2025 selection records',
  },
  {
    id: 'reg-sylhet',
    division: 'Sylhet & Habiganj',
    divisionBn: 'সিলেট ও হবিগঞ্জ',
    centers: 'Sylhet City · Chunarughat (Habiganj) · Moulvibazar',
    reachNote: 'Chunarughat hosted the inaugural School Olympiad of the 12th BdJSO 2026 season.',
    archiveFilterTag: 'Sylhet',
    pastPaperCountNote: 'Sylhet regional papers & School Olympiad qualifiers',
  },
  {
    id: 'reg-mymensingh',
    division: 'Mymensingh & Netrokona',
    divisionBn: 'ময়মনসিংহ ও নেত্রকোনা',
    centers: 'Mymensingh · Netrokona · Jamalpur · Sherpur',
    reachNote: 'Features dedicated Netrokona regional sets and rural outreach sessions.',
    archiveFilterTag: 'Netrokona',
    pastPaperCountNote: 'Netrokona Primary–Special archive & 2025 regional lists',
  },
  {
    id: 'reg-rangpur',
    division: 'Rangpur',
    divisionBn: 'রংপুর অঞ্চল',
    centers: 'Rangpur City · Dinajpur · Thakurgaon · Gaibandha',
    reachNote: 'Expanding northern district participation across schools and madrasahs.',
    archiveFilterTag: 'Rangpur',
    pastPaperCountNote: 'Rangpur regional selection records & online screening',
  },
  {
    id: 'reg-barishal',
    division: 'Barishal & Online',
    divisionBn: 'বরিশাল ও ই-অলিম্পিয়াড',
    centers: 'Barishal · Bhola · online.bdjso.org (All 64 Districts)',
    reachNote: 'Online Preliminary / E-Olympiad ensures every coastal and remote student competes free.',
    archiveFilterTag: 'Online',
    pastPaperCountNote: 'Nationwide Online / E-Olympiad & Barishal papers',
  },
];

export const OFFICIAL_PORTAL_LINKS = [
  {
    label: 'bdjso.org (Official Home)',
    url: 'https://bdjso.org/',
    note: 'Official circulars, statutes & announcements',
  },
  {
    label: 'online.bdjso.org (Student Portal)',
    url: 'https://online.bdjso.org/',
    note: 'Free registration & 6-digit ID exam login',
  },
  {
    label: 'online.bdjso.org/results (Username Lookup)',
    url: 'https://online.bdjso.org/results',
    note: 'Recover forgotten 6-digit username by name',
  },
  {
    label: 'online.bdjso.org/forgot-password',
    url: 'https://online.bdjso.org/forgot-password',
    note: 'Reset student portal login password',
  },
];
