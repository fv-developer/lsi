import type { Metadata } from "next";
import { AiChatLayout } from "@/components/ai/AiChatLayout";

export const metadata: Metadata = {
  title: "AI Student Counsellor | LSI - Lifeness Science Institute",
  description:
    "Explore LSI programmes, eligibility, Mumbai campuses, and career pathways with our interactive AI Student Counsellor.",
};

export default function AiAssistantPage() {
  return <AiChatLayout />;
}
