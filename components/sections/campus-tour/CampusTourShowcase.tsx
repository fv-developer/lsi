"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { campusesData } from "@/data/campusesData";
import { TextGradientScroll } from "@/components/ui/text-gradient-scroll";
import { SplitText } from "@/components/common/SplitText";

export function CampusTourShowcase() {
  return (
    <div className="w-full bg-white text-zinc-900">
      {/* 1. Editorial Intro & Architectural Overview */}
      <section className="w-full bg-white pt-14 sm:pt-20 pb-12 sm:pb-16 border-b border-zinc-200/80">
        <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#314b83]">
                Four Mumbai Campuses
              </p>
              <div className="w-12 h-[2px] bg-[#f78924] mt-3" />
            </div>

            <div className="lg:col-span-9 space-y-10">
              <TextGradientScroll
                text="LSI partners with four University of Mumbai-affiliated autonomous colleges across Mumbai—giving every student access to clinical laboratories, research libraries, auditoriums, and thriving campus communities close to home."
                type="letter"
                textOpacity="soft"
                className="text-2xl sm:text-3xl lg:text-[40px] font-normal tracking-tight leading-[1.28] text-zinc-900 text-left justify-start w-full"
              />

              {/* Clean Typographic Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-zinc-200">
                {[
                  { value: "04", label: "Mumbai Campuses" },
                  { value: "NAAC A/A++", label: "Autonomous Partners" },
                  { value: "24+", label: "Labs & Learning Spaces" },
                  { value: "100%", label: "Practical Exposure" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="font-heading text-2xl sm:text-3xl font-normal text-[#314b83] tracking-tight">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm text-zinc-500 mt-1 font-normal">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Alternating Asymmetric Editorial Campus Chapters */}
      <section className="w-full bg-white">
        {campusesData.map((campus, idx) => {
          const isEven = idx % 2 === 1;

          return (
            <article
              key={campus.slug}
              id={campus.slug}
              className={`w-full py-16 sm:py-24 lg:py-28 border-b border-zinc-200/80 scroll-mt-24 ${
                isEven ? "bg-[#f8f9fc]" : "bg-white"
              }`}
            >
              <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12">
                {/* Chapter Top Meta Line */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 sm:mb-12 border-b border-zinc-200"
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="font-heading text-4xl sm:text-5xl font-light text-[#f78924] leading-none">
                      {campus.index}
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#314b83]">
                        {campus.location}
                      </p>
                      <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">
                        {campus.accreditation}
                      </p>
                    </div>
                  </div>

                  {campus.partnerLogo && (
                    <div className="relative h-14 w-36 sm:h-16 sm:w-44 bg-white rounded-xl border border-zinc-200/80 shadow-sm px-3 py-1.5 flex items-center justify-center">
                      <Image
                        src={campus.partnerLogo}
                        alt={campus.institutionName}
                        fill
                        sizes="180px"
                        className="object-contain p-1.5"
                      />
                    </div>
                  )}
                </motion.div>

                {/* Main Asymmetric Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
                  {/* Visual Column (7 cols) — Asymmetric 2-Photo Editorial Composition with Curtain Reveal */}
                  <div
                    className={`lg:col-span-7 flex flex-col ${isEven ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <div className="relative flex-1 flex flex-col">
                      {/* Primary Full-Width Architectural Photo with Clip-Path + Scale Reveal */}
                      <motion.div
                        initial={{ clipPath: "inset(100% 0% 0% 0%)", opacity: 0.4 }}
                        whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        className="relative w-full flex-1 min-h-[260px] sm:min-h-[310px] rounded-[20px] overflow-hidden bg-zinc-900 shadow-xl"
                      >
                        <Link
                          href={`/campuses/${campus.slug}`}
                          className="block relative w-full h-full min-h-[260px] sm:min-h-[310px] group"
                        >
                          <motion.div
                            initial={{ scale: 1.15 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute inset-0"
                          >
                            <Image
                              src={campus.heroImage}
                              alt={campus.heroImageAlt}
                              fill
                              sizes="(max-width: 1024px) 100vw, 58vw"
                              className="object-cover object-center group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                            />
                          </motion.div>
                          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                            <span className="text-xs sm:text-sm uppercase tracking-[0.14em] text-white/90 font-medium">
                              {campus.shortName}
                            </span>
                            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium bg-white/15 backdrop-blur-md border border-white/25 px-3.5 py-1.5 rounded-full">
                              View Campus
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </Link>
                      </motion.div>

                      {/* Secondary Inset Infrastructure Photo + Transit Note */}
                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch shrink-0">
                        <motion.div
                          initial={{ clipPath: "inset(100% 0% 0% 0%)", opacity: 0.4 }}
                          whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
                          viewport={{ once: true, margin: "-60px" }}
                          transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                          className="sm:col-span-7 relative aspect-[16/9] sm:aspect-auto sm:min-h-[126px] rounded-[16px] overflow-hidden bg-zinc-900 group"
                        >
                          <motion.div
                            initial={{ scale: 1.14 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 1.05, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute inset-0"
                          >
                            <Image
                              src={campus.secondaryImage}
                              alt={campus.secondaryImageAlt}
                              fill
                              sizes="(max-width: 1024px) 100vw, 35vw"
                              className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                            />
                          </motion.div>
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                          <p className="absolute bottom-3 left-4 right-4 text-xs font-medium text-white tracking-wide">
                            {campus.secondaryCaption}
                          </p>
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, y: 18 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-60px" }}
                          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="sm:col-span-5 rounded-[16px] bg-[#181f3d] text-white p-4 flex flex-col justify-between gap-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] uppercase tracking-[0.16em] text-[#f78924] font-semibold">
                              Connectivity
                            </span>
                            <span className="text-[10px] uppercase tracking-[0.12em] text-white/50 font-medium">
                              Nearby
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {campus.transitTags.map((tag) => (
                              <span
                                key={tag}
                                className="inline-flex items-center px-2.5 py-1 rounded-md bg-white/[0.08] border border-white/15 text-[11px] font-normal text-white/90 leading-none"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </div>

                  {/* Content Column (5 cols) */}
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className={`lg:col-span-5 h-full flex flex-col justify-between gap-6 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div>
                      <h2
                        className="font-heading !text-[25px] !leading-[32px] font-normal text-zinc-950 tracking-tight"
                        style={{ fontSize: "25px", lineHeight: "32px" }}
                      >
                        <SplitText
                          text={campus.name}
                          tag="span"
                          splitType="words"
                          textAlign="left"
                          useScrollTrigger={true}
                          delay={40}
                          duration={0.7}
                          ease="power3.out"
                          from={{ opacity: 0, y: 20 }}
                          to={{ opacity: 1, y: 0 }}
                        />
                      </h2>
                      <p className="text-sm font-medium text-[#314b83] mt-2">
                        {campus.tagline}
                      </p>
                      <p className="text-zinc-600 text-[16px] sm:text-[17px] leading-[26px] font-light mt-4">
                        {campus.shortIntro}
                      </p>
                    </div>

                    {/* Key Infrastructure & Facilities — Clean Editorial List */}
                    <div className="pt-5 border-t border-zinc-200">
                      <h5 className="font-heading !text-[15px] uppercase tracking-[0.14em] text-[#314b83] mb-3.5">
                        Key Infrastructure &amp; Facilities
                      </h5>
                      <ul className="flex flex-col space-y-2.5">
                        {campus.keyFacilitiesSummary.slice(0, 5).map((facility) => (
                          <li
                            key={facility}
                            className="flex items-center gap-2.5 text-sm text-zinc-700 leading-snug"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[#f78924] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{facility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Prominent Explore More CTA (Matching Homepage Program Card Button Style) */}
                    <div className="pt-4 border-t border-zinc-200 flex flex-wrap items-center gap-5">
                      <div className="group flex items-center gap-2.5 cursor-pointer">
                        <Link
                          href={`/campuses/${campus.slug}`}
                          className="bg-[#f78924] hover:bg-[#f69740] text-white font-medium text-sm sm:text-base px-7 py-3 rounded-[10px] transition-colors shadow-lg capitalize inline-flex items-center justify-center"
                        >
                          Explore More
                        </Link>

                        <Link
                          href={`/campuses/${campus.slug}`}
                          aria-label={`Explore ${campus.name}`}
                          className="w-12 h-12 bg-white text-[#0b1428] border border-zinc-200/90 rounded-[10px] flex items-center justify-center shadow-lg hover:bg-zinc-100 transition-colors shrink-0"
                        >
                          <span className="icon-3d-container">
                            <span className="icon-3d-front">
                              <ArrowUpRight className="w-5 h-5 text-[#0b1428]" />
                            </span>
                            <span className="icon-3d-back">
                              <ArrowUpRight className="w-5 h-5 text-[#0b1428]" />
                            </span>
                          </span>
                        </Link>
                      </div>

                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#314b83] hover:text-[#f78924] transition-colors px-2 py-2"
                      >
                        <span>Book a Campus Visit</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* 3. At-a-Glance Campus Comparison Matrix (Deep Navy Canvas) */}
      <section className="w-full py-12 sm:py-16 bg-[#181f3d] text-white relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />

        <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f78924] mb-2">
              Compare Locations
            </p>
            <SplitText
              text="FIND THE CAMPUS BUILT FOR YOUR PATH"
              tag="h2"
              splitType="words"
              textAlign="left"
              useScrollTrigger={true}
              delay={35}
              duration={0.75}
              className="font-heading !text-[26px] sm:!text-[34px] !leading-[1.15] font-normal uppercase text-white tracking-tight"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-white/20 text-[11px] uppercase tracking-[0.14em] text-white/60">
                  <th className="py-3 pr-6 font-medium">Campus</th>
                  <th className="py-3 px-6 font-medium">Location</th>
                  <th className="py-3 px-6 font-medium">Signature Strengths</th>
                  <th className="py-3 pl-6 text-right font-medium">Explore</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {campusesData.map((campus) => (
                  <tr
                    key={campus.slug}
                    className="group hover:bg-white/[0.04] transition-colors"
                  >
                    <td className="py-3.5 pr-6 align-middle">
                      <span className="text-xs font-mono text-[#f78924] mr-2">
                        {campus.index}
                      </span>
                      <span className="font-heading text-sm sm:text-base text-white">
                        {campus.shortName}
                      </span>
                    </td>
                    <td className="py-3.5 px-6 align-middle text-xs sm:text-sm text-white/75">
                      {campus.location}
                    </td>
                    <td className="py-3.5 px-6 align-middle text-xs sm:text-sm text-white/75 max-w-md">
                      {campus.keyFacilitiesSummary.slice(0, 2).join(" · ")}
                    </td>
                    <td className="py-3.5 pl-6 align-middle text-right">
                      <Link
                        href={`/campuses/${campus.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#f78924] hover:text-white transition-colors"
                      >
                        <span>Tour Campus</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Visit & Admissions Call to Action */}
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
                  Experience LSI In Person
                </p>
                <h3
                  className="font-heading !text-[25px] !leading-[32px] font-normal text-white tracking-tight"
                  style={{ fontSize: "25px", lineHeight: "32px" }}
                >
                  Ready to step onto an LSI campus?
                </h3>
                <p className="text-white/80 text-base sm:text-lg font-light max-w-2xl leading-relaxed">
                  Schedule a guided walkthrough of our laboratories, classrooms, and student spaces, or speak with our academic counsellors to select the campus and programme best aligned with your career goals.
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

export default CampusTourShowcase;
