"use client";

import React from "react";
import Image from "next/image";

interface TypingIndicatorProps {
  isDark: boolean;
}

export function TypingIndicator({ isDark }: TypingIndicatorProps) {
  return (
    <div className="flex items-start gap-3.5 py-4 max-w-3xl mx-auto w-full">
      <div
        className={`w-7 h-7 rounded-full overflow-hidden flex items-center justify-center shrink-0 mt-0.5 border ${
          isDark ? "border-zinc-700 bg-white" : "border-zinc-200 bg-white"
        }`}
      >
        <Image
          src="/images/logo/lsi-favicon.jpg"
          alt="LSI"
          width={28}
          height={28}
          className="w-full h-full object-cover animate-pulse"
        />
      </div>

      <div className="flex-1 space-y-2.5 pt-1">
        <div className="flex items-center gap-1.5">
          <span
            className={`text-xs font-medium ${
              isDark ? "text-zinc-400" : "text-zinc-500"
            }`}
          >
            LSI Student Counsellor is thinking
          </span>
          <span className="inline-flex items-center gap-1 ml-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f78924] animate-bounce [animation-delay:-0.3s]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#f78924] animate-bounce [animation-delay:-0.15s]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#f78924] animate-bounce" />
          </span>
        </div>

        {/* Clean minimal skeleton lines */}
        <div className="space-y-2 max-w-md">
          <div
            className={`h-2.5 w-11/12 rounded-full ${
              isDark ? "skeleton-shimmer-dark" : "skeleton-shimmer"
            }`}
          />
          <div
            className={`h-2.5 w-3/4 rounded-full ${
              isDark ? "skeleton-shimmer-dark" : "skeleton-shimmer"
            }`}
          />
        </div>
      </div>
    </div>
  );
}

export default TypingIndicator;
