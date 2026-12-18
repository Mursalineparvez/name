/* Auto-extracted resolved BdJSO Executives dataset (2015–2026) */

export type ExecutiveGroup = 'coordinators' | 'core_team' | 'volunteers';

export interface ExecutiveHistoryEntry {
  year: number;
  role: string;
  group: ExecutiveGroup;
}

export interface ExecutivePerson {
  id: string;
  name: string;
  photo: string | null;
  avatarSeed: number;
  maskedPhone: string | null;
  institution: string | null;
  department: string | null;
  isOrganization: boolean;
  email: string | null;
  location: string | null;
  history: ExecutiveHistoryEntry[];
}

export const EXEC_YEARS: number[] = [2026,2025,2024,2023,2022,2021,2020,2019,2018,2017,2016,2015];

export const EXEC_GROUP_ORDER: ExecutiveGroup[] = ["coordinators","core_team","volunteers"];

export const EXEC_GROUP_LABELS: Record<ExecutiveGroup, string> = {
  "coordinators": "Secretariat",
  "core_team": "Organizing Secretary",
  "volunteers": "Volunteers & Mentors"
};

export const EXEC_COVER_PHOTOS: string[] = [
  "https://drive.google.com/thumbnail?id=1nsmMPMA56WkbkN8lyldkj4rju1EU2rp6&sz=w1600",
  "https://drive.google.com/thumbnail?id=1Xf8jAXWujeJgf6yUyhD9rXLiG-j-fQX3&sz=w1600",
  "https://drive.google.com/thumbnail?id=1xi14_a72ILuPzcOBlSQRtHITBLaZ2ovi&sz=w1600",
  "https://drive.google.com/thumbnail?id=1GuRzLXbFK92cGoQtOnaDS7YHbrQT3wf9&sz=w1600",
  "https://drive.google.com/thumbnail?id=1RgeujegMcoa0Y_mO04TNsJhk8bER-Kvf&sz=w1600",
  "https://drive.google.com/thumbnail?id=1NZy7Lpdo1dg7Xa-6TIsJFyi36lASKJT1&sz=w1600",
  "https://drive.google.com/thumbnail?id=1Eqo4qnUywcqaSNA08c2qPGtFQN7qoSpU&sz=w1600"
];

export const GOLDEN_MEMORY_PHOTOS: string[] = [
  "https://drive.google.com/thumbnail?id=1QPYFtAmr2zX-IT7L13yFAFhtrEXnoB5V&sz=w800",
  "https://drive.google.com/thumbnail?id=1jhSh213vK7ou3GeZQdkYL7dzjvhaNZsP&sz=w800",
  "https://drive.google.com/thumbnail?id=14_L_Yx9Lr2S5b8N3L34Nh7uo25qe9yZt&sz=w800",
  "https://drive.google.com/thumbnail?id=1dc7CPib_8zfIJsDcpt68j1_bo52TxsQC&sz=w800",
  "https://drive.google.com/thumbnail?id=1GXh8_XaPQPudz1agM6iv0Am4z7jkQvje&sz=w800",
  "https://drive.google.com/thumbnail?id=1dfweNYJFCnD-THk-PxiJKTZPFoqmFDMy&sz=w800",
  "https://drive.google.com/thumbnail?id=1CzElG1xpW73B77PltKPE4mKb4RyFM1VT&sz=w800",
  "https://drive.google.com/thumbnail?id=1b6P8kt9kjGBseg5ZDyAl5CrNjs8ydhy0&sz=w800",
  "https://drive.google.com/thumbnail?id=19S3RWRqXD4JCIdOQHEfHWJfw4CQMzn3Y&sz=w800",
  "https://drive.google.com/thumbnail?id=1NSNeWpDvOoIOFhgZYT79RITV2lTF7-kN&sz=w800",
  "https://drive.google.com/thumbnail?id=1bkQ3wQPbwLamKthN8IN4oHpLm2lzsZ4l&sz=w800",
  "https://drive.google.com/thumbnail?id=1eFTnT9QYIutapMBLsxICsXat-T_ygURd&sz=w800",
  "https://drive.google.com/thumbnail?id=1t_6_swwjRaD1yM5tsLc5UznYhMjLEsdt&sz=w800",
  "https://drive.google.com/thumbnail?id=1wDs0Y4fH16ZGs64OJGkqIuaIbF4hWmSh&sz=w800",
  "https://drive.google.com/thumbnail?id=1oSmOv9Cj5rnX1bBjRboZlwzZziFPJ2GG&sz=w800",
  "https://drive.google.com/thumbnail?id=1QTPaMq74KdF3W3yU4j0IxVAbiQ6Bf1zb&sz=w800",
  "https://drive.google.com/thumbnail?id=1vv9oi24JOifIujIKiT_sVC2kFxQEnpn2&sz=w800",
  "https://drive.google.com/thumbnail?id=1C6s5A2L0Ts2toWrqX3SIRtoj1ZIdpqiV&sz=w800",
  "https://drive.google.com/thumbnail?id=1mWguN7cc0TNn9X7Dzq-Bk7tdO174w9ED&sz=w800",
  "https://drive.google.com/thumbnail?id=1pS1tncbgqMvQsnC-wlCNX3do7nrnLPdw&sz=w800",
  "https://drive.google.com/thumbnail?id=15z86fTdt8CrHrrVDINrU0Q-0Rz9dma5E&sz=w800",
  "https://drive.google.com/thumbnail?id=1ENHhMl_71JJVmt0-jsB1bu8eC1guPj5d&sz=w800",
  "https://drive.google.com/thumbnail?id=1l2uKGZtF6FZdjlqZ-uZEtgdwijrjuBVM&sz=w800",
  "https://drive.google.com/thumbnail?id=1QHCrtuN68kZZfRnwfGbvJtynjsCkiS2F&sz=w800",
  "https://drive.google.com/thumbnail?id=1nTau2RVAesvxn4dYVuKOCtCT-kArWTPw&sz=w800",
  "https://drive.google.com/thumbnail?id=1Y_SM-2ZJ6BoAbDlTNnNzC4XuxFlbnBXI&sz=w800",
  "https://drive.google.com/thumbnail?id=1pecd5wofFS2D8m-CsbEOrZiZHd7DL1BJ&sz=w800",
  "https://drive.google.com/thumbnail?id=1xM2l1QJUH70FU_C3uh5e0GHFjK_yVDMT&sz=w800",
  "https://drive.google.com/thumbnail?id=1FdgGw7_egjW4G4PvNtL-bOlj_1VbjdRE&sz=w800",
  "https://drive.google.com/thumbnail?id=1sgnJgLPDY49_ClsZ6qe52Pqf1fhgsOJc&sz=w800",
  "https://drive.google.com/thumbnail?id=1VcIMCQMdaY38TsJfHkQu6M4pA0B7D0nH&sz=w800",
  "https://drive.google.com/thumbnail?id=1lxyugR3R-StKyM-769wRuLWyVRjyYnyu&sz=w800",
  "https://drive.google.com/thumbnail?id=11uPoiE9Db9HIIxMVhPz6vWZVBaB_1Nhn&sz=w800",
  "https://drive.google.com/thumbnail?id=15ZrDXwWf-74EMlCmjJKwzYwCjkXe4Q6A&sz=w800",
  "https://drive.google.com/thumbnail?id=1BIX_FR_efGiR48Mv41p6bGRoN5X_zLoa&sz=w800",
  "https://drive.google.com/thumbnail?id=1t1ioaCbI9UC3ZIVjK8Co0htr8Jkq0osM&sz=w800",
  "https://drive.google.com/thumbnail?id=1uJz7yLgK04drKVzCqAf6XXCt7exWQfBg&sz=w800",
  "https://drive.google.com/thumbnail?id=1g5t315PMMjPf_JHoA7o6GiYGnZeQQZ6i&sz=w800",
  "https://drive.google.com/thumbnail?id=1vd8dIBQfKKplPDAHiGBC16WZxY7FFN5_&sz=w800",
  "https://drive.google.com/thumbnail?id=1lbhjeacBlSC4CAJ6LL6mTRf9OYW7hsj3&sz=w800",
  "https://drive.google.com/thumbnail?id=1ZO-6JkdUaB2rBi8PsvABbXjcWa1j7v3N&sz=w800",
  "https://drive.google.com/thumbnail?id=1qzQZJEIMQQCcpPA59EePCaOGbNsmcxRI&sz=w800",
  "https://drive.google.com/thumbnail?id=1nuvZwg3tM44aeSEsHBKyHKcmY8mMIdV-&sz=w800",
  "https://drive.google.com/thumbnail?id=118f9qKd0wmPZoNNjcbtp8t1hXJSYe7yN&sz=w800",
  "https://drive.google.com/thumbnail?id=1DdSLd5J2f6yXUoI3Hb3wQGfjrKJgR7K3&sz=w800",
  "https://drive.google.com/thumbnail?id=13FrduUCWKkdZPGSHnZWdWd2ZAn6qbMNK&sz=w800",
  "https://drive.google.com/thumbnail?id=1kYDQf9D42YWLj9kiVIr6acTfpa7IdGQL&sz=w800",
  "https://drive.google.com/thumbnail?id=1W-6O_tCVYqI_lc9Q840IOs-PfDArkzK4&sz=w800",
  "https://drive.google.com/thumbnail?id=1F0yKaFAFBnzXXV3U5LO2sdYNtMVpoasf&sz=w800",
  "https://drive.google.com/thumbnail?id=16PWezNwMZZJ0H43BQyYMYpjXvZbUhDmX&sz=w800",
  "https://drive.google.com/thumbnail?id=1VOl7s_-3vyjj3EJgZLFuKPOQkRFBWGuY&sz=w800",
  "https://drive.google.com/thumbnail?id=1IHVFbhHVBwaNpI1eVDeJ0-F8tGLtQy7u&sz=w800",
  "https://drive.google.com/thumbnail?id=194-0GygRN0jvl6s0ckF_0BrEZ0BU-NAV&sz=w800",
  "https://drive.google.com/thumbnail?id=1cYB5u1FsfNnxOa85PoAVpnMFy8Nbuav8&sz=w800",
  "https://drive.google.com/thumbnail?id=1UcfN9PLMsFCX4WwQGVWqd9cWDUhZ3Pcz&sz=w800",
  "https://drive.google.com/thumbnail?id=19UfPlMSudMtXet-1Su5RDXjxFpM-KHu-&sz=w800",
  "https://drive.google.com/thumbnail?id=1K2byzfN-BvMGCqjZtV5h8R5_93e6ynVk&sz=w800",
  "https://drive.google.com/thumbnail?id=1yanogkMUj5c6dKVRTTL8cuArEKRQYUbP&sz=w800",
  "https://drive.google.com/thumbnail?id=1eEGfNqyEWPYy4korzYN6yWbdtDQlHfcx&sz=w800",
  "https://drive.google.com/thumbnail?id=1eM5J7uUDNkleEa9JacvN2OHqJl5yzS1T&sz=w800",
  "https://drive.google.com/thumbnail?id=1H-0U4FOrUZsJ8b32KqDwgDV5zroo9nsT&sz=w800",
  "https://drive.google.com/thumbnail?id=1fflByIgXYwYEVyAIHcAR8_RnszXWrspn&sz=w800",
  "https://drive.google.com/thumbnail?id=1pcjXvJ5TMHnBRtY_a6U6jF0GPWODvsT-&sz=w800",
  "https://drive.google.com/thumbnail?id=1CFUJ8FGipXb06EzGwVTJCG5ebl1FPZhY&sz=w800",
  "https://drive.google.com/thumbnail?id=1PkrTH_5EdpXaDA_D68jLW_-zG5sGDYk9&sz=w800",
  "https://drive.google.com/thumbnail?id=1X5e1a5aApcmkN8qhfYXQvdYNGGPP9GnR&sz=w800",
  "https://drive.google.com/thumbnail?id=1rZj5-DtML97KPtsvnFUjt8PF3Sxvtnw_&sz=w800"
];

export const CORE_TEAM_ORDER: Record<number, string[]> = {
  "2022": [
    "lead-rezaul",
    "vol2023-63",
    "vol2023-57",
    "core-2022-yousuf",
    "core-2022-sajidur"
  ],
  "2023": [
    "lead-rezaul",
    "lead-mursaline",
    "core-2023-anam",
    "vol2023-58",
    "vol2023-16",
    "vol2023-24",
    "vol2025-52"
  ],
  "2025": [
    "lead-mahmud-mim",
    "lead-mursaline",
    "vol2025-52",
    "vol2025-19",
    "vol2023-17",
    "vol2023-14",
    "vol2025-41",
    "vol2023-53",
    "vol2025-11",
    "vol2025-44",
    "vol2025-51",
    "vol2025-38",
    "vol2025-1",
    "core-vol-mahmud-sovon",
    "vol2023-58"
  ],
  "2026": [
    "lead-mahmud-mim",
    "lead-mursaline",
    "vol2025-52",
    "vol2023-58",
    "vol2025-51",
    "vol2025-38",
    "vol2025-1",
    "vol2025-44",
    "core-vol-mahmud-sovon",
    "vol2025-11"
  ]
};

export const VOLUNTEER_ORDER: Record<number, string[]> = {
  "2022": [
    "lead-mursaline",
    "vol2023-16",
    "vol2023-24",
    "vol2023-11",
    "vol2025-38",
    "vol2023-26",
    "vol2023-34",
    "vol2025-40",
    "vol2022-1",
    "vol2022-2",
    "vol2022-3",
    "vol2022-4"
  ],
  "2023": [
    "vol2023-18",
    "vol2023-11",
    "vol2023-1",
    "vol2023-2",
    "vol2023-3",
    "vol2023-4",
    "vol2023-5",
    "vol2023-6",
    "vol2023-7",
    "vol2023-8",
    "vol2023-9",
    "vol2023-10",
    "vol2025-38",
    "vol2023-12",
    "vol2023-13",
    "vol2023-14",
    "vol2023-15",
    "vol2023-17",
    "vol2023-19",
    "vol2023-20",
    "vol2023-21",
    "vol2023-22",
    "vol2023-62",
    "vol2023-25",
    "vol2023-26",
    "vol2023-27",
    "vol2023-28",
    "vol2023-30",
    "vol2023-31",
    "vol2023-32",
    "vol2023-33",
    "vol2023-34",
    "vol2023-35",
    "vol2023-36",
    "vol2023-37",
    "vol2023-38",
    "vol2023-39",
    "vol2023-41",
    "vol2023-42",
    "vol2023-43",
    "vol2023-44",
    "vol2023-45",
    "vol2023-46",
    "vol2025-40",
    "vol2023-48",
    "vol2023-49",
    "vol2023-50",
    "vol2023-51",
    "vol2023-52",
    "vol2023-53",
    "vol2023-54"
  ],
  "2025": [
    "vol2025-2",
    "vol2025-42",
    "vol2025-12",
    "vol2025-3",
    "vol2025-4",
    "vol2025-6",
    "vol2025-7",
    "vol2025-8",
    "vol2025-9",
    "vol2025-10",
    "vol2025-20",
    "vol2025-21",
    "vol2025-39",
    "vol2025-14",
    "vol2025-15",
    "vol2025-16",
    "vol2025-17",
    "vol2025-18",
    "vol2025-22",
    "vol2025-23",
    "vol2025-24",
    "vol2025-25",
    "vol2025-26",
    "vol2025-27",
    "vol2025-28",
    "vol2023-18",
    "vol2025-30",
    "vol2025-31",
    "vol2025-32",
    "vol2025-33",
    "vol2025-34",
    "vol2025-35",
    "vol2025-63",
    "vol2023-13",
    "vol2025-40",
    "vol2023-24",
    "vol2023-16",
    "vol2025-43",
    "vol2025-45",
    "vol2025-46",
    "vol2025-47",
    "vol2025-48",
    "vol2025y-1",
    "vol2025y-2",
    "vol2025y-3",
    "vol2025y-4",
    "vol2025y-5",
    "vol2025y-6",
    "vol2025y-7",
    "vol2025y-8",
    "vol2025y-9",
    "vol2025y-10",
    "vol2025y-11",
    "vol2025y-12",
    "vol2025y-13",
    "vol2025y-14",
    "vol2025y-15",
    "vol2025y-16",
    "vol2025y-17",
    "vol2025y-18",
    "vol2025y-19",
    "vol2025y-20",
    "vol2025y-21",
    "vol2025y-22",
    "vol2025y-23",
    "vol2025y-24",
    "vol2025y-25",
    "vol2025y-26",
    "vol2025y-27",
    "vol2025y-28",
    "vol2025y-29",
    "vol2025y-30",
    "vol2025y-31",
    "vol2025y-32",
    "vol2025y-33",
    "vol2025y-34",
    "vol2025y-35",
    "vol2025y-36",
    "vol2025y-37",
    "vol2025y-38",
    "vol2025y-39",
    "vol2025y-40",
    "vol2025y-41",
    "vol2025y-42",
    "vol2025y-43",
    "vol2025y-44",
    "vol2025y-45",
    "vol2025y-46",
    "vol2025y-47",
    "vol2025y-48",
    "vol2025y-49",
    "vol2025y-50",
    "vol2025y-51",
    "vol2025y-52",
    "vol2025y-53",
    "vol2025y-54",
    "vol2025y-55",
    "vol2025y-56",
    "vol2025y-57",
    "vol2025y-58",
    "vol2025y-59",
    "vol2025y-60",
    "vol2025y-61",
    "vol2025y-62",
    "vol2025y-63",
    "vol2025y-64",
    "vol2025y-65",
    "vol2025y-66",
    "vol2025y-67",
    "vol2025y-68",
    "vol2025y-69",
    "vol2025y-70",
    "vol2025y-71",
    "vol2025y-72",
    "vol2025y-73"
  ],
  "2026": [
    "vol2023-51",
    "vol2023-53",
    "vol2025-2",
    "vol2025-7",
    "vol2025-23",
    "vol2025-41",
    "vol2025-42",
    "vol2025-43",
    "vol2025-70",
    "vol2025y-8",
    "vol2025y-12",
    "vol2025y-15",
    "vol2025y-17",
    "vol2026-1",
    "vol2026-2",
    "vol2026-3",
    "vol2026-5",
    "vol2026-6",
    "vol2026-8",
    "vol2026-9",
    "vol2026-10",
    "vol2026-11",
    "vol2026-12",
    "vol2023-14",
    "vol2023-17",
    "vol2026-13",
    "vol2026-14",
    "vol2026-15",
    "vol2026-16",
    "vol2026-17",
    "vol2026-19",
    "vol2026-20",
    "vol2026-21",
    "vol2026-22",
    "vol2026-23",
    "vol2026-25",
    "vol2026-26",
    "vol2026-27",
    "vol2026-28",
    "vol2026x-1",
    "vol2026x-2",
    "vol2026x-3",
    "vol2026x-4",
    "vol2026x2-1",
    "vol2026x2-2",
    "vol2026x2-3",
    "vol2026x2-4",
    "vol2026x2-5",
    "vol2026x2-6"
  ]
};

const AVATAR_COLORS = ['D4AF37', 'A78BFA', '34D399', 'E08E45', '6FA8DC'] as const;

export function getLocalAvatarSvg(name: string, seed: number): string {
  const initials =
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('') || '?';
  const color = AVATAR_COLORS[Math.abs(seed) % AVATAR_COLORS.length];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='#${color}'/><text x='50' y='58' font-family='Plus Jakarta Sans,Arial,sans-serif' font-size='36' font-weight='700' fill='#0B0A12' text-anchor='middle'>${initials}</text></svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

export function getMemberInitials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('') || '?'
  );
}

export const EXECUTIVE_PEOPLE: ExecutivePerson[] = [
  {
    "id": "lead-mursaline",
    "name": "Md. Mursaline Parvez",
    "photo": "https://drive.google.com/thumbnail?id=1JUhnNDMiBqdX6lYf6rrpbltBcngkHcEL&sz=w1000",
    "avatarSeed": 0,
    "maskedPhone": "01567963***",
    "institution": "Green University of Bangladesh",
    "department": "Computer Science and Engineering",
    "isOrganization": false,
    "email": "mdmursalineparvez@gmail.com",
    "location": "Dhaka (Permanent: Homna)",
    "history": [
      {
        "year": 2026,
        "role": "Core Team",
        "group": "core_team"
      },
      {
        "year": 2025,
        "role": "Core Team",
        "group": "core_team"
      },
      {
        "year": 2023,
        "role": "Core Team",
        "group": "core_team"
      },
      {
        "year": 2022,
        "role": "Core Team",
        "group": "core_team"
      }
    ]
  },
  {
    "id": "coord-munir-hasan",
    "name": "Munir Hasan",
    "photo": "https://drive.google.com/thumbnail?id=1hpsFRz85BRz2TTttxCzVxtbiQhn4I_I7&sz=w1000",
    "avatarSeed": 1,
    "maskedPhone": null,
    "institution": "Society for the Popularization of Science, Bangladesh (SPSB)",
    "department": null,
    "isOrganization": true,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2026,
        "role": "President, SPSB",
        "group": "coordinators"
      },
      {
        "year": 2025,
        "role": "President, SPSB",
        "group": "coordinators"
      },
      {
        "year": 2024,
        "role": "President, SPSB",
        "group": "coordinators"
      },
      {
        "year": 2023,
        "role": "President, SPSB",
        "group": "coordinators"
      },
      {
        "year": 2022,
        "role": "President, SPSB",
        "group": "coordinators"
      },
      {
        "year": 2021,
        "role": "President, SPSB",
        "group": "coordinators"
      },
      {
        "year": 2020,
        "role": "President, SPSB",
        "group": "coordinators"
      },
      {
        "year": 2019,
        "role": "President, SPSB",
        "group": "coordinators"
      },
      {
        "year": 2018,
        "role": "President, SPSB",
        "group": "coordinators"
      },
      {
        "year": 2017,
        "role": "President, SPSB",
        "group": "coordinators"
      },
      {
        "year": 2016,
        "role": "President, SPSB",
        "group": "coordinators"
      },
      {
        "year": 2015,
        "role": "President, SPSB",
        "group": "coordinators"
      }
    ]
  },
  {
    "id": "lead-farseem",
    "name": "Farseem Mannan Mohammady",
    "photo": "https://drive.google.com/thumbnail?id=1S2A6zpfgZsz4YgytPqocO2jwJ8GE6FyU&sz=w1000",
    "avatarSeed": 2,
    "maskedPhone": null,
    "institution": "Society for the Popularization of Science, Bangladesh (SPSB)",
    "department": null,
    "isOrganization": true,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2026,
        "role": "General Secretary, SPSB and Country Coordinator, IJSO",
        "group": "coordinators"
      },
      {
        "year": 2025,
        "role": "General Secretary, SPSB and Country Coordinator, IJSO",
        "group": "coordinators"
      },
      {
        "year": 2024,
        "role": "General Secretary, SPSB and Country Coordinator, IJSO",
        "group": "coordinators"
      },
      {
        "year": 2023,
        "role": "General Secretary, SPSB and Country Coordinator, IJSO",
        "group": "coordinators"
      },
      {
        "year": 2022,
        "role": "General Secretary, SPSB and Country Coordinator, IJSO",
        "group": "coordinators"
      },
      {
        "year": 2021,
        "role": "General Secretary, SPSB and Country Coordinator, IJSO",
        "group": "coordinators"
      },
      {
        "year": 2020,
        "role": "General Secretary, SPSB and Country Coordinator, IJSO",
        "group": "coordinators"
      },
      {
        "year": 2019,
        "role": "General Secretary, SPSB and Country Coordinator, IJSO",
        "group": "coordinators"
      },
      {
        "year": 2018,
        "role": "General Secretary, SPSB and Country Coordinator, IJSO",
        "group": "coordinators"
      },
      {
        "year": 2017,
        "role": "General Secretary, SPSB and Country Coordinator, IJSO",
        "group": "coordinators"
      },
      {
        "year": 2016,
        "role": "General Secretary, SPSB and Country Coordinator, IJSO",
        "group": "coordinators"
      },
      {
        "year": 2015,
        "role": "General Secretary, SPSB and Country Coordinator, IJSO",
        "group": "coordinators"
      }
    ]
  },
  {
    "id": "lead-mahmud-mim",
    "name": "Mahmud Mim",
    "photo": "https://drive.google.com/thumbnail?id=1VgFnKLnKcc3zwdM3-jhAAi0EYE-qfE3Y&sz=w1000",
    "avatarSeed": 3,
    "maskedPhone": "01670204***",
    "institution": "Society for the Popularization of Science, Bangladesh (SPSB)",
    "department": null,
    "isOrganization": true,
    "email": "mahmudmim9@gmail.com",
    "location": null,
    "history": [
      {
        "year": 2026,
        "role": "Advisor, SPSB",
        "group": "core_team"
      },
      {
        "year": 2025,
        "role": "Advisor, SPSB",
        "group": "core_team"
      },
      {
        "year": 2024,
        "role": "Coordinator",
        "group": "coordinators"
      },
      {
        "year": 2023,
        "role": "Coordinator",
        "group": "coordinators"
      },
      {
        "year": 2022,
        "role": "Coordinator",
        "group": "coordinators"
      },
      {
        "year": 2021,
        "role": "Coordinator",
        "group": "coordinators"
      },
      {
        "year": 2020,
        "role": "Coordinator",
        "group": "coordinators"
      },
      {
        "year": 2019,
        "role": "Coordinator",
        "group": "coordinators"
      },
      {
        "year": 2018,
        "role": "Coordinator",
        "group": "coordinators"
      },
      {
        "year": 2017,
        "role": "Coordinator",
        "group": "coordinators"
      },
      {
        "year": 2016,
        "role": "Coordinator",
        "group": "coordinators"
      },
      {
        "year": 2015,
        "role": "Coordinator",
        "group": "coordinators"
      }
    ]
  },
  {
    "id": "lead-rezaul",
    "name": "Rezaul Islam",
    "photo": "https://drive.google.com/thumbnail?id=1L1-eMdeJmwQoe41yvPznqJ0IfYQ4FtAS&sz=w1000",
    "avatarSeed": 4,
    "maskedPhone": "01575010***",
    "institution": "Green University of Bangladesh",
    "department": null,
    "isOrganization": false,
    "email": "rezaul.islam@bdosn.org",
    "location": null,
    "history": [
      {
        "year": 2026,
        "role": "Program Officer at SPSB and Coordinator BdJSO",
        "group": "coordinators"
      },
      {
        "year": 2025,
        "role": "Program Officer and Coordinator",
        "group": "coordinators"
      },
      {
        "year": 2024,
        "role": "Organizing Secretary and SPSB Program Executive",
        "group": "core_team"
      },
      {
        "year": 2023,
        "role": "Organizing Secretary and SPSB Program Executive",
        "group": "core_team"
      },
      {
        "year": 2022,
        "role": "Organizing Secretary and SPSB Program Executive",
        "group": "core_team"
      },
      {
        "year": 2021,
        "role": "Organizing Secretary and SPSB Program Executive",
        "group": "core_team"
      },
      {
        "year": 2020,
        "role": "Organizing Secretary and SPSB Program Executive",
        "group": "core_team"
      },
      {
        "year": 2019,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-2",
    "name": "A B I Abdullah",
    "photo": null,
    "avatarSeed": 6,
    "maskedPhone": "01641605***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-3",
    "name": "Burhan Uddin Shuvro",
    "photo": null,
    "avatarSeed": 7,
    "maskedPhone": "01756462***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-4",
    "name": "Jakia Sultana",
    "photo": null,
    "avatarSeed": 8,
    "maskedPhone": "01868258***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-5",
    "name": "Jannatul Mawya",
    "photo": null,
    "avatarSeed": 9,
    "maskedPhone": "01324136***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-6",
    "name": "Jobaer islam",
    "photo": null,
    "avatarSeed": 10,
    "maskedPhone": "01743213***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-7",
    "name": "Junaid Jain",
    "photo": null,
    "avatarSeed": 11,
    "maskedPhone": "01904482***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-8",
    "name": "Khandoker Naeemul Haque",
    "photo": null,
    "avatarSeed": 12,
    "maskedPhone": "01971254***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-9",
    "name": "Mansura Akter Eva",
    "photo": null,
    "avatarSeed": 13,
    "maskedPhone": "01969100***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-10",
    "name": "Mayisha Mustarin",
    "photo": null,
    "avatarSeed": 14,
    "maskedPhone": "01319230***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-11",
    "name": "Md Munam Shahriar Sabir",
    "photo": null,
    "avatarSeed": 15,
    "maskedPhone": "01731514***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2022,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-12",
    "name": "Md Naim",
    "photo": null,
    "avatarSeed": 16,
    "maskedPhone": "015217025***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-13",
    "name": "Md Rasel Islam",
    "photo": null,
    "avatarSeed": 17,
    "maskedPhone": "01306512***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-14",
    "name": "Md Riaj Sheikh",
    "photo": "https://drive.google.com/thumbnail?id=1Iy_ycc7TNWY8ePNEUjBwzXzWK0wP0AJy&sz=w1000",
    "avatarSeed": 18,
    "maskedPhone": "01799396***",
    "institution": "Government Bangla College",
    "department": "Physics",
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2025,
        "role": "Core Team",
        "group": "core_team"
      },
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-15",
    "name": "Md Shairf Mia",
    "photo": null,
    "avatarSeed": 19,
    "maskedPhone": "01703216***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-16",
    "name": "Md. Abu Syed",
    "photo": "https://drive.google.com/thumbnail?id=1rPmAdcj_ZzaRJUVKaQihIMjNqTWlMZMR&sz=w1000",
    "avatarSeed": 20,
    "maskedPhone": "01601100***",
    "institution": "Bangladesh University of Business and Technology",
    "department": "Electrical and Electronic Engineering",
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2023,
        "role": "Core Team",
        "group": "core_team"
      },
      {
        "year": 2022,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-17",
    "name": "Md. Ariful Islam",
    "photo": "https://drive.google.com/thumbnail?id=1FoFiWpHdYOvF4pfbvyhL2gIIT-pVN5vj&sz=w1000",
    "avatarSeed": 21,
    "maskedPhone": "01585302***",
    "institution": "Government Bangla College",
    "department": "Physics",
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2025,
        "role": "Core Team",
        "group": "core_team"
      },
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-18",
    "name": "Md. Farhan Shahriar",
    "photo": null,
    "avatarSeed": 22,
    "maskedPhone": "01518972***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-19",
    "name": "Md. Fauzul Kabir Sakib",
    "photo": null,
    "avatarSeed": 23,
    "maskedPhone": "01568833***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-20",
    "name": "Md. Mainul Hoque",
    "photo": null,
    "avatarSeed": 24,
    "maskedPhone": "01630283***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-21",
    "name": "Md. Mamun Hosen",
    "photo": null,
    "avatarSeed": 25,
    "maskedPhone": "01864627***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-22",
    "name": "Md. Redwan Haque Rafid",
    "photo": null,
    "avatarSeed": 26,
    "maskedPhone": "01537294***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-23",
    "name": "Sharif Hossain",
    "photo": null,
    "avatarSeed": 27,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-24",
    "name": "Md.Faizer Islam",
    "photo": "https://drive.google.com/thumbnail?id=13LIjPPMiwAFEKnuONt6bju7aP_bAOTFt&sz=w1000",
    "avatarSeed": 28,
    "maskedPhone": "01572100***",
    "institution": "Bangladesh University of Business and Technology",
    "department": "Computer Science and Engineering",
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2023,
        "role": "Core Team",
        "group": "core_team"
      },
      {
        "year": 2022,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-25",
    "name": "Misbahur Rahman",
    "photo": null,
    "avatarSeed": 29,
    "maskedPhone": "01675505***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-26",
    "name": "Mohammad Maksudur Rahman Mahi",
    "photo": null,
    "avatarSeed": 30,
    "maskedPhone": "01703094***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2022,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-27",
    "name": "Mst. Jannatul Ferdousi",
    "photo": null,
    "avatarSeed": 31,
    "maskedPhone": "01881092***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-28",
    "name": "Naima Alam Hira",
    "photo": null,
    "avatarSeed": 32,
    "maskedPhone": "01616684***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-29",
    "name": "Name",
    "photo": null,
    "avatarSeed": 33,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-30",
    "name": "Nazmus Saadat",
    "photo": null,
    "avatarSeed": 34,
    "maskedPhone": "01791578***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-31",
    "name": "Nishat Tasneem Deeva",
    "photo": null,
    "avatarSeed": 35,
    "maskedPhone": "01920774***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-32",
    "name": "Prathama Chakma",
    "photo": null,
    "avatarSeed": 36,
    "maskedPhone": "01878812***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-33",
    "name": "S. M. Bakibillah",
    "photo": null,
    "avatarSeed": 37,
    "maskedPhone": "01521564***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-34",
    "name": "S.M. Tanvir Hasan Siam",
    "photo": null,
    "avatarSeed": 38,
    "maskedPhone": "01791164***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2022,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-35",
    "name": "Sabbir Ahmed",
    "photo": null,
    "avatarSeed": 39,
    "maskedPhone": "01767552***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-36",
    "name": "Samia Anjum Likhi",
    "photo": null,
    "avatarSeed": 40,
    "maskedPhone": "01608056***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-37",
    "name": "Sayem Sadat",
    "photo": null,
    "avatarSeed": 41,
    "maskedPhone": "01319114***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-38",
    "name": "Shafayat Jamil",
    "photo": null,
    "avatarSeed": 42,
    "maskedPhone": "01767724***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-39",
    "name": "Shah Md. Ahnaf Haseen",
    "photo": null,
    "avatarSeed": 43,
    "maskedPhone": null,
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-41",
    "name": "Shakira Mustahid",
    "photo": null,
    "avatarSeed": 45,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-42",
    "name": "Shaleha Mukul",
    "photo": null,
    "avatarSeed": 46,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-43",
    "name": "Shawonto Basak",
    "photo": null,
    "avatarSeed": 47,
    "maskedPhone": "01633671***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-44",
    "name": "Syed Zuhair Hossain",
    "photo": null,
    "avatarSeed": 48,
    "maskedPhone": "01756843***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-45",
    "name": "Tahmina Akter Taiba",
    "photo": null,
    "avatarSeed": 49,
    "maskedPhone": "01890076***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-46",
    "name": "TANJILOUR SIAM",
    "photo": null,
    "avatarSeed": 50,
    "maskedPhone": "01857841***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-48",
    "name": "TAQWA BINTAY KARIM NIHA",
    "photo": null,
    "avatarSeed": 52,
    "maskedPhone": "01719339***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-49",
    "name": "Tashrifa Mafroha",
    "photo": null,
    "avatarSeed": 53,
    "maskedPhone": "01810126***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-50",
    "name": "Tasnia Tabassum Farha",
    "photo": null,
    "avatarSeed": 54,
    "maskedPhone": "01750364***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-51",
    "name": "Tasnim Sultana",
    "photo": "https://drive.google.com/thumbnail?id=1I51P5loWo3Rf7vEQJiOvn72Zpjv-GN10&sz=w1000",
    "avatarSeed": 55,
    "maskedPhone": "01516064***",
    "institution": "SPSB University",
    "department": "Information Science and Library Management",
    "isOrganization": false,
    "email": "tasnim7823@gmail.com",
    "location": "Dhaka (Permanent: Faridpur)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-52",
    "name": "Tasnimul Hassan Oishorjo",
    "photo": null,
    "avatarSeed": 56,
    "maskedPhone": "01851478***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-53",
    "name": "Towhid Ullah Showrab",
    "photo": "https://drive.google.com/thumbnail?id=1bLn4nCUm41YGNzda9t_abrQCccr1JjpY&sz=w1000",
    "avatarSeed": 57,
    "maskedPhone": "01631363***",
    "institution": "Dhaka International University",
    "department": "Computer Science and Engineering",
    "isOrganization": false,
    "email": "tawhidkhan0220@gmail.com",
    "location": "Mohammadpur (Permanent: Barishal)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2025,
        "role": "Core Team",
        "group": "core_team"
      },
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-54",
    "name": "Umme Farhana",
    "photo": null,
    "avatarSeed": 58,
    "maskedPhone": "01755164***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-55",
    "name": "Sheikh Tariful Islam",
    "photo": null,
    "avatarSeed": 59,
    "maskedPhone": null,
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-57",
    "name": "musfiqur rahman preo",
    "photo": null,
    "avatarSeed": 61,
    "maskedPhone": "017980747***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2022,
        "role": "Core Team",
        "group": "core_team"
      }
    ]
  },
  {
    "id": "vol2023-58",
    "name": "Farzana Akter Lima",
    "photo": "https://drive.google.com/thumbnail?id=13qbGz8DlOXe0zkajBYIzyFlBjCafxMFf&sz=w1000",
    "avatarSeed": 62,
    "maskedPhone": "01837313***",
    "institution": "Institute of Science and Technology",
    "department": "Computer Science and Engineering",
    "isOrganization": false,
    "email": "farzanaakterlima323@gmail.com",
    "location": "Dhaka (Permanent: Chandpur)",
    "history": [
      {
        "year": 2026,
        "role": "Core Team",
        "group": "core_team"
      },
      {
        "year": 2025,
        "role": "Core Team",
        "group": "core_team"
      },
      {
        "year": 2023,
        "role": "Core Team",
        "group": "core_team"
      }
    ]
  },
  {
    "id": "vol2023-59",
    "name": "Lamisa Manha",
    "photo": null,
    "avatarSeed": 63,
    "maskedPhone": null,
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-60",
    "name": "Labiba farazi sara",
    "photo": null,
    "avatarSeed": 64,
    "maskedPhone": null,
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-61",
    "name": "nilita  Mustahid  Shakira",
    "photo": null,
    "avatarSeed": 65,
    "maskedPhone": null,
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-62",
    "name": "Md. Sharif Hossain Shakib",
    "photo": null,
    "avatarSeed": 66,
    "maskedPhone": "01949277***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2023-63",
    "name": "Abidur rahman",
    "photo": null,
    "avatarSeed": 67,
    "maskedPhone": "01724251***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2022,
        "role": "Core Team",
        "group": "core_team"
      }
    ]
  },
  {
    "id": "vol2023-64",
    "name": "anik kumar shaha",
    "photo": null,
    "avatarSeed": 68,
    "maskedPhone": null,
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-1",
    "name": "Mehraz Khandakar",
    "photo": "https://drive.google.com/thumbnail?id=1eTk5q9zwi4QwvsVXKc4tkiaEebu5ZdQz&sz=w1000",
    "avatarSeed": 69,
    "maskedPhone": "1618882***",
    "institution": "Green University",
    "department": "Computer Science and Engineering",
    "isOrganization": false,
    "email": "mehrazkhandakar@gmail.com",
    "location": "Mirpur-1",
    "history": [
      {
        "year": 2026,
        "role": "Core Team",
        "group": "core_team"
      },
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-2",
    "name": "Md. Adil Hossen",
    "photo": "https://drive.google.com/thumbnail?id=100Xbr7uxgIGtxSDAEnDirAFMD7FLJmM3&sz=w1000",
    "avatarSeed": 70,
    "maskedPhone": "01850004***",
    "institution": "Green University",
    "department": "Software Engineering",
    "isOrganization": false,
    "email": "adilhossen106@gmail.com",
    "location": "Mirpur 1 (Permanent: Barishal)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-3",
    "name": "Md Riad Hossain",
    "photo": null,
    "avatarSeed": 71,
    "maskedPhone": "01986362***",
    "institution": "Sheikh Burhanuddin Post Graduate College",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-4",
    "name": "Md Rezaul Islam Rony",
    "photo": null,
    "avatarSeed": 72,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-5",
    "name": "Zadira E Zannat",
    "photo": null,
    "avatarSeed": 73,
    "maskedPhone": "01712923***",
    "institution": "University of Dhaka",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-6",
    "name": "Rafiul Hoque",
    "photo": null,
    "avatarSeed": 74,
    "maskedPhone": "01712075***",
    "institution": "Green University of Bangladesh",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-7",
    "name": "Md. Raiyan Bepari",
    "photo": "https://drive.google.com/thumbnail?id=1ckvppbOw0YwY4-VaR7dng9U9hqTc40zp&sz=w1000",
    "avatarSeed": 75,
    "maskedPhone": "01793527***",
    "institution": "Govt. Titumir College",
    "department": "Physics",
    "isOrganization": false,
    "email": "bepariraiyan672@gmail.com",
    "location": "Chottogram (Permanent: Sirajganj)",
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-8",
    "name": "Taj Islam",
    "photo": null,
    "avatarSeed": 76,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-9",
    "name": "Kamrun Nahar Daisy",
    "photo": null,
    "avatarSeed": 77,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-10",
    "name": "Yasin Arafat Shikder",
    "photo": null,
    "avatarSeed": 78,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-11",
    "name": "Utsab Sarker",
    "photo": "https://drive.google.com/thumbnail?id=1EFwcpvJvIjMkqDNMG5nTPupghBy7UGaH&sz=w1000",
    "avatarSeed": 79,
    "maskedPhone": "01745668***",
    "institution": "New Govt Degree College",
    "department": "Accounting",
    "isOrganization": false,
    "email": "us.arup100@gmail.com",
    "location": "Rajshahi",
    "history": [
      {
        "year": 2026,
        "role": "Core Team",
        "group": "core_team"
      },
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-12",
    "name": "Kazi Shaib Elahe Rudro",
    "photo": null,
    "avatarSeed": 80,
    "maskedPhone": "01708114***",
    "institution": "Green University of Bangladesh",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-13",
    "name": "Md Sameul Hasan",
    "photo": null,
    "avatarSeed": 81,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-14",
    "name": "Saad Ul Alam",
    "photo": null,
    "avatarSeed": 82,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-15",
    "name": "Mahashweta Chowdhury",
    "photo": null,
    "avatarSeed": 83,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-16",
    "name": "Saiful Islam Ead",
    "photo": null,
    "avatarSeed": 84,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-17",
    "name": "Farzana Akter Jaseya",
    "photo": null,
    "avatarSeed": 85,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-18",
    "name": "Jannatul Fatema",
    "photo": null,
    "avatarSeed": 86,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-19",
    "name": "Morsheda Akter Mim",
    "photo": null,
    "avatarSeed": 87,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Core Team",
        "group": "core_team"
      },
      {
        "year": 2024,
        "role": "Organizing Secretary",
        "group": "core_team"
      }
    ]
  },
  {
    "id": "vol2025-20",
    "name": "Ovejan Paul",
    "photo": null,
    "avatarSeed": 88,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-21",
    "name": "Mim naz Rahman",
    "photo": null,
    "avatarSeed": 89,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-22",
    "name": "Abid Hossain",
    "photo": "https://drive.google.com/thumbnail?id=1SLZ3CWjUr8ty68E8JDQk9AqDhuR3KcZH&sz=w1000",
    "avatarSeed": 90,
    "maskedPhone": "01760028***",
    "institution": "University of Dhaka",
    "department": "Applied Mathematics",
    "isOrganization": false,
    "email": "abid.hossainsadat@gmail.com",
    "location": "Dhanmondi (Permanent: Barishal)",
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-23",
    "name": "Ariba Jahin Punnya",
    "photo": "https://drive.google.com/thumbnail?id=1jxpSv9ZwZzxSYNPcLF0v8fi-m5UEm634&sz=w1000",
    "avatarSeed": 91,
    "maskedPhone": "01738173***",
    "institution": "Shaheed Suhrawardy Medical College",
    "department": "MBBS",
    "isOrganization": false,
    "email": "aribajahinpunnya2222@gmail.com",
    "location": "ShSMC (Permanent: Rangpur)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-24",
    "name": "Md Azmaeen Adib",
    "photo": null,
    "avatarSeed": 92,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-25",
    "name": "Fayez Ahmad",
    "photo": null,
    "avatarSeed": 93,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-26",
    "name": "Sabil Islam",
    "photo": null,
    "avatarSeed": 94,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-27",
    "name": "Nafis Noor Taseen",
    "photo": null,
    "avatarSeed": 95,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-28",
    "name": "Fatema Tuz Zahura",
    "photo": null,
    "avatarSeed": 96,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-30",
    "name": "MD Real Khan Munna",
    "photo": null,
    "avatarSeed": 97,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-31",
    "name": "Lamisa Manha Aditee",
    "photo": null,
    "avatarSeed": 98,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-32",
    "name": "Suvasish Halder",
    "photo": null,
    "avatarSeed": 99,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-33",
    "name": "Tasnuva Tabassum",
    "photo": null,
    "avatarSeed": 100,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-34",
    "name": "Sheikh Adib Tazwar",
    "photo": null,
    "avatarSeed": 101,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-35",
    "name": "Parag Kumar Kabiraj",
    "photo": null,
    "avatarSeed": 102,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-38",
    "name": "Sabikun Nahar Shompa",
    "photo": "https://drive.google.com/thumbnail?id=15bv7Of4tZY96KvnhAg4LMa9uk9k3KAsb&sz=w1000",
    "avatarSeed": 103,
    "maskedPhone": "01329318***",
    "institution": "Tejgaon Mohila College",
    "department": null,
    "isOrganization": false,
    "email": "sabikun.nahar@bdosn.org",
    "location": null,
    "history": [
      {
        "year": 2026,
        "role": "Core Team",
        "group": "core_team"
      },
      {
        "year": 2025,
        "role": "Core Team",
        "group": "core_team"
      },
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2022,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-39",
    "name": "MD. Mamun Hossen",
    "photo": null,
    "avatarSeed": 104,
    "maskedPhone": "01571458***",
    "institution": "Gov't Bangla College",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-40",
    "name": "Tanzim Hossain Oyshi",
    "photo": null,
    "avatarSeed": 105,
    "maskedPhone": "01754390***",
    "institution": "SPSB University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2023,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2022,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-41",
    "name": "Swakhar Biswas",
    "photo": "https://drive.google.com/thumbnail?id=1FJvTRpneNIREq2SbjXAYs7nBxh0I_vjr&sz=w1000",
    "avatarSeed": 106,
    "maskedPhone": "01964617***",
    "institution": "Daffodil International University",
    "department": "Electrical and Electronic Engineering",
    "isOrganization": false,
    "email": "swakhar2003@gmail.com",
    "location": "Mohammedpur (Permanent: Rajbari)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2025,
        "role": "Core Team",
        "group": "core_team"
      }
    ]
  },
  {
    "id": "vol2025-42",
    "name": "MD. Eyasin Arafat",
    "photo": "https://drive.google.com/thumbnail?id=1hlzvitV8fpwm1mm8yy-mrSV5KcqGHAMs&sz=w1000",
    "avatarSeed": 107,
    "maskedPhone": "01575663***",
    "institution": "National University",
    "department": "Anthropology",
    "isOrganization": false,
    "email": "mdeyasinarafatrafi@gmail.com",
    "location": "Dhaka (Permanent: Patuakhali)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-43",
    "name": "Niaz Mahmud",
    "photo": "https://drive.google.com/thumbnail?id=1Rmo1jPHjCUYdHxLcnbdNMM5_dVLWeoBh&sz=w1000",
    "avatarSeed": 108,
    "maskedPhone": "01711904***",
    "institution": "Green University Bangladesh",
    "department": "Computer Science and Engineering",
    "isOrganization": false,
    "email": "https.niazmahmud@gmail.com",
    "location": "Mirpur 14 (Permanent: Pirojpur)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-44",
    "name": "Sumaiya Nishe",
    "photo": "https://drive.google.com/thumbnail?id=1qmwCTcZK8ijYPNy4OyaaphaaiwF3qxS6&sz=w1000",
    "avatarSeed": 109,
    "maskedPhone": "01537022***",
    "institution": "City University, Bangladesh",
    "department": "Agriculture",
    "isOrganization": false,
    "email": "sumaiyanishe65@gmail.com",
    "location": "Dhaka",
    "history": [
      {
        "year": 2026,
        "role": "Core Team",
        "group": "core_team"
      },
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-45",
    "name": "Mahathir Mohammad",
    "photo": null,
    "avatarSeed": 110,
    "maskedPhone": "01752540***",
    "institution": "Military Institute of Science and Technology",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-46",
    "name": "Shotabdi Roy",
    "photo": null,
    "avatarSeed": 111,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-47",
    "name": "Famida Faiza Trivy",
    "photo": null,
    "avatarSeed": 112,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-48",
    "name": "Iftisham Hossain Sajjil",
    "photo": null,
    "avatarSeed": 113,
    "maskedPhone": "01648437***",
    "institution": "North South University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-51",
    "name": "Nazmul Hossain",
    "photo": "https://drive.google.com/thumbnail?id=1F8a6hzA45egpk91kNMn0WRgHjr1JYY8v&sz=w1000",
    "avatarSeed": 114,
    "maskedPhone": "01685768***",
    "institution": "Southeast University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2026,
        "role": "Core Team",
        "group": "core_team"
      },
      {
        "year": 2025,
        "role": "Core Team",
        "group": "core_team"
      }
    ]
  },
  {
    "id": "vol2025-52",
    "name": "Shariar Parvez Shaon",
    "photo": "https://drive.google.com/thumbnail?id=1UmAgos9wRj_DcuoiewhHi-E7-OmoU1LB&sz=w1000",
    "avatarSeed": 115,
    "maskedPhone": "01878855***",
    "institution": "Daffodil International University",
    "department": null,
    "isOrganization": false,
    "email": "shahriar.parvez@bdosn.org",
    "location": null,
    "history": [
      {
        "year": 2026,
        "role": "Core Team",
        "group": "core_team"
      },
      {
        "year": 2025,
        "role": "Core Team",
        "group": "core_team"
      },
      {
        "year": 2023,
        "role": "Core Team",
        "group": "core_team"
      }
    ]
  },
  {
    "id": "vol2025-53",
    "name": "Mosaraf Hossain Tipu",
    "photo": null,
    "avatarSeed": 116,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-54",
    "name": "Sakib Nesar Ratul",
    "photo": null,
    "avatarSeed": 117,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-55",
    "name": "Shakhira Aforoz Deepa",
    "photo": null,
    "avatarSeed": 118,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-56",
    "name": "Narayan Chakroborty",
    "photo": null,
    "avatarSeed": 119,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-57",
    "name": "Maherul Azam",
    "photo": null,
    "avatarSeed": 120,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-58",
    "name": "Rezaul Islam",
    "photo": null,
    "avatarSeed": 121,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-59",
    "name": "Ayub Sarker",
    "photo": null,
    "avatarSeed": 122,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-60",
    "name": "Nasir Khan Saikat",
    "photo": null,
    "avatarSeed": 123,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-61",
    "name": "Promi Nahid",
    "photo": null,
    "avatarSeed": 124,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-63",
    "name": "MD Maksudur Rahman Mahi",
    "photo": "https://drive.google.com/thumbnail?id=13qbGz8DlOXe0zkajBYIzyFlBjCafxMFf&sz=w1000",
    "avatarSeed": 125,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-65",
    "name": "Prottasha Das Arthi",
    "photo": "https://drive.google.com/thumbnail?id=1FvkIBqi28Y-v7gs1dqsx4ORTyFCngQDT&sz=w1000",
    "avatarSeed": 126,
    "maskedPhone": "01634513***",
    "institution": "Bangladesh Agricultural University",
    "department": "ETE",
    "isOrganization": false,
    "email": "ahnafa420@gmail.com",
    "location": "CUET (Permanent: Cumilla)",
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-66",
    "name": "Sanjida Islam",
    "photo": null,
    "avatarSeed": 127,
    "maskedPhone": "01996573***",
    "institution": "Dhaka University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-67",
    "name": "Zunaida Arjumand Jacqueline",
    "photo": null,
    "avatarSeed": 128,
    "maskedPhone": "01716450***",
    "institution": "University of Rajshahi",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-68",
    "name": "Krittika Roy",
    "photo": null,
    "avatarSeed": 129,
    "maskedPhone": "01753594***",
    "institution": "East West University",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-69",
    "name": "Md. Nadim Mostofa",
    "photo": null,
    "avatarSeed": 130,
    "maskedPhone": "01799279***",
    "institution": "Green University of Bangladesh",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-70",
    "name": "MD. Moyem Ahmed",
    "photo": "https://drive.google.com/thumbnail?id=1NyAdbJUzQRrqAu0Ix3MgvJARkMBYWx9V&sz=w1000",
    "avatarSeed": 131,
    "maskedPhone": "01778881***",
    "institution": "Jagannath University, Dhaka",
    "department": "Genetic Engineering and Biotechnology",
    "isOrganization": false,
    "email": "moyemahmed2002@gmail.com",
    "location": "Dhaka (Permanent: Natore)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025-71",
    "name": "Md. Kayes Uddin",
    "photo": "https://drive.google.com/thumbnail?id=1NyAdbJUzQRrqAu0Ix3MgvJARkMBYWx9V&sz=w1000",
    "avatarSeed": 132,
    "maskedPhone": "01312192***",
    "institution": "Green University of Bangladesh",
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-1",
    "name": "Sazzad Rupok",
    "photo": null,
    "avatarSeed": 133,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-2",
    "name": "Ariba Zahin Punno",
    "photo": null,
    "avatarSeed": 134,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-3",
    "name": "Swadhin Roy Sunny",
    "photo": null,
    "avatarSeed": 135,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-4",
    "name": "Md. Shahamat Hasan",
    "photo": null,
    "avatarSeed": 136,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-5",
    "name": "Sadika Akter Sonali",
    "photo": null,
    "avatarSeed": 137,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-6",
    "name": "Owrab Azad",
    "photo": null,
    "avatarSeed": 138,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-7",
    "name": "Md. Rafiquzzaman",
    "photo": null,
    "avatarSeed": 139,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-8",
    "name": "Efran Nasrin Prity",
    "photo": "https://drive.google.com/thumbnail?id=1e8LOgpdfvRc_1kQYZwvY9qOjP7YPgp5A&sz=w1000",
    "avatarSeed": 140,
    "maskedPhone": "01777355***",
    "institution": "Rajshahi University",
    "department": "Political Science",
    "isOrganization": false,
    "email": "efrannasrinprity411@gmail.com",
    "location": "Rajshahi",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-9",
    "name": "Nazia Janniat Mim",
    "photo": null,
    "avatarSeed": 141,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-10",
    "name": "Md. Waliul Islam Noor",
    "photo": null,
    "avatarSeed": 142,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-11",
    "name": "Mou Rani Saha",
    "photo": null,
    "avatarSeed": 143,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-12",
    "name": "Israt Jahan Nuri",
    "photo": "https://drive.google.com/thumbnail?id=1TN_OY6h_N23SsPEWO52j5aAo4olP5KZL&sz=w1000",
    "avatarSeed": 144,
    "maskedPhone": "01831543***",
    "institution": "Rajshahi Govt. Women's College",
    "department": "Zoology",
    "isOrganization": false,
    "email": "isratjahan00003@gmail.com",
    "location": "Rajshahi",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-13",
    "name": "Raima Jahan Ruma",
    "photo": null,
    "avatarSeed": 145,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-14",
    "name": "Zarin Anjum Nilima",
    "photo": null,
    "avatarSeed": 146,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-15",
    "name": "Humaira Tafannun Torsha",
    "photo": "https://drive.google.com/thumbnail?id=1Vfn6aSaCt8TdgJ19T7c5ceXB9oyptotz&sz=w1000",
    "avatarSeed": 147,
    "maskedPhone": "01832781***",
    "institution": "Rajshahi Govt. Women's College",
    "department": "Zoology",
    "isOrganization": false,
    "email": "humairatafannum63@gmail.com",
    "location": "Rajshahi Beldarpara Mor (Permanent: Rajshahi)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-16",
    "name": "Jawad Al Shameen",
    "photo": null,
    "avatarSeed": 148,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-17",
    "name": "Tahmina Akhtar",
    "photo": "https://drive.google.com/thumbnail?id=1Zq9RI94U1nnRsCSfdJaeYg8OoamWJ1_S&sz=w1000",
    "avatarSeed": 149,
    "maskedPhone": "01715209***",
    "institution": "University of Rajshahi",
    "department": "Ceramics and Sculpture",
    "isOrganization": false,
    "email": "tahminaakhtar1112@gmail.com",
    "location": "Rajshahi",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      },
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-18",
    "name": "Md. Tanvirul Islam",
    "photo": null,
    "avatarSeed": 150,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-19",
    "name": "Sumaiya Islam",
    "photo": null,
    "avatarSeed": 151,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-20",
    "name": "Abdur Rahman",
    "photo": null,
    "avatarSeed": 152,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-21",
    "name": "Kazi Himel",
    "photo": null,
    "avatarSeed": 153,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-22",
    "name": "Farhan Islam Tanmoy",
    "photo": null,
    "avatarSeed": 154,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-23",
    "name": "Nishat Tasnim Vibha",
    "photo": null,
    "avatarSeed": 155,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-24",
    "name": "Md. Asif Imtiaz",
    "photo": null,
    "avatarSeed": 156,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-25",
    "name": "Farhan Mushfiq",
    "photo": null,
    "avatarSeed": 157,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-26",
    "name": "S. A. Maya",
    "photo": null,
    "avatarSeed": 158,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-27",
    "name": "S. M. Shahin Shiraz",
    "photo": null,
    "avatarSeed": 159,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-28",
    "name": "Meharab Hossain Shipu",
    "photo": null,
    "avatarSeed": 160,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-29",
    "name": "Sompod",
    "photo": null,
    "avatarSeed": 161,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-30",
    "name": "Zubayer Hasan Shoykot",
    "photo": null,
    "avatarSeed": 162,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-31",
    "name": "Manju Islam",
    "photo": null,
    "avatarSeed": 163,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-32",
    "name": "Md. Rafiqul Islam Junior",
    "photo": null,
    "avatarSeed": 164,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-33",
    "name": "Salman Hossain",
    "photo": null,
    "avatarSeed": 165,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-34",
    "name": "Md. Khalilur Rahman",
    "photo": null,
    "avatarSeed": 166,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-35",
    "name": "Naushin",
    "photo": null,
    "avatarSeed": 167,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-36",
    "name": "Md. Nahid Gazi",
    "photo": null,
    "avatarSeed": 168,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-37",
    "name": "Prodipto Paul",
    "photo": null,
    "avatarSeed": 169,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-38",
    "name": "Azizul Haque",
    "photo": null,
    "avatarSeed": 170,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-39",
    "name": "Sumaiya Sobnom",
    "photo": null,
    "avatarSeed": 171,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-40",
    "name": "Abdullah Al Jaber Jaber",
    "photo": null,
    "avatarSeed": 172,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-41",
    "name": "Jannati Islam",
    "photo": null,
    "avatarSeed": 173,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-42",
    "name": "Afika Sultana",
    "photo": null,
    "avatarSeed": 174,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-43",
    "name": "Firoz Nawar Utal",
    "photo": null,
    "avatarSeed": 175,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-44",
    "name": "Sadia Afrin",
    "photo": null,
    "avatarSeed": 176,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-45",
    "name": "Sumaiya Shimu",
    "photo": null,
    "avatarSeed": 177,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-46",
    "name": "Ayman Shihab",
    "photo": null,
    "avatarSeed": 178,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-47",
    "name": "Mehjabin Rahman",
    "photo": null,
    "avatarSeed": 179,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-48",
    "name": "Sheikh Sadi Bin Hafiz",
    "photo": null,
    "avatarSeed": 180,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-49",
    "name": "Shah Bin Ayesha Anha",
    "photo": null,
    "avatarSeed": 181,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-50",
    "name": "Azmir Hasan",
    "photo": null,
    "avatarSeed": 182,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-51",
    "name": "Sabrina Akter Shanta",
    "photo": null,
    "avatarSeed": 183,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-52",
    "name": "Sumaiya Akter Binthiya",
    "photo": null,
    "avatarSeed": 184,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-53",
    "name": "Md Kamrul Islam Shanto",
    "photo": null,
    "avatarSeed": 185,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-54",
    "name": "Abdullah Al Hasan Dipto",
    "photo": null,
    "avatarSeed": 186,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-55",
    "name": "Syeda Iffat Samanta Mou",
    "photo": null,
    "avatarSeed": 187,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-56",
    "name": "Md Muntasir Mamun",
    "photo": null,
    "avatarSeed": 188,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-57",
    "name": "Md Rayhan Mahfuz Rony",
    "photo": null,
    "avatarSeed": 189,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-58",
    "name": "Md Fazle Rabbi",
    "photo": null,
    "avatarSeed": 190,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-59",
    "name": "Goutam Roy",
    "photo": null,
    "avatarSeed": 191,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-60",
    "name": "Nusardifa Mim",
    "photo": null,
    "avatarSeed": 192,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-61",
    "name": "Deepika Sarkar",
    "photo": null,
    "avatarSeed": 193,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-62",
    "name": "Arjun Roy",
    "photo": null,
    "avatarSeed": 194,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-63",
    "name": "Md. Azmain",
    "photo": null,
    "avatarSeed": 195,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-64",
    "name": "Soumitra Barman",
    "photo": null,
    "avatarSeed": 196,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-65",
    "name": "Mainul Islam",
    "photo": null,
    "avatarSeed": 197,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-66",
    "name": "Sree Bhupen Chandra Paul",
    "photo": null,
    "avatarSeed": 198,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-67",
    "name": "Pushpita",
    "photo": null,
    "avatarSeed": 199,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-68",
    "name": "Prasant",
    "photo": null,
    "avatarSeed": 200,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-69",
    "name": "Jahid Hossain Lucid",
    "photo": null,
    "avatarSeed": 201,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-70",
    "name": "Abu Azad Bablu",
    "photo": null,
    "avatarSeed": 202,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-71",
    "name": "Arnab Mazumdar",
    "photo": null,
    "avatarSeed": 203,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-72",
    "name": "Jems",
    "photo": null,
    "avatarSeed": 204,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2025y-73",
    "name": "Baishakhi",
    "photo": null,
    "avatarSeed": 205,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2025,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "core-2022-yousuf",
    "name": "Yousuf Jamil",
    "photo": null,
    "avatarSeed": 206,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2022,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "core-2022-sajidur",
    "name": "Sajidur Rahman Akash",
    "photo": null,
    "avatarSeed": 207,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2022,
        "role": "Core Team",
        "group": "core_team"
      }
    ]
  },
  {
    "id": "vol2022-1",
    "name": "Sandij Ahmed",
    "photo": null,
    "avatarSeed": 208,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2022,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2022-2",
    "name": "Nafis Ahmed",
    "photo": null,
    "avatarSeed": 209,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2022,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2022-3",
    "name": "Md. Shithil Islam",
    "photo": null,
    "avatarSeed": 210,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2022,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2022-4",
    "name": "M. O. B. Jihad",
    "photo": null,
    "avatarSeed": 211,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2022,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "core-2023-anam",
    "name": "Ahmmed Al Zubaer Anam",
    "photo": "https://drive.google.com/thumbnail?id=1R3ztSJib9ULpIdfIAzRoXG9Qe3ICfYJb&sz=w1000",
    "avatarSeed": 212,
    "maskedPhone": null,
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2024,
        "role": "Organizing Secretary",
        "group": "core_team"
      },
      {
        "year": 2023,
        "role": "Core Team",
        "group": "core_team"
      }
    ]
  },
  {
    "id": "vol2026-1",
    "name": "Ratul Krishna Mojumder",
    "photo": "https://drive.google.com/thumbnail?id=16oQ4LdQQ7xxyG66a5nYKS4Kr76PQji7v&sz=w1000",
    "avatarSeed": 213,
    "maskedPhone": "01623519***",
    "institution": "Ahsanullah University of Science and Technology",
    "department": "Electrical and Electronic Engineering",
    "isOrganization": false,
    "email": "ratulkrishna2004@gmail.com",
    "location": "Narayanganj (Permanent: Barishal)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-2",
    "name": "Md Nahiduzzaman",
    "photo": "https://drive.google.com/thumbnail?id=1FX9rlXZLSWCnHYglt2D6rGrSuPyqB13F&sz=w1000",
    "avatarSeed": 214,
    "maskedPhone": "01759585***",
    "institution": "National University",
    "department": "English",
    "isOrganization": false,
    "email": "nafinishat048@gmail.com",
    "location": "Narayanganj (Permanent: Mymensingh)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-3",
    "name": "Mst. Sabrina Shahriar",
    "photo": "https://drive.google.com/thumbnail?id=1fnOFtbMjq4F3Lm1LAzUxv1KpdBYGtQ9j&sz=w1000",
    "avatarSeed": 215,
    "maskedPhone": "01304230***",
    "institution": "Green University",
    "department": "Computer Science and Engineering",
    "isOrganization": false,
    "email": "sabrinashahriar2300@gmail.com",
    "location": "Dhaka (Permanent: Jamalpur)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-5",
    "name": "Abdul Kader",
    "photo": "https://drive.google.com/thumbnail?id=1uTOSiWvI03Qdbwm0ysnvkrUr_ka8Dlua&sz=w1000",
    "avatarSeed": 217,
    "maskedPhone": "01798047***",
    "institution": "Green University",
    "department": "Computer Science and Engineering",
    "isOrganization": false,
    "email": "princek013030@gmail.com",
    "location": "Dhaka demra west hazinagar",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-6",
    "name": "Mubashira Jannat",
    "photo": "https://drive.google.com/thumbnail?id=1Ei7toG89SVIFstFtu7a_z5Sk8zrbcp6b&sz=w1000",
    "avatarSeed": 218,
    "maskedPhone": "01701325***",
    "institution": "ISTT (Institute of Science, Trade and Technology)",
    "department": "ECE",
    "isOrganization": false,
    "email": "mubashirajannat435@gmail.com",
    "location": "Mirpur -13 (Permanent: Savar)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-8",
    "name": "Peuli",
    "photo": "https://drive.google.com/thumbnail?id=1uHmrSIj6LcMEYSgBRdM5qFh6jb5sGfDY&sz=w1000",
    "avatarSeed": 219,
    "maskedPhone": "01920298***",
    "institution": "Dhaka Central University",
    "department": "Physics",
    "isOrganization": false,
    "email": "peulijahan@gmail.com",
    "location": "Mirpur 1 (Permanent: Kishorganj)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-9",
    "name": "A.S.M Daiyan Haider Nafiu",
    "photo": "https://drive.google.com/thumbnail?id=1oStaolK64BkSH2YHUn1vrAK4jjR7dRwo&sz=w1000",
    "avatarSeed": 220,
    "maskedPhone": "01533118***",
    "institution": "ISTT - Institute of Science, Trade and Technology",
    "department": "ECE",
    "isOrganization": false,
    "email": "asmdaiyanhaidernafiu@gmail.com",
    "location": "Mirpur -13 (Permanent: Mymensingh Division)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-10",
    "name": "Hridika Roy Arpita",
    "photo": "https://drive.google.com/thumbnail?id=1QKhemI1BGlfAVO1rNITGt2WiUOsVEEMG&sz=w1000",
    "avatarSeed": 221,
    "maskedPhone": "01764455***",
    "institution": "Tejgaon College",
    "department": "English",
    "isOrganization": false,
    "email": "hridi6244@gmail.com",
    "location": "Dhaka (Permanent: Rangpur)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-11",
    "name": "Shahta Jarab",
    "photo": "https://drive.google.com/thumbnail?id=1wM8XTK0-Vy9Pb7gFuRB7Sjr-D9eLL2-Q&sz=w1000",
    "avatarSeed": 222,
    "maskedPhone": "01916962***",
    "institution": "Green University",
    "department": "Computer Science and Engineering",
    "isOrganization": false,
    "email": "sjmunif@gmail.com",
    "location": "Dhaka",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-12",
    "name": "Ayesha Hossain",
    "photo": "https://drive.google.com/thumbnail?id=1tdJlB6ZIliv3PwdLIWcMdWU9Gv0WRPMe&sz=w1000",
    "avatarSeed": 223,
    "maskedPhone": "01577035***",
    "institution": "Green University",
    "department": "Computer Science and Engineering",
    "isOrganization": false,
    "email": "ayeshahossainbd2@gmail.com",
    "location": "Dhaka",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-13",
    "name": "Md. Nebir Sharowar",
    "photo": "https://drive.google.com/thumbnail?id=1TMMt06ALFSXPwMnwATbKUYjHf7jX-HUu&sz=w1000",
    "avatarSeed": 224,
    "maskedPhone": "01309451***",
    "institution": "Jagannath University",
    "department": "Physics",
    "isOrganization": false,
    "email": "dhrubo0494@gmail.com",
    "location": "Dhaka (Permanent: Thakurgaon)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-14",
    "name": "Oyahidur Rahman",
    "photo": "https://drive.google.com/thumbnail?id=1r9VlH7pg2piEY_Zsv12qQFRkxphQ9umv&sz=w1000",
    "avatarSeed": 225,
    "maskedPhone": "01818145***",
    "institution": "University of Dhaka",
    "department": "Mathematics",
    "isOrganization": false,
    "email": "oyahidurrahmanmohin@gmail.com",
    "location": "Mohammadpur (Permanent: Dhaka)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-15",
    "name": "Afrazur Rahman",
    "photo": "https://drive.google.com/thumbnail?id=13gel4E18dUZcd6zwjNtghYC19Bkx4Nui&sz=w1000",
    "avatarSeed": 226,
    "maskedPhone": "01553085***",
    "institution": "Green University",
    "department": "Artificial Intelligence and Data Science",
    "isOrganization": false,
    "email": "mdmaun066@gmail.com",
    "location": "160/4 Mirpur-1  Dhaka (Permanent: Jhalokathi)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-16",
    "name": "Md. Hasan Mahmud",
    "photo": "https://drive.google.com/thumbnail?id=1frAnf8n2-ArbIKR1dSnJ0z221b4rgPwX&sz=w1000",
    "avatarSeed": 227,
    "maskedPhone": "01893029***",
    "institution": "Chittagong University",
    "department": "Physics",
    "isOrganization": false,
    "email": "sajib.physics.cu@gmail.com",
    "location": "Chittagong",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-17",
    "name": "Lamia Jalal",
    "photo": "https://drive.google.com/thumbnail?id=1nhnU6xCKpmIxv9Z7M3MTs4-X-gXPv_iM&sz=w1000",
    "avatarSeed": 228,
    "maskedPhone": "01741813***",
    "institution": "IUBAT - International University of Business Agriculture and Technology",
    "department": "Agriculture",
    "isOrganization": false,
    "email": "lamiajalal2000@gmail.com",
    "location": "Dhaka (Permanent: As above)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-19",
    "name": "Ibrahim Khalil Ullah",
    "photo": "https://drive.google.com/thumbnail?id=1CyM3FjnfGvzzfZhuvZi3OLZiebpozWhF&sz=w1000",
    "avatarSeed": 230,
    "maskedPhone": "01812040***",
    "institution": "Govt. Titumir College",
    "department": "Economics",
    "isOrganization": false,
    "email": "ikrridoy21@gmail.com",
    "location": "Puran Dhaka (Permanent: Noakhali)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-20",
    "name": "Adesh Barua",
    "photo": "https://drive.google.com/thumbnail?id=1Qr29o7i0q26MoJdMowKuvlhne6kpujlW&sz=w1000",
    "avatarSeed": 231,
    "maskedPhone": "01822891***",
    "institution": "Habibullah Bahar College",
    "department": "Psychology",
    "isOrganization": false,
    "email": "adeshbarua385@gmail.com",
    "location": "Dhaka (Permanent: Chattogram)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-21",
    "name": "Jannatul Firdous",
    "photo": "https://drive.google.com/thumbnail?id=1vlVauz-AnjGun-jMswO86hixB6mg_-11&sz=w1000",
    "avatarSeed": 232,
    "maskedPhone": "01989389***",
    "institution": "Green University",
    "department": "Software Engineering",
    "isOrganization": false,
    "email": "jannatkhanmoon21@gmail.com",
    "location": "Dhaka",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-22",
    "name": "Sukanta Saha",
    "photo": "https://drive.google.com/thumbnail?id=1GrhlwTFFTErKCqXm8xRO46mjYfmOkXTN&sz=w1000",
    "avatarSeed": 233,
    "maskedPhone": "01783211***",
    "institution": "Mohammadpur Kendriya College",
    "department": "Mathematics",
    "isOrganization": false,
    "email": "sukantasaha262@gmail.com",
    "location": "Dhaka (Permanent: Gaibandha)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-23",
    "name": "Mst. Jerin Akter",
    "photo": "https://drive.google.com/thumbnail?id=1z4kS2Cqx3fJc4Z_D_b0qq6HoxTE-62Ws&sz=w1000",
    "avatarSeed": 234,
    "maskedPhone": "01911899***",
    "institution": "Govt. Shahid Suhrawardy College",
    "department": "Soil Science",
    "isOrganization": false,
    "email": "mstjerinakter0@gmail.com",
    "location": "Lalmatia (Permanent: Naogaon)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-25",
    "name": "A. S. M. Soyaeb Reza",
    "photo": "https://drive.google.com/thumbnail?id=1y2BCfQox586wkjM78uhFQBMz6WBzB_dd&sz=w1000",
    "avatarSeed": 236,
    "maskedPhone": "01518948***",
    "institution": "Dhaka University",
    "department": "Robotics and Mechatronics Engineering",
    "isOrganization": false,
    "email": "asmsoyaebreza@gmail.com",
    "location": "Dhaka (Permanent: Rajbari)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-26",
    "name": "Abdullah Al Ahad",
    "photo": "https://drive.google.com/thumbnail?id=19CQo4UZqQcQt8PCmiXdIGD9Rwlic6VNu&sz=w1000",
    "avatarSeed": 237,
    "maskedPhone": "01301213***",
    "institution": "Sir Salimullah Medical College",
    "department": "MBBS",
    "isOrganization": false,
    "email": "abdullahalahad.jpt@gmail.com",
    "location": "Dhaka (Permanent: Joypurhat)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-27",
    "name": "Tasnim Jahan",
    "photo": "https://drive.google.com/thumbnail?id=1ZItbLrlSaFYjNZ6bKV8JKRavhrPtmZRU&sz=w1000",
    "avatarSeed": 238,
    "maskedPhone": "01813231***",
    "institution": "Begum Bodrunnessa Govt Girls College",
    "department": "Psychology",
    "isOrganization": false,
    "email": "tasnimjahan119122@gmail.com",
    "location": "Dhaka",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026-28",
    "name": "MD. Tahmid Miazi",
    "photo": "https://drive.google.com/thumbnail?id=1nYgZegOw45nHewet1l4TxkX7VZ8wU4YI&sz=w1000",
    "avatarSeed": 239,
    "maskedPhone": "01703005***",
    "institution": "Green University",
    "department": "Computer Science and Engineering",
    "isOrganization": false,
    "email": "tabib.anas199@gmail.com",
    "location": "Mogbazar (Permanent: Dhaka)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "core-vol-mahmud-sovon",
    "name": "Mahmud Sovon",
    "photo": "https://drive.google.com/thumbnail?id=1I9zQasq-DKnftCmJU7V7tevYMLCni7yF&sz=w1000",
    "avatarSeed": 240,
    "maskedPhone": "01717246***",
    "institution": null,
    "department": null,
    "isOrganization": false,
    "email": null,
    "location": null,
    "history": [
      {
        "year": 2026,
        "role": "Core Team",
        "group": "core_team"
      },
      {
        "year": 2025,
        "role": "Core Team",
        "group": "core_team"
      }
    ]
  },
  {
    "id": "vol2026x-1",
    "name": "Maliha islam",
    "photo": "https://drive.google.com/thumbnail?id=1svThVRmBNo3TQmsIjZBsyMDl8uLnkKIV&sz=w1000",
    "avatarSeed": 241,
    "maskedPhone": "01935493***",
    "institution": "Dhaka University",
    "department": "Mathematics",
    "isOrganization": false,
    "email": "maliha-2024213853@math.du.ac.bd",
    "location": "khilkhet dhaka",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026x-2",
    "name": "Safia Bintay Saleh",
    "photo": "https://drive.google.com/thumbnail?id=1m-u3pBxZktulH0DWs_w75_xoLoOO8YHe&sz=w1000",
    "avatarSeed": 242,
    "maskedPhone": null,
    "institution": null,
    "department": "Mathematics",
    "isOrganization": false,
    "email": "safia-2024113827@math.du.ac.bd",
    "location": "Azimpur Dhaka (Permanent: dhaka)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026x-3",
    "name": "Fahmida Akter Pammi",
    "photo": "https://drive.google.com/thumbnail?id=10tF4zLDlaVKoA9JvHY97tGCndKiiwbQ2&sz=w1000",
    "avatarSeed": 243,
    "maskedPhone": null,
    "institution": null,
    "department": "Mathematics",
    "isOrganization": false,
    "email": "aktergulshan7@gmail",
    "location": "Dhaka (Permanent: Brahmanbaria)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026x-4",
    "name": "Seikh Anisha Ibnat Abida",
    "photo": "https://drive.google.com/thumbnail?id=1U00tQny4Gy9tFncxzOddbStddspPGuk0&sz=w1000",
    "avatarSeed": 244,
    "maskedPhone": null,
    "institution": null,
    "department": "Mathematics",
    "isOrganization": false,
    "email": "ibnat228@gmail.com",
    "location": "Dhaka (Permanent: Noakhali)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026x2-1",
    "name": "Mehedi Hasan Joy",
    "photo": "https://drive.google.com/thumbnail?id=1DW4kaFNgWbw4iggzNqPlT5mI_UaZmp3l&sz=w1000",
    "avatarSeed": 245,
    "maskedPhone": "01980889***",
    "institution": "Green University of Bangladesh",
    "department": "Journalism and Media Communication",
    "isOrganization": false,
    "email": "mehedihasanjoy455@gmail.com",
    "location": "Dhaka (Permanent: Shariatpur)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026x2-2",
    "name": "Shamanta Fairooz Arna",
    "photo": "https://drive.google.com/thumbnail?id=1ivkZC-hbgRvTEjcxeDu5WdXtnkrwDldJ&sz=w1000",
    "avatarSeed": 246,
    "maskedPhone": "01758416***",
    "institution": "East West University",
    "department": "Data Science and Analytics",
    "isOrganization": false,
    "email": "shamantafairooz@gmail.com",
    "location": "Dhaka (Permanent: Cumilla Sadar)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026x2-3",
    "name": "Kazi Fatema",
    "photo": "https://drive.google.com/thumbnail?id=1gHoPdSbsnMpaNLllq0vJsJ5vFvOGUfD9&sz=w1000",
    "avatarSeed": 247,
    "maskedPhone": "01320580***",
    "institution": "Green University",
    "department": "Software Engineering",
    "isOrganization": false,
    "email": "kazifatema750@gmail.com",
    "location": "BashundharaR/A",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026x2-4",
    "name": "Joyjit Pramanik Joy",
    "photo": "https://drive.google.com/thumbnail?id=1VSBL3pEVU7EN5dsCPuLh1w54bsHlLdow&sz=w1000",
    "avatarSeed": 248,
    "maskedPhone": "01731476***",
    "institution": "Rajshahi College",
    "department": "Intermediate (Science)",
    "isOrganization": false,
    "email": "6palash12joyjit@gmail.com",
    "location": "Rajshahi (Permanent: Naogaon)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026x2-5",
    "name": "Ariful Islam Mahin",
    "photo": "https://drive.google.com/thumbnail?id=1ufhyv0FsLx01u0RJHrh1-q0oKDxzqaI6&sz=w1000",
    "avatarSeed": 249,
    "maskedPhone": "01798788***",
    "institution": "Rajshahi College",
    "department": "Physics",
    "isOrganization": false,
    "email": "arifulislammahin1408@gmail.com",
    "location": "Rajshahi",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  },
  {
    "id": "vol2026x2-6",
    "name": "MD Sami-Ul Alim",
    "photo": "https://drive.google.com/thumbnail?id=1dlGgHaPUtRSLnj5N2tUso0_S_jYPfgiE&sz=w1000",
    "avatarSeed": 250,
    "maskedPhone": "01794337***",
    "institution": "Dhaka University",
    "department": "ACCE",
    "isOrganization": false,
    "email": "Zamanmd462@gmail.com",
    "location": "North Shahjahanpur (Permanent: Noakhali)",
    "history": [
      {
        "year": 2026,
        "role": "Volunteer",
        "group": "volunteers"
      }
    ]
  }
];

const EXECUTIVE_SLUG_BY_ID = new Map<string, string>();
const EXECUTIVE_BY_SLUG = new Map<string, ExecutivePerson>();

export function mergeExecutivesWithOverrides(
  extraPeople: ExecutivePerson[] = [],
): ExecutivePerson[] {
  const overrideById = new Map(extraPeople.map((p) => [p.id, p]));
  const seenIds = new Set<string>();
  const merged: ExecutivePerson[] = [];

  for (const basePerson of EXECUTIVE_PEOPLE) {
    seenIds.add(basePerson.id);
    const override = overrideById.get(basePerson.id);
    if (!override) {
      merged.push(basePerson);
    } else {
      const overriddenYears = new Set(override.history.map((h) => h.year));
      const keptHistory = basePerson.history.filter(
        (h) => !overriddenYears.has(h.year),
      );
      merged.push({
        ...basePerson,
        photo: override.photo || basePerson.photo,
        history: [...override.history, ...keptHistory],
      });
    }
  }

  for (const extra of extraPeople) {
    if (!seenIds.has(extra.id)) {
      seenIds.add(extra.id);
      merged.unshift(extra);
    }
  }

  return merged;
}

export function syncDynamicExecutives(extraPeople: ExecutivePerson[] = []): void {
  EXECUTIVE_SLUG_BY_ID.clear();
  EXECUTIVE_BY_SLUG.clear();
  const usedSlugs = new Set<string>();
  for (const person of mergeExecutivesWithOverrides(extraPeople)) {
    const base = person.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const normalizedBase = base || person.id.toLowerCase();
    const slug = usedSlugs.has(normalizedBase)
      ? `${normalizedBase}-${person.id}`
      : normalizedBase;
    usedSlugs.add(slug);
    EXECUTIVE_SLUG_BY_ID.set(person.id, slug);
    EXECUTIVE_BY_SLUG.set(slug, person);
  }
}

syncDynamicExecutives();

export function getExecutiveSlug(person: ExecutivePerson): string {
  return EXECUTIVE_SLUG_BY_ID.get(person.id) ?? person.id;
}

export function getExecutiveProfileHash(person: ExecutivePerson): string {
  return `#executives/${getExecutiveSlug(person)}`;
}

export function findExecutiveBySlug(slug: string): ExecutivePerson | undefined {
  return EXECUTIVE_BY_SLUG.get(slug.trim().toLowerCase());
}


