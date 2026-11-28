"use client";

import React from "react";
import { motion } from "framer-motion";

interface ClassroomModule {
  number: string;
  bgColor: string;
  title: string;
  description: string;
}

const modules: ClassroomModule[] = [
  {
    number: "01",
    bgColor: "#0a947a", // Teal
    title: "Regular Lectures",
    description:
      "To positively impact the perspective of our students, lectures are delivered by our experienced core team of faculty, along with visiting faculty from top healthcare & management institutes and global industry mentors.",
  },
  {
    number: "02",
    bgColor: "#df7400", // Orange
    title: "Assignments & Projects",
    description:
      "Assignments and projects are a part of our curricula. These provide our students ample opportunities to meet, interact and build relationships with key decision-makers, leading practitioners, and commercial enterprise heads.",
  },
  {
    number: "03",
    bgColor: "#800e5c", // Plum / Magenta
    title: "Knowledge Workshops",
    description:
      "To keep our students updated with current breakthroughs in clinical science and management, we frequently organize uniquely designed workshops that focus on state-of-the-art tools, real patient panels, and diagnostic analytics.",
  },
  {
    number: "04",
    bgColor: "#0082c8", // Blue
    title: "Simulated Sessions",
    description:
      "We have developed an exceptional methodology that helps replicate the process of organizing and managing complex situations in real-time. Students solve high-stakes scenarios and master executive decision-making under guidance.",
  },
];

export function ClassroomSessionsSection() {
  return (
    <section
      className="text-white py-20 md:py-28 relative overflow-hidden font-sans"
      style={{
        background:
          "linear-gradient(28deg, rgba(7, 116, 130, 1) 0%, rgba(0, 59, 77, 1) 48%, rgb(79, 7, 65) 100%)",
      }}
    >
      <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        {/* Section Heading - Animate on Scroll */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl text-left mb-12 sm:mb-16"
        >
          <h2 className="font-display font-medium text-white tracking-tight mb-4">
            Classroom Sessions.
          </h2>
          <p className="text-zinc-200 text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-2xl">
            An immersive multi-dimensional pedagogical framework designed to blend academic rigor with real-world executive management experience.
          </p>
        </motion.div>

        {/* 4 Connected Cards in a Single Block - Each Card Animates on Scroll */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 rounded-2xl overflow-hidden shadow-2xl border border-white/10">
          {modules.map((mod, idx) => (
            <motion.div
              key={mod.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -3 }}
              style={{ backgroundColor: mod.bgColor }}
              className="relative pt-[70px] pb-[70px] px-6 md:px-8 flex flex-col justify-between text-white transition-all duration-300 hover:brightness-105 group min-h-[340px]"
            >
              {/* Faint Watermark Number in Top Right */}
              <span
                aria-hidden="true"
                className="absolute top-4 right-5 text-[80px] sm:text-[95px] font-black text-white/15 leading-none select-none pointer-events-none font-display tracking-tight group-hover:text-white/25 transition-colors"
              >
                {mod.number}
              </span>

              {/* Title and Description */}
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                  <h6 className="text-2xl sm:text-[26px] font-display font-medium text-white mb-4 leading-tight">
                    {mod.title}
                  </h6>
                  <p
                    className="!text-[17px] !leading-[29px] text-white/90 font-light"
                    style={{ fontSize: "17px", lineHeight: "29px" }}
                  >
                    {mod.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ClassroomSessionsSection;
