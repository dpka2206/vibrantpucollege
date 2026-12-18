/** Source: "Why New Vibrant?" pages of the 2026-27 brochure. */
export const facilities = [
  { title: "Campus & Infrastructure", items: ["State-of-the-art infrastructure", "Smart classrooms, modern labs and digital learning facilities", "Well-stocked library and separate, secure hostels", "Safe, spacious campus with all essential amenities"] },
  { title: "Well-Equipped Laboratories", items: ["Modern equipment for practical learning and research", "Hands-on training aligned with industry standards", "Safe and spacious laboratory environment"] },
  { title: "Hostel & Student Well-being", items: ["Separate hostels for boys and girls", "Safe, comfortable, home-like accommodation", "Caring wardens and a disciplined environment", "Attached washrooms, hot water, laundry and housekeeping"] },
  { title: "Healthy & Nutritious Mess", items: ["Fresh, balanced meals served daily", "Hygienic kitchen and dining area", "Menu planned for student health"] },
  { title: "Safety & Security", items: ["24×7 CCTV surveillance", "Security by trained ex-military personnel", "On-campus doctors for medical assistance"] },
  { title: "Green Campus", items: ["Solar panels generate a significant share of our electricity", "Sewage Treatment Plant reuses water for gardening", "On-campus electric vehicle charging station"] },
] as const;

export const campusPhotos = [
  { src: "/images/campus/aerial.jpg", caption: "Vidyapeetha campus" },
  { src: "/images/campus/classroom.jpg", caption: "Classroom" },
  { src: "/images/campus/hostel.jpg", caption: "Hostel block" },
  { src: "/images/campus/biology-lab.jpg", caption: "Biology laboratory" },
  { src: "/images/campus/chemistry-lab.jpg", caption: "Chemistry laboratory" },
  { src: "/images/campus/physics-lab.jpg", caption: "Physics laboratory" },
  { src: "/images/campus/fire-drill.jpg", caption: "Fire safety drill" },
  { src: "/images/campus/solar.jpg", caption: "Rooftop solar panels" },
  { src: "/images/campus/stp.jpg", caption: "Sewage Treatment Plant" },
] as const;

export const curriculum = [
  { title: "Academic Excellence", items: ["Integrated NEET / JEE / CET coaching with PUC", "Interactive, concept-based teaching", "Regular mentoring and doubt-clearing", "Special coaching for NATA and NDA", "Interview and aptitude skill development"] },
  { title: "Guided Study Hours & Material", items: ["Faculty-supervised study sessions", "Instant doubt clarification", "Exam-oriented notes and practice material", "Previous-year papers and assignments"] },
  { title: "Regular Testing", items: ["Weekly, monthly and All India test series", "Performance tracking with detailed analysis", "Progress and attendance updates to parents"] },
  { title: "Score Improvement Programme", items: ["Personalised remedial coaching", "Focused revision and extra practice", "Continuous monitoring"] },
  { title: "Language & Bridge Support", items: ["Supporting classes for Kannada medium students", "Bridge courses for English-medium learning", "Regular language enhancement sessions"] },
  { title: "Beyond Academics", items: ["Talks by IITians, doctors and industry experts", "Career guidance and soft skills training", "Human values, AI and Robotics sessions"] },
] as const;

export const longTerm = [
  "Faculty with over a decade of experience training repeaters",
  "Daily Practice Problem Sheets (DPPs)",
  "Chapter-wise All India assignments and NTA question papers",
  "Weekly, monthly cumulative and unit-wise tests",
  "All India Test Series with full-length papers",
  "Monitored problem-solving and doubt sessions",
] as const;
