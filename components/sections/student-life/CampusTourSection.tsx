"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CampusFacilityItem {
  id: string;
  title: string;
  image: string;
}

const facilityItems: CampusFacilityItem[] = [
  {
    id: "fac-1",
    title: "Smart Classrooms & Lecture Theatres",
    image: "/images/campus-activity/masterclass/Mindful-Eating-Masterclass.webp",
  },
  {
    id: "fac-2",
    title: "High-Tech Computing & AI Labs",
    image: "/images/campus-activity/masterclass/Millet-Masterclass-with-Priyanka-Vithlani.webp",
  },
  {
    id: "fac-3",
    title: "Central Library & Digital Resource Centre",
    image: "/images/campus-activity/club-activity/Club-Activities-4.webp",
  },
  {
    id: "fac-4",
    title: "Clinical Nutrition & Diagnostic Suites",
    image: "/images/campus-activity/workshop/First-Aid.webp",
  },
  {
    id: "fac-5",
    title: "Therapeutic Culinary Kitchens & Herb Gardens",
    image: "/images/campus-activity/industry-visit/National-Food-Laboratory-Visit.webp",
  },
  {
    id: "fac-6",
    title: "Student Lounges & Open Collaboration Arenas",
    image: "/images/campus-activity/in-house-event/Samagra.webp",
  },
];

export function CampusTourSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const handlePrev = () => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: -380, behavior: "smooth" });
  };

  const handleNext = () => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: 380, behavior: "smooth" });
  };

  return (
    <section
      id="campus-tour"
      className="bg-zinc-950 text-white py-[100px] relative overflow-hidden border-t border-zinc-900 font-sans"
    >
      <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        {/* Header with Title and Prev/Next buttons */}
        <div className="w-full flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl text-left">
            <h2 className="font-display font-medium text-[32px] sm:text-[48px] tracking-tight leading-[40px] sm:leading-[52px] text-white mb-3">
              Campus Tour.
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed">
              Explore the state-of-the-art infrastructure, high-tech diagnostic laboratories, smart lecture theatres, and open collaboration spaces across our Mumbai campuses.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={handlePrev}
              aria-label="Previous campus facilities"
              className="w-11 h-11 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-700 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next campus facilities"
              className="w-11 h-11 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-700 transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Facilities Slider */}
        <div
          ref={scrollRef}
          className="flex items-stretch gap-6 overflow-x-auto pb-6 no-scrollbar scroll-smooth snap-x snap-mandatory"
        >
          {facilityItems.map((item) => (
            <div
              key={item.id}
              className="w-[300px] sm:w-[350px] md:w-[380px] shrink-0 snap-start flex flex-col group cursor-pointer"
            >
              <div className="relative h-[240px] sm:h-[280px] md:h-[300px] w-full rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 mb-4">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 300px, 380px"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <h6 className="text-white text-lg sm:text-xl font-medium tracking-tight group-hover:text-[#00bcda] transition-colors leading-snug">
                {item.title}
              </h6>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CampusTourSection;
