"use client";

import React, { useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SplitText } from "@/components/common/SplitText";

interface FaqItem {
  q: string;
  a: string;
}

type FaqCategoryKey = "events" | "campus" | "experiential";

const faqData: Record<FaqCategoryKey, { label: string; items: FaqItem[] }> = {
  events: {
    label: "Student Life & Events",
    items: [
      {
        q: "What kind of industry events does LSI organise?",
        a: "LSI conducts regular hands-on workshops, executive masterclasses, annual youth conclaves, business plan hackathons, and healthcare networking summits connecting students with industry pioneers.",
      },
      {
        q: "Who conducts masterclasses?",
        a: "Masterclasses feature renowned healthcare founders, clinical specialists, integrative medicine pioneers including Luke Coutinho, sports nutritionists, and leading corporate wellness executives.",
      },
      {
        q: "What do students gain from masterclasses?",
        a: "Students gain practical real-world insights, bedside clinical case analysis, contemporary industry trends, and valuable professional mentorship that textbooks alone cannot provide.",
      },
      {
        q: "Are workshops part of the regular curriculum?",
        a: "Yes. Hands-on workshops, diagnostic panel reviews, and culinary formulation labs complement the core academic syllabus to ensure 100% practical, job-ready competence.",
      },
    ],
  },
  campus: {
    label: "Campus Life & Campuses",
    items: [
      {
        q: "How many LSI campuses are there?",
        a: "LSI operates across world-class empowered autonomous college campuses in Mumbai affiliated with the University of Mumbai, including Malad West, Kalyan, Kalina (Santacruz), and Ghatkopar.",
      },
      {
        q: "What is student life like at LSI?",
        a: "Student life seamlessly blends rigorous academic study with vibrant campus clubs, athletics tournaments, cultural festivals, live community drives, and executive guest sessions.",
      },
      {
        q: "Does LSI organise student events?",
        a: "Yes. Students take the lead in organizing flagship annual conclaves like Samagra, National Nutrition Month symposia, campus marathon runs, and performing arts fests.",
      },
      {
        q: "Can students participate in industry visits?",
        a: "Yes. Structured tours to commercial dairy plants, national food testing laboratories, pharmaceutical quality control units, and super-specialty hospitals are organized regularly.",
      },
    ],
  },
  experiential: {
    label: "Experiential Learning",
    items: [
      {
        q: "What kind of experiential learning does LSI offer?",
        a: "Students undergo real bedside clinical rotations, therapeutic culinary formulation labs, biochemical biomarker testing, client dietary counseling, and social impact outreach.",
      },
      {
        q: "Do students interact with industry professionals?",
        a: "Yes. Industry experts, hospital dietetic heads, food scientists, and wellness entrepreneurs participate through masterclasses, mentorship circles, and jury evaluations.",
      },
      {
        q: "Are internships part of the learning experience?",
        a: "Structured clinical hospital attachments and corporate wellness internships are mandatory core requirements designed to build real-world diagnostic mastery.",
      },
      {
        q: "What skills do students develop through experiential learning?",
        a: "Students build diagnostic acuity, evidence-based meal protocol formulation, public speaking, patient communication, leadership, and entrepreneurial competence.",
      },
    ],
  },
};

export function StudentLifeFaqSection() {
  const [activeCategory, setActiveCategory] = useState<FaqCategoryKey>("events");
  const [openId, setOpenId] = useState<string | null>(
    "What kind of industry events does LSI organise?"
  );

  const toggleFaq = (question: string) => {
    setOpenId((prev) => (prev === question ? null : question));
  };

  const currentFaqs = faqData[activeCategory].items;

  return (
    <section
      id="faqs"
      className="w-full relative py-16 sm:py-24 bg-white text-slate-900 border-t border-slate-200"
    >
      <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Heading & Subtext (Matches Home Page Style) */}
          <div className="lg:col-span-5 flex flex-col items-start text-left sticky top-28">
            <SplitText
              text="FAQ's"
              tag="h2"
              splitType="chars"
              textAlign="left"
              useScrollTrigger={true}
              delay={25}
              duration={0.7}
              className="text-4xl sm:text-5xl font-extrabold text-[#0b1428] tracking-tight font-heading leading-tight mb-6"
            />
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal max-w-md">
              Find quick answers to common questions about student life, masterclasses, campus experiences, and events at LSI.
            </p>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 w-full mt-6">
              {(Object.keys(faqData) as FaqCategoryKey[]).map((key) => {
                const isActive = activeCategory === key;
                return (
                  <button
                    key={key}
                    onClick={() => {
                      setActiveCategory(key);
                      setOpenId(faqData[key].items[0]?.q || null);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-emerald-600 text-white shadow-sm"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {faqData[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive Accordion (Matches Home Page Style) */}
          <div className="lg:col-span-7 w-full flex flex-col border-t border-slate-200">
            {currentFaqs.map((faq) => {
              const isOpen = openId === faq.q;
              return (
                <div
                  key={faq.q}
                  className="border-b border-slate-200 transition-colors duration-200"
                >
                  <button
                    onClick={() => toggleFaq(faq.q)}
                    className="w-full py-5 sm:py-6 flex items-center justify-between text-left gap-4 group cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span
                      style={{ letterSpacing: "0px" }}
                      className={`text-lg sm:text-xl font-medium font-heading transition-colors duration-200 ${
                        isOpen
                          ? "text-emerald-600 font-bold"
                          : "text-[#0b1428] group-hover:text-emerald-600"
                      }`}
                    >
                      {faq.q}
                    </span>
                    <span className="shrink-0 text-slate-500 transition-transform duration-300">
                      {isOpen ? (
                        <ArrowUp className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <ArrowDown className="w-5 h-5 group-hover:text-emerald-600" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                        className="overflow-hidden"
                      >
                        <p
                          style={{ letterSpacing: "0px" }}
                          className="text-slate-600 text-base leading-relaxed font-normal pt-1 pb-6 pr-6"
                        >
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default StudentLifeFaqSection;
