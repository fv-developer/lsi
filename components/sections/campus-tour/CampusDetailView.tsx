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
      {/* 1. Minimal Campus Overview */}
      <section className="w-full py-14 sm:py-20 bg-white border-b border-zinc-200/80">
        <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-5"
            >
              <h2 className="font-heading !text-[30px] sm:!text-[38px] !leading-[1.15] font-normal text-zinc-950 tracking-tight">
                Overview
              </h2>

              <p className="text-zinc-600 text-[16px] sm:text-[17px] leading-[26px] font-light">
                {campus.shortIntro}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5 border-t border-zinc-200">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#314b83] block mb-1">
                    Location
                  </span>
                  <p className="text-sm text-zinc-800">{campus.location}</p>
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#314b83] block mb-1">
                    Transit &amp; Access
                  </span>
                  <p className="text-sm text-zinc-800">{campus.nearestTransit}</p>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Clean Campus Image */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative aspect-[4/3] w-full rounded-[20px] overflow-hidden shadow-lg bg-zinc-900">
                <Image
                  src={campus.secondaryImage}
                  alt={campus.secondaryImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Infrastructure & Facilities - Left Hover List + Right Image Only */}
      <section
        id="infrastructure"
        className="w-full py-16 sm:py-24 bg-[#f8f9fc] border-b border-zinc-200/80"
      >
        <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12">
          {/* Minimal Section Heading */}
          <div className="mb-10 sm:mb-12">
            <SplitText
              text="Infrastructure & Facilities"
              tag="h2"
              splitType="words"
              textAlign="left"
              useScrollTrigger={true}
              delay={30}
              duration={0.75}
              className="font-heading !text-[30px] sm:!text-[40px] !leading-[1.12] font-normal text-[#314b83] tracking-tight max-w-2xl"
            />
          </div>

          {/* Left Content List (hover to change image) | Right Image Only */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Side: Minimal Facility List */}
            <div className="lg:col-span-5 flex flex-col border-t border-zinc-200">
              {campus.facilities.map((facility, idx) => {
                const isActive = facility.id === activeFacility.id;
                const num = String(idx + 1).padStart(2, "0");

                return (
                  <button
                    key={facility.id}
                    type="button"
                    onMouseEnter={() => setActiveFacilityId(facility.id)}
                    onFocus={() => setActiveFacilityId(facility.id)}
                    onClick={() => setActiveFacilityId(facility.id)}
                    className={`group w-full text-left py-3.5 px-3 border-b border-zinc-200 border-l-2 transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                      isActive
                        ? "border-l-[#f78924] bg-white/80"
                        : "border-l-transparent hover:bg-white/50"
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span
                        className={`text-[11px] font-mono mt-0.5 shrink-0 ${
                          isActive ? "text-[#f78924]" : "text-zinc-400"
                        }`}
                      >
                        {num}
                      </span>
                      <div className="min-w-0 space-y-0.5">
                        <span
                          className={`font-heading text-sm sm:text-[15px] font-medium block truncate transition-colors ${
                            isActive ? "text-[#181f3d]" : "text-zinc-800"
                          }`}
                        >
                          {facility.title}
                        </span>
                        <p className="text-xs text-zinc-500 font-light truncate">
                          {facility.description}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                        isActive
                          ? "text-[#f78924] translate-x-0.5"
                          : "text-zinc-400 group-hover:translate-x-0.5"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Side: Image Only (changes on hover) */}
            <div className="lg:col-span-7 lg:sticky lg:top-28">
              <div className="relative w-full aspect-[16/11] rounded-[22px] overflow-hidden bg-zinc-900 shadow-xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFacility.id}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeFacility.image}
                      alt={activeFacility.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover object-center"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Programmes Offered at This Campus (Minimal Cards) */}
      <section
        id="programs"
        className="w-full py-16 sm:py-22 bg-white border-b border-zinc-200/80"
      >
        <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="mb-10 sm:mb-12">
            <SplitText
              text={`Programmes at ${campus.shortName}`}
              tag="h2"
              splitType="words"
              textAlign="left"
              useScrollTrigger={true}
              delay={30}
              duration={0.75}
              className="font-heading !text-[30px] sm:!text-[40px] !leading-[1.12] font-normal text-[#314b83] tracking-tight"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {campus.programs.map((program) => (
              <Link
                key={program.id}
                href={program.href}
                style={{
                  background:
                    "linear-gradient(125deg, #03401e 0%, #074627 55%, #16294f 100%)",
                }}
                className="group relative overflow-hidden rounded-[20px] border border-white/10 p-5 sm:p-6 text-white shadow-md hover:shadow-xl transition-all flex flex-col justify-between gap-5"
              >
                {/* Small Gradient-Faded Grid Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                    maskImage:
                      "radial-gradient(ellipse 85% 80% at 85% 15%, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.3) 55%, transparent 100%)",
                    WebkitMaskImage:
                      "radial-gradient(ellipse 85% 80% at 85% 15%, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.3) 55%, transparent 100%)",
                  }}
                />

                <div className="relative z-10 space-y-3">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-medium bg-white/15 text-white border border-white/15">
                    {program.level}
                  </span>
                  <h3 className="!text-[20px] !leading-[1.3] font-heading font-normal text-white group-hover:text-[#f89031] transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75 font-light">
                    {program.duration}
                  </p>
                </div>

                <div className="relative z-10 pt-4 border-t border-white/15 flex items-center">
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#f78924] group-hover:text-[#ffa54c] transition-colors whitespace-nowrap">
                    Know More
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Explore Other LSI Campuses */}
      <section className="w-full py-14 sm:py-18 bg-[#f8f9fc]">
        <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <h4 className="font-heading !text-[24px] sm:!text-[30px] font-normal text-zinc-950">
              Explore Other LSI Campuses
            </h4>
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
                className="group bg-white rounded-[18px] overflow-hidden border border-zinc-200/90 hover:border-[#314b83]/40 hover:shadow-lg transition-all flex flex-col"
              >
                <div className="relative aspect-[16/9] w-full bg-zinc-900 overflow-hidden">
                  <Image
                    src={other.heroImage}
                    alt={other.heroImageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                  <div>
                    <h5 className="font-heading !text-[18px] text-zinc-950 group-hover:text-[#314b83] transition-colors">
                      {other.shortName}
                    </h5>
                    <p className="text-xs text-zinc-500 mt-0.5">{other.area}</p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-[#f78924] shrink-0 transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default CampusDetailView;
