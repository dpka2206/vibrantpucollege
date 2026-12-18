/** Source: V-Milestones pages of the 2026-27 brochure. */
const photo = (id: string) => `/images/students/${id}.jpg`;

export type Topper = { name: string; photo: string; value: string; label: string };
export type Score = { name: string; value: string };

const top = (name: string, id: string, value: string, label: string): Topper => ({
  name,
  photo: photo(id),
  value,
  label,
});

const scores = (text: string): Score[] =>
  text.split(";").map((row) => {
    const [name, value] = row.split(":");
    return { name: name.trim(), value: value.trim() };
  });

export const puc = {
  stats: [
    { value: "100%", label: "Pass result" },
    { value: "613", label: "Students appeared" },
    { value: "388", label: "Distinctions" },
    { value: "219", label: "First class" },
    { value: "06", label: "State ranks" },
  ],
  toppers: [
    top("Dhanush Gutti", "dhanush-gutti", "598/600", "State 2nd rank"),
    top("Saraswathi M S", "saraswathi-ms", "595/600", "State 5th rank"),
    top("Ravitej S", "ravitej-s", "594/600", "State 6th rank"),
    top("Tasneem S M", "tasneem-sm", "592/600", "State 8th rank"),
    top("Kishan S Mathad", "kishan-mathad", "590/600", "State 10th rank"),
    top("Yashas S", "yashas-s", "590/600", "State 10th rank"),
  ],
  all: scores(
    "Shree Navaneetha V R:589;Shreyas U Shanubhog:588;Anvitha Kamath:588;Anusha Omanna Chalawadi:588;Manvith S Padmashali:588;Prakruti Shridhar:587;Vivechan D Murthy:587;Kavya N R:586;Shivaprasad A Ritti:586;Dilip R M:586;Inchara R:585;Nireeksha L:585;Jhenkar M:585;Ankitha Saravagol:585;Puneet H D:585;Harshini K R:585;Nidhi Bedekar:584;Kusuma D T:584;Pavan Gowda T A:584;Rithik Shetty:584;M Rachitha:583;Chirag G:583;Sinchana K G:582;Pranati R:582;Sushanth Salimath:582;Ruchitha B J:581;Adithya A K:581;Vishal B:581;K Dimple Gowda:580;B R Tejas:580;Vikas K M:580;Krupa N J:579;Nikhil N V:579;Bharadwaj P U:578;D M Anmol:578;Dayanashree:578;Nakul Kamath:578;Shashank S:578;Allen Lenish D’Souza:577;Darshan Gowda K P:577;Jayanth Gowda G C:577;Krishna R:577;Kanishka Prakash:577;Manjunatha N L:577;Praveen Prakash:577;Jayanth B:577;Vinod Rajakumar K:577;Anushka R:576;B Vinay:576;Nanditha Y S:576;Prakruti Kallappa Patil:576;Priyanka Shivayogi Katageri:576;Shreyas Subhas Pradhan:576;Viyayalaxmi S T:576;Srikanth A:576;Laasya Pyayala:575;Rishikesh B S:575;Tejas D M:575;Sheldon Rodrigues:575;Aniha K Murthy:574;Bhavana M P:574;Neha Rao:574;Shaman Sequeira:574;Udya Kumar B:574;Ameena Bi:573;Kishan P:573;Pavani Gireesh:573;Skanda Sudarshan:573;Gourav Y:573;Kiran Kumar:572;Nischay M:572;Pratham R B:572;Harashavardhan S:572;Pratheek M:571;Sanjana H K:571;Sanjitha M:571;Amulya C A:570;Ashish Kumar K:570;Aradhya K Y:570;Shubha C R:570",
  ),
};

export const neet = {
  toppers: [
    top("Akshay D", "akshay-d", "99.97", "Percentile · Score 672"),
    top("Shamith P Gowda", "shamith-gowda", "99.83", "Percentile · Score 632"),
    top("Preetham H M", "preetham-hm", "99.69", "Percentile · Score 615"),
    top("B Vinay", "b-vinay", "99.52", "Percentile · Score 602"),
  ],
  all: scores(
    "Manvith Padmashali:99.26;Shobitha K C:99.18;Harshita C:98.59;Kishan Shivamurthyya Mathad:98.52;Mithun K P:98.48;Shreyas U Shanubhog:98.45;Ankitha S:98.19;Samruddhi Raju Kumbar:98.15;Pavan Kumar:98.15;Aditya C Patil:98.11;Praveen H B:97.99;Bharadwaj P U:97.68;Shreegowri T M:97.68;Diganth B H:97.59;Punith H D:97.50;Saraswathi M S:97.40;Tejas D M:97.20;Tejas B H:97.20;Harshitha S:96.56;Rithik S M:96.50;Basavaraj Sahadev Kottanad:96.45;Sanica Jasmin P:96.38;Ganavi K S:96.35",
  ),
};

export const jeeMain = {
  toppers: [
    top("Aditya Anil Kenchannavar", "aditya-kenchannavar", "99.80", "Percentile"),
    top("Dhanush Gutti", "dhanush-gutti", "98.74", "Percentile"),
  ],
  all: scores(
    "Manvith S Padmashali:98.6488;Sammith H S:98.6168;Mahendra M:98.3153;Jhenkar:98.1887;Akshay D:98.1064;Shamith P Gowda:97.8617;Rithik Shetty:97.7817;Adithya C Patil:97.5840;Kishan Shivamurthaya:97.4284;K Nayan Kamath:97.3077;B Vinay:97.0650;Shreyas U Shanubhog:96.8829;Ravitej S:96.6113;Bharadwaj P U:96.3639;Prakruthi Shridhar:96.0329;Preetham H M:95.8776;Yogaraj:95.4138;Uday Kumar B:95.0968;Gourav Y:95.0938",
  ),
  bands: [
    { value: "98+", label: "6 students" },
    { value: "95+", label: "18 students" },
    { value: "93+", label: "32 students" },
  ],
};

export const jeeAdvanced: Topper[] = [
  top("Dhanush Gutti", "dhanush-gutti", "AIR 95", "Category rank"),
  top("Adithya Anil Kenchannavar", "aditya-kenchannavar", "AIR 1803", "All India rank"),
  top("Prakruthi Shridhar", "prakruthi-shridhar", "AIR 1814", "All India rank"),
  top("Gowtham A N", "gowtham-an", "AIR 3125", "All India rank"),
  top("Sammith H S", "sammith-hs", "AIR 4372", "All India rank"),
  top("Jhenkar M", "jhenkar-m", "AIR 22318", "All India rank"),
];

export const kcet = {
  toppers: [
    top("Pavan Gowda T K", "pavan-gowda", "Rank 1", "Agriculture & Food Sc. (Practical)"),
    top("Adithya A K", "aditya-kenchannavar", "Score 37", "Engineering"),
    top("Manvith S Padmashali", "manvith-padmashali", "Rank 347", "Engineering"),
  ],
  all: scores(
    "Bharadwaj P U:681 · Agriculture B.Sc;Anusha Omana:835 · Food Science;Ravitej S:851 · D Pharma, B.Sc AHS;Tejas D M:879 · Agriculture B.Sc;Shree Navaneetha:887 · BPO;Saraswathi M S:1162 · Agriculture B.Sc;B Vinay:1393 · Engineering;Shreyas U Shanubhog:1565 · Agriculture",
  ),
};

export const alumni: Topper[] = [
  top("Dhanush Gutti", "dhanush-gutti", "IIT Madras", "Electrical Engineering · 2026"),
  top("Adithya Anil Kenchannavar", "aditya-kenchannavar", "IIT (BHU) Varanasi", "Mathematics & Computing · 2026"),
  top("Prakruthi Shridhar", "prakruthi-shridhar", "NITK Surathkal", "Computational & Data Science · 2026"),
  top("Gowtham A N", "gowtham-an", "IIT Patna", "Economics (BS) · 2026"),
  top("Sammith H S", "sammith-hs", "NITK Surathkal", "Mechanical Engineering · 2026"),
  top("Jhenkar M", "jhenkar-m", "IIIT Bhopal", "Computer Science · 2026"),
  top("Ashwin Upadhyaya", "ashwin-upadhyaya", "IIT Patna", "Mathematics & Computing"),
  top("Mahesh", "mahesh", "JIPMER Puducherry", "Medicine"),
  top("Chandan R", "chandan-r", "MBBS, Mysuru", "Medicine"),
  top("Ganesh", "ganesh", "AIIMS Jodhpur", "Medicine"),
  top("Prateek", "prateek", "IIT, Nagour", "Engineering"),
  top("Shreeraksha R J", "shreeraksha-rj", "NIT Surathkal", "Computer Science"),
  top("Rahul K S", "rahul-ks", "MBBS, Chamarajanagar", "Medicine"),
  top("Adarsh L G", "adarsh-lg", "MBBS, Hassan", "Medicine"),
];
