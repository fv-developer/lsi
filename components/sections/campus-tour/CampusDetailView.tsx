"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import type { CampusData } from "@/data/campusesData";
import { SplitText } from "@/components/common/SplitText";

interface CampusDetailViewProps {
  campus: CampusData;
  otherCampuses: CampusData[];
}

export function CampusDetailView({
  campus,
  otherCampuses,
}: CampusDetailViewProps) {
  const [activeFacilityId, setActiveFacilityId] = useState<string>(
    campus.facilities[0]?.id ?? ""
  );

  const activeFacility =
    campus.facilities.find((f) => f.id === activeFacilityId) ??
    campus.facilities[0];

  return (
    <div className="w-full bg-white text-zinc-900">
      {/* 1. Editorial Campus Overview */}
      <section className="w-full py-16 sm:py-24 bg-white border-b border-zinc-200/80">
        <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#314b83]">
                  Campus Overview
                </p>
                <div className="w-12 h-[2px] bg-[#f78924] mt-3" />
              </div>

              <h2 className="font-heading !text-[32px] sm:!text-[42px] !leading-[1.14] font-normal text-zinc-950 tracking-tight">
                {campus.tagline}
              </h2>

              <p className="text-zinc-600 text-[17px] sm:text-[18px] leading-[28px] font-light">
                {campus.fullIntro}
              </p>

              {/* Connectivity & Institutional Details Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-zinc-200">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#314b83] block mb-1.5">
                    Institution
                  </span>
                  <p className="text-sm sm:text-[15px] text-zinc-800 leading-relaxed">
                    {campus.institutionName}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#314b83] block mb-1.5">
                    Transit &amp; Access
                  </span>
                  <p className="text-sm sm:text-[15px] text-zinc-800 leading-relaxed">
                    {campus.nearestTransit}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Secondary Architectural Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative aspect-[4/3] w-full rounded-[20px] overflow-hidden shadow-xl bg-zinc-900">
                <Image
                  src={campus.secondaryImage}
                  alt={campus.secondaryImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#f78924] font-semibold block">
                    Featured Space
                  </span>
                  <p className="text-base font-medium mt-0.5">
                    {campus.secondaryCaption}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Infrastructure & Facilities — Interactive Architectural Explorer + Bento Gallery */}
      <section
        id="infrastructure"
        className="w-full py-20 sm:py-28 bg-[#f8f9fc] border-b border-zinc-200/80"
      >
        <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12">
          {/* Section Heading */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f78924] mb-3">
                Infrastructure &amp; Facilities
              </p>
              <SplitText
                text="Spaces Designed for Practical Mastery"
                tag="h2"
                splitType="words"
                textAlign="left"
                useScrollTrigger={true}
                delay={30}
                duration={0.75}
                className="font-heading !text-[32px] sm:!text-[42px] !leading-[1.12] font-normal text-[#314b83] tracking-tight max-w-3xl"
              />
            </div>
            <p className="text-zinc-600 text-sm sm:text-base max-w-md font-light leading-relaxed">
              Select any facility below to inspect the laboratories, classrooms, libraries, and student spaces available at {campus.shortName}.
            </p>
          </div>

          {/* Interactive Facility Explorer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Index List (5 cols) */}
            <div className="lg:col-span-5 flex flex-col border-t border-zinc-300/80">
              {campus.facilities.map((facility, idx) => {
                const isActive = facility.id === activeFacility.id;
                const num = String(idx + 1).padStart(2, "0");

                return (
                  <button
                    key={facility.id}
                    type="button"
                    onClick={() => setActiveFacilityId(facility.id)}
                    className={`group w-full text-left py-4 sm:py-5 px-4 border-b border-zinc-300/80 transition-all cursor-pointer flex items-start justify-between gap-4 ${
                      isActive
                        ? "bg-[#181f3d] text-white rounded-xl my-1 border-transparent shadow-lg"
                        : "hover:bg-white text-zinc-900"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`text-xs font-mono mt-1 ${
                          isActive ? "text-[#f78924]" : "text-zinc-400"
                        }`}
                      >
                        {num}
                      </span>
                      <div>
                        <span
                          className={`text-[11px] uppercase tracking-[0.14em] block mb-0.5 ${
                            isActive ? "text-white/65" : "text-[#314b83]"
                          }`}
                        >
                          {facility.category}
                        </span>
                        <span className="font-heading text-base sm:text-lg font-normal block leading-snug">
                          {facility.title}
                        </span>
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 mt-1.5 transition-transform ${
                        isActive
                          ? "text-[#f78924] translate-x-0.5"
                          : "text-zinc-400 group-hover:translate-x-1"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Active Facility Visual Stage (7 cols) */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFacility.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white rounded-[22px] overflow-hidden border border-zinc-200/90 shadow-xl"
                >
                  <div className="relative w-full aspect-[16/10] bg-zinc-900">
                    <Image
                      src={activeFacility.image}
                      alt={activeFacility.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-white">
                      <span className="text-xs uppercase tracking-[0.16em] bg-black/50 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-full">
                        {activeFacility.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-5">
                    <h3 className="font-heading !text-[26px] sm:!text-[30px] !leading-[1.2] font-normal text-zinc-950">
                      {activeFacility.title}
                    </h3>
                    <p className="text-zinc-600 text-[16px] leading-[26px] font-light">
                      {activeFacility.description}
                    </p>

                    <div className="pt-4 border-t border-zinc-200 flex flex-wrap gap-x-6 gap-y-2.5">
                      {activeFacility.specs.map((spec) => (
                        <span
                          key={spec}
                          className="text-xs sm:text-sm font-medium text-[#314b83] pl-3 border-l-2 border-[#f78924]"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Asymmetric Architectural Photo Gallery */}
          <div className="mt-16 sm:mt-20">
            <div className="flex items-center justify-between mb-6">
              <h5 className="font-heading text-[#314b83]">
                Inside {campus.shortName}
              </h5>
              <span className="text-xs uppercase tracking-[0.16em] text-zinc-500">
                Campus Gallery
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
              {campus.gallery.map((photo, index) => {
                const colSpan =
                  photo.span === "wide" ? "md:col-span-7" : "md:col-span-5";

                return (
                  <motion.div
                    key={`${photo.caption}-${index}`}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: index * 0.06 }}
                    className={`${colSpan} relative h-[260px] sm:h-[320px] rounded-[20px] overflow-hidden bg-zinc-900 group`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                    <p className="absolute bottom-4 left-5 right-5 text-sm font-medium text-white tracking-wide">
                      {photo.caption}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Programs Offered at This Campus — Sticky Dark Gradient Card Stack */}
      <section id="programs" className="w-full py-20 sm:py-28 bg-white border-b border-zinc-200/80">
        <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f78924] mb-3">
                Academic Offerings
              </p>
              <SplitText
                text={`Programmes at ${campus.shortName}`}
                tag="h2"
                splitType="words"
                textAlign="left"
                useScrollTrigger={true}
                delay={30}
                duration={0.75}
                className="font-heading !text-[32px] sm:!text-[42px] !leading-[1.12] font-normal text-[#314b83] tracking-tight"
              />
            </div>
            <p className="text-zinc-600 text-sm sm:text-base max-w-md font-light leading-relaxed">
              Showing only the LSI degree and diploma programmes conducted at {campus.name}.
            </p>
          </div>

          {/* Horizontal Dark Gradient Card Stack (Matching News & Events Card Design) */}
          <div className="space-y-6">
            {campus.programs.map((program, index) => (
              <motion.article
                key={program.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: (index % 4) * 0.08,
                  ease: "easeOut",
                }}
                style={{
                  background:
                    "linear-gradient(125deg, #03401e 0%, #074627 55%, #16294f 100%)",
                }}
                className="group rounded-[24px] sm:rounded-[28px] border border-white/10 p-4 sm:p-5 lg:p-6 shadow-[0_4px_24px_rgba(3,64,30,0.22)] hover:shadow-[0_12px_40px_rgba(3,64,30,0.32)] hover:border-white/25 transition-all duration-300 flex flex-col md:flex-row items-stretch md:items-center gap-5 sm:gap-6 lg:gap-7 text-white"
              >
                {/* Left Thumbnail Image */}
                <Link
                  href={program.href}
                  className="relative w-full md:w-[260px] lg:w-[290px] xl:w-[320px] h-[200px] sm:h-[220px] rounded-[18px] sm:rounded-[20px] overflow-hidden shrink-0 bg-neutral-900 block border border-white/10"
                >
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                {/* Main Content Section */}
                <div className="flex-1 min-w-0 flex flex-col justify-between self-stretch py-1">
                  <div>
                    {/* Level Pill Badge */}
                    <div className="mb-2">
                      <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-medium bg-white/15 text-white border border-white/15 tracking-wide">
                        {program.level}
                      </span>
                    </div>

                    {/* Programme Heading */}
                    <h3 className="!text-[22px] sm:!text-[24px] lg:!text-[26px] !leading-[1.25] font-bold font-heading text-white tracking-tight line-clamp-2 group-hover:text-[#f89031] transition-colors">
                      <Link href={program.href}>{program.title}</Link>
                    </h3>

                    {/* Summary Description */}
                    <p className="text-xs sm:text-sm text-emerald-50/80 line-clamp-2 mt-2 leading-relaxed font-normal">
                      {program.summary}
                    </p>
                  </div>

                  {/* Bottom Row: Duration + Eligibility + Know More Button */}
                  <div className="mt-5 pt-3.5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-xs sm:text-sm">
                      <div>
                        <span className="text-[11px] sm:text-xs text-emerald-200/70 font-normal block">
                          Duration
                        </span>
                        <span className="font-semibold text-white block mt-0.5">
                          {program.duration}
                        </span>
                      </div>

                      <div>
                        <span className="text-[11px] sm:text-xs text-emerald-200/70 font-normal block">
                          Eligibility
                        </span>
                        <span className="font-semibold text-white block mt-0.5">
                          {program.eligibility}
                        </span>
                      </div>
                    </div>

                    {/* Know More Button */}
                    <div className="group/btn flex items-center gap-2 cursor-pointer shrink-0 self-end sm:self-center">
                      <Link
                        href={program.href}
                        className="bg-[#f78924] hover:bg-[#f69740] text-white font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-[10px] transition-colors shadow-sm capitalize inline-flex items-center justify-center"
                      >
                        Know More
                      </Link>

                      <Link
                        href={program.href}
                        aria-label={`Know More about ${program.title}`}
                        className="w-10 h-10 bg-white border border-white/20 text-[#03401e] rounded-[10px] flex items-center justify-center shadow-sm hover:bg-neutral-100 transition-colors shrink-0 group/arrow"
                      >
                        <span className="icon-3d-container">
                          <span className="icon-3d-front">
                            <ArrowUpRight className="w-4 h-4 text-[#03401e]" />
                          </span>
                          <span className="icon-3d-back">
                            <ArrowUpRight className="w-4 h-4 text-[#03401e]" />
                          </span>
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Campus Experience — Deep LSI Gradient Band */}
      <section
        id="experience"
        className="w-full py-20 sm:py-28 text-white relative overflow-hidden"
        style={{
          background:
            "linear-gradient(145deg, rgb(50, 68, 108) 0%, rgb(24, 31, 61) 55%, rgb(38, 84, 18) 100%)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "38px 38px",
          }}
        />

        <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f78924]">
                Campus Experience
              </p>
              <h2 className="font-heading !text-[32px] sm:!text-[42px] !leading-[1.12] font-normal text-white tracking-tight">
                {campus.experience.headline}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-white/80 text-base sm:text-[17px] leading-relaxed font-light">
                {campus.experience.description}
              </p>
            </div>
          </div>

          {/* 3 Editorial Experience Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {campus.experience.highlights.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="flex flex-col bg-white/[0.06] backdrop-blur-sm border border-white/15 rounded-[20px] overflow-hidden group"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/40">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#f78924] font-semibold">
                      {item.subtitle}
                    </span>
                    <h4 className="font-heading !text-[22px] !leading-[1.25] font-normal text-white mt-1.5">
                      {item.title}
                    </h4>
                    <p className="text-sm text-white/75 leading-relaxed font-light mt-2.5">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Environment Summary Strip */}
          <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-6">
            {campus.experience.environmentPoints.map((point) => (
              <div key={point.label}>
                <span className="text-xs uppercase tracking-[0.16em] text-[#f78924] font-semibold block">
                  {point.label}
                </span>
                <p className="text-sm sm:text-base text-white/90 mt-1 font-light">
                  {point.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Explore Other LSI Campuses */}
      <section className="w-full py-16 sm:py-20 bg-[#f8f9fc] border-b border-zinc-200/80">
        <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#314b83] mb-1.5">
                Continue Your Tour
              </p>
              <h4 className="font-heading !text-[26px] sm:!text-[32px] font-normal text-zinc-950">
                Explore Other LSI Campuses
              </h4>
            </div>
            <Link
              href="/campus-tour"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#314b83] hover:text-[#f78924] transition-colors"
            >
              <span>View All 4 Campuses</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {otherCampuses.map((other) => (
              <Link
                key={other.slug}
                href={`/campuses/${other.slug}`}
                className="group bg-white rounded-[18px] overflow-hidden border border-zinc-200/90 hover:border-[#314b83]/40 hover:shadow-xl transition-all flex flex-col"
              >
                <div className="relative aspect-[16/9] w-full bg-zinc-900 overflow-hidden">
                  <Image
                    src={other.heroImage}
                    alt={other.heroImageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 text-xs font-mono text-[#f78924]">
                    {other.index} · {other.area}
                  </span>
                </div>
                <div className="p-5 flex items-center justify-between gap-3">
                  <div>
                    <h5 className="font-heading !text-[18px] text-zinc-950 group-hover:text-[#314b83] transition-colors">
                      {other.shortName}
                    </h5>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      {other.programs.length} Programmes Offered
                    </p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-[#f78924] shrink-0 transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Call to Action Section */}
      <section className="w-full py-20 sm:py-24 bg-white">
        <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12">
          <div
            className="rounded-[24px] p-8 sm:p-12 lg:p-16 text-white relative overflow-hidden"
            style={{
              background:
                "linear-gradient(145deg, rgb(50, 68, 108) 0%, rgb(55, 108, 16) 100%)",
            }}
          >
            {/* Subtle Small Grid Overlay */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f78924]">
                  Admissions &amp; Campus Visits
                </p>
                <h3
                  className="font-heading !text-[25px] !leading-[32px] font-normal text-white tracking-tight"
                  style={{ fontSize: "25px", lineHeight: "32px" }}
                >
                  Begin your journey at {campus.shortName}
                </h3>
                <p className="text-white/75 text-base sm:text-lg font-light max-w-2xl leading-relaxed">
                  Connect with our admissions team to tour {campus.name}, review eligibility for AY 2026–27, or start your application online.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3.5">
                <Link
                  href="/apply"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#f78924] text-white text-sm sm:text-base font-medium hover:bg-[#e57816] transition-all shadow-lg"
                >
                  <span>Apply Now</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/programs"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#181f3d] text-sm sm:text-base font-medium hover:bg-zinc-100 transition-all"
                >
                  <span>Explore Programs</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CampusDetailView;
