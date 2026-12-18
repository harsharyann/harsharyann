"use client"

import React, { useState } from "react"
import { Certificate, LaurelItem } from "@/data/portfolioData"
import { usePortfolio } from "@/context/PortfolioContext"
import { Sparkles, Award, Trophy, BookOpen, FileText, Bookmark, ArrowUpRight, Lightbulb, Mic, Rocket, Newspaper } from "lucide-react"
import { PolaroidCertificateCarousel } from "@/components/PolaroidCertificateCarousel"

/**
 * Metadata helper for Laurel / Publication entry types
 */
function getLaurelTypeMeta(type: string) {
  const norm = (type || "").toLowerCase().trim();
  switch (norm) {
    case "award":
      return {
        label: "Award & Laurel",
        tabLabel: "AWARDS",
        icon: <Trophy className="w-3.5 h-3.5 text-amber-500 shrink-0" />,
        defaultColor: "amber",
      };
    case "paper":
      return {
        label: "Research Paper",
        tabLabel: "RESEARCH PAPERS",
        icon: <FileText className="w-3.5 h-3.5 text-indigo-500 shrink-0" />,
        defaultColor: "indigo",
      };
    case "book":
      return {
        label: "Published Book",
        tabLabel: "BOOKS & CHAPTERS",
        icon: <BookOpen className="w-3.5 h-3.5 text-rose-500 shrink-0" />,
        defaultColor: "rose",
      };
    case "patent":
      return {
        label: "Patent & IP",
        tabLabel: "PATENTS",
        icon: <Lightbulb className="w-3.5 h-3.5 text-yellow-500 shrink-0" />,
        defaultColor: "amber",
      };
    case "fellowship":
      return {
        label: "Fellowship / Grant",
        tabLabel: "FELLOWSHIPS",
        icon: <Award className="w-3.5 h-3.5 text-emerald-500 shrink-0" />,
        defaultColor: "emerald",
      };
    case "talk":
      return {
        label: "Keynote / Talk",
        tabLabel: "TALKS",
        icon: <Mic className="w-3.5 h-3.5 text-purple-500 shrink-0" />,
        defaultColor: "purple",
      };
    case "hackathon":
      return {
        label: "Hackathon / Win",
        tabLabel: "HACKATHONS",
        icon: <Rocket className="w-3.5 h-3.5 text-cyan-500 shrink-0" />,
        defaultColor: "cyan",
      };
    case "article":
      return {
        label: "Article & Press",
        tabLabel: "ARTICLES",
        icon: <Newspaper className="w-3.5 h-3.5 text-teal-500 shrink-0" />,
        defaultColor: "teal",
      };
    default:
      return {
        label: type ? type.charAt(0).toUpperCase() + type.slice(1) : "Recognition",
        tabLabel: (type || "ENTRY").toUpperCase(),
        icon: <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />,
        defaultColor: "amber",
      };
  }
}

/**
 * Handcrafted Doodle #1 — The Laurel Medal 🏅
 */
function MedalRibbonDoodle({ className = "", isPhone = false }: { className?: string; isPhone?: boolean }) {
  if (isPhone) {
    return (
      <div className={`relative inline-flex items-center ${className}`} aria-hidden="true">
        <svg
          viewBox="0 0 100 110"
          className="w-8 h-10 drop-shadow-[1.5px_1.5px_0_rgba(0,0,0,0.15)] filter overflow-visible"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M 38 12 L 20 60 L 34 54 L 46 64 L 42 20 Z" fill="#f43f5e" stroke="#000000" className="dark:stroke-white" strokeWidth="2.2" />
          <path d="M 62 12 L 80 60 L 66 54 L 54 64 L 58 20 Z" fill="#3b82f6" stroke="#000000" className="dark:stroke-white" strokeWidth="2.2" />
          <circle cx="50" cy="58" r="24" fill="#fbbf24" stroke="#000000" className="dark:stroke-white" strokeWidth="2.6" />
          <circle cx="50" cy="58" r="18" fill="#fef08a" stroke="#d97706" strokeWidth="1.6" strokeDasharray="3 2" />
          <path
            d="M 50 46 L 53 54 L 61 54 L 55 59 L 57 67 L 50 62 L 43 67 L 45 59 L 39 54 L 47 54 Z"
            fill="#d97706"
            stroke="none"
          />
          <path d="M 78 40 L 82 44 M 82 40 L 78 44" stroke="#f59e0b" strokeWidth="2" />
          <path d="M 18 36 L 22 40 M 22 36 L 18 40" stroke="#10b981" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative inline-flex items-center ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 100 110"
        className="w-16 h-20 sm:w-20 sm:h-24 drop-shadow-[2px_2px_0_rgba(0,0,0,0.15)] filter overflow-visible"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 38 12 L 20 60 L 34 54 L 46 64 L 42 20 Z" fill="#f43f5e" stroke="#000000" className="dark:stroke-white" strokeWidth="2.2" />
        <path d="M 62 12 L 80 60 L 66 54 L 54 64 L 58 20 Z" fill="#3b82f6" stroke="#000000" className="dark:stroke-white" strokeWidth="2.2" />
        <circle cx="50" cy="58" r="24" fill="#fbbf24" stroke="#000000" className="dark:stroke-white" strokeWidth="2.6" />
        <circle cx="50" cy="58" r="18" fill="#fef08a" stroke="#d97706" strokeWidth="1.6" strokeDasharray="3 2" />
        <path
          d="M 50 46 L 53 54 L 61 54 L 55 59 L 57 67 L 50 62 L 43 67 L 45 59 L 39 54 L 47 54 Z"
          fill="#d97706"
          stroke="none"
        />
        <path d="M 78 40 L 82 44 M 82 40 L 78 44" stroke="#f59e0b" strokeWidth="2" />
        <path d="M 18 36 L 22 40 M 22 36 L 18 40" stroke="#10b981" strokeWidth="2" />
      </svg>

      <div
        className="hidden sm:block ml-2 px-3 py-1.5 bg-amber-100 dark:bg-stone-800 border-2 border-black dark:border-white rounded-xl shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#fff] text-xs font-bold rotate-[2deg] animate-doodle-float-reverse transition-all duration-300 hover:rotate-0 hover:scale-105 hover:shadow-[4px_4px_0_#000] dark:hover:shadow-[4px_4px_0_#fff] cursor-default group/sticker"
        style={{ fontFamily: "'Patrick Hand', cursive" }}
      >
        <span className="text-amber-950 dark:text-amber-200 text-sm inline-flex items-center gap-1.5">
          <span>proof of craft</span>
          <span className="inline-block transition-transform duration-300 group-hover/sticker:scale-125 group-hover/sticker:rotate-12 animate-spark-glow">🏅</span>
        </span>
      </div>
    </div>
  )
}

/**
 * Handcrafted Doodle #2 — The Clothesline Clothespin 🧷
 */
function ClothespinGuideDoodle({ className = "" }: { className?: string }) {
  return (
    <div className={`relative inline-flex items-center gap-2 ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 110 50"
        className="w-24 sm:w-28 h-12 overflow-visible animate-doodle-float"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 4 20 Q 55 35 106 20" stroke="#8b5cf6" className="dark:stroke-purple-400" strokeWidth="2.4" strokeDasharray="4 3" />
        <g transform="translate(50, 10)">
          <rect x="-4" y="0" width="8" height="24" rx="2" fill="#facc15" stroke="#000000" className="dark:stroke-white" strokeWidth="2" />
          <circle cx="0" cy="8" r="1.5" fill="#000000" className="dark:fill-white" stroke="none" />
        </g>
        <path d="M 72 32 Q 85 28 95 36" stroke="#06b6d4" strokeWidth="1.8" />
      </svg>
    </div>
  )
}

/**
 * Handcrafted Doodle #3 — Doodle Championship Trophy & Laurel Branches 🏆
 */
function LaurelWreathDoodle({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        className="w-10 h-10 sm:w-12 sm:h-12 overflow-visible drop-shadow-[2px_2px_0_rgba(0,0,0,0.88)] dark:drop-shadow-[2px_2px_0_#f59e0b]"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Subtle mint/gold backing stamp tilt */}
        <rect
          x="10"
          y="10"
          width="44"
          height="44"
          rx="14"
          transform="rotate(-6 32 32)"
          className="fill-[#fef3c7] dark:fill-amber-950/60 stroke-black dark:stroke-amber-400"
          strokeWidth="2.2"
        />

        {/* Emerald Laurel Sprigs (Left & Right) */}
        <path
          d="M 15 41 C 11 33 11 24 16 17"
          className="stroke-emerald-600 dark:stroke-emerald-400"
          strokeWidth="2.1"
        />
        <path
          d="M 14 35 Q 9 33 10 29 Q 14 30 14 35 Z"
          className="fill-emerald-400 dark:fill-emerald-500 stroke-black dark:stroke-emerald-200"
          strokeWidth="1.4"
        />
        <path
          d="M 13 27 Q 9 23 11 19 Q 15 22 13 27 Z"
          className="fill-emerald-400 dark:fill-emerald-500 stroke-black dark:stroke-emerald-200"
          strokeWidth="1.4"
        />
        <path
          d="M 49 41 C 53 33 53 24 48 17"
          className="stroke-emerald-600 dark:stroke-emerald-400"
          strokeWidth="2.1"
        />
        <path
          d="M 50 35 Q 55 33 54 29 Q 50 30 50 35 Z"
          className="fill-emerald-400 dark:fill-emerald-500 stroke-black dark:stroke-emerald-200"
          strokeWidth="1.4"
        />
        <path
          d="M 51 27 Q 55 23 53 19 Q 49 22 51 27 Z"
          className="fill-emerald-400 dark:fill-emerald-500 stroke-black dark:stroke-emerald-200"
          strokeWidth="1.4"
        />

        {/* Trophy Handles */}
        <path
          d="M 22 21 H 17 C 15.5 21 15 23.5 16 26.5 C 17 29.5 20.5 31 23.5 30.5"
          className="stroke-black dark:stroke-white"
          strokeWidth="2.4"
        />
        <path
          d="M 42 21 H 47 C 48.5 21 49 23.5 48 26.5 C 47 29.5 43.5 31 40.5 30.5"
          className="stroke-black dark:stroke-white"
          strokeWidth="2.4"
        />

        {/* Trophy Cup Body */}
        <path
          d="M 22 18 H 42 V 27 C 42 33.5 37.5 37.5 32 37.5 C 26.5 37.5 22 33.5 22 27 Z"
          className="fill-[#fbbf24] dark:fill-amber-400 stroke-black dark:stroke-white"
          strokeWidth="2.4"
        />
        {/* Cup Highlight Stripe */}
        <path
          d="M 26 21.5 V 27 C 26 30 27.5 32 29.5 33"
          className="stroke-[#fef08a] dark:stroke-amber-100"
          strokeWidth="2"
        />

        {/* Stem & Pedestal Base */}
        <path
          d="M 32 37.5 V 44"
          className="stroke-black dark:stroke-white"
          strokeWidth="2.6"
        />
        <rect
          x="23.5"
          y="44"
          width="17"
          height="5"
          rx="2"
          className="fill-[#f59e0b] dark:fill-amber-500 stroke-black dark:stroke-white"
          strokeWidth="2.2"
        />

        {/* Cute Sparkle Accent Top Right */}
        <path
          d="M 52 9 L 53.3 12.2 L 56.5 13.5 L 53.3 14.8 L 52 18 L 50.7 14.8 L 47.5 13.5 L 50.7 12.2 Z"
          className="fill-amber-400 stroke-black dark:stroke-amber-200"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  )
}

export function CertificatesSection({ id = "certificates" }: { id?: string }) {
  const { data: portfolio } = usePortfolio()
  const certsList: Certificate[] = (Array.isArray(portfolio?.certificates)
    ? portfolio.certificates
    : []).filter((c) => c.isVisible !== false)
  const [activeCategory, setActiveCategory] = useState("All")
  const [activeLaurelType, setActiveLaurelType] = useState<string>("all")
  const [expandedLaurels, setExpandedLaurels] = useState<Record<string, boolean>>({})
  const [activeLaurelMobileIdx, setActiveLaurelMobileIdx] = useState(0)
  const laurelTrackRef = React.useRef<HTMLDivElement | null>(null)

  const showLaurelsSection = portfolio?.personal?.showLaurelsSection !== false
  const rawLaurelItems: LaurelItem[] = Array.isArray(portfolio?.laurelItems) ? portfolio.laurelItems : []
  // Surface only items that are not explicitly hidden
  const visibleLaurels = rawLaurelItems.filter((item) => item.isVisible !== false)

  // Dynamically extract all unique entry types present in the user's laurels
  const uniqueLaurelTypes = React.useMemo(() => {
    return Array.from(new Set(visibleLaurels.map((item) => (item.type || "award").toLowerCase().trim()))).filter(Boolean);
  }, [visibleLaurels]);

  const filteredLaurels =
    activeLaurelType === "all"
      ? visibleLaurels
      : visibleLaurels.filter((item) => (item.type || "award").toLowerCase().trim() === activeLaurelType.toLowerCase().trim())

  const dynamicCategoryNames = React.useMemo(() => {
    // Surface only categories that actually contain at least one certificate to avoid empty (0) pills
    const fromCerts = Array.from(
      new Set((certsList || []).map((c) => c.category?.trim()))
    ).filter(Boolean) as string[]

    return fromCerts
  }, [certsList])

  const effectiveCategory =
    activeCategory === "All" || dynamicCategoryNames.includes(activeCategory)
      ? activeCategory
      : "All"

  const categories = React.useMemo(() => {
    const palette = ["indigo", "emerald", "cyan", "amber", "red", "purple", "teal", "orange"]
    return [
      { label: "All", name: "ALL CERTIFICATES", color: "all" },
      ...dynamicCategoryNames.map((name, idx) => ({
        label: name,
        name: name.toUpperCase(),
        color: palette[idx % palette.length],
      })),
    ]
  }, [dynamicCategoryNames])

  const filtered =
    effectiveCategory === "All"
      ? certsList
      : certsList.filter((c) => c.category === effectiveCategory)

  return (
    <section id={id} className="overflow-x-clip py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl xl:max-w-7xl mx-auto space-y-10 sm:space-y-12 scroll-mt-14">
      {/* ── HEADER ── */}
      <div className="pb-6 border-b-2 border-black dark:border-stone-800 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-black dark:text-white font-hero-heading inline-flex items-center gap-2 sm:gap-3 flex-wrap">
              <span>{portfolio?.personal?.certificatesHeading || "Certifications and Laurels"}</span>
              {/* On phone: Cute laurel medal doodle placed directly next to 'LAURELS' */}
              <span className="inline-flex lg:hidden shrink-0 -mt-1 sm:-mt-2">
                <MedalRibbonDoodle isPhone />
              </span>
            </h2>

            <svg
              className="w-48 sm:w-64 h-3 text-amber-500 overflow-visible"
              viewBox="0 0 240 10"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M 2 6 Q 40 1 80 6 Q 120 11 160 5 Q 200 1 238 6"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>

            <p className="text-xs sm:text-sm font-mono text-stone-700 dark:text-stone-300 leading-relaxed">
              {portfolio?.personal?.certificatesSubtitle || "Verified academic achievements, hackathon laurels, and institutional recognitions presented in compact widescreen landscape prints."}
            </p>
          </div>

          {/* On laptop & desktop: keep the right-hand Medal Doodle with speech bubble */}
          <div className="hidden lg:block self-start lg:self-end">
            <MedalRibbonDoodle />
          </div>
        </div>

        {/* ── FILTER PILLS ── */}
        <div className="pt-2 flex flex-wrap items-center gap-2 font-mono text-xs uppercase">
          {categories.map((cat) => {
            const count =
              cat.label === "All"
                ? certsList.length
                : certsList.filter((c) => c.category === cat.label).length

            const isActive = effectiveCategory === cat.label

            let activeStyle = "bg-black text-white shadow-[2.5px_2.5px_0_#f59e0b]"
            if (cat.color === "purple") {
              activeStyle = "bg-purple-600 text-white shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_#fff]"
            } else if (cat.color === "emerald") {
              activeStyle = "bg-emerald-600 text-white shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_#fff]"
            } else if (cat.color === "cyan") {
              activeStyle = "bg-sky-600 text-white shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_#fff]"
            } else if (cat.color === "amber") {
              activeStyle = "bg-amber-400 text-black shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_#fff]"
            } else if (cat.color === "red") {
              activeStyle = "bg-red-800 text-white shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_#fff]"
            } else if (cat.color === "indigo") {
              activeStyle = "bg-indigo-600 text-white shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_#fff]"
            } else if (cat.color === "teal") {
              activeStyle = "bg-teal-600 text-white shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_#fff]"
            } else if (cat.color === "orange") {
              activeStyle = "bg-orange-600 text-white shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_#fff]"
            }

            return (
              <button
                key={cat.label}
                type="button"
                onClick={() => setActiveCategory(cat.label)}
                className={`px-3 py-1 rounded-full border-2 border-black dark:border-white font-black tracking-wider transition-all duration-150 cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? activeStyle
                    : "bg-white text-black dark:bg-stone-900 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 shadow-[1.5px_1.5px_0_#000] dark:shadow-[1.5px_1.5px_0_#666]"
                }`}
              >
                {isActive && <Sparkles className="w-3 h-3 text-amber-300" />}
                <span>{cat.name}</span>
                <span className="text-[10px] opacity-75 font-bold">({count})</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* ── UNIFIED POLAROID BENTO VAULT (Compact & Proportional) ── */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono font-bold text-stone-600 dark:text-stone-400">
          <ClothespinGuideDoodle />
          <span className="text-amber-700 dark:text-amber-300 font-black">
            {filtered.length} {filtered.length === 1 ? "CREDENTIAL" : "CREDENTIALS"} IN UNIFIED VAULT
          </span>
        </div>

        <PolaroidCertificateCarousel certificates={filtered} />
      </div>

      {/* ── LAURELS SUBSECTION (Strictly managed via Admin Console) ── */}
      {showLaurelsSection && (
        <div className="pt-8 sm:pt-14 border-t-2 border-dashed border-black/30 dark:border-stone-800 space-y-6">
          <div className="flex flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b-2 border-black/15 dark:border-white/10">
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="sketch-stamp font-black text-xs sm:text-sm">
                  {portfolio?.personal?.laurelsTitle || "LAURELS"}
                </span>
                <span className="font-mono text-xs font-bold text-stone-500 dark:text-stone-400">
                  {portfolio?.personal?.laurelsBadgeText || "[HONORS & ACCOLADES]"}
                </span>
              </div>
              <p className="text-xs font-mono text-stone-600 dark:text-stone-400">
                {portfolio?.personal?.laurelsSubtitle || "Academic accolades, hackathon triumphs, research publications & technical literature."}
              </p>
            </div>
            <LaurelWreathDoodle className="mt-0.5 sm:mt-0" />
          </div>

          {visibleLaurels.length === 0 ? (
            <div className="p-10 sm:p-14 text-center rounded-[24px] bg-white/60 dark:bg-stone-900/40 border-2 border-dashed border-stone-300 dark:border-stone-700 font-mono space-y-3">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-amber-100 dark:bg-amber-950/60 border-2 border-black dark:border-amber-400 flex items-center justify-center shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_#fbbf24]">
                <Trophy className="w-6 h-6 text-amber-700 dark:text-amber-300" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-black uppercase text-stone-900 dark:text-stone-100">
                  No Laurels Published Yet
                </h4>
                <p className="text-xs text-stone-500 dark:text-stone-400 max-w-md mx-auto">
                  Accolades, research preprints, and books added through the Socius Admin Console will appear here automatically.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Type Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase">
              <button
                type="button"
                onClick={() => setActiveLaurelType("all")}
                className={`px-3 py-1 rounded-full border-2 border-black dark:border-stone-600 font-black tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeLaurelType === "all"
                    ? "bg-black text-white dark:bg-amber-400 dark:text-black dark:border-amber-400 shadow-[2px_2px_0_#f59e0b] dark:shadow-[2px_2px_0_#fbbf24]"
                    : "bg-white text-black dark:bg-[#141522] dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-[#1c1e30] dark:hover:border-stone-500 shadow-[1.5px_1.5px_0_#000] dark:shadow-[1.5px_1.5px_0_rgba(255,255,255,0.15)]"
                }`}
              >
                <span>ALL ({visibleLaurels.length})</span>
              </button>

              {uniqueLaurelTypes.map((t) => {
                const count = visibleLaurels.filter((item) => (item.type || "award").toLowerCase().trim() === t).length;
                const meta = getLaurelTypeMeta(t);
                const isSelected = activeLaurelType.toLowerCase().trim() === t;

                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setActiveLaurelType(t)}
                    className={`px-3 py-1 rounded-full border-2 border-black dark:border-stone-400 font-black tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                      isSelected
                        ? "bg-black text-white dark:bg-amber-400 dark:text-black dark:border-amber-400 shadow-[2px_2px_0_#f59e0b] dark:shadow-[2px_2px_0_#fbbf24]"
                        : "bg-white text-black dark:bg-[#141522] dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-[#1c1e30] dark:hover:border-stone-500 shadow-[1.5px_1.5px_0_#000]"
                    }`}
                  >
                    {meta.icon}
                    <span>{meta.tabLabel} ({count})</span>
                  </button>
                );
              })}
            </div>

            {/* Responsive Honors Rack: Horizontal Swipe on Phone, Balanced Grid on Laptop */}
            {filteredLaurels.length === 0 ? (
              <div className="p-8 sm:p-12 text-center rounded-2xl bg-white/60 dark:bg-stone-900/40 border-2 border-dashed border-stone-300 dark:border-stone-700 font-mono space-y-1.5">
                <p className="text-stone-800 dark:text-stone-200 font-bold text-sm">No items published in this category yet</p>
                <p className="text-stone-500 text-xs">Switch filters or add new awards, research papers, and books via the Socius Admin Console.</p>
              </div>
            ) : (
              <div className="space-y-3">
                <div
                  ref={laurelTrackRef}
                  onScroll={() => {
                    const el = laurelTrackRef.current;
                    if (!el || filteredLaurels.length <= 1) return;
                    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
                    const ratio = Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
                    setActiveLaurelMobileIdx(Math.round(ratio * (filteredLaurels.length - 1)));
                  }}
                  className={`flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-4 px-4 -mx-4 pb-3 pt-2.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:overflow-visible md:px-0 md:mx-0 md:pb-0 md:grid md:gap-5 items-stretch ${
                    filteredLaurels.length === 1
                      ? "md:grid-cols-1 md:max-w-2xl"
                      : filteredLaurels.length === 2
                        ? "md:grid-cols-2"
                        : "md:grid-cols-2 xl:grid-cols-3"
                  }`}
                >
                  {filteredLaurels.map((item, idx) => {
                    const meta = getLaurelTypeMeta(item.type || "award");

                    const defaultTheme = {
                      border: "border-black dark:border-amber-400/90",
                      shadow: "shadow-[4px_4px_0_#f59e0b] dark:shadow-[4px_4px_0_#fbbf24,0_0_24px_rgba(251,191,36,0.18)]",
                      cardBg: "bg-[#fffdf8] dark:bg-gradient-to-br dark:from-[#1d170a]/90 dark:via-[#13141f]/90 dark:to-[#080911]/95",
                      badge: "bg-amber-100 text-amber-950 border-amber-400 dark:bg-amber-950/80 dark:text-amber-200 dark:border-amber-500/60",
                      washi: "bg-amber-300/85 dark:bg-amber-400/40",
                      strip: "bg-gradient-to-r from-amber-300 via-yellow-400 to-orange-400",
                      medal: "bg-amber-200/90 text-amber-950 border-black/30 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-400/40",
                      icon: meta.icon,
                      label: meta.label,
                      btn: "bg-amber-400 hover:bg-amber-300 text-black border-2 border-black dark:border-amber-300 dark:shadow-[2px_2px_0_#fbbf24]",
                    };

                    const customColorKey = (item.color || "").toLowerCase().trim();
                    const colorOverrideMap: Record<string, Partial<typeof defaultTheme>> = {
                      amber: {
                        border: "border-black dark:border-amber-400/90",
                        shadow: "shadow-[4px_4px_0_#f59e0b] dark:shadow-[4px_4px_0_#fbbf24,0_0_24px_rgba(251,191,36,0.18)]",
                        badge: "bg-amber-100 text-amber-950 border-amber-400 dark:bg-amber-950/80 dark:text-amber-200 dark:border-amber-500/60",
                        washi: "bg-amber-300/85 dark:bg-amber-400/40",
                        strip: "bg-gradient-to-r from-amber-300 via-yellow-400 to-orange-400",
                        medal: "bg-amber-200/90 text-amber-950 border-black/30 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-400/40",
                        btn: "bg-amber-400 hover:bg-amber-300 text-black border-2 border-black dark:border-amber-300 dark:shadow-[2px_2px_0_#fbbf24]",
                      },
                      emerald: {
                        border: "border-black dark:border-emerald-400/90",
                        shadow: "shadow-[4px_4px_0_#10b981] dark:shadow-[4px_4px_0_#34d399,0_0_24px_rgba(16,185,129,0.18)]",
                        badge: "bg-emerald-100 text-emerald-950 border-emerald-400 dark:bg-emerald-950/80 dark:text-emerald-200 dark:border-emerald-500/60",
                        washi: "bg-emerald-300/85 dark:bg-emerald-400/40",
                        strip: "bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400",
                        medal: "bg-emerald-200/90 text-emerald-950 border-black/30 dark:bg-emerald-500/20 dark:text-emerald-200 dark:border-emerald-400/40",
                        btn: "bg-emerald-600 hover:bg-emerald-500 text-white border-2 border-black dark:border-emerald-300 dark:shadow-[2px_2px_0_#34d399]",
                      },
                      indigo: {
                        border: "border-black dark:border-indigo-400/90",
                        shadow: "shadow-[4px_4px_0_#6366f1] dark:shadow-[4px_4px_0_#818cf8,0_0_24px_rgba(129,140,248,0.2)]",
                        badge: "bg-indigo-100 text-indigo-950 border-indigo-400 dark:bg-indigo-950/80 dark:text-indigo-200 dark:border-indigo-500/60",
                        washi: "bg-indigo-300/85 dark:bg-indigo-400/40",
                        strip: "bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400",
                        medal: "bg-indigo-200/90 text-indigo-950 border-black/30 dark:bg-indigo-500/20 dark:text-indigo-200 dark:border-indigo-400/40",
                        btn: "bg-indigo-600 hover:bg-indigo-500 text-white border-2 border-black dark:border-indigo-300 dark:shadow-[2px_2px_0_#818cf8]",
                      },
                      cyan: {
                        border: "border-black dark:border-cyan-400/90",
                        shadow: "shadow-[4px_4px_0_#06b6d4] dark:shadow-[4px_4px_0_#38bdf8,0_0_24px_rgba(6,182,212,0.2)]",
                        badge: "bg-cyan-100 text-cyan-950 border-cyan-400 dark:bg-cyan-950/80 dark:text-cyan-200 dark:border-cyan-500/60",
                        washi: "bg-cyan-300/85 dark:bg-cyan-400/40",
                        strip: "bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-400",
                        medal: "bg-cyan-200/90 text-cyan-950 border-black/30 dark:bg-cyan-500/20 dark:text-cyan-200 dark:border-cyan-400/40",
                        btn: "bg-sky-600 hover:bg-sky-500 text-white border-2 border-black dark:border-cyan-300 dark:shadow-[2px_2px_0_#38bdf8]",
                      },
                      rose: {
                        border: "border-black dark:border-rose-400/90",
                        shadow: "shadow-[4px_4px_0_#f43f5e] dark:shadow-[4px_4px_0_#fb7185,0_0_24px_rgba(251,113,133,0.2)]",
                        badge: "bg-rose-100 text-rose-950 border-rose-400 dark:bg-rose-950/80 dark:text-rose-200 dark:border-rose-500/60",
                        washi: "bg-rose-300/85 dark:bg-rose-400/40",
                        strip: "bg-gradient-to-r from-rose-400 via-pink-400 to-orange-400",
                        medal: "bg-rose-200/90 text-rose-950 border-black/30 dark:bg-rose-500/20 dark:text-rose-200 dark:border-rose-400/40",
                        btn: "bg-rose-600 hover:bg-rose-500 text-white border-2 border-black dark:border-rose-300 dark:shadow-[2px_2px_0_#fb7185]",
                      },
                      purple: {
                        border: "border-black dark:border-purple-400/90",
                        shadow: "shadow-[4px_4px_0_#8b5cf6] dark:shadow-[4px_4px_0_#c084fc,0_0_24px_rgba(139,92,246,0.2)]",
                        badge: "bg-purple-100 text-purple-950 border-purple-400 dark:bg-purple-950/70 dark:text-purple-200 dark:border-purple-500/60",
                        washi: "bg-purple-300/85 dark:bg-purple-400/40",
                        strip: "bg-gradient-to-r from-purple-400 via-fuchsia-400 to-indigo-400",
                        medal: "bg-purple-200/90 text-purple-950 border-black/30 dark:bg-purple-500/20 dark:text-purple-200 dark:border-purple-400/40",
                        btn: "bg-purple-600 hover:bg-purple-500 text-white border-2 border-black dark:border-purple-300 dark:shadow-[2px_2px_0_#c084fc]",
                      },
                      orange: {
                        border: "border-black dark:border-orange-400/90",
                        shadow: "shadow-[4px_4px_0_#f97316] dark:shadow-[4px_4px_0_#fb923c,0_0_24px_rgba(249,115,22,0.2)]",
                        badge: "bg-orange-100 text-orange-950 border-orange-400 dark:bg-orange-950/80 dark:text-orange-200 dark:border-orange-500/60",
                        washi: "bg-orange-300/85 dark:bg-orange-400/40",
                        strip: "bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400",
                        medal: "bg-orange-200/90 text-orange-950 border-black/30 dark:bg-orange-500/20 dark:text-orange-200 dark:border-orange-400/40",
                        btn: "bg-orange-600 hover:bg-orange-500 text-white border-2 border-black dark:border-orange-300 dark:shadow-[2px_2px_0_#fb923c]",
                      },
                      teal: {
                        border: "border-black dark:border-teal-400/90",
                        shadow: "shadow-[4px_4px_0_#14b8a6] dark:shadow-[4px_4px_0_#2dd4bf,0_0_24px_rgba(20,184,166,0.2)]",
                        badge: "bg-teal-100 text-teal-950 border-teal-400 dark:bg-teal-950/80 dark:text-teal-200 dark:border-teal-500/60",
                        washi: "bg-teal-300/85 dark:bg-teal-400/40",
                        strip: "bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400",
                        medal: "bg-teal-200/90 text-teal-950 border-black/30 dark:bg-teal-500/20 dark:text-teal-200 dark:border-teal-400/40",
                        btn: "bg-teal-600 hover:bg-teal-500 text-white border-2 border-black dark:border-teal-300 dark:shadow-[2px_2px_0_#2dd4bf]",
                      },
                    };

                    const theme = {
                      ...defaultTheme,
                      ...(colorOverrideMap[customColorKey] || {}),
                    };

                    const isExpanded = Boolean(expandedLaurels[item.id]);
                    const hasLongDesc = Boolean(item.description && item.description.length > 130);
                    const indexLabel = String(idx + 1).padStart(2, "0");

                    return (
                      <article
                        key={item.id}
                        className={`relative rounded-[24px] ${theme.cardBg} border-2 ${theme.border} ${theme.shadow} flex flex-col justify-between overflow-visible transition-all duration-200 hover:-translate-y-1 snap-center shrink-0 md:shrink md:w-auto md:max-w-none ${
                          filteredLaurels.length === 1
                            ? "w-full"
                            : "w-[86vw] max-w-[350px]"
                        }`}
                      >
                        {/* Washi tape sticker */}
                        <div
                          className={`absolute -top-2.5 right-6 z-20 w-14 h-3.5 ${theme.washi} border border-black/35 rotate-2 rounded-xs pointer-events-none shadow-xs`}
                          aria-hidden="true"
                        />

                        {/* Inner Clipped Content Wrapper */}
                        <div className="flex flex-col justify-between flex-1 rounded-[22px] overflow-hidden">
                          {/* Top Chromatic Trophy Strip */}
                          <div className={`h-1.5 w-full border-b border-black/15 dark:border-white/15 ${theme.strip}`} aria-hidden="true" />

                          <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                            <div className="space-y-3">
                              {/* Top Meta Header */}
                              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-dashed border-stone-300 dark:border-stone-800">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="font-mono text-[10px] font-black text-stone-400 dark:text-stone-500">
                                    #{indexLabel}
                                  </span>
                                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black uppercase border ${theme.badge}`}>
                                    {theme.icon}
                                    <span>{theme.label}</span>
                                  </span>
                                </div>

                                <div className="flex items-center gap-1.5 font-mono text-[10px] text-stone-600 dark:text-stone-300 font-bold">
                                  {item.date && <span>{item.date}</span>}
                                  {item.badge && (
                                    <span className="px-2 py-0.5 rounded-md bg-stone-100 dark:bg-[#1a1b2b] text-stone-800 dark:text-stone-200 border border-black/15 dark:border-white/15">
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                              </div>

                              {/* Title + Highlighted Placement/Award Pill */}
                              <div className="space-y-2">
                                <h4 className="font-['Space_Grotesk'] font-black text-base sm:text-[18px] text-stone-950 dark:text-white leading-snug">
                                  {item.title}
                                </h4>

                                {item.roleOrAward && (
                                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg border font-mono text-[11px] font-black shadow-[1.5px_1.5px_0_rgba(0,0,0,0.18)] ${theme.medal}`}>
                                    <span>✦</span>
                                    <span>{item.roleOrAward}</span>
                                  </span>
                                )}
                              </div>

                              {/* Expandable Narrative Description */}
                              {item.description && (
                                <div className="space-y-1.5 pt-0.5">
                                  <p
                                    className={`font-mono text-xs text-stone-700 dark:text-stone-300 leading-relaxed ${
                                      isExpanded ? "" : "line-clamp-3"
                                    }`}
                                  >
                                    {item.description}
                                  </p>
                                  {hasLongDesc && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setExpandedLaurels((prev) => ({
                                          ...prev,
                                          [item.id]: !isExpanded,
                                        }))
                                      }
                                      className="font-mono text-[10.5px] font-black text-stone-900 dark:text-amber-300 underline decoration-dotted underline-offset-4 hover:opacity-75 cursor-pointer"
                                    >
                                      {isExpanded ? "Show less ↑" : "Read full note ↓"}
                                    </button>
                                  )}
                                </div>
                              )}
                            </div>

                            {/* Bottom Issuer Bar + Optional Action CTA */}
                            <div className="pt-3 border-t border-black/10 dark:border-white/10 space-y-2.5">
                              {item.issuerOrPublisher && (
                                <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-stone-700 dark:text-stone-300">
                                  <Bookmark className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                                  <span className="truncate">{item.issuerOrPublisher}</span>
                                </div>
                              )}

                              {item.link && (
                                <a
                                  href={item.link}
                                  target="_blank"
                                  rel="noreferrer"
                                  className={`w-full py-2 px-3 rounded-xl font-mono text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-[2px_2px_0_#000] transition-all cursor-pointer ${theme.btn}`}
                                >
                                  <span>
                                    {item.type === "award"
                                      ? "View Award Credential"
                                      : item.type === "paper"
                                        ? "Read Research Paper"
                                        : item.type === "book"
                                          ? "View Publication / Book"
                                          : `Explore ${meta.label}`}
                                  </span>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>

                {/* Mobile Swipe Indicators */}
                {filteredLaurels.length > 1 && (
                  <div className="flex md:hidden items-center justify-between gap-2 px-1 font-mono text-[10px] text-stone-500 dark:text-stone-400">
                    <div className="flex items-center gap-1.5">
                      {filteredLaurels.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          aria-label={`View honor ${idx + 1}`}
                          onClick={() => {
                            const el = laurelTrackRef.current;
                            if (!el) return;
                            const targetLeft =
                              ((el.scrollWidth - el.clientWidth) * idx) /
                              Math.max(1, filteredLaurels.length - 1);
                            el.scrollTo({ left: targetLeft, behavior: "smooth" });
                          }}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            idx === activeLaurelMobileIdx
                              ? "w-5 bg-black dark:bg-white"
                              : "w-1.5 bg-black/20 dark:bg-white/25"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-bold uppercase tracking-wider">← swipe honors →</span>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    )}
  </section>
  )
}
