"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePortfolio } from "@/context/PortfolioContext"
import { motion, AnimatePresence } from "framer-motion"
import { buildPhotoFallbackChain, getPhotoFramingStyle } from "@/lib/photoFraming"
import { resolveRoleTrack } from "@/lib/roleTrack"
import LanyardBadge from "@/components/ui/lanyard-badge"
import { WorkPassBackFace } from "@/components/WorkPassBackFace"
import {
  Brain,
  Code2,
  FolderGit2,
  Sparkles,
  GraduationCap,
  MapPin,
  Laptop,
  Terminal,
  Database,
  Cpu,
  BookOpen,
  Globe,
  Briefcase,
  ArrowUpRight,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  RotateCw,
} from "lucide-react"
import { SocialPlatformIcon } from "@/components/SocialIcons"
import { resolveVisibleSocialLinks } from "@/lib/socialLinks"
import { usePhotoPalette, hexToRgba } from "@/lib/colorExtractor"
import { resolveSyncedQuickStats } from "@/lib/portfolioStats"

/**
 * Handcrafted Bespoke Doodle #1 — The Thinker's Spark
 */
function ThinkerLightbulbDoodle({ className = "", isPhone = false }: { className?: string; isPhone?: boolean }) {
  if (isPhone) {
    return (
      <div className={`relative inline-flex items-center align-middle animate-doodle-float ${className}`} aria-hidden="true">
        <svg
          viewBox="0 0 100 120"
          className="w-8 h-10 drop-shadow-[1.5px_1.5px_0_rgba(0,0,0,0.15)] filter"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Glow rays with animated pulse */}
          <g className="animate-bulb-rays">
            <path d="M 50 8 L 50 18" stroke="#f59e0b" strokeWidth="2.8" />
            <path d="M 22 20 L 30 28" stroke="#f59e0b" strokeWidth="2.8" />
            <path d="M 78 20 L 70 28" stroke="#f59e0b" strokeWidth="2.8" />
            <path d="M 12 52 L 22 52" stroke="#f59e0b" strokeWidth="2.8" />
            <path d="M 88 52 L 78 52" stroke="#f59e0b" strokeWidth="2.8" />
          </g>

          {/* Bulb body with warm yellow fill */}
          <path
            d="M 32 76 C 22 68 18 55 20 42 C 24 24 38 18 50 18 C 62 18 76 24 80 42 C 82 55 78 68 68 76 L 68 88 L 32 88 Z"
            fill="#fef08a"
            stroke="#000000"
            className="dark:stroke-white dark:fill-amber-300/40"
            strokeWidth="2.6"
          />

          {/* Playful cartoon eyes looking right */}
          <circle cx="44" cy="46" r="3.5" fill="#000000" className="dark:fill-white" stroke="none" />
          <circle cx="58" cy="46" r="3.5" fill="#000000" className="dark:fill-white" stroke="none" />
          <circle cx="45.5" cy="44.5" r="1.2" fill="#ffffff" stroke="none" />
          <circle cx="59.5" cy="44.5" r="1.2" fill="#ffffff" stroke="none" />

          {/* Happy little mouth */}
          <path d="M 48 54 Q 51 58 54 54" stroke="#000000" className="dark:stroke-white" strokeWidth="2" fill="none" />

          {/* Filament squiggle */}
          <path
            d="M 40 34 Q 45 28 50 34 Q 55 28 60 34"
            stroke="#f59e0b"
            strokeWidth="2.2"
            fill="none"
          />

          {/* Screw base & contact point */}
          <path d="M 36 94 L 64 94" stroke="#000000" className="dark:stroke-white" strokeWidth="2.4" />
          <path d="M 39 100 L 61 100" stroke="#000000" className="dark:stroke-white" strokeWidth="2.4" />
          <path d="M 44 106 L 56 106" stroke="#000000" className="dark:stroke-white" strokeWidth="2.4" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative inline-flex items-center ${className}`} aria-hidden="true">
      <div className="animate-doodle-float">
        <svg
          viewBox="0 0 100 120"
          className="w-16 h-20 sm:w-20 sm:h-24 drop-shadow-[2px_2px_0_rgba(0,0,0,0.15)] filter"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Animated pulsing glow rays */}
          <g className="animate-bulb-rays">
            <path d="M 50 8 L 50 18" stroke="#f59e0b" strokeWidth="2.8" />
            <path d="M 22 20 L 30 28" stroke="#f59e0b" strokeWidth="2.8" />
            <path d="M 78 20 L 70 28" stroke="#f59e0b" strokeWidth="2.8" />
            <path d="M 12 52 L 22 52" stroke="#f59e0b" strokeWidth="2.8" />
            <path d="M 88 52 L 78 52" stroke="#f59e0b" strokeWidth="2.8" />
          </g>

          <path
            d="M 32 76 C 22 68 18 55 20 42 C 24 24 38 18 50 18 C 62 18 76 24 80 42 C 82 55 78 68 68 76 L 68 88 L 32 88 Z"
            fill="#fef08a"
            stroke="#000000"
            className="dark:stroke-white dark:fill-amber-300/30"
            strokeWidth="2.6"
          />

          <circle cx="44" cy="46" r="3.5" fill="#000000" className="dark:fill-white" stroke="none" />
          <circle cx="58" cy="46" r="3.5" fill="#000000" className="dark:fill-white" stroke="none" />
          <circle cx="45.5" cy="44.5" r="1.2" fill="#ffffff" stroke="none" />
          <circle cx="59.5" cy="44.5" r="1.2" fill="#ffffff" stroke="none" />

          <path d="M 48 54 Q 51 58 54 54" stroke="#000000" className="dark:stroke-white" strokeWidth="2" fill="none" />
          <path d="M 40 34 Q 45 28 50 34 Q 55 28 60 34" stroke="#f59e0b" strokeWidth="2.2" fill="none" />

          <path d="M 36 94 L 64 94" stroke="#000000" className="dark:stroke-white" strokeWidth="2.4" />
          <path d="M 39 100 L 61 100" stroke="#000000" className="dark:stroke-white" strokeWidth="2.4" />
          <path d="M 44 106 L 56 106" stroke="#000000" className="dark:stroke-white" strokeWidth="2.4" />
        </svg>
      </div>

      <div
        className="hidden sm:block ml-2 px-3 py-1.5 bg-amber-100 dark:bg-stone-800 border-2 border-black dark:border-white rounded-xl shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#fff] text-xs font-bold rotate-[-2deg] animate-doodle-float-reverse transition-all duration-300 hover:rotate-0 hover:scale-105 hover:shadow-[4px_4px_0_#000] dark:hover:shadow-[4px_4px_0_#fff] cursor-default group/sticker"
        style={{ fontFamily: "'Patrick Hand', cursive" }}
      >
        <span className="text-amber-950 dark:text-amber-200 text-sm inline-flex items-center gap-1.5">
          <span>curiosity &gt; complexity</span>
          <span className="inline-block transition-transform duration-300 group-hover/sticker:scale-125 group-hover/sticker:rotate-12 animate-spark-glow">💡</span>
        </span>
      </div>
    </div>
  )
}

/**
 * Handcrafted Bespoke Doodle #3 — The Paper Plane Flight
 */
function PaperPlaneFlightDoodle({ className = "" }: { className?: string }) {
  return (
    <div className={`relative inline-flex items-center gap-2 ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 140 50"
        className="w-28 sm:w-36 h-12 overflow-visible"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M 6 38 Q 28 46 44 32 Q 58 18 48 10 Q 38 4 36 22 Q 38 38 68 30 Q 88 24 104 22"
          stroke="#06b6d4"
          strokeWidth="2.2"
          strokeDasharray="3 3.5"
          className="dark:stroke-cyan-400"
        />
        <g transform="translate(104, 8) rotate(-14)">
          <polygon
            points="0,14 26,0 12,18 0,14"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="2.2"
            className="dark:fill-stone-900 dark:stroke-white"
          />
          <polygon
            points="12,18 26,0 20,20 12,18"
            fill="#e0f2fe"
            stroke="#000000"
            strokeWidth="2.2"
            className="dark:fill-cyan-900/60 dark:stroke-white"
          />
          <polygon
            points="12,18 16,22 17,19"
            fill="#38bdf8"
            stroke="#000000"
            strokeWidth="1.8"
            className="dark:stroke-white"
          />
        </g>
      </svg>
      <span
        className="text-xs sm:text-sm font-bold text-cyan-700 dark:text-cyan-300 rotate-[1.5deg] animate-doodle-float inline-block transition-transform duration-200 hover:scale-105 cursor-default"
        style={{ fontFamily: "'Patrick Hand', cursive" }}
      >
        ready for launch ✈️
      </span>
    </div>
  )
}

/**
 * Content Highlighter Parser:
 * Supports:
 * - `{{#color|custom colored highlight}}` (Any arbitrary hex color!)
 * - `==yellow / default highlight==`
 * - `^^cyan highlight^^`
 * - `**bold text**`
 * - Auto-highlighting of comma-separated keywords
 */
export function FormattedHighlightedText({
  text,
  highlightKeywords = "",
  highlightColor = "#f59e0b",
}: {
  text: string;
  highlightKeywords?: string;
  highlightColor?: string;
}) {
  if (!text) return null;

  const paragraphs = text.split("\n\n");
  const keywordsList = highlightKeywords
    ? highlightKeywords
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean)
    : [];

  const parseLine = (line: string) => {
    const tokens: React.ReactNode[] = [];
    // Matches {{#HEX|text}} or ==text== or ^^text^^ or **text**
    const regex = /(\{\{#[0-9a-fA-F]{3,8}\|.+?\}\}|==.+?==|\^\^.+?\^\^|\*\*.+?\*\*)/g;
    const parts = line.split(regex);

    parts.forEach((part, idx) => {
      if (!part) return;

      // 1. Custom Arbitrary Color: {{#HEX|inner}}
      if (part.startsWith("{{#") && part.endsWith("}}")) {
        const pipeIdx = part.indexOf("|");
        if (pipeIdx > 3) {
          const customColor = part.slice(2, pipeIdx);
          const inner = part.slice(pipeIdx + 1, -2);
          tokens.push(
            <span
              key={idx}
              className="font-bold transition-colors duration-200"
              style={{ color: customColor }}
            >
              {inner}
            </span>
          );
          return;
        }
      }

      // 2. Default Highlight: ==inner==
      if (part.startsWith("==") && part.endsWith("==")) {
        const inner = part.slice(2, -2);
        tokens.push(
          <span
            key={idx}
            className="font-bold transition-colors duration-200"
            style={{ color: highlightColor || "#f59e0b" }}
          >
            {inner}
          </span>
        );
        return;
      }

      // 3. Cyan Highlight: ^^inner^^
      if (part.startsWith("^^") && part.endsWith("^^")) {
        const inner = part.slice(2, -2);
        tokens.push(
          <span
            key={idx}
            className="font-bold transition-colors duration-200"
            style={{ color: "#06b6d4" }}
          >
            {inner}
          </span>
        );
        return;
      }

      // 4. Bold: **inner**
      if (part.startsWith("**") && part.endsWith("**")) {
        const inner = part.slice(2, -2);
        tokens.push(
          <strong key={idx} className="font-black text-black dark:text-white">
            {inner}
          </strong>
        );
        return;
      }

      // 5. Keyword Auto-Matching
      if (keywordsList.length > 0) {
        const sorted = [...keywordsList].filter(Boolean).sort((a, b) => b.length - a.length);
        const escaped = sorted
          .map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
          .filter(Boolean)
          .join("|");
        if (escaped) {
          const kwRegex = new RegExp(`(${escaped})`, "gi");
          const subParts = part.split(kwRegex);
          subParts.forEach((sub, sIdx) => {
            const isMatch = sorted.some(
              (kw) => kw.toLowerCase() === sub.toLowerCase()
            );
            if (isMatch) {
              tokens.push(
                <span
                  key={`${idx}-${sIdx}`}
                  className="font-bold transition-colors duration-200"
                  style={{ color: highlightColor || "#f59e0b" }}
                >
                  {sub}
                </span>
              );
            } else {
              tokens.push(sub);
            }
          });
        } else {
          tokens.push(part);
        }
      } else {
        tokens.push(part);
      }
    });

    return tokens;
  };

  return (
    <>
      {paragraphs.map((p, pIdx) => (
        <p key={pIdx} className="leading-relaxed whitespace-pre-line">
          {parseLine(p)}
        </p>
      ))}
    </>
  );
}

export const BENCHMARK_STICKER_COLOR_MAP: Record<string, {
  name: string;
  hex: string;
  bg: string;
  border: string;
  shadow: string;
  hoverShadow: string;
  tape: string;
  valueText: string;
  labelText: string;
  sublabel: string;
  badgeBg: string;
  defaultIcon: string;
  defaultTag: string;
}> = {
  amber: {
    name: "Brand Amber",
    hex: "#f59e0b",
    bg: "bg-amber-100/90 dark:bg-amber-950/40",
    border: "border-black dark:border-amber-400",
    shadow: "shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#f59e0b]",
    hoverShadow: "hover:shadow-[5px_5px_0_#000] dark:hover:shadow-[5px_5px_0_#fbbf24]",
    tape: "bg-amber-300/90 dark:bg-amber-500/60",
    valueText: "text-amber-950 dark:text-amber-200",
    labelText: "text-amber-900 dark:text-amber-300",
    sublabel: "text-amber-800/80 dark:text-amber-400/80",
    badgeBg: "bg-amber-200/90 text-amber-950 dark:bg-amber-900/80 dark:text-amber-200 border-amber-950/20 dark:border-amber-400/30",
    defaultIcon: "✨",
    defaultTag: "SPECIALTY",
  },
  emerald: {
    name: "Tech Emerald",
    hex: "#10b981",
    bg: "bg-emerald-100/90 dark:bg-emerald-950/40",
    border: "border-black dark:border-emerald-400",
    shadow: "shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#10b981]",
    hoverShadow: "hover:shadow-[5px_5px_0_#000] dark:hover:shadow-[5px_5px_0_#34d399]",
    tape: "bg-emerald-300/90 dark:bg-emerald-500/60",
    valueText: "text-emerald-950 dark:text-emerald-200",
    labelText: "text-emerald-900 dark:text-emerald-300",
    sublabel: "text-emerald-800/80 dark:text-emerald-400/80",
    badgeBg: "bg-emerald-200/90 text-emerald-950 dark:bg-emerald-900/80 dark:text-emerald-200 border-emerald-950/20 dark:border-emerald-400/30",
    defaultIcon: "⚡",
    defaultTag: "PROJECTS",
  },
  cyan: {
    name: "Sci-Comp Cyan",
    hex: "#06b6d4",
    bg: "bg-cyan-100/90 dark:bg-cyan-950/40",
    border: "border-black dark:border-cyan-400",
    shadow: "shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#06b6d4]",
    hoverShadow: "hover:shadow-[5px_5px_0_#000] dark:hover:shadow-[5px_5px_0_#22d3ee]",
    tape: "bg-cyan-300/90 dark:bg-cyan-500/60",
    valueText: "text-cyan-950 dark:text-cyan-200",
    labelText: "text-cyan-900 dark:text-cyan-300",
    sublabel: "text-cyan-800/80 dark:text-cyan-400/80",
    badgeBg: "bg-cyan-200/90 text-cyan-950 dark:bg-cyan-900/80 dark:text-cyan-200 border-cyan-950/20 dark:border-cyan-400/30",
    defaultIcon: "🏆",
    defaultTag: "HONORS",
  },
  rose: {
    name: "Coral Rose",
    hex: "#f43f5e",
    bg: "bg-rose-100/90 dark:bg-rose-950/40",
    border: "border-black dark:border-rose-400",
    shadow: "shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#f43f5e]",
    hoverShadow: "hover:shadow-[5px_5px_0_#000] dark:hover:shadow-[5px_5px_0_#fb7185]",
    tape: "bg-rose-300/90 dark:bg-rose-500/60",
    valueText: "text-rose-950 dark:text-rose-200",
    labelText: "text-rose-900 dark:text-rose-300",
    sublabel: "text-rose-800/80 dark:text-rose-400/80",
    badgeBg: "bg-rose-200/90 text-rose-950 dark:bg-rose-900/80 dark:text-rose-200 border-rose-950/20 dark:border-rose-400/30",
    defaultIcon: "🔥",
    defaultTag: "SOLVED",
  },
  purple: {
    name: "AI Violet",
    hex: "#8b5cf6",
    bg: "bg-purple-100/90 dark:bg-purple-950/40",
    border: "border-black dark:border-purple-400",
    shadow: "shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#8b5cf6]",
    hoverShadow: "hover:shadow-[5px_5px_0_#000] dark:hover:shadow-[5px_5px_0_#c084fc]",
    tape: "bg-purple-300/90 dark:bg-purple-500/60",
    valueText: "text-purple-950 dark:text-purple-200",
    labelText: "text-purple-900 dark:text-purple-300",
    sublabel: "text-purple-800/80 dark:text-purple-400/80",
    badgeBg: "bg-purple-200/90 text-purple-950 dark:bg-purple-900/80 dark:text-purple-200 border-purple-950/20 dark:border-purple-400/30",
    defaultIcon: "🚀",
    defaultTag: "ACHIEVEMENTS",
  },
  indigo: {
    name: "Deep Indigo",
    hex: "#6366f1",
    bg: "bg-indigo-100/90 dark:bg-indigo-950/40",
    border: "border-black dark:border-indigo-400",
    shadow: "shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#6366f1]",
    hoverShadow: "hover:shadow-[5px_5px_0_#000] dark:hover:shadow-[5px_5px_0_#818cf8]",
    tape: "bg-indigo-300/90 dark:bg-indigo-500/60",
    valueText: "text-indigo-950 dark:text-indigo-200",
    labelText: "text-indigo-900 dark:text-indigo-300",
    sublabel: "text-indigo-800/80 dark:text-indigo-400/80",
    badgeBg: "bg-indigo-200/90 text-indigo-950 dark:bg-indigo-900/80 dark:text-indigo-200 border-indigo-950/20 dark:border-indigo-400/30",
    defaultIcon: "💡",
    defaultTag: "INSIGHTS",
  },
  orange: {
    name: "Sun Orange",
    hex: "#f97316",
    bg: "bg-orange-100/90 dark:bg-orange-950/40",
    border: "border-black dark:border-orange-400",
    shadow: "shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#f97316]",
    hoverShadow: "hover:shadow-[5px_5px_0_#000] dark:hover:shadow-[5px_5px_0_#fb923c]",
    tape: "bg-orange-300/90 dark:bg-orange-500/60",
    valueText: "text-orange-950 dark:text-orange-200",
    labelText: "text-orange-900 dark:text-orange-300",
    sublabel: "text-orange-800/80 dark:text-orange-400/80",
    badgeBg: "bg-orange-200/90 text-orange-950 dark:bg-orange-900/80 dark:text-orange-200 border-orange-950/20 dark:border-orange-400/30",
    defaultIcon: "🎯",
    defaultTag: "GOALS",
  },
  teal: {
    name: "Sea Teal",
    hex: "#14b8a6",
    bg: "bg-teal-100/90 dark:bg-teal-950/40",
    border: "border-black dark:border-teal-400",
    shadow: "shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#14b8a6]",
    hoverShadow: "hover:shadow-[5px_5px_0_#000] dark:hover:shadow-[5px_5px_0_#2dd4bf]",
    tape: "bg-teal-300/90 dark:bg-teal-500/60",
    valueText: "text-teal-950 dark:text-teal-200",
    labelText: "text-teal-900 dark:text-teal-300",
    sublabel: "text-teal-800/80 dark:text-teal-400/80",
    badgeBg: "bg-teal-200/90 text-teal-950 dark:bg-teal-900/80 dark:text-teal-200 border-teal-950/20 dark:border-teal-400/30",
    defaultIcon: "🔬",
    defaultTag: "RESEARCH",
  },
};

const COLOR_SEQUENCE = ["amber", "emerald", "cyan", "rose", "purple", "indigo", "orange", "teal"];
const BENCHMARK_TILTS = ["-rotate-1 sm:-rotate-2", "rotate-1 sm:rotate-2", "-rotate-1 sm:-rotate-1.5", "rotate-1 sm:rotate-2"];

export function getBenchmarkStickerTheme(
  st: { tag?: string; icon?: string; color?: string } | undefined,
  index: number
) {
  const chosenColor = (st?.color || "").toLowerCase().trim();
  let baseTheme = BENCHMARK_STICKER_COLOR_MAP[chosenColor];

  if (!baseTheme) {
    const foundByHex = Object.values(BENCHMARK_STICKER_COLOR_MAP).find(
      (t) => t.hex.toLowerCase() === chosenColor
    );
    if (foundByHex) {
      baseTheme = foundByHex;
    } else {
      const fallbackKey = COLOR_SEQUENCE[index % COLOR_SEQUENCE.length];
      baseTheme = BENCHMARK_STICKER_COLOR_MAP[fallbackKey];
    }
  }

  return {
    ...baseTheme,
    tilt: BENCHMARK_TILTS[index % BENCHMARK_TILTS.length],
    tag: st?.tag || baseTheme.defaultTag,
    icon: st?.icon !== undefined && st.icon !== "" ? st.icon : baseTheme.defaultIcon,
  };
}

export function renderSkillIcon(iconName?: string, className = "w-4 h-4 shrink-0") {
  const norm = (iconName || "").toLowerCase().trim();
  switch (norm) {
    case "brain":
    case "ai":
      return <Brain className={className} />;
    case "code":
    case "code2":
    case "dev":
      return <Code2 className={className} />;
    case "laptop":
    case "pc":
      return <Laptop className={className} />;
    case "terminal":
    case "cli":
    case "bash":
      return <Terminal className={className} />;
    case "git":
    case "folder":
    case "github":
      return <FolderGit2 className={className} />;
    case "database":
    case "sql":
      return <Database className={className} />;
    case "cpu":
    case "chip":
    case "hardware":
      return <Cpu className={className} />;
    case "sparkles":
    case "magic":
      return <Sparkles className={className} />;
    case "book":
    case "math":
    case "theory":
      return <BookOpen className={className} />;
    case "globe":
    case "web":
      return <Globe className={className} />;
    default:
      if (iconName && iconName.length <= 4) {
        return <span className="text-sm shrink-0 leading-none">{iconName}</span>;
      }
      return <Code2 className={className} />;
  }
}

export const SKILL_CARD_COLOR_MAP: Record<string, {
  name: string;
  hex: string;
  bg: string;
  border: string;
  shadow: string;
  hoverShadow: string;
  tape: string;
  badgeBg: string;
  starColor: string;
  chipHover: string;
  iconColor: string;
}> = {
  amber: {
    name: "Brand Amber",
    hex: "#f59e0b",
    bg: "bg-[#fffef7] dark:bg-[#15161e]",
    border: "border-2 border-black dark:border-amber-400/80",
    shadow: "shadow-[5px_5px_0_#f59e0b] dark:shadow-[5px_5px_0_#fbbf24]",
    hoverShadow: "hover:shadow-[7px_7px_0_#000] dark:hover:shadow-[7px_7px_0_#f59e0b]",
    tape: "bg-amber-300 dark:bg-amber-400",
    badgeBg: "bg-amber-100 text-amber-950 border-amber-300 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-700",
    starColor: "text-amber-500 dark:text-amber-400",
    chipHover: "hover:border-amber-500 hover:bg-amber-50/70 dark:hover:border-amber-400 dark:hover:bg-amber-950/40",
    iconColor: "text-amber-600 dark:text-amber-400",
  },
  emerald: {
    name: "Tech Emerald",
    hex: "#10b981",
    bg: "bg-[#fafffa] dark:bg-[#121815]",
    border: "border-2 border-black dark:border-emerald-400/80",
    shadow: "shadow-[5px_5px_0_#10b981] dark:shadow-[5px_5px_0_#34d399]",
    hoverShadow: "hover:shadow-[7px_7px_0_#000] dark:hover:shadow-[7px_7px_0_#10b981]",
    tape: "bg-emerald-300 dark:bg-emerald-400",
    badgeBg: "bg-emerald-100 text-emerald-950 border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-700",
    starColor: "text-emerald-500 dark:text-emerald-400",
    chipHover: "hover:border-emerald-500 hover:bg-emerald-50/70 dark:hover:border-emerald-400 dark:hover:bg-emerald-950/40",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
  indigo: {
    name: "Deep Indigo",
    hex: "#6366f1",
    bg: "bg-[#fafaff] dark:bg-[#151422]",
    border: "border-2 border-black dark:border-indigo-400/80",
    shadow: "shadow-[5px_5px_0_#6366f1] dark:shadow-[5px_5px_0_#818cf8]",
    hoverShadow: "hover:shadow-[7px_7px_0_#000] dark:hover:shadow-[7px_7px_0_#6366f1]",
    tape: "bg-indigo-300 dark:bg-indigo-400",
    badgeBg: "bg-indigo-100 text-indigo-950 border-indigo-300 dark:bg-indigo-950/70 dark:text-indigo-200 dark:border-indigo-700",
    starColor: "text-indigo-500 dark:text-indigo-400",
    chipHover: "hover:border-indigo-500 hover:bg-indigo-50/70 dark:hover:border-indigo-400 dark:hover:bg-indigo-950/40",
    iconColor: "text-indigo-600 dark:text-indigo-400",
  },
  cyan: {
    name: "Sci-Comp Cyan",
    hex: "#06b6d4",
    bg: "bg-[#f7feff] dark:bg-[#11181c]",
    border: "border-2 border-black dark:border-cyan-400/80",
    shadow: "shadow-[5px_5px_0_#06b6d4] dark:shadow-[5px_5px_0_#38bdf8]",
    hoverShadow: "hover:shadow-[7px_7px_0_#000] dark:hover:shadow-[7px_7px_0_#06b6d4]",
    tape: "bg-cyan-300 dark:bg-cyan-400",
    badgeBg: "bg-cyan-100 text-cyan-950 border-cyan-300 dark:bg-cyan-950/70 dark:text-cyan-200 dark:border-cyan-700",
    starColor: "text-cyan-500 dark:text-cyan-400",
    chipHover: "hover:border-cyan-500 hover:bg-cyan-50/70 dark:hover:border-cyan-400 dark:hover:bg-cyan-950/40",
    iconColor: "text-cyan-600 dark:text-cyan-400",
  },
  rose: {
    name: "Coral Rose",
    hex: "#f43f5e",
    bg: "bg-[#fff8fa] dark:bg-[#1c1216]",
    border: "border-2 border-black dark:border-rose-400/80",
    shadow: "shadow-[5px_5px_0_#f43f5e] dark:shadow-[5px_5px_0_#fb7185]",
    hoverShadow: "hover:shadow-[7px_7px_0_#000] dark:hover:shadow-[7px_7px_0_#f43f5e]",
    tape: "bg-rose-300 dark:bg-rose-400",
    badgeBg: "bg-rose-100 text-rose-950 border-rose-300 dark:bg-rose-950/70 dark:text-rose-200 dark:border-rose-700",
    starColor: "text-rose-500 dark:text-rose-400",
    chipHover: "hover:border-rose-500 hover:bg-rose-50/70 dark:hover:border-rose-400 dark:hover:bg-rose-950/40",
    iconColor: "text-rose-600 dark:text-rose-400",
  },
  purple: {
    name: "AI Violet",
    hex: "#8b5cf6",
    bg: "bg-[#faf5ff] dark:bg-[#171224]",
    border: "border-2 border-black dark:border-purple-400/80",
    shadow: "shadow-[5px_5px_0_#8b5cf6] dark:shadow-[5px_5px_0_#c084fc]",
    hoverShadow: "hover:shadow-[7px_7px_0_#000] dark:hover:shadow-[7px_7px_0_#8b5cf6]",
    tape: "bg-purple-300 dark:bg-purple-400",
    badgeBg: "bg-purple-100 text-purple-950 border-purple-300 dark:bg-purple-950/70 dark:text-purple-200 dark:border-purple-700",
    starColor: "text-purple-500 dark:text-purple-400",
    chipHover: "hover:border-purple-500 hover:bg-purple-50/70 dark:hover:border-purple-400 dark:hover:bg-purple-950/40",
    iconColor: "text-purple-600 dark:text-purple-400",
  },
  orange: {
    name: "Sun Orange",
    hex: "#f97316",
    bg: "bg-[#fffaf5] dark:bg-[#1a140f]",
    border: "border-2 border-black dark:border-orange-400/80",
    shadow: "shadow-[5px_5px_0_#f97316] dark:shadow-[5px_5px_0_#fb923c]",
    hoverShadow: "hover:shadow-[7px_7px_0_#000] dark:hover:shadow-[7px_7px_0_#f97316]",
    tape: "bg-orange-300 dark:bg-orange-400",
    badgeBg: "bg-orange-100 text-orange-950 border-orange-300 dark:bg-orange-950/70 dark:text-orange-200 dark:border-orange-700",
    starColor: "text-orange-500 dark:text-orange-400",
    chipHover: "hover:border-orange-500 hover:bg-orange-50/70 dark:hover:border-orange-400 dark:hover:bg-orange-950/40",
    iconColor: "text-orange-600 dark:text-orange-400",
  },
  teal: {
    name: "Sea Teal",
    hex: "#14b8a6",
    bg: "bg-[#f4fdfc] dark:bg-[#0f1918]",
    border: "border-2 border-black dark:border-teal-400/80",
    shadow: "shadow-[5px_5px_0_#14b8a6] dark:shadow-[5px_5px_0_#2dd4bf]",
    hoverShadow: "hover:shadow-[7px_7px_0_#000] dark:hover:shadow-[7px_7px_0_#14b8a6]",
    tape: "bg-teal-300 dark:bg-teal-400",
    badgeBg: "bg-teal-100 text-teal-950 border-teal-300 dark:bg-teal-950/70 dark:text-teal-200 dark:border-teal-700",
    starColor: "text-teal-500 dark:text-teal-400",
    chipHover: "hover:border-teal-500 hover:bg-teal-50/70 dark:hover:border-teal-400 dark:hover:bg-teal-950/40",
    iconColor: "text-teal-600 dark:text-teal-400",
  },
};

const SKILL_COLOR_SEQUENCE = ["amber", "emerald", "indigo", "cyan", "rose", "purple", "orange", "teal"];

export function getSkillGroupTheme(group: { color?: string } | undefined, idx: number) {
  const chosen = (group?.color || "").toLowerCase().trim();
  let theme = SKILL_CARD_COLOR_MAP[chosen];
  if (!theme) {
    const foundByHex = Object.values(SKILL_CARD_COLOR_MAP).find((t) => t.hex.toLowerCase() === chosen);
    if (foundByHex) {
      theme = foundByHex;
    } else {
      const fallbackKey = SKILL_COLOR_SEQUENCE[idx % SKILL_COLOR_SEQUENCE.length];
      theme = SKILL_CARD_COLOR_MAP[fallbackKey];
    }
  }
  return theme;
}

export function AboutSection({ id = "about" }: { id?: string }) {
  const { data: portfolio } = usePortfolio()
  const { personal, skills, experiences, socialLinks } = portfolio
  const quickStats = resolveSyncedQuickStats(portfolio)

  const aboutPhotoCandidates = React.useMemo(
    () => buildPhotoFallbackChain(personal?.aboutPhotoUrl, personal?.coverPhotoUrl),
    [personal?.aboutPhotoUrl, personal?.coverPhotoUrl]
  )
  const [failedAboutUrls, setFailedAboutUrls] = React.useState<string[]>([])
  const aboutPhotoSrc =
    aboutPhotoCandidates.find((src) => !failedAboutUrls.includes(src)) ||
    aboutPhotoCandidates[aboutPhotoCandidates.length - 1]
  const markAboutPhotoFailed = () => {
    setFailedAboutUrls((prev) =>
      prev.includes(aboutPhotoSrc) ? prev : [...prev, aboutPhotoSrc]
    )
  }

  const [isPhotoFlipped, setIsPhotoFlipped] = React.useState(false)
  const aboutPalette = usePhotoPalette(aboutPhotoSrc)
  const canFlipPhoto = personal?.enableAboutPhotoFlip !== false
  const isFlipped = canFlipPhoto && isPhotoFlipped
  const showFlipJob = personal?.showAboutFlipJob !== false
  const showFlipEdu = personal?.showAboutFlipEducation !== false
  const showFlipSocials = personal?.showAboutFlipSocials !== false

  const providedFlipSocials = React.useMemo(
    () =>
      resolveVisibleSocialLinks(socialLinks, personal.email).map((item) => ({
        ...item,
        icon: <SocialPlatformIcon platform={item.platform} className="w-3.5 h-3.5" />,
      })),
    [socialLinks, personal.email]
  )

  const flipJobTitle = (personal?.aboutFlipJobTitle || personal?.aboutCurrentWork || personal?.role || "").trim()
  const flipJobOrg = (personal?.aboutFlipJobOrg || personal?.aboutWorkPlace || "").trim()
  const flipJobPeriod = (personal?.aboutFlipJobPeriod || "Current").trim()
  const flipJobLocation = (personal?.aboutFlipJobLocation || personal?.location || "").trim()
  const flipJobSummary = (personal?.aboutFlipJobSummary || "").trim()

  const flipEduDegree = (personal?.aboutFlipEduDegree || personal?.aboutEducationDegree || personal?.degree || portfolio?.education?.degree || "").trim()
  const flipEduCollege = (personal?.aboutFlipEduCollege || personal?.aboutEducationCollege || personal?.college || portfolio?.education?.institution || "").trim()
  const flipEduPeriod = (personal?.aboutFlipEduPeriod || portfolio?.education?.duration || "").trim()
  const flipEduStatus = (personal?.aboutFlipEduStatus || personal?.year || portfolio?.education?.status || "").trim()
  const flipEduSummary = (personal?.aboutFlipEduSummary || "").trim()

  const showFlipExtra = personal?.showAboutFlipExtra !== false
  const flipExtraLabel = (
    personal?.aboutFlipExtraLabel !== undefined ? personal.aboutFlipExtraLabel : "Current Focus"
  ).trim()
  const flipExtraBadge = (
    personal?.aboutFlipExtraBadge !== undefined ? personal.aboutFlipExtraBadge : "Active"
  ).trim()
  const flipExtraTitle = (
    personal?.aboutFlipExtraTitle !== undefined
      ? personal.aboutFlipExtraTitle
      : "AI Systems & Scientific ML"
  ).trim()
  const flipExtraSummary = (personal?.aboutFlipExtraSummary || "").trim()
  const flipExtraTagsRaw =
    personal?.aboutFlipExtraTags !== undefined
      ? personal.aboutFlipExtraTags
      : "Python, PyTorch, ML, SQL"
  const flipExtraTags = flipExtraTagsRaw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 6)

  // ── Work & Leadership: Hanging ID Pass Rack + Click-to-Inspect Details ──
  const [selectedBadgeStopId, setSelectedBadgeStopId] = React.useState<string>("")
  const detailsPanelRef = React.useRef<HTMLDivElement | null>(null)
  const passRackRef = React.useRef<HTMLDivElement | null>(null)
  const passItemRefs = React.useRef<Record<string, HTMLDivElement | null>>({})
  const swipeTimerRef = React.useRef<number | null>(null)

  const isCurrentRoleItem = React.useCallback((exp: { isCurrent?: boolean; period?: string }) => {
    if (exp.isCurrent === true) return true
    if (exp.isCurrent === false) return false
    return Boolean(exp.period && /present|current|now|active/i.test(exp.period))
  }, [])

  const parseStartYear = (period?: string) => {
    if (!period) return 0
    const matches = period.match(/\b(19\d{2}|20\d{2})\b/g)
    return matches && matches.length > 0 ? Math.min(...matches.map(Number)) : 0
  }

  const parseEndYear = (period?: string) => {
    if (!period) return 0
    if (/present|current|now|active/i.test(period)) return 9999
    const matches = period.match(/\b(19\d{2}|20\d{2})\b/g)
    return matches && matches.length > 0 ? Math.max(...matches.map(Number)) : 0
  }

  // Custom Admin order when arranged, otherwise Present/Active roles FIRST, then newest-to-oldest
  const orderedJourneyStops = React.useMemo(() => {
    const raw = experiences || []
    return [...raw].sort((a, b) => {
      const aHasOrder = typeof a.sortOrder === "number"
      const bHasOrder = typeof b.sortOrder === "number"
      if (aHasOrder && bHasOrder && a.sortOrder !== b.sortOrder) {
        return (a.sortOrder as number) - (b.sortOrder as number)
      }
      if (aHasOrder !== bHasOrder) return aHasOrder ? -1 : 1
      const aCurr = isCurrentRoleItem(a)
      const bCurr = isCurrentRoleItem(b)
      if (aCurr !== bCurr) return aCurr ? -1 : 1
      const endDiff = parseEndYear(b.period) - parseEndYear(a.period)
      if (endDiff !== 0) return endDiff
      return parseStartYear(b.period) - parseStartYear(a.period)
    })
  }, [experiences, isCurrentRoleItem])

  const getCleanSkillChips = React.useCallback((skillsUsed?: string[]) => {
    if (!skillsUsed || skillsUsed.length === 0) return []
    return skillsUsed
      .map((s) => s.trim())
      .filter((s) => s.length > 0 && s.length <= 26 && s.split(/\s+/).length <= 3)
  }, [])

  const getDistinctHighlights = React.useCallback(
    (description: string, highlights?: string[]) => {
      if (!highlights || highlights.length === 0) return []
      const norm = (str: string) =>
        str.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()
      const descNorm = norm(description)
      return highlights
        .map((h) => h.trim())
        .filter((h) => {
          if (!h) return false
          const hNorm = norm(h)
          if (!descNorm) return true
          return hNorm !== descNorm && !descNorm.includes(hNorm) && !hNorm.includes(descNorm)
        })
    },
    []
  )

  const selectWorkPass = React.useCallback((stopId: string, scrollToDetails = false) => {
    setSelectedBadgeStopId(stopId)
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      passItemRefs.current[stopId]?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      })
    }
    if (scrollToDetails) {
      detailsPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
    }
  }, [])

  const openSpecificJourneyStop = (idx: number) => {
    if (orderedJourneyStops.length === 0) return
    const target = orderedJourneyStops[idx]
    if (!target) return
    const targetId = target.id || `stop-${idx}`
    selectWorkPass(targetId, true)
  }

  const handlePassRackScroll = React.useCallback(() => {
    if (typeof window === "undefined" || window.innerWidth >= 768) return
    if (swipeTimerRef.current) window.clearTimeout(swipeTimerRef.current)
    swipeTimerRef.current = window.setTimeout(() => {
      const rack = passRackRef.current
      if (!rack) return
      const rackRect = rack.getBoundingClientRect()
      const centerX = rackRect.left + rackRect.width / 2
      let bestId = ""
      let bestDist = Infinity
      orderedJourneyStops.forEach((exp, idx) => {
        const sId = exp.id || `stop-${idx}`
        const el = passItemRefs.current[sId]
        if (!el) return
        const r = el.getBoundingClientRect()
        const d = Math.abs(r.left + r.width / 2 - centerX)
        if (d < bestDist) {
          bestDist = d
          bestId = sId
        }
      })
      if (bestId) setSelectedBadgeStopId(bestId)
    }, 110)
  }, [orderedJourneyStops])

  React.useEffect(() => {
    return () => {
      if (swipeTimerRef.current) window.clearTimeout(swipeTimerRef.current)
    }
  }, [])

  const activeBadgeIndex = React.useMemo(() => {
    if (orderedJourneyStops.length === 0) return -1
    if (selectedBadgeStopId) {
      const foundIdx = orderedJourneyStops.findIndex(
        (stop, idx) => (stop.id || `stop-${idx}`) === selectedBadgeStopId
      )
      if (foundIdx !== -1) return foundIdx
    }
    return 0
  }, [orderedJourneyStops, selectedBadgeStopId])

  const activeBadgeExp = activeBadgeIndex >= 0 ? orderedJourneyStops[activeBadgeIndex] : null
  const activeBadgeStopId = activeBadgeExp
    ? activeBadgeExp.id || `stop-${activeBadgeIndex}`
    : ""
  const isActiveBadgeCurr = activeBadgeExp ? isCurrentRoleItem(activeBadgeExp) : false

  return (
    <section id={id} className="overflow-x-clip py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl xl:max-w-7xl mx-auto space-y-12 sm:space-y-16 scroll-mt-14">
      {/* ── HEADER ── */}
      <div className="pb-6 border-b-2 border-black dark:border-stone-800 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-black dark:text-white font-hero-heading inline-flex items-center gap-2 sm:gap-3 flex-wrap">
              <span>{personal.aboutHeading || "Behind the Terminal"}</span>
              {/* On phone: Cute idea spark doodle placed directly next to 'TERMINAL' */}
              <span className="inline-flex lg:hidden shrink-0 -mt-1 sm:-mt-2">
                <ThinkerLightbulbDoodle isPhone />
              </span>
            </h2>
            <svg className="w-48 sm:w-64 h-3 text-amber-500 overflow-visible" viewBox="0 0 240 10" fill="none" aria-hidden="true">
              <path d="M 2 6 Q 40 1 80 6 Q 120 11 160 5 Q 200 1 238 6" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
            </svg>
            <p className="text-xs sm:text-sm font-mono text-stone-700 dark:text-stone-300 leading-relaxed">
              {personal.aboutSubtitle || "Curious mind blending machine learning fundamentals with expressive software architecture. Here is who I am, how I build, and where I am headed."}
            </p>
          </div>

          {/* On laptop & desktop: keep the right-hand Thinker Doodle with speech bubble */}
          <div className="hidden lg:block self-start lg:self-end">
            <ThinkerLightbulbDoodle />
          </div>
        </div>
      </div>

      {/* ── PROFILE & BIO ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Unified Bespoke Physical Exhibition Frame (3D Flippable) */}
        <div className="lg:col-span-5 flex flex-col items-center sm:items-start space-y-3">
          {/* Top Washi Tape (Realistic artist tape holding frame to graph paper) */}
          <div className="w-28 sm:w-32 h-6 bg-[#fde047]/80 dark:bg-[#fde047]/45 border-t border-b border-black/25 shadow-xs rotate-[-1.5deg] mx-auto sm:ml-10 -mb-4 z-20 relative backdrop-blur-xs rounded-[2px] pointer-events-none" />

          {/* 3D Perspective Wrapper */}
          <div
            className="w-full max-w-[340px] sm:max-w-[380px] mx-auto sm:mx-0"
            style={{ perspective: "1300px" }}
          >
            <div
              role={canFlipPhoto ? "button" : undefined}
              tabIndex={canFlipPhoto ? 0 : undefined}
              aria-pressed={canFlipPhoto ? isFlipped : undefined}
              aria-label={
                canFlipPhoto
                  ? isFlipped
                    ? "Show front portrait card"
                    : "Flip card to view current job and education details"
                  : undefined
              }
              onClick={() => {
                if (canFlipPhoto) setIsPhotoFlipped((prev) => !prev)
              }}
              onKeyDown={(e) => {
                if (!canFlipPhoto) return
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  setIsPhotoFlipped((prev) => !prev)
                }
              }}
              className={`relative w-full transition-transform duration-700 [transform-style:preserve-3d] ${
                canFlipPhoto ? "cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-2xl" : ""
              }`}
              style={{
                transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {/* ── FRONT FACE: Exhibition Portrait Frame ── */}
              <div
                className={`relative group w-full rounded-2xl bg-[#fffdfa] dark:bg-[#13141b] border-2 sm:border-3 border-black dark:border-white shadow-[8px_8px_0_#000] dark:shadow-[8px_8px_0_#fff] p-4 sm:p-5 space-y-3.5 transition-all duration-300 [backface-visibility:hidden] ${
                  isFlipped ? "pointer-events-none" : "pointer-events-auto hover:-translate-y-1 hover:shadow-[10px_10px_0_#000] dark:hover:shadow-[10px_10px_0_#fff]"
                }`}
              >
                {/* Top Inset Photo Recess */}
                <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden border-2 border-black/20 dark:border-white/20 bg-stone-200 dark:bg-stone-900 shadow-inner group">
                  {(personal?.aboutPhotoZoom ?? 1) < 1 && (
                    <Image
                      src={aboutPhotoSrc}
                      alt=""
                      fill
                      unoptimized
                      aria-hidden="true"
                      className="object-cover scale-115 blur-xl opacity-45 pointer-events-none select-none"
                    />
                  )}
                  <Image
                    key={aboutPhotoSrc}
                    src={aboutPhotoSrc}
                    alt={personal.name}
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 640px) 320px, 380px"
                    className="transition-transform duration-300 select-none"
                    style={getPhotoFramingStyle(
                      personal.aboutPhotoZoom,
                      personal.aboutPhotoPositionX,
                      personal.aboutPhotoPositionY
                    )}
                    onError={markAboutPhotoFailed}
                  />

                  {/* Photo Corner Mounting Brackets */}
                  <div className="absolute top-1.5 left-1.5 w-3.5 h-3.5 border-t-2 border-l-2 border-black/60 dark:border-white/60 pointer-events-none" />
                  <div className="absolute top-1.5 right-1.5 w-3.5 h-3.5 border-t-2 border-r-2 border-black/60 dark:border-white/60 pointer-events-none" />
                  <div className="absolute bottom-1.5 left-1.5 w-3.5 h-3.5 border-b-2 border-l-2 border-black/60 dark:border-white/60 pointer-events-none" />
                  <div className="absolute bottom-1.5 right-1.5 w-3.5 h-3.5 border-b-2 border-r-2 border-black/60 dark:border-white/60 pointer-events-none" />
                </div>

                {/* ── Integrated Lower Chin (Inside the SAME frame) ── */}
                <div className="pt-2.5 border-t-2 border-dashed border-stone-300 dark:border-stone-700/80 space-y-2.5">
                  {/* Signature Name on Photo Mount */}
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-signature text-3xl sm:text-4xl font-bold tracking-wide italic text-black dark:text-white leading-tight select-none rotate-[-1deg]">
                      {personal.name || "Harsh Aryan"}
                    </h3>
                  </div>

                  {/* Current Role & Organization: Unified Live Status Module */}
                  {personal.showAboutRole !== false && (Boolean(personal.aboutCurrentWork || personal.role) || Boolean(personal.aboutWorkPlace)) && (() => {
                    const rawRole = (personal.aboutCurrentWork || personal.role || "").trim();
                    const workplace = (personal.aboutWorkPlace || "").trim();
                    
                    // If workplace exists and role already includes "@ workplace", avoid duplication
                    const displayRole = workplace && rawRole.toLowerCase().includes(`@ ${workplace.toLowerCase()}`)
                      ? rawRole.replace(new RegExp(`\\s*@\\s*${workplace}`, 'i'), '').trim()
                      : rawRole;

                    const track = resolveRoleTrack(
                      rawRole,
                      workplace,
                      personal.aboutRoleType,
                      personal.coverRoleTrackColor,
                      personal.aboutRoleStatusText,
                      personal.aboutRoleIcon,
                      personal.aboutRoleCardStyle
                    );
                    const tagText = (personal.aboutRoleTag || "").trim() || track.defaultTag;

                    return (
                      <div
                        className="group/roleCard relative w-full overflow-hidden rounded-xl p-3 border-2 border-black dark:border-white shadow-[3.5px_3.5px_0_#000] dark:shadow-[3.5px_3.5px_0_#fff] bg-[#fffdfa] dark:bg-stone-900 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[4.5px_4.5px_0_#000] dark:hover:shadow-[4.5px_4.5px_0_#fff]"
                        style={track.cardStyle}
                      >
                        <div 
                          className="absolute inset-0 opacity-[0.06] dark:opacity-[0.12] pointer-events-none"
                          style={{
                            backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`,
                            backgroundSize: '8px 8px',
                          }}
                        />

                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent -translate-x-full group-hover/roleCard:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none" />

                        <div className="relative z-10 flex items-center justify-between gap-2 pb-1.5 border-b border-black/10 dark:border-white/10">
                          <div className="flex items-center gap-1.5">
                            <span className="relative flex h-2 w-2">
                              <span
                                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                                style={{ backgroundColor: track.activeColor }}
                              />
                              <span
                                className="relative inline-flex rounded-full h-2 w-2"
                                style={{
                                  backgroundColor: track.activeColor,
                                  boxShadow: `0 0 0 2px ${track.activeColor}33`,
                                }}
                              />
                            </span>
                            <span
                              className="font-mono text-[9.5px] font-black uppercase tracking-wider flex items-center gap-1.5"
                              style={{ color: track.activeColor }}
                            >
                              {track.icon}
                              <span>{track.label}</span>
                            </span>
                          </div>
                          {Boolean(tagText) && (
                            <span
                              className="font-mono text-[8px] sm:text-[8.5px] font-black uppercase tracking-wider px-2 py-0.5 rounded border shadow-2xs"
                              style={track.tagStyle}
                            >
                              {tagText}
                            </span>
                          )}
                        </div>

                        <div className="relative z-10 pt-2 flex flex-wrap items-center gap-2">
                          {Boolean(displayRole) && (
                            <span className="font-['Space_Grotesk'] text-xs sm:text-[13px] font-black uppercase tracking-tight text-black dark:text-white leading-tight">
                              {displayRole}
                            </span>
                          )}

                          {Boolean(workplace) && (
                            <span
                              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md font-mono text-[10.5px] sm:text-[11px] font-black tracking-wide border shadow-2xs"
                              style={track.workplaceBadgeStyle}
                            >
                              <span
                                className="font-sans font-bold text-xs"
                                style={track.workplaceAtStyle}
                              >
                                @
                              </span>
                              <span className="text-stone-900 dark:text-stone-100">{workplace}</span>
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })()}

                  {/* Current Education & Degree: Unified Academic Module (Hide / Unhideable) */}
                  {personal.showEducationBadge !== false && (Boolean(personal.aboutEducationDegree || personal.degree) || Boolean(personal.aboutEducationCollege || personal.college)) && (() => {
                    const rawDegree = (personal.aboutEducationDegree || personal.degree || "").trim();
                    const college = (personal.aboutEducationCollege || personal.college || "").trim();

                    const displayDegree = college && rawDegree.toLowerCase().includes(`@ ${college.toLowerCase()}`)
                      ? rawDegree.replace(new RegExp(`\\s*@\\s*${college}`, 'i'), '').trim()
                      : rawDegree;

                    return (
                      <div className="group/eduCard relative w-full overflow-hidden rounded-xl bg-gradient-to-br from-sky-50/90 via-indigo-50/60 to-blue-50/90 dark:from-[#151a2d] dark:via-[#1c223c] dark:to-[#151a2d] p-2.5 border-2 border-black dark:border-white shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#fff] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#000] dark:hover:shadow-[4px_4px_0_#fff]">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent -translate-x-full group-hover/eduCard:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none" />

                        <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-black/10 dark:border-white/10">
                          <div className="flex items-center gap-1.5">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500 ring-2 ring-sky-500/20" />
                            </span>
                            <span className="font-mono text-[9.5px] font-black uppercase tracking-wider text-sky-700 dark:text-sky-400 flex items-center gap-1">
                              <GraduationCap className="w-3 h-3 text-sky-600 dark:text-sky-400" />
                              <span>Education &middot; Current</span>
                            </span>
                          </div>
                          {Boolean(college) && (
                            <span className="font-mono text-[8.5px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                              Campus
                            </span>
                          )}
                        </div>

                        <div className="pt-1.5 flex flex-wrap items-center gap-1.5">
                          {Boolean(displayDegree) && (
                            <span className="font-['Space_Grotesk'] text-xs sm:text-[13px] font-black uppercase tracking-tight text-black dark:text-white leading-tight">
                              {displayDegree}
                            </span>
                          )}

                          {Boolean(college) && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-200/90 dark:bg-sky-900/60 border border-sky-950/25 dark:border-sky-400/30 font-mono text-[10.5px] sm:text-[11px] font-black tracking-wide text-sky-950 dark:text-sky-200 shadow-2xs">
                              <span className="text-sky-700 dark:text-sky-400 font-sans font-bold text-xs">@</span>
                              <span>{college}</span>
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })()}

                  {/* Location + Flip Trigger */}
                  {(personal.location || canFlipPhoto) && (
                    <div className="pt-2 border-t border-stone-200 dark:border-stone-800/80 flex items-center justify-between gap-2 text-[11px] font-mono text-stone-600 dark:text-stone-400">
                      {personal.location ? (
                        <div className="flex items-center gap-1.5 min-w-0">
                          <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                          <span className="truncate">{personal.location}</span>
                        </div>
                      ) : (
                        <span />
                      )}

                      {canFlipPhoto && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800/90 border border-black/15 dark:border-white/20 text-[10px] font-bold text-stone-700 dark:text-stone-200 shrink-0 group-hover:bg-amber-100 dark:group-hover:bg-stone-700 transition-colors">
                          <RotateCw className="w-3 h-3" />
                          <span>Flip</span>
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* ── BACK FACE: Photo-Synchronized Adaptive Specimen Ticket & Timeline Dossier ── */}
              {canFlipPhoto && (
                <div
                  className={`absolute inset-0 w-full h-full rounded-2xl bg-[#fffdf8] dark:bg-[#0e1017] text-stone-900 dark:text-[#f5f2eb] border-2 sm:border-3 border-black dark:border-white/85 shadow-[8px_8px_0_#000] dark:shadow-[8px_8px_0_#fff] flex flex-col justify-between overflow-hidden [backface-visibility:hidden] ${
                    isFlipped ? "pointer-events-auto" : "pointer-events-none"
                  }`}
                  style={{ transform: "rotateY(180deg)" }}
                >
                  {/* Subtle Blurred Photo Bleed Backdrop so the back breathes the portrait's colors */}
                  {aboutPhotoSrc && (
                    <Image
                      src={aboutPhotoSrc}
                      alt=""
                      fill
                      unoptimized
                      aria-hidden="true"
                      className="object-cover scale-125 blur-3xl opacity-[0.11] dark:opacity-[0.16] saturate-150 pointer-events-none select-none"
                    />
                  )}

                  {/* Top Photo-Synced Chromatic Specimen Stripe */}
                  <div
                    aria-hidden="true"
                    className="relative z-20 h-1.5 w-full shrink-0 border-b border-black/15 dark:border-white/15"
                    style={{ background: aboutPalette.gradient }}
                  />

                  {/* Soft Adaptive Corner Washes & Photo-Tinted Registration Frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-14 -right-14 w-48 h-48 rounded-full blur-2xl"
                    style={{
                      background: `radial-gradient(circle, ${hexToRgba(aboutPalette.dominant, 0.34)} 0%, transparent 72%)`,
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-14 -left-14 w-48 h-48 rounded-full blur-2xl"
                    style={{
                      background: `radial-gradient(circle, ${hexToRgba(aboutPalette.secondary, 0.3)} 0%, transparent 72%)`,
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 top-4 rounded-xl border"
                    style={{ borderColor: hexToRgba(aboutPalette.dominant, 0.28) }}
                  />

                  {/* Top Section: Masthead + Connected Timeline Track */}
                  <div className="relative z-10 p-4 sm:p-5 pb-2 pt-3 flex-1 flex flex-col justify-between min-h-0">
                    {/* Header: Orbital Mini Portrait + Name + Palette Swatches + Flip Pill */}
                    <div
                      className="flex items-center justify-between gap-2 pb-2.5 border-b"
                      style={{ borderColor: hexToRgba(aboutPalette.dominant, 0.22) }}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className="relative w-9 h-9 rounded-full overflow-hidden border-2 bg-stone-200 dark:bg-stone-800 shrink-0"
                          style={{
                            borderColor: aboutPalette.dominant,
                            boxShadow: `0 0 0 3px ${hexToRgba(aboutPalette.dominant, 0.22)}`,
                          }}
                        >
                          <Image
                            src={aboutPhotoSrc}
                            alt={personal.name || "Harsh Aryan"}
                            fill
                            unoptimized
                            sizes="36px"
                            className="object-cover"
                            style={getPhotoFramingStyle(
                              personal.aboutPhotoZoom,
                              personal.aboutPhotoPositionX,
                              personal.aboutPhotoPositionY
                            )}
                            onError={markAboutPhotoFailed}
                          />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-signature text-xl sm:text-2xl font-bold text-black dark:text-[#f7f4ec] leading-none truncate">
                            {personal.name || "Harsh Aryan"}
                          </h4>
                        </div>
                      </div>

                      <span
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black text-white dark:bg-white/[0.12] dark:text-white border border-black dark:border-white/25 font-mono text-[9px] font-black uppercase tracking-wider shrink-0 transition-transform"
                        style={{ boxShadow: `2px 2px 0 ${aboutPalette.dominant}` }}
                      >
                        <RotateCw className="w-2.5 h-2.5" />
                        <span>Front</span>
                      </span>
                    </div>

                    {/* Connected Vertical Timeline Track Harmonized to Photo Colors */}
                    <div className="relative flex-1 flex flex-col justify-center py-2 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                      {(() => {
                        const hasJobNode =
                          showFlipJob &&
                          (Boolean(flipJobTitle) || Boolean(flipJobOrg) || Boolean(flipJobSummary));
                        const hasEduNode =
                          showFlipEdu &&
                          (Boolean(flipEduDegree) || Boolean(flipEduCollege) || Boolean(flipEduSummary));
                        const hasExtraNode =
                          showFlipExtra &&
                          (Boolean(flipExtraTitle) || Boolean(flipExtraSummary) || flipExtraTags.length > 0);
                        const activeNodesCount =
                          (hasJobNode ? 1 : 0) + (hasEduNode ? 1 : 0) + (hasExtraNode ? 1 : 0);

                        if (activeNodesCount === 0) {
                          return (
                            /* Photo-Synced Editorial Spotlight Card when all timeline nodes are hidden */
                            <div
                              className="relative overflow-hidden rounded-2xl border-2 bg-white/80 dark:bg-white/[0.05] backdrop-blur-md p-4 text-center space-y-2.5 shadow-sm"
                              style={{
                                borderColor: hexToRgba(aboutPalette.dominant, 0.45),
                                backgroundImage: `linear-gradient(135deg, ${hexToRgba(aboutPalette.dominant, 0.12)} 0%, ${hexToRgba(aboutPalette.secondary, 0.1)} 100%)`,
                              }}
                            >
                              <div
                                aria-hidden="true"
                                className="absolute inset-x-0 top-0 h-1"
                                style={{ background: aboutPalette.gradient }}
                              />
                              <div
                                className="w-8 h-8 rounded-full mx-auto flex items-center justify-center border"
                                style={{
                                  backgroundColor: hexToRgba(aboutPalette.dominant, 0.18),
                                  borderColor: hexToRgba(aboutPalette.dominant, 0.45),
                                  color: aboutPalette.dominant,
                                }}
                              >
                                <Sparkles className="w-4 h-4" />
                              </div>
                              <p className="font-['Space_Grotesk'] text-xs sm:text-[13px] font-bold text-stone-900 dark:text-stone-100 leading-relaxed">
                                &ldquo;{personal.headline || "Profile details can be customized from the Admin Panel."}&rdquo;
                              </p>
                              <div className="flex items-center justify-center gap-1.5 pt-0.5">
                                <span
                                  className="h-1 w-8 rounded-full"
                                  style={{ background: aboutPalette.gradient }}
                                />
                              </div>
                            </div>
                          );
                        }

                        return (
                          <div className="relative pl-6 space-y-3.5">
                            {/* Refined Vertical Architectural Timeline Spine */}
                            {activeNodesCount >= 2 && (
                              <div
                                aria-hidden="true"
                                className="absolute left-[7px] top-3.5 bottom-3.5 w-[2px] rounded-full opacity-70"
                                style={{
                                  background: `linear-gradient(180deg, ${aboutPalette.dominant}, ${aboutPalette.secondary}, ${aboutPalette.accent})`,
                                }}
                              />
                            )}

                            {/* Track Node 01: Current Job */}
                            {hasJobNode && (
                              <div className="group/node relative space-y-1.5">
                                <span
                                  aria-hidden="true"
                                  className="absolute -left-6 top-0.5 w-4 h-4 rounded-full bg-[var(--surface)] border-2 flex items-center justify-center shadow-xs"
                                  style={{ borderColor: aboutPalette.dominant }}
                                >
                                  <span
                                    className="w-1.5 h-1.5 rounded-full animate-pulse motion-reduce:animate-none"
                                    style={{ backgroundColor: aboutPalette.dominant }}
                                  />
                                </span>

                                <div className="flex items-center justify-between gap-2 font-mono">
                                  <span className="inline-flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.16em] text-[var(--foreground)]">
                                    <span className="opacity-40 font-bold">01</span>
                                    <span className="opacity-30">/</span>
                                    <Briefcase className="w-2.5 h-2.5 shrink-0" style={{ color: aboutPalette.dominant }} aria-hidden="true" />
                                    <span>Current Role</span>
                                  </span>
                                  {flipJobPeriod && (
                                    <span
                                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[8.5px] font-black uppercase tracking-wider text-[var(--foreground)] leading-none"
                                      style={{
                                        backgroundColor: hexToRgba(aboutPalette.dominant, 0.14),
                                        borderColor: hexToRgba(aboutPalette.dominant, 0.45),
                                      }}
                                    >
                                      {flipJobPeriod}
                                    </span>
                                  )}
                                </div>

                                <div
                                  className="relative flex items-stretch gap-2.5 rounded-2xl bg-[var(--surface)] border-[1.5px] border-[var(--border)]/20 dark:border-white/15 px-3 py-2.5 transition-transform duration-150 group-hover/node:-translate-y-0.5"
                                  style={{
                                    boxShadow: `3px 3px 0 ${hexToRgba(aboutPalette.dominant, 0.28)}`,
                                  }}
                                >
                                  <span
                                    aria-hidden="true"
                                    className="w-1 rounded-full shrink-0"
                                    style={{ backgroundColor: aboutPalette.dominant }}
                                  />
                                  <div className="flex-1 min-w-0 space-y-1.5">
                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                      {flipJobTitle && (
                                        <span className="text-[15px] sm:text-[16px] font-bold tracking-[-0.025em] text-[var(--foreground)] leading-tight" style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif" }}>
                                          {flipJobTitle}
                                        </span>
                                      )}
                                      {flipJobOrg && (
                                        <span
                                          className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full border font-mono text-[9px] font-black tracking-wide text-[var(--foreground)] leading-none"
                                          style={{
                                            backgroundColor: hexToRgba(aboutPalette.dominant, 0.14),
                                            borderColor: hexToRgba(aboutPalette.dominant, 0.42),
                                          }}
                                        >
                                          <span className="font-sans font-bold" style={{ color: aboutPalette.dominant }} aria-hidden="true">@</span>
                                          <span>{flipJobOrg}</span>
                                        </span>
                                      )}
                                    </div>

                                    {flipJobLocation && (
                                      <div className="flex items-center gap-1 font-mono text-[9.5px] font-semibold text-[var(--muted-foreground)] leading-none">
                                        <MapPin className="w-2.5 h-2.5 shrink-0" style={{ color: aboutPalette.accent }} aria-hidden="true" />
                                        <span>{flipJobLocation}</span>
                                      </div>
                                    )}

                                    {flipJobSummary && (
                                      <p className="pt-1.5 border-t border-dashed border-[var(--divider)] text-[11px] font-medium text-[var(--muted-foreground)] leading-relaxed line-clamp-2" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
                                        {flipJobSummary}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              </div>
                            )}

                            {/* Track Node 02: Current Education */}
                            {hasEduNode && (
                              <div className="group/node relative space-y-1.5">
                                <span
                                  aria-hidden="true"
                                  className="absolute -left-6 top-0.5 w-4 h-4 rounded-full bg-[var(--surface)] border-2 flex items-center justify-center shadow-xs"
                                  style={{ borderColor: aboutPalette.secondary }}
                                >
                                  <span
                                    className="w-1.5 h-1.5 rounded-full"
                                    style={{ backgroundColor: aboutPalette.secondary }}
                                  />
                                </span>

                                <div className="flex items-center justify-between gap-2 font-mono">
                                  <span className="inline-flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.16em] text-[var(--foreground)]">
                                    <span className="opacity-40 font-bold">02</span>
                                    <span className="opacity-30">/</span>
                                    <GraduationCap className="w-3 h-3 shrink-0" style={{ color: aboutPalette.secondary }} aria-hidden="true" />
                                    <span>Education</span>
                                  </span>
                                  {(flipEduPeriod || flipEduStatus) && (
                                    <span
                                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[8.5px] font-black uppercase tracking-wider text-[var(--foreground)] leading-none"
                                      style={{
                                        backgroundColor: hexToRgba(aboutPalette.secondary, 0.14),
                                        borderColor: hexToRgba(aboutPalette.secondary, 0.45),
                                      }}
                                    >
                                      {flipEduPeriod || flipEduStatus}
                                    </span>
                                  )}
                                </div>

                                <div
                                  className="relative flex items-stretch gap-2.5 rounded-2xl bg-[var(--surface)] border-[1.5px] border-[var(--border)]/20 dark:border-white/15 px-3 py-2.5 transition-transform duration-150 group-hover/node:-translate-y-0.5"
                                  style={{
                                    boxShadow: `3px 3px 0 ${hexToRgba(aboutPalette.secondary, 0.28)}`,
                                  }}
                                >
                                  <span
                                    aria-hidden="true"
                                    className="w-1 rounded-full shrink-0"
                                    style={{ backgroundColor: aboutPalette.secondary }}
                                  />
                                  <div className="flex-1 min-w-0 space-y-1.5">
                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                      {flipEduDegree && (
                                        <span className="text-[15px] sm:text-[16px] font-bold tracking-[-0.025em] text-[var(--foreground)] leading-tight" style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif" }}>
                                          {flipEduDegree}
                                        </span>
                                      )}
                                      {flipEduCollege && (
                                        <span
                                          className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full border font-mono text-[9px] font-black tracking-wide text-[var(--foreground)] leading-none"
                                          style={{
                                            backgroundColor: hexToRgba(aboutPalette.secondary, 0.14),
                                            borderColor: hexToRgba(aboutPalette.secondary, 0.42),
                                          }}
                                        >
                                          <span className="font-sans font-bold" style={{ color: aboutPalette.secondary }} aria-hidden="true">@</span>
                                          <span>{flipEduCollege}</span>
                                        </span>
                                      )}
                                    </div>

                                    {flipEduStatus && flipEduPeriod && (
                                      <div className="inline-flex items-center gap-1.5 font-mono text-[9.5px] font-semibold text-[var(--muted-foreground)] leading-none">
                                        <span className="w-1.5 h-1.5 rounded-full shrink-0 opacity-75" style={{ backgroundColor: aboutPalette.secondary }} aria-hidden="true" />
                                        <span>{flipEduStatus}</span>
                                      </div>
                                    )}

                                    {flipEduSummary && (
                                      <p className="pt-1.5 border-t border-dashed border-[var(--divider)] text-[11px] font-medium text-[var(--muted-foreground)] leading-relaxed line-clamp-2" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
                                        {flipEduSummary}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              </div>
                            )}

                            {/* Track Node 03: Customizable Focus / Highlight / Stack Section */}
                            {hasExtraNode && (
                              <div className="group/node relative space-y-1.5">
                                <span
                                  aria-hidden="true"
                                  className="absolute -left-6 top-0.5 w-4 h-4 rounded-full bg-[var(--surface)] border-2 flex items-center justify-center shadow-xs"
                                  style={{ borderColor: aboutPalette.accent }}
                                >
                                  <span
                                    className="w-1.5 h-1.5 rounded-full"
                                    style={{ backgroundColor: aboutPalette.accent }}
                                  />
                                </span>

                                <div className="flex items-center justify-between gap-2 font-mono">
                                  <span className="inline-flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.16em] text-[var(--foreground)]">
                                    <span className="opacity-40 font-bold">03</span>
                                    <span className="opacity-30">/</span>
                                    <Sparkles className="w-2.5 h-2.5 shrink-0" style={{ color: aboutPalette.accent }} aria-hidden="true" />
                                    <span>{flipExtraLabel || "Highlights"}</span>
                                  </span>
                                  {flipExtraBadge && (
                                    <span
                                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[8.5px] font-black uppercase tracking-wider text-[var(--foreground)] leading-none"
                                      style={{
                                        backgroundColor: hexToRgba(aboutPalette.accent, 0.14),
                                        borderColor: hexToRgba(aboutPalette.accent, 0.45),
                                      }}
                                    >
                                      {flipExtraBadge}
                                    </span>
                                  )}
                                </div>

                                <div
                                  className="relative flex items-stretch gap-2.5 rounded-2xl bg-[var(--surface)] border-[1.5px] border-[var(--border)]/20 dark:border-white/15 px-3 py-2.5 transition-transform duration-150 group-hover/node:-translate-y-0.5"
                                  style={{
                                    boxShadow: `3px 3px 0 ${hexToRgba(aboutPalette.accent, 0.28)}`,
                                  }}
                                >
                                  <span
                                    aria-hidden="true"
                                    className="w-1 rounded-full shrink-0"
                                    style={{ backgroundColor: aboutPalette.accent }}
                                  />
                                  <div className="flex-1 min-w-0 space-y-1.5">
                                    {flipExtraTitle && (
                                      <div className="text-[14.5px] sm:text-[15.5px] font-bold tracking-[-0.025em] text-[var(--foreground)] leading-tight" style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif" }}>
                                        {flipExtraTitle}
                                      </div>
                                    )}

                                    {flipExtraSummary && (
                                      <p className="text-[11px] font-medium text-[var(--muted-foreground)] leading-relaxed line-clamp-2" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
                                        {flipExtraSummary}
                                      </p>
                                    )}

                                    {flipExtraTags.length > 0 && (
                                      <div className="flex flex-wrap gap-1.5 pt-1 border-t border-dashed border-[var(--divider)]">
                                        {flipExtraTags.map((tag) => (
                                          <span
                                            key={tag}
                                            className="px-2 py-0.5 rounded-lg border font-mono text-[9px] font-bold tracking-tight text-[var(--foreground)] leading-none"
                                            style={{
                                              backgroundColor: hexToRgba(aboutPalette.accent, 0.12),
                                              borderColor: hexToRgba(aboutPalette.accent, 0.4),
                                              boxShadow: `1.5px 1.5px 0 ${hexToRgba(aboutPalette.accent, 0.25)}`,
                                            }}
                                          >
                                            {tag}
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })()}
                    </div>
                  </div>

                  {/* Clean Footer Dock: Inset Dashed Divider + Brand-Kit Socials & Flip Bar */}
                  <div className="relative z-10 shrink-0 mt-auto">
                    <div className="mx-4 sm:mx-5 border-t border-dashed border-[var(--divider)]" aria-hidden="true" />

                    <div className="px-4 sm:px-5 pt-3 pb-3.5 space-y-2.5 bg-[var(--background)]/70 dark:bg-white/[0.025]">
                      {showFlipSocials && providedFlipSocials.length > 0 && (
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-[0.16em] text-[var(--muted-foreground)] shrink-0">
                            <span>Connect</span>
                            <span className="text-[var(--highlight-text)]" aria-hidden="true">✦</span>
                          </span>

                          <div className="flex flex-wrap items-center justify-end gap-1.5">
                            {providedFlipSocials.map((item) => (
                              <a
                                key={item.id}
                                href={item.href}
                                target={item.platform === "email" ? undefined : "_blank"}
                                rel={item.platform === "email" ? undefined : "noopener noreferrer"}
                                onClick={(e) => e.stopPropagation()}
                                title={item.label}
                                aria-label={item.label}
                                className="w-8 h-8 rounded-xl border-[1.5px] border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] shadow-[2px_2px_0_var(--border)] flex items-center justify-center transition-all duration-150 hover:-translate-y-0.5 hover:bg-[var(--brand-primary)] hover:text-[#171717] hover:border-[#171717] hover:shadow-[2.5px_2.5px_0_#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-indigo)]"
                              >
                                {item.icon}
                              </a>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-2 pt-0.5">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium text-[var(--muted-foreground)] truncate">
                          <MapPin className="w-3 h-3 shrink-0 text-[var(--brand-rose)]" aria-hidden="true" />
                          <span className="truncate">{(personal.location || "India").replace(/,(\S)/g, ", $1")}</span>
                        </span>

                        <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-[var(--divider)] bg-[var(--surface)] text-[var(--muted-foreground)] font-mono text-[8.5px] font-bold uppercase tracking-wider leading-none">
                          Flip back ↺
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Statement, Bio with Live Highlighter, and Quick Stats */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-4 text-sm sm:text-base text-stone-800 dark:text-stone-200 leading-relaxed font-sans">
            {(() => {
              const pColor = (personal.aboutPersonaColor || "#f59e0b").trim();
              const pHeading = (
                personal.aboutPersonaHeading !== undefined
                  ? personal.aboutPersonaHeading
                  : "Persona"
              ).trim();
              const pBadge = (
                personal.aboutPersonaBadge !== undefined
                  ? personal.aboutPersonaBadge
                  : "STATEMENT"
              ).trim();
              if (!pHeading && !pBadge) return null;
              return (
                <div className="flex items-center gap-3 pb-0.5 flex-wrap">
                  {pHeading && (
                    <span
                      className="font-hero-heading text-2xl sm:text-3xl font-black uppercase tracking-tight"
                      style={{ color: pColor }}
                    >
                      {pHeading}
                    </span>
                  )}
                  {pBadge && (
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--surface)] border font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-[var(--muted-foreground)] leading-none select-none"
                      style={{
                        borderColor: hexToRgba(pColor, 0.45),
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: pColor }}
                        aria-hidden="true"
                      />
                      <span>{pBadge}</span>
                    </span>
                  )}
                </div>
              );
            })()}
            <div className="font-semibold text-lg sm:text-xl text-black dark:text-white leading-snug">
              <FormattedHighlightedText
                text={personal.headline}
                highlightKeywords={personal.aboutHighlightedWords}
                highlightColor={personal.aboutHighlightColor}
              />
            </div>
            <div className="space-y-3 pt-1 text-stone-700 dark:text-stone-300">
              <FormattedHighlightedText
                text={personal.bio}
                highlightKeywords={personal.aboutHighlightedWords}
                highlightColor={personal.aboutHighlightColor}
              />
            </div>
          </div>

          {/* Quick Stats Grid (Colourful Sketchbook Sticker Cards — Dynamically Synced) */}
          {quickStats.length > 0 && (
          <div className="space-y-3 pt-3">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-mono text-[10px] sm:text-[11px] font-black uppercase tracking-wider shadow-[2px_2px_0_#f59e0b] -rotate-1 select-none">
                <span>🏷️</span>
                <span>KEY BENCHMARKS</span>
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5 pt-1.5">
              {quickStats?.map((st, i) => {
                const theme = getBenchmarkStickerTheme(st, i);
                return (
                  <div
                    key={i}
                    className={`group relative pt-3.5 pb-2.5 px-3 sm:px-3.5 rounded-2xl border-2 ${theme.border} ${theme.bg} ${theme.shadow} ${theme.hoverShadow} ${theme.tilt} transition-all duration-200 hover:rotate-0 hover:-translate-y-1.5 hover:scale-[1.03] select-none cursor-default`}
                  >
                    {/* Realistic Washi Tape pinned at top */}
                    <div
                      className={`absolute -top-1.5 left-1/2 -translate-x-1/2 w-10 sm:w-12 h-2.5 ${theme.tape} border border-black/25 dark:border-white/20 shadow-xs rotate-[-1deg] rounded-xs backdrop-blur-xs pointer-events-none z-10`}
                      aria-hidden="true"
                    />

                    {/* Top Row: Mini Tag Badge & Index */}
                    <div className="flex items-center justify-between gap-1 mb-1.5">
                      <span
                        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[8.5px] sm:text-[9px] font-mono font-black uppercase tracking-wider border ${theme.badgeBg}`}
                      >
                        {theme.icon && <span>{theme.icon}</span>}
                        <span>{st.tag || theme.tag}</span>
                      </span>
                      <span className="text-[9.5px] font-mono font-bold text-black/35 dark:text-white/40">
                        #{String(i + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Big Metric Value */}
                    <div
                      className={`text-xl sm:text-2xl font-black font-mono tracking-tight leading-none ${theme.valueText}`}
                    >
                      {st.value}
                    </div>

                    {/* Label */}
                    <div
                      className={`text-[10.5px] sm:text-[11px] font-mono font-black uppercase tracking-wider mt-1.5 leading-tight ${theme.labelText}`}
                    >
                      {st.label}
                    </div>

                    {/* Sublabel */}
                    {st.sublabel && (
                      <div
                        className={`text-[9px] font-mono truncate mt-0.5 leading-tight font-medium ${theme.sublabel}`}
                      >
                        {st.sublabel}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          )}
        </div>
      </div>

      {/* ── TECHNICAL ARSENAL ── */}
      <div className="space-y-6 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b-2 border-black/15 dark:border-white/10">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="sketch-stamp bg-indigo-600 text-white font-black">
                CORE CAPABILITIES
              </span>
              <span className="font-mono text-xs font-black uppercase text-stone-500 dark:text-stone-400">
                {`// ${(personal?.skillsHeading || "TECHNICAL ARSENAL").trim()}`}
              </span>
            </div>
            {(personal?.skillsSubtitle || "").trim() && (
              <p className="text-xs sm:text-sm font-mono text-stone-600 dark:text-stone-400 max-w-2xl">
                {personal?.skillsSubtitle}
              </p>
            )}
          </div>
          <PaperPlaneFlightDoodle />
        </div>

        {(!skills || skills.length === 0) ? (
          <div className="p-8 text-center rounded-2xl bg-white/50 dark:bg-stone-900/40 border border-dashed border-stone-300 dark:border-stone-700 font-mono text-xs text-stone-500">
            No technical skills configured yet. Add them in the Admin Panel.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 sm:gap-6 pt-2">
            {skills.map((group, idx) => {
            const t = getSkillGroupTheme(group, idx);
            const total = skills.length;
            // Balance layout: if 5 items, row 1 = 3 items (2 cols each), row 2 = 2 items (3 cols each)
            const colSpan =
              total === 5
                ? idx < 3
                  ? "lg:col-span-2"
                  : "lg:col-span-3"
                : total === 4 || total === 2
                ? "lg:col-span-3"
                : total === 1
                ? "lg:col-span-6"
                : "lg:col-span-2";

            return (
              <div
                key={group.category}
                className={`relative p-5 sm:p-6 rounded-3xl dark-etch-surface ${colSpan} ${t.bg} ${t.border} ${t.shadow} ${t.hoverShadow} transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between space-y-4`}
              >
                {/* Washi tape pin on top */}
                <div
                  className={`absolute -top-2 left-1/2 -translate-x-1/2 w-14 sm:w-16 h-3 ${t.tape} border border-black/25 dark:border-white/20 shadow-xs rotate-[-1deg] rounded-xs pointer-events-none z-10`}
                  aria-hidden="true"
                />

                {/* Header row */}
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b-2 border-dashed border-black/15 dark:border-white/15">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md font-mono text-[10px] font-black uppercase tracking-wider border ${t.badgeBg}`}
                    >
                      <span>0{idx + 1}</span>
                    </span>
                    <span className="font-mono text-xs font-black uppercase tracking-wide text-black dark:text-white flex items-center gap-1.5">
                      {renderSkillIcon(group.icon, `w-4 h-4 shrink-0 ${t.iconColor}`)}
                      <span>{group.category}</span>
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-stone-500 dark:text-stone-400 px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/10 shrink-0">
                    {group.items?.length || 0} tools
                  </span>
                </div>

                {/* Skill chips */}
                <div className="flex flex-wrap gap-2 font-mono text-xs flex-1 items-start">
                  {group.items?.map((item) => (
                    <span
                      key={item}
                      className={`px-3 py-1.5 rounded-xl border border-black/20 dark:border-white/18 bg-white/95 dark:bg-[#181a28] text-stone-900 dark:text-stone-100 font-bold shadow-xs hover:scale-105 hover:-translate-y-0.5 hover:shadow-[2px_2px_0_#000] dark:hover:shadow-[2px_2px_0_rgba(129,140,248,0.85)] transition-all duration-150 flex items-center gap-1.5 select-none ${t.chipHover}`}
                    >
                      <span className={`${t.starColor} text-[10px]`}>✦</span>
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        )}
      </div>

      {/* ── WORK & LEADERSHIP SUB-SECTION (Modern & Classic Open-Air Lanyard Gallery + Editorial Sheet) ── */}
      {personal?.showExperienceSection !== false && (
        <div className="space-y-10 pt-8">
          {/* Classic Editorial Header */}
          {(() => {
            const expEyebrow = (
              personal?.experienceEyebrow !== undefined
                ? personal.experienceEyebrow
                : "Experience & Credentials"
            ).trim();
            const expTitle = (
              personal?.experienceTitle !== undefined
                ? personal.experienceTitle
                : "WORK & JOURNEY"
            ).trim();
            const expSubtitle = (
              personal?.experienceSubtitle !== undefined
                ? personal.experienceSubtitle
                : "Select any hanging pass to view role details, impact, and key tools."
            ).trim();

            if (!expEyebrow && !expTitle && !expSubtitle) return null;

            return (
              <div className="pb-5 border-b border-black/10 dark:border-white/10">
                <div className="space-y-2">
                  {expEyebrow && (
                    <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-stone-500 dark:text-stone-400">
                      {expEyebrow}
                    </div>
                  )}
                  {expTitle && (
                    <h3 className="font-hero-heading text-2xl sm:text-4xl font-black uppercase tracking-tight text-black dark:text-white leading-none">
                      {expTitle}
                    </h3>
                  )}
                  {expSubtitle && (
                    <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 max-w-2xl leading-relaxed">
                      {expSubtitle}
                    </p>
                  )}
                </div>
              </div>
            );
          })()}

          {/* Empty State */}
          {orderedJourneyStops.length === 0 ? (
            <div className="p-10 rounded-2xl border border-dashed border-black/15 dark:border-white/15 text-center space-y-2 font-mono">
              <Briefcase className="w-5 h-5 mx-auto text-stone-400" />
              <p className="text-xs font-medium text-stone-600 dark:text-stone-300">
                No work experiences added yet.
              </p>
              <p className="text-[11px] text-stone-400">
                Add roles from Admin → Work &amp; Journey.
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {/* ── TOP: OPEN-AIR CLASSIC HANGING LANYARD PASSES (Horizontal Swipe on Mobile, Grid on Desktop) ── */}
              <div className="space-y-3">
                <div
                  ref={passRackRef}
                  onScroll={handlePassRackScroll}
                  className={`flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-4 px-6 -mx-4 pb-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:overflow-visible md:px-0 md:mx-0 md:pb-4 md:grid md:gap-6 items-start ${
                    orderedJourneyStops.length === 1
                      ? "md:grid-cols-1 md:max-w-sm md:mx-auto"
                      : orderedJourneyStops.length === 2
                        ? "md:grid-cols-2 md:max-w-4xl md:mx-auto"
                        : "md:grid-cols-2 xl:grid-cols-3"
                  }`}
                >
                  {orderedJourneyStops.map((exp, idx) => {
                    const stopId = exp.id || `stop-${idx}`
                    const isCurr = isCurrentRoleItem(exp)
                    const isSelected = stopId === activeBadgeStopId
                    const passSkills = getCleanSkillChips(exp.skillsUsed)
                    const passDistinctHighlights = getDistinctHighlights(
                      exp.description || "",
                      exp.highlights
                    )

                    const passCanFlip =
                      exp.enableFlipOverride ?? (personal?.enableWorkPassFlip !== false)
                    const passStrapColor =
                      (exp.ribbonColor || "").trim() || (isCurr ? "#065f46" : "#1c1e24")
                    const passInkColor =
                      (exp.ribbonInkColor || "").trim() || (isCurr ? "#a7f3d0" : "#a89f91")

                    return (
                      <div
                        key={stopId}
                        ref={(el) => {
                          passItemRefs.current[stopId] = el
                        }}
                        className={`relative flex flex-col items-center snap-center shrink-0 md:shrink md:w-auto md:max-w-none ${
                          orderedJourneyStops.length === 1
                            ? "w-full max-w-[320px] mx-auto"
                            : "w-[82vw] max-w-[300px]"
                        }`}
                      >
                      {/* Open-Air Hanging Lanyard Pass (Custom Ribbon Color or Green Present / Classic Archive) */}
                      <LanyardBadge
                        height="410px"
                        cardWidth={206}
                        strapLabel={exp.company.toUpperCase()}
                        strapText={`${(exp.type || "experience").toLowerCase()} · ${exp.period}`}
                        strapColor={passStrapColor}
                        inkColor={passInkColor}
                        cardColor="#f7f4ec"
                        flipButton={false}
                        flipOnClick={isSelected && passCanFlip}
                        onSelect={() => selectWorkPass(stopId, false)}
                        front={
                          <div className="relative h-full w-full bg-[#f7f4ec] dark:bg-[#11121c] dark-etch-surface text-[#141312] dark:text-[#f8fafc] flex flex-col justify-between p-4 pt-6 select-none transition-colors duration-300">
                            {/* Subtle archival hairline inner frame */}
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-2.5 rounded-[8px] border border-black/[0.08] dark:border-white/[0.14] border-dashed"
                            />

                            {/* Top ribbon band (Custom Ribbon Color or Green Present / Classic Brass Past) */}
                            <div
                              className="absolute top-0 inset-x-0 h-1.5"
                              style={{
                                backgroundColor:
                                  (exp.ribbonColor || "").trim() ||
                                  (isCurr ? "#059669" : "rgba(181, 154, 108, 0.65)"),
                              }}
                            />

                            {/* Top Meta Row */}
                            <div className="relative space-y-3.5 pt-1">
                              <div className="flex items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
                                <span className="inline-flex items-center gap-1.5 font-semibold">
                                  {isCurr && (
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                  )}
                                  <span>{isCurr ? "Current" : "Archive"}</span>
                                </span>
                              </div>

                              {/* Wearer Portrait + Organization */}
                              <div className="flex items-center gap-2.5">
                                <div className="relative w-9 h-9 rounded-full overflow-hidden border border-black/15 dark:border-white/25 bg-stone-200 dark:bg-[#181a28] shrink-0">
                                  <Image
                                    src={aboutPhotoSrc}
                                    alt={personal?.name || "Harsh Aryan"}
                                    fill
                                    unoptimized
                                    sizes="36px"
                                    className="object-cover"
                                    style={getPhotoFramingStyle(
                                      personal?.aboutPhotoZoom,
                                      personal?.aboutPhotoPositionX,
                                      personal?.aboutPhotoPositionY
                                    )}
                                    onError={markAboutPhotoFailed}
                                  />
                                </div>
                                <div className="min-w-0">
                                  <div className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.14em] text-[#8c7144] dark:text-[#d4b886] truncate">
                                    {exp.company}
                                  </div>
                                  <div className="font-mono text-[8px] uppercase tracking-wider text-stone-500 dark:text-stone-400 truncate">
                                    {exp.type || "Experience"}
                                  </div>
                                </div>
                              </div>

                              {/* Role Heading */}
                              <div className="space-y-2 pt-0.5">
                                <div
                                  className="w-6 h-[1.5px]"
                                  style={{
                                    backgroundColor:
                                      (exp.ribbonColor || "").trim() ||
                                      (isCurr ? "#10b981" : "#b59a6c"),
                                  }}
                                />
                                <h4 className="font-['Space_Grotesk'] text-[18px] font-bold tracking-tight leading-[1.12] text-[#111318] dark:text-white line-clamp-2">
                                  {exp.role}
                                </h4>
                                <p className="font-mono text-[8.5px] text-stone-500 dark:text-stone-400 tracking-wide">
                                  {[exp.period, exp.location].filter(Boolean).join("  ·  ")}
                                </p>
                              </div>
                            </div>

                            {/* Classic Signature Footer */}
                            <div className="relative pt-2.5 border-t border-black/10 dark:border-white/15 flex items-end justify-between gap-2">
                              <div>
                                <div className="font-signature text-lg leading-none text-[#141312] dark:text-white">
                                  {personal?.name || "Harsh Aryan"}
                                </div>
                                <div className="font-mono text-[7px] uppercase tracking-[0.18em] text-stone-400 dark:text-stone-500 mt-1">
                                  {!passCanFlip
                                    ? isSelected
                                      ? "Selected"
                                      : "Tap to select"
                                    : isSelected
                                    ? "Tap to flip"
                                    : "Tap to select"}
                                </div>
                              </div>
                            </div>
                          </div>
                        }
                        back={
                          <WorkPassBackFace
                            exp={exp}
                            personal={personal}
                            highlights={passDistinctHighlights}
                            skills={passSkills}
                          />
                        }
                      />
                    </div>
                  )
                })}
                </div>

                {/* Mobile Horizontal Swipe Dots & Arrows */}
                {orderedJourneyStops.length > 1 && (
                  <div className="flex md:hidden items-center justify-center gap-3 pt-1 font-mono">
                    <button
                      type="button"
                      disabled={activeBadgeIndex <= 0}
                      onClick={() => {
                        const prev = orderedJourneyStops[activeBadgeIndex - 1]
                        if (prev) selectWorkPass(prev.id || `stop-${activeBadgeIndex - 1}`, false)
                      }}
                      aria-label="Previous work pass"
                      className="p-1.5 rounded-full border border-black/15 dark:border-white/15 text-stone-700 dark:text-stone-300 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-1.5">
                      {orderedJourneyStops.map((stop, idx) => {
                        const sId = stop.id || `stop-${idx}`
                        const active = sId === activeBadgeStopId
                        return (
                          <button
                            key={sId}
                            type="button"
                            onClick={() => selectWorkPass(sId, false)}
                            aria-label={`Select pass ${idx + 1}: ${stop.company}`}
                            className={`h-1.5 rounded-full transition-all cursor-pointer ${
                              active
                                ? "w-5 bg-black dark:bg-white"
                                : "w-1.5 bg-black/20 dark:bg-white/25"
                            }`}
                          />
                        )
                      })}
                    </div>

                    <button
                      type="button"
                      disabled={activeBadgeIndex >= orderedJourneyStops.length - 1}
                      onClick={() => {
                        const next = orderedJourneyStops[activeBadgeIndex + 1]
                        if (next) selectWorkPass(next.id || `stop-${activeBadgeIndex + 1}`, false)
                      }}
                      aria-label="Next work pass"
                      className="p-1.5 rounded-full border border-black/15 dark:border-white/15 text-stone-700 dark:text-stone-300 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* ── BOTTOM: CLASSIC EDITORIAL DETAILS SHEET ── */}
              {activeBadgeExp && (() => {
                const desc = (activeBadgeExp.description || "").trim()
                const bullets = desc
                  ? desc
                      .split(/(?:[✦•\n]+)/)
                      .map((s) => s.trim().replace(/^[-*•✦]\s*/, ""))
                      .filter(Boolean)
                  : []
                const cleanSkills = getCleanSkillChips(activeBadgeExp.skillsUsed)
                const distinctHighlights = getDistinctHighlights(desc, activeBadgeExp.highlights)
                const activeRibbonColor =
                  (activeBadgeExp.ribbonColor || "").trim() ||
                  (isActiveBadgeCurr ? "#10b981" : "#b59a6c")

                return (
                  <div ref={detailsPanelRef} className="scroll-mt-24">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeBadgeStopId}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="rounded-3xl border-2 bg-white/95 dark:bg-[#11121c]/95 dark-etch-surface backdrop-blur-xl p-6 sm:p-8 space-y-6 transition-shadow duration-300"
                        style={{
                          borderColor: activeRibbonColor,
                          boxShadow: `5px 5px 0 ${activeRibbonColor}`,
                        }}
                      >
                        {/* Sheet Header */}
                        <div
                          className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b-2 border-dashed"
                          style={{ borderColor: hexToRgba(activeRibbonColor, 0.42) }}
                        >
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
                              <span className="inline-flex items-center gap-1.5 text-black dark:text-white font-semibold">
                                <span
                                  className="w-2 h-2 rounded-full"
                                  style={{ backgroundColor: activeRibbonColor }}
                                />
                                <span>
                                  {isActiveBadgeCurr ? "Current Role" : "Past Role"}
                                </span>
                              </span>
                              <span>·</span>
                              <span>{activeBadgeExp.period}</span>
                              {activeBadgeExp.location && (
                                <>
                                  <span>·</span>
                                  <span>{activeBadgeExp.location}</span>
                                </>
                              )}
                              {activeBadgeExp.type && (
                                <>
                                  <span>·</span>
                                  <span>{activeBadgeExp.type}</span>
                                </>
                              )}
                            </div>

                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                              <h4 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold tracking-tight text-black dark:text-white">
                                {activeBadgeExp.role}
                              </h4>
                              <span className="font-editorial-italic text-xl sm:text-2xl text-stone-600 dark:text-stone-300">
                                at {activeBadgeExp.company}
                              </span>
                            </div>
                          </div>

                          {activeBadgeExp.companyUrl && (
                            <Link
                              href={
                                activeBadgeExp.companyUrl.startsWith("http")
                                  ? activeBadgeExp.companyUrl
                                  : `https://${activeBadgeExp.companyUrl}`
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex self-start md:self-auto items-center gap-1.5 px-4 py-1.5 rounded-full border border-black/15 dark:border-white/20 text-xs font-mono font-medium text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                            >
                              <span>Visit {activeBadgeExp.company}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                          )}
                        </div>

                        {/* Sheet Body */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                          <div
                            className={`${
                              distinctHighlights.length > 0 ? "lg:col-span-7" : "lg:col-span-12"
                            } space-y-2.5`}
                          >
                            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-400 dark:text-stone-500">
                              {distinctHighlights.length > 0 ? "Overview" : "Summary & Contributions"}
                            </div>
                            {bullets.length > 1 ? (
                              <ul className="space-y-2">
                                {bullets.map((item, bIdx) => (
                                  <li
                                    key={bIdx}
                                    className="flex items-start gap-2.5 text-sm text-stone-700 dark:text-stone-300 leading-relaxed"
                                  >
                                    <span className="shrink-0 mt-2 w-1 h-1 rounded-full bg-stone-400" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            ) : desc ? (
                              <p className="text-sm sm:text-[15px] text-stone-700 dark:text-stone-300 leading-relaxed">
                                {desc}
                              </p>
                            ) : (
                              <p className="text-xs text-stone-400 italic font-mono">
                                Details coming soon.
                              </p>
                            )}
                          </div>

                          {distinctHighlights.length > 0 && (
                            <div className="lg:col-span-5 lg:border-l lg:border-black/10 dark:lg:border-white/10 lg:pl-7 space-y-2.5">
                              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-400 dark:text-stone-500">
                                Key Outcomes
                              </div>
                              <ul className="space-y-2">
                                {distinctHighlights.map((h, hIdx) => (
                                  <li
                                    key={hIdx}
                                    className="flex items-start gap-2 text-sm text-stone-700 dark:text-stone-300 leading-relaxed"
                                  >
                                    <CheckCircle2
                                      className="w-4 h-4 shrink-0 mt-0.5"
                                      style={{ color: activeRibbonColor }}
                                    />
                                    <span>{h}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>

                        {/* Sheet Footer: Skills + Pass Switcher */}
                        {(cleanSkills.length > 0 || orderedJourneyStops.length > 1) && (
                          <div
                            className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t-2 border-dashed font-mono"
                            style={{ borderColor: hexToRgba(activeRibbonColor, 0.36) }}
                          >
                            <div className="flex flex-wrap items-center gap-1.5">
                              {cleanSkills.map((skill) => (
                                <span
                                  key={skill}
                                  className="px-2.5 py-1 rounded-full bg-black/[0.03] dark:bg-[#181a28] border text-[11px] font-medium text-stone-700 dark:text-stone-200"
                                  style={{ borderColor: hexToRgba(activeRibbonColor, 0.4) }}
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>

                            {orderedJourneyStops.length > 1 && (
                              <div className="flex items-center gap-2 ml-auto">
                                <button
                                  type="button"
                                  disabled={activeBadgeIndex <= 0}
                                  onClick={() => openSpecificJourneyStop(activeBadgeIndex - 1)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[10.5px] font-medium text-stone-700 dark:text-stone-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
                                >
                                  <ArrowLeft className="w-3 h-3" />
                                  <span>Previous</span>
                                </button>
                                <button
                                  type="button"
                                  disabled={activeBadgeIndex >= orderedJourneyStops.length - 1}
                                  onClick={() => openSpecificJourneyStop(activeBadgeIndex + 1)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-black/15 dark:border-white/15 text-[10.5px] font-medium text-stone-700 dark:text-stone-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
                                >
                                  <span>Next</span>
                                  <ArrowRight className="w-3 h-3" />
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                )
              })()}
            </div>
          )}
        </div>
      )}
    </section>
  )
}
