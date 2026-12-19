"use client";

import React, { useState } from "react";
import {
  UploadCloud,
  FileText,
  Trash2,
  RefreshCw,
  FolderOpen,
} from "lucide-react";
import {
  MOCK_KNOWLEDGE_DOCUMENTS,
  type KnowledgeDocument,
} from "@/lib/ai/mockAiService";

interface KnowledgeBaseTabProps {
  isDark: boolean;
}

const CATEGORIES = [
  "All Documents",
  "Programmes & Syllabi",
  "Admissions & Eligibility",
  "Campuses & Facilities",
  "Fees & Scholarships",
  "Placements & Careers",
];

export function KnowledgeBaseTab({ isDark }: KnowledgeBaseTabProps) {
  const [documents, setDocuments] = useState<KnowledgeDocument[]>(
    MOCK_KNOWLEDGE_DOCUMENTS
  );
  const [selectedCategory, setSelectedCategory] = useState("All Documents");

  const filtered =
    selectedCategory === "All Documents"
      ? documents
      : documents.filter((d) => d.category === selectedCategory);

  const handleMockUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ext = file.name.split(".").pop()?.toUpperCase();
    const fileType: KnowledgeDocument["fileType"] =
      ext === "DOCX" ? "DOCX" : ext === "TXT" ? "TXT" : "PDF";

    const newDoc: KnowledgeDocument = {
      id: `doc-${Date.now()}`,
      name: file.name,
      category:
        selectedCategory === "All Documents"
          ? "Programmes & Syllabi"
          : selectedCategory,
      fileType,
      size: `${Math.max(120, Math.round(file.size / 1024))} KB`,
      updatedAt: "Just now",
      chunks: 0,
      status: "Processing",
    };
    setDocuments((prev) => [newDoc, ...prev]);
    e.target.value = "";
  };

  const handleReindex = (id: string) => {
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === id
          ? { ...d, status: "Indexed", updatedAt: "Just now", chunks: d.chunks || 44 }
          : d
      )
    );
  };

  const handleDelete = (id: string) => {
    setDocuments((prev) => prev.filter((d) => d.id !== id));
  };

  const statusBadge = (status: KnowledgeDocument["status"]) => {
    if (status === "Indexed") {
      return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
    }
    if (status === "Processing") {
      return "bg-amber-500/10 text-amber-500 border-amber-500/20";
    }
    return "bg-rose-500/10 text-rose-500 border-rose-500/20";
  };

  const cardClass = isDark
    ? "bg-[#131823] border-zinc-800"
    : "bg-white border-zinc-200/90 shadow-xs";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Category List */}
      <div className={`lg:col-span-3 rounded-2xl border p-4 h-fit ${cardClass}`}>
        <div
          className={`flex items-center gap-2 px-2 pb-3 mb-2 border-b text-xs font-semibold uppercase tracking-wider ${
            isDark
              ? "border-zinc-800 text-zinc-400"
              : "border-zinc-100 text-zinc-500"
          }`}
        >
          <FolderOpen className="w-3.5 h-3.5 text-[#f78924]" />
          <span>Categories</span>
        </div>
        <div className="space-y-1">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? isDark
                      ? "bg-white/10 text-white"
                      : "bg-[#eef2fb] text-[#181f3d]"
                    : isDark
                    ? "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200"
                    : "text-zinc-600 hover:bg-zinc-100"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Upload Dropzone + Documents Table */}
      <div className="lg:col-span-9 space-y-5">
        {/* Upload Dropzone */}
        <label
          className={`block rounded-2xl border-2 border-dashed p-6 sm:p-8 text-center cursor-pointer transition-colors ${
            isDark
              ? "border-zinc-700 bg-[#131823] hover:border-[#f78924]/60"
              : "border-zinc-300 bg-white hover:border-[#334180]/60"
          }`}
        >
          <input
            type="file"
            accept=".pdf,.docx,.txt"
            onChange={handleMockUpload}
            className="hidden"
          />
          <div className="flex flex-col items-center gap-2">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                isDark
                  ? "bg-white/[0.06] text-[#f78924]"
                  : "bg-[#f0f3fa] text-[#334180]"
              }`}
            >
              <UploadCloud className="w-5 h-5" />
            </div>
            <div
              className={`text-sm font-medium ${
                isDark ? "text-zinc-100" : "text-zinc-900"
              }`}
            >
              Drop institute documents here or click to upload
            </div>
            <div
              className={`text-xs ${
                isDark ? "text-zinc-400" : "text-zinc-500"
              }`}
            >
              Supports PDF, DOCX, TXT · Indexed into Gemini RAG knowledge base in Phase 2
            </div>
          </div>
        </label>

        {/* Document Table */}
        <div className={`rounded-2xl border overflow-hidden ${cardClass}`}>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-[13px] min-w-[640px]">
              <thead>
                <tr
                  className={
                    isDark
                      ? "bg-zinc-900/70 border-b border-zinc-800 text-zinc-400"
                      : "bg-[#f8f9fc] border-b border-zinc-200 text-zinc-500"
                  }
                >
                  <th className="py-3 px-4 font-semibold">Document</th>
                  <th className="py-3 px-4 font-semibold">Category</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold">Updated</th>
                  <th className="py-3 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody
                className={
                  isDark ? "divide-y divide-zinc-800" : "divide-y divide-zinc-100"
                }
              >
                {filtered.map((doc) => (
                  <tr
                    key={doc.id}
                    className={
                      isDark
                        ? "hover:bg-white/[0.02]"
                        : "hover:bg-zinc-50/70"
                    }
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2.5">
                        <FileText className="w-4 h-4 text-[#f78924] shrink-0" />
                        <div>
                          <div
                            className={`font-medium ${
                              isDark ? "text-zinc-100" : "text-zinc-900"
                            }`}
                          >
                            {doc.name}
                          </div>
                          <div className="text-[11px] text-zinc-500">
                            {doc.fileType} · {doc.size} · {doc.chunks} chunks
                          </div>
                        </div>
                      </div>
                    </td>
                    <td
                      className={`py-3.5 px-4 ${
                        isDark ? "text-zinc-300" : "text-zinc-600"
                      }`}
                    >
                      {doc.category}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${statusBadge(
                          doc.status
                        )}`}
                      >
                        {doc.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-zinc-500">
                      {doc.updatedAt}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleReindex(doc.id)}
                          title="Re-index document"
                          className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                            isDark
                              ? "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
                              : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
                          }`}
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(doc.id)}
                          title="Delete document"
                          className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 cursor-pointer transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default KnowledgeBaseTab;
