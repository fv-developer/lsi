import type { Metadata } from "next";
import { AdminAiDashboard } from "@/components/ai/admin/AdminAiDashboard";

export const metadata: Metadata = {
  title: "AI Management Console | LSI - Lifeness Science Institute",
  description:
    "Manage LSI AI Student Counsellor knowledge base, Gemini model configuration, analytics, and conversation logs.",
};

export default function AiAdminPage() {
  return <AdminAiDashboard />;
}
