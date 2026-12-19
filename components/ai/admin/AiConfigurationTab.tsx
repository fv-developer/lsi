"use client";

import React, { useState } from "react";
import {
  Save,
  Check,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import {
  DEFAULT_AI_CONFIG,
  type AiConfiguration,
} from "@/lib/ai/mockAiService";

interface AiConfigurationTabProps {
  isDark: boolean;
}

const GEMINI_MODELS = [
  { value: "gemini-2.5-flash", label: "Gemini 2.5 Flash (Recommended · Fast & Cost-Efficient)" },
  { value: "gemini-2.5-pro", label: "Gemini 2.5 Pro (Complex Academic Reasoning)" },
  { value: "gemini-2.0-flash", label: "Gemini 2.0 Flash (Standard)" },
];

export function AiConfigurationTab({ isDark }: AiConfigurationTabProps) {
  const [config, setConfig] = useState<AiConfiguration>(DEFAULT_AI_CONFIG);
  const [newPromptTitle, setNewPromptTitle] = useState("");
  const [newPromptText, setNewPromptText] = useState("");
  const [savedToast, setSavedToast] = useState(false);

  const cardClass = isDark
    ? "bg-[#131823] border-zinc-800"
    : "bg-white border-zinc-200/90 shadow-xs";

  const inputClass = isDark
    ? "w-full rounded-xl border border-zinc-800 bg-[#0d1117] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-zinc-600"
    : "w-full rounded-xl border border-zinc-200 bg-[#f8f9fc] px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-[#334180] focus:bg-white";

  const labelClass = isDark
    ? "block text-xs font-medium text-zinc-300 mb-1.5"
    : "block text-xs font-medium text-zinc-700 mb-1.5";

  const handleMovePrompt = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= config.suggestedPrompts.length) return;
    const next = [...config.suggestedPrompts];
    [next[index], next[target]] = [next[target], next[index]];
    setConfig({ ...config, suggestedPrompts: next });
  };

  const handleDeletePrompt = (id: string) => {
    setConfig({
      ...config,
      suggestedPrompts: config.suggestedPrompts.filter((p) => p.id !== id),
    });
  };

  const handleAddPrompt = () => {
    if (!newPromptTitle.trim() || !newPromptText.trim()) return;
    setConfig({
      ...config,
      suggestedPrompts: [
        ...config.suggestedPrompts,
        {
          id: `sp-${Date.now()}`,
          title: newPromptTitle.trim(),
          subtitle: newPromptText.trim(),
          prompt: newPromptText.trim(),
          category: "Custom",
        },
      ],
    });
    setNewPromptTitle("");
    setNewPromptText("");
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2200);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Top Status & Save Bar */}
      <div
        className={`rounded-2xl border p-5 flex flex-wrap items-center justify-between gap-4 ${cardClass}`}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            role="switch"
            aria-checked={config.enabled}
            onClick={() => setConfig({ ...config, enabled: !config.enabled })}
            className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer ${
              config.enabled ? "bg-emerald-500" : "bg-zinc-600"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                config.enabled ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
          <div>
            <div
              className={`text-sm font-medium ${
                isDark ? "text-zinc-100" : "text-zinc-900"
              }`}
            >
              AI Student Counsellor is{" "}
              <span className={config.enabled ? "text-emerald-500" : "text-rose-500"}>
                {config.enabled ? "Enabled" : "Disabled"}
              </span>
            </div>
            <div className="text-xs text-zinc-500">
              Toggle availability of the student-facing AI Assistant workspace
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#181f3d] hover:bg-[#25305c] text-white text-xs font-medium transition-colors cursor-pointer"
        >
          {savedToast ? (
            <>
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Configuration Saved (Demo)</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </>
          )}
        </button>
      </div>

      {/* Main Config Fields */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className={`lg:col-span-7 rounded-2xl border p-6 space-y-4 ${cardClass}`}>
          <h3
            className={`ai-heading text-[15px] font-semibold ${
              isDark ? "text-zinc-100" : "text-[#181f3d]"
            }`}
          >
            Identity &amp; Prompt Instructions
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Assistant Name</label>
              <input
                type="text"
                value={config.assistantName}
                onChange={(e) =>
                  setConfig({ ...config, assistantName: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Header Role Badge</label>
              <input
                type="text"
                value={config.badgeText}
                onChange={(e) =>
                  setConfig({ ...config, badgeText: e.target.value })
                }
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Welcome Headline</label>
            <input
              type="text"
              value={config.welcomeHeadline}
              onChange={(e) =>
                setConfig({ ...config, welcomeHeadline: e.target.value })
              }
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Welcome Supporting Message</label>
            <input
              type="text"
              value={config.welcomeSubtext}
              onChange={(e) =>
                setConfig({ ...config, welcomeSubtext: e.target.value })
              }
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>System Instructions (Gemini API)</label>
            <textarea
              rows={5}
              value={config.systemInstructions}
              onChange={(e) =>
                setConfig({ ...config, systemInstructions: e.target.value })
              }
              className={`${inputClass} resize-none leading-relaxed`}
            />
          </div>
        </div>

        {/* Model & Usage Limits */}
        <div className="lg:col-span-5 space-y-6">
          <div className={`rounded-2xl border p-6 space-y-4 ${cardClass}`}>
            <h3
              className={`ai-heading text-[15px] font-semibold ${
                isDark ? "text-zinc-100" : "text-[#181f3d]"
              }`}
            >
              Gemini Model &amp; Limits (Phase 2)
            </h3>

            <div>
              <label className={labelClass}>Google Gemini Model</label>
              <select
                value={config.geminiModel}
                onChange={(e) =>
                  setConfig({ ...config, geminiModel: e.target.value })
                }
                className={inputClass}
              >
                {GEMINI_MODELS.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Daily Msg Limit / User</label>
                <input
                  type="number"
                  min={5}
                  max={200}
                  value={config.dailyMessageLimit}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      dailyMessageLimit: Number(e.target.value),
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Max Output Tokens</label>
                <input
                  type="number"
                  min={256}
                  max={8192}
                  step={256}
                  value={config.maxOutputTokens}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      maxOutputTokens: Number(e.target.value),
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Suggested Prompts Manager */}
          <div className={`rounded-2xl border p-6 space-y-4 ${cardClass}`}>
            <h3
              className={`ai-heading text-[15px] font-semibold ${
                isDark ? "text-zinc-100" : "text-[#181f3d]"
              }`}
            >
              Suggested Prompts ({config.suggestedPrompts.length})
            </h3>

            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {config.suggestedPrompts.map((item, idx) => (
                <div
                  key={item.id}
                  className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs ${
                    isDark
                      ? "border-zinc-800 bg-[#0d1117]"
                      : "border-zinc-200 bg-[#f8f9fc]"
                  }`}
                >
                  <span className="truncate font-medium">{item.title}</span>
                  <div className="flex items-center gap-0.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleMovePrompt(idx, -1)}
                      disabled={idx === 0}
                      className="p-1 rounded hover:bg-zinc-500/15 disabled:opacity-30 cursor-pointer"
                      aria-label="Move up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMovePrompt(idx, 1)}
                      disabled={idx === config.suggestedPrompts.length - 1}
                      className="p-1 rounded hover:bg-zinc-500/15 disabled:opacity-30 cursor-pointer"
                      aria-label="Move down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeletePrompt(item.id)}
                      className="p-1 rounded text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                      aria-label="Delete prompt"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-zinc-200/20 space-y-2">
              <input
                type="text"
                placeholder="New card title (e.g., Check Scholarship Options)"
                value={newPromptTitle}
                onChange={(e) => setNewPromptTitle(e.target.value)}
                className={inputClass}
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Prompt text sent to AI..."
                  value={newPromptText}
                  onChange={(e) => setNewPromptText(e.target.value)}
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={handleAddPrompt}
                  className="px-3.5 rounded-xl bg-[#f78924] hover:bg-[#e57816] text-white text-xs font-medium shrink-0 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

export default AiConfigurationTab;
