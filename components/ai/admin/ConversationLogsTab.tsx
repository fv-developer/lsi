"use client";

import React, { useState } from "react";
import {
  Search,
  ThumbsUp,
  ThumbsDown,
  Minus,
  Eye,
  X,
} from "lucide-react";
import {
  MOCK_CONVERSATION_LOGS,
  type ConversationLogEntry,
} from "@/lib/ai/mockAiService";

interface ConversationLogsTabProps {
  isDark: boolean;
}

export function ConversationLogsTab({ isDark }: ConversationLogsTabProps) {
  const [search, setSearch] = useState("");
  const [programmeFilter, setProgrammeFilter] = useState("All");
  const [selectedLog, setSelectedLog] = useState<ConversationLogEntry | null>(
    null
  );

  const programmes = ["All", "B.Sc. (Hons)*", "M.Sc.", "PG Diploma", "DHIL"];

  const filtered = MOCK_CONVERSATION_LOGS.filter((log) => {
    const matchesProg =
      programmeFilter === "All" || log.programme === programmeFilter;
    const matchesSearch =
      !search.trim() ||
      log.studentName.toLowerCase().includes(search.toLowerCase()) ||
      log.studentEmail.toLowerCase().includes(search.toLowerCase()) ||
      log.programme.toLowerCase().includes(search.toLowerCase());
    return matchesProg && matchesSearch;
  });

  const cardClass = isDark
    ? "bg-[#131823] border-zinc-800"
    : "bg-white border-zinc-200/90 shadow-xs";

  return (
    <div className="space-y-5">
      {/* Filter Bar */}
      <div
        className={`rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3 ${cardClass}`}
      >
        <div className="relative flex-1 min-w-[220px] max-w-md">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by student name, email, or programme..."
            className={`w-full pl-9 pr-3 py-2 rounded-xl text-xs border outline-none ${
              isDark
                ? "bg-[#0d1117] border-zinc-800 text-zinc-100 placeholder:text-zinc-500"
                : "bg-[#f8f9fc] border-zinc-200 text-zinc-900 placeholder:text-zinc-400"
            }`}
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {programmes.map((prog) => {
            const active = programmeFilter === prog;
            return (
              <button
                key={prog}
                type="button"
                onClick={() => setProgrammeFilter(prog)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#181f3d] text-white"
                    : isDark
                    ? "bg-zinc-900 text-zinc-400 hover:text-white"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                }`}
              >
                {prog}
              </button>
            );
          })}
        </div>
      </div>

      {/* Logs Table */}
      <div className={`rounded-2xl border overflow-hidden ${cardClass}`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-[13px] min-w-[680px]">
            <thead>
              <tr
                className={
                  isDark
                    ? "bg-zinc-900/70 border-b border-zinc-800 text-zinc-400"
                    : "bg-[#f8f9fc] border-b border-zinc-200 text-zinc-500"
                }
              >
                <th className="py-3 px-4 font-semibold">Student</th>
                <th className="py-3 px-4 font-semibold">Programme</th>
                <th className="py-3 px-4 font-semibold">Date</th>
                <th className="py-3 px-4 font-semibold">Messages</th>
                <th className="py-3 px-4 font-semibold">Feedback</th>
                <th className="py-3 px-4 font-semibold text-right">Preview</th>
              </tr>
            </thead>
            <tbody
              className={
                isDark ? "divide-y divide-zinc-800" : "divide-y divide-zinc-100"
              }
            >
              {filtered.map((log) => (
                <tr
                  key={log.id}
                  className={
                    isDark ? "hover:bg-white/[0.02]" : "hover:bg-zinc-50/70"
                  }
                >
                  <td className="py-3.5 px-4">
                    <div
                      className={`font-medium ${
                        isDark ? "text-zinc-100" : "text-zinc-900"
                      }`}
                    >
                      {log.studentName}
                    </div>
                    <div className="text-[11px] text-zinc-500">
                      {log.studentEmail}
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                        isDark
                          ? "bg-white/[0.06] text-zinc-200"
                          : "bg-[#f0f3fa] text-[#334180]"
                      }`}
                    >
                      {log.programme}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-zinc-500">{log.date}</td>
                  <td className="py-3.5 px-4 text-zinc-500">
                    {log.messageCount} msgs · {log.tokensUsed} tok
                  </td>
                  <td className="py-3.5 px-4">
                    {log.feedback === "Positive" ? (
                      <span className="inline-flex items-center gap-1 text-emerald-500 text-xs font-medium">
                        <ThumbsUp className="w-3.5 h-3.5" /> Positive
                      </span>
                    ) : log.feedback === "Negative" ? (
                      <span className="inline-flex items-center gap-1 text-rose-500 text-xs font-medium">
                        <ThumbsDown className="w-3.5 h-3.5" /> Needs Review
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-zinc-400 text-xs">
                        <Minus className="w-3.5 h-3.5" /> Neutral
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedLog(log)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                        isDark
                          ? "border-zinc-700 hover:bg-zinc-800 text-zinc-200"
                          : "border-zinc-200 hover:bg-zinc-100 text-zinc-700"
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Read-Only Conversation Preview Drawer */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            onClick={() => setSelectedLog(null)}
          />
          <div
            className={`relative z-10 w-full max-w-lg h-full flex flex-col border-l shadow-2xl ${
              isDark
                ? "bg-[#11151f] border-zinc-800 text-zinc-100"
                : "bg-white border-zinc-200 text-zinc-900"
            }`}
          >
            <div
              className={`px-6 py-4 border-b flex items-center justify-between ${
                isDark ? "border-zinc-800" : "border-zinc-200"
              }`}
            >
              <div>
                <h4 className="ai-heading text-sm font-semibold">
                  {selectedLog.studentName}
                </h4>
                <p className="ai-prose text-xs text-zinc-500">
                  {selectedLog.programme} · {selectedLog.date} · Read-only transcript
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                aria-label="Close drawer"
                className="p-1.5 rounded-lg hover:bg-zinc-500/15 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {selectedLog.previewMessages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${
                    m.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-[13.5px] leading-relaxed ${
                      m.role === "user"
                        ? isDark
                          ? "bg-[#1e2638] text-zinc-100"
                          : "bg-[#eef2fb] text-[#181f3d]"
                        : isDark
                        ? "bg-zinc-900 border border-zinc-800 text-zinc-300"
                        : "bg-zinc-50 border border-zinc-200 text-zinc-700"
                    }`}
                  >
                    {m.content}
                  </div>
                  <span className="text-[10.5px] text-zinc-500 mt-1 px-1">
                    {m.role === "user" ? selectedLog.studentName : "LSI Counsellor"} · {m.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ConversationLogsTab;
