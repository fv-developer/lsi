"use client";

import React from "react";
import {
  GraduationCap,
  BookOpen,
  Compass,
  ClipboardCheck,
  MessageSquareHeart,
  ArrowUpRight,
} from "lucide-react";
import type { SuggestedPrompt } from "@/lib/ai/mockAiService";

interface SuggestedPromptsProps {
  prompts: SuggestedPrompt[];
  onSelect: (promptText: string) => void;
  isDark: boolean;
}

const ICONS = [
  GraduationCap,
  BookOpen,
  Compass,
  ClipboardCheck,
  MessageSquareHeart,
];

export function SuggestedPrompts({
  prompts,
  onSelect,
  isDark,
}: SuggestedPromptsProps) {
  return (
    <div className="flex flex-wrap items-stretch justify-center gap-2.5 w-full max-w-3xl mx-auto">
      {prompts.map((item, idx) => {
        const Icon = ICONS[idx % ICONS.length];
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.prompt)}
            className={`group text-left px-3.5 py-2.5 rounded-xl border transition-all duration-200 flex items-center gap-3 w-full sm:w-[calc(50%-6px)] lg:w-[calc(33.333%-8px)] cursor-pointer ${
              isDark
                ? "bg-[#141924] border-zinc-800/90 hover:border-zinc-700 hover:bg-[#19202e]"
                : "bg-white border-zinc-200/90 hover:border-[#334180]/35 hover:bg-[#f7f9fe] shadow-[0_1px_2px_rgba(0,0,0,0.025)]"
            }`}
          >
            <div
              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                isDark
                  ? "bg-white/[0.06] text-[#f78924]"
                  : "bg-[#f0f3fa] text-[#334180]"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
            </div>

            <div className="min-w-0 flex-1">
              <div
                className={`text-[12.5px] font-medium leading-snug truncate ${
                  isDark ? "text-zinc-100" : "text-zinc-900"
                }`}
              >
                {item.title}
              </div>
              <div
                className={`text-[11px] leading-snug truncate mt-0.5 ${
                  isDark ? "text-zinc-400" : "text-zinc-500"
                }`}
              >
                {item.subtitle}
              </div>
            </div>

            <ArrowUpRight
              className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                isDark
                  ? "text-zinc-600 group-hover:text-zinc-300"
                  : "text-zinc-300 group-hover:text-[#334180]"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}

export default SuggestedPrompts;
