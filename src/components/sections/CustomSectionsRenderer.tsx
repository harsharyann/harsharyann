"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  Code2,
  Cpu,
  Globe,
  Layers,
  Lightbulb,
  Rocket,
  Sparkles,
  Terminal,
  Trophy,
} from "lucide-react";
import type { CustomSection } from "@/data/portfolioData";

export const CUSTOM_SECTION_ICON_OPTIONS = [
  { id: "sparkles", label: "Sparkles" },
  { id: "code", label: "Code" },
  { id: "cpu", label: "AI / CPU" },
  { id: "terminal", label: "Terminal" },
  { id: "rocket", label: "Launch" },
  { id: "book", label: "Notes" },
  { id: "lightbulb", label: "Ideas" },
  { id: "award", label: "Award" },
  { id: "trophy", label: "Trophy" },
  { id: "briefcase", label: "Work" },
  { id: "layers", label: "Stack" },
  { id: "globe", label: "Web" },
] as const;

export function CustomSectionIcon({
  icon,
  className = "w-4 h-4",
}: {
  icon?: string;
  className?: string;
}) {
  switch ((icon || "sparkles").toLowerCase().trim()) {
    case "code":
      return <Code2 className={className} />;
    case "cpu":
      return <Cpu className={className} />;
    case "terminal":
      return <Terminal className={className} />;
    case "rocket":
      return <Rocket className={className} />;
    case "book":
      return <BookOpen className={className} />;
    case "lightbulb":
      return <Lightbulb className={className} />;
    case "award":
      return <Award className={className} />;
    case "trophy":
      return <Trophy className={className} />;
    case "briefcase":
      return <Briefcase className={className} />;
    case "layers":
      return <Layers className={className} />;
    case "globe":
      return <Globe className={className} />;
    case "sparkles":
    default:
      return <Sparkles className={className} />;
  }
}

const ACCENT_MAP: Record<
  string,
  {
    stripe: string;
    pill: string;
    stamp: string;
    tag: string;
    railDot: string;
    hex: string;
  }
> = {
  indigo: {
    stripe: "from-indigo-500 via-violet-500 to-cyan-500",
    pill: "bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-200 border-indigo-300 dark:border-indigo-500/50",
    stamp: "bg-indigo-600 text-white",
    tag: "border-indigo-200 dark:border-indigo-800/70 text-indigo-800 dark:text-indigo-200 bg-indigo-50/70 dark:bg-indigo-950/35",
    railDot: "bg-indigo-600",
    hex: "#6366f1",
  },
  emerald: {
    stripe: "from-emerald-400 via-teal-400 to-cyan-400",
    pill: "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-200 border-emerald-300 dark:border-emerald-500/50",
    stamp: "bg-emerald-600 text-white",
    tag: "border-emerald-200 dark:border-emerald-800/70 text-emerald-800 dark:text-emerald-200 bg-emerald-50/70 dark:bg-emerald-950/35",
    railDot: "bg-emerald-500",
    hex: "#10b981",
  },
  amber: {
    stripe: "from-amber-400 via-yellow-400 to-orange-400",
    pill: "bg-amber-50 dark:bg-amber-950/70 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-500/50",
    stamp: "bg-amber-400 text-black",
    tag: "border-amber-200 dark:border-amber-800/70 text-amber-900 dark:text-amber-200 bg-amber-50/70 dark:bg-amber-950/35",
    railDot: "bg-amber-500",
    hex: "#f59e0b",
  },
  rose: {
    stripe: "from-rose-500 via-pink-500 to-orange-400",
    pill: "bg-rose-50 dark:bg-rose-950/70 text-rose-800 dark:text-rose-200 border-rose-300 dark:border-rose-500/50",
    stamp: "bg-rose-600 text-white",
    tag: "border-rose-200 dark:border-rose-800/70 text-rose-800 dark:text-rose-200 bg-rose-50/70 dark:bg-rose-950/35",
    railDot: "bg-rose-500",
    hex: "#f43f5e",
  },
  cyan: {
    stripe: "from-cyan-400 via-sky-500 to-indigo-500",
    pill: "bg-cyan-50 dark:bg-cyan-950/70 text-cyan-800 dark:text-cyan-200 border-cyan-300 dark:border-cyan-500/50",
    stamp: "bg-cyan-500 text-slate-950",
    tag: "border-cyan-200 dark:border-cyan-800/70 text-cyan-800 dark:text-cyan-200 bg-cyan-50/70 dark:bg-cyan-950/35",
    railDot: "bg-cyan-500",
    hex: "#06b6d4",
  },
  violet: {
    stripe: "from-violet-500 via-purple-500 to-pink-500",
    pill: "bg-violet-50 dark:bg-violet-950/70 text-violet-800 dark:text-violet-200 border-violet-300 dark:border-violet-500/50",
    stamp: "bg-violet-600 text-white",
    tag: "border-violet-200 dark:border-violet-800/70 text-violet-800 dark:text-violet-200 bg-violet-50/70 dark:bg-violet-950/35",
    railDot: "bg-violet-600",
    hex: "#8b5cf6",
  },
};

export function resolveCustomSectionHex(accentColor?: string): string {
  const key = (accentColor || "indigo").toLowerCase().trim();
  return (ACCENT_MAP[key] || ACCENT_MAP.indigo).hex;
}

export function CustomSectionsRenderer({ section }: { section: CustomSection }) {
  const accent = ACCENT_MAP[(section.accentColor || "indigo").toLowerCase().trim()] || ACCENT_MAP.indigo;
  const visibleItems = (section.items || []).filter((item) => item.isVisible !== false);
  const isTimeline = section.layout === "timeline";

  return (
    <section
      id={`custom-${section.id}-content`}
      className="py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto space-y-8 scroll-mt-20"
    >
      {/* Chapter Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b-2 border-black/15 dark:border-white/10">
        <div className="space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            {section.badgeTag && (
              <span className={`sketch-stamp font-black text-xs sm:text-sm inline-flex items-center gap-1.5 ${accent.stamp}`}>
                <CustomSectionIcon icon={section.icon} className="w-3.5 h-3.5 shrink-0" />
                <span>{section.badgeTag}</span>
              </span>
            )}
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              {visibleItems.length} {visibleItems.length === 1 ? "Entry" : "Entries"}
            </span>
          </div>

          <h2 className="font-hero-heading text-3xl sm:text-5xl font-black uppercase tracking-tight text-black dark:text-white leading-none flex items-center gap-3 flex-wrap">
            <span
              className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-2xl border-2 border-black dark:border-white/75 text-white shrink-0 shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_rgba(255,255,255,0.45)]"
              style={{ backgroundColor: accent.hex }}
              aria-hidden="true"
            >
              <CustomSectionIcon icon={section.icon} className="w-5 h-5 sm:w-6 sm:h-6" />
            </span>
            <span>{section.chapterTitle}</span>
          </h2>

          {section.subtitle && (
            <p className="text-xs sm:text-sm font-mono text-stone-600 dark:text-stone-400 max-w-2xl">
              {section.subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Empty State or Dynamic Items */}
      {visibleItems.length === 0 ? (
        <div className="p-10 text-center rounded-[24px] bg-white/70 dark:bg-[#0e1118]/75 border-2 border-dashed border-stone-300 dark:border-stone-700 font-mono text-xs text-stone-500">
          Entries added to &ldquo;{section.chapterTitle}&rdquo; in Admin will appear here.
        </div>
      ) : isTimeline ? (
        <div className="relative pl-6 sm:pl-9 ml-2 sm:ml-3 space-y-5">
          <div
            className={`absolute left-0 top-3 bottom-3 w-[2.5px] rounded-full bg-gradient-to-b ${accent.stripe}`}
            aria-hidden="true"
          />
          {visibleItems.map((item, idx) => (
            <motion.div
              key={item.id || idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.06, 0.25) }}
              className="relative"
            >
              <div
                className={`absolute -left-6 sm:-left-9 -translate-x-1/2 top-6 w-6 h-6 rounded-full ${accent.railDot} text-white border-2 border-slate-900 dark:border-white flex items-center justify-center font-mono text-[10px] font-black z-10`}
              >
                {String(idx + 1).padStart(2, "0")}
              </div>
              <article className="relative overflow-hidden rounded-[24px] border-2 border-slate-900 dark:border-white/75 bg-white/95 dark:bg-[#0e1118]/95 backdrop-blur-xl shadow-[5px_5px_0_#0f172a] dark:shadow-[5px_5px_0_#6366f1] transition-transform duration-200 hover:-translate-y-0.5">
                <div className={`h-1.5 w-full bg-gradient-to-r ${accent.stripe}`} aria-hidden="true" />
                <div className="p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {item.badge && (
                        <span className={`px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-black uppercase ${accent.pill}`}>
                          ✦ {item.badge}
                        </span>
                      )}
                      {item.date && (
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-stone-500 dark:text-stone-400">
                          <Calendar className="w-3 h-3" />
                          <span>{item.date}</span>
                        </span>
                      )}
                    </div>
                    {item.link && (
                      <Link
                        href={item.link.startsWith("http") ? item.link : `https://${item.link}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-900 dark:bg-white text-white dark:text-black font-mono text-[10px] font-black uppercase hover:opacity-90"
                      >
                        <span>{item.linkLabel || "View"}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </Link>
                    )}
                  </div>

                  <div>
                    <h3 className="font-['Space_Grotesk'] text-lg sm:text-xl font-black uppercase text-slate-900 dark:text-white tracking-tight">
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <p className="font-mono text-xs font-bold text-stone-600 dark:text-stone-300 mt-0.5">
                        {item.subtitle}
                      </p>
                    )}
                  </div>

                  {item.description && (
                    <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                      {item.description}
                    </p>
                  )}

                  {item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-dashed border-stone-200 dark:border-stone-800">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${accent.tag}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {visibleItems.map((item, idx) => (
            <motion.article
              key={item.id || idx}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.06, 0.24) }}
              whileHover={{ y: -4 }}
              className="relative overflow-hidden rounded-[24px] border-2 border-slate-900 dark:border-white/75 bg-white/95 dark:bg-[#0e1118]/95 backdrop-blur-xl shadow-[5px_5px_0_#0f172a] dark:shadow-[5px_5px_0_#6366f1] flex flex-col justify-between transition-shadow duration-200"
            >
              <div className={`h-1.5 w-full bg-gradient-to-r ${accent.stripe}`} aria-hidden="true" />
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {item.badge ? (
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-black uppercase ${accent.pill}`}>
                        <Sparkles className="w-3 h-3" />
                        <span>{item.badge}</span>
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] font-black text-stone-400">
                        #{String(idx + 1).padStart(2, "0")}
                      </span>
                    )}
                    {item.date && (
                      <span className="font-mono text-[10px] font-bold text-stone-500 dark:text-stone-400">
                        {item.date}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-['Space_Grotesk'] text-lg font-black uppercase text-slate-900 dark:text-white tracking-tight leading-snug">
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <p className="font-mono text-[11px] font-bold text-stone-600 dark:text-stone-300 mt-0.5">
                        {item.subtitle}
                      </p>
                    )}
                  </div>

                  {item.description && (
                    <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>

                <div className="space-y-3 pt-2 border-t border-dashed border-stone-200 dark:border-stone-800">
                  {item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`font-mono text-[9.5px] font-bold px-2 py-0.5 rounded-full border ${accent.tag}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {item.link && (
                    <Link
                      href={item.link.startsWith("http") ? item.link : `https://${item.link}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 px-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-black font-mono text-[11px] font-black uppercase flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
                    >
                      <span>{item.linkLabel || "Explore Entry"}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}
