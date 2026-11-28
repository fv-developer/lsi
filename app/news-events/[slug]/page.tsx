import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  Clock,
  ArrowLeft,
  CheckCircle2,
  ArrowUpRight,
  User,
  BookOpen,
} from "lucide-react";
import { newsEventsData, NewsEventItem } from "@/data/newsEventsData";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return newsEventsData.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = newsEventsData.find((p) => p.slug === slug);

  if (!item) {
    return {
      title: "Article Not Found | LSI",
    };
  }

  return {
    title: `${item.title} | LSI News & Events`,
    description: item.excerpt,
  };
}

export default async function NewsEventDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const currentItem = newsEventsData.find((p) => p.slug === slug);

  if (!currentItem) {
    notFound();
  }

  // Recent articles excluding current
  const recentArticles = newsEventsData
    .filter((p) => p.id !== currentItem.id)
    .slice(0, 5);

  // Group categories with counts
  const categoryCounts = newsEventsData.reduce<Record<string, number>>(
    (acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + 1;
      return acc;
    },
    {}
  );

  return (
    <div className="w-full bg-[#fbfbfb] min-h-screen detail-page-typography">
      {/* 
        SCOPED TYPOGRAPHY FOR DETAIL PAGE ONLY:
        h2: 30px
        h3: 22px
        h4: 20px
        h5: 18px
        h6: 16px
      */}
      <style>{`
        .detail-page-typography h1 {
          font-size: 30px !important;
          line-height: 1.25 !important;
        }
        .detail-page-typography h2 {
          font-size: 30px !important;
          line-height: 1.25 !important;
        }
        .detail-page-typography h3 {
          font-size: 22px !important;
          line-height: 1.3 !important;
        }
        .detail-page-typography h4 {
          font-size: 20px !important;
          line-height: 1.35 !important;
        }
        .detail-page-typography h5 {
          font-size: 18px !important;
          line-height: 1.4 !important;
        }
        .detail-page-typography h6 {
          font-size: 16px !important;
          line-height: 1.45 !important;
        }
      `}</style>

      {/* 
        HERO SECTION: Dark Background Header
        No standard hero breadcrumb banner
      */}
      <section className="w-full bg-[#03401e] text-white pt-32 pb-12 sm:pb-16 relative overflow-hidden">
        {/* Subtle ambient lighting */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-emerald-400/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-[#022c15]/40 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-[87rem] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
          {/* Back Navigation Link */}
          <Link
            href="/news-events"
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-300 hover:text-[#f9d868] transition-colors mb-5 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to All News &amp; Events</span>
          </Link>

          {/* Category Badge & Read Time */}
          <div className="flex flex-wrap items-center gap-3 mb-3.5">
            <span className="bg-[#f9d868] text-[#03401e] font-semibold text-xs px-3.5 py-1 rounded-full uppercase tracking-wider">
              {currentItem.category}
            </span>
            <span className="text-slate-400 text-xs flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {currentItem.readTime}
            </span>
          </div>

          {/* Heading strictly sized at 30px as requested */}
          <h1 className="!text-[30px] font-bold text-white leading-[1.25] tracking-tight font-heading max-w-4xl mb-5">
            {currentItem.title}
          </h1>

          {/* Meta Details: Author, Date, Venue */}
          <div className="flex flex-wrap items-center gap-y-3 gap-x-6 text-xs sm:text-sm text-slate-300 pt-4 border-t border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
                <User className="w-3.5 h-3.5" />
              </div>
              <span className="font-medium text-white">{currentItem.author}</span>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-400" />
              <span>{currentItem.date}</span>
            </div>

            {currentItem.venue && (
              <div className="hidden sm:flex items-center gap-2 text-slate-400">
                <span>·</span>
                <span>{currentItem.venue}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 
        MAIN BODY: 70% Left Side (Article Details) & 30% Right Side (Sidebar)
      */}
      <main className="max-w-[87rem] mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-16">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-start">
          {/* ================= LEFT SIDE (70%) ================= */}
          <article className="w-full lg:w-[68%] xl:w-[70%] space-y-8">
            {/* Featured Hero Image */}
            <div className="relative w-full h-[280px] sm:h-[400px] md:h-[460px] rounded-[24px] overflow-hidden bg-neutral-100 shadow-sm border border-neutral-200/80">
              <Image
                src={currentItem.image}
                alt={currentItem.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
              />
            </div>

            {/* Key Takeaways Callout Card */}
            {currentItem.keyHighlights && currentItem.keyHighlights.length > 0 && (
              <div className="bg-[#f3f9f3] border-l-4 border-[#03401e] p-5 sm:p-6 rounded-2xl space-y-3">
                <h3 className="!text-[22px] font-bold text-[#03401e] flex items-center gap-2 font-heading">
                  <BookOpen className="w-5 h-5 text-[#03401e]" />
                  Key Takeaways &amp; Overview
                </h3>
                <ul className="space-y-2.5">
                  {currentItem.keyHighlights.map((hl, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-800">
                      <CheckCircle2 className="w-4 h-4 text-[#03401e] mt-0.5 shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Rich Article Body Paragraphs */}
            <div className="space-y-5 text-neutral-700 leading-relaxed text-sm sm:text-base">
              {currentItem.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="font-normal text-neutral-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Author Attribution Card */}
            <div className="bg-white rounded-[20px] p-6 border border-neutral-200/90 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left mt-10">
              <div className="w-14 h-14 rounded-full bg-[#03401e] text-white flex items-center justify-center font-bold text-lg shrink-0">
                <User className="w-7 h-7 text-[#f9d868]" />
              </div>
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                  Published by
                </span>
                <h4 className="!text-[20px] font-bold text-neutral-900 font-heading">
                  {currentItem.author}
                </h4>
                <p className="text-xs sm:text-sm text-neutral-500">
                  Lifeness Science Institute (LSI) is India&apos;s premier specialist institute for Integrative Nutrition, Clinical Dietetics &amp; Lifestyle Medicine.
                </p>
              </div>
            </div>

            {/* Back to Listing Button */}
            <div className="pt-6 border-t border-neutral-200 flex items-center justify-between">
              <Link
                href="/news-events"
                className="inline-flex items-center gap-2 bg-[#f9d868] hover:bg-[#e6c452] text-[#03401e] font-semibold text-xs sm:text-sm px-6 py-3 rounded-[10px] transition shadow-md"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>All Articles &amp; Events</span>
              </Link>

              <span className="text-xs text-neutral-400">
                {currentItem.date}
              </span>
            </div>
          </article>

          {/* ================= RIGHT SIDE (30% SIDEBAR) ================= */}
          <aside className="w-full lg:w-[32%] xl:w-[30%] shrink-0 space-y-8 lg:sticky lg:top-24">
            {/* Widget 1: Recent Articles */}
            <div className="bg-white rounded-[24px] p-5 sm:p-6 border border-neutral-200/90 shadow-sm space-y-5">
              <h3 className="!text-[22px] font-bold text-neutral-900 pb-3 border-b border-neutral-100 flex items-center justify-between font-heading">
                <span>Recent Articles</span>
                <span className="text-xs font-normal text-neutral-400">LSI Blog</span>
              </h3>

              <div className="space-y-4">
                {recentArticles.map((art) => (
                  <Link
                    key={art.id}
                    href={`/news-events/${art.slug}`}
                    className="group flex items-start gap-3.5 hover:bg-neutral-50 p-2 rounded-xl transition"
                  >
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-neutral-100 border border-neutral-200">
                      <Image
                        src={art.image}
                        alt={art.title}
                        fill
                        sizes="64px"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-semibold text-[#03401e] block mb-1 uppercase tracking-wide">
                        {art.category}
                      </span>
                      <h4 className="!text-[15px] font-semibold text-neutral-900 group-hover:text-[#03401e] transition-colors line-clamp-2 leading-snug font-heading">
                        {art.title}
                      </h4>
                      <span className="text-[11px] text-neutral-400 mt-1 block">
                        {art.date}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Widget 2: Categories */}
            <div className="bg-white rounded-[24px] p-5 sm:p-6 border border-neutral-200/90 shadow-sm space-y-4">
              <h3 className="!text-[22px] font-bold text-neutral-900 pb-3 border-b border-neutral-100 font-heading">
                Categories
              </h3>

              <div className="space-y-2">
                {Object.entries(categoryCounts).map(([cat, count]) => (
                  <Link
                    key={cat}
                    href="/news-events"
                    className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-neutral-50 text-xs sm:text-sm text-neutral-700 hover:text-black transition"
                  >
                    <span className="font-medium">{cat}</span>
                    <span className="text-xs font-semibold bg-[#03401e]/10 text-[#03401e] px-2.5 py-0.5 rounded-full">
                      {count}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Widget 3: Admissions & Academic Programs Callout */}
            <div
              className="rounded-[24px] p-6 text-white relative overflow-hidden shadow-lg"
              style={{
                background:
                  "linear-gradient(135deg, #03401e 0%, #06622f 100%)",
              }}
            >
              <span className="bg-[#f9d868] text-[#03401e] font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full inline-block mb-3">
                Admissions Open 2026-27
              </span>
              <h4 className="!text-[20px] font-bold leading-snug mb-2 font-heading">
                Study Integrative Nutrition &amp; Dietetics
              </h4>
              <p className="text-xs text-slate-200 mb-5 leading-relaxed">
                B.Sc., M.Sc., and Postgraduate Diplomas affiliated with leading universities and mentored by Luke Coutinho.
              </p>
              <Link
                href="/admissions"
                className="bg-[#f9d868] hover:bg-[#e6c452] text-[#03401e] font-semibold text-xs px-5 py-2.5 rounded-[10px] transition shadow inline-flex items-center gap-1.5"
              >
                <span>Apply Online</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
