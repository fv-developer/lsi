"use client";

import React from "react";
import Link from "next/link";
import { PanelLeft, Plus, SlidersHorizontal } from "lucide-react";

interface ChatHeaderProps {
  assistantName: string;
  badgeText: string;
  onToggleSidebar: () => void;
  onNewChat: () => void;
  isDark: boolean;
}

export function ChatHeader({
  assistantName,
  badgeText,
  onToggleSidebar,
  onNewChat,
  isDark,
}: ChatHeaderProps) {
  return (
    <header
      className={`h-14 shrink-0 px-3 sm:px-5 flex items-center justify-between border-b transition-colors ${
        isDark
          ? "bg-[#0d1117]/90 border-zinc-800/80 text-zinc-100"
          : "bg-white/90 border-zinc-200/80 text-zinc-900"
      } backdrop-blur-md`}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
          className={`p-2 rounded-lg transition-colors cursor-pointer ${
            isDark
              ? "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
              : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100"
          }`}
        >
          <PanelLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={`font-heading text-[15px] font-semibold tracking-tight truncate ${
              isDark ? "text-zinc-100" : "text-[#181f3d]"
            }`}
          >
            {assistantName}
          </span>
          <span
            className={`hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border shrink-0 ${
              isDark
                ? "bg-white/[0.05] border-zinc-700 text-zinc-300"
                : "bg-[#f3f6fc] border-[#334180]/15 text-[#334180]"
            }`}
          >
            {badgeText}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Link
          href="/ai-assistant/admin"
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
            isDark
              ? "border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-zinc-300"
              : "border-zinc-200 bg-zinc-50 hover:bg-zinc-100 text-zinc-700"
          }`}
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#f78924]" />
          <span className="hidden sm:inline">Admin UI</span>
        </Link>

        <button
          type="button"
          onClick={onNewChat}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer sm:hidden ${
            isDark
              ? "bg-zinc-800 text-zinc-100 hover:bg-zinc-700"
              : "bg-[#181f3d] text-white hover:bg-[#242e57]"
          }`}
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New</span>
        </button>
      </div>
    </header>
  );
}

export default ChatHeader;
