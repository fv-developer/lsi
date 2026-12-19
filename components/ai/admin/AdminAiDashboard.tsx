"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  Database,
  SlidersHorizontal,
  ScrollText,
  Sparkles,
  Sun,
  Moon,
  ArrowLeft,
} from "lucide-react";
import { AdminOverviewTab } from "./AdminOverviewTab";
import { KnowledgeBaseTab } from "./KnowledgeBaseTab";
import { AiConfigurationTab } from "./AiConfigurationTab";
import { ConversationLogsTab } from "./ConversationLogsTab";

type AdminTab = "overview" | "knowledge" | "config" | "logs";

const TABS: { id: AdminTab; label: string; icon: React.ElementType }[] = [
  { id: "overview", label: "AI Overview", icon: LayoutDashboard },
  { id: "knowledge", label: "Knowledge Base", icon: Database },
  { id: "config", label: "AI Configuration", icon: SlidersHorizontal },
  { id: "logs", label: "Conversation Logs", icon: ScrollText },
];

export function AdminAiDashboard() {
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [isDark, setIsDark] = useState(false);

  return (
    <div
      className={`ai-workspace min-h-screen w-full transition-colors ${
        isDark ? "bg-[#0d1117] text-zinc-100" : "bg-[#f8f9fc] text-zinc-900"
      }`}
    >
      {/* Top Admin Bar */}
      <header
        className={`sticky top-0 z-30 h-16 border-b px-4 sm:px-8 flex items-center justify-between gap-4 backdrop-blur-md ${
          isDark
            ? "bg-[#0d1117]/90 border-zinc-800"
            : "bg-white/90 border-zinc-200/80"
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <Link href="/" className="shrink-0">
            <Image
              src={
                isDark
                  ? "/images/logo/LSI-white-logo.png"
                  : "/images/logo/LSI-dark-logo.webp"
              }
              alt="LSI"
              width={110}
              height={32}
              className="h-7 w-auto object-contain"
            />
          </Link>
          <span className="text-zinc-400">/</span>
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`font-heading text-sm sm:text-[15px] font-semibold truncate ${
                isDark ? "text-white" : "text-[#181f3d]"
              }`}
            >
              AI Management Console
            </span>
            <span className="hidden md:inline-flex px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#f78924]/15 text-[#f78924]">
              Phase 1 UI Preview
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsDark((p) => !p)}
            aria-label="Toggle theme"
            className={`p-2 rounded-xl border transition-colors cursor-pointer ${
              isDark
                ? "border-zinc-800 bg-zinc-900 text-[#f78924] hover:bg-zinc-800"
                : "border-zinc-200 bg-zinc-50 text-[#334180] hover:bg-zinc-100"
            }`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <Link
            href="/ai-assistant"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#181f3d] hover:bg-[#242e57] text-white text-xs font-medium transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#f78924]" />
            <span>Open AI Chat</span>
          </Link>

          <Link
            href="/"
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium transition-colors ${
              isDark
                ? "border-zinc-800 text-zinc-300 hover:bg-zinc-800"
                : "border-zinc-200 text-zinc-700 hover:bg-zinc-100"
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Website</span>
          </Link>
        </div>
      </header>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-6">
        {/* Sub-navigation Tabs */}
        <div
          className={`flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar border-b ${
            isDark ? "border-zinc-800" : "border-zinc-200"
          }`}
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-[13.5px] font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? isDark
                      ? "border-[#f78924] text-white"
                      : "border-[#181f3d] text-[#181f3d]"
                    : isDark
                    ? "border-transparent text-zinc-400 hover:text-zinc-200"
                    : "border-transparent text-zinc-500 hover:text-zinc-900"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active View */}
        {activeTab === "overview" && <AdminOverviewTab isDark={isDark} />}
        {activeTab === "knowledge" && <KnowledgeBaseTab isDark={isDark} />}
        {activeTab === "config" && <AiConfigurationTab isDark={isDark} />}
        {activeTab === "logs" && <ConversationLogsTab isDark={isDark} />}
      </div>
    </div>
  );
}

export default AdminAiDashboard;
