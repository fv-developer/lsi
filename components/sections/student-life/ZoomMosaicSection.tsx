"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

interface MosaicNode {
  id: string;
  title: string;
  image: string;
  widthClass: string;
  heightClass: string;
  positionClass: string;
}

const mosaicItems: MosaicNode[] = [
  // 0: Center Focal Card
  {
    id: "mosaic-center",
    title: "IMSR Campus Activity Center",
    image: "/images/campus-activity/in-house-event/Samagra.webp",
    widthClass: "w-[280px] sm:w-[360px] md:w-[440px]",
    heightClass: "h-[190px] sm:h-[250px] md:h-[300px]",
    positionClass: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20",
  },
  // 1: Top Node
  {
    id: "mosaic-top",
    title: "Student Activity Top",
    image: "/images/campus-activity/masterclass/Millet-Masterclass-with-Priyanka-Vithlani.webp",
    widthClass: "w-[240px] sm:w-[320px] md:w-[380px]",
    heightClass: "h-[150px] sm:h-[190px] md:h-[230px]",
    positionClass: "top-[10%] left-1/2 -translate-x-1/2 z-10",
  },
  // 2: Right Node
  {
    id: "mosaic-right",
    title: "Student Activity Right",
    image: "/images/campus-activity/workshop/First-Aid.webp",
    widthClass: "w-[240px] sm:w-[300px] md:w-[360px]",
    heightClass: "h-[160px] sm:h-[200px] md:h-[240px]",
    positionClass: "top-[40%] right-[4%] sm:right-[8%] z-10",
  },
  // 3: Left-Bottom Node
  {
    id: "mosaic-left-bottom",
    title: "Student Activity Left Bottom",
    image: "/images/campus-activity/industry-visit/Amul-Factory-Visit.webp",
    widthClass: "w-[240px] sm:w-[300px] md:w-[360px]",
    heightClass: "h-[150px] sm:h-[190px] md:h-[230px]",
    positionClass: "bottom-[12%] left-[4%] sm:left-[8%] z-10",
  },
  // 4: Right-Bottom Node
  {
    id: "mosaic-right-bottom",
    title: "Student Activity Center Bottom",
    image: "/images/campus-activity/in-house-event/Sports-Day.jpg",
    widthClass: "w-[240px] sm:w-[300px] md:w-[360px]",
    heightClass: "h-[150px] sm:h-[190px] md:h-[230px]",
    positionClass: "bottom-[10%] right-[8%] sm:right-[14%] z-10",
  },
];

export function ZoomMosaicSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Master scale transform for the central focal frame (scales up from 1 to 4)
  const centerScale = useTransform(scrollYProgress, [0, 1], [1, 4.2]);

  // Scaled transforms for outer nodes
  const nodeTopScale = useTransform(scrollYProgress, [0, 1], [1, 3.2]);
  const nodeTopY = useTransform(scrollYProgress, [0, 1], ["0vh", "-35vh"]);

  const nodeRightScale = useTransform(scrollYProgress, [0, 1], [1, 3.4]);
  const nodeRightX = useTransform(scrollYProgress, [0, 1], ["0vw", "40vw"]);

  const nodeLBScale = useTransform(scrollYProgress, [0, 1], [1, 3.5]);
  const nodeLBX = useTransform(scrollYProgress, [0, 1], ["0vw", "-40vw"]);
  const nodeLBY = useTransform(scrollYProgress, [0, 1], ["0vh", "35vh"]);

  const nodeRBScale = useTransform(scrollYProgress, [0, 1], [1, 3.2]);
  const nodeRBX = useTransform(scrollYProgress, [0, 1], ["0vw", "42vw"]);
  const nodeRBY = useTransform(scrollYProgress, [0, 1], ["0vh", "35vh"]);

  return (
    <section
      ref={containerRef}
      className="bg-white text-zinc-950 relative z-10 w-full overflow-hidden -mt-20 font-sans"
      style={{ height: "240vh" }}
    >
      {/* Sticky Camera Viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center pt-[180px] pb-6 bg-white">
        {/* Floating Photo Nodes Stage */}
        <div className="relative w-full h-full max-w-[1400px] max-h-[850px] mx-auto pointer-events-none">
          {/* Node 0: Central Hero Card */}
          <motion.div
            style={{ scale: centerScale }}
            className={`absolute ${mosaicItems[0].positionClass} ${mosaicItems[0].widthClass} ${mosaicItems[0].heightClass} rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border border-zinc-200/80 will-change-transform bg-zinc-100`}
          >
            <Image
              src={mosaicItems[0].image}
              alt={mosaicItems[0].title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
              priority
            />
          </motion.div>

          {/* Node 1: Top */}
          <motion.div
            style={{ scale: nodeTopScale, y: nodeTopY }}
            className={`absolute ${mosaicItems[1].positionClass} ${mosaicItems[1].widthClass} ${mosaicItems[1].heightClass} rounded-2xl md:rounded-3xl overflow-hidden shadow-xl border border-zinc-200/80 will-change-transform hidden sm:block bg-zinc-100`}
          >
            <Image
              src={mosaicItems[1].image}
              alt={mosaicItems[1].title}
              fill
              sizes="30vw"
              className="object-cover object-center"
            />
          </motion.div>

          {/* Node 2: Right */}
          <motion.div
            style={{ scale: nodeRightScale, x: nodeRightX }}
            className={`absolute ${mosaicItems[2].positionClass} ${mosaicItems[2].widthClass} ${mosaicItems[2].heightClass} rounded-2xl md:rounded-3xl overflow-hidden shadow-xl border border-zinc-200/80 will-change-transform hidden sm:block bg-zinc-100`}
          >
            <Image
              src={mosaicItems[2].image}
              alt={mosaicItems[2].title}
              fill
              sizes="30vw"
              className="object-cover object-center"
            />
          </motion.div>

          {/* Node 3: Left-Bottom */}
          <motion.div
            style={{ scale: nodeLBScale, x: nodeLBX, y: nodeLBY }}
            className={`absolute ${mosaicItems[3].positionClass} ${mosaicItems[3].widthClass} ${mosaicItems[3].heightClass} rounded-2xl md:rounded-3xl overflow-hidden shadow-xl border border-zinc-200/80 will-change-transform hidden sm:block bg-zinc-100`}
          >
            <Image
              src={mosaicItems[3].image}
              alt={mosaicItems[3].title}
              fill
              sizes="30vw"
              className="object-cover object-center"
            />
          </motion.div>

          {/* Node 4: Right-Bottom */}
          <motion.div
            style={{ scale: nodeRBScale, x: nodeRBX, y: nodeRBY }}
            className={`absolute ${mosaicItems[4].positionClass} ${mosaicItems[4].widthClass} ${mosaicItems[4].heightClass} rounded-2xl md:rounded-3xl overflow-hidden shadow-xl border border-zinc-200/80 will-change-transform hidden sm:block bg-zinc-100`}
          >
            <Image
              src={mosaicItems[4].image}
              alt={mosaicItems[4].title}
              fill
              sizes="30vw"
              className="object-cover object-center"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default ZoomMosaicSection;
