"use client";

import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AiEntryButtonProps {
  variant?: "header-transparent" | "header-solid" | "mobile" | "card";
  onClick?: () => void;
  className?: string;
}

export function AiEntryButton({
  variant = "header-solid",
  onClick,
  className,
}: AiEntryButtonProps) {
  const variantClasses: Record<NonNullable<AiEntryButtonProps["variant"]>, string> = {
    "header-transparent":
      "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] border border-white/35 bg-white/10 hover:bg-white/20 text-white text-xs font-medium tracking-wide transition-all backdrop-blur-sm",
    "header-solid":
      "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] border border-[#334180]/20 bg-[#f0f3fa] hover:bg-[#e5eaf7] text-[#181f3d] text-xs font-medium tracking-wide transition-all",
    mobile:
      "w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#f0f3fa] hover:bg-[#e5eaf7] text-[#181f3d] border border-[#334180]/15 text-sm font-medium transition-colors",
    card:
      "inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#181f3d] hover:bg-[#242e57] text-white text-sm font-medium transition-colors shadow-sm",
  };

  return (
    <Link
      href="/ai-assistant"
      onClick={onClick}
      className={cn(variantClasses[variant], className)}
    >
      <Sparkles className="w-3.5 h-3.5 text-[#f78924] shrink-0" />
      <span>AI Assistant</span>
    </Link>
  );
}

export default AiEntryButton;
