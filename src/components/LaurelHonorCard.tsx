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
  /** Soft pastel stripe & corner glow color */
  pastelBar: string
  /** Soft pastel tint background for pills, seal & footer icon */
  pillBg: string
  /** Crisp accessible text color on light pillBg */
  pillText: string
  /** Subtle border around pill & seal in light mode */
  pillBorder: string
  /** Delicate offset shadow color in light mode */
  shadowLight: string
  /** Dark-mode pastel accent */
  darkAccent: string
  /** Dark-mode translucent pill surface */
  darkPillBg: string
  /** Delicate hairline wreath stroke color */
  wreathLight: string
  wreathDark: string
}

function parseLaurelVisual(item: LaurelItem): RankVisual {
  const hay = `${item.roleOrAward || ""} ${item.title || ""} ${item.badge || ""}`.toLowerCase()
  const type = (item.type || "award").toLowerCase().trim()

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
    pastelBar: "#fcd34d",
    pillBg: "#fef9e7",
    pillText: "#92400e",
    pillBorder: "#f6d57a",
    shadowLight: "#fde68a",
    darkAccent: "#fcd34d",
    darkPillBg: "rgba(252, 211, 77, 0.14)",
    wreathLight: "#d4a017",
    wreathDark: "#fde047",
  }

  const SILVER: RankVisual = {
    label: "2ND",
    sublabel: "SILVER",
    isPodium: true,
    tier: "silver",
    pastelBar: "#cbd5e1",
    pillBg: "#f1f5f9",
    pillText: "#334155",
    pillBorder: "#cbd5e1",
    shadowLight: "#cbd5e1",
    darkAccent: "#cbd5e1",
    darkPillBg: "rgba(203, 213, 225, 0.14)",
    wreathLight: "#64748b",
    wreathDark: "#e2e8f0",
  }

  const BRONZE: RankVisual = {
    label: "3RD",
    sublabel: "BRONZE",
    isPodium: true,
    tier: "bronze",
    pastelBar: "#fdba74",
    pillBg: "#fff1e6",
    pillText: "#9a3412",
    pillBorder: "#f7c49a",
    shadowLight: "#fed7aa",
    darkAccent: "#fdba74",
    darkPillBg: "rgba(253, 186, 116, 0.14)",
    wreathLight: "#c87a46",
    wreathDark: "#fdba74",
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
      pastelBar: "#a5b4fc",
      pillBg: "#eef2ff",
      pillText: "#3730a3",
      pillBorder: "#c7d2fe",
      shadowLight: "#c7d2fe",
      darkAccent: "#a5b4fc",
      darkPillBg: "rgba(165, 180, 252, 0.14)",
      wreathLight: "#6366f1",
      wreathDark: "#a5b4fc",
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
      pastelBar: "#7dd3fc",
      pillBg: "#f0f9ff",
      pillText: "#075985",
      pillBorder: "#bae6fd",
      shadowLight: "#bae6fd",
      darkAccent: "#7dd3fc",
      darkPillBg: "rgba(125, 211, 252, 0.14)",
      wreathLight: "#0ea5e9",
      wreathDark: "#7dd3fc",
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
      pastelBar: "#c4b5fd",
      pillBg: "#f5f3ff",
      pillText: "#5b21b6",
      pillBorder: "#ddd6fe",
      shadowLight: "#ddd6fe",
      darkAccent: "#c4b5fd",
      darkPillBg: "rgba(196, 181, 253, 0.14)",
      wreathLight: "#8b5cf6",
      wreathDark: "#c4b5fd",
    }
  }

  if (type === "paper") {
    return {
      label: "PAPER",
      sublabel: "RESEARCH",
      isPodium: false,
      tier: "paper",
      pastelBar: "#a5b4fc",
      pillBg: "#eef2ff",
      pillText: "#3730a3",
      pillBorder: "#c7d2fe",
      shadowLight: "#c7d2fe",
      darkAccent: "#a5b4fc",
      darkPillBg: "rgba(165, 180, 252, 0.14)",
      wreathLight: "#6366f1",
      wreathDark: "#a5b4fc",
    }
  }
  if (type === "book") {
    return {
      label: "BOOK",
      sublabel: "PUBLISHED",
      isPodium: false,
      tier: "book",
      pastelBar: "#fda4af",
      pillBg: "#fff1f2",
      pillText: "#9f1239",
      pillBorder: "#fecdd3",
      shadowLight: "#fecdd3",
      darkAccent: "#fda4af",
      darkPillBg: "rgba(253, 164, 175, 0.14)",
      wreathLight: "#f43f5e",
      wreathDark: "#fda4af",
    }
  }
  if (type === "patent") {
    return {
      label: "PATENT",
      sublabel: "IP GRANT",
      isPodium: false,
      tier: "patent",
      pastelBar: "#fde047",
      pillBg: "#fefce8",
      pillText: "#854d0e",
      pillBorder: "#fef08a",
      shadowLight: "#fef08a",
      darkAccent: "#fde047",
      darkPillBg: "rgba(253, 224, 71, 0.14)",
      wreathLight: "#ca8a04",
      wreathDark: "#fde047",
    }
  }
  if (type === "hackathon") {
    return {
      label: "HACK",
      sublabel: "TRIUMPH",
      isPodium: false,
      tier: "hack",
      pastelBar: "#7dd3fc",
      pillBg: "#f0f9ff",
      pillText: "#075985",
      pillBorder: "#bae6fd",
      shadowLight: "#bae6fd",
      darkAccent: "#7dd3fc",
      darkPillBg: "rgba(125, 211, 252, 0.14)",
      wreathLight: "#0284c7",
      wreathDark: "#7dd3fc",
    }
  }
  if (type === "talk") {
    return {
      label: "TALK",
      sublabel: "KEYNOTE",
      isPodium: false,
      tier: "talk",
      pastelBar: "#d8b4fe",
      pillBg: "#faf5ff",
      pillText: "#6b21a8",
      pillBorder: "#e9d5ff",
      shadowLight: "#e9d5ff",
      darkAccent: "#d8b4fe",
      darkPillBg: "rgba(216, 180, 254, 0.14)",
      wreathLight: "#9333ea",
      wreathDark: "#d8b4fe",
    }
  }
  if (type === "fellowship") {
    return {
      label: "GRANT",
      sublabel: "FELLOW",
      isPodium: false,
      tier: "fellowship",
      pastelBar: "#6ee7b7",
      pillBg: "#ecfdf5",
      pillText: "#065f46",
      pillBorder: "#a7f3d0",
      shadowLight: "#a7f3d0",
      darkAccent: "#6ee7b7",
      darkPillBg: "rgba(110, 231, 183, 0.14)",
      wreathLight: "#059669",
      wreathDark: "#6ee7b7",
    }
  }

  return {
    label: "HONOR",
    sublabel: "LAUREL",
    isPodium: false,
    tier: "academic",
    pastelBar: "#86efac",
    pillBg: "#f0fdf4",
    pillText: "#166534",
    pillBorder: "#bbf7d0",
    shadowLight: "#bbf7d0",
    darkAccent: "#86efac",
    darkPillBg: "rgba(134, 239, 172, 0.14)",
    wreathLight: "#16a34a",
    wreathDark: "#86efac",
  }
}

/**
 * Delicate minimalist rosette seal with slender botanical laurel arcs.
 */
function LaurelSeal({
  visual,
  type,
  dark,
}: {
  visual: RankVisual
  type: string
  dark: boolean
}) {
  const showBigText = visual.isPodium || visual.tier === "rank"
  const norm = (type || "").toLowerCase().trim()
  const strokeCol = dark ? visual.wreathDark : visual.wreathLight

  const icon = (() => {
    if (norm === "paper") return <FileText className="w-5 h-5" />
    if (norm === "book") return <BookOpen className="w-5 h-5" />
    if (norm === "patent") return <Lightbulb className="w-5 h-5" />
    if (norm === "talk") return <Mic className="w-5 h-5" />
    if (norm === "hackathon") return <Rocket className="w-5 h-5" />
    if (norm === "fellowship") return <GraduationCap className="w-5 h-5" />
    if (norm === "article") return <Newspaper className="w-5 h-5" />
    return <Trophy className="w-5 h-5" />
  })()

  return (
    <div
      className="relative inline-flex items-center justify-center w-[76px] h-[68px] shrink-0 select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 92 76"
        className="absolute inset-0 w-full h-full overflow-visible transition-transform duration-300 group-hover/plaque:scale-105"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Subtle left botanical sprig */}
        <path d="M 30 66 C 11 54 9 28 24 12" stroke={strokeCol} strokeWidth="1.4" opacity="0.65" />
        <ellipse cx="14" cy="48" rx="4.5" ry="2.4" transform="rotate(-35 14 48)" fill={strokeCol} fillOpacity="0.28" stroke={strokeCol} strokeWidth="0.9" />
        <ellipse cx="10" cy="36" rx="4.5" ry="2.3" transform="rotate(-10 10 36)" fill={strokeCol} fillOpacity="0.28" stroke={strokeCol} strokeWidth="0.9" />
        <ellipse cx="12" cy="24" rx="4.2" ry="2.2" transform="rotate(22 12 24)" fill={strokeCol} fillOpacity="0.28" stroke={strokeCol} strokeWidth="0.9" />
        <ellipse cx="19" cy="14" rx="3.8" ry="2" transform="rotate(48 19 14)" fill={strokeCol} fillOpacity="0.28" stroke={strokeCol} strokeWidth="0.9" />

        {/* Subtle right botanical sprig */}
        <path d="M 62 66 C 81 54 83 28 68 12" stroke={strokeCol} strokeWidth="1.4" opacity="0.65" />
        <ellipse cx="78" cy="48" rx="4.5" ry="2.4" transform="rotate(35 78 48)" fill={strokeCol} fillOpacity="0.28" stroke={strokeCol} strokeWidth="0.9" />
        <ellipse cx="82" cy="36" rx="4.5" ry="2.3" transform="rotate(10 82 36)" fill={strokeCol} fillOpacity="0.28" stroke={strokeCol} strokeWidth="0.9" />
        <ellipse cx="80" cy="24" rx="4.2" ry="2.2" transform="rotate(-22 80 24)" fill={strokeCol} fillOpacity="0.28" stroke={strokeCol} strokeWidth="0.9" />
        <ellipse cx="73" cy="14" rx="3.8" ry="2" transform="rotate(-48 73 14)" fill={strokeCol} fillOpacity="0.28" stroke={strokeCol} strokeWidth="0.9" />
      </svg>

      {/* Clean Pastel Medallion Disc */}
      <div
        className="relative z-10 w-[50px] h-[50px] rounded-full border flex flex-col items-center justify-center leading-none transition-transform duration-300 group-hover/plaque:-rotate-3 group-hover/plaque:scale-105"
        style={{
          backgroundColor: dark ? visual.darkPillBg : visual.pillBg,
          borderColor: dark ? `${visual.darkAccent}66` : visual.pillBorder,
          color: dark ? visual.darkAccent : visual.pillText,
          boxShadow: dark
            ? `inset 0 0 0 3px rgba(255,255,255,0.03), 0 0 18px -6px ${visual.darkAccent}66`
            : `inset 0 0 0 3px rgba(255,255,255,0.75)`,
        }}
      >
        {showBigText ? (
          <>
            <span
              className={`font-black tracking-[-0.04em] ${
                visual.label.length > 3 ? "text-[11px]" : "text-[15.5px]"
              }`}
            >
              {visual.label}
            </span>
            <span className="font-mono text-[6px] font-bold uppercase tracking-[0.14em] opacity-75 mt-0.5">
              {visual.sublabel}
            </span>
          </>
        ) : (
          icon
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
  const hasLongDesc = Boolean(item.description && item.description.length > 180)
  const num = String(index + 1).padStart(2, "0")
  const typeLabel = item.type
    ? item.type.charAt(0).toUpperCase() + item.type.slice(1)
    : "Honor"

  return (
    <article
      className={`group/plaque relative h-full rounded-[24px] border overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 ${
        dark
          ? "bg-[#11121c] border-white/15 text-[#f4f1ea]"
          : "bg-[#fffefa] border-stone-900/18 text-stone-900"
      } ${className}`}
      style={{
        boxShadow: dark
          ? `0 12px 32px -18px rgba(0,0,0,0.85), 4px 4px 0 ${visual.darkAccent}42`
          : `0 10px 26px -14px rgba(15,23,42,0.12), 4px 4px 0 ${visual.shadowLight}`,
      }}
    >
      {/* Top sleek pastel ribbon bar */}
      <div
        aria-hidden="true"
        className="h-1.5 w-full shrink-0"
        style={{
          background: dark
            ? `linear-gradient(90deg, ${visual.darkAccent}99 0%, ${visual.darkAccent}33 100%)`
            : `linear-gradient(90deg, ${visual.pastelBar} 0%, ${visual.pillBg} 100%)`,
        }}
      />

      {/* Very soft pastel corner aura (airy, never heavy) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -left-10 w-36 h-36 rounded-full blur-3xl"
        style={{
          backgroundColor: dark ? visual.darkAccent : visual.pastelBar,
          opacity: dark ? 0.12 : 0.22,
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-between p-5 sm:p-6 gap-5">
        <div className="space-y-4">
          {/* Minimal Editorial Top Meta Row */}
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-dashed border-stone-900/10 dark:border-white/10">
            <div className="flex items-center gap-2 min-w-0 flex-wrap font-mono text-[10px]">
              {item.date && (
                <span
                  className={`font-black tracking-[0.06em] ${
                    dark ? "text-stone-200" : "text-stone-800"
                  }`}
                >
                  {item.date}
                </span>
              )}
              {item.date && item.badge && (
                <span className={dark ? "text-stone-600" : "text-stone-300"}>•</span>
              )}
              {item.badge && (
                <span
                  className={`font-semibold uppercase tracking-[0.08em] truncate ${
                    dark ? "text-stone-400" : "text-stone-500"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </div>

            <span
              className="font-mono text-[10px] font-black tracking-[0.12em] uppercase shrink-0 px-2 py-0.5 rounded-full border"
              style={{
                backgroundColor: dark ? visual.darkPillBg : visual.pillBg,
                borderColor: dark ? `${visual.darkAccent}40` : visual.pillBorder,
                color: dark ? visual.darkAccent : visual.pillText,
              }}
            >
              № {num}
            </span>
          </div>

          {/* Seal + Headline Lockup */}
          <div className="flex items-start gap-3.5 sm:gap-4">
            <LaurelSeal visual={visual} type={item.type} dark={dark} />

            <div className="min-w-0 flex-1 space-y-2 pt-0.5">
              {item.roleOrAward && (
                <span
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-black uppercase tracking-[0.06em]"
                  style={{
                    backgroundColor: dark ? visual.darkPillBg : visual.pillBg,
                    borderColor: dark ? `${visual.darkAccent}45` : visual.pillBorder,
                    color: dark ? visual.darkAccent : visual.pillText,
                  }}
                >
                  <Sparkles className="w-2.5 h-2.5 shrink-0" />
                  <span>{item.roleOrAward}</span>
                </span>
              )}

              <h4
                className={`font-['Space_Grotesk'] text-[15.5px] sm:text-[17.5px] font-black uppercase tracking-[-0.02em] leading-[1.28] ${
                  dark ? "text-white" : "text-stone-900"
                }`}
              >
                {item.title}
              </h4>
            </div>
          </div>

          {/* Clean Readable Description */}
          {item.description && (
            <div className="space-y-1.5">
              <p
                className={`text-[12.5px] sm:text-[13px] leading-[1.65] font-sans ${
                  dark ? "text-stone-300" : "text-stone-600"
                } ${isExpanded || !hasLongDesc ? "" : "line-clamp-3"}`}
              >
                {item.description}
              </p>
              {hasLongDesc && (
                <button
                  type="button"
                  onClick={onToggleExpand}
                  className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] hover:opacity-75 transition-opacity cursor-pointer"
                  style={{ color: dark ? visual.darkAccent : visual.pillText }}
                >
                  {isExpanded ? "Show less ↑" : "Read more ↓"}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Clean Footer Plaque */}
        {(item.issuerOrPublisher || item.link) && (
          <div className="pt-3 border-t border-stone-900/10 dark:border-white/10 flex items-center justify-between gap-3">
            {item.issuerOrPublisher ? (
              <div
                className={`flex items-center gap-2 min-w-0 font-mono text-[10.5px] font-semibold ${
                  dark ? "text-stone-300" : "text-stone-700"
                }`}
              >
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 border"
                  style={{
                    backgroundColor: dark ? visual.darkPillBg : visual.pillBg,
                    borderColor: dark ? `${visual.darkAccent}45` : visual.pillBorder,
                    color: dark ? visual.darkAccent : visual.pillText,
                  }}
                >
                  {item.type === "paper" || item.type === "book" ? (
                    <Bookmark className="w-3 h-3" />
                  ) : (
                    <Award className="w-3 h-3" />
                  )}
                </span>
                <span className="truncate">{item.issuerOrPublisher}</span>
              </div>
            ) : (
              <span />
            )}

            {item.link && (
              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 inline-flex items-center gap-1 px-3 py-1 rounded-full border font-mono text-[10px] font-black uppercase tracking-[0.06em] transition-all hover:-translate-y-0.5"
                style={{
                  backgroundColor: dark ? visual.darkPillBg : visual.pillBg,
                  borderColor: dark ? `${visual.darkAccent}55` : visual.pillBorder,
                  color: dark ? visual.darkAccent : visual.pillText,
                }}
              >
                <span>
                  {item.type === "award"
                    ? "View"
                    : item.type === "paper"
                      ? "Paper"
                      : item.type === "book"
                        ? "Book"
                        : typeLabel}
                </span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
