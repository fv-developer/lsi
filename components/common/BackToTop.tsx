"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 flex flex-col items-center gap-3">
      {/* Dedicated AI Assistant Circular Entry Button */}
      <Link
        href="/ai-assistant"
        aria-label="Open LSI AI Student Counsellor"
        title="AI Student Counsellor"
        className="relative group w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#f69740] hover:bg-[#e5852e] text-white font-heading font-bold text-sm sm:text-base tracking-wide flex items-center justify-center shadow-[0_8px_28px_rgba(246,151,64,0.5)] border-2 border-white/40 transition-all duration-300 hover:scale-110 active:scale-95"
      >
        {/* Soft Attention-Catching Pulse Ring */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#f69740] opacity-50 animate-ping [animation-duration:2.4s] pointer-events-none"
        />
        <span className="relative z-10">AI</span>
      </Link>

      {/* Back to Top Circular Button */}
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-12 h-12 sm:w-14 sm:h-14 bg-[#0b1428]/90 hover:bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-2xl border border-white/20 backdrop-blur-md transition-all duration-300 hover:scale-110 active:scale-95 group cursor-pointer"
          >
            <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5] transition-transform duration-300 group-hover:-translate-y-1" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default BackToTop;
