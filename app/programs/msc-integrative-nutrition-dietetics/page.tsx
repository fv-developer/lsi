import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import {
  ProgramOverviewBar,
  ProgramOverviewSection,
  ProgramCurriculumSection,
  ProgramExperienceLearningSection,
  ProgramIndustryPlacementSection,
  ProgramRecruitersSection,
  ProgramAdmissionsFeesSection,
  FaqSection,
} from "@/components/sections";
import { mscCurriculumData } from "@/data/programCurriculumData";
import { mscFaqs } from "@/data/faqData";

export const metadata: Metadata = {
  title: "M.Sc. in Integrative Nutrition & Dietetics | LSI",
  description:
    "Explore India's premier postgraduate degree in Integrative Nutrition & Dietetics at LSI, affiliated with University of Mumbai.",
};

const mscMetrics = [
  {
    label: "STUDY MODE",
    value: "On Campus & Food Labs",
    subtext: "Full-time specialized clinical research & training",
  },
  {
    label: "ELIGIBILITY",
    value: "Bachelor of Science",
    subtext:
      "Specialisation in fields of Foods, Nutrition & Dietetics, Home Science, Microbiology and related areas shall be preferred",
  },
  {
    label: "PROGRAM LEVEL",
    value: "Postgraduate Degree",
    subtext: "University of Mumbai Affiliated Master's Degree",
  },
  {
    label: "DURATION",
    value: "2 years",
    subtext: "4 Semesters with Advanced Clinical Internships",
  },
];

export default function MscNutritionPage() {
  return (
    <div className="w-full bg-white">
      {/* Hero Breadcrumb Banner Section with Card Frame */}
      <section className="w-full p-3 sm:p-4 lg:p-4 bg-white flex flex-col justify-between">
        <div
          className="relative w-full min-h-[460px] sm:min-h-[500px] lg:min-h-[540px] text-white overflow-hidden rounded-[20px] flex flex-col justify-between pt-24 pb-10 sm:pb-14 border border-white/10 shadow-2xl"
          style={{
            background:
              "linear-gradient(93deg, rgba(5, 92, 2, 1) 0%, rgba(54, 73, 158, 1) 100%)",
          }}
        >
          {/* Background Image & Gradient Overlay */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/verctical-slider/amul-industry-visit-banner.webp"
              alt="M.Sc. in Integrative Nutrition & Dietetics"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-45 brightness-95 contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/10 z-[1]" />
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Main Content Box matching Program Hero Margins & Padding */}
          <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12 relative z-10 w-full mb-1 sm:mb-3">
            {/* Breadcrumb Navigation */}
            <nav aria-label="Breadcrumb" className="mb-4 sm:mb-6">
              <ol className="flex items-center gap-2 text-xs sm:text-sm font-medium text-white">
                <li>
                  <Link
                    href="/"
                    className="hover:opacity-80 transition-opacity flex items-center gap-1"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <ChevronRight className="w-3.5 h-3.5 text-white/70 shrink-0" />
                </li>
                <li>
                  <Link
                    href="/programs"
                    className="hover:opacity-80 transition-opacity flex items-center gap-1"
                  >
                    Programs
                  </Link>
                </li>
                <li>
                  <ChevronRight className="w-3.5 h-3.5 text-white/70 shrink-0" />
                </li>
                <li className="text-white font-semibold" aria-current="page">
                  M.Sc. in Integrative Nutrition & Dietetics
                </li>
              </ol>
            </nav>

            {/* Page Heading */}
            <div className="max-w-4xl">
              <h1 className="breadcrumb-heading font-heading !text-[48px] !leading-[48px] tracking-tight font-normal text-white">
                M.Sc. in{" "}
                <span className="block text-[#f78924] mt-1 font-normal">
                  Integrative Nutrition & Dietetics
                </span>
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Program Highlights & Sub-Navigation Bar */}
      <ProgramOverviewBar metrics={mscMetrics} />

      {/* Program Overview Section */}
      <ProgramOverviewSection
        leadHeadline="This MSc in Integrative Nutrition and Dietetics, offered in collaboration with colleges affiliated to University of Mumbai, programme deepens your knowledge and expands your perspective on health, nutrition, and lifestyle. You’ll examine how nutrients and eating patterns affect health and disease, exploring disease prevention, health promotion, and the factors shaping both - building the confidence to stand out in a rapidly growing industry."
        careerOpportunities={[
          "Dietitian (Private Consultant / Hospitals)",
          "Nutritionist (NGOs / Food / Hospitality Industry)",
          "Nutrition Content Writer",
          "Academician",
          "Researcher",
          "Nutripreneur",
        ]}
      />

      {/* Program Curriculum Section */}
      <ProgramCurriculumSection
        terms={mscCurriculumData}
        description="Metabolic Adaptations, Nutrition Across Lifespan, Principles of Food Science and Preservation, Quantitative/Qualitative Research Methodology, Nutrition Care in Degenerative and Gastrointestinal Diseases, Applied Clinical Nutrition Practicum, Entrepreneurship in Nutrition & Dietetics, Nutrigenetics and Personalised Nutrition, Nutritional Care in Neurological and Critical Disorders, Public Health Nutrition, Dietary Guidelines and Meal Planning for Sports Persons, and a two-part Research Project (dissertation + viva-voce)."
      />

      {/* Program Experience Learning Section */}
      <ProgramExperienceLearningSection />

      {/* Program Industry Placement Section */}
      <ProgramIndustryPlacementSection />

      {/* Program Recruiters & Hiring Partners Section */}
      <ProgramRecruitersSection />

      {/* Program Admissions & Fees Section */}
      <ProgramAdmissionsFeesSection />

      {/* FAQ's Section */}
      <FaqSection items={mscFaqs} />
    </div>
  );
}
