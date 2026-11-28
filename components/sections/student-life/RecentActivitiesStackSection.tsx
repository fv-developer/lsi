"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface SlideItem {
  id: string;
  image: string;
  title: string;
}

const slidesData: SlideItem[] = [
  {
    id: "slide-1",
    image: "/images/campus-activity/extra-curricular-events/Independence-day-10.jpg",
    title: "Celebrate Campus Engagements",
  },
  {
    id: "slide-2",
    image: "/images/campus-activity/extra-curricular-events/Meet-Greet.jpg",
    title: "Celebrate Campus Engagements",
  },
  {
    id: "slide-3",
    image: "/images/campus-activity/in-house-event/Samagra.webp",
    title: "Samagra Annual Healthcare & Wellness Conclave",
  },
  {
    id: "slide-4",
    image: "/images/campus-activity/club-activity/Club-Activities-4.webp",
    title: "Annual Youth Cultural Conclave & Fest",
  },
  {
    id: "slide-5",
    image: "/images/campus-activity/extra-curricular-events/Nutrition-Month.jpg",
    title: "Entrepreneurial Pitch Night & Hackathon",
  },
  {
    id: "slide-6",
    image: "/images/campus-activity/workshop/First-Aid.webp",
    title: "Experiential Healthcare & Clinical Workshops",
  },
];

export function RecentActivitiesStackSection() {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  return (
    <section
      id="recent-activities"
      className="w-full relative bg-white py-12 sm:py-16 md:py-20 font-sans select-none border-t border-zinc-100 z-20"
    >
      {/* Full Width Container Size */}
      <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        <div className="relative w-full group/slider">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            loop={true}
            speed={800}
            pagination={{
              clickable: true,
              bulletClass: "swiper-pagination-bullet !bg-white/50 !w-2.5 !h-2.5 !transition-all",
              bulletActiveClass: "!bg-white !w-7 !rounded-full",
            }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper) => {
              if (
                swiper.params.navigation &&
                typeof swiper.params.navigation !== "boolean"
              ) {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
              }
            }}
            className="w-full rounded-3xl overflow-hidden shadow-2xl border border-zinc-200/80"
          >
            {slidesData.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className="relative w-full aspect-[16/8] sm:aspect-[21/9] md:aspect-[24/9] overflow-hidden bg-zinc-950">
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    sizes="(max-width: 1400px) 100vw, 1400px"
                    className="object-cover object-center"
                    priority={slide.id === "slide-1"}
                  />

                  {/* Overlap Gradient Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                  {/* Overlaid Heading as h5 */}
                  <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 md:p-10 z-10">
                    <h5 className="text-xl sm:text-2xl md:text-3xl font-display font-medium text-white tracking-tight drop-shadow-md">
                      {slide.title}
                    </h5>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Arrows */}
          <button
            ref={prevRef}
            aria-label="Previous Slide"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-black/70 text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-all opacity-0 group-hover/slider:opacity-100 cursor-pointer shadow-lg"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            ref={nextRef}
            aria-label="Next Slide"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-black/70 text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-all opacity-0 group-hover/slider:opacity-100 cursor-pointer shadow-lg"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default RecentActivitiesStackSection;
