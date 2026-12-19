"use client";

import React, { useRef, useEffect, useState } from "react";
import { ArrowUp, Square, Mic, MicOff } from "lucide-react";

interface MessageInputProps {
  value: string;
  onChange: (val: string) => void;
  onSend: () => void;
  onStop: () => void;
  isGenerating: boolean;
  isDark: boolean;
  dailyLimit: number;
  remainingQuota: number;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function MessageInput({
  value,
  onChange,
  onSend,
  onStop,
  isGenerating,
  isDark,
  dailyLimit,
  remainingQuota,
}: MessageInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [value]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const handleToggleVoice = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      // Fallback UI demo state when Web Speech API is unavailable
      setIsListening(true);
      setTimeout(() => setIsListening(false), 2000);
      return;
    }

    const recognition = new SpeechRec();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((r) => r[0]?.transcript ?? "")
        .join(" ")
        .trim();
      if (transcript) {
        onChange(value ? `${value} ${transcript}` : transcript);
      }
    };
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);

    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  };

  const isQuotaReached = remainingQuota <= 0;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!isGenerating && !isQuotaReached && value.trim()) {
        onSend();
      }
    }
  };

  const canSend = value.trim().length > 0 && !isGenerating && !isQuotaReached;

  return (
    <div
      className={`shrink-0 px-4 sm:px-6 pt-2 pb-4 transition-colors ${
        isDark ? "bg-[#0d1117]" : "bg-white"
      }`}
    >
      <div className="max-w-3xl mx-auto space-y-2">
        <div
          className={`flex items-end gap-2 rounded-[22px] border px-4 py-2.5 transition-all ${
            isDark
              ? "bg-[#151a24] border-zinc-800 focus-within:border-zinc-600"
              : "bg-[#f8f9fc] border-zinc-200/95 focus-within:border-[#334180]/60 focus-within:bg-white shadow-[0_2px_14px_rgba(24,31,61,0.05)]"
          }`}
        >
          <textarea
            ref={textareaRef}
            rows={1}
            disabled={isQuotaReached}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              isQuotaReached
                ? "Daily limit of 15 questions reached. Please come back tomorrow or call +91 86459 31111."
                : isListening
                ? "Listening... speak your question"
                : "Ask about LSI programmes, eligibility, campuses, or careers..."
            }
            className={`flex-1 resize-none bg-transparent text-[14px] leading-relaxed outline-none max-h-[160px] py-1.5 disabled:opacity-60 disabled:cursor-not-allowed ${
              isDark
                ? "text-zinc-100 placeholder:text-zinc-500"
                : "text-zinc-900 placeholder:text-zinc-400"
            }`}
          />

          {/* Voice Input Button */}
          <button
            type="button"
            onClick={handleToggleVoice}
            aria-label={isListening ? "Stop voice input" : "Voice input"}
            title={isListening ? "Stop listening" : "Use voice input"}
            className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all cursor-pointer ${
              isListening
                ? "bg-[#f78924] text-white animate-pulse"
                : isDark
                ? "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
                : "text-zinc-500 hover:text-[#181f3d] hover:bg-zinc-200/70"
            }`}
          >
            {isListening ? (
              <MicOff className="w-4 h-4" />
            ) : (
              <Mic className="w-4 h-4" />
            )}
          </button>

          {/* Send / Stop Generating Button */}
          {isGenerating ? (
            <button
              type="button"
              onClick={onStop}
              aria-label="Stop generating"
              className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                isDark
                  ? "bg-zinc-200 text-zinc-900 hover:bg-white"
                  : "bg-[#181f3d] text-white hover:bg-[#25305c]"
              }`}
            >
              <Square className="w-3.5 h-3.5 fill-current" />
            </button>
          ) : (
            <button
              type="button"
              disabled={!canSend}
              onClick={onSend}
              aria-label="Send message"
              className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all ${
                canSend
                  ? "bg-[#181f3d] hover:bg-[#25305c] text-white cursor-pointer shadow-xs"
                  : isDark
                  ? "bg-zinc-800 text-zinc-600 cursor-not-allowed"
                  : "bg-zinc-200 text-zinc-400 cursor-not-allowed"
              }`}
            >
              <ArrowUp className="w-4 h-4 stroke-[2.2]" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <p
            className={`ai-disclaimer text-[11.5px] ${
              isDark ? "text-zinc-500" : "text-zinc-400"
            }`}
          >
            AI answers are for guidance. Verify official admission dates and fees with LSI Admissions (+91 86459 31111).
          </p>
          <span
            className={`text-[11px] font-medium shrink-0 px-2 py-0.5 rounded-full border ${
              isQuotaReached
                ? "text-rose-500 border-rose-500/30 bg-rose-500/10"
                : remainingQuota <= 3
                ? "text-amber-500 border-amber-500/30 bg-amber-500/10"
                : isDark
                ? "text-zinc-400 border-zinc-800 bg-zinc-900"
                : "text-zinc-500 border-zinc-200 bg-zinc-50"
            }`}
          >
            {remainingQuota}/{dailyLimit} daily quota left
          </span>
        </div>
      </div>
    </div>
  );
}

export default MessageInput;
