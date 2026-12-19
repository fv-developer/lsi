"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BgradientAnim } from "@/components/ui/soft-gradient-background-animation";
import { SplitText } from "@/components/common/SplitText";

export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image?: string;
  category: ("Academic Council" | "Academicians")[];
}

function getInitials(name: string): string {
  const cleaned = name.replace(/^(MS\.|MRS\.|MR\.|DR\.|RD)\s+/i, "").trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "LSI";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const FACULTY_DATA: FacultyMember[] = [
  // 1. Shreya Warrier (Both Academic Council & Academicians)
  {
    id: "shreya-warrier",
    name: "MS. SHREYA WARRIER",
    role: "Assistant Professor - Food Science",
    bio: "M.Sc. in Food Science and Nutrition | UGC NET & SET Qualified",
    image: "/images/faculty/Shreya-Warrier.jpg",
    category: ["Academic Council", "Academicians"],
  },
  // 2. Ananya Sarkar (Both Academic Council & Academicians)
  {
    id: "ananya-sarkar",
    name: "MS. ANANYA SARKAR",
    role: "Sports Nutrition Lecturer",
    bio: "M.Sc. in Foods and Nutrition | UGC NET Qualified | Diabetes Educator",
    image: "/images/faculty/Ananya-Sarkar.jpg",
    category: ["Academic Council", "Academicians"],
  },
  // 3. Aditi Borhade (Both Academic Council & Academicians)
  {
    id: "aditi-borhade",
    name: "MS. ADITI BORHADE",
    role: "Public Health Dietetics Faculty",
    bio: "M.Sc. in Nutrition and Dietetics | UGC NET Qualified | PGDM Healthcare",
    image: "/images/faculty/Aditi-Borhade.jpg",
    category: ["Academic Council", "Academicians"],
  },
  // 4. Nishita Nalwaya (Both Academic Council & Academicians)
  {
    id: "nishita-nalwaya",
    name: "MS. NISHITA NALWAYA",
    role: "Clinical Nutrition Faculty",
    bio: "M.Sc. in Nutritional Science and Dietetics",
    image: "/images/faculty/Nishita-Nalwaya-1.jpg",
    category: ["Academic Council", "Academicians"],
  },
  // 5. RD Tanvi Patwari (Updated from Google Sheet)
  {
    id: "rd-tanvi-patwari",
    name: "RD TANVI PATWARI",
    role: "Senior Clinical Faculty · 11 Years Experience",
    bio: "Registered Dietitian (AIR 2, IDA) | M.Sc. Clinical Nutrition & Dietetics (4th Univ. Ranker) | Certified Diabetes Educator",
    image: "/images/faculty/RD-Tanvi-Patwari.jpg",
    category: ["Academicians"],
  },
  // 6. Ms. Farheen Khan
  {
    id: "farheen-khan",
    name: "MS. FARHEEN KHAN",
    role: "Founding Faculty & Dept Lead",
    bio: "PhD Scholar | M.Sc. (Foods & Dietetics) | Certified Diabetes Educator",
    image: "/images/faculty/Farheen-Khan.jpg",
    category: ["Academicians"],
  },
  // 7. Mona Desai (Updated from Google Sheet)
  {
    id: "mona-desai",
    name: "MS. MONA DESAI",
    role: "Biochemistry Faculty · 16 Years Experience",
    bio: "M.Sc. Biochemistry | Food Science & Quality Control",
    image: "/images/faculty/Mona-Desai.jpg",
    category: ["Academicians"],
  },
  // 8. Gayatri Barve (Updated from Google Sheet)
  {
    id: "gayatri-barve",
    name: "MRS. GAYATRI BARVE",
    role: "Nutrition Consultant & Faculty · 30 Years Experience",
    bio: "M.Sc. Foods, Nutrition & Dietetics | Contributor to The Times Health Book",
    image: "/images/faculty/Gayatri-Barve.jpg",
    category: ["Academicians"],
  },
  // 9. Anu Hebbar (Updated from Google Sheet)
  {
    id: "anu-hebbar",
    name: "MS. ANU HEBBAR",
    role: "Microbiology & Nutrition Faculty · 20 Years Experience",
    bio: "M.Sc. Medical Microbiology | B.Sc. Biochemistry | PG Diploma Nutrition & Dietetics | Cambridge Certified Teacher",
    image: "/images/faculty/Anu-Hebbar.jpg",
    category: ["Academicians"],
  },
  // 10. Shalmalee Potdar
  {
    id: "shalmalee-potdar",
    name: "MS. SHALMALEE POTDAR",
    role: "Dietetics & Clinical Practice",
    bio: "M.Sc. Foods, Nutrition & Dietetics | Registered Dietitian | UGC NET",
    image: "/images/faculty/Shalmalee.jpg",
    category: ["Academicians"],
  },
  // 11. Anushka Saran (New from Google Sheet)
  {
    id: "anushka-saran",
    name: "MS. ANUSHKA SARAN",
    role: "Assistant Professor & Senior Research Fellow · 9 Years Experience",
    bio: "PhD Scholar (SRF) | M.Sc. Foods, Nutrition & Dietetics | UGC NET Qualified | Certified Diabetes Educator",
    category: ["Academicians"],
  },
  // 12. Merlyn Mascarenhas (New from Google Sheet)
  {
    id: "merlyn-mascarenhas",
    name: "MS. MERLYN MASCARENHAS",
    role: "Food Processing & Nutrition Faculty · 3.5 Years Experience",
    bio: "M.Sc. Food Processing & Preservation | B.Sc. Foods, Nutrition & Dietetics | UGC NET Qualified | Dr. K.U. Naram Awardee",
    category: ["Academicians"],
  },
  // 13. Bushra Qureshi (New from Google Sheet)
  {
    id: "bushra-qureshi",
    name: "MS. BUSHRA QURESHI",
    role: "Nutritionist & Visiting Faculty · 9 Years Experience",
    bio: "M.Sc. DFSM | PG Diploma AND | Certified Diabetes Educator & Onco Nutrition | Co-author of Nutribrush",
    category: ["Academicians"],
  },
  // 14. Riya Mandalia (New from Google Sheet - deduplicated)
  {
    id: "riya-mandalia",
    name: "MS. RIYA MANDALIA",
    role: "Clinical Nutrition & Dietetics Faculty · 5 Years Experience",
    bio: "Masters in Clinical Nutrition and Dietetics",
    category: ["Academicians"],
  },
  // 15. Muskaan Agrawal
  {
    id: "muskaan-agrawal",
    name: "MS. MUSKAAN AGRAWAL",
    role: "Specialized Dietetics & Nutritional Counselling Faculty",
    bio: "M.Sc. Specialized Dietetics | Certified Diabetes Educator | Diet Therapy, Meal Planning, Metabolic & Critical Care Nutrition",
    image: "/images/faculty/Muskaan-Agrawal.jpg",
    category: ["Academicians"],
  },
];

export function MeetOurFacultySection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -320 : 320;
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-[#f8f9fc] text-zinc-900 relative overflow-hidden">
      {/* Soft Animated Gradient Background (Matching ACADEMIC PROGRAMMES section) */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-70">
        <BgradientAnim animationDuration={7} />
      </div>

      <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 uppercase">
            <SplitText
              text="MEET OUR FACULTY"
              tag="span"
              splitType="chars"
              textAlign="left"
              useScrollTrigger={true}
              delay={35}
              duration={0.8}
              className="text-zinc-900"
            />
          </h2>

          {/* Slider Navigation Arrows */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleScroll("left")}
              aria-label="Scroll left"
              className="w-10 h-10 rounded-full bg-white border border-slate-200 text-zinc-700 flex items-center justify-center shadow-sm hover:bg-slate-100 hover:border-slate-300 transition-all cursor-pointer active:scale-95"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll("right")}
              aria-label="Scroll right"
              className="w-10 h-10 rounded-full bg-white border border-slate-200 text-zinc-700 flex items-center justify-center shadow-sm hover:bg-slate-100 hover:border-slate-300 transition-all cursor-pointer active:scale-95"
            >
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Faculty Slider Container with Completely Hidden Scrollbar */}
        <div
          ref={scrollContainerRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth py-2 -mx-2 px-2"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {FACULTY_DATA.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="w-[230px] sm:w-[250px] lg:w-[260px] shrink-0 flex flex-col group cursor-pointer"
              >
                {/* Image Card Container */}
                <div className="relative aspect-[3/4] w-full rounded-[20px] overflow-hidden bg-slate-900 shadow-sm border border-slate-200/60">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="300px"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  ) : (
                    <div
                      className="absolute inset-0 flex items-center justify-center"
                      style={{
                        background:
                          "linear-gradient(145deg, rgb(24, 31, 61) 0%, rgb(49, 75, 131) 60%, rgb(24, 66, 22) 100%)",
                      }}
                    >
                      <span className="font-heading text-4xl sm:text-5xl font-normal text-white/85 tracking-wider">
                        {getInitials(member.name)}
                      </span>
                    </div>
                  )}
                  {/* Bottom Gradient Shadow */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />

                  {/* Name Overlay inside Image Card */}
                  <div className="absolute bottom-4 left-4 right-4 z-10">
                    <span className="font-heading text-xs sm:text-sm font-normal text-white uppercase tracking-wider block drop-shadow-md">
                      {member.name}
                    </span>
                  </div>
                </div>

                {/* Below Card Meta Information with 15px Font Size */}
                <div className="pt-3 flex flex-col">
                  <span className="font-heading text-[15px] font-bold text-zinc-900 tracking-tight leading-snug line-clamp-2 mb-1 group-hover:text-[#334180] transition-colors">
                    {member.role}
                  </span>
                  <span className="font-body text-xs sm:text-sm text-zinc-500 font-normal leading-relaxed line-clamp-2">
                    {member.bio}
                  </span>
                </div>
              </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MeetOurFacultySection;
