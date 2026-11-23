export type FacultyMember = {
  name: string;
  role: string;
  experience?: string;
  notes?: string;
};

export type FacultyGroup = {
  subject: string;
  members: FacultyMember[];
};

export const facultyGroups: FacultyGroup[] = [
  {
    subject: "Physics",
    members: [
      {
        name: "Mr. Subhash Jha",
        role: "Physics Faculty · CEO, VAIL",
        experience: "10 years",
        notes: "Alumnus of IIT Bombay · Ex-faculty, Resonance Kota · AIR 324 JEE Advanced",
      },
      {
        name: "Dr. Sharath Gore",
        role: "Physics Faculty",
        experience: "11 years",
        notes: "Ex-faculty of BASE Educational Services, Bangalore",
      },
      { name: "Mrs. Jyothi A K", role: "Physics Faculty", experience: "17 years" },
      { name: "Mr. Vinayaka Shenoy B", role: "Physics Faculty", experience: "14 years" },
      {
        name: "Mr. Madhu Babu",
        role: "Physics Faculty",
        experience: "11 years",
        notes: "CSIR-JRF, CSIR-NET qualified",
      },
      { name: "Mr. Anuragh Kumar Prasad", role: "Physics Faculty", experience: "10 years" },
      { name: "Mr. Jithesh J.K", role: "Physics Faculty", experience: "9 years", notes: "Expert in NEET/CET" },
      { name: "Mr. Shamprasad S", role: "Physics Faculty", experience: "21 years" },
      { name: "Mr. Vineeth Mishra", role: "Physics Faculty", experience: "14 years" },
      { name: "Mrs. Sahira P", role: "Physics Faculty", experience: "12 years" },
      { name: "Mr. Valentine Calvin Crasta", role: "Physics Faculty", experience: "11 years" },
      { name: "Mr. Suman Sourabh", role: "Physics Faculty", experience: "6 years" },
      { name: "Mr. Akhil Garg", role: "Physics Faculty", experience: "7 years" },
    ],
  },
  {
    subject: "Chemistry",
    members: [
      { name: "Mr. Chandrasekhara Raje Urs", role: "Chemistry Faculty", experience: "26 years" },
      {
        name: "Mr. S. M. Basha",
        role: "Chemistry Faculty",
        experience: "26 years",
        notes: "Ex-faculty of Aakash Institute (Delhi, Mumbai)",
      },
      { name: "Mr. Satish D", role: "Chemistry Faculty", experience: "24 years" },
      { name: "Mrs. Usha B", role: "Chemistry Faculty", experience: "26 years" },
      { name: "Mrs. Kausar Banu", role: "Chemistry Faculty", experience: "18 years" },
      { name: "Mrs. Shakeela Puthran", role: "Chemistry Faculty", experience: "12 years" },
      { name: "Mrs. Pavithra", role: "Chemistry Faculty", experience: "10 years" },
      { name: "Mr. Manohar Reddy", role: "Chemistry Faculty", experience: "5 years" },
    ],
  },
  {
    subject: "Mathematics",
    members: [
      {
        name: "Mr. Yogesh Shetty",
        role: "Mathematics Faculty",
        experience: "11 years",
        notes: "Ex-faculty at Expert PU College, Mangalore",
      },
      { name: "Mr. Shwetha E", role: "Mathematics Faculty", experience: "16 years" },
      { name: "Mrs. Ramya Shetty", role: "Mathematics Faculty", experience: "7 years" },
      { name: "Mrs. Dhanyashree Adhikari", role: "Mathematics Faculty", experience: "5 years" },
      { name: "Mr. Kishore Kumar N", role: "Mathematics Faculty", experience: "16 years" },
      { name: "Mr. Satyam", role: "Mathematics Faculty", experience: "8 years" },
      { name: "Mr. Kishore Kumar", role: "Mathematics Faculty", experience: "6 years" },
    ],
  },
  {
    subject: "Biology",
    members: [
      {
        name: "Dr. S. N. Venkatesh Nayak",
        role: "Botany Faculty · Principal",
        experience: "26 years",
        notes: "Director & Trustee · Author of Biology Tutor book",
      },
      {
        name: "Mr. Yogesh Bedekar",
        role: "Biology Faculty · Director",
        experience: "26 years",
        notes: "Trustee · Teaching experience in India & abroad",
      },
      {
        name: "Mr. K Krishna Bhat",
        role: "Biology Faculty",
        experience: "15 years",
        notes: "Expert in NEET / AIIMS / CET",
      },
      {
        name: "Mrs. Dhanashree Kudva",
        role: "Botany Faculty · HOD",
        experience: "7 years",
        notes: "B.Sc (CBZ) 4th rank · T.M.A Pai Gold Medal · M.Sc 2nd Rank",
      },
      { name: "Mrs. Jayashree S K", role: "Biology Faculty", experience: "9 years" },
      { name: "Mrs. Lavanya", role: "Biology Faculty", experience: "9 years" },
      { name: "Mr. Sivakoti Anil Kumar", role: "Biology Faculty", experience: "9 years" },
    ],
  },
  {
    subject: "Computer Science & Languages",
    members: [
      { name: "Mrs. Shambhavi", role: "Computer Science Faculty", experience: "11 years" },
      {
        name: "Mr. Arun D Silva",
        role: "Computer Science Faculty · Administrative Officer",
        experience: "16 years",
      },
      { name: "Mr. Rakesh Hosabettu", role: "Computer Science Faculty", experience: "11 years" },
      { name: "Mr. Harish Nambiar", role: "English Faculty", experience: "14 years" },
      { name: "Mrs. Varsha Kamath", role: "English Faculty", experience: "10 years" },
      { name: "Mr. Vikas Hebbar P", role: "English Faculty", experience: "18 years" },
      {
        name: "Mr. Nithin P S",
        role: "Kannada Faculty",
        experience: "16 years",
        notes: "Uttama Sadhaka Shikshaka Prashasti 2023",
      },
      {
        name: "Dr. V Rashmi Urs",
        role: "Hindi Faculty",
        experience: "24 years",
        notes: "M.A., B.Ed, M.Phil, Ph.D · Rashtra Bhasha Praveen",
      },
      {
        name: "Veda Murthy Shrinidhi Abhyankar",
        role: "Sanskrit Faculty",
        experience: "12 years",
        notes: "Nyaya Vidwat · M.A · K-SET · B.Ed",
      },
    ],
  },
];
