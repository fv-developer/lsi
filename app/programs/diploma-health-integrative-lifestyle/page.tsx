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
import { diplomaHealthCurriculumData } from "@/data/programCurriculumData";
import { diplomaHealthFaqs } from "@/data/faqData";

export const metadata: Metadata = {
  title: "Diploma in Health & Integrative Lifestyle (DHIL) | LSI",
  description:
    "Foundational professional diploma equipping healthcare enthusiasts with practical lifestyle medicine, preventative dietetics, and patient consulting skills at LSI.",
};

const diplomaMetrics = [
  {
    label: "STUDY MODE",
    value: "Online",
    subtext: "Live online modules & interactive sessions",
  },
  {
    label: "ELIGIBILITY",
    value: "(10+2) Students",
    subtext: "Health & Lifestyle Enthusiasts",
  },
  {
    label: "PROGRAM LEVEL",
    value: "Professional Diploma",
    subtext: "University of Mumbai Affiliated",
  },
  {
    label: "DURATION",
    value: "6 months",
    subtext: "Structured 6-month online track",
  },
];

export default function DiplomaHealthPage() {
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
              src="/images/verctical-slider/green-banner.webp"
              alt="Diploma in Health & Integrative Lifestyle (DHIL)"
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
                  Diploma in Health & Integrative Lifestyle
                </li>
              </ol>
            </nav>

            {/* Page Heading */}
            <div className="max-w-4xl">
              <h1 className="breadcrumb-heading font-heading !text-[48px] !leading-[48px] tracking-tight font-normal text-white">
                Diploma in{" "}
                <span className="block text-[#f78924] mt-1 font-normal">
                  Health & Integrative Lifestyle (DHIL)
                </span>
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Program Highlights & Sub-Navigation Bar */}
      <ProgramOverviewBar metrics={diplomaMetrics} />

      {/* Program Overview Section */}
      <ProgramOverviewSection
        leadHeadline="This 6-month health and wellness diploma provides a comprehensive foundation in nutrition, healthy cooking, food safety, and integrative lifestyle practices - covering exercise, sleep science, stress, fasting techniques, and nutrition for immunity and mental well-being. It’s open to students, health & fitness enthusiasts, homemakers, and healthcare professionals alike."
        careerOpportunitiesTitle="Key Learning Outcomes"
        careerOpportunities={[
          "Master Core Nutrition",
          "Ensure Food Safety",
          "Cook for Health",
          "Integrate Healthy Habits",
          "Promote Mindful Eating",
        ]}
      />

      {/* Program Curriculum Section */}
      <ProgramCurriculumSection
        terms={diplomaHealthCurriculumData}
        description="Fundamentals of Nutrition, Nutritional Composition/Processing/Labelling of Foods, Balanced Diet and Dietary Guidelines, Food Safety, Culinary Therapeutics & Healthy Cooking, Integrative Lifestyle, Nutrition for Immunity and Mental Health, and Principles of Clinical Nutrition."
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
      <FaqSection items={diplomaHealthFaqs} />
    </div>
  );
}
