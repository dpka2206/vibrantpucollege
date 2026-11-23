import { FinalCta } from "@/components/FinalCta";
import { AcademicFeatures } from "@/components/home/AcademicFeatures";
import { CampusLife } from "@/components/home/CampusLife";
import { CounsellorCta } from "@/components/home/CounsellorCta";
import { CoursesPreview } from "@/components/home/CoursesPreview";
import { FacultyPreview } from "@/components/home/FacultyPreview";
import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/Hero";
import { Highlights } from "@/components/home/Highlights";
import { LatestNews } from "@/components/home/LatestNews";
import { Leadership } from "@/components/home/Leadership";
import { Outcomes } from "@/components/home/Outcomes";
import { Testimonials } from "@/components/home/Testimonials";
import { TrustStrip } from "@/components/home/TrustStrip";
import { WhyVibrant } from "@/components/home/WhyVibrant";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Outcomes />
      <Highlights />
      <CoursesPreview />
      <AcademicFeatures />
      <WhyVibrant />
      <CampusLife />
      <FacultyPreview />
      <Testimonials />
      <Leadership />
      <Faq />
      <CounsellorCta />
      <LatestNews />
      <FinalCta />
    </>
  );
}
