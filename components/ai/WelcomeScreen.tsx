"use client";

import React from "react";
import Image from "next/image";
import type { SuggestedPrompt } from "@/lib/ai/mockAiService";
import { SuggestedPrompts } from "./SuggestedPrompts";

interface WelcomeScreenProps {
  headline: string;
  subtext: string;
  prompts: SuggestedPrompt[];
  onSelectPrompt: (promptText: string) => void;
  isDark: boolean;
}

export function WelcomeScreen({
  headline,
  subtext,
  prompts,
  onSelectPrompt,
  isDark,
}: WelcomeScreenProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-8 sm:py-10 overflow-y-auto">
      <div className="w-full max-w-3xl flex flex-col items-center text-center space-y-5">
        {/* Official LSI Logo */}
        <div className="mb-1">
          <Image
            src={
              isDark
                ? "/images/logo/LSI-white-logo.png"
                : "/images/logo/LSI-dark-logo.webp"
            }
            alt="Lifeness Science Institute"
            width={150}
            height={46}
            priority
            className="h-10 sm:h-11 w-auto object-contain"
          />
        </div>

        <div className="space-y-2 max-w-lg">
          <h1
            className={`ai-welcome-title font-heading text-2xl sm:text-[30px] font-semibold tracking-tight leading-tight ${
              isDark ? "text-zinc-50" : "text-[#181f3d]"
            }`}
          >
            {headline}
          </h1>
          <p
            className={`ai-prose text-[13.5px] sm:text-[14.5px] leading-relaxed ${
              isDark ? "text-zinc-400" : "text-zinc-500"
            }`}
          >
            {subtext}
          </p>
        </div>

        <div className="w-full pt-2">
          <SuggestedPrompts
            prompts={prompts}
            onSelect={onSelectPrompt}
            isDark={isDark}
          />
        </div>
      </div>
    </div>
  );
}

export default WelcomeScreen;
