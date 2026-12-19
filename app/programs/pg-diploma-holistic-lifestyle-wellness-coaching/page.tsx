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
import { pgDiplomaCurriculumData } from "@/data/programCurriculumData";
import { pgDiplomaFaqs } from "@/data/faqData";

export const metadata: Metadata = {
  title: "PG Diploma in Holistic Lifestyle & Wellness Coaching | LSI",
  description:
    "Intensive post-graduate diploma equipping practitioners with evidence-based coaching protocols, psychological behavioral change, and client consultation mastery at LSI.",
};

const pgDiplomaMetrics = [
  {
    label: "STUDY MODE",
    value: "On Campus & Food Labs",
    subtext: "Interactive live modules & practical workshops",
  },
  {
    label: "ELIGIBILITY",
    value: "Graduate in any discipline",
    subtext:
      "Bachelor of Science with specialisation in fields of Foods, Nutrition & Dietetics, Home Science, Microbiology and related areas shall be preferred",
  },
  {
    label: "PROGRAM LEVEL",
    value: "Post Graduate Diploma",
    subtext: "University of Mumbai Affiliated",
  },
  {
    label: "DURATION",
    value: "1 year (Hybrid learning)",
    subtext: "Intensive executive weekend & evening cohorts",
  },
];

export default function PgDiplomaPage() {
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
              src="/images/about/about-card-1.jpg"
              alt="PG Diploma in Holistic Lifestyle & Wellness Coaching"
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
                  PG Diploma in Holistic Lifestyle & Wellness Coaching
                </li>
              </ol>
            </nav>

            {/* Page Heading */}
            <div className="max-w-4xl">
              <h1 className="breadcrumb-heading font-heading !text-[48px] !leading-[48px] tracking-tight font-normal text-white">
                PG Diploma in{" "}
                <span className="block text-[#f78924] mt-1 font-normal">
                  Holistic Lifestyle & Wellness Coaching
                </span>
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Program Highlights & Sub-Navigation Bar */}
      <ProgramOverviewBar metrics={pgDiplomaMetrics} />

      {/* Program Overview Section */}
      <ProgramOverviewSection
        leadHeadline="This one-year (hybrid) wellness coaching course empowers aspiring wellness coaches with comprehensive holistic health skills - personalised coaching techniques integrating nutrition, fitness, and wellness strategies for sustainable lifestyle change. The curriculum emphasises practical assessment, effective communication, and evidence-based practice."
        careerOpportunities={[
          "Certified Holistic Wellness Coach",
          "Nutrition Consultant",
          "Nutrition Content Writer",
          "Corporate Wellness Specialist",
          "Digital Health Consultant",
          "Health Educator and Trainer",
        ]}
      />

      {/* Program Curriculum Section */}
      <ProgramCurriculumSection
        terms={pgDiplomaCurriculumData}
        description="Basics of Human Physiology & Anatomy, Pillars of Lifestyle and Fitness, Principles of Human Nutrition, Lifecycle Nutrition, Macronutrient Metabolism, Dietary Guidelines for Weight Management & Diabetes, Assessment of Fitness and Nutritional Status, Preventive Nutritional Strategies in GI and Neurological Diseases, Psychology of Behaviour Change, Professional Skills & Business Plans, Personalised Health & Nutrition Coaching Techniques, Applied Dietetics, and a Capstone Project (a full health-coaching programme or digital wellness business model)."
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
      <FaqSection items={pgDiplomaFaqs} />
    </div>
  );
}
