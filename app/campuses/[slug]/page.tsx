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
import { FaqSection } from "@/components/sections";
import { campusTourFaqs } from "@/data/faqData";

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
          className="relative w-full min-h-[460px] sm:min-h-[500px] lg:min-h-[540px] text-white overflow-hidden rounded-[20px] flex flex-col justify-between pt-24 pb-10 sm:pb-14 border border-white/10 shadow-2xl"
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
              <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-white">
                <li>
                  <Link
                    href="/"
                    className="hover:opacity-80 transition-opacity"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <ChevronRight className="w-3.5 h-3.5 text-white/70 shrink-0" />
                </li>
                <li>
                  <Link
                    href="/campus-tour"
                    className="hover:opacity-80 transition-opacity"
                  >
                    Campus Tour
                  </Link>
                </li>
                <li>
                  <ChevronRight className="w-3.5 h-3.5 text-white/70 shrink-0" />
                </li>
                <li className="text-white font-semibold" aria-current="page">
                  {campus.shortName}
                </li>
              </ol>
            </nav>

            {/* College Name */}
            <div className="max-w-4xl">
              <h1 className="breadcrumb-heading font-heading !text-[42px] sm:!text-[48px] !leading-[48px] tracking-tight font-normal text-white">
                {campus.name}
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Detail Interactive Sections */}
      <CampusDetailView campus={campus} otherCampuses={otherCampuses} />

      {/* Campus FAQs Section */}
      <FaqSection items={campusTourFaqs} />
    </div>
  );
}
