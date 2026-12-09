import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock } from "lucide-react";
import { ContentCardProps } from "../cards/content-card";
import { CTASection } from "./cta-section";
import ArticleSchema from "../seo&maintainance/articleschema";
import { FAQCard } from "../cards/faq-card";

type ArticleDetailProps = {
  article: ContentCardProps;
  category: "blogs" | "case-studies";
};

function renderInlineLinks(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    if (match[1] && match[2]) {
      parts.push(
        <Link
          key={`${match.index}-${match[2]}`}
          href={match[2]}
          className="text-[#22C55E] underline underline-offset-4 hover:text-[#4ADE80] font-medium"
        >
          {match[1]}
        </Link>
      );
    } else if (match[3]) {
      parts.push(
        <strong key={`${match.index}-b`} className="font-semibold text-[#F9FAFB]">
          {match[3]}
        </strong>
      );
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts.length > 0 ? parts : [text];
}

function renderStructuredContent(raw: string) {
  const blocks = raw.split(/\n\n+/);
  return blocks.map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith("### ")) {
      return (
        <h3 key={idx} className="text-xl sm:text-2xl font-bold text-[#F9FAFB] pt-4">
          {trimmed.slice(4)}
        </h3>
      );
    }

    if (trimmed.startsWith("## ")) {
      return (
        <h2 key={idx} className="text-2xl sm:text-3xl font-bold text-[#F9FAFB] pt-6 border-t border-[#1F2937]">
          {trimmed.slice(3)}
        </h2>
      );
    }

    const lines = trimmed.split("\n").map((l) => l.trim()).filter(Boolean);

    // Markdown table block
    if (lines.length >= 2 && lines[0].startsWith("|") && lines[1].includes("---")) {
      const parseRow = (row: string) =>
        row
          .split("|")
          .slice(1, -1)
          .map((cell) => cell.trim());
      const headers = parseRow(lines[0]);
      const rows = lines.slice(2).map(parseRow);
      return (
        <div key={idx} className="overflow-x-auto rounded-xl border border-[#1F2937] my-4">
          <table className="w-full text-left text-sm border-collapse">
            <thead className="bg-[#111827] text-[#F9FAFB]">
              <tr>
                {headers.map((h, i) => (
                  <th key={i} className="px-4 py-3 font-semibold border-b border-[#1F2937]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F2937] bg-[#0B0F14]">
              {rows.map((cells, rIdx) => (
                <tr key={rIdx} className="hover:bg-[#111827]/40">
                  {cells.map((c, cIdx) => (
                    <td key={cIdx} className="px-4 py-3 text-[#D1D5DB]">
                      {renderInlineLinks(c)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    // Bullet or numbered list
    if (lines.every((l) => /^([•\-*]|\d+\.)\s+/.test(l))) {
      return (
        <ul key={idx} className="space-y-2.5 pl-1">
          {lines.map((line, lIdx) => {
            const cleanLine = line.replace(/^([•\-*]|\d+\.)\s+/, "");
            return (
              <li key={lIdx} className="flex items-start gap-2.5 text-[#D1D5DB]">
                <span className="text-[#22C55E] font-bold shrink-0 mt-0.5">•</span>
                <span>{renderInlineLinks(cleanLine)}</span>
              </li>
            );
          })}
        </ul>
      );
    }

    return (
      <p key={idx} className="text-[#D1D5DB] leading-relaxed whitespace-pre-line">
        {renderInlineLinks(trimmed)}
      </p>
    );
  });
}

export function ArticleDetail({ article, category }: ArticleDetailProps) {
  const backHref = category === "blogs" ? "/blogs" : "/case-studies";
  const backLabel = category === "blogs" ? "Back to all articles" : "Back to case studies";
  const categoryLabel = category === "blogs" ? "Blog Article" : "Case Study";
  const cleanSlug = (article.slug || "").replace(/^\/+/, "");
  const articleUrl = `/${category}/${cleanSlug}`;

  const wordCount = article.content ? article.content.split(/\s+/).length : 0;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  const faqs = article.faqs || [];
  const faqSchema =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <ArticleSchema
        title={article.title || "WebNDevs Article"}
        description={article.excerpt || article.title || "Read insights from WebNDevs."}
        url={articleUrl}
        image={article.image}
        datePublished={article.date}
        authorName={article.author || "WebNDevs Team"}
        category={category}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <article className="min-h-screen bg-[#0B0F14] text-[#F9FAFB] pt-28 pb-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Back Link */}
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-sm text-[#9CA3AF] hover:text-[#22C55E] transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>{backLabel}</span>
          </Link>

          {/* Category & Tags */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#22C55E]">
              {categoryLabel}
            </span>
            {article.tags?.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 text-xs rounded-full bg-[#111827] border border-[#374151] text-[#9CA3AF]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight mb-6">
            {article.title}
          </h1>

          {/* Meta Bar */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-[#9CA3AF] pb-8 border-b border-[#1F2937] mb-8">
            {article.author && (
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#22C55E]" />
                <span>{article.author}</span>
              </div>
            )}
            {article.date && (
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#06B6D4]" />
                <time dateTime={article.date}>{article.date}</time>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#9CA3AF]" />
              <span>{readTime} min read</span>
            </div>
          </div>

          {/* Featured Image */}
          {article.image && (
            <div className="relative w-full h-72 sm:h-96 md:h-[420px] rounded-2xl overflow-hidden mb-10 border border-[#1F2937]">
              <Image
                src={article.image}
                alt={article.title || "Article Image"}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}

          {/* Excerpt / Lead */}
          {article.excerpt && (
            <p className="text-lg sm:text-xl text-[#D1D5DB] font-medium leading-relaxed mb-8 italic border-l-4 border-[#22C55E] pl-4">
              {article.excerpt}
            </p>
          )}

          {/* Body Content */}
          <div className="space-y-6 text-base sm:text-lg">
            {article.content
              ? renderStructuredContent(article.content)
              : "No content available for this article."}
          </div>

          {/* FAQ Section */}
          {faqs.length > 0 && (
            <div className="mt-14 pt-10 border-t border-[#1F2937]">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#F9FAFB] mb-6">
                Frequently Asked Questions
              </h2>
              <FAQCard items={faqs} />
            </div>
          )}

          {/* Author Bio Card */}
          <div className="mt-12 rounded-2xl border border-[#1F2937] bg-[#111827]/60 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#22C55E] mb-1">
                Written By
              </p>
              <p className="text-lg font-bold text-[#F9FAFB]">
                {article.author || "Hitesh Sharma, Founder at WebNDevs"}
              </p>
              <p className="text-sm text-[#9CA3AF] mt-1">
                Custom Software, Next.js Web Engineering &amp; AI Workflow Automation Team — Jaipur, India.
              </p>
            </div>
            <Link
              href="/about"
              className="shrink-0 rounded-lg border border-[#22C55E]/40 bg-[#22C55E]/10 px-4 py-2 text-sm font-semibold text-[#22C55E] hover:bg-[#22C55E]/20 transition-colors"
            >
              About Our Team →
            </Link>
          </div>

          {/* Footer CTA */}
          <div className="mt-16 pt-12 border-t border-[#1F2937]">
            <CTASection />
          </div>
        </div>
      </article>
    </>
  );
}
