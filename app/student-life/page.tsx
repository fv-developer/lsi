import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import {
  VideoMaskedHeadingSection,
  AnimatedGallerySection,
  ClubsCommitteesSection,
  RecentActivitiesStackSection,
  ClassroomSessionsSection,
  StudentLifeFaqSection,
} from "@/components/sections";

export const metadata: Metadata = {
  title: "Student Life | LSI - Leadership & Sustainability Institute",
  description:
    "Experience a dynamic, holistic campus environment at LSI designed to foster leadership, creativity, collaboration, and personal growth across our Mumbai campuses.",
};

export default function StudentLifePage() {
  return (
    <div className="w-full bg-white text-zinc-900 font-sans">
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
              src="/images/campus-activity/club-activity/Club-Activities-4.webp"
              alt="LSI Student Life"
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
              <ol className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300">
                <li>
                  <Link
                    href="/"
                    className="hover:text-[#f9d868] transition-colors flex items-center gap-1"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </li>
                <li className="text-[#f9d868] font-semibold" aria-current="page">
                  Student Life
                </li>
              </ol>
            </nav>

            {/* Page Heading & Subtitle */}
            <div className="max-w-4xl space-y-3.5">
              <h1 className="breadcrumb-heading font-heading !text-[48px] !leading-[48px] tracking-tight font-normal text-white">
                Student Life at{" "}
                <span className="block text-[#f9d868] mt-1 font-normal">
                  LSI Campus
                </span>
              </h1>

              <p className="font-body text-slate-200 text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed font-light">
                Immerse yourself in experiential learning, celebrity masterclasses, hospital internships, sports events, and vibrant student community clubs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Experiential Learning Display Heading (Masked Video), Checkerboard Amenities & Stats Counter */}
      <VideoMaskedHeadingSection />

      {/* 3. 3D Animated Scrolling Gallery (Pure scroll effect, no text) */}
      <AnimatedGallerySection />

      {/* 4. Clubs & Committees @LSI (Dark Grid bg-zinc-950, 6 Sidebar Tabs, Card Carousel with Controls) */}
      <ClubsCommitteesSection />

      {/* 6. Celebrate Campus Engagements (White Background, Pinned Stacking Cards) */}
      <RecentActivitiesStackSection />

      {/* 7. Classroom Sessions (Teal-to-Plum Gradient Background, 01-04 Connected Module Bar) */}
      <ClassroomSessionsSection />

      {/* 8. Frequently Asked Questions (White Background, 3 Pill Tabs on Left, Smooth Expandable Accordion on Right) */}
      <StudentLifeFaqSection />
    </div>
  );
}
