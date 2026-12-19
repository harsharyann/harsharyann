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
  Hash,
  Lightbulb,
  Mic,
  Newspaper,
  Rocket,
  Sparkles,
  Trophy,
} from "lucide-react"

interface LaurelVisual {
  /** Primary seal text: podium ("1ST"/"2ND"/"3RD") OR rank ("AIR 12"/"#4") OR fallback category */
  sealLabel: string
  sealSublabel: string
  hasPodium: boolean
  podium: "1st" | "2nd" | "3rd" | null
  /** Separate rank tag text (e.g. "AIR 12", "RANK #4", "TOP 1%"), distinct from 1st/2nd/3rd position */
  rankTag: string | null
  tier: "gold" | "silver" | "bronze" | "rank" | "paper" | "book" | "patent" | "hack" | "talk" | "fellowship" | "academic"
  pastelBar: string
  pillBg: string
  pillText: string
  pillBorder: string
  rankBg: string
  rankText: string
  rankBorder: string
  shadowLight: string
  foldColor: string
  darkAccent: string
  darkPillBg: string
  wreathLight: string
  wreathDark: string
}

function parseLaurelVisual(item: LaurelItem): LaurelVisual {
  const posHay = `${item.roleOrAward || ""} ${item.title || ""}`.toLowerCase()
  const fullHay = `${item.rank || ""} ${item.roleOrAward || ""} ${item.title || ""} ${item.badge || ""}`.toLowerCase()
  const type = (item.type || "award").toLowerCase().trim()

  // 1. Podium Position (1st / 2nd / 3rd — strictly separate from Rank/AIR)
  const isFirst =
    /\b(1st|first\s*(place|position|prize|rank)|gold\s*medal|winner|champion)\b/.test(posHay)
  const isSecond =
    /\b(2nd|second\s*(place|position|prize|rank)|silver\s*medal|runner[\s-]*up)\b/.test(posHay)
  const isThird =
    /\b(3rd|third\s*(place|position|prize|rank)|bronze\s*medal)\b/.test(posHay)

  const podium: "1st" | "2nd" | "3rd" | null = isFirst
    ? "1st"
    : isSecond
      ? "2nd"
      : isThird
        ? "3rd"
        : null

  // 2. Explicit or auto-detected Rank (AIR / Rank # / Top X% / 4th+)
  let rankTag: string | null = (item.rank || "").trim() ? (item.rank || "").trim().toUpperCase() : null
  if (!rankTag) {
    const airMatch = fullHay.match(/\bair[\s-]*#?(\d+)\b/)
    const rankNumMatch = fullHay.match(/\brank[\s-]*#?(\d+)\b/)
    const topPctMatch = fullHay.match(/\btop[\s-]*(\d+(?:\.\d+)?%?)\b/)
    const highOrdMatch = fullHay.match(/\b([4-9]|[1-9]\d+)(?:th|st|nd|rd)\b/)
    if (airMatch) rankTag = `AIR ${airMatch[1]}`
    else if (rankNumMatch) rankTag = `RANK #${rankNumMatch[1]}`
    else if (topPctMatch) rankTag = `TOP ${topPctMatch[1].toUpperCase()}`
    else if (highOrdMatch && !podium) rankTag = `${highOrdMatch[0].toUpperCase()} PLACE`
  }

  // Light pastel palette definitions
  const GOLD = {
    tier: "gold" as const,
    pastelBar: "#fcd34d",
    pillBg: "#fef9e7",
    pillText: "#92400e",
    pillBorder: "#f6d57a",
    shadowLight: "#fde68a",
    foldColor: "#fde68a",
    darkAccent: "#fcd34d",
    darkPillBg: "rgba(252, 211, 77, 0.14)",
    wreathLight: "#d4a017",
    wreathDark: "#fde047",
  }

  const SILVER = {
    tier: "silver" as const,
    pastelBar: "#cbd5e1",
    pillBg: "#f1f5f9",
    pillText: "#334155",
    pillBorder: "#cbd5e1",
    shadowLight: "#cbd5e1",
    foldColor: "#e2e8f0",
    darkAccent: "#cbd5e1",
    darkPillBg: "rgba(203, 213, 225, 0.14)",
    wreathLight: "#64748b",
    wreathDark: "#e2e8f0",
  }

  const BRONZE = {
    tier: "bronze" as const,
    pastelBar: "#fdba74",
    pillBg: "#fff1e6",
    pillText: "#9a3412",
    pillBorder: "#f7c49a",
    shadowLight: "#fed7aa",
    foldColor: "#fed7aa",
    darkAccent: "#fdba74",
    darkPillBg: "rgba(253, 186, 116, 0.14)",
    wreathLight: "#c87a46",
    wreathDark: "#fdba74",
  }

  const RANK_THEME = {
    tier: "rank" as const,
    pastelBar: "#a5b4fc",
    pillBg: "#eef2ff",
    pillText: "#3730a3",
    pillBorder: "#c7d2fe",
    shadowLight: "#c7d2fe",
    foldColor: "#e0e7ff",
    darkAccent: "#a5b4fc",
    darkPillBg: "rgba(165, 180, 252, 0.14)",
    wreathLight: "#6366f1",
    wreathDark: "#a5b4fc",
  }

  const RANK_CHIP = {
    rankBg: "#f0f9ff",
    rankText: "#075985",
    rankBorder: "#bae6fd",
  }

  if (podium === "1st") {
    return {
      ...GOLD,
      ...RANK_CHIP,
      sealLabel: "1ST",
      sealSublabel: "GOLD",
      hasPodium: true,
      podium,
      rankTag,
    }
  }
  if (podium === "2nd") {
    return {
      ...SILVER,
      ...RANK_CHIP,
      sealLabel: "2ND",
      sealSublabel: "SILVER",
      hasPodium: true,
      podium,
      rankTag,
    }
  }
  if (podium === "3rd") {
    return {
      ...BRONZE,
      ...RANK_CHIP,
      sealLabel: "3RD",
      sealSublabel: "BRONZE",
      hasPodium: true,
      podium,
      rankTag,
    }
  }
  if (rankTag) {
    const shortSeal = rankTag.replace(/^RANK\s*#?/, "#").replace(/\s+PLACE$/, "")
    return {
      ...RANK_THEME,
      ...RANK_CHIP,
      sealLabel: shortSeal.length > 6 ? shortSeal.slice(0, 6) : shortSeal,
      sealSublabel: rankTag.includes("AIR") ? "NATIONAL" : "RANK",
      hasPodium: true,
      podium: null,
      rankTag,
    }
  }

  if (type === "paper") {
    return {
      ...RANK_CHIP,
      sealLabel: "PAPER",
      sealSublabel: "RESEARCH",
      hasPodium: false,
      podium: null,
      rankTag: null,
      tier: "paper",
      pastelBar: "#a5b4fc",
      pillBg: "#eef2ff",
      pillText: "#3730a3",
      pillBorder: "#c7d2fe",
      shadowLight: "#c7d2fe",
      foldColor: "#e0e7ff",
      darkAccent: "#a5b4fc",
      darkPillBg: "rgba(165, 180, 252, 0.14)",
      wreathLight: "#6366f1",
      wreathDark: "#a5b4fc",
    }
  }
  if (type === "book") {
    return {
      ...RANK_CHIP,
      sealLabel: "BOOK",
      sealSublabel: "PUBLISHED",
      hasPodium: false,
      podium: null,
      rankTag: null,
      tier: "book",
      pastelBar: "#fda4af",
      pillBg: "#fff1f2",
      pillText: "#9f1239",
      pillBorder: "#fecdd3",
      shadowLight: "#fecdd3",
      foldColor: "#ffe4e6",
      darkAccent: "#fda4af",
      darkPillBg: "rgba(253, 164, 175, 0.14)",
      wreathLight: "#f43f5e",
      wreathDark: "#fda4af",
    }
  }
  if (type === "patent") {
    return {
      ...RANK_CHIP,
      sealLabel: "PATENT",
      sealSublabel: "IP GRANT",
      hasPodium: false,
      podium: null,
      rankTag: null,
      tier: "patent",
      pastelBar: "#fde047",
      pillBg: "#fefce8",
      pillText: "#854d0e",
      pillBorder: "#fef08a",
      shadowLight: "#fef08a",
      foldColor: "#fef9c3",
      darkAccent: "#fde047",
      darkPillBg: "rgba(253, 224, 71, 0.14)",
      wreathLight: "#ca8a04",
      wreathDark: "#fde047",
    }
  }
  if (type === "hackathon") {
    return {
      ...RANK_CHIP,
      sealLabel: "HACK",
      sealSublabel: "TRIUMPH",
      hasPodium: false,
      podium: null,
      rankTag: null,
      tier: "hack",
      pastelBar: "#7dd3fc",
      pillBg: "#f0f9ff",
      pillText: "#075985",
      pillBorder: "#bae6fd",
      shadowLight: "#bae6fd",
      foldColor: "#e0f2fe",
      darkAccent: "#7dd3fc",
      darkPillBg: "rgba(125, 211, 252, 0.14)",
      wreathLight: "#0284c7",
      wreathDark: "#7dd3fc",
    }
  }
  if (type === "talk") {
    return {
      ...RANK_CHIP,
      sealLabel: "TALK",
      sealSublabel: "KEYNOTE",
      hasPodium: false,
      podium: null,
      rankTag: null,
      tier: "talk",
      pastelBar: "#d8b4fe",
      pillBg: "#faf5ff",
      pillText: "#6b21a8",
      pillBorder: "#e9d5ff",
      shadowLight: "#e9d5ff",
      foldColor: "#f3e8ff",
      darkAccent: "#d8b4fe",
      darkPillBg: "rgba(216, 180, 254, 0.14)",
      wreathLight: "#9333ea",
      wreathDark: "#d8b4fe",
    }
  }
  if (type === "fellowship") {
    return {
      ...RANK_CHIP,
      sealLabel: "GRANT",
      sealSublabel: "FELLOW",
      hasPodium: false,
      podium: null,
      rankTag: null,
      tier: "fellowship",
      pastelBar: "#6ee7b7",
      pillBg: "#ecfdf5",
      pillText: "#065f46",
      pillBorder: "#a7f3d0",
      shadowLight: "#a7f3d0",
      foldColor: "#d1fae5",
      darkAccent: "#6ee7b7",
      darkPillBg: "rgba(110, 231, 183, 0.14)",
      wreathLight: "#059669",
      wreathDark: "#6ee7b7",
    }
  }

  return {
    ...RANK_CHIP,
    sealLabel: "HONOR",
    sealSublabel: "LAUREL",
    hasPodium: false,
    podium: null,
    rankTag: null,
    tier: "academic",
    pastelBar: "#86efac",
    pillBg: "#f0fdf4",
    pillText: "#166534",
    pillBorder: "#bbf7d0",
    shadowLight: "#bbf7d0",
    foldColor: "#dcfce7",
    darkAccent: "#86efac",
    darkPillBg: "rgba(134, 239, 172, 0.14)",
    wreathLight: "#16a34a",
    wreathDark: "#86efac",
  }
}

/** Delicate botanical medallion seal displaying Podium (1ST/2ND/3RD), Rank (AIR 12), or Icon */
function LaurelSeal({
  visual,
  type,
  dark,
}: {
  visual: LaurelVisual
  type: string
  dark: boolean
}) {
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
        <path d="M 30 66 C 11 54 9 28 24 12" stroke={strokeCol} strokeWidth="1.4" opacity="0.65" />
        <ellipse cx="14" cy="48" rx="4.5" ry="2.4" transform="rotate(-35 14 48)" fill={strokeCol} fillOpacity="0.28" stroke={strokeCol} strokeWidth="0.9" />
        <ellipse cx="10" cy="36" rx="4.5" ry="2.3" transform="rotate(-10 10 36)" fill={strokeCol} fillOpacity="0.28" stroke={strokeCol} strokeWidth="0.9" />
        <ellipse cx="12" cy="24" rx="4.2" ry="2.2" transform="rotate(22 12 24)" fill={strokeCol} fillOpacity="0.28" stroke={strokeCol} strokeWidth="0.9" />
        <ellipse cx="19" cy="14" rx="3.8" ry="2" transform="rotate(48 19 14)" fill={strokeCol} fillOpacity="0.28" stroke={strokeCol} strokeWidth="0.9" />

        <path d="M 62 66 C 81 54 83 28 68 12" stroke={strokeCol} strokeWidth="1.4" opacity="0.65" />
        <ellipse cx="78" cy="48" rx="4.5" ry="2.4" transform="rotate(35 78 48)" fill={strokeCol} fillOpacity="0.28" stroke={strokeCol} strokeWidth="0.9" />
        <ellipse cx="82" cy="36" rx="4.5" ry="2.3" transform="rotate(10 82 36)" fill={strokeCol} fillOpacity="0.28" stroke={strokeCol} strokeWidth="0.9" />
        <ellipse cx="80" cy="24" rx="4.2" ry="2.2" transform="rotate(-22 80 24)" fill={strokeCol} fillOpacity="0.28" stroke={strokeCol} strokeWidth="0.9" />
        <ellipse cx="73" cy="14" rx="3.8" ry="2" transform="rotate(-48 73 14)" fill={strokeCol} fillOpacity="0.28" stroke={strokeCol} strokeWidth="0.9" />
      </svg>

      <div
        className="relative z-10 w-[52px] h-[52px] rounded-full border flex flex-col items-center justify-center leading-none transition-transform duration-300 group-hover/plaque:-rotate-3 group-hover/plaque:scale-105"
        style={{
          backgroundColor: dark ? visual.darkPillBg : visual.pillBg,
          borderColor: dark ? `${visual.darkAccent}66` : visual.pillBorder,
          color: dark ? visual.darkAccent : visual.pillText,
          boxShadow: dark
            ? `inset 0 0 0 3px rgba(255,255,255,0.03), 0 0 18px -6px ${visual.darkAccent}66`
            : `inset 0 0 0 3px rgba(255,255,255,0.8)`,
        }}
      >
        {visual.hasPodium ? (
          <>
            <span
              className={`font-black tracking-[-0.04em] ${
                visual.sealLabel.length > 4
                  ? "text-[10px]"
                  : visual.sealLabel.length > 3
                    ? "text-[11.5px]"
                    : "text-[15.5px]"
              }`}
            >
              {visual.sealLabel}
            </span>
            <span className="font-mono text-[5.8px] font-bold uppercase tracking-[0.14em] opacity-75 mt-0.5">
              {visual.sealSublabel}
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

  // True chamfered top-right dog-ear cutout + subtle rounded corners via CSS clip-path
  const cutClip = "polygon(0 0, calc(100% - 26px) 0, 100% 26px, 100% 100%, 0 100%)"
  // Side ticket perforation cutout mask aligned to footer divider (bottom ~54px)
  const hasFooter = Boolean(item.issuerOrPublisher || item.link)
  const notchMask = hasFooter
    ? "radial-gradient(circle 8px at 0 calc(100% - 56px), transparent 0, transparent 7.5px, #000 8px), radial-gradient(circle 8px at 100% calc(100% - 56px), transparent 0, transparent 7.5px, #000 8px)"
    : undefined

  return (
    <div
      className={`group/plaque relative h-full transition-transform duration-200 hover:-translate-y-1 ${className}`}
      style={{
        filter: dark
          ? `drop-shadow(4px 4px 0 ${visual.darkAccent}3a) drop-shadow(0 12px 24px rgba(0,0,0,0.45))`
          : `drop-shadow(4px 4px 0 ${visual.shadowLight}) drop-shadow(0 8px 18px rgba(15,23,42,0.06))`,
      }}
    >
      {/* Chamfered Cutout Bento Shell with Transparent Side Notches */}
      <article
        className={`relative h-full border rounded-bl-[20px] rounded-br-[20px] rounded-tl-[20px] flex flex-col justify-between overflow-hidden ${
          dark
            ? "bg-[#11121c] border-white/15 text-[#f4f1ea]"
            : "bg-[#fffefa] border-stone-900/18 text-stone-900"
        }`}
        style={{
          clipPath: cutClip,
          WebkitMaskImage: notchMask,
          maskImage: notchMask,
          WebkitMaskComposite: notchMask ? "source-in" : undefined,
          maskComposite: notchMask ? "intersect" : undefined,
        }}
      >
        {/* Top sleek pastel ribbon bar */}
        <div
          aria-hidden="true"
          className="h-1.5 w-full shrink-0"
          style={{
            background: dark
              ? `linear-gradient(90deg, ${visual.darkAccent}a8 0%, ${visual.darkAccent}28 100%)`
              : `linear-gradient(90deg, ${visual.pastelBar} 0%, ${visual.pillBg} 100%)`,
          }}
        />

        {/* Delicate inner dashed trim */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-[7px] top-[12px] border border-dashed rounded-bl-[14px] rounded-br-[14px] rounded-tl-[14px] ${
            dark ? "border-white/[0.08]" : "border-stone-900/[0.08]"
          }`}
          style={{
            clipPath: "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)",
          }}
        />

        {/* Very soft pastel corner aura */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -left-10 w-36 h-36 rounded-full blur-3xl"
          style={{
            backgroundColor: dark ? visual.darkAccent : visual.pastelBar,
            opacity: dark ? 0.12 : 0.22,
          }}
        />

        {/* Body Section */}
        <div className="relative z-10 flex-1 flex flex-col gap-4 p-5 sm:p-6 pb-5">
          {/* Top Editorial Meta Row */}
          <div className="flex items-center justify-between gap-2 pr-5 pb-3 border-b border-dashed border-stone-900/10 dark:border-white/10">
            <div className="flex items-center gap-2 min-w-0 flex-wrap font-mono text-[10px]">
              {item.date && (
                <span className={`font-black tracking-[0.06em] ${dark ? "text-stone-200" : "text-stone-800"}`}>
                  {item.date}
                </span>
              )}
              {item.date && item.badge && (
                <span className={dark ? "text-stone-600" : "text-stone-300"}>•</span>
              )}
              {item.badge && (
                <span className={`font-semibold uppercase tracking-[0.08em] truncate ${dark ? "text-stone-400" : "text-stone-500"}`}>
                  {item.badge}
                </span>
              )}
            </div>

            <span
              className="font-mono text-[9.5px] font-black tracking-[0.12em] uppercase shrink-0 px-2 py-0.5 rounded-full border"
              style={{
                backgroundColor: dark ? visual.darkPillBg : visual.pillBg,
                borderColor: dark ? `${visual.darkAccent}40` : visual.pillBorder,
                color: dark ? visual.darkAccent : visual.pillText,
              }}
            >
              № {num}
            </span>
          </div>

          {/* Seal + Separate Position & Rank Chips + Title */}
          <div className="flex items-start gap-3.5 sm:gap-4">
            <LaurelSeal visual={visual} type={item.type} dark={dark} />

            <div className="min-w-0 flex-1 space-y-2 pt-0.5">
              {(item.roleOrAward || visual.rankTag) && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {item.roleOrAward && (
                    <span
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border font-mono text-[9.5px] font-black uppercase tracking-[0.06em]"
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

                  {/* Distinct Rank / AIR Stamp (shown separately when distinct from position) */}
                  {visual.rankTag &&
                    (!item.roleOrAward ||
                      !item.roleOrAward.toUpperCase().includes(visual.rankTag)) && (
                      <span
                        className="inline-flex items-center gap-0.5 px-2.5 py-0.5 font-mono text-[9.5px] font-black uppercase tracking-[0.06em] border"
                        style={{
                          backgroundColor: dark ? "rgba(125,211,252,0.14)" : visual.rankBg,
                          borderColor: dark ? "rgba(125,211,252,0.42)" : visual.rankBorder,
                          color: dark ? "#7dd3fc" : visual.rankText,
                          clipPath: "polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%)",
                        }}
                      >
                        <Hash className="w-2.5 h-2.5 shrink-0 opacity-75" />
                        <span>{visual.rankTag.replace(/^#/, "")}</span>
                      </span>
                    )}
                </div>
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

          {/* Description */}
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

        {/* Perforated Issuer Stub Footer aligned cleanly with the side cutouts */}
        {hasFooter && (
          <div
            className={`relative z-10 h-[56px] px-5 sm:px-6 border-t-[1.5px] border-dashed flex items-center justify-between gap-3 shrink-0 ${
              dark
                ? "border-white/15 bg-white/[0.02]"
                : "border-stone-900/15 bg-stone-50/60"
            }`}
          >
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
      </article>

      {/* Top-Right Pastel Folded Dog-Ear Triangle sitting right inside the chamfer cut */}
      <svg
        aria-hidden="true"
        viewBox="0 0 26 26"
        className="pointer-events-none absolute top-0 right-0 w-[26px] h-[26px] z-20"
      >
        <polygon
          points="0,0 0,26 26,26"
          fill={dark ? `${visual.darkAccent}2e` : visual.foldColor}
          stroke={dark ? "rgba(255,255,255,0.2)" : "rgba(28,25,23,0.18)"}
          strokeWidth="1"
        />
      </svg>
    </div>
  )
}
