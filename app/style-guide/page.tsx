import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Download } from "lucide-react";
import { Button } from "@/components/common/Button";

export const metadata: Metadata = {
  title: "Design System & Style Guide Prototype | LSI",
  description:
    "Visual prototype of LSI brand colors, gradient backgrounds, button styles, and typography scale.",
};

const brandColors = [
  { name: "Primary Navy", hex: "#334180", token: "--primary", textLight: true, usage: "Primary buttons, brand links" },
  { name: "Primary Hover", hex: "#273368", token: "--primary-hover", textLight: true, usage: "Button hover state" },
  { name: "Heading Blue", hex: "#314b83", token: "Section H2", textLight: true, usage: "Section titles (Overview, etc.)" },
  { name: "Dark Heading", hex: "#0b1428", token: "FAQ / Dark Text", textLight: true, usage: "High-contrast headings" },
  { name: "Accent Gold", hex: "#f9d868", token: "Highlight / Active", textLight: false, usage: "Hero highlights, active tabs" },
  { name: "Amber Accent", hex: "#f59e0b", token: "Bullets / Icons", textLight: false, usage: "Diamond bullets, badges" },
  { name: "Foreground", hex: "#171717", token: "--foreground", textLight: true, usage: "Default body text" },
  { name: "Background", hex: "#ffffff", token: "--background", textLight: false, usage: "Page canvas" },
];

const gradients = [
  {
    name: "Hero & Breadcrumb Banner",
    usedIn: "HeroSliderSection, Program Banners, About / Student Life Banners",
    css: "linear-gradient(93deg, rgba(5, 92, 2, 1) 0%, rgba(54, 73, 158, 1) 100%)",
  },
  {
    name: "Curriculum & Mentor Gradient",
    usedIn: "ProgramCurriculumSection, MeetOurMentorSection, ClubsCommitteesSection, TestimonialsSection",
    css: "linear-gradient(145deg, rgb(50, 68, 108) 0%, rgb(55, 108, 16) 100%)",
  },
  {
    name: "Green-to-Blue Feature Gradient",
    usedIn: "AboutSection, StudentLifeSection, AboutBentoSection, VideoMaskedHeadingSection",
    css: "linear-gradient(145deg, rgb(17, 133, 13) 0%, rgb(49, 75, 131) 100%)",
  },
  {
    name: "Plum-to-Navy Gradient",
    usedIn: "OurCampusesSection, ProgramOverviewBar, AboutBentoSection",
    css: "linear-gradient(145deg, rgb(119, 28, 89) 0%, rgb(25, 32, 72) 100%)",
  },
  {
    name: "Teal-to-Plum Gradient",
    usedIn: "ClassroomSessionsSection",
    css: "linear-gradient(28deg, rgba(7, 116, 130, 1) 0%, rgba(0, 59, 77, 1) 48%, rgb(79, 7, 65) 100%)",
  },
  {
    name: "Deep Emerald-Navy Card",
    usedIn: "ProgramAdmissionsFeesSection",
    css: "linear-gradient(135deg, #052614 0%, #071f2c 45%, #0d172e 100%)",
  },
];

const typographySpecs = [
  {
    tag: "H1",
    className: "h1",
    mobile: "46px / 48px",
    tablet: "56px / 56px",
    desktop: "64px / 64px",
    weight: "400 (Regular)",
    sample: "Best Integrative Nutrition & Dietetics Institute.",
  },
  {
    tag: "Breadcrumb H1",
    className: "breadcrumb-heading",
    mobile: "48px / 48px",
    tablet: "48px / 48px",
    desktop: "48px / 48px",
    weight: "400 (Regular)",
    sample: "B.Sc. (Hons) Integrative Nutrition & Dietetics",
  },
  {
    tag: "H2",
    className: "h2",
    mobile: "40px / 44px",
    tablet: "56px / 59px",
    desktop: "64px / 64px",
    weight: "400 (Regular)",
    sample: "PROGRAM OVERVIEW",
  },
  {
    tag: "H3",
    className: "h3",
    mobile: "32px / 35px",
    tablet: "40px / 44px",
    desktop: "48px / 50px",
    weight: "400 (Regular)",
    sample: "Experiential Learning & Labs",
  },
  {
    tag: "H4",
    className: "h4",
    mobile: "24px / 28px",
    tablet: "28px / 32px",
    desktop: "30px / 33px",
    weight: "400 (Regular)",
    sample: "Semester-Wise Core & Elective Subjects",
  },
  {
    tag: "H5",
    className: "h5",
    mobile: "20px / 24px",
    tablet: "22px / 26px",
    desktop: "24px / 28px",
    weight: "400 (Regular)",
    sample: "Clinical Nutrition & Diet Therapy",
  },
  {
    tag: "H6",
    className: "h6",
    mobile: "17px / 21px",
    tablet: "18px / 22px",
    desktop: "20px / 24px",
    weight: "400 (Regular)",
    sample: "University of Mumbai Affiliated Colleges",
  },
];

export default function StyleGuidePage() {
  return (
    <div className="w-full bg-white text-zinc-900">
      {/* Hero Banner */}
      <section className="w-full p-3 sm:p-4 bg-white">
        <div
          className="relative w-full min-h-[360px] text-white overflow-hidden rounded-[20px] flex flex-col justify-between pt-24 pb-10 px-6 sm:px-10 lg:px-12 shadow-2xl"
          style={{
            background:
              "linear-gradient(93deg, rgba(5, 92, 2, 1) 0%, rgba(54, 73, 158, 1) 100%)",
          }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-50" />
          <div className="max-w-[87rem] mx-auto w-full relative z-10">
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-200">
                <li>
                  <Link href="/" className="hover:text-[#f9d868] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
                </li>
                <li className="text-[#f9d868] font-semibold" aria-current="page">
                  Style Guide Prototype
                </li>
              </ol>
            </nav>

            <h1 className="breadcrumb-heading font-heading text-white font-normal">
              LSI Design System{" "}
              <span className="block text-[#f9d868] mt-1">
                &amp; Visual Prototype
              </span>
            </h1>
            <p className="text-slate-200 max-w-2xl mt-4">
              Single-page reference for all brand colors, gradient backgrounds, button styles, and responsive typography scales used across the website.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12 py-14 space-y-20">
        {/* 1. Brand Colors */}
        <section>
          <div className="mb-8 border-b border-slate-200 pb-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#334180] block mb-2">
              01 · Color Palette
            </span>
            <h2 className="h3 text-[#0b1428]">Brand &amp; Surface Colors</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {brandColors.map((color) => (
              <div
                key={color.name}
                className="rounded-2xl border border-slate-200 overflow-hidden shadow-sm bg-white"
              >
                <div
                  className="h-24 p-4 flex items-end justify-between border-b border-slate-100"
                  style={{ backgroundColor: color.hex }}
                >
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded ${
                      color.textLight
                        ? "bg-black/25 text-white"
                        : "bg-white/75 text-zinc-900"
                    }`}
                  >
                    {color.hex}
                  </span>
                </div>
                <div className="p-4 space-y-1">
                  <div className="text-base font-semibold text-zinc-900">
                    {color.name}
                  </div>
                  <div className="text-xs font-mono text-slate-500">
                    {color.token}
                  </div>
                  <div className="text-xs text-slate-600 pt-1">
                    {color.usage}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Gradient Backgrounds */}
        <section>
          <div className="mb-8 border-b border-slate-200 pb-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#334180] block mb-2">
              02 · Gradients
            </span>
            <h2 className="h3 text-[#0b1428]">Gradient Backgrounds</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {gradients.map((g) => (
              <div
                key={g.name}
                className="rounded-2xl border border-slate-200 overflow-hidden shadow-md bg-white flex flex-col"
              >
                <div
                  className="h-44 p-6 relative flex flex-col justify-between text-white overflow-hidden"
                  style={{ background: g.css }}
                >
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-50" />
                  <span className="relative z-10 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider bg-black/25 px-3 py-1 rounded-full w-fit">
                    With 40px Grid Overlay
                  </span>
                  <div className="relative z-10 text-xl font-semibold">
                    {g.name}
                  </div>
                </div>
                <div className="p-5 space-y-2">
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Used In
                  </div>
                  <div className="text-sm text-slate-800 font-medium">
                    {g.usedIn}
                  </div>
                  <div className="text-xs font-mono text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-200 break-all">
                    background: {g.css};
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Button Styles */}
        <section>
          <div className="mb-8 border-b border-slate-200 pb-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#334180] block mb-2">
              03 · Interactive Controls
            </span>
            <h2 className="h3 text-[#0b1428]">Button Styles</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Light Surface Buttons */}
            <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 bg-slate-50 space-y-6">
              <div>
                <div className="text-sm font-semibold text-zinc-900 uppercase tracking-wider">
                  Light Surface Variants
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  Square animated `&lt;Button /&gt;` (`rounded-none`, `2px` border) &amp; Pill CTAs (`rounded-full`)
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Button variant="solid" size="sm">
                  Solid SM
                </Button>
                <Button variant="solid" size="md">
                  Solid MD
                </Button>
                <Button variant="solid" size="lg">
                  Solid LG
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Button variant="outline" size="sm">
                  Outline SM
                </Button>
                <Button variant="outline" size="md">
                  Outline MD
                </Button>
                <Button variant="outline" size="lg">
                  Outline LG
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-slate-200">
                <Link
                  href="#typography"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#334180] text-white text-sm sm:text-base font-medium hover:bg-[#273368] transition-all shadow-md hover:shadow-xl group"
                >
                  <Download className="w-4 h-4" />
                  <span>Primary Pill CTA</span>
                </Link>

                <Link
                  href="#typography"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f9d868] text-zinc-950 text-sm font-semibold hover:bg-amber-300 transition-all shadow-md"
                >
                  <span>Gold Accent Pill</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Dark / Gradient Surface Buttons */}
            <div
              className="p-6 sm:p-8 rounded-2xl border border-white/15 text-white space-y-6 relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(145deg, rgb(50, 68, 108) 0%, rgb(55, 108, 16) 100%)",
              }}
            >
              <div>
                <div className="text-sm font-semibold text-[#f9d868] uppercase tracking-wider">
                  Dark / Gradient Surface Variants
                </div>
                <div className="text-xs text-slate-300 mt-1">
                  Used inside Hero Slider, Curriculum Tabs &amp; Carousel Controls
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f9d868] text-zinc-950 text-sm font-bold shadow-lg">
                  Apply Now
                  <ArrowUpRight className="w-4 h-4" />
                </span>

                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-medium backdrop-blur-sm transition-colors">
                  Explore Programmes
                </span>
              </div>

              <div className="pt-2 border-t border-white/15 flex flex-wrap items-center gap-3">
                <div className="px-4 py-2 rounded-r-xl bg-[#f9d868] text-zinc-950 text-[14px] leading-[20px] font-semibold shadow-lg">
                  Active Sem Tab (`#f9d868`)
                </div>
                <div className="px-4 py-2 rounded-r-xl text-slate-200 text-[14px] leading-[20px] font-semibold border border-white/15">
                  Inactive Sem Tab
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Typography Scale */}
        <section id="typography">
          <div className="mb-8 border-b border-slate-200 pb-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#334180] block mb-2">
              04 · Typography (`Bdogrotesk, Arial, sans-serif`)
            </span>
            <h2 className="h3 text-[#0b1428]">Headings &amp; Paragraph Scale</h2>
          </div>

          <div className="space-y-6">
            {typographySpecs.map((item) => (
              <div
                key={item.tag}
                className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-1 rounded-md bg-[#334180] text-white text-xs font-bold">
                      {item.tag}
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      .{item.className} · Weight: {item.weight}
                    </span>
                  </div>
                  <div className="text-xs font-mono text-slate-600">
                    Mobile: <strong>{item.mobile}</strong> · Tablet (md):{" "}
                    <strong>{item.tablet}</strong> · Desktop (lg):{" "}
                    <strong>{item.desktop}</strong>
                  </div>
                </div>
                <div className={`${item.className} text-[#0b1428] break-words`}>
                  {item.sample}
                </div>
              </div>
            ))}

            {/* Lead & Body Paragraph */}
            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50 space-y-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-emerald-700 text-white text-xs font-bold">
                    Lead Paragraph (.lead / .large-paragraph)
                  </span>
                  <span className="text-xs font-mono text-slate-600">
                    17px/26px → 18px/27px → 20px/30px · Weight: 300 (Light)
                  </span>
                </div>
                <div className="lead text-zinc-700">
                  Designed for students exploring career options after 12th and NEET alternatives beyond MBBS, this B.Sc. in Integrative Nutrition and Dietetics provides in-depth knowledge of nutrition, wellness, and healthy diet planning.
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-zinc-800 text-white text-xs font-bold">
                    Body Paragraph (&lt;p&gt;)
                  </span>
                  <span className="text-xs font-mono text-slate-600">
                    15px/22px → 16px/24px → 18px/28px · Weight: 300 (Light)
                  </span>
                </div>
                <p className="text-zinc-700">
                  Developed in consultation with global dietitians and nutrition experts, it combines practical exposure, experiential learning, and internships — backed by strong placement support across hospitals, wellness clinics, and food industries.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
