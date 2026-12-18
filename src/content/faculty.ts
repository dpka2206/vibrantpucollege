export type FacultyMember = {
  name: string;
  photo: string;
  years: number;
  tag?: string;
};

export type FacultyGroup = {
  subject: string;
  members: FacultyMember[];
};

const m = (
  name: string,
  id: string,
  years: number,
  tag?: string,
): FacultyMember => ({ name, photo: `/images/faculty/${id}.jpg`, years, tag });

/** Source: V-Team pages of the 2026-27 brochure. */
export const facultyGroups: FacultyGroup[] = [
  {
    subject: "Physics",
    members: [
      m("Mr. Subhash Jha", "subhash-jha", 11, "Director & Trustee"),
      m("Dr. Sharath Gore", "sharath-gore", 15, "Director & Trustee"),
      m("Mr. Vinayaka Shenoy B", "vinayaka-shenoy", 17, "HOD"),
      m("Mr. Jithesh J K", "jithesh-jk", 9),
      m("Mr. Suman Sourab", "suman-sourab", 7),
      m("Ms. Sinchana", "sinchana", 4),
      m("Mr. Abhiram H S", "abhiram-hs", 3),
      m("Mr. Valentine Calvin Crasta", "valentine-crasta", 12),
      m("Ms. Ganashree B S", "ganashree", 3),
      m("Ms. Stephania Dsouza", "stephania-dsouza", 3),
      m("Mr. Rahul S", "rahul-s", 14),
      m("Mr. Prashanth Kumar Singh", "prashanth-singh", 9),
      m("Mr. Pravin Kumar Upadhyay", "pravin-upadhyay", 4),
      m("Mr. Mangesh Nayak", "mangesh-nayak", 21),
      m("Dr. Divya Kumari P", "divya-kumari", 9),
      m("Mr. G Revan Sidda", "revan-sidda", 15),
    ],
  },
  {
    subject: "Chemistry",
    members: [
      m("Mr. Chandra Shekar Raje Urs", "raje-urs", 29, "Director & Trustee"),
      m("Mr. S. M. Basha", "sm-basha", 29, "Director & Trustee"),
      m("Mrs. Pavithra", "pavithra", 12, "HOD"),
      m("Mrs. Kausar Bhanu", "kausar-bhanu", 19),
      m("Mrs. Prajna Shetty", "prajna-shetty", 8),
      m("Mr. Satisha D", "satisha-d", 28),
      m("Dr. Usha B", "usha-b", 28),
      m("Mr. Ramapragada Sai Hemanth", "sai-hemanth", 6),
      m("Mr. Kurama Avinash", "kurama-avinash", 6),
      m("Mr. Ishwara Sharma P", "ishwara-sharma", 8),
      m("Mr. Naresh Reddy", "naresh-reddy", 17),
      m("Ms. Asha Kumari B", "asha-kumari", 5),
      m("Ms. Deepika", "deepika", 4),
      m("Ms. Yamini", "yamini", 4),
      m("Ms. Megha", "megha", 2),
    ],
  },
  {
    subject: "Mathematics",
    members: [
      m("Mr. Yogesh Shetty", "yogesh-shetty", 13, "HOD"),
      m("Mr. Naveen M", "naveen-m", 13),
      m("Mrs. Ramya Shetty", "ramya-shetty", 8),
      m("Mrs. Dhanyashree Athikari", "dhanyashree", 8),
      m("Ms. Jovita Nisha Miranda", "jovita-miranda", 7),
      m("Ms. Shwetha E", "shwetha-e", 17),
      m("Ms. Suraksha", "suraksha", 5),
      m("Ms. Vaishnavi", "vaishnavi", 4),
      m("Mr. Vighnesh", "vighnesh", 4),
      m("Mr. Kishor Kumar", "kishor-kumar", 7),
      m("Mr. Satyam Prasad", "satyam-prasad", 7),
    ],
  },
  {
    subject: "Biology",
    members: [
      m("Dr. S. N. Venkatesh Nayak", "venkatesh-nayak", 29, "Principal · Botany"),
      m("Mr. Yogesh Bedekar", "yogesh-bedekar", 29, "Director · Zoology"),
      m("Mrs. Dhanashree Kudva", "dhanashree-kudva", 11, "HOD"),
      m("Mrs. Thushma B", "thushma-b", 9),
      m("Mr. Shivakumar T L", "shivakumar-tl", 10),
      m("Mr. Gautham K", "gautham-k", 9),
      m("Ms. Shreelatha", "shreelatha", 3),
      m("Ms. Deeksha R Shetty", "deeksha-shetty", 4),
      m("Ms. Deepthi R Shetty", "deepthi-shetty", 4),
      m("Ms. Rashmitha K R", "rashmitha-kr", 6),
      m("Ms. Pradvi P Nayak", "pradvi-nayak", 3),
      m("Dr. Athmika", "athmika", 4),
    ],
  },
  {
    subject: "Computer Science",
    members: [
      m("Mrs. Shambhavi B N", "shambhavi", 10, "HOD"),
      m("Mr. Arun D Silva", "arun-dsilva", 18, "Administrative Officer"),
      m("Mr. Rakesh Hosabettu", "rakesh-hosabettu", 13),
      m("Mrs. Rekha Kamath", "rekha-kamath", 18),
    ],
  },
  {
    subject: "English",
    members: [
      m("Mr. Harish Nambiar", "harish-nambiar", 17, "HOD"),
      m("Mrs. Varsha Kamath", "varsha-kamath", 14),
      m("Mr. Vikas Hebbar P", "vikas-hebbar", 19),
      m("Ms. Shruthi Biradar", "shruthi-biradar", 7),
      m("Mr. Satheesh Bangera", "satheesh-bangera", 26),
      m("Mrs. Precilla D’Souza", "precilla-dsouza", 10),
    ],
  },
  {
    subject: "Kannada",
    members: [
      m("Mr. Nithin P S", "nithin-ps", 15, "HOD"),
      m("Mr. Niketh Mohandas Shetty", "niketh-shetty", 13),
      m("Mrs. Aparna", "aparna", 16),
      m("Ms. Ashika Kiran", "ashika-kiran", 5),
    ],
  },
  {
    subject: "Hindi & Sanskrit",
    members: [
      m("Dr. V Rashmi Urs", "rashmi-urs", 26, "HOD · Hindi"),
      m("Mr. Akshay M", "akshay-m", 2, "Hindi"),
      m("Mr. Shreenidhi Abhyankar", "shreenidhi-abhyankar", 16, "Sanskrit"),
    ],
  },
];

export const campusDoctors = [
  { name: "Dr. Vrinda Bedekar", photo: "/images/faculty/vrinda-bedekar.jpg" },
  { name: "Dr. Shrilatha Pai", photo: "/images/faculty/shrilatha-pai.jpg" },
] as const;

export const directors = [
  {
    name: "Dr. S. N. Venkatesh Nayak",
    id: "venkatesh-nayak",
    degree: "M.Sc., Ph.D.",
    office: "President · Principal",
    bio: "29 years as Botany faculty. Author of the Biology Tutor book for NEET and KCET. Specialises in AIIMS / NEET coaching.",
  },
  {
    name: "Mr. Subhash Kashyap Jha",
    id: "subhash-jha",
    degree: "M.Sc.",
    office: "Secretary",
    bio: "IIT Bombay and IIM Kozhikode alumnus, ex-Physics faculty at Resonance, Kota. 11 years of IIT / NEET / JEE coaching.",
  },
  {
    name: "Dr. Sharath Gore",
    id: "sharath-gore",
    degree: "M.Sc., Ph.D.",
    office: "Treasurer",
    bio: "Ex-faculty of BASE Educational Services, Bengaluru. 15 years as Physics faculty for AIIMS / NEET / JEE.",
  },
  {
    name: "Mr. Shaik Mahaboob Basha",
    id: "sm-basha",
    degree: "M.Sc.",
    office: "Trustee",
    bio: "Ex-faculty of Aakash Institute (Delhi & Mumbai). 29 years as Chemistry faculty for AIIMS / NEET / JEE.",
  },
  {
    name: "Mr. Chandrashekara Raje Urs",
    id: "raje-urs",
    degree: "M.Sc.",
    office: "Trustee",
    bio: "29 years as Chemistry faculty, specialising in AIIMS / NEET / JEE coaching.",
  },
  {
    name: "Mr. Yogesh P. Bedekar",
    id: "yogesh-bedekar",
    degree: "M.Sc.",
    office: "Trustee",
    bio: "29 years as Zoology faculty in India and abroad, specialising in AIIMS / NEET coaching.",
  },
].map((d) => ({ ...d, photo: `/images/directors/${d.id}.jpg` }));
