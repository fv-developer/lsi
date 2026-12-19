"use client";

import React from "react";
import Image from "next/image";
import { Briefcase } from "lucide-react";
import { SplitText } from "@/components/common/SplitText";
import { motion } from "framer-motion";

export interface StudentPlacement {
  id: string;
  name: string;
  ctc: string;
  role: string;
  company: string;
  image: string;
  category: "clinical" | "sports" | "wellness";
  borderColor: string;
  bottomAccent: string;
}

export const defaultPlacements: StudentPlacement[] = [
  {
    id: "1",
    name: "Ananya Sharma",
    ctc: "CTC: ₹14.5 LPA",
    role: "Clinical Specialist",
    company: "Integrative Wellness Clinic",
    image: "/images/placements/ananya.jpg",
    category: "wellness",
    borderColor: "border-[#f97316]/70",
    bottomAccent: "border-b-4 border-b-[#f97316]",
  },
  {
    id: "2",
    name: "Rohan Mehta",
    ctc: "CTC: ₹12.0 LPA",
    role: "Sports Nutritionist",
    company: "Cult.fit Labs",
    image: "/images/placements/rohan.jpg",
    category: "sports",
    borderColor: "border-[#eab308]/70",
    bottomAccent: "border-b-4 border-b-[#eab308]",
  },
  {
    id: "3",
    name: "Priya Verma",
    ctc: "CTC: ₹16.0 LPA",
    role: "Biochemistry Specialist",
    company: "Apollo Hospitals",
    image: "/images/placements/priya.jpg",
    category: "clinical",
    borderColor: "border-[#2563eb]/70",
    bottomAccent: "border-b-4 border-b-[#2563eb]",
  },
  {
    id: "4",
    name: "Arjun Patel",
    ctc: "CTC: ₹13.5 LPA",
    role: "Metabolic Health Consultant",
    company: "Max Healthcare",
    image: "/images/placements/arjun.jpg",
    category: "clinical",
    borderColor: "border-[#10b981]/70",
    bottomAccent: "border-b-4 border-b-[#10b981]",
  },
  {
    id: "5",
    name: "Sneha Kulkarni",
    ctc: "CTC: ₹15.2 LPA",
    role: "Pediatric Dietitian",
    company: "Fortis Healthcare",
    image: "/images/placements/sneha.jpg",
    category: "clinical",
    borderColor: "border-[#f97316]/70",
    bottomAccent: "border-b-4 border-b-[#f97316]",
  },
  {
    id: "6",
    name: "Vikramaditya Rao",
    ctc: "CTC: ₹18.0 LPA",
    role: "Performance Dietitian",
    company: "Olympic Gold Quest",
    image: "/images/placements/vikram.jpg",
    category: "sports",
    borderColor: "border-[#eab308]/70",
    bottomAccent: "border-b-4 border-b-[#eab308]",
  },
  {
    id: "7",
    name: "Neha Singhania",
    ctc: "CTC: ₹14.8 LPA",
    role: "Clinical Research Dietitian",
    company: "Tata Memorial Centre",
    image: "/images/placements/neha.jpg",
    category: "clinical",
    borderColor: "border-[#2563eb]/70",
    bottomAccent: "border-b-4 border-b-[#2563eb]",
  },
  {
    id: "8",
    name: "Devendra Joshi",
    ctc: "CTC: ₹12.5 LPA",
    role: "Functional Medicine Associate",
    company: "Mind & Gut Clinic",
    image: "/images/placements/devendra.jpg",
    category: "wellness",
    borderColor: "border-[#10b981]/70",
    bottomAccent: "border-b-4 border-b-[#10b981]",
  },
  {
    id: "9",
    name: "Kavita Nair",
    ctc: "CTC: ₹15.5 LPA",
    role: "Oncology Dietetics Lead",
    company: "HCG Cancer Care",
    image: "/images/placements/kavita.jpg",
    category: "clinical",
    borderColor: "border-[#f97316]/70",
    bottomAccent: "border-b-4 border-b-[#f97316]",
  },
  {
    id: "10",
    name: "Aman Saxena",
    ctc: "CTC: ₹13.0 LPA",
    role: "Corporate Wellness Lead",
    company: "Google Health India",
    image: "/images/placements/aman.jpg",
    category: "wellness",
    borderColor: "border-[#eab308]/70",
    bottomAccent: "border-b-4 border-b-[#eab308]",
  },
  {
    id: "11",
    name: "Simran Kaur",
    ctc: "CTC: ₹16.5 LPA",
    role: "Endocrinology Nutritionist",
    company: "Manipal Hospital",
    image: "/images/placements/simran.jpg",
    category: "clinical",
    borderColor: "border-[#2563eb]/70",
    bottomAccent: "border-b-4 border-b-[#2563eb]",
  },
  {
    id: "12",
    name: "Tanvi Deshmukh",
    ctc: "CTC: ₹13.8 LPA",
    role: "Sports Rehab Dietitian",
    company: "Inspire Institute of Sport",
    image: "/images/placements/tanvi.jpg",
    category: "sports",
    borderColor: "border-[#10b981]/70",
    bottomAccent: "border-b-4 border-b-[#10b981]",
  },
];

export function StudentPlacementCardsSection() {
  return (
    <section
      id="placement-cards-section"
      className="w-full relative bg-[#faf8f5] py-14 sm:py-16 lg:py-20 font-sans border-b border-zinc-200/80 overflow-hidden"
    >
      <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12 relative z-10 w-full">
        {/* Section Header with Staggered Scroll-Reveal Animation */}
        <div className="mb-8 sm:mb-10 text-left overflow-hidden">
          <SplitText
            text="OUR HIGH-ACHIEVING GRADUATES"
            tag="h2"
            splitType="chars"
            textAlign="left"
            useScrollTrigger={true}
            threshold={0.05}
            rootMargin="0px"
            delay={22}
            duration={0.75}
            ease="power3.out"
            from={{ opacity: 0, y: 35 }}
            to={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-display font-medium uppercase text-zinc-950 tracking-tight leading-tight"
          />
        </div>

        {/* Reference Layout Cards Grid (Staggered scroll-reveal animation on each card) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {defaultPlacements.map((student, idx) => (
            <motion.div
              key={student.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{
                duration: 0.6,
                delay: (idx % 4) * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className={`group relative h-[360px] sm:h-[380px] rounded-[22px] sm:rounded-[24px] overflow-hidden bg-white border ${student.borderColor} ${student.bottomAccent} shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col justify-end`}
            >
              {/* Full-Bleed Portrait Background */}
              <div className="absolute inset-0 z-0 bg-zinc-100">
                <Image
                  src={student.image}
                  alt={student.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                {/* Subtle Gradient to improve separation */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
              </div>

              {/* Inset White Content Box (Hides smoothly on card hover) */}
              <div className="relative z-10 m-1 sm:m-1 p-3.5 sm:p-4 bg-white rounded-[16px] sm:rounded-[18px] shadow-lg border border-black/5 flex flex-col gap-1.5 text-left transition-all duration-300 ease-in-out opacity-100 translate-y-0 group-hover:opacity-0 group-hover:translate-y-4 group-hover:pointer-events-none">
                {/* 1. Student Name */}
                <h4
                  className="font-bold text-zinc-950 text-[15px] !text-[15px] leading-tight tracking-tight truncate"
                  style={{ fontSize: "15px" }}
                >
                  {student.name}
                </h4>

                {/* 2. CTC Badge */}
                <div className="mt-0.5">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-bold bg-[#032e27] text-[#00df8f] border border-[#00df8f]/30">
                    {student.ctc.startsWith("CTC:") ? student.ctc : `CTC: ${student.ctc}`}
                  </span>
                </div>

                {/* 3. Role / Designation */}
                <p
                  className="text-zinc-700 font-medium text-[13px] sm:text-[14px] leading-tight mt-0.5"
                  style={{ fontSize: "14px" }}
                >
                  {student.role}
                </p>

                {/* 4. Company with Briefcase Icon */}
                <div className="flex items-center gap-1.5 text-zinc-500 text-xs font-normal truncate mt-0.5">
                  <Briefcase className="w-3.5 h-3.5 text-[#008f5d] shrink-0" />
                  <span className="truncate">{student.company}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StudentPlacementCardsSection;
