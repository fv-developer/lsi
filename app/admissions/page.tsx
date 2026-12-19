import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { FaqSection } from "@/components/sections";
import Timeline, { type TimelineItem } from "@/components/ui/timeline";
import { admissionsFaqs } from "@/data/faqData";

export const metadata: Metadata = {
  title: "Admissions 2026 | LSI - Integrative Nutrition & Dietetics",
  description:
    "Apply for admissions in B.Sc., M.Sc., and PG Diploma programs in Integrative Nutrition & Dietetics at LSI. Check eligibility, dates, and application process.",
};

const PARTNERED_COLLEGES = [
  {
    name: "MKES Khandwala College",
    location: "Malad West, Mumbai",
    logo: "/images/about-us/collaboration-partners/mkes.webp",
  },
  {
    name: "B.K. Birla College, Kalyan",
    location: "Kalyan West, Mumbai",
    logo: "/images/about-us/collaboration-partners/bkbc.webp",
  },
  {
    name: "Laxmichand Golwala College (Autonomous)",
    location: "Ghatkopar, Mumbai",
    logo: "/images/about-us/collaboration-partners/rav.webp",
  },
  {
    name: "Bombay College of Pharmacy",
    location: "Kalina, Santacruz East",
    logo: "/images/about-us/collaboration-partners/bombay.png",
  },
];

const ADMISSION_TOP_ITEMS: TimelineItem[] = [
  {
    id: "adm-elig-ug",
    order: 1,
    heading: "Eligibility - Undergraduate",
    content:
      "10+2 Examination from any stream (Physics, Chemistry, Biology & related subjects are preferred).",
  },
  {
    id: "adm-step-apply",
    order: 3,
    heading: "1. Apply",
    content:
      "Submit a duly filled Provisional Application Form with self-attested copies of: 4 passport-size photographs, 10th and 12th marksheets/certificates, graduation marksheet and provisional certificate (PG applicants only), exam hall ticket/admit card if results are awaited, and completely filled University of Mumbai Form.",
  },
  {
    id: "adm-step-selection",
    order: 5,
    heading: "3. Selection & Payment",
    content:
      "Selected applicants are informed by phone/email. UG applicants pay the first instalment with the application form; selected PG applicants pay the first instalment within 7 days of selection.",
  },
];

const ADMISSION_BOTTOM_ITEMS: TimelineItem[] = [
  {
    id: "adm-elig-pg",
    order: 2,
    heading: "Eligibility - Postgraduate",
    content:
      "Bachelor of Science with specialisation in fields of Foods, Nutrition & Dietetics, Home Science, Microbiology and related areas shall be preferred.",
  },
  {
    id: "adm-step-eval",
    order: 4,
    heading: "2. Entrance / Evaluation",
    content:
      "Complete the evaluation process (interview or test). Shortlisted applicants are called for a personal or telephonic interview (for outstation applicants), assessing personality traits, academics, goals, and self-awareness.",
  },
];

export default function AdmissionsPage() {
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
              src="/images/hero/banner-bg.webp"
              alt="LSI Admissions Background"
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
                <li className="text-white font-semibold" aria-current="page">
                  Admissions
                </li>
              </ol>
            </nav>

            {/* Page Heading & Subtitle */}
            <div className="max-w-4xl space-y-3.5">
              <h1 className="breadcrumb-heading font-heading !text-[48px] !leading-[48px] tracking-tight font-normal text-white">
                Admissions Open for{" "}
                <span className="block text-[#f78924] mt-1 font-normal">
                  Academic Year 2026-27
                </span>
              </h1>

              <p className="font-body text-slate-200 text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed font-light">
                Take your first step towards a rewarding global career in Integrative Nutrition &amp; Healthcare. Limited cohort seats available.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 1. Nurture Your Career + Partnered Colleges Logos Grid */}
      <section className="w-full py-16 sm:py-24 bg-white">
        <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Side: Heading, Description & Partnered Colleges */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-heading !text-[32px] sm:!text-[44px] !leading-[1.12] font-normal text-[#0b1428] tracking-tight">
                Nurture Your Career in{" "}
                <span className="text-[#314b83]">Nutrition and Dietetics</span>
              </h2>

              <p className="text-zinc-600 text-[16px] sm:text-[17px] leading-[27px] font-light max-w-2xl">
                Our holistic courses pave a seamless journey to becoming a certified expert with a degree in nutrition and dietetics - supported by world-class faculty, state-of-the-art facilities, and a hands-on training approach.
              </p>

              <div className="pt-5 border-t border-zinc-200 space-y-2">
                <h3 className="font-heading !text-[18px] sm:!text-[20px] font-medium text-[#0b1428]">
                  Partnered Colleges
                </h3>
                <p className="text-sm sm:text-base text-zinc-600 font-light leading-relaxed">
                  MKES Khandwala College · B.K. Birla College, Kalyan · Laxmichand Golwala College (Autonomous) · Bombay College of Pharmacy
                </p>
              </div>
            </div>

            {/* Right Side: 2x2 Partnered College Logos Grid */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-4">
                {PARTNERED_COLLEGES.map((college) => (
                  <div
                    key={college.name}
                    className="relative h-28 sm:h-32 rounded-2xl border border-zinc-200/90 bg-white p-4 flex items-center justify-center shadow-sm hover:border-[#314b83]/40 hover:shadow-md transition-all"
                  >
                    <Image
                      src={college.logo}
                      alt={college.name}
                      fill
                      sizes="(max-width: 1024px) 45vw, 240px"
                      className="object-contain p-4"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dark Horizontal Scroll Timeline: Admission Procedure */}
      <Timeline
        title="Admission Procedure"
        theme="dark"
        activeColor="#f78924"
        imageUrl="/images/hero/banner-bg-2.webp"
        imageAlt="LSI Admissions Procedure"
        topItems={ADMISSION_TOP_ITEMS}
        bottomItems={ADMISSION_BOTTOM_ITEMS}
        duration={1.4}
      />

      {/* 3. Admissions FAQs Section */}
      <FaqSection items={admissionsFaqs} />
    </div>
  );
}
