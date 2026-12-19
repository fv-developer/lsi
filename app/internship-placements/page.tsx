import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import {
  ScrollTriggeredStatsSection,
  StudentPlacementCardsSection,
  FaqSection,
} from "@/components/sections";
import { industryPlacementFaqs } from "@/data/faqData";

export const metadata: Metadata = {
  title: "Internship & Placements | LSI - Lifeness Science Institute",
  description:
    "Bridging academic excellence with healthcare and lifestyle industry demand. Explore our corporate recruitment network, clinical internships, and career placements.",
};

export default function InternshipPlacementsPage() {
  return (
    <div className="w-full bg-white text-zinc-900 font-sans min-h-screen">
      {/* 1. Hero Breadcrumb Banner Section with Card Frame (Standard LSI Breadcrumb Style) */}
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
              src="/images/campus-activity/industry-visit/Amul-Factory-Visit.webp"
              alt="LSI Internship & Placements"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-45 brightness-95 contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/10 z-[1]" />
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Main Content Box matching Standard Hero Margins & Padding */}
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
                  Internship &amp; Placements
                </li>
              </ol>
            </nav>

            {/* Page Heading & Subtitle */}
            <div className="max-w-4xl space-y-3.5">
              <h1 className="breadcrumb-heading font-heading !text-[48px] !leading-[48px] tracking-tight font-normal text-white">
                Internship &amp; Placements at{" "}
                <span className="block text-[#f78924] mt-1 font-normal">
                  LSI Campus
                </span>
              </h1>

              <p className="font-body text-slate-200 text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed font-light">
                Bridging academic excellence with healthcare and lifestyle industry demand. Discover our corporate recruitment partnerships, clinical internships, and career placements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Scroll-Triggered Image Transition & Animated Statistics Section */}
      <ScrollTriggeredStatsSection />

      {/* 3. Recent Placement Profiles & Career Outcomes (10+ Placements Style) */}
      <StudentPlacementCardsSection />

      {/* 4. Internship & Placements FAQs */}
      <FaqSection items={industryPlacementFaqs} />
    </div>
  );
}
