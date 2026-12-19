"use client";

import React from "react";
import Link from "next/link";

interface MarkdownRendererProps {
  content: string;
  isDark: boolean;
}

function renderInline(text: string, isDark: boolean): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // Matches markdown links [label](href), **bold**, *italic*, or `code`
  const tokenRegex =
    /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    if (match[2] && match[3]) {
      const href = match[3];
      const isInternal = href.startsWith("/");
      const linkClass = isDark
        ? "text-[#ffa654] hover:text-[#ffc085] underline underline-offset-4 font-medium transition-colors"
        : "text-[#334180] hover:text-[#f78924] underline underline-offset-4 font-medium transition-colors";

      if (isInternal) {
        nodes.push(
          <Link key={`lnk-${keyIdx++}`} href={href} className={linkClass}>
            {match[2]}
          </Link>
        );
      } else {
        nodes.push(
          <a
            key={`lnk-${keyIdx++}`}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {match[2]}
          </a>
        );
      }
    } else if (match[4]) {
      nodes.push(
        <strong
          key={`b-${keyIdx++}`}
          className={isDark ? "font-semibold text-zinc-100" : "font-semibold text-zinc-900"}
        >
          {match[4]}
        </strong>
      );
    } else if (match[5]) {
      nodes.push(
        <em key={`i-${keyIdx++}`} className="italic">
          {match[5]}
        </em>
      );
    } else if (match[6]) {
      nodes.push(
        <code
          key={`c-${keyIdx++}`}
          className={
            isDark
              ? "px-1.5 py-0.5 rounded bg-white/10 text-zinc-200 text-[13px] font-mono"
              : "px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-800 text-[13px] font-mono"
          }
        >
          {match[6]}
        </code>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export function MarkdownRenderer({ content, isDark }: MarkdownRendererProps) {
  const lines = content.split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const trimmed = raw.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Markdown Table detection
    if (
      trimmed.startsWith("|") &&
      i + 1 < lines.length &&
      /^\|\s*[-:]+/.test(lines[i + 1].trim())
    ) {
      const parseRow = (rowStr: string) =>
        rowStr
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((cell) => cell.trim());

      const headers = parseRow(trimmed);
      i += 2; // Skip header + separator row
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(parseRow(lines[i]));
        i++;
      }

      blocks.push(
        <div
          key={`tbl-${i}`}
          className={`my-4 w-full overflow-x-auto rounded-xl border ${
            isDark ? "border-zinc-800 bg-zinc-900/60" : "border-zinc-200 bg-white"
          }`}
        >
          <table className="w-full text-left border-collapse text-[13.5px] leading-relaxed min-w-[520px]">
            <thead>
              <tr
                className={
                  isDark
                    ? "bg-zinc-800/80 border-b border-zinc-700 text-zinc-100"
                    : "bg-[#f6f8fc] border-b border-zinc-200 text-[#181f3d]"
                }
              >
                {headers.map((h, idx) => (
                  <th
                    key={idx}
                    className="py-2.5 px-3.5 font-semibold text-xs uppercase tracking-wider whitespace-nowrap"
                  >
                    {renderInline(h, isDark)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody
              className={
                isDark ? "divide-y divide-zinc-800" : "divide-y divide-zinc-100"
              }
            >
              {rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className={
                    isDark
                      ? "hover:bg-zinc-800/40 transition-colors"
                      : "hover:bg-zinc-50/80 transition-colors"
                  }
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`py-2.5 px-3.5 align-top ${
                        isDark ? "text-zinc-300" : "text-zinc-700"
                      }`}
                    >
                      {renderInline(cell, isDark)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Headings
    if (trimmed.startsWith("### ")) {
      blocks.push(
        <h3
          key={`h3-${i}`}
          className={`ai-heading text-[18px] font-semibold tracking-tight mt-2 mb-2.5 ${
            isDark ? "text-zinc-50" : "text-[#181f3d]"
          }`}
        >
          {renderInline(trimmed.slice(4), isDark)}
        </h3>
      );
      i++;
      continue;
    }

    if (trimmed.startsWith("#### ")) {
      blocks.push(
        <h4
          key={`h4-${i}`}
          className={`ai-heading text-[15px] font-semibold mt-4 mb-2 ${
            isDark ? "text-zinc-100" : "text-zinc-900"
          }`}
        >
          {renderInline(trimmed.slice(5), isDark)}
        </h4>
      );
      i++;
      continue;
    }

    // Unordered list
    if (/^[-*•]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ""));
        i++;
      }
      blocks.push(
        <ul
          key={`ul-${i}`}
          className={`my-2.5 space-y-1.5 pl-5 list-disc text-[14.5px] leading-relaxed ${
            isDark ? "text-zinc-300 marker:text-[#f78924]" : "text-zinc-700 marker:text-[#334180]"
          }`}
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, isDark)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push(
        <ol
          key={`ol-${i}`}
          className={`my-2.5 space-y-1.5 pl-5 list-decimal text-[14.5px] leading-relaxed ${
            isDark ? "text-zinc-300 marker:text-zinc-400" : "text-zinc-700 marker:text-zinc-500"
          }`}
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, isDark)}</li>
          ))}
        </ol>
      );
      continue;
    }

    // Regular paragraph
    blocks.push(
      <p
        key={`p-${i}`}
        className={`ai-prose my-2 text-[14.5px] leading-[1.7] ${
          isDark ? "text-zinc-300" : "text-zinc-700"
        }`}
      >
        {renderInline(trimmed, isDark)}
      </p>
    );
    i++;
  }

  return <div className="space-y-1">{blocks}</div>;
}

export default MarkdownRenderer;
