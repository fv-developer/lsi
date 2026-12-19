import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div
      className="w-full bg-white min-h-screen"
      aria-busy="true"
      aria-label="Loading page content"
    >
      {/* Framed Hero Banner Skeleton */}
      <section className="w-full p-3 sm:p-4 lg:p-4 bg-white">
        <div
          className="relative w-full min-h-[460px] sm:min-h-[500px] lg:min-h-[540px] rounded-[20px] overflow-hidden flex flex-col justify-end pt-24 pb-10 sm:pb-14 border border-white/10"
          style={{
            background:
              "linear-gradient(135deg, rgb(24, 31, 61) 0%, rgb(41, 56, 112) 60%, rgb(24, 66, 22) 100%)",
          }}
        >
          <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12 w-full space-y-5">
            {/* Breadcrumb Skeleton */}
            <div className="flex items-center gap-2">
              <Skeleton variant="dark" className="h-3.5 w-14 rounded-full" />
              <Skeleton variant="dark" className="h-3.5 w-3.5 rounded-full" />
              <Skeleton variant="dark" className="h-3.5 w-28 rounded-full" />
            </div>

            {/* Hero Heading Skeleton */}
            <div className="space-y-3 max-w-2xl">
              <Skeleton variant="dark" className="h-10 sm:h-12 w-4/5 rounded-xl" />
              <Skeleton variant="dark" className="h-10 sm:h-12 w-3/5 rounded-xl" />
            </div>

            {/* Hero Description Skeleton */}
            <div className="space-y-2 max-w-xl pt-1">
              <Skeleton variant="dark" className="h-4 w-full rounded-full" />
              <Skeleton variant="dark" className="h-4 w-4/5 rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section Skeleton */}
      <section className="w-full py-14 sm:py-20 bg-white">
        <div className="max-w-[87rem] mx-auto px-6 sm:px-10 lg:px-12 space-y-12">
          {/* Two-Column Intro Skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <Skeleton className="h-3.5 w-28 rounded-full" />
              <Skeleton className="h-9 sm:h-11 w-4/5 rounded-xl" />
              <div className="space-y-2.5 pt-2">
                <Skeleton className="h-4 w-full rounded-full" />
                <Skeleton className="h-4 w-11/12 rounded-full" />
                <Skeleton className="h-4 w-3/4 rounded-full" />
              </div>
            </div>
            <div className="lg:col-span-5">
              <Skeleton className="aspect-[4/3] w-full rounded-[20px]" />
            </div>
          </div>

          {/* 3-Card Grid Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="rounded-[20px] border border-zinc-200/80 p-5 space-y-4 bg-white"
              >
                <Skeleton className="aspect-[16/10] w-full rounded-xl" />
                <Skeleton className="h-5 w-3/4 rounded-lg" />
                <div className="space-y-2">
                  <Skeleton className="h-3.5 w-full rounded-full" />
                  <Skeleton className="h-3.5 w-5/6 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
