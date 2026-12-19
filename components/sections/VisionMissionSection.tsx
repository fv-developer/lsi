"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { SplitText } from "@/components/common/SplitText";

export interface VisionCardItem {
  id: string;
  title: string;
  description: string;
}

const CARDS_DATA: {
  topRow: VisionCardItem[];
  bottomRow: VisionCardItem[];
} = {
  topRow: [
    {
      id: "vision",
      title: "Vision",
      description:
        "To promote an integrated approach to nutrition, dietetics, and lifestyle in achieving holistic health within the complex and constantly evolving global community.",
    },
    {
      id: "mission",
      title: "Mission",
      description:
        "To equip nutrition and dietetics professionals with integrated training that promotes healthier lifestyles and enhances community well-being, both nationally and globally.",
    },
  ],
  bottomRow: [
    {
      id: "values",
      title: "Values",
      description:
        "Unwavering clinical integrity, evidence-based innovation, compassionate patient care, and lifelong dedication to health.",
    },
    {
      id: "approach",
      title: "Approach",
      description:
        "Combining rigorous academics with hands-on hospital internships, world-class mentorship, and practical research.",
    },
  ],
};

export function VisionMissionSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Smooth scroll-linked horizontal movement using relative position "left"
  // (Using "left" instead of CSS transform ensures backdrop-filter: blur continues to work in all browsers)
  const topRowLeft = useTransform(scrollYProgress, [0.15, 0.6], ["80px", "-120px"]);
  const bottomRowLeft = useTransform(scrollYProgress, [0.15, 0.6], ["-80px", "120px"]);

  return (
    <section
      ref={containerRef}
      className="py-16 sm:py-24 relative overflow-hidden bg-[#e8f5f1]"
    >
      {/* Full-Width Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/about-us/why-choose-bg-2.jpg"
          alt="Why Choose LSI Background"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority={false}
        />
      </div>

      <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        {/* Animated Section Header (Top & Centered with SplitText reveal animation) */}
        <div className="w-full text-center mb-10 sm:mb-14 flex justify-center">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 uppercase text-center">
            <SplitText
              text="OUR VISION & PURPOSE"
              tag="span"
              splitType="chars"
              textAlign="center"
              useScrollTrigger={true}
              delay={35}
              duration={0.8}
              className="text-slate-900"
            />
          </h2>
        </div>

        {/* Cards Layout */}
        <div className="w-full flex flex-col gap-5 sm:gap-6 items-center">
          {/* TOP ROW: Vision & Mission (Moves Left on Scroll on Desktop) */}
          <motion.div
            style={{
              position: "relative",
              left: isDesktop ? topRowLeft : 0,
            }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 w-full max-w-[820px]"
          >
            {CARDS_DATA.topRow.map((card) => (
              <div
                key={card.id}
                className="relative overflow-hidden bg-[#18232e]/75 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.4)] rounded-[10px] p-5 sm:p-6 flex flex-col justify-between hover:border-white/40 transition-all duration-300 group min-h-[210px] h-full"
                style={{
                  backdropFilter: "blur(30px)",
                  WebkitBackdropFilter: "blur(30px)",
                }}
              >
                {/* Subtle Top Gloss Reflection */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/20 pointer-events-none" />

                <h4
                  className="font-heading text-white tracking-tight relative z-10 font-normal text-[25px] leading-tight mb-2.5"
                  style={{ fontSize: "25px", fontWeight: 400 }}
                >
                  {card.title}
                </h4>
                <p
                  className="font-body text-slate-200 leading-relaxed font-light mt-auto relative z-10 text-[15px] sm:text-[16px]"
                  style={{ fontWeight: 300 }}
                >
                  {card.description}
                </p>
              </div>
            ))}
          </motion.div>

          {/* BOTTOM ROW: Values & Approach (Moves Right on Scroll on Desktop) */}
          <motion.div
            style={{
              position: "relative",
              left: isDesktop ? bottomRowLeft : 0,
            }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 w-full max-w-[820px]"
          >
            {CARDS_DATA.bottomRow.map((card) => (
              <div
                key={card.id}
                className="relative overflow-hidden bg-[#18232e]/75 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.4)] rounded-[10px] p-5 sm:p-6 flex flex-col justify-between hover:border-white/40 transition-all duration-300 group min-h-[210px] h-full"
                style={{
                  backdropFilter: "blur(30px)",
                  WebkitBackdropFilter: "blur(30px)",
                }}
              >
                {/* Subtle Top Gloss Reflection */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/20 pointer-events-none" />

                <h4
                  className="font-heading text-white tracking-tight relative z-10 font-normal text-[25px] leading-tight mb-2.5"
                  style={{ fontSize: "25px", fontWeight: 400 }}
                >
                  {card.title}
                </h4>
                <p
                  className="font-body text-slate-200 leading-relaxed font-light mt-auto relative z-10 text-[15px] sm:text-[16px]"
                  style={{ fontWeight: 300 }}
                >
                  {card.description}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default VisionMissionSection;
