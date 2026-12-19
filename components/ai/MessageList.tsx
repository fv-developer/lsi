"use client";

import React, { useEffect, useRef } from "react";
import type { ChatMessage, FeedbackValue } from "@/lib/ai/mockAiService";
import { MessageItem } from "./MessageItem";
import { TypingIndicator } from "./TypingIndicator";

interface MessageListProps {
  messages: ChatMessage[];
  isThinking: boolean;
  isStreaming: boolean;
  onRegenerate: () => void;
  onFeedback: (messageId: string, value: FeedbackValue) => void;
  onSelectFollowUp: (text: string) => void;
  isDark: boolean;
}

export function MessageList({
  messages,
  isThinking,
  isStreaming,
  onRegenerate,
  onFeedback,
  onSelectFollowUp,
  isDark,
}: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, isThinking, isStreaming]);

  const lastAssistantIdx = (() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].role === "assistant") return i;
    }
    return -1;
  })();

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-1">
      {messages.map((msg, idx) => (
        <MessageItem
          key={msg.id}
          message={msg}
          isLastAssistant={idx === lastAssistantIdx}
          isStreaming={isStreaming}
          onRegenerate={onRegenerate}
          onFeedback={onFeedback}
          onSelectFollowUp={onSelectFollowUp}
          isDark={isDark}
        />
      ))}

      {isThinking && <TypingIndicator isDark={isDark} />}
      <div ref={bottomRef} className="h-4" />
    </div>
  );
}

export default MessageList;
