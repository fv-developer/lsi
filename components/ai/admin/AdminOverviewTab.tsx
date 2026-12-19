"use client";

import React from "react";
import {
  MessageSquare,
  Users,
  HelpCircle,
  Cpu,
  TrendingUp,
} from "lucide-react";
import {
  MOCK_ADMIN_STATS,
  MOCK_DAILY_USAGE,
  MOCK_POPULAR_PROGRAMMES,
} from "@/lib/ai/mockAiService";

interface AdminOverviewTabProps {
  isDark: boolean;
}

const STAT_ICONS = [MessageSquare, Users, HelpCircle, Cpu];

export function AdminOverviewTab({ isDark }: AdminOverviewTabProps) {
  const maxSessions = Math.max(...MOCK_DAILY_USAGE.map((d) => d.sessions));

  const cardClass = isDark
    ? "bg-[#131823] border-zinc-800"
    : "bg-white border-zinc-200/90 shadow-xs";

  return (
    <div className="space-y-6">
      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {MOCK_ADMIN_STATS.map((stat, idx) => {
          const Icon = STAT_ICONS[idx % STAT_ICONS.length];
          return (
            <div
              key={stat.id}
              className={`rounded-2xl border p-5 space-y-3 ${cardClass}`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-medium ${
                    isDark ? "text-zinc-400" : "text-zinc-500"
                  }`}
                >
                  {stat.label}
                </span>
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                    isDark
                      ? "bg-white/[0.06] text-[#f78924]"
                      : "bg-[#f0f3fa] text-[#334180]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <span
                  className={`text-2xl font-semibold tracking-tight ${
                    isDark ? "text-white" : "text-[#181f3d]"
                  }`}
                >
                  {stat.value}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                  <TrendingUp className="w-3 h-3" />
                  {stat.delta}
                </span>
              </div>

              <div
                className={`text-[11.5px] ${
                  isDark ? "text-zinc-500" : "text-zinc-400"
                }`}
              >
                {stat.subtext}
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Daily Usage Bar Chart */}
        <div
          className={`lg:col-span-7 rounded-2xl border p-6 space-y-5 ${cardClass}`}
        >
          <div className="flex items-center justify-between">
            <div>
              <h3
                className={`ai-heading text-[15px] font-semibold ${
                  isDark ? "text-zinc-100" : "text-[#181f3d]"
                }`}
              >
                Daily Counselling Sessions
              </h3>
              <p
                className={`ai-prose text-xs mt-0.5 ${
                  isDark ? "text-zinc-400" : "text-zinc-500"
                }`}
              >
                Student conversations across the last 7 days
              </p>
            </div>
            <span
              className={`text-xs px-2.5 py-1 rounded-full border ${
                isDark
                  ? "border-zinc-700 text-zinc-400"
                  : "border-zinc-200 text-zinc-500"
              }`}
            >
              Last 7 Days
            </span>
          </div>

          <div className="h-52 flex items-end justify-between gap-3 pt-4">
            {MOCK_DAILY_USAGE.map((item) => {
              const heightPct = Math.round((item.sessions / maxSessions) * 100);
              return (
                <div
                  key={item.day}
                  className="flex-1 flex flex-col items-center gap-2 h-full justify-end group"
                >
                  <span
                    className={`text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-opacity ${
                      isDark ? "text-zinc-300" : "text-zinc-700"
                    }`}
                  >
                    {item.sessions}
                  </span>
                  <div className="w-full max-w-[42px] h-full flex items-end">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full rounded-t-xl transition-all duration-300 ${
                        isDark
                          ? "bg-[#334180] group-hover:bg-[#f78924]"
                          : "bg-[#334180]/85 group-hover:bg-[#f78924]"
                      }`}
                    />
                  </div>
                  <span
                    className={`text-xs ${
                      isDark ? "text-zinc-400" : "text-zinc-500"
                    }`}
                  >
                    {item.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Popular Programmes Breakdown */}
        <div
          className={`lg:col-span-5 rounded-2xl border p-6 space-y-5 ${cardClass}`}
        >
          <div>
            <h3
              className={`ai-heading text-[15px] font-semibold ${
                isDark ? "text-zinc-100" : "text-[#181f3d]"
              }`}
            >
              Most Asked Programmes
            </h3>
            <p
              className={`ai-prose text-xs mt-0.5 ${
                isDark ? "text-zinc-400" : "text-zinc-500"
              }`}
            >
              Topic distribution across student queries
            </p>
          </div>

          <div className="space-y-4 pt-1">
            {MOCK_POPULAR_PROGRAMMES.map((prog) => (
              <div key={prog.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span
                    className={`font-medium truncate pr-2 ${
                      isDark ? "text-zinc-200" : "text-zinc-800"
                    }`}
                  >
                    {prog.name}
                  </span>
                  <span
                    className={`shrink-0 font-mono ${
                      isDark ? "text-zinc-400" : "text-zinc-500"
                    }`}
                  >
                    {prog.queries.toLocaleString()}
                  </span>
                </div>
                <div
                  className={`h-2 w-full rounded-full overflow-hidden ${
                    isDark ? "bg-zinc-800" : "bg-zinc-100"
                  }`}
                >
                  <div
                    style={{ width: `${prog.percentage}%` }}
                    className="h-full rounded-full bg-[#f78924]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminOverviewTab;
