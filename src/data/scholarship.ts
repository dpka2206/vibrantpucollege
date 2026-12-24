// Scholarship exam details: edit these when the college confirms them.
// `tbc: true` shows the value in the "to be confirmed" style.
export type Detail = { label: string; value: string; tbc?: boolean };

export const FACTS: Detail[] = [
  { label: "Who can write", value: "Class 10 students (State, CBSE, ICSE)" },
  { label: "Admission year", value: "I PUC, 2027-28" },
  { label: "Subjects", value: "Science, Mathematics and mental ability", tbc: true },
  { label: "Pattern & duration", value: "Objective MCQ, to be announced", tbc: true },
  { label: "Exam fee", value: "To be announced", tbc: true },
  { label: "What you can win", value: "Scholarships and fee concessions based on your score" },
];

export const CENTRES: Detail[] = [
  { label: "New Vibrant PU College", value: "Kallabettu, Moodubidire" },
  { label: "Mangaluru", value: "Venue to be announced", tbc: true },
  { label: "Udupi", value: "Venue to be announced", tbc: true },
  { label: "Shivamogga", value: "Venue to be announced", tbc: true },
];

export const DATES: Detail[] = [
  { label: "Registration", value: "Open now" },
  { label: "Last date to register", value: "To be announced", tbc: true },
  { label: "Exam date", value: "To be announced", tbc: true },
  { label: "Results", value: "To be announced", tbc: true },
  { label: "Admission counselling", value: "To be announced", tbc: true },
];
