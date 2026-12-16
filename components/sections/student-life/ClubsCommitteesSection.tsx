"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { ChevronRight, ChevronLeft, Volume2, VolumeX, Pause, Play, Video } from "lucide-react";
import { SplitText } from "@/components/common/SplitText";

interface ClubTabItem {
  id: string;
  title: string;
  image: string;
  isVideo?: boolean;
  campus?: "MKES" | "RAV" | "BKBC" | string;
}

interface ClubCategory {
  id: string;
  name: string;
  items: ClubTabItem[];
}

const clubCategories: ClubCategory[] = [
  {
    id: "masterclass",
    name: "Master Class",
    items: [
      {
        id: "mc-1",
        title: "Digital Marketing Careers in AI Era - Mr. Viken Shah",
        image: "/images/campus-activity/masterclass/Millet-Masterclass-with-Priyanka-Vithlani.webp",
        isVideo: true,
        campus: "MKES",
      },
      {
        id: "mc-2",
        title: "AI & Digital Transformation - Mr. Unnat Khetan",
        image: "/images/campus-activity/masterclass/Mindful-Eating-Masterclass.webp",
        isVideo: true,
        campus: "RAV",
      },
      {
        id: "mc-3",
        title: "Digital Marketing Careers in the AI Era",
        image: "/images/campus-activity/workshop/First-Aid.webp",
        campus: "BKBC",
      },
      {
        id: "mc-4",
        title: "AI & Digital Transformation in Customer Experience",
        image: "/images/campus-activity/in-house-event/Samagra.webp",
        campus: "MKES",
      },
      {
        id: "mc-5",
        title: "Resume Writing & Profile Building - Ms. Hemangi Manchekar",
        image: "/images/campus-activity/club-activity/Club-Activities-4.webp",
        campus: "RAV",
      },
      {
        id: "mc-6",
        title: "Private Equity: Capital to Value Creation - Mr. Piyush Somani",
        image: "/images/campus-activity/industry-visit/National-Food-Laboratory-Visit.webp",
        campus: "BKBC",
      },
      {
        id: "mc-7",
        title: "Marketing Beyond Textbooks - Ms. Hamita T.",
        image: "/images/campus-activity/extra-curricular-events/Nutrition-Month.jpg",
        campus: "MKES",
      },
      {
        id: "mc-8",
        title: "AI to Accelerate Your Career - Mr. Aneesh Dighe",
        image: "/images/campus-activity/in-house-event/Sports-Day.jpg",
        campus: "RAV",
      },
    ],
  },
  {
    id: "sahyog",
    name: "Sahyog Club (CSR)",
    items: [
      {
        id: "csr-1",
        title: "Beach Cleaning Drive at Marve Beach",
        image: "/images/campus-activity/community-service/Cleaning-Drive.jpg",
        campus: "MKES",
      },
      {
        id: "csr-2",
        title: "Environmental Sustainability & Clean Shoreline Action",
        image: "/images/campus-activity/club-activity/Club-Activities-4.webp",
        campus: "RAV",
      },
      {
        id: "csr-3",
        title: "Social Impact & Volunteer Campus Action",
        image: "/images/campus-activity/extra-curricular-events/Yoga-Day.jpg",
        campus: "BKBC",
      },
      {
        id: "csr-4",
        title: "Community Health & Welfare Outreach",
        image: "/images/campus-activity/workshop/Breastfeeding-week-Workshop-Dr.-Pooja-Singhania.jpg",
        campus: "MKES",
      },
    ],
  },
  {
    id: "sports",
    name: "FitFuture Sports Club",
    items: [
      {
        id: "sp-1",
        title: "Apex Badminton League 2026",
        image: "/images/campus-activity/in-house-event/Sports-Day.jpg",
        campus: "BKBC",
      },
      {
        id: "sp-2",
        title: "Elite Kho-Kho Premier League",
        image: "/images/campus-activity/extra-curricular-events/Sports-Day-2.jpg",
        campus: "MKES",
      },
      {
        id: "sp-3",
        title: "Inter-College Sports & Athletics Meet",
        image: "/images/campus-activity/in-house-event/Sports-Day.jpg",
        campus: "RAV",
      },
      {
        id: "sp-4",
        title: "Campus Badminton Tournament Showcase",
        image: "/images/campus-activity/extra-curricular-events/Yoga-Day.jpg",
        campus: "BKBC",
      },
    ],
  },
  {
    id: "cultural",
    name: "Vibrance Cultural Club",
    items: [
      {
        id: "cul-1",
        title: "Teachers Day Celebration & Cultural Tribute",
        image: "/images/campus-activity/in-house-event/Samagra.webp",
        campus: "MKES",
      },
      {
        id: "cul-2",
        title: "Youth Talent & Performing Arts Showcase",
        image: "/images/campus-activity/club-activity/Club-Activities-4.webp",
        campus: "RAV",
      },
      {
        id: "cul-3",
        title: "Campus Cultural Fest & Talent Showcase",
        image: "/images/campus-activity/extra-curricular-events/Nutrition-Month.jpg",
        campus: "BKBC",
      },
      {
        id: "cul-4",
        title: "Performing Arts, Theater & Musical Ensemble",
        image: "/images/campus-activity/in-house-event/Samagra.webp",
        campus: "MKES",
      },
    ],
  },
  {
    id: "industry",
    name: "Industry Visit",
    items: [
      {
        id: "ind-1",
        title: "Educational Visit - Radio Mirchi Studio",
        image: "/images/campus-activity/industry-visit/National-Food-Laboratory-Visit.webp",
        campus: "RAV",
      },
      {
        id: "ind-2",
        title: "Industrial Plant Visit to Parle & Jayesh Industries",
        image: "/images/campus-activity/industry-visit/Amul-Factory-Visit.webp",
        campus: "MKES",
      },
      {
        id: "ind-3",
        title: "Corporate Headquarters & Media Interaction",
        image: "/images/campus-activity/masterclass/Millet-Masterclass-with-Priyanka-Vithlani.webp",
        campus: "BKBC",
      },
      {
        id: "ind-4",
        title: "Enterprise Operations & Logistics Tour",
        image: "/images/campus-activity/industry-visit/Amul-Factory-Visit.webp",
        campus: "RAV",
      },
    ],
  },
  {
    id: "workshop",
    name: "Workshop",
    items: [
      {
        id: "ws-1",
        title: "Interactive Hands-on Laboratory & Workshop Sessions",
        image: "/images/campus-activity/workshop/First-Aid.webp",
        isVideo: true,
        campus: "MKES",
      },
      {
        id: "ws-2",
        title: "Business Etiquette For Modern Workplace - Mr. James Fernandes",
        image: "/images/campus-activity/masterclass/Mindful-Eating-Masterclass.webp",
        campus: "BKBC",
      },
      {
        id: "ws-3",
        title: "Stress Management & Executive Resilience - Ms. Gunjan Sidhu",
        image: "/images/campus-activity/extra-curricular-events/Yoga-Day.jpg",
        campus: "RAV",
      },
      {
        id: "ws-4",
        title: "Design Thinking & Strategic Problem Solving",
        image: "/images/campus-activity/workshop/Breastfeeding-week-Workshop-Dr.-Pooja-Singhania.jpg",
        campus: "MKES",
      },
    ],
  },
];

export function ClubsCommitteesSection() {
  const [activeTab, setActiveTab] = useState<string>("masterclass");
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const currentCategory =
    clubCategories.find((c) => c.id === activeTab) || clubCategories[0];

  const handlePrev = () => {
    if (!scrollContainerRef.current) return;
    scrollContainerRef.current.scrollBy({ left: -340, behavior: "smooth" });
  };

  const handleNext = () => {
    if (!scrollContainerRef.current) return;
    scrollContainerRef.current.scrollBy({ left: 340, behavior: "smooth" });
  };

  return (
    <section
      id="clubs-and-committees"
      className="text-white py-[100px] relative z-20 overflow-hidden border-t border-white/10 scroll-mt-20 font-sans"
      style={{
        background:
          "linear-gradient(145deg, rgb(50, 68, 108) 0%, rgb(55, 108, 16) 100%)",
      }}
    >
      {/* Dark Subtle Grid Background Pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        {/* Centered Heading with Character Reveal Animation */}
        <div className="w-full flex flex-col items-center text-center mb-14 sm:mb-16">
          <SplitText
            text="EXPERIENTIAL LEARNING"
            tag="h2"
            splitType="chars"
            textAlign="center"
            useScrollTrigger={true}
            threshold={0.05}
            rootMargin="0px"
            delay={22}
            duration={0.75}
            ease="power3.out"
            from={{ opacity: 0, y: 35 }}
            to={{ opacity: 1, y: 0 }}
            className="font-display font-medium text-[40px] sm:text-[56px] md:text-[70px] tracking-tight leading-tight text-white mb-0 uppercase"
          />
          <SplitText
            text="We Believe in Learning by Doing"
            tag="div"
            splitType="words"
            textAlign="center"
            useScrollTrigger={true}
            threshold={0.05}
            rootMargin="0px"
            delay={45}
            duration={0.75}
            ease="power3.out"
            from={{ opacity: 0, y: 25 }}
            to={{ opacity: 1, y: 0, delay: 0.2 }}
            className="text-[24px] sm:text-[32px] md:text-[40px] font-display font-normal text-[#f78924] tracking-tight mt-1 sm:mt-2"
          />
          <p className="max-w-3xl mx-auto mt-4 text-white/85 text-base sm:text-lg leading-relaxed font-light">
            Students exploring careers after NEET or looking beyond MBBS need real practical exposure. At LSI, experiential nutrition learning includes workshops, live projects, internships, industry visits, and expert-led sessions that prepare students for real-world careers in healthcare and wellness.
          </p>
        </div>

        {/* 2-Column Section Layout: Left Tabs Sidebar (reduced width) & Right Slider Track */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: 6 Interactive Tabs with reduced width */}
          <div className="lg:col-span-3 w-full flex flex-col max-w-sm">
            <div className="border-b border-white/15 pb-2.5 mb-5">
              <span className="text-[11px] font-mono tracking-widest text-[#00df8f] uppercase font-bold">
                EXPERIENTIAL LEARNING
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {clubCategories.map((cat) => {
                const isActive = activeTab === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveTab(cat.id)}
                    className={`group w-full flex items-center justify-between text-left px-3.5 py-2.5 rounded-xl transition-all duration-300 border cursor-pointer ${
                      isActive
                        ? "bg-black/60 border-white/20 text-white shadow-xl backdrop-blur-sm"
                        : "bg-transparent border-transparent text-white/70 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <span className="text-sm font-medium tracking-tight">
                      {cat.name}
                    </span>
                    {isActive ? (
                      <div className="w-5 h-5 rounded-full bg-white text-zinc-950 flex items-center justify-center flex-none">
                        <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
                      </div>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Carousel Track + Nav Buttons (expanded to col-span-9) */}
          <div className="lg:col-span-9 w-full flex flex-col">
            {/* Top Carousel Navigation Buttons */}
            <div className="w-full flex items-center justify-end gap-3 mb-6">
              <button
                onClick={handlePrev}
                aria-label="Previous slides"
                className="w-10 h-10 rounded-full bg-black/40 border border-white/15 flex items-center justify-center text-white/80 hover:text-white hover:border-white/30 hover:bg-black/60 transition-all cursor-pointer backdrop-blur-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next slides"
                className="w-10 h-10 rounded-full bg-black/40 border border-white/15 flex items-center justify-center text-white/80 hover:text-white hover:border-white/30 hover:bg-black/60 transition-all cursor-pointer backdrop-blur-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Track */}
            <div
              ref={scrollContainerRef}
              className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto pb-4 no-scrollbar scroll-smooth snap-x snap-mandatory"
            >
              {currentCategory.items.map((item) => (
                <div
                  key={item.id}
                  className="group flex-none w-[260px] sm:w-[280px] md:w-[calc((100%-32px)/3)] h-[440px] relative rounded-none overflow-hidden bg-zinc-900 border border-zinc-800/80 snap-start shadow-xl"
                >
                  {/* Media (Image or Video) */}
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 280px, 340px"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  {/* Gradient Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent pointer-events-none" />

                  {/* Top Left Campus Tag */}
                  {item.campus && (
                    <div className="absolute top-3.5 left-3.5 z-20 flex items-center px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/20 text-white text-[11px] font-semibold tracking-wider uppercase shadow-md pointer-events-none">
                      <span>{item.campus}</span>
                    </div>
                  )}

                  {/* Top Right Badges (Video, Pause, Mute) */}
                  <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5">
                    {item.isVideo ? (
                      <>
                        <button
                          onClick={() => setIsPlaying(!isPlaying)}
                          aria-label={isPlaying ? "Pause video" : "Play video"}
                          className="w-8 h-8 rounded-full bg-black/75 hover:bg-black/95 backdrop-blur-md border border-white/25 flex items-center justify-center text-white transition-all shadow-lg cursor-pointer"
                        >
                          {isPlaying ? (
                            <Pause className="w-3.5 h-3.5 fill-current" />
                          ) : (
                            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                          )}
                        </button>
                        <button
                          onClick={() => setIsMuted(!isMuted)}
                          aria-label={isMuted ? "Unmute video" : "Mute video"}
                          className="w-8 h-8 rounded-full bg-black/75 hover:bg-black/95 backdrop-blur-md border border-white/25 flex items-center justify-center text-white transition-all shadow-lg cursor-pointer"
                        >
                          {isMuted ? (
                            <VolumeX className="w-3.5 h-3.5" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-[11px] font-medium tracking-wide">
                          <Video className="w-3 h-3 text-[#00bcda]" />
                          <span>Video</span>
                        </div>
                      </>
                    ) : null}
                  </div>

                  {/* Bottom Text Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                    <h6 className="text-white text-base sm:text-lg font-medium leading-snug line-clamp-3">
                      {item.title}
                    </h6>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ClubsCommitteesSection;
