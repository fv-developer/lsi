"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Copy,
  Check,
  RotateCcw,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";
import type { ChatMessage, FeedbackValue } from "@/lib/ai/mockAiService";
import { MarkdownRenderer } from "./MarkdownRenderer";

interface MessageItemProps {
  message: ChatMessage;
  isLastAssistant: boolean;
  isStreaming: boolean;
  onRegenerate: () => void;
  onFeedback: (messageId: string, value: FeedbackValue) => void;
  onSelectFollowUp: (text: string) => void;
  isDark: boolean;
}

export function MessageItem({
  message,
  isLastAssistant,
  isStreaming,
  onRegenerate,
  onFeedback,
  onSelectFollowUp,
  isDark,
}: MessageItemProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  };

  if (message.role === "user") {
    return (
      <div className="w-full max-w-3xl mx-auto py-3 flex justify-end">
        <div
          className={`max-w-[85%] sm:max-w-[75%] rounded-2xl rounded-tr-sm px-4 py-2.5 text-[14.5px] leading-relaxed ${
            isDark
              ? "bg-[#1e2638] text-zinc-100 border border-white/10"
              : "bg-[#eef2fb] text-[#181f3d]"
          }`}
        >
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto py-4 flex items-start gap-3.5">
      {/* Branded LSI Mark */}
      <div
        className={`w-7 h-7 rounded-full overflow-hidden flex items-center justify-center shrink-0 mt-1 border ${
          isDark ? "border-zinc-700 bg-white" : "border-zinc-200 bg-white"
        }`}
      >
        <Image
          src="/images/logo/lsi-favicon.jpg"
          alt="LSI"
          width={28}
          height={28}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 min-w-0 space-y-3">
        {/* Rich Markdown Response */}
        <MarkdownRenderer content={message.content} isDark={isDark} />

        {/* Message Action Bar (hidden while this message is actively streaming) */}
        {!(isStreaming && isLastAssistant) && (
          <div className="flex flex-wrap items-center gap-1 pt-1">
            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs transition-colors cursor-pointer ${
                isDark
                  ? "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
                  : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100"
              }`}
              title="Copy response"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-500 font-medium">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>

            {isLastAssistant && (
              <button
                type="button"
                onClick={onRegenerate}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs transition-colors cursor-pointer ${
                  isDark
                    ? "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
                    : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100"
                }`}
                title="Regenerate response"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Regenerate</span>
              </button>
            )}

            <div className="inline-flex items-center gap-0.5 ml-1">
              <button
                type="button"
                onClick={() =>
                  onFeedback(
                    message.id,
                    message.feedback === "up" ? null : "up"
                  )
                }
                aria-label="Helpful response"
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  message.feedback === "up"
                    ? "text-emerald-500 bg-emerald-500/10"
                    : isDark
                    ? "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
                    : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100"
                }`}
              >
                <ThumbsUp className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onFeedback(
                    message.id,
                    message.feedback === "down" ? null : "down"
                  )
                }
                aria-label="Needs improvement"
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  message.feedback === "down"
                    ? "text-rose-500 bg-rose-500/10"
                    : isDark
                    ? "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
                    : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100"
                }`}
              >
                <ThumbsDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Follow-up Suggestion Chips */}
        {isLastAssistant &&
          !isStreaming &&
          message.followUps &&
          message.followUps.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1.5">
              {message.followUps.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => onSelectFollowUp(chip)}
                  className={`px-3.5 py-1.5 rounded-full text-xs border transition-all cursor-pointer ${
                    isDark
                      ? "bg-[#151923] border-zinc-800 text-zinc-300 hover:border-[#f78924]/50 hover:text-white"
                      : "bg-white border-zinc-200 text-zinc-700 hover:border-[#334180]/40 hover:bg-[#f6f8fd] hover:text-[#181f3d]"
                  }`}
                >
                  {chip}
                </button>
              ))}
            </div>
          )}
      </div>
    </div>
  );
}

export default MessageItem;
