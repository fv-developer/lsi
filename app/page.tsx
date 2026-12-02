import {
  HeroSliderSection,
  AboutSection,
  VerticalBlindsSection,
  StackedCardsSection,
  OurCampusesSection,
  StudentLifeSection,
  RecentActivitySection,
  StudentPlacementsSection,
  TestimonialsSection,
  FaqSection,
} from "@/components/sections";
import { homeFaqs } from "@/data/faqData";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSliderSection />
      <AboutSection />
      <VerticalBlindsSection />
      <StackedCardsSection />
      <OurCampusesSection />
      <StudentLifeSection />
      <RecentActivitySection />
      <StudentPlacementsSection />
      <TestimonialsSection />
      <FaqSection items={homeFaqs} />
    </main>
  );
}
