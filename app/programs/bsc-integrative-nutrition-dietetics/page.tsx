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
import { bscCurriculumData } from "@/data/bscCurriculumData";
import { bscFaqs } from "@/data/faqData";

export const metadata: Metadata = {
  title: "B.Sc. (Hons)* in Integrative Nutrition & Dietetics | LSI",
  description:
    "Explore India's premier undergraduate degree in Integrative Nutrition & Dietetics at LSI, affiliated with University of Mumbai.",
};

export default function BscNutritionPage() {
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
              src="/images/hero/banner-bg-2.webp"
              alt="B.Sc. (Hons)* in Integrative Nutrition & Dietetics"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-45 brightness-95 contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/10 z-[1]" />
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Main Content Box matching Homepage Hero Margins & Padding */}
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
                  B.Sc. (Hons)* in Integrative Nutrition & Dietetics
                </li>
              </ol>
            </nav>

            {/* Page Heading */}
            <div className="max-w-4xl">
              <h1 className="breadcrumb-heading font-heading !text-[48px] !leading-[48px] tracking-tight font-normal text-white">
                B.Sc. (Hons)* in{" "}
                <span className="block text-[#f78924] mt-1 font-normal">
                  Integrative Nutrition & Dietetics
                </span>
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Program Highlights & Sub-Navigation Bar */}
      <ProgramOverviewBar />

      {/* Program Overview Section */}
      <ProgramOverviewSection
        leadHeadline="Designed for students exploring career options after 12th and NEET alternatives beyond MBBS, this BSc in Integrative Nutrition and Dietetics, offered in collaboration with colleges affiliated to University of Mumbai, programme provides in-depth knowledge of nutrition, wellness, and healthy diet planning through industry-focused learning."
        description="Developed in consultation with global dietitians and nutrition experts, it combines practical exposure, experiential learning, and internships - backed by strong placement support."
        careerOpportunities={[
          "Dietitian (Private Consultant / Hospitals)",
          "Nutritionist (NGOs / Food / Hospitality Industry)",
          "Nutrition Content Writer (Newspapers / Magazines)",
          "Nutripreneur",
        ]}
      />

      {/* Program Curriculum Section */}
      <ProgramCurriculumSection
        terms={bscCurriculumData}
        description="Core subjects include Basic Nutrition, Human Physiology, Food Science & Food Chemistry, Meal Planning, Lifecycle Nutrition, Community Nutrition, Nutritional & Clinical Biochemistry, Diet Therapy, Nutrition in Metabolic and Endocrine Disorders, Nutritional Counselling, Food Product Development & Entrepreneurship, Sports Nutrition, and two structured Internships (Semesters VII-VIII) at hospitals, fitness centres, or the food industry."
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
      <FaqSection items={bscFaqs} />
    </div>
  );
}
