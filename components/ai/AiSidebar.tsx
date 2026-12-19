"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Plus,
  Search,
  MoreHorizontal,
  Pencil,
  Trash2,
  Sun,
  Moon,
  ArrowLeft,
  MessageSquare,
  X,
  Check,
} from "lucide-react";
import type { Conversation, DateGroup } from "@/lib/ai/mockAiService";

interface AiSidebarProps {
  conversations: Conversation[];
  activeId: string | null;
  isOpenDesktop: boolean;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  onSelectConversation: (id: string) => void;
  onNewChat: () => void;
  onRenameConversation: (id: string, newTitle: string) => void;
  onDeleteConversation: (id: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const DATE_GROUPS: DateGroup[] = [
  "Today",
  "Yesterday",
  "Previous 7 Days",
  "Older",
];

export function AiSidebar({
  conversations,
  activeId,
  isOpenDesktop,
  isOpenMobile,
  onCloseMobile,
  onSelectConversation,
  onNewChat,
  onRenameConversation,
  onDeleteConversation,
  isDark,
  onToggleTheme,
}: AiSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameDraft, setRenameDraft] = useState("");

  const filtered = searchQuery.trim()
    ? conversations.filter((c) =>
        c.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
    : conversations;

  const startRename = (conv: Conversation) => {
    setOpenMenuId(null);
    setRenamingId(conv.id);
    setRenameDraft(conv.title);
  };

  const commitRename = (id: string) => {
    const trimmed = renameDraft.trim();
    if (trimmed) {
      onRenameConversation(id, trimmed);
    }
    setRenamingId(null);
  };

  const sidebarContent = (
    <div
      className={`h-full flex flex-col border-r transition-colors select-none ${
        isDark
          ? "bg-[#11151f] border-zinc-800/80 text-zinc-200"
          : "bg-[#f8f9fc] border-zinc-200/80 text-zinc-800"
      }`}
    >
      {/* Top Brand + New Chat */}
      <div className="p-3.5 space-y-3">
        <div className="flex items-center justify-between px-1">
          <Link href="/" className="inline-flex items-center gap-2">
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
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className={`lg:hidden p-1.5 rounded-lg ${
              isDark
                ? "text-zinc-400 hover:bg-zinc-800"
                : "text-zinc-500 hover:bg-zinc-200/70"
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            onNewChat();
            onCloseMobile();
          }}
          className={`w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
            isDark
              ? "bg-white/10 hover:bg-white/15 text-white border border-white/10"
              : "bg-[#181f3d] hover:bg-[#232d56] text-white shadow-sm"
          }`}
        >
          <Plus className="w-4 h-4" />
          <span>New Chat</span>
        </button>

        {/* Search Input */}
        <div className="relative">
          <Search
            className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${
              isDark ? "text-zinc-500" : "text-zinc-400"
            }`}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations..."
            className={`w-full pl-8 pr-3 py-2 rounded-xl text-xs border outline-none transition-colors ${
              isDark
                ? "bg-[#161b28] border-zinc-800 text-zinc-200 placeholder:text-zinc-500 focus:border-zinc-600"
                : "bg-white border-zinc-200 text-zinc-800 placeholder:text-zinc-400 focus:border-[#334180]"
            }`}
          />
        </div>
      </div>

      {/* Scrollable Date-Grouped History */}
      <div className="flex-1 overflow-y-auto px-2.5 py-1 space-y-4 no-scrollbar">
        {filtered.length === 0 ? (
          <p
            className={`ai-prose text-xs text-center py-8 px-3 ${
              isDark ? "text-zinc-500" : "text-zinc-400"
            }`}
          >
            No matching conversations.
          </p>
        ) : (
          DATE_GROUPS.map((group) => {
            const items = filtered.filter((c) => c.dateGroup === group);
            if (items.length === 0) return null;

            return (
              <div key={group} className="space-y-1">
                <div
                  className={`px-2.5 pb-1 text-[11px] font-medium uppercase tracking-wider ${
                    isDark ? "text-zinc-500" : "text-zinc-400"
                  }`}
                >
                  {group}
                </div>

                {items.map((conv) => {
                  const isActive = conv.id === activeId;
                  const isMenuOpen = openMenuId === conv.id;
                  const isRenaming = renamingId === conv.id;

                  return (
                    <div key={conv.id} className="relative group">
                      {isRenaming ? (
                        <div className="flex items-center gap-1 px-2 py-1.5">
                          <input
                            type="text"
                            autoFocus
                            value={renameDraft}
                            onChange={(e) => setRenameDraft(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") commitRename(conv.id);
                              if (e.key === "Escape") setRenamingId(null);
                            }}
                            className={`flex-1 min-w-0 px-2 py-1 rounded-lg text-xs border outline-none ${
                              isDark
                                ? "bg-zinc-900 border-zinc-700 text-white"
                                : "bg-white border-[#334180] text-zinc-900"
                            }`}
                          />
                          <button
                            type="button"
                            onClick={() => commitRename(conv.id)}
                            aria-label="Save title"
                            className="p-1 rounded-md text-emerald-500 hover:bg-emerald-500/10"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div
                          onClick={() => {
                            onSelectConversation(conv.id);
                            setOpenMenuId(null);
                            onCloseMobile();
                          }}
                          className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-[13px] cursor-pointer transition-colors ${
                            isActive
                              ? isDark
                                ? "bg-white/10 text-white font-medium"
                                : "bg-[#e9eef9] text-[#181f3d] font-medium"
                              : isDark
                              ? "text-zinc-300 hover:bg-white/[0.05]"
                              : "text-zinc-700 hover:bg-zinc-200/60"
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0 flex-1">
                            <MessageSquare
                              className={`w-3.5 h-3.5 shrink-0 ${
                                isActive
                                  ? "text-[#f78924]"
                                  : isDark
                                  ? "text-zinc-500"
                                  : "text-zinc-400"
                              }`}
                            />
                            <span className="truncate">{conv.title}</span>
                          </div>

                          <button
                            type="button"
                            aria-label="Conversation options"
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenMenuId(isMenuOpen ? null : conv.id);
                            }}
                            className={`p-1 rounded-md shrink-0 transition-opacity ${
                              isMenuOpen || isActive
                                ? "opacity-100"
                                : "opacity-0 group-hover:opacity-100"
                            } ${
                              isDark
                                ? "hover:bg-white/10 text-zinc-400"
                                : "hover:bg-zinc-300/60 text-zinc-500"
                            }`}
                          >
                            <MoreHorizontal className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                      {/* Per-conversation action menu */}
                      {isMenuOpen && (
                        <div
                          className={`absolute right-2 top-9 z-30 w-36 rounded-xl border p-1 shadow-lg ${
                            isDark
                              ? "bg-[#191f2e] border-zinc-700 text-zinc-200"
                              : "bg-white border-zinc-200 text-zinc-800"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              startRename(conv);
                            }}
                            className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs cursor-pointer ${
                              isDark ? "hover:bg-white/10" : "hover:bg-zinc-100"
                            }`}
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            <span>Rename</span>
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenMenuId(null);
                              onDeleteConversation(conv.id);
                            }}
                            className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })
        )}
      </div>

      {/* Bottom Controls: Theme Toggle & Back to Website */}
      <div
        className={`p-3 border-t space-y-1.5 ${
          isDark ? "border-zinc-800/80" : "border-zinc-200/80"
        }`}
      >
        <button
          type="button"
          onClick={onToggleTheme}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
            isDark
              ? "hover:bg-white/[0.06] text-zinc-300"
              : "hover:bg-zinc-200/60 text-zinc-700"
          }`}
        >
          <span className="inline-flex items-center gap-2">
            {isDark ? (
              <Sun className="w-4 h-4 text-[#f78924]" />
            ) : (
              <Moon className="w-4 h-4 text-[#334180]" />
            )}
            <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
          </span>
          <span
            className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full ${
              isDark ? "bg-zinc-800 text-zinc-400" : "bg-zinc-200 text-zinc-600"
            }`}
          >
            {isDark ? "Dark" : "Light"}
          </span>
        </button>

        <Link
          href="/"
          className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
            isDark
              ? "hover:bg-white/[0.06] text-zinc-400 hover:text-zinc-200"
              : "hover:bg-zinc-200/60 text-zinc-600 hover:text-zinc-900"
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to LSI Website</span>
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 h-full transition-all duration-300 overflow-hidden ${
          isOpenDesktop ? "w-[272px]" : "w-0"
        }`}
      >
        <div className="w-[272px] h-full">{sidebarContent}</div>
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 w-[280px] max-w-[85vw] h-full shadow-2xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}

export default AiSidebar;
