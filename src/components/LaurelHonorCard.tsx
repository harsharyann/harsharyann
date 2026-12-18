"use client"

import * as React from "react"
import { LaurelItem } from "@/data/portfolioData"
import {
  ArrowUpRight,
  Award,
  Bookmark,
  BookOpen,
  FileText,
  GraduationCap,
  Lightbulb,
  Mic,
  Newspaper,
  Rocket,
  Sparkles,
  Trophy,
} from "lucide-react"

interface RankVisual {
  label: string
  sublabel: string
  isPodium: boolean
  tier: "gold" | "silver" | "bronze" | "rank" | "paper" | "book" | "patent" | "hack" | "talk" | "fellowship" | "academic"
  accent: string
  accentDark: string
  ribbonBg: string
  ribbonFg: string
  surfaceLight: string
  surfaceDark: string
  shadowLight: string
  shadowDark: string
  ringBg: string
  wreathColor: string
}

function parseLaurelVisual(item: LaurelItem): RankVisual {
  const hay = `${item.roleOrAward || ""} ${item.title || ""} ${item.badge || ""}`.toLowerCase()
  const type = (item.type || "award").toLowerCase().trim()

  // Extract AIR / Rank / Ordinal if present
  const airMatch = hay.match(/\bair[\s-]*#?(\d+)\b/)
  const rankNumMatch = hay.match(/\brank[\s-]*#?(\d+)\b/)
  const ordinalMatch = hay.match(/\b(1st|2nd|3rd|\d+th)\b/)
  const isWinner = /\b(winner|champion|gold\s*medal|first\s*place|first\s*position)\b/.test(hay)
  const isRunnerUp = /\b(runner[\s-]*up|silver\s*medal|second\s*place|second\s*position)\b/.test(hay)
  const isThird = /\b(bronze\s*medal|third\s*place|third\s*position)\b/.test(hay)

  const GOLD: RankVisual = {
    label: "1ST",
    sublabel: "GOLD",
    isPodium: true,
    tier: "gold",
    accent: "#d97706",
    accentDark: "#fbbf24",
    ribbonBg: "#f59e0b",
    ribbonFg: "#0a0a0a",
    surfaceLight: "linear-gradient(155deg, #fffbeb 0%, #fef3c7 48%, #ffffff 100%)",
    surfaceDark: "linear-gradient(155deg, #241b07 0%, #15141c 55%, #0f1018 100%)",
    shadowLight: "5px 5px 0 #d97706",
    shadowDark: "5px 5px 0 #fbbf24",
    ringBg: "#fef08a",
    wreathColor: "#b45309",
  }

  const SILVER: RankVisual = {
    label: "2ND",
    sublabel: "SILVER",
    isPodium: true,
    tier: "silver",
    accent: "#475569",
    accentDark: "#cbd5e1",
    ribbonBg: "#64748b",
    ribbonFg: "#ffffff",
    surfaceLight: "linear-gradient(155deg, #f8fafc 0%, #e2e8f0 50%, #ffffff 100%)",
    surfaceDark: "linear-gradient(155deg, #1e2430 0%, #14161f 55%, #0f1018 100%)",
    shadowLight: "5px 5px 0 #334155",
    shadowDark: "5px 5px 0 #94a3b8",
    ringBg: "#e2e8f0",
    wreathColor: "#475569",
  }

  const BRONZE: RankVisual = {
    label: "3RD",
    sublabel: "BRONZE",
    isPodium: true,
    tier: "bronze",
    accent: "#b45309",
    accentDark: "#fb923c",
    ribbonBg: "#c2410c",
    ribbonFg: "#ffffff",
    surfaceLight: "linear-gradient(155deg, #fff7ed 0%, #ffedd5 50%, #ffffff 100%)",
    surfaceDark: "linear-gradient(155deg, #26150a 0%, #15131c 55%, #0f1018 100%)",
    shadowLight: "5px 5px 0 #9a3412",
    shadowDark: "5px 5px 0 #fb923c",
    ringBg: "#fed7aa",
    wreathColor: "#c2410c",
  }

  if (airMatch) {
    const n = airMatch[1]
    if (n === "1") return { ...GOLD, label: "AIR 1", sublabel: "NATIONAL" }
    if (n === "2") return { ...SILVER, label: "AIR 2", sublabel: "NATIONAL" }
    if (n === "3") return { ...BRONZE, label: "AIR 3", sublabel: "NATIONAL" }
    return {
      ...GOLD,
      tier: "rank",
      label: `AIR ${n}`,
      sublabel: "RANK",
      accent: "#4f46e5",
      accentDark: "#818cf8",
      ribbonBg: "#4f46e5",
      ribbonFg: "#ffffff",
      surfaceLight: "linear-gradient(155deg, #eef2ff 0%, #e0e7ff 48%, #ffffff 100%)",
      surfaceDark: "linear-gradient(155deg, #171834 0%, #12131c 55%, #0f1018 100%)",
      shadowLight: "5px 5px 0 #4338ca",
      shadowDark: "5px 5px 0 #818cf8",
      ringBg: "#e0e7ff",
      wreathColor: "#4f46e5",
    }
  }

  if (rankNumMatch) {
    const n = rankNumMatch[1]
    if (n === "1") return { ...GOLD, label: "#1", sublabel: "RANK" }
    if (n === "2") return { ...SILVER, label: "#2", sublabel: "RANK" }
    if (n === "3") return { ...BRONZE, label: "#3", sublabel: "RANK" }
    return {
      ...GOLD,
      tier: "rank",
      label: `#${n}`,
      sublabel: "RANK",
      accent: "#0284c7",
      accentDark: "#38bdf8",
      ribbonBg: "#0284c7",
      ribbonFg: "#ffffff",
      surfaceLight: "linear-gradient(155deg, #f0f9ff 0%, #e0f2fe 48%, #ffffff 100%)",
      surfaceDark: "linear-gradient(155deg, #0c2130 0%, #12131c 55%, #0f1018 100%)",
      shadowLight: "5px 5px 0 #0369a1",
      shadowDark: "5px 5px 0 #38bdf8",
      ringBg: "#bae6fd",
      wreathColor: "#0284c7",
    }
  }

  if (isWinner || ordinalMatch?.[1] === "1st") return GOLD
  if (isRunnerUp || ordinalMatch?.[1] === "2nd") return SILVER
  if (isThird || ordinalMatch?.[1] === "3rd") return BRONZE
  if (ordinalMatch) {
    return {
      ...GOLD,
      tier: "rank",
      label: ordinalMatch[1].toUpperCase(),
      sublabel: "PLACE",
      accent: "#7c3aed",
      accentDark: "#a78bfa",
      ribbonBg: "#7c3aed",
      ribbonFg: "#ffffff",
      surfaceLight: "linear-gradient(155deg, #f5f3ff 0%, #ede9fe 48%, #ffffff 100%)",
      surfaceDark: "linear-gradient(155deg, #1d1433 0%, #12131c 55%, #0f1018 100%)",
      shadowLight: "5px 5px 0 #6d28d9",
      shadowDark: "5px 5px 0 #a78bfa",
      ringBg: "#ddd6fe",
      wreathColor: "#7c3aed",
    }
  }

  if (type === "paper") {
    return {
      label: "PAPER",
      sublabel: "RESEARCH",
      isPodium: false,
      tier: "paper",
      accent: "#4f46e5",
      accentDark: "#818cf8",
      ribbonBg: "#4f46e5",
      ribbonFg: "#ffffff",
      surfaceLight: "linear-gradient(155deg, #eef2ff 0%, #f5f3ff 50%, #ffffff 100%)",
      surfaceDark: "linear-gradient(155deg, #161830 0%, #12131c 55%, #0f1018 100%)",
      shadowLight: "5px 5px 0 #4338ca",
      shadowDark: "5px 5px 0 #818cf8",
      ringBg: "#e0e7ff",
      wreathColor: "#4f46e5",
    }
  }
  if (type === "book") {
    return {
      label: "BOOK",
      sublabel: "PUBLISHED",
      isPodium: false,
      tier: "book",
      accent: "#e11d48",
      accentDark: "#fb7185",
      ribbonBg: "#e11d48",
      ribbonFg: "#ffffff",
      surfaceLight: "linear-gradient(155deg, #fff1f2 0%, #ffe4e6 50%, #ffffff 100%)",
      surfaceDark: "linear-gradient(155deg, #2b1119 0%, #15131c 55%, #0f1018 100%)",
      shadowLight: "5px 5px 0 #be123c",
      shadowDark: "5px 5px 0 #fb7185",
      ringBg: "#fecdd3",
      wreathColor: "#e11d48",
    }
  }
  if (type === "patent") {
    return {
      label: "PATENT",
      sublabel: "IP GRANT",
      isPodium: false,
      tier: "patent",
      accent: "#ca8a04",
      accentDark: "#facc15",
      ribbonBg: "#eab308",
      ribbonFg: "#0a0a0a",
      surfaceLight: "linear-gradient(155deg, #fefce8 0%, #fef08a 45%, #ffffff 100%)",
      surfaceDark: "linear-gradient(155deg, #262006 0%, #15141c 55%, #0f1018 100%)",
      shadowLight: "5px 5px 0 #a16207",
      shadowDark: "5px 5px 0 #facc15",
      ringBg: "#fef08a",
      wreathColor: "#ca8a04",
    }
  }
  if (type === "hackathon") {
    return {
      label: "HACK",
      sublabel: "TRIUMPH",
      isPodium: false,
      tier: "hack",
      accent: "#0284c7",
      accentDark: "#38bdf8",
      ribbonBg: "#0284c7",
      ribbonFg: "#ffffff",
      surfaceLight: "linear-gradient(155deg, #f0f9ff 0%, #e0f2fe 50%, #ffffff 100%)",
      surfaceDark: "linear-gradient(155deg, #0b202e 0%, #12131c 55%, #0f1018 100%)",
      shadowLight: "5px 5px 0 #0369a1",
      shadowDark: "5px 5px 0 #38bdf8",
      ringBg: "#bae6fd",
      wreathColor: "#0284c7",
    }
  }
  if (type === "talk") {
    return {
      label: "TALK",
      sublabel: "KEYNOTE",
      isPodium: false,
      tier: "talk",
      accent: "#9333ea",
      accentDark: "#c084fc",
      ribbonBg: "#9333ea",
      ribbonFg: "#ffffff",
      surfaceLight: "linear-gradient(155deg, #faf5ff 0%, #f3e8ff 50%, #ffffff 100%)",
      surfaceDark: "linear-gradient(155deg, #211233 0%, #14131c 55%, #0f1018 100%)",
      shadowLight: "5px 5px 0 #7e22ce",
      shadowDark: "5px 5px 0 #c084fc",
      ringBg: "#e9d5ff",
      wreathColor: "#9333ea",
    }
  }
  if (type === "fellowship") {
    return {
      label: "GRANT",
      sublabel: "FELLOW",
      isPodium: false,
      tier: "fellowship",
      accent: "#059669",
      accentDark: "#34d399",
      ribbonBg: "#059669",
      ribbonFg: "#ffffff",
      surfaceLight: "linear-gradient(155deg, #ecfdf5 0%, #d1fae5 50%, #ffffff 100%)",
      surfaceDark: "linear-gradient(155deg, #09241a 0%, #12131c 55%, #0f1018 100%)",
      shadowLight: "5px 5px 0 #047857",
      shadowDark: "5px 5px 0 #34d399",
      ringBg: "#a7f3d0",
      wreathColor: "#059669",
    }
  }

  return {
    label: "HONOR",
    sublabel: "LAUREL",
    isPodium: false,
    tier: "academic",
    accent: "#059669",
    accentDark: "#34d399",
    ribbonBg: "#059669",
    ribbonFg: "#ffffff",
    surfaceLight: "linear-gradient(155deg, #ecfdf5 0%, #fefce8 55%, #ffffff 100%)",
    surfaceDark: "linear-gradient(155deg, #0e211b 0%, #14141d 55%, #0f1018 100%)",
    shadowLight: "5px 5px 0 #000000",
    shadowDark: "5px 5px 0 #34d399",
    ringBg: "#d1fae5",
    wreathColor: "#059669",
  }
}

/**
 * Hand-drawn Laurel Wreath Emblem wrapping a rank badge or category icon!
 */
function LaurelCrest({
  visual,
  type,
}: {
  visual: RankVisual
  type: string
}) {
  const showBigText = visual.isPodium || visual.tier === "rank"
  const norm = (type || "").toLowerCase().trim()

  const icon = (() => {
    if (norm === "paper") return <FileText className="w-6 h-6" />
    if (norm === "book") return <BookOpen className="w-6 h-6" />
    if (norm === "patent") return <Lightbulb className="w-6 h-6" />
    if (norm === "talk") return <Mic className="w-6 h-6" />
    if (norm === "hackathon") return <Rocket className="w-6 h-6" />
    if (norm === "fellowship") return <GraduationCap className="w-6 h-6" />
    if (norm === "article") return <Newspaper className="w-6 h-6" />
    return <Trophy className="w-6 h-6" />
  })()

  return (
    <div className="relative inline-flex items-center justify-center w-[112px] h-[84px] shrink-0 select-none" aria-hidden="true">
      {/* Hand-drawn symmetric laurel branches */}
      <svg
        viewBox="0 0 120 90"
        className="absolute inset-0 w-full h-full overflow-visible transition-transform duration-300 group-hover/plaque:scale-105"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Left stem */}
        <path
          d="M 38 74 C 14 60 12 30 30 12"
          stroke={visual.wreathColor}
          className="dark:opacity-90"
          strokeWidth="2.6"
        />
        {/* Left leaves */}
        <path d="M 27 65 Q 14 65 12 56 Q 23 55 27 65 Z" fill={visual.wreathColor} stroke="#000" strokeWidth="1.4" />
        <path d="M 19 52 Q 7 49 8 39 Q 19 41 19 52 Z" fill={visual.wreathColor} stroke="#000" strokeWidth="1.4" />
        <path d="M 17 38 Q 7 32 10 22 Q 20 27 17 38 Z" fill={visual.wreathColor} stroke="#000" strokeWidth="1.4" />
        <path d="M 22 24 Q 16 15 23 8 Q 29 17 22 24 Z" fill={visual.wreathColor} stroke="#000" strokeWidth="1.4" />

        {/* Right stem */}
        <path
          d="M 82 74 C 106 60 108 30 90 12"
          stroke={visual.wreathColor}
          className="dark:opacity-90"
          strokeWidth="2.6"
        />
        {/* Right leaves */}
        <path d="M 93 65 Q 106 65 108 56 Q 97 55 93 65 Z" fill={visual.wreathColor} stroke="#000" strokeWidth="1.4" />
        <path d="M 101 52 Q 113 49 112 39 Q 101 41 101 52 Z" fill={visual.wreathColor} stroke="#000" strokeWidth="1.4" />
        <path d="M 103 38 Q 113 32 110 22 Q 100 27 103 38 Z" fill={visual.wreathColor} stroke="#000" strokeWidth="1.4" />
        <path d="M 98 24 Q 104 15 97 8 Q 91 17 98 24 Z" fill={visual.wreathColor} stroke="#000" strokeWidth="1.4" />

        {/* Tiny top sparkle star */}
        <path
          d="M 60 2 L 62 7 L 67 9 L 62 11 L 60 16 L 58 11 L 53 9 L 58 7 Z"
          fill="#fbbf24"
          stroke="#000"
          strokeWidth="1.2"
        />
      </svg>

      {/* Center Medallion */}
      <div
        className="relative z-10 w-[56px] h-[56px] rounded-full border-2 border-black dark:border-white flex flex-col items-center justify-center leading-none shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_rgba(255,255,255,0.65)] transition-transform duration-300 group-hover/plaque:rotate-[-4deg] group-hover/plaque:scale-105"
        style={{ backgroundColor: visual.ringBg, color: "#0a0a0a" }}
      >
        {showBigText ? (
          <>
            <span
              className={`font-black tracking-[-0.04em] ${
                visual.label.length > 3 ? "text-[13px]" : "text-[18px]"
              }`}
            >
              {visual.label}
            </span>
            <span className="font-mono text-[6.5px] font-black uppercase tracking-[0.12em] opacity-75 mt-0.5">
              {visual.sublabel}
            </span>
          </>
        ) : (
          <div style={{ color: visual.accent }}>{icon}</div>
        )}
      </div>
    </div>
  )
}

export interface LaurelHonorCardProps {
  item: LaurelItem
  index: number
  isExpanded: boolean
  onToggleExpand: () => void
  forceDark?: boolean
  className?: string
}

export function LaurelHonorCard({
  item,
  index,
  isExpanded,
  onToggleExpand,
  forceDark,
  className = "",
}: LaurelHonorCardProps) {
  const [isDark, setIsDark] = React.useState(false)

  React.useEffect(() => {
    if (forceDark !== undefined || typeof document === "undefined") return
    const root = document.documentElement
    const update = () => setIsDark(root.classList.contains("dark"))
    update()
    const mo = new MutationObserver(update)
    mo.observe(root, { attributes: true, attributeFilter: ["class"] })
    return () => mo.disconnect()
  }, [forceDark])

  const dark = forceDark !== undefined ? forceDark : isDark
  const visual = parseLaurelVisual(item)
  const hasLongDesc = Boolean(item.description && item.description.length > 130)
  const num = String(index + 1).padStart(2, "0")
  const typeLabel = item.type
    ? item.type.charAt(0).toUpperCase() + item.type.slice(1)
    : "Honor"

  return (
    <article
      className={`group/plaque relative h-full rounded-[26px] border-2 p-5 sm:p-6 flex flex-col justify-between gap-4 overflow-hidden transition-all duration-200 hover:-translate-y-1 ${
        dark ? "border-white/85 text-white" : "border-black text-black"
      } ${className}`}
      style={{
        background: dark ? visual.surfaceDark : visual.surfaceLight,
        boxShadow: dark ? visual.shadowDark : visual.shadowLight,
      }}
    >
      {/* Subtle diagonal trophy glint stripe */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full opacity-25 blur-2xl"
        style={{ backgroundColor: visual.ribbonBg }}
      />

      {/* Top Medal Ribbon Corner Tag */}
      <div className="relative z-10 flex flex-col gap-4">
        {/* Header Row: Year + Type Pill + Index */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            {item.date && (
              <span
                className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-black border-[1.5px] ${
                  dark
                    ? "bg-white/10 border-white/40 text-white"
                    : "bg-white border-black text-black shadow-[1.5px_1.5px_0_#000]"
                }`}
              >
                {item.date}
              </span>
            )}
            {item.badge && (
              <span
                className={`px-2.5 py-0.5 rounded-full font-mono text-[9.5px] font-black uppercase tracking-[0.06em] border ${
                  dark
                    ? "bg-white/[0.06] border-white/25 text-stone-200"
                    : "bg-white/80 border-black/30 text-stone-800"
                }`}
              >
                {item.badge}
              </span>
            )}
          </div>
          <span
            className={`font-mono text-[10px] font-black uppercase tracking-[0.1em] ${
              dark ? "text-stone-400" : "text-stone-500"
            }`}
          >
            {typeLabel} #{num}
          </span>
        </div>

        {/* HERO LAUREL WREATH + TITLE */}
        <div className="flex flex-col sm:flex-row items-center sm:items-center gap-4 text-center sm:text-left">
          <LaurelCrest visual={visual} type={item.type} />

          <div className="min-w-0 flex-1 space-y-2">
            {item.roleOrAward && (
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-black dark:border-white font-mono text-[10.5px] font-black uppercase tracking-[0.08em]"
                style={{
                  backgroundColor: visual.ribbonBg,
                  color: visual.ribbonFg,
                  boxShadow: dark ? "2px 2px 0 rgba(255,255,255,0.8)" : "2px 2px 0 #000",
                }}
              >
                <Sparkles className="w-3 h-3 shrink-0" />
                <span>{item.roleOrAward}</span>
              </span>
            )}

            <h4 className="text-base sm:text-[18px] font-black uppercase tracking-[-0.02em] leading-snug">
              {item.title}
            </h4>
          </div>
        </div>

        {/* Description */}
        {item.description && (
          <div className="space-y-1.5 pt-1">
            <p
              className={`font-mono text-xs leading-relaxed ${
                dark ? "text-stone-300" : "text-stone-700"
              } ${isExpanded ? "" : "line-clamp-3"}`}
            >
              {item.description}
            </p>
            {hasLongDesc && (
              <button
                type="button"
                onClick={onToggleExpand}
                className="font-mono text-[10px] font-black uppercase tracking-[0.08em] underline decoration-dotted underline-offset-4 hover:opacity-75 cursor-pointer"
                style={{ color: dark ? visual.accentDark : visual.accent }}
              >
                {isExpanded ? "Show less ↑" : "Read full note ↓"}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Bottom Embossed Issuer Plaque Bar + CTA */}
      <div
        className={`relative z-10 pt-3.5 border-t-2 border-dashed space-y-2.5 ${
          dark ? "border-white/20" : "border-black/20"
        }`}
      >
        {item.issuerOrPublisher && (
          <div
            className={`flex items-center gap-2 font-mono text-[10.5px] font-bold ${
              dark ? "text-stone-200" : "text-stone-800"
            }`}
          >
            <span
              className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 border border-black/40 dark:border-white/40"
              style={{ backgroundColor: visual.ringBg, color: "#0a0a0a" }}
            >
              {item.type === "paper" || item.type === "book" ? (
                <Bookmark className="w-2.5 h-2.5" />
              ) : (
                <Award className="w-2.5 h-2.5" />
              )}
            </span>
            <span className="truncate">{item.issuerOrPublisher}</span>
          </div>
        )}

        {item.link && (
          <a
            href={item.link}
            target="_blank"
            rel="noreferrer"
            className="w-full py-2 px-3 rounded-xl border-2 border-black dark:border-white font-mono text-[10.5px] font-black uppercase tracking-[0.08em] flex items-center justify-center gap-1.5 transition-all hover:-translate-y-0.5 active:translate-y-0.5"
            style={{
              backgroundColor: visual.ribbonBg,
              color: visual.ribbonFg,
              boxShadow: dark ? "2.5px 2.5px 0 rgba(255,255,255,0.8)" : "2.5px 2.5px 0 #000",
            }}
          >
            <span>
              {item.type === "award"
                ? "View Award Credential"
                : item.type === "paper"
                  ? "Read Research Paper"
                  : item.type === "book"
                    ? "View Publication / Book"
                    : `Explore ${typeLabel}`}
            </span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </article>
  )
}
