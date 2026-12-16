"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

interface CounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

function AnimatedCounter({ end, suffix = "", prefix = "", duration = 2 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(ease * end));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    const animId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animId);
  }, [isInView, end, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

// 5 Columns Checkerboard Data matching the reference design exactly
const checkerboardColumns = [
  {
    id: "col-1",
    top: {
      type: "text" as const,
      line1: "Premium",
      line2: "Accommodation",
    },
    bottom: {
      type: "image" as const,
      src: "/images/student-life/checkerboard/accommodation.jpg",
      alt: "Premium Accommodation Room",
    },
  },
  {
    id: "col-2",
    top: {
      type: "image" as const,
      src: "/images/student-life/checkerboard/guided-experience.jpg",
      alt: "Guided Collaborative Experiences",
    },
    bottom: {
      type: "text" as const,
      line1: "Guided",
      line2: "Experiences",
    },
  },
  {
    id: "col-3",
    top: {
      type: "text" as const,
      line1: "Comfortable",
      line2: "Transfers",
    },
    bottom: {
      type: "image" as const,
      src: "/images/student-life/checkerboard/transfers.jpg",
      alt: "Comfortable Transfers and Travel",
    },
  },
  {
    id: "col-4",
    top: {
      type: "image" as const,
      src: "/images/student-life/checkerboard/support.jpg",
      alt: "24/7 Student and Travel Support",
    },
    bottom: {
      type: "text" as const,
      line1: "24/7 Travel",
      line2: "Support",
    },
  },
  {
    id: "col-5",
    top: {
      type: "text" as const,
      line1: "Daily Breakfast",
      line2: "Included",
    },
    bottom: {
      type: "image" as const,
      src: "/images/student-life/checkerboard/breakfast.jpg",
      alt: "Daily Breakfast and Nutrition Included",
    },
  },
];

export function VideoMaskedHeadingSection() {
  return (
    <>
      {/* 1. Experiential Learning Display Heading (Proper Breathing Clearance & High-Contrast Masked Video) */}
      <section
        id="experiential-learning"
        className="pb-4 sm:pb-6 bg-white text-zinc-950 relative z-20"
      >
        <div className="w-full flex flex-col items-center justify-center overflow-hidden px-4">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full max-w-[1360px] flex flex-col items-center justify-center relative select-none"
          >
            {/* SVG Masked Video Headline */}
            <div className="w-full flex items-center justify-center">
              <svg
                viewBox="0 0 1400 360"
                className="w-full h-auto max-h-[380px] pointer-events-none select-none drop-shadow-sm"
                style={{ overflow: "hidden" }}
              >
                <defs>
                  <clipPath id="mh-experiential-learning">
                    <text
                      x="50%"
                      y="40%"
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="140"
                      fontWeight="900"
                      fontFamily="Arial Black, Impact, sans-serif"
                      letterSpacing="-3"
                    >
                      EXPERIENTIAL
                    </text>
                    <text
                      x="50%"
                      y="85%"
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="130"
                      fontWeight="900"
                      fontFamily="Arial Black, Impact, sans-serif"
                      letterSpacing="-3"
                    >
                      LEARNING
                    </text>
                  </clipPath>
                </defs>

                {/* Video playing inside the letterform clip path with high contrast backing */}
                <foreignObject
                  x="0"
                  y="0"
                  width="100%"
                  height="100%"
                  clipPath="url(#mh-experiential-learning)"
                >
                  <div className="w-full h-full relative bg-zinc-900">
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="auto"
                      className="w-full h-full object-cover scale-110 brightness-105 contrast-110"
                    >
                      <source src="/images/video.mp4" type="video/mp4" />
                      <source src="/images/about-us/LSI.mp4" type="video/mp4" />
                      {/* Fallback image if video fails to play */}
                      <img
                        src="/images/campus-activity/club-activity/Club-Activities-4.webp"
                        alt="Experiential Learning"
                        className="w-full h-full object-cover"
                      />
                    </video>
                    {/* Subtle contrast gradient so white video frames never wash out against white background */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/25 pointer-events-none" />
                  </div>
                </foreignObject>
              </svg>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CHECKERBOARD AMENITIES CARD SECTION (Attractive One-by-One Staggered Animation) */}
      <section className="w-full bg-white relative z-20 py-4 sm:py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full border border-zinc-200/90 shadow-sm overflow-hidden bg-white">
            {/* 5-Column Checkerboard Grid with Sleek Panoramic Height */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-zinc-200/80">
              {checkerboardColumns.map((col, colIdx) => (
                <div
                  key={col.id}
                  className="w-full flex flex-col divide-y divide-zinc-200/80"
                >
                  {/* Top Cell (One-by-One Animated) */}
                  <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      delay: colIdx * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -3 }}
                    className="w-full"
                  >
                    {col.top.type === "text" ? (
                      <div
                        style={{
                          background:
                            "linear-gradient(145deg, rgb(17, 133, 13) 0%, rgb(49, 75, 131) 100%)",
                          height: "140px",
                          minHeight: "140px",
                        }}
                        className="w-full hover:brightness-110 transition-all duration-300 flex flex-col items-center justify-center p-3 sm:p-4 lg:p-5 text-center select-none group cursor-pointer"
                      >
                        <p
                          style={{
                            color: "#fff",
                            fontWeight: 400,
                            textTransform: "uppercase",
                          }}
                          className="text-[13px] sm:text-[14px] lg:text-[15px] xl:text-[16px] leading-[1.35] tracking-wider group-hover:scale-[1.03] transition-transform duration-300 font-normal"
                        >
                          <span className="block">{col.top.line1}</span>
                          <span className="block">{col.top.line2}</span>
                        </p>
                      </div>
                    ) : (
                      <div
                        style={{
                          height: "140px",
                          minHeight: "140px",
                        }}
                        className="w-full relative overflow-hidden group bg-zinc-100 cursor-pointer"
                      >
                        <Image
                          src={col.top.src}
                          alt={col.top.alt}
                          fill
                          sizes="(max-width: 768px) 50vw, 20vw"
                          className="object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                      </div>
                    )}
                  </motion.div>

                  {/* Bottom Cell (One-by-One Animated with Slight Follow Delay) */}
                  <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      delay: colIdx * 0.12 + 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -3 }}
                    className="w-full"
                  >
                    {col.bottom.type === "text" ? (
                      <div
                        style={{
                          background:
                            "linear-gradient(145deg, rgb(17, 133, 13) 0%, rgb(49, 75, 131) 100%)",
                          height: "140px",
                          minHeight: "140px",
                        }}
                        className="w-full hover:brightness-110 transition-all duration-300 flex flex-col items-center justify-center p-3 sm:p-4 lg:p-5 text-center select-none group cursor-pointer"
                      >
                        <p
                          style={{
                            color: "#fff",
                            fontWeight: 400,
                            textTransform: "uppercase",
                          }}
                          className="text-[13px] sm:text-[14px] lg:text-[15px] xl:text-[16px] leading-[1.35] tracking-wider group-hover:scale-[1.03] transition-transform duration-300 font-normal"
                        >
                          <span className="block">{col.bottom.line1}</span>
                          <span className="block">{col.bottom.line2}</span>
                        </p>
                      </div>
                    ) : (
                      <div
                        style={{
                          height: "140px",
                          minHeight: "140px",
                        }}
                        className="w-full relative overflow-hidden group bg-zinc-100 cursor-pointer"
                      >
                        <Image
                          src={col.bottom.src}
                          alt={col.bottom.alt}
                          fill
                          sizes="(max-width: 768px) 50vw, 20vw"
                          className="object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                      </div>
                    )}
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. COUNTER ROW (Directly After Checkerboard Card Section - No Bottom Padding, 60px Font) */}
      <section className="w-full bg-white relative z-20 pt-6 sm:pt-10 pb-0 sm:pb-0 font-sans">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-zinc-200">
            {/* Stat 1: 20+ Industry Collaborations */}
            <div className="flex flex-col items-center justify-center text-center px-4 py-4 md:py-2">
              <div
                className="!text-[60px] font-normal tracking-tight text-zinc-950 font-display leading-none mb-2"
                style={{ fontSize: "60px", lineHeight: "1" }}
              >
                <AnimatedCounter end={20} suffix="+" duration={1.8} />
              </div>
              <p
                style={{
                  textTransform: "uppercase",
                  color: "#000000",
                  fontSize: "15px",
                  fontWeight: 300,
                  letterSpacing: "0.08em",
                  lineHeight: "1.35",
                }}
              >
                INDUSTRY<br />COLLABORATIONS
              </p>
            </div>

            {/* Stat 2: 15+ Industry Visits */}
            <div className="flex flex-col items-center justify-center text-center px-4 py-4 md:py-2">
              <div
                className="!text-[60px] font-normal tracking-tight text-zinc-950 font-display leading-none mb-2"
                style={{ fontSize: "60px", lineHeight: "1" }}
              >
                <AnimatedCounter end={15} suffix="+" duration={1.8} />
              </div>
              <p
                style={{
                  textTransform: "uppercase",
                  color: "#000000",
                  fontSize: "15px",
                  fontWeight: 300,
                  letterSpacing: "0.08em",
                  lineHeight: "1.35",
                }}
              >
                INDUSTRY<br />VISITS
              </p>
            </div>

            {/* Stat 3: 25+ Masterclasses */}
            <div className="flex flex-col items-center justify-center text-center px-4 py-4 md:py-2">
              <div
                className="!text-[60px] font-normal tracking-tight text-zinc-950 font-display leading-none mb-2"
                style={{ fontSize: "60px", lineHeight: "1" }}
              >
                <AnimatedCounter end={25} suffix="+" duration={2} />
              </div>
              <p
                style={{
                  textTransform: "uppercase",
                  color: "#000000",
                  fontSize: "15px",
                  fontWeight: 300,
                  letterSpacing: "0.08em",
                  lineHeight: "1.35",
                }}
              >
                MASTERCLASSES
              </p>
            </div>

            {/* Stat 4: 500+ Students Engaged */}
            <div className="flex flex-col items-center justify-center text-center px-4 py-4 md:py-2">
              <div
                className="!text-[60px] font-normal tracking-tight text-zinc-950 font-display leading-none mb-2"
                style={{ fontSize: "60px", lineHeight: "1" }}
              >
                <AnimatedCounter end={500} suffix="+" duration={2.2} />
              </div>
              <p
                style={{
                  textTransform: "uppercase",
                  color: "#000000",
                  fontSize: "15px",
                  fontWeight: 300,
                  letterSpacing: "0.08em",
                  lineHeight: "1.35",
                }}
              >
                STUDENTS<br />ENGAGED
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default VideoMaskedHeadingSection;
