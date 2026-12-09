"use client";
import Image from "next/image";
import Link from "next/link";
import { DSCard, DSBadge } from "./DScomponents";
import { ExternalLink, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
} as const;

const cardVariants = {
  hidden: { opacity: 1, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
} as const;

export type ResultCardProps = {
  title?: string;
  category?: string;
  description?: string;
  tags?: string[];
  badge?: string;
  url?: string;
  image?: string;
  metrics?: string[];
  results?: string[];
}

export function ResultCard({title, category, description, tags, badge, url, image, metrics, results} : ResultCardProps) {
  const isInternalLink = Boolean(url && url.startsWith("/"));
  const metricPills = (metrics && metrics.length > 0 ? metrics : results?.slice(0, 2)) || [];

  return(
    <motion.div variants={cardVariants} className="h-full">
      <DSCard hoverable className="flex flex-col h-full bg-transparent bg-linear-to-r from-[#22C55E]/5 to-[#06B6D4]/5">
        {image ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#1F2937] mb-4">
            <Image
              src={image}
              alt={title || "WebNDevs Project Preview"}
              fill
              className="object-cover"
            />
          </div>
        ) : (
          <div className="aspect-[16/10] w-full rounded-xl border border-[#1F2937] bg-linear-to-br from-[#111827] via-[#0B0F14] to-[#064E3B]/30 p-4 mb-4 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#374151]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#374151]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]/70" />
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#22C55E]">
                {category || "Production Case"}
              </span>
            </div>
            <div>
              <p className="text-sm font-bold text-[#F9FAFB] line-clamp-1">{title}</p>
              {metricPills.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {metricPills.slice(0, 2).map((pill, i) => (
                    <span
                      key={i}
                      className="rounded-md bg-[#22C55E]/15 border border-[#22C55E]/30 px-2 py-0.5 text-[11px] font-semibold text-[#22C55E] line-clamp-1"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mb-4">
          { badge && (
            <DSBadge variant={(badge as "default") || "default"}>

              {category}
            </DSBadge>
          )}
          { url && (
            isInternalLink ? (
              <Link className="text-[#9CA3AF] hover:text-[#22C55E] transition-colors" href={url} aria-label={`View ${title || 'case study'}`}>
                <ExternalLink className="w-5 h-5" />
              </Link>
            ) : (
              <a className="text-[#9CA3AF] hover:text-[#22C55E] transition-colors" href={url} target='_blank' rel='noopener noreferrer' aria-label={`Open ${title || 'project site'} in a new tab`} >
                <ExternalLink className="w-5 h-5" />
              </a>
            )
          )}
        </div>

        { title && (
          <h3 style={{ fontSize: '20px' }} className="font-bold text-[#F9FAFB] mb-3">
            {title}
          </h3>
        )}

        { description && (
          <p className="text-[14px] text-[#9CA3AF] mb-4 leading-relaxed">
            {description}
          </p>
        )}

        {/* Results */}
        { results && (
          <div className="bg-transparent border border-[#22C55E]/30 rounded-lg p-4 mb-4 grow">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-[#22C55E]" />
              <span className="text-[12px] font-semibold text-[#22C55E] uppercase tracking-wider">
                Results
              </span>
            </div>
            <ul className="space-y-2">
              {results.map((result, i) => (
                <li key={i} className="text-[13px] text-[#9CA3AF] flex items-start gap-2">
                  <span className="text-[#22C55E] shrink-0">✓</span>
                  <span>{result}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tags */}
        { tags && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, i) => (
              <span 
                key={i}
                className="px-2 py-1 border border-[#22C55E]/30 text-[#9CA3AF] text-[11px] rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </DSCard>
    </motion.div>
  );
}

export function ResultCardGrid({items} : {items: ResultCardProps[]}) {
  const validItems = items?.filter((item) => Boolean(item.title?.trim() || item.description?.trim())) || [];
  if (validItems.length === 0) return null;

  return(
    <motion.div 
      variants={gridVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
    >
      {validItems.map((item, index) => (
        <ResultCard key={index} {...item}/>
      ))}
    </motion.div>
  );
}