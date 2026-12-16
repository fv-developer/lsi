import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowDownRight } from "lucide-react";
import { campusesData } from "@/data/campusesData";
import { CampusTourShowcase } from "@/components/sections/campus-tour/CampusTourShowcase";
import { FaqSection } from "@/components/sections";
import { campusTourFaqs } from "@/data/faqData";

export const metadata: Metadata = {
  title: "Campus Tour | LSI - Lifeness Science Institute",
  description:
    "Explore Lifeness Science Institute's four University of Mumbai-affiliated autonomous campuses across Malad West, Ghatkopar West, Kalyan, and Kalina Santacruz.",
};

export default function CampusTourPage() {
  return (
    <div className="w-full bg-white">
      {/* Framed Architectural Hero Banner matching LSI visual system */}
      <section className="w-full p-3 sm:p-4 lg:p-4 bg-white flex flex-col justify-between">
        <div
          className="relative w-full min-h-[520px] sm:min-h-[560px] lg:min-h-[600px] text-white overflow-hidden rounded-[20px] flex flex-col justify-between pt-28 pb-8 sm:pb-10 border border-white/10 shadow-2xl"
          style={{
            background:
              "linear-gradient(93deg, rgba(5, 92, 2, 1) 0%, rgba(54, 73, 158, 1) 100%)",
          }}
        >
          {/* Background Image & Gradient Veil */}
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1800&q=85"
              alt="Lifeness Science Institute Campuses across Mumbai"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-40 brightness-90 contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/15 z-[1]" />
          </div>

          <div className="flex-1" />

          {/* Main Hero Copy & Quick-Jump Campus Index */}
          <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12 relative z-10 w-full">
            {/* Breadcrumb Navigation */}
            <nav aria-label="Breadcrumb" className="mb-4 sm:mb-6">
              <ol className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300">
                <li>
                  <Link
                    href="/"
                    className="hover:text-[#f89031] transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </li>
                <li className="text-[#f78924] font-semibold" aria-current="page">
                  Campus Tour
                </li>
              </ol>
            </nav>

            <div className="max-w-4xl space-y-4">
              <h1 className="breadcrumb-heading font-heading !text-[48px] !leading-[48px] tracking-tight font-normal text-white">
                Explore Our{" "}
                <span className="block text-[#f78924] mt-1 font-normal">
                  Mumbai Campuses &amp; Facilities
                </span>
              </h1>

              <p className="font-body text-slate-200 text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed font-light">
                Step inside four University of Mumbai-affiliated autonomous campuses equipped with clinical nutrition laboratories, modern classrooms, research libraries, and vibrant student spaces.
              </p>
            </div>

            {/* Integrated Bottom Quick-Jump Campus Strip */}
            <div className="mt-8 sm:mt-10 pt-6 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {campusesData.map((campus) => (
                <a
                  key={campus.slug}
                  href={`#${campus.slug}`}
                  className="group flex items-start justify-between gap-2 p-3.5 sm:p-4 rounded-xl bg-white/95 hover:bg-white border border-white/80 shadow-lg hover:shadow-xl transition-all"
                >
                  <div>
                    <span className="text-[11px] font-mono font-semibold text-[#f78924] block">
                      {campus.index}
                    </span>
                    <span className="text-sm font-semibold text-[#181f3d] group-hover:text-[#314b83] transition-colors block mt-0.5">
                      {campus.shortName}
                    </span>
                    <span className="text-xs text-zinc-500 block mt-0.5">
                      {campus.area}
                    </span>
                  </div>
                  <ArrowDownRight className="w-4 h-4 text-[#314b83]/70 group-hover:text-[#f78924] shrink-0 mt-1 transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Editorial Campus Tour Showcase */}
      <CampusTourShowcase />

      {/* Campus Tour FAQs Section */}
      <FaqSection items={campusTourFaqs} />
    </div>
  );
}
