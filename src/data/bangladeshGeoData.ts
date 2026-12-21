import type { BangladeshDivision } from '../lib/firebase';
import type { OlympiadCategory } from './bdjsoData';

/**
 * Complete administrative hierarchy of Bangladesh:
 * All 8 Divisions, all 64 Districts (Zilla), and all Upazilas + Metropolitan Thanas.
 */
export const BANGLADESH_DISTRICTS_BY_DIVISION: Record<
  BangladeshDivision,
  Record<string, string[]>
> = {
  Dhaka: {
    Dhaka: [
      'Adabor',
      'Badda',
      'Banani',
      'Bangshal',
      'Bhashantek',
      'Bimanbandar',
      'Cantonment',
      'Chawkbazar',
      'Dakshinkhan',
      'Darus Salam',
      'Demra',
      'Dhamrai',
      'Dhanmondi',
      'Dohar',
      'Gendaria',
      'Gulshan',
      'Hatirjheel',
      'Hazaribagh',
      'Jatrabari',
      'Kadamtali',
      'Kafrul',
      'Kalabagan',
      'Kamrangirchar',
      'Keraniganj',
      'Khilgaon',
      'Khilkhet',
      'Kotwali',
      'Lalbagh',
      'Mirpur',
      'Mohammadpur',
      'Motijheel',
      'Mugda',
      'Nawabganj',
      'New Market',
      'Pallabi',
      'Paltan',
      'Ramna',
      'Rampura',
      'Rupnagar',
      'Sabujbagh',
      'Savar',
      'Shah Ali',
      'Shahbagh',
      'Shahjahanpur',
      'Sher-e-Bangla Nagar',
      'Shyampur',
      'Sutrapur',
      'Tejgaon',
      'Tejgaon Industrial Area',
      'Turag',
      'Uttara East',
      'Uttara West',
      'Uttarkhan',
      'Vatara',
      'Wari',
    ],
    Faridpur: [
      'Alfadanga',
      'Bhanga',
      'Boalmari',
      'Charbhadrasan',
      'Faridpur Sadar',
      'Madhukhali',
      'Nagarkanda',
      'Sadarpur',
      'Saltha',
    ],
    Gazipur: [
      'Basan',
      'Gacha',
      'Gazipur Sadar',
      'Kaliakair',
      'Kaliganj',
      'Kapasia',
      'Kashimpur',
      'Konabari',
      'Pubail',
      'Sreepur',
      'Tongi East',
      'Tongi West',
    ],
    Gopalganj: [
      'Gopalganj Sadar',
      'Kashiani',
      'Kotalipara',
      'Muksudpur',
      'Tungipara',
    ],
    Kishoreganj: [
      'Austagram',
      'Bajitpur',
      'Bhairab',
      'Hossainpur',
      'Itna',
      'Karimganj',
      'Katiadi',
      'Kishoreganj Sadar',
      'Kuliarchar',
      'Mithamain',
      'Nikli',
      'Pakundia',
      'Tarail',
    ],
    Madaripur: ['Dasar', 'Kalkini', 'Madaripur Sadar', 'Rajoir', 'Shibchar'],
    Manikganj: [
      'Daulatpur',
      'Ghior',
      'Harirampur',
      'Manikganj Sadar',
      'Saturia',
      'Shivalaya',
      'Singair',
    ],
    Munshiganj: [
      'Gazaria',
      'Lohajang',
      'Munshiganj Sadar',
      'Sirajdikhan',
      'Sreenagar',
      'Tongibari',
    ],
    Narayanganj: [
      'Araihazar',
      'Bandar',
      'Fatullah',
      'Narayanganj Sadar',
      'Rupganj',
      'Siddhirganj',
      'Sonargaon',
    ],
    Narsingdi: [
      'Belabo',
      'Madhabdi',
      'Monohardi',
      'Narsingdi Sadar',
      'Palash',
      'Raipura',
      'Shibpur',
    ],
    Rajbari: ['Baliakandi', 'Goalandaghat', 'Kalukhali', 'Pangsha', 'Rajbari Sadar'],
    Shariatpur: [
      'Bhedarganj',
      'Damudya',
      'Gosairhat',
      'Naria',
      'Shariatpur Sadar',
      'Zajira',
    ],
    Tangail: [
      'Basail',
      'Bhuapur',
      'Delduar',
      'Dhanbari',
      'Ghatail',
      'Gopalpur',
      'Kalihati',
      'Madhupur',
      'Mirzapur',
      'Nagarpur',
      'Sakhipur',
      'Tangail Sadar',
    ],
  },
  Chattogram: {
    Bandarban: [
      'Ali Kadam',
      'Bandarban Sadar',
      'Lama',
      'Naikhongchhari',
      'Rowangchhari',
      'Ruma',
      'Thanchi',
    ],
    Brahmanbaria: [
      'Akhaura',
      'Ashuganj',
      'Bancharampur',
      'Bijoynagar',
      'Brahmanbaria Sadar',
      'Kasba',
      'Nabinagar',
      'Nasirnagar',
      'Sarail',
    ],
    Chandpur: [
      'Chandpur Sadar',
      'Faridganj',
      'Haimchar',
      'Haziganj',
      'Kachua',
      'Matlab Dakshin',
      'Matlab Uttar',
      'Shahrasti',
    ],
    Chattogram: [
      'Akbar Shah',
      'Anwara',
      'Bakalia',
      'Bandar',
      'Banshkhali',
      'Bayezid Bostami',
      'Boalkhali',
      'Chandanaish',
      'Chandgaon',
      'Chawkbazar',
      'Double Mooring',
      'EPZ',
      'Fatikchhari',
      'Halishahar',
      'Hathazari',
      'Karnaphuli',
      'Khulshi',
      'Kotwali',
      'Lohagara',
      'Mirsharai',
      'Pahartali',
      'Panchlaish',
      'Patenga',
      'Patiya',
      'Rangunia',
      'Raozan',
      'Sadarghat',
      'Sandwip',
      'Satkania',
      'Sitakunda',
    ],
    "Cox's Bazar": [
      'Chakaria',
      "Cox's Bazar Sadar",
      'Eidgaon',
      'Kutubdia',
      'Maheshkhali',
      'Pekua',
      'Ramu',
      'Teknaf',
      'Ukhiya',
    ],
    Cumilla: [
      'Barura',
      'Brahmanpara',
      'Burichang',
      'Chandina',
      'Chauddagram',
      'Cumilla Adarsha Sadar',
      'Cumilla Sadar Dakshin',
      'Daudkandi',
      'Debidwar',
      'Homna',
      'Laksam',
      'Lalmai',
      'Meghna',
      'Monohargonj',
      'Muradnagar',
      'Nangalkot',
      'Titas',
    ],
    Feni: [
      'Chhagalnaiya',
      'Daganbhuiyan',
      'Feni Sadar',
      'Fulgazi',
      'Parshuram',
      'Sonagazi',
    ],
    Khagrachhari: [
      'Dighinala',
      'Guimara',
      'Khagrachhari Sadar',
      'Lakshmichhari',
      'Mahalchhari',
      'Manikchhari',
      'Matiranga',
      'Panchhari',
      'Ramgarh',
    ],
    Lakshmipur: [
      'Kamalnagar',
      'Lakshmipur Sadar',
      'Raipur',
      'Ramganj',
      'Ramgati',
    ],
    Noakhali: [
      'Begumganj',
      'Chatkhil',
      'Companiganj',
      'Hatiya',
      'Kabirhat',
      'Noakhali Sadar',
      'Senbagh',
      'Sonaimuri',
      'Subarnachar',
    ],
    Rangamati: [
      'Bagaichhari',
      'Barkal',
      'Belaichhari',
      'Juraichhari',
      'Kaptai',
      'Kawkhali',
      'Langadu',
      'Naniarchar',
      'Rajasthali',
      'Rangamati Sadar',
    ],
  },
  Rajshahi: {
    Bogura: [
      'Adamdighi',
      'Bogura Sadar',
      'Dhunat',
      'Dhupchanchia',
      'Gabtali',
      'Kahaloo',
      'Nandigram',
      'Sariakandi',
      'Shajahanpur',
      'Sherpur',
      'Shibganj',
      'Sonatola',
    ],
    Chapainawabganj: [
      'Bholahat',
      'Chapainawabganj Sadar',
      'Gomastapur',
      'Nachole',
      'Shibganj',
    ],
    Joypurhat: ['Akkelpur', 'Joypurhat Sadar', 'Kalai', 'Khetlal', 'Panchbibi'],
    Naogaon: [
      'Atrai',
      'Badalgachhi',
      'Dhamoirhat',
      'Manda',
      'Mohadevpur',
      'Naogaon Sadar',
      'Niamatpur',
      'Patnitala',
      'Porsha',
      'Raninagar',
      'Sapahar',
    ],
    Natore: [
      'Bagatipara',
      'Baraigram',
      'Gurudaspur',
      'Lalpur',
      'Naldanga',
      'Natore Sadar',
      'Singra',
    ],
    Pabna: [
      'Atgharia',
      'Bera',
      'Bhangura',
      'Chatmohar',
      'Faridpur',
      'Ishwardi',
      'Pabna Sadar',
      'Santhia',
      'Sujanagar',
    ],
    Rajshahi: [
      'Bagha',
      'Bagmara',
      'Belpukur',
      'Boalia',
      'Chandrima',
      'Charghat',
      'Damkura',
      'Durgapur',
      'Godagari',
      'Kashiadanga',
      'Katakhali',
      'Kornahar',
      'Mohanpur',
      'Motihar',
      'Paba',
      'Puthia',
      'Rajpara',
      'Shah Makhdum',
      'Tanore',
    ],
    Sirajganj: [
      'Belkuchi',
      'Chauhali',
      'Kamarkhanda',
      'Kazipur',
      'Raiganj',
      'Shahjadpur',
      'Sirajganj Sadar',
      'Tarash',
      'Ullahpara',
    ],
  },
  Khulna: {
    Bagerhat: [
      'Bagerhat Sadar',
      'Chitalmari',
      'Fakirhat',
      'Kachua',
      'Mollahat',
      'Mongla',
      'Morrelganj',
      'Rampal',
      'Sarankhola',
    ],
    Chuadanga: ['Alamdanga', 'Chuadanga Sadar', 'Damurhuda', 'Jibannagar'],
    Jashore: [
      'Abhaynagar',
      'Bagherpara',
      'Benapole Port',
      'Chaugachha',
      'Jashore Sadar',
      'Jhikargachha',
      'Keshabpur',
      'Manirampur',
      'Sharsha',
    ],
    Jhenaidah: [
      'Harinakunda',
      'Jhenaidah Sadar',
      'Kaliganj',
      'Kotchandpur',
      'Maheshpur',
      'Shailkupa',
    ],
    Khulna: [
      'Aranghata',
      'Batiaghata',
      'Dacope',
      'Daulatpur',
      'Dighalia',
      'Dumuria',
      'Harintana',
      'Khalishpur',
      'Khan Jahan Ali',
      'Kotwali',
      'Koyra',
      'Labanchora',
      'Paikgachha',
      'Phultala',
      'Rupsa',
      'Sonadanga',
      'Terokhada',
    ],
    Kushtia: [
      'Bheramara',
      'Daulatpur',
      'Khoksa',
      'Kumarkhali',
      'Kushtia Sadar',
      'Mirpur',
    ],
    Magura: ['Magura Sadar', 'Mohammadpur', 'Shalikha', 'Sreepur'],
    Meherpur: ['Gangni', 'Meherpur Sadar', 'Mujibnagar'],
    Narail: ['Kalia', 'Lohagara', 'Narail Sadar'],
    Satkhira: [
      'Assasuni',
      'Debhata',
      'Kalaroa',
      'Kaliganj',
      'Satkhira Sadar',
      'Shyamnagar',
      'Tala',
    ],
  },
  Barishal: {
    Barguna: [
      'Amtali',
      'Bamna',
      'Barguna Sadar',
      'Betagi',
      'Patharghata',
      'Taltali',
    ],
    Barishal: [
      'Agailjhara',
      'Airport',
      'Babuganj',
      'Bakerganj',
      'Banaripara',
      'Bandar',
      'Barishal Sadar',
      'Gaurnadi',
      'Hizla',
      'Kawnia',
      'Kotwali',
      'Mehendiganj',
      'Muladi',
      'Wazirpur',
    ],
    Bhola: [
      'Bhola Sadar',
      'Burhanuddin',
      'Char Fasson',
      'Daulatkhan',
      'Lalmohan',
      'Manpura',
      'Tazumuddin',
    ],
    Jhalokati: ['Jhalokati Sadar', 'Kathalia', 'Nalchity', 'Rajapur'],
    Patuakhali: [
      'Bauphal',
      'Dashmina',
      'Dumki',
      'Galachipa',
      'Kalapara',
      'Mirzaganj',
      'Patuakhali Sadar',
      'Rangabali',
    ],
    Pirojpur: [
      'Bhandaria',
      'Indurkani',
      'Kawkhali',
      'Mathbaria',
      'Nazirpur',
      'Nesarabad',
      'Pirojpur Sadar',
    ],
  },
  Sylhet: {
    Habiganj: [
      'Ajmiriganj',
      'Bahubal',
      'Baniachong',
      'Chunarughat',
      'Habiganj Sadar',
      'Lakhai',
      'Madhabpur',
      'Nabiganj',
      'Shayestaganj',
    ],
    Moulvibazar: [
      'Barlekha',
      'Juri',
      'Kamalganj',
      'Kulaura',
      'Moulvibazar Sadar',
      'Rajnagar',
      'Sreemangal',
    ],
    Sunamganj: [
      'Bishwamvarpur',
      'Chhatak',
      'Derai',
      'Dharmapasha',
      'Dowarabazar',
      'Jagannathpur',
      'Jamalganj',
      'Madhyanagar',
      'Shalla',
      'Shantiganj',
      'Sunamganj Sadar',
      'Tahirpur',
    ],
    Sylhet: [
      'Airport',
      'Balaganj',
      'Beanibazar',
      'Bishwanath',
      'Companiganj',
      'Dakshin Surma',
      'Fenchuganj',
      'Golapganj',
      'Gowainghat',
      'Jaintiapur',
      'Jalalabad',
      'Kanaighat',
      'Kotwali',
      'Moglabazar',
      'Osmani Nagar',
      'Shahparan',
      'Zakiganj',
    ],
  },
  Rangpur: {
    Dinajpur: [
      'Birampur',
      'Birganj',
      'Biral',
      'Bochaganj',
      'Chirirbandar',
      'Dinajpur Sadar',
      'Fulbari',
      'Ghoraghat',
      'Hakimpur',
      'Kaharole',
      'Khansama',
      'Nawabganj',
      'Parbatipur',
    ],
    Gaibandha: [
      'Fulchhari',
      'Gaibandha Sadar',
      'Gobindaganj',
      'Palashbari',
      'Sadullapur',
      'Saghata',
      'Sundarganj',
    ],
    Kurigram: [
      'Bhurungamari',
      'Char Rajibpur',
      'Chilmari',
      'Kurigram Sadar',
      'Nageshwari',
      'Phulbari',
      'Rajarhat',
      'Raomari',
      'Ulipur',
    ],
    Lalmonirhat: [
      'Aditmari',
      'Hatibandha',
      'Kaliganj',
      'Lalmonirhat Sadar',
      'Patgram',
    ],
    Nilphamari: [
      'Dimla',
      'Domar',
      'Jaldhaka',
      'Kishoreganj',
      'Nilphamari Sadar',
      'Saidpur',
    ],
    Panchagarh: ['Atwari', 'Boda', 'Debiganj', 'Panchagarh Sadar', 'Tetulia'],
    Rangpur: [
      'Badarganj',
      'Gangachara',
      'Haragach',
      'Hazirhat',
      'Kaunia',
      'Kotwali',
      'Mahiganj',
      'Mithapukur',
      'Parashuram',
      'Pirgachha',
      'Pirganj',
      'Rangpur Sadar',
      'Tajhat',
      'Taraganj',
    ],
    Thakurgaon: [
      'Baliadangi',
      'Haripur',
      'Pirganj',
      'Ranisankail',
      'Thakurgaon Sadar',
    ],
  },
  Mymensingh: {
    Jamalpur: [
      'Bakshiganj',
      'Dewanganj',
      'Islampur',
      'Jamalpur Sadar',
      'Madarganj',
      'Melandaha',
      'Sarishabari',
    ],
    Mymensingh: [
      'Bhaluka',
      'Dhobaura',
      'Fulbaria',
      'Gaffargaon',
      'Gauripur',
      'Haluaghat',
      'Ishwarganj',
      'Muktagachha',
      'Mymensingh Sadar',
      'Nandail',
      'Phulpur',
      'Tarakanda',
      'Trishal',
    ],
    Netrokona: [
      'Atpara',
      'Barhatta',
      'Durgapur',
      'Kalmakanda',
      'Kendua',
      'Khaliajuri',
      'Madan',
      'Mohanganj',
      'Netrokona Sadar',
      'Purbadhala',
    ],
    Sherpur: ['Jhenaigati', 'Nakla', 'Nalitabari', 'Sherpur Sadar', 'Sreebardi'],
  },
};

export function getDistrictsForDivision(division: BangladeshDivision): string[] {
  const map = BANGLADESH_DISTRICTS_BY_DIVISION[division];
  return map ? Object.keys(map).sort((a, b) => a.localeCompare(b)) : [];
}

export function getThanasForDistrict(
  division: BangladeshDivision,
  district: string,
): string[] {
  const map = BANGLADESH_DISTRICTS_BY_DIVISION[division];
  if (!map) return [];
  const list = map[district];
  return list ? [...list].sort((a, b) => a.localeCompare(b)) : [];
}

export function findDivisionForDistrict(
  district: string,
): BangladeshDivision | null {
  const target = district.trim().toLowerCase();
  if (!target) return null;
  for (const [div, distMap] of Object.entries(
    BANGLADESH_DISTRICTS_BY_DIVISION,
  ) as [BangladeshDivision, Record<string, string[]>][]) {
    if (Object.keys(distMap).some((d) => d.toLowerCase() === target)) {
      return div;
    }
  }
  return null;
}

export function getAllDistrictOptions(): {
  district: string;
  division: BangladeshDivision;
}[] {
  const list: { district: string; division: BangladeshDivision }[] = [];
  for (const [div, distMap] of Object.entries(
    BANGLADESH_DISTRICTS_BY_DIVISION,
  ) as [BangladeshDivision, Record<string, string[]>][]) {
    for (const district of Object.keys(distMap)) {
      list.push({ district, division: div });
    }
  }
  return list.sort((a, b) => a.district.localeCompare(b.district));
}

export const CLASS_SUGGESTIONS = [
  'Class 3',
  'Class 4',
  'Class 5',
  'Class 6',
  'Class 7',
  'Class 8',
  'Class 9',
  'Class 10',
  'SSC',
  'Class 11',
  'O Level',
] as const;

const BENGALI_DIGIT_MAP: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

function normalizeDigits(text: string): string {
  return text.replace(/[০-৯]/g, (ch) => BENGALI_DIGIT_MAP[ch] ?? ch);
}

/**
 * Automatically maps a typed or selected student class to the matching BdJSO OlympiadCategory:
 * - Class 1–5 (Primary / PEC / PSC / ৩–৫ / তৃতীয়–পঞ্চম) -> 'Primary'
 * - Class 6–8 (Junior / JSC / JDC / ৬–৮ / ষষ্ঠ–অষ্টম) -> 'Junior'
 * - Class 9–12 / SSC / HSC / O Level / A Level -> 'Secondary'
 */
export function detectCategoryFromClass(
  rawClass: string,
): OlympiadCategory | null {
  const normalized = normalizeDigits(rawClass).trim().toLowerCase();
  if (!normalized) return null;

  // Check explicit numeric class/grade first (handles "8", "Class 8", "cls-10", "Grade 5", "৮ম")
  const numMatch = normalized.match(/\b(1[0-2]|[1-9])(?:st|nd|rd|th)?\b/);
  if (numMatch) {
    const n = Number(numMatch[1]);
    if (n >= 1 && n <= 5) return 'Primary';
    if (n >= 6 && n <= 8) return 'Junior';
    if (n >= 9 && n <= 12) return 'Secondary';
  }

  // Bengali / English class keywords
  if (
    /\b(primary|pec|psc|three|four|five|one|two|iii|iv|v)\b/.test(normalized) ||
    /(প্রাথমিক|তৃতীয়|তৃতীয়|চতুর্থ|পঞ্চম|প্রথম|দ্বিতীয়|দ্বিতীয়)/.test(normalized)
  ) {
    return 'Primary';
  }

  if (
    /\b(junior|jsc|jdc|six|seven|eight|vi|vii|viii)\b/.test(normalized) ||
    /(জুনিয়র|জুনিয়র|ষষ্ঠ|সপ্তম|অষ্টম)/.test(normalized)
  ) {
    return 'Junior';
  }

  if (
    /\b(secondary|ssc|hsc|nine|ten|eleven|twelve|ix|x|xi|xii|o[\s-]?level|a[\s-]?level|dakhil|alim|inter)\b/.test(
      normalized,
    ) ||
    /(মাধ্যমিক|নবম|দশম|একাদশ|দ্বাদশ|এসএসসি|এইচএসসি|দাখিল|আলিম)/.test(normalized)
  ) {
    return 'Secondary';
  }

  return null;
}
