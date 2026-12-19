"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import {
  DEFAULT_AI_CONFIG,
  INITIAL_MOCK_CONVERSATIONS,
  streamMockAiResponse,
  type Conversation,
  type FeedbackValue,
} from "@/lib/ai/mockAiService";
import { AiSidebar } from "./AiSidebar";
import { ChatHeader } from "./ChatHeader";
import { WelcomeScreen } from "./WelcomeScreen";
import { MessageList } from "./MessageList";
import { MessageInput } from "./MessageInput";

const DAILY_LIMIT = DEFAULT_AI_CONFIG.dailyMessageLimit;

function getTodayQuotaKey(): string {
  const d = new Date();
  return `lsi_ai_quota_${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

export function AiChatLayout() {
  const [isDark, setIsDark] = useState(false);
  const [isSidebarDesktopOpen, setIsSidebarDesktopOpen] = useState(true);
  const [isSidebarMobileOpen, setIsSidebarMobileOpen] = useState(false);

  const [conversations, setConversations] = useState<Conversation[]>(
    INITIAL_MOCK_CONVERSATIONS
  );
  // Start on Welcome Screen (null activeId) so users see the clean greeting first
  const [activeId, setActiveId] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [usedToday, setUsedToday] = useState(0);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(getTodayQuotaKey());
      if (stored) {
        const parsed = parseInt(stored, 10);
        if (!Number.isNaN(parsed) && parsed >= 0) {
          setUsedToday(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const remainingQuota = Math.max(0, DAILY_LIMIT - usedToday);

  const abortControllerRef = useRef<AbortController | null>(null);

  const activeConversation =
    conversations.find((c) => c.id === activeId) ?? null;

  const handleToggleSidebar = () => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setIsSidebarMobileOpen((prev) => !prev);
    } else {
      setIsSidebarDesktopOpen((prev) => !prev);
    }
  };

  const handleStopGenerating = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsThinking(false);
    setIsStreaming(false);
  }, []);

  const handleNewChat = () => {
    handleStopGenerating();
    setActiveId(null);
    setInputValue("");
  };

  const runAssistantReply = useCallback(
    async (convId: string, promptText: string) => {
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      const assistantMsgId = `msg-a-${Date.now()}`;
      setIsThinking(true);
      setIsStreaming(false);

      let hasCreatedBubble = false;

      try {
        const finalResult = await streamMockAiResponse(
          promptText,
          (partialText) => {
            if (!hasCreatedBubble) {
              hasCreatedBubble = true;
              setIsThinking(false);
              setIsStreaming(true);
              setConversations((prev) =>
                prev.map((c) =>
                  c.id === convId
                    ? {
                        ...c,
                        messages: [
                          ...c.messages,
                          {
                            id: assistantMsgId,
                            role: "assistant",
                            content: partialText,
                            timestamp: "Just now",
                            feedback: null,
                          },
                        ],
                      }
                    : c
                )
              );
            } else {
              setConversations((prev) =>
                prev.map((c) =>
                  c.id === convId
                    ? {
                        ...c,
                        messages: c.messages.map((m) =>
                          m.id === assistantMsgId
                            ? { ...m, content: partialText }
                            : m
                        ),
                      }
                    : c
                )
              );
            }
          },
          controller.signal
        );

        // Attach follow-up chips once streaming finishes
        setConversations((prev) =>
          prev.map((c) =>
            c.id === convId
              ? {
                  ...c,
                  messages: c.messages.map((m) =>
                    m.id === assistantMsgId
                      ? {
                          ...m,
                          content: finalResult.content || m.content,
                          followUps: finalResult.followUps,
                        }
                      : m
                  ),
                }
              : c
          )
        );
      } catch (err) {
        if ((err as DOMException)?.name !== "AbortError") {
          console.error(err);
        }
      } finally {
        setIsThinking(false);
        setIsStreaming(false);
        abortControllerRef.current = null;
      }
    },
    []
  );

  const handleSendMessage = useCallback(
    (overrideText?: string) => {
      const text = (overrideText ?? inputValue).trim();
      if (!text || isThinking || isStreaming || remainingQuota <= 0) return;

      const nextUsed = usedToday + 1;
      setUsedToday(nextUsed);
      try {
        window.localStorage.setItem(getTodayQuotaKey(), String(nextUsed));
      } catch {
        // Ignore storage errors
      }

      setInputValue("");
      const userMsg = {
        id: `msg-u-${Date.now()}`,
        role: "user" as const,
        content: text,
        timestamp: "Just now",
      };

      if (!activeId) {
        const newId = `conv-${Date.now()}`;
        const title =
          text.length > 44 ? `${text.slice(0, 44).trim()}...` : text;
        const newConv: Conversation = {
          id: newId,
          title,
          dateGroup: "Today",
          updatedAt: "Just now",
          messages: [userMsg],
        };
        setConversations((prev) => [newConv, ...prev]);
        setActiveId(newId);
        void runAssistantReply(newId, text);
      } else {
        setConversations((prev) =>
          prev.map((c) =>
            c.id === activeId
              ? { ...c, updatedAt: "Just now", messages: [...c.messages, userMsg] }
              : c
          )
        );
        void runAssistantReply(activeId, text);
      }
    },
    [activeId, inputValue, isStreaming, isThinking, remainingQuota, runAssistantReply, usedToday]
  );

  const handleRegenerate = useCallback(() => {
    if (!activeConversation || isThinking || isStreaming) return;
    const msgs = activeConversation.messages;
    const lastUserMsg = [...msgs].reverse().find((m) => m.role === "user");
    if (!lastUserMsg) return;

    // Remove last assistant message if present
    const trimmed =
      msgs[msgs.length - 1]?.role === "assistant" ? msgs.slice(0, -1) : msgs;

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConversation.id ? { ...c, messages: trimmed } : c
      )
    );
    void runAssistantReply(activeConversation.id, lastUserMsg.content);
  }, [activeConversation, isStreaming, isThinking, runAssistantReply]);

  const handleFeedback = (messageId: string, value: FeedbackValue) => {
    if (!activeId) return;
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeId
          ? {
              ...c,
              messages: c.messages.map((m) =>
                m.id === messageId ? { ...m, feedback: value } : m
              ),
            }
          : c
      )
    );
  };

  const handleRenameConversation = (id: string, newTitle: string) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, title: newTitle } : c))
    );
  };

  const handleDeleteConversation = (id: string) => {
    setConversations((prev) => prev.filter((c) => c.id !== id));
    if (activeId === id) {
      handleStopGenerating();
      setActiveId(null);
    }
  };

  return (
    <div
      className={`ai-workspace h-screen w-full flex overflow-hidden transition-colors ${
        isDark ? "bg-[#0d1117] text-zinc-100" : "bg-white text-zinc-900"
      }`}
    >
      <AiSidebar
        conversations={conversations}
        activeId={activeId}
        isOpenDesktop={isSidebarDesktopOpen}
        isOpenMobile={isSidebarMobileOpen}
        onCloseMobile={() => setIsSidebarMobileOpen(false)}
        onSelectConversation={(id) => {
          handleStopGenerating();
          setActiveId(id);
        }}
        onNewChat={handleNewChat}
        onRenameConversation={handleRenameConversation}
        onDeleteConversation={handleDeleteConversation}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <div className="flex-1 flex flex-col min-w-0 h-full">
        <ChatHeader
          assistantName={DEFAULT_AI_CONFIG.assistantName}
          badgeText={DEFAULT_AI_CONFIG.badgeText}
          onToggleSidebar={handleToggleSidebar}
          onNewChat={handleNewChat}
          isDark={isDark}
        />

        {activeConversation ? (
          <MessageList
            messages={activeConversation.messages}
            isThinking={isThinking}
            isStreaming={isStreaming}
            onRegenerate={handleRegenerate}
            onFeedback={handleFeedback}
            onSelectFollowUp={(text) => handleSendMessage(text)}
            isDark={isDark}
          />
        ) : (
          <WelcomeScreen
            headline={DEFAULT_AI_CONFIG.welcomeHeadline}
            subtext={DEFAULT_AI_CONFIG.welcomeSubtext}
            prompts={DEFAULT_AI_CONFIG.suggestedPrompts}
            onSelectPrompt={(prompt) => handleSendMessage(prompt)}
            isDark={isDark}
          />
        )}

        <MessageInput
          value={inputValue}
          onChange={setInputValue}
          onSend={() => handleSendMessage()}
          onStop={handleStopGenerating}
          isGenerating={isThinking || isStreaming}
          isDark={isDark}
          dailyLimit={DAILY_LIMIT}
          remainingQuota={remainingQuota}
        />
      </div>
    </div>
  );
}

export default AiChatLayout;
