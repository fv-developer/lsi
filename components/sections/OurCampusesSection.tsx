"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SplitText } from "@/components/common/SplitText";
import { campusesData } from "@/data/campusesData";

export interface CampusItem {
  id: string;
  name: string;
  locationTag: string;
  description: string;
  knowMoreLink: string;
  images: {
    url: string;
    alt: string;
    rotation: string;
    offset: string;
  }[];
}

const campusData: CampusItem[] = campusesData.map((campus) => ({
  id: campus.slug,
  name: campus.shortName,
  locationTag: campus.institutionName,
  description: campus.shortIntro,
  knowMoreLink: `/campuses/${campus.slug}`,
  images: [
    {
      url: campus.heroImage,
      alt: campus.heroImageAlt,
      rotation: "-rotate-6",
      offset: "translate-x-0 translate-y-2 z-10",
    },
    {
      url: campus.secondaryImage,
      alt: campus.secondaryImageAlt,
      rotation: "rotate-0",
      offset: "translate-x-12 sm:translate-x-16 -translate-y-4 z-20",
    },
    {
      url: campus.facilities[campus.facilities.length - 1]?.image ?? campus.heroImage,
      alt: campus.facilities[campus.facilities.length - 1]?.imageAlt ?? campus.heroImageAlt,
      rotation: "rotate-6",
      offset: "translate-x-24 sm:translate-x-32 translate-y-3 z-30",
    },
  ],
}));

export function OurCampusesSection() {
  const [activeCampusId, setActiveCampusId] = useState<string | null>(null);

  return (
    <section
      style={{
        background: "linear-gradient(145deg, rgb(87 104 168) 0%, rgb(25 32 72) 100%)",
      }}
      className="w-full relative py-16 sm:py-24 text-white overflow-hidden border-t border-white/10"
    >
      {/* Background ambient grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_60%,transparent_100%)]" />

      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-purple-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        {/* Main Section Heading with Reveal Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 sm:mb-14 flex flex-wrap items-end justify-between gap-4"
        >
          <SplitText
            text="Our Campuses"
            tag="h2"
            splitType="chars"
            textAlign="left"
            useScrollTrigger={true}
            delay={25}
            duration={0.7}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight uppercase font-heading leading-tight"
          />
          <Link
            href="/campus-tour"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/25 text-white text-sm font-medium hover:bg-white hover:text-[#181f3d] transition-all"
          >
            <span>Explore Campus Tour</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Accordion List Container */}
        <div
          onMouseLeave={() => setActiveCampusId(null)}
          className="w-full flex flex-col border-t border-white/10"
        >
          {campusData.map((campus) => {
            const isExpanded = activeCampusId === campus.id;

            return (
              <motion.div
                key={campus.id}
                onMouseEnter={() => setActiveCampusId(campus.id)}
                onClick={() => setActiveCampusId(isExpanded ? null : campus.id)}
                animate={{
                  backgroundColor: isExpanded
                    ? "rgba(25, 30, 65, 0.9)"
                    : "rgba(25, 30, 65, 0)",
                  borderRadius: isExpanded ? "24px" : "0px",
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className={`w-full overflow-hidden border-b border-white/10 cursor-pointer select-none transition-all duration-300 ${
                  isExpanded
                    ? "my-3 p-6 sm:p-8 md:p-10 shadow-2xl backdrop-blur-md border-t border-white/10"
                    : "py-6 sm:py-7 px-4 hover:bg-white/[0.02]"
                }`}
              >
                {/* Heading row in pure white with standalone top-right arrow icon */}
                <div className="flex items-center justify-between w-full group">
                  <h4 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading text-white tracking-tight">
                    {campus.name}
                  </h4>
                  <ArrowUpRight
                    className={`w-7 h-7 sm:w-9 sm:h-9 stroke-[2.5] transition-all duration-300 shrink-0 ml-4 ${
                      isExpanded
                        ? "text-emerald-400 rotate-45 scale-110"
                        : "text-white/70 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1"
                    }`}
                  />
                </div>

                {/* Expandable Body */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-1.5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                        {/* Left Column: Location Tag -> Paragraph Description */}
                        <div className="lg:col-span-6 flex flex-col items-start text-left">
                          <span className="text-xs sm:text-sm font-mono tracking-wider uppercase text-emerald-400 font-bold mb-1.5 block">
                            {campus.locationTag}
                          </span>

                          <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-normal line-clamp-2 max-w-xl">
                            {campus.description}
                          </p>

                          <Link
                            href={campus.knowMoreLink}
                            onClick={(e) => e.stopPropagation()}
                            className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f78924] text-white text-xs sm:text-sm font-medium hover:bg-[#e57816] transition-all shadow-md"
                          >
                            <span>Explore More</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </Link>
                        </div>

                        {/* Right Column: 3 Fanned Out Cards */}
                        <div className="lg:col-span-6 w-full flex items-center justify-center lg:justify-end">
                          <div className="relative w-[340px] sm:w-[440px] h-[210px] sm:h-[250px] flex items-center justify-center">
                            {/* Left Image (tilted left) */}
                            <motion.div
                              initial={{ opacity: 0, scale: 0.85 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.85 }}
                              transition={{ duration: 0.35, delay: 0.05 }}
                              className="absolute left-1/2 -translate-x-[125%] sm:-translate-x-[135%] top-5 w-[130px] sm:w-[160px] h-[170px] sm:h-[205px] rounded-2xl overflow-hidden border-2 border-white/20 shadow-xl -rotate-12 z-10 hover:scale-105 hover:z-40 transition-all duration-300"
                            >
                              <img
                                src={campus.images[0].url}
                                alt={campus.images[0].alt}
                                className="w-full h-full object-cover pointer-events-none"
                              />
                            </motion.div>

                            {/* Center Image (upright, front z-index) */}
                            <motion.div
                              initial={{ opacity: 0, scale: 0.85 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.85 }}
                              transition={{ duration: 0.35, delay: 0.1 }}
                              className="absolute left-1/2 -translate-x-1/2 top-0 w-[138px] sm:w-[168px] h-[180px] sm:h-[218px] rounded-2xl overflow-hidden border-2 border-white/30 shadow-2xl rotate-0 z-20 hover:scale-105 hover:z-40 transition-all duration-300"
                            >
                              <img
                                src={campus.images[1].url}
                                alt={campus.images[1].alt}
                                className="w-full h-full object-cover pointer-events-none"
                              />
                            </motion.div>

                            {/* Right Image (tilted right) */}
                            <motion.div
                              initial={{ opacity: 0, scale: 0.85 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.85 }}
                              transition={{ duration: 0.35, delay: 0.15 }}
                              className="absolute left-1/2 translate-x-[25%] sm:translate-x-[35%] top-5 w-[130px] sm:w-[160px] h-[170px] sm:h-[205px] rounded-2xl overflow-hidden border-2 border-white/20 shadow-xl rotate-12 z-10 hover:scale-105 hover:z-40 transition-all duration-300"
                            >
                              <img
                                src={campus.images[2].url}
                                alt={campus.images[2].alt}
                                className="w-full h-full object-cover pointer-events-none"
                              />
                            </motion.div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default OurCampusesSection;
