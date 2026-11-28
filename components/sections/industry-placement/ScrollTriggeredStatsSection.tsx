"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ScrollTriggeredStatsSectionProps {
  heading?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  stats?: StatItem[];
  ctaText?: string;
  ctaHref?: string;
}

const defaultStats: StatItem[] = [
  {
    value: "98.6%",
    label: "Students Placed",
  },
  {
    value: "120+",
    label: "Industry & Hospital Partners",
  },
  {
    value: "47+",
    label: "Industry Experts & Mentors",
  },
  {
    value: "6+",
    label: "Campuses Across India",
  },
];

const defaultDescription =
  "Lifeness Science Institute for Integrative Nutrition and Dietetics is a specialised educator of the industry. As an institute of nutrition and dietetics, we promote involvement in the community with a view of catering to the nutritional needs of diverse population groups like children, women, elderly, and sportspeople.";

export function ScrollTriggeredStatsSection({
  heading = "About Us",
  description = defaultDescription,
  image = "/images/home-about-image.webp",
  imageAlt = "Luxury Yacht Ocean Charter",
  stats = defaultStats,
  ctaText = "Know More",
  ctaHref = "#know-more",
}: ScrollTriggeredStatsSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinnedWrapRef = useRef<HTMLDivElement>(null);
  const imageColRef = useRef<HTMLDivElement>(null);
  const statsColRef = useRef<HTMLDivElement>(null);
  const cardsInnerRef = useRef<HTMLDivElement>(null);

  const words = description.split(" ");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop Pinned Scroll Transition (>= 1024px)
      mm.add("(min-width: 1024px)", () => {
        if (
          !sectionRef.current ||
          !pinnedWrapRef.current ||
          !imageColRef.current ||
          !statsColRef.current ||
          !cardsInnerRef.current
        )
          return;

        const chars =
          sectionRef.current.querySelectorAll<HTMLElement>(".reveal-char");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75px",
            end: "+=130%",
            pin: pinnedWrapRef.current,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // 1. Text Fill: Characters progressively fill from faint (opacity 0) to solid zinc-900 (opacity 1)
        tl.fromTo(
          chars,
          {
            opacity: 0,
          },
          {
            opacity: 1,
            stagger: {
              amount: 0.85,
              from: "start",
            },
            ease: "none",
          },
          0
        );

        // 2. Transition Image width from 100% to 70%
        tl.to(
          imageColRef.current,
          {
            width: "70%",
            ease: "power2.inOut",
          },
          0
        );

        // 3. Expand Right Light-Grey Panel from 0% to 30% width
        tl.fromTo(
          statsColRef.current,
          {
            width: "0%",
          },
          {
            width: "30%",
            ease: "power2.inOut",
          },
          0
        );

        // 4. Counter Cards SLIDE UP from the bottom into the panel
        tl.fromTo(
          cardsInnerRef.current,
          {
            y: "100%",
            opacity: 0.2,
          },
          {
            y: "0%",
            opacity: 1,
            ease: "power1.out",
          },
          0.06
        );
      });

      // Mobile & Tablet Fallback (< 1024px)
      mm.add("(max-width: 1023px)", () => {
        const chars =
          sectionRef.current?.querySelectorAll<HTMLElement>(".reveal-char");
        if (chars) {
          gsap.set(chars, { opacity: 1 });
        }
        if (imageColRef.current && statsColRef.current && cardsInnerRef.current) {
          gsap.set(imageColRef.current, { width: "100%" });
          gsap.set(statsColRef.current, { width: "100%" });
          gsap.set(cardsInnerRef.current, { y: "0%", opacity: 1 });
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="industry-placement-stats"
      className="w-full relative bg-white pt-6 pb-14 lg:pt-8 lg:pb-18 font-sans select-none border-b border-zinc-100"
    >
      <div
        ref={pinnedWrapRef}
        className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12 w-full flex flex-col justify-start"
      >
        {/* 1. Scroll-Reveal Description (Heading "ABOUT US" removed) */}
        <div className="w-full mb-6 sm:mb-8 text-left">
          <h4 className="relative flex m-0 flex-wrap text-2xl sm:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.3] text-zinc-900 text-left justify-start w-full">
            {words.map((word, wIdx) => (
              <span key={wIdx} className="relative me-2 mt-2">
                {word.split("").map((char, cIdx) => (
                  <span key={cIdx}>
                    <span className="absolute opacity-10 select-none pointer-events-none">
                      {char}
                    </span>
                    <span className="reveal-char inline-block">
                      {char}
                    </span>
                  </span>
                ))}
              </span>
            ))}
          </h4>
        </div>

        {/* 2. Interactive Area: Image + Light-Grey Panel with Slide-Up Cards */}
        <div className="w-full flex flex-col lg:flex-row items-stretch overflow-hidden relative h-auto lg:h-[540px] rounded-2xl sm:rounded-3xl border border-zinc-200/90 shadow-xl bg-white">
          {/* Left: Image (Contracts from 100% to 70% on scroll) */}
          <div
            ref={imageColRef}
            className="relative w-full h-[360px] sm:h-[460px] lg:h-full overflow-hidden shrink-0 will-change-[width]"
            style={{ width: "100%" }}
          >
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 70vw"
              className="object-cover object-center"
            />
          </div>

          {/* Right: Statistics Panel (Expands from 0% to 30%, seamless stacked with borders and no gap) */}
          <div
            ref={statsColRef}
            className="w-full lg:w-0 overflow-hidden flex flex-col justify-start shrink-0 bg-white border-t lg:border-t-0 lg:border-l border-zinc-200 will-change-[width]"
            style={{ width: "0%" }}
          >
            {/* Inner Cards Wrapper that Slides Up on Scroll */}
            <div
              ref={cardsInnerRef}
              className="w-full h-full flex flex-col justify-between will-change-transform bg-white"
            >
              {/* 4 Clean Border-Separated Stat Rows (No Gaps, Just Border) */}
              <div className="w-full flex-1 flex flex-col divide-y divide-zinc-200">
                {stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="w-full flex-1 px-6 sm:px-8 py-3.5 sm:py-4 flex flex-col justify-center bg-white transition-colors"
                  >
                    <div
                      className="text-3xl sm:text-4xl lg:text-[40px] font-normal text-zinc-950 leading-none tracking-tight font-display"
                      style={{ fontWeight: 400 }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm text-zinc-500 font-normal mt-1.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Full-Width Dark Navy Know More Button (Scrolls down to Placement Section) */}
              <a
                href="#placement-cards-section"
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.getElementById("placement-cards-section");
                  if (target) {
                    target.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="w-full flex items-center justify-between py-4 px-6 sm:px-8 bg-[#0b1428] hover:bg-[#152549] text-white font-medium text-sm sm:text-base transition-colors shrink-0 group cursor-pointer"
              >
                <span>{ctaText}</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ScrollTriggeredStatsSection;
