"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  ArrowUpRight,
  ArrowRight,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";

interface ContactCampus {
  id: string;
  index: string;
  badge: string;
  tabLabel: string;
  code: string;
  name: string;
  address: string;
  email: string;
  phones: string[];
  hours: string;
  image: string;
  imageAlt: string;
  mapQuery: string;
  mapsUrl: string;
}

const CONTACT_CAMPUSES: ContactCampus[] = [
  {
    id: "mkes-malad",
    index: "01",
    badge: "Malad (West)",
    tabLabel: "Malad (West)",
    code: "MKES CAMPUS",
    name: "MKES Nagindas Khandwala College",
    address:
      "LSI - Nagindas Khandwala College, Bhavishya Bharat Campus, off Swami Vivekanand Road, Kandivali, Malad (W), Mumbai, Maharashtra 400064",
    email: "lsi.mkes@futurevarsity.edu.in",
    phones: ["+91 86459 31111", "+91 86459 81111"],
    hours: "Mon – Sat · 10:00 AM – 6:00 PM",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "MKES Nagindas Khandwala College Campus, Malad West",
    mapQuery: "Nagindas+Khandwala+College+Malad+West+Mumbai",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Nagindas+Khandwala+College+Malad+West+Mumbai",
  },
  {
    id: "bkbc-kalyan",
    index: "02",
    badge: "Kalyan (West)",
    tabLabel: "Kalyan (West)",
    code: "BKBC CAMPUS",
    name: "B.K. Birla College (Empowered Autonomous)",
    address:
      "LSI - B.K. Birla College Road, Kalyan West, Maharashtra 421301",
    email: "lsi.bkbc@futurevarsity.edu.in",
    phones: ["+91 86459 31111", "+91 86458 91111"],
    hours: "Mon – Sat · 10:00 AM – 6:00 PM",
    image:
      "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "B.K. Birla College Campus, Kalyan West",
    mapQuery: "B+K+Birla+College+Kalyan+West+Maharashtra",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=B+K+Birla+College+Kalyan+West+Maharashtra",
  },
  {
    id: "rav-ghatkopar",
    index: "03",
    badge: "Ghatkopar (East)",
    tabLabel: "Ghatkopar (East)",
    code: "RAV CAMPUS",
    name: "Laxmichand Golwala College (Autonomous)",
    address:
      "LSI - Ramji Assar Vidyalaya Wadi Trust's Laxmichand Golwala College, M. G. Road, Ghatkopar (E), Mumbai - 400077",
    email: "lsi.rav@futurevarsity.edu.in",
    phones: ["+91 86459 31111"],
    hours: "Mon – Sat · 10:00 AM – 6:00 PM",
    image: "/images/about/about-card-1.jpg",
    imageAlt: "Laxmichand Golwala College RAV Campus, Ghatkopar East",
    mapQuery: "Laxmichand+Golwala+College+Ghatkopar+East+Mumbai",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Laxmichand+Golwala+College+Ghatkopar+East+Mumbai",
  },
  {
    id: "bcp-santacruz",
    index: "04",
    badge: "Kalina, Santacruz (E)",
    tabLabel: "Santacruz (East)",
    code: "BCP CAMPUS",
    name: "Bombay College of Pharmacy (Autonomous)",
    address:
      "LSI - Bombay College of Pharmacy, Kolivery Village, Mathuradas Colony, Kalina, Santacruz (E), Mumbai, Maharashtra 400098",
    email: "info.lsi@futurevarsity.edu.in",
    phones: ["+91 86459 31111", "+91 72529 84000"],
    hours: "Mon – Sat · 10:00 AM – 6:00 PM",
    image:
      "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Bombay College of Pharmacy Campus, Kalina Santacruz East",
    mapQuery: "Bombay+College+of+Pharmacy+Kalina+Santacruz+East+Mumbai",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Bombay+College+of+Pharmacy+Kalina+Santacruz+East+Mumbai",
  },
];

const PROGRAMMES_LIST = [
  "B.Sc. (Hons) in Integrative Nutrition & Dietetics",
  "M.Sc. in Integrative Nutrition & Dietetics",
  "PG Diploma in Holistic Lifestyle & Wellness Coaching",
  "DHIL - Diploma in Health & Integrative Lifestyle",
];

const ENQUIRY_TYPES = [
  "Admissions",
  "Guided Campus Visit",
  "Fee Structure & Scholarships",
  "Clinical Internships & Placements",
  "General Enquiry",
];

const CALENDLY_URL =
  "https://calendly.com/ravindra-pal-futurevarsity/30min?hide_gdpr_banner=1&hide_event_type_details=1&primary_color=334180&text_color=0b1428";

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: {
        url: string;
        parentElement: HTMLElement;
      }) => void;
    };
  }
}

export function ContactPageContent() {
  const [selectedMapCampusId, setSelectedMapCampusId] = useState<string>(
    CONTACT_CAMPUSES[0].id
  );
  const [activeRightPanel, setActiveRightPanel] = useState<
    "enquiry" | "calendly"
  >("enquiry");
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    enquiryType: "Admissions",
    preferredCampus: CONTACT_CAMPUSES[0].badge,
    programme: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [calendlyLoading, setCalendlyLoading] = useState(true);
  const calendlyContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeRightPanel !== "calendly") return;

    const container = calendlyContainerRef.current;
    setCalendlyLoading(true);

    const initWidget = () => {
      if (!container || !window.Calendly?.initInlineWidget) return;
      container.innerHTML = "";
      window.Calendly.initInlineWidget({
        url: CALENDLY_URL,
        parentElement: container,
      });
      const iframe = container.querySelector("iframe");
      if (iframe) {
        iframe.addEventListener("load", () => setCalendlyLoading(false), {
          once: true,
        });
      }
      // Fallback timeout in case iframe load event fires before listener attaches
      setTimeout(() => setCalendlyLoading(false), 1800);
    };

    const cleanupContainer = () => {
      if (container) {
        container.innerHTML = "";
      }
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://assets.calendly.com/assets/external/widget.js"]'
    );

    if (window.Calendly?.initInlineWidget) {
      initWidget();
      return cleanupContainer;
    }

    if (existingScript) {
      existingScript.addEventListener("load", initWidget);
      return () => {
        existingScript.removeEventListener("load", initWidget);
        cleanupContainer();
      };
    }

    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    script.addEventListener("load", initWidget);
    document.body.appendChild(script);

    return () => {
      script.removeEventListener("load", initWidget);
      cleanupContainer();
    };
  }, [activeRightPanel]);

  const activeMapCampus =
    CONTACT_CAMPUSES.find((c) => c.id === selectedMapCampusId) ??
    CONTACT_CAMPUSES[0];

  const handleEnquireForCampus = (campus: ContactCampus) => {
    setFormData((prev) => ({ ...prev, preferredCampus: campus.badge }));
    setSubmitted(false);
    setActiveRightPanel("enquiry");
    const formEl = document.getElementById("enquiry-form-section");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleOpenCalendly = () => {
    setActiveRightPanel("calendly");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-white text-zinc-900">
      {/* ================================================================
          1. OUR MUMBAI CAMPUSES - 2x2 CAMPUS CARDS GRID
         ================================================================ */}
      <section className="w-full py-16 sm:py-24 bg-white">
        <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12">
          {/* Section Header */}
          <div className="mb-12 sm:mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#314b83] mb-3">
              Visit LSI
            </p>
            <h2 className="font-heading !text-[32px] sm:!text-[42px] lg:!text-[46px] !leading-[1.15] font-normal text-zinc-950 tracking-tight lg:whitespace-nowrap">
              Find the LSI Campus Closest to You
            </h2>
            <p className="text-zinc-600 text-[16px] sm:text-[17px] leading-[26px] font-light mt-3.5 max-w-2xl">
              Connect with us in person and speak with our admissions team about programmes, eligibility, learning opportunities and career pathways.
            </p>
          </div>

          {/* 2x2 Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {CONTACT_CAMPUSES.map((campus, idx) => (
              <motion.article
                key={campus.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className="rounded-[20px] border border-zinc-200/90 bg-white overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col"
              >
                {/* Top Campus Image Header */}
                <div className="relative h-[200px] sm:h-[225px] w-full bg-zinc-900 overflow-hidden group">
                  <Image
                    src={campus.image}
                    alt={campus.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/25" />

                  {/* Top Row: Area Pill + Index */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="bg-black/45 backdrop-blur-md text-white text-xs font-medium px-3.5 py-1.5 rounded-full border border-white/20">
                      {campus.badge}
                    </span>
                    <span className="text-xs font-mono font-semibold text-white/90 tracking-widest">
                      {campus.index}
                    </span>
                  </div>

                  {/* Bottom Left Campus Code */}
                  <div className="absolute bottom-3.5 left-5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/95">
                      {campus.code}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h5 className="font-heading !text-[20px] sm:!text-[22px] !leading-[1.25] font-normal text-zinc-950 mb-4">
                      {campus.name}
                    </h5>

                    {/* Address */}
                    <div className="flex items-start gap-3 text-sm text-zinc-600 leading-relaxed pb-4 border-b border-zinc-100">
                      <MapPin className="w-4 h-4 text-[#314b83] shrink-0 mt-0.5" />
                      <span>{campus.address}</span>
                    </div>

                    {/* Email, Phone, Hours */}
                    <div className="pt-4 space-y-2.5 text-sm text-zinc-700">
                      <div className="flex items-center gap-3">
                        <Mail className="w-4 h-4 text-[#314b83] shrink-0" />
                        <a
                          href={`mailto:${campus.email}`}
                          className="hover:text-[#314b83] transition-colors"
                        >
                          {campus.email}
                        </a>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <Phone className="w-4 h-4 text-[#314b83] shrink-0" />
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          {campus.phones.map((phone, i) => (
                            <React.Fragment key={phone}>
                              {i > 0 && (
                                <span className="text-zinc-300" aria-hidden="true">
                                  |
                                </span>
                              )}
                              <a
                                href={`tel:${phone.replace(/\s+/g, "")}`}
                                className="hover:text-[#314b83] transition-colors"
                              >
                                {phone}
                              </a>
                            </React.Fragment>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-zinc-500">
                        <Clock className="w-4 h-4 text-[#314b83] shrink-0" />
                        <span>{campus.hours}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="pt-5 mt-6 border-t border-zinc-100 flex items-center justify-between gap-4">
                    <a
                      href={campus.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 hover:text-[#314b83] transition-colors"
                    >
                      <span>Directions</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleEnquireForCampus(campus)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#334180] hover:bg-[#273368] text-white text-xs sm:text-sm font-medium transition-all shadow-sm hover:shadow-md cursor-pointer group"
                    >
                      <span>Enquire for Campus</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          2. CAMPUS MAP & DIRECTIONS - INTERACTIVE DARK SPLIT PANEL
         ================================================================ */}
      <section className="w-full pb-16 sm:pb-24 bg-white">
        <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="rounded-[22px] bg-[#181f3d] text-white overflow-hidden shadow-2xl border border-white/10">
            {/* Top Bar with Campus Tabs */}
            <div className="px-6 sm:px-8 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="py-4 text-sm font-medium text-white tracking-wide">
                Campus Map &amp; Directions
              </div>

              <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar">
                {CONTACT_CAMPUSES.map((campus) => {
                  const isActive = campus.id === activeMapCampus.id;
                  return (
                    <button
                      key={campus.id}
                      type="button"
                      onClick={() => setSelectedMapCampusId(campus.id)}
                      className={`whitespace-nowrap px-3.5 py-4 text-xs sm:text-sm font-medium transition-all border-b-2 cursor-pointer ${
                        isActive
                          ? "border-[#f78924] text-white"
                          : "border-transparent text-white/60 hover:text-white"
                      }`}
                    >
                      {campus.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Split Content: Left Details | Right Live Map */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Info Column */}
              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f78924]">
                    Campus {activeMapCampus.index} · {activeMapCampus.badge}
                  </span>
                  <h4 className="font-heading !text-[22px] sm:!text-[24px] !leading-[1.25] font-normal text-white mt-2">
                    {activeMapCampus.name}
                  </h4>
                  <p className="text-sm text-white/70 leading-relaxed font-light mt-3">
                    {activeMapCampus.address}
                  </p>

                  <div className="mt-6 pt-6 border-t border-white/10 space-y-3 text-sm text-white/80">
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-[#f78924] shrink-0" />
                      <a
                        href={`tel:${activeMapCampus.phones[0].replace(/\s+/g, "")}`}
                        className="hover:text-white transition-colors"
                      >
                        {activeMapCampus.phones[0]}
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-[#f78924] shrink-0" />
                      <a
                        href={`mailto:${activeMapCampus.email}`}
                        className="hover:text-white transition-colors"
                      >
                        {activeMapCampus.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-3 text-white/65">
                      <Clock className="w-4 h-4 text-[#f78924] shrink-0" />
                      <span>{activeMapCampus.hours}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-8">
                  <a
                    href={activeMapCampus.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between px-5 py-3.5 rounded-xl border border-white/20 hover:border-[#f78924] hover:bg-white/[0.05] text-sm font-medium text-white transition-all"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="w-4 h-4 text-[#f78924]" />
                  </a>
                </div>
              </div>

              {/* Right Interactive Google Map */}
              <div className="lg:col-span-8 relative min-h-[340px] sm:min-h-[420px] bg-zinc-900">
                <iframe
                  key={activeMapCampus.id}
                  title={`Map of ${activeMapCampus.name}`}
                  src={`https://www.google.com/maps?q=${activeMapCampus.mapQuery}&output=embed`}
                  className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          3. START A CONVERSATION - FULL-WIDTH DARK BAND + ENQUIRY FORM
         ================================================================ */}
      <section
        id="enquiry-form-section"
        className="w-full py-20 sm:py-28 text-white relative overflow-hidden scroll-mt-20"
        style={{
          background:
            "linear-gradient(135deg, rgb(24, 31, 61) 0%, rgb(41, 56, 112) 55%, rgb(24, 66, 22) 100%)",
        }}
      >
        {/* Subtle Architectural Grid Pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
          {/* Top Mode Switcher: Enquiry Form | Book Counselling */}
          <div className="mb-10 sm:mb-12 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center p-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm">
              <button
                type="button"
                onClick={() => setActiveRightPanel("enquiry")}
                className={`px-5 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  activeRightPanel === "enquiry"
                    ? "bg-white text-[#181f3d] shadow-md"
                    : "text-white/80 hover:text-white"
                }`}
              >
                Enquiry Form
              </button>
              <button
                type="button"
                onClick={handleOpenCalendly}
                className={`inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  activeRightPanel === "calendly"
                    ? "bg-[#f78924] text-white shadow-md"
                    : "text-white/80 hover:text-white"
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span>Book Counselling</span>
              </button>
            </div>
          </div>

          {activeRightPanel === "calendly" ? (
            /* Left Content + Compact Fit Calendly Layout */
            <div
              key="panel-calendly"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
            >
              {/* Left 5 Columns: Counselling Content */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-3">
                  <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[#f78924]">
                    Free Career Counselling Available
                  </span>
                  <h2 className="font-heading !text-[34px] sm:!text-[44px] !leading-[1.12] font-normal text-white tracking-tight">
                    We&rsquo;re Here to{" "}
                    <span className="text-[#f78924] italic font-normal">
                      Help!
                    </span>
                  </h2>
                  <div className="pt-2 space-y-1.5">
                    <h3 className="font-heading !text-[18px] sm:!text-[20px] font-medium text-white">
                      Online Counselling
                    </h3>
                    <p className="text-white/80 text-sm sm:text-base leading-relaxed font-light">
                      Book a free session with our counselling team, available 10 AM - 6 PM.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white bg-white/10 border border-white/15 px-4 py-2.5 rounded-full">
                    <Clock className="w-4 h-4 text-[#f78924]" />
                    <span>Mon - Sat · 10 AM - 6 PM</span>
                  </span>
                  <a
                    href="tel:+918645931111"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white bg-white/10 hover:bg-white/15 border border-white/15 px-4 py-2.5 rounded-full transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#f78924]" />
                    <span>+91 86459 31111</span>
                  </a>
                </div>
              </div>

              {/* Right 7 Columns: Tight-Fit Calendly Inline Widget Card */}
              <div className="lg:col-span-7 flex lg:justify-end">
                <div className="relative w-full max-w-[600px] bg-white text-zinc-900 rounded-[22px] shadow-2xl overflow-hidden">
                  {calendlyLoading && (
                    <div className="absolute inset-0 z-10 bg-white p-8 flex flex-col justify-between">
                      <div className="space-y-4">
                        <Skeleton className="h-6 w-40 mx-auto rounded-lg" />
                        <Skeleton className="h-4 w-52 mx-auto rounded-full" />
                      </div>
                      <div className="grid grid-cols-7 gap-3 my-6">
                        {Array.from({ length: 28 }).map((_, i) => (
                          <Skeleton
                            key={i}
                            className="aspect-square w-full rounded-full"
                          />
                        ))}
                      </div>
                      <div className="space-y-2">
                        <Skeleton className="h-3.5 w-28 rounded-full" />
                        <Skeleton className="h-4 w-56 rounded-full" />
                      </div>
                    </div>
                  )}
                  <div
                    ref={calendlyContainerRef}
                    className="calendly-inline-widget w-full"
                    data-url={CALENDLY_URL}
                    style={{ minWidth: "320px", height: "540px" }}
                  />
                </div>
              </div>
            </div>
          ) : (
            /* Default 2-Column Enquiry Form Layout */
            <div
              key="panel-enquiry"
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center"
            >
              {/* Left Column: Heading + Description + Direct Bar */}
              <div className="lg:col-span-7 space-y-8">
                <div>
                  <h2 className="font-heading !text-[34px] sm:!text-[46px] !leading-[1.12] font-normal text-white tracking-tight">
                    Let&rsquo;s Start Your Journey in{" "}
                    <span className="text-[#f78924] italic font-normal">
                      Nutrition &amp; Dietetics
                    </span>
                  </h2>
                  <div className="text-white/80 text-sm sm:text-base leading-relaxed font-light mt-4 max-w-2xl space-y-3">
                    <p>
                      Have questions about courses, eligibility, admissions, career opportunities or life at LSI?
                    </p>
                    <p>
                      Our admissions team is here to help you make an informed decision about your future in Integrative Nutrition &amp; Dietetics.
                    </p>
                    <p>
                      Whether you are a student exploring your first career option, or a graduate looking to specialise, or someone planning a career transition into health and wellness, connect with us for personalised guidance.
                    </p>
                  </div>
                </div>

                {/* Direct Contact Pill Strip */}
                <div className="rounded-2xl border border-white/20 bg-white/[0.04] backdrop-blur-sm px-5 py-4 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs sm:text-sm text-white/75">
                    Prefer speaking directly?
                  </span>
                  <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm font-medium text-white">
                    <a
                      href="tel:+918645931111"
                      className="inline-flex items-center gap-2 hover:text-[#f78924] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#f78924]" />
                      <span>+91 86459 31111</span>
                    </a>
                    <a
                      href="mailto:info.lsi@futurevarsity.edu.in"
                      className="inline-flex items-center gap-2 hover:text-[#f78924] transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#f78924]" />
                      <span>info.lsi@futurevarsity.edu.in</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: White Floating Enquiry Form Card */}
              <div className="lg:col-span-5">
                <div className="bg-white text-zinc-900 rounded-[22px] p-6 sm:p-8 shadow-2xl">
                  <div className="pb-5 mb-6 border-b border-zinc-200">
                    <h4 className="font-heading !text-[24px] !leading-[1.2] font-normal text-zinc-950">
                      Enquiry Form
                    </h4>
                    <p className="text-sm text-zinc-500 mt-1 font-light">
                      Get a callback from our admissions team.
                    </p>
                  </div>

                  {submitted ? (
                  <div className="py-10 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h5 className="font-heading text-zinc-950">
                      Thank You for Reaching Out
                    </h5>
                    <p className="text-sm text-zinc-600 max-w-sm mx-auto leading-relaxed">
                      We have received your enquiry for{" "}
                      <span className="font-medium text-[#314b83]">
                        {formData.preferredCampus}
                      </span>
                      . Our admissions counsellor will get in touch within one working day.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-[#314b83] hover:text-[#f78924] transition-colors cursor-pointer"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Row 1: Full Name + Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-full-name"
                          className="block text-xs font-medium text-zinc-700 mb-1.5"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-full-name"
                          type="text"
                          required
                          placeholder="Your full name"
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData({ ...formData, fullName: e.target.value })
                          }
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-[#314b83] focus:bg-white transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-medium text-zinc-700 mb-1.5"
                        >
                          Phone or WhatsApp
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          placeholder="+91 98XXX XXXXX"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-[#314b83] focus:bg-white transition-colors"
                        />
                      </div>
                    </div>

                    {/* Row 2: Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-zinc-700 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-[#314b83] focus:bg-white transition-colors"
                      />
                    </div>

                    {/* Row 3: Enquiry Type + Preferred Campus */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-enquiry-type"
                          className="block text-xs font-medium text-zinc-700 mb-1.5"
                        >
                          Enquiry Type
                        </label>
                        <select
                          id="contact-enquiry-type"
                          value={formData.enquiryType}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              enquiryType: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 focus:outline-none focus:border-[#314b83] focus:bg-white transition-colors"
                        >
                          {ENQUIRY_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-campus"
                          className="block text-xs font-medium text-zinc-700 mb-1.5"
                        >
                          Preferred Campus
                        </label>
                        <select
                          id="contact-campus"
                          value={formData.preferredCampus}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              preferredCampus: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 focus:outline-none focus:border-[#314b83] focus:bg-white transition-colors"
                        >
                          {CONTACT_CAMPUSES.map((campus) => (
                            <option key={campus.id} value={campus.badge}>
                              {campus.badge}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Row 4: Programme of Interest */}
                    <div>
                      <label
                        htmlFor="contact-programme"
                        className="block text-xs font-medium text-zinc-700 mb-1.5"
                      >
                        Programme of Interest
                      </label>
                      <select
                        id="contact-programme"
                        value={formData.programme}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            programme: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 focus:outline-none focus:border-[#314b83] focus:bg-white transition-colors"
                      >
                        <option value="">Select a programme</option>
                        {PROGRAMMES_LIST.map((prog) => (
                          <option key={prog} value={prog}>
                            {prog}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Row 5: Message */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-zinc-700 mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        placeholder="Your questions (optional)"
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-[#314b83] focus:bg-white transition-colors resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full mt-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#334180] hover:bg-[#273368] text-white text-sm font-medium transition-all shadow-md hover:shadow-lg cursor-pointer group"
                    >
                      <span>Submit Enquiry</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </form>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default ContactPageContent;
