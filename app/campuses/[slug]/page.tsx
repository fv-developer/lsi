import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import {
  campusesData,
  getAllCampusSlugs,
  getCampusBySlug,
} from "@/data/campusesData";
import { CampusDetailView } from "@/components/sections/campus-tour/CampusDetailView";

interface CampusPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllCampusSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CampusPageProps): Promise<Metadata> {
  const { slug } = await params;
  const campus = getCampusBySlug(slug);

  if (!campus) {
    return {
      title: "Campus Not Found | LSI",
    };
  }

  return {
    title: `${campus.shortName} Campus | LSI - Lifeness Science Institute`,
    description: `${campus.shortIntro} Explore infrastructure, facilities, and programmes offered at ${campus.name}.`,
  };
}

export default async function IndividualCampusPage({ params }: CampusPageProps) {
  const { slug } = await params;
  const campus = getCampusBySlug(slug);

  if (!campus) {
    notFound();
  }

  const otherCampuses = campusesData.filter((c) => c.slug !== campus.slug);

  return (
    <div className="w-full bg-white">
      {/* A. Campus Hero Section (LSI Signature Framed Hero) */}
      <section className="w-full p-3 sm:p-4 lg:p-4 bg-white flex flex-col justify-between">
        <div
          className="relative w-full min-h-[540px] sm:min-h-[580px] lg:min-h-[620px] text-white overflow-hidden rounded-[20px] flex flex-col justify-between pt-28 pb-8 sm:pb-12 border border-white/10 shadow-2xl"
          style={{
            background:
              "linear-gradient(93deg, rgba(5, 92, 2, 1) 0%, rgba(54, 73, 158, 1) 100%)",
          }}
        >
          {/* Full-Bleed Campus Hero Photography */}
          <div className="absolute inset-0 z-0">
            <Image
              src={campus.heroImage}
              alt={campus.heroImageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-50 brightness-95 contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/20 z-[1]" />
          </div>

          <div className="flex-1" />

          {/* Main Hero Content */}
          <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12 relative z-10 w-full">
            {/* Breadcrumb Navigation */}
            <nav aria-label="Breadcrumb" className="mb-4 sm:mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-slate-300">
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
                <li>
                  <Link
                    href="/campus-tour"
                    className="hover:text-[#f89031] transition-colors"
                  >
                    Campus Tour
                  </Link>
                </li>
                <li>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </li>
                <li className="text-[#f78924] font-semibold" aria-current="page">
                  {campus.shortName}
                </li>
              </ol>
            </nav>

            {/* Campus Heading & Intro */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-4xl space-y-3.5">
                <p className="text-xs sm:text-sm uppercase tracking-[0.16em] text-white/80 font-medium">
                  {campus.accreditation}
                </p>
                <h1 className="breadcrumb-heading font-heading !text-[42px] sm:!text-[48px] !leading-[48px] tracking-tight font-normal text-white">
                  {campus.name}
                  <span className="block text-[#f78924] mt-1 font-normal">
                    {campus.location}
                  </span>
                </h1>
                <p className="font-body text-slate-200 text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed font-light pt-1">
                  {campus.shortIntro}
                </p>
              </div>

              {campus.partnerLogo && (
                <div className="relative h-14 w-36 sm:h-16 sm:w-44 bg-white/95 rounded-xl px-3 py-2 shrink-0 shadow-lg">
                  <Image
                    src={campus.partnerLogo}
                    alt={campus.institutionName}
                    fill
                    sizes="180px"
                    className="object-contain p-2"
                  />
                </div>
              )}
            </div>

            {/* Integrated Bottom Quick Metadata Strip */}
            <div className="mt-8 sm:mt-10 pt-6 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {campus.quickMetrics.map((metric) => (
                <div key={metric.label}>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-white/60 block">
                    {metric.label}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-white mt-1 block">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* B–G. Campus Detail Interactive Sections */}
      <CampusDetailView campus={campus} otherCampuses={otherCampuses} />
    </div>
  );
}
