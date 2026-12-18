"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePortfolio } from "@/context/PortfolioContext"
import { motion, AnimatePresence } from "framer-motion"
import { buildPhotoFallbackChain, getPhotoFramingStyle } from "@/lib/photoFraming"
import { resolveRoleTrack } from "@/lib/roleTrack"
import LanyardBadge from "@/components/ui/lanyard-badge"
import {
  Brain,
  Code2,
  FolderGit2,
  Compass,
  Sparkles,
  GraduationCap,
  MapPin,
  Laptop,
  Send,
  Terminal,
  Database,
  Cpu,
  BookOpen,
  Globe,
  Briefcase,
  Calendar,
  ArrowUpRight,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
} from "lucide-react"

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
  const { personal, skills, quickStats, experiences } = portfolio

  const aboutPhotoCandidates = React.useMemo(
    () => buildPhotoFallbackChain(personal?.aboutPhotoUrl, personal?.coverPhotoUrl),
    [personal?.aboutPhotoUrl, personal?.coverPhotoUrl]
  )
  const [aboutPhotoIdx, setAboutPhotoIdx] = React.useState(0)
  React.useEffect(() => {
    setAboutPhotoIdx(0)
  }, [aboutPhotoCandidates])
  const aboutPhotoSrc =
    aboutPhotoCandidates[aboutPhotoIdx] || aboutPhotoCandidates[aboutPhotoCandidates.length - 1]

  // ── Work & Leadership: Hanging ID Pass Rack + Click-to-Inspect Details ──
  const [journeyFilter, setJourneyFilter] = React.useState<"all" | "active" | "completed">("all")
  const [selectedBadgeStopId, setSelectedBadgeStopId] = React.useState<string>("")
  const detailsPanelRef = React.useRef<HTMLDivElement | null>(null)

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

  // Present/Active roles FIRST, then newest-to-oldest
  const orderedJourneyStops = React.useMemo(() => {
    const raw = experiences || []
    return [...raw].sort((a, b) => {
      const aCurr = isCurrentRoleItem(a)
      const bCurr = isCurrentRoleItem(b)
      if (aCurr !== bCurr) return aCurr ? -1 : 1
      const endDiff = parseEndYear(b.period) - parseEndYear(a.period)
      if (endDiff !== 0) return endDiff
      return parseStartYear(b.period) - parseStartYear(a.period)
    })
  }, [experiences, isCurrentRoleItem])

  const filteredJourneyStops = React.useMemo(() => {
    if (journeyFilter === "active") return orderedJourneyStops.filter(isCurrentRoleItem)
    if (journeyFilter === "completed") return orderedJourneyStops.filter((e) => !isCurrentRoleItem(e))
    return orderedJourneyStops
  }, [orderedJourneyStops, journeyFilter, isCurrentRoleItem])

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
    if (scrollToDetails) {
      detailsPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
    }
  }, [])

  const openSpecificJourneyStop = (idx: number) => {
    if (filteredJourneyStops.length === 0) return
    const target = filteredJourneyStops[idx]
    if (!target) return
    const targetId = target.id || `stop-${idx}`
    selectWorkPass(targetId, true)
  }

  const activeBadgeIndex = React.useMemo(() => {
    if (filteredJourneyStops.length === 0) return -1
    if (selectedBadgeStopId) {
      const foundIdx = filteredJourneyStops.findIndex(
        (stop, idx) => (stop.id || `stop-${idx}`) === selectedBadgeStopId
      )
      if (foundIdx !== -1) return foundIdx
    }
    return 0
  }, [filteredJourneyStops, selectedBadgeStopId])

  const activeBadgeExp = activeBadgeIndex >= 0 ? filteredJourneyStops[activeBadgeIndex] : null
  const activeBadgeStopId = activeBadgeExp
    ? activeBadgeExp.id || `stop-${activeBadgeIndex}`
    : ""
  const isActiveBadgeCurr = activeBadgeExp ? isCurrentRoleItem(activeBadgeExp) : false

  const activeRolesCount = orderedJourneyStops.filter(isCurrentRoleItem).length
  const completedRolesCount = orderedJourneyStops.length - activeRolesCount

  return (
    <section id={id} className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl xl:max-w-7xl mx-auto space-y-12 sm:space-y-16 scroll-mt-14">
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
        {/* Left Column: Unified Bespoke Physical Exhibition Frame */}
        <div className="lg:col-span-5 flex flex-col items-center sm:items-start space-y-3">
          {/* Top Washi Tape (Realistic artist tape holding frame to graph paper) */}
          <div className="w-28 sm:w-32 h-6 bg-[#fde047]/80 dark:bg-[#fde047]/45 border-t border-b border-black/25 shadow-xs rotate-[-1.5deg] mx-auto sm:ml-10 -mb-4 z-20 relative backdrop-blur-xs rounded-[2px]" />

          {/* Single Unified Frame Body */}
          <div className="relative group mx-auto sm:mx-0 w-full max-w-[340px] sm:max-w-[380px] rounded-2xl bg-[#fffdfa] dark:bg-[#13141b] border-2 sm:border-3 border-black dark:border-white shadow-[8px_8px_0_#000] dark:shadow-[8px_8px_0_#fff] p-4 sm:p-5 space-y-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[10px_10px_0_#000] dark:hover:shadow-[10px_10px_0_#fff]">
            
            {/* Top Inset Photo Recess */}
            <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden border-2 border-black/20 dark:border-white/20 bg-stone-200 dark:bg-stone-900 shadow-inner group">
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
                onError={() => {
                  setAboutPhotoIdx((idx) =>
                    idx + 1 < aboutPhotoCandidates.length ? idx + 1 : idx
                  );
                }}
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
              <div>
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
                    {/* Technical blueprint grid texture */}
                    <div 
                      className="absolute inset-0 opacity-[0.06] dark:opacity-[0.12] pointer-events-none"
                      style={{
                        backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`,
                        backgroundSize: '8px 8px',
                      }}
                    />

                    {/* Subtle hover sheen sweep */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent -translate-x-full group-hover/roleCard:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none" />

                    {/* Top Bar: Live Radar Beacon + Track Icon + Track Pill */}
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

                    {/* Role Title & Organization Badge */}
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
                    {/* Subtle hover sheen sweep */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent -translate-x-full group-hover/eduCard:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none" />

                    {/* Top Bar: Academic Radar Beacon + Status Pill */}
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

                    {/* Degree Title & College Badge */}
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

              {/* Location — Clean, no college / building clutter */}
              {personal.location && (
                <div className="pt-2 border-t border-stone-200 dark:border-stone-800/80 flex items-center gap-1.5 text-[11px] font-mono text-stone-600 dark:text-stone-400">
                  <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                  <span>{personal.location}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Statement, Bio with Live Highlighter, and Quick Stats */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-4 text-sm sm:text-base text-stone-800 dark:text-stone-200 leading-relaxed font-sans">
            <div className="flex items-center gap-3 pb-0.5">
              <span className="font-hero-heading text-2xl sm:text-3xl font-black uppercase tracking-tight text-amber-600 dark:text-amber-400">
                Persona
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/70 border-2 border-black dark:border-amber-400/80 text-black dark:text-amber-200 font-mono text-[10px] font-black uppercase shadow-[1.5px_1.5px_0_#000] dark:shadow-[1.5px_1.5px_0_#fbbf24]">
                STATEMENT
              </span>
            </div>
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

          {/* Quick Stats Grid (Colourful Sketchbook Sticker Cards) */}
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
        </div>
      </div>

      {/* ── TECHNICAL ARSENAL ── */}
      <div className="space-y-6 pt-4">
        <div className="flex items-center justify-between pb-3 border-b-2 border-black/15 dark:border-white/10">
          <div className="flex items-center gap-2.5">
            <span className="sketch-stamp bg-indigo-600 text-white font-black">
              CORE CAPABILITIES
            </span>
            <span className="font-mono text-xs font-black uppercase text-stone-400 dark:text-stone-500">
              // TECHNICAL ARSENAL
            </span>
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
                className={`relative p-5 sm:p-6 rounded-3xl ${colSpan} ${t.bg} ${t.border} ${t.shadow} ${t.hoverShadow} transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between space-y-4`}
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
                      className={`px-3 py-1.5 rounded-xl border border-black/20 dark:border-white/20 bg-white/95 dark:bg-stone-900/90 text-stone-900 dark:text-stone-100 font-bold shadow-xs hover:scale-105 hover:-translate-y-0.5 hover:shadow-[2px_2px_0_#000] dark:hover:shadow-[2px_2px_0_#fff] transition-all duration-150 flex items-center gap-1.5 select-none ${t.chipHover}`}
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

      {/* ── WORK & LEADERSHIP SUB-SECTION (Top Hanging ID Pass Rack + Click-to-Inspect Details) ── */}
      {personal?.showExperienceSection !== false && (
        <div className="space-y-8 pt-6">
          {/* Sub-section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-4 border-b-2 border-black/15 dark:border-white/10">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="sketch-stamp bg-sky-600 text-white font-black">
                  CAREER JOURNEY
                </span>
                <span
                  className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-xl bg-amber-100 dark:bg-stone-800 border-[1.5px] border-black dark:border-white/75 shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_#f59e0b] text-xs font-bold text-amber-950 dark:text-amber-200 rotate-[1.2deg]"
                  style={{ fontFamily: "'Patrick Hand', cursive" }}
                >
                  <span>click any pass for full details! 🪪</span>
                </span>
              </div>
              <div>
                <h3 className="font-hero-heading text-2xl sm:text-4xl font-black uppercase tracking-tight text-black dark:text-white leading-none pt-1">
                  {personal?.experienceTitle || "WORK & JOURNEY"}
                </h3>
                <svg
                  className="w-40 sm:w-52 h-2.5 text-sky-500 dark:text-cyan-400 mt-1 overflow-visible"
                  viewBox="0 0 200 10"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 2 6 Q 35 1 70 6 Q 105 10 140 5 Q 170 1 198 6"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <p className="text-xs sm:text-sm font-mono text-stone-600 dark:text-stone-400 max-w-2xl">
                {personal?.experienceSubtitle ||
                  "Select or swing any hanging work pass below to inspect responsibilities, impact, and tech stack."}
              </p>
            </div>

            {/* Interactive Filter Pills */}
            {orderedJourneyStops.length > 0 && (
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex p-1 rounded-2xl bg-white/95 dark:bg-[#0e1118]/95 border-2 border-black dark:border-white/75 shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#6366f1] gap-1 font-mono text-[11px] font-black uppercase">
                  <button
                    type="button"
                    onClick={() => setJourneyFilter("all")}
                    className={`px-3 py-1 rounded-xl transition-colors cursor-pointer ${
                      journeyFilter === "all"
                        ? "bg-sky-500 text-white"
                        : "text-stone-600 dark:text-stone-400 hover:text-black dark:hover:text-white"
                    }`}
                  >
                    All ({orderedJourneyStops.length})
                  </button>
                  {activeRolesCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setJourneyFilter("active")}
                      className={`px-3 py-1 rounded-xl transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                        journeyFilter === "active"
                          ? "bg-emerald-400 text-slate-950"
                          : "text-stone-600 dark:text-stone-400 hover:text-emerald-600"
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                      <span>Active ({activeRolesCount})</span>
                    </button>
                  )}
                  {completedRolesCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setJourneyFilter("completed")}
                      className={`px-3 py-1 rounded-xl transition-colors cursor-pointer ${
                        journeyFilter === "completed"
                          ? "bg-black text-white dark:bg-white dark:text-black"
                          : "text-stone-600 dark:text-stone-400 hover:text-black dark:hover:text-white"
                      }`}
                    >
                      Past ({completedRolesCount})
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Empty / No Match States */}
          {orderedJourneyStops.length === 0 ? (
            <div className="p-8 rounded-3xl bg-white/75 dark:bg-stone-900/50 border-2 border-dashed border-stone-300 dark:border-stone-700 text-center space-y-2 font-mono">
              <Briefcase className="w-6 h-6 mx-auto text-sky-500 opacity-80" />
              <p className="text-xs font-bold text-stone-700 dark:text-stone-300">
                Career journey passes are ready for your roles.
              </p>
              <p className="text-[11px] text-stone-500 dark:text-stone-400">
                Add internships, freelance builds, or roles from Admin → Work &amp; Journey.
              </p>
            </div>
          ) : filteredJourneyStops.length === 0 ? (
            <div className="p-6 rounded-2xl bg-white/80 dark:bg-stone-900/60 border border-dashed border-stone-300 dark:border-stone-700 text-center font-mono text-xs text-stone-500 space-y-2">
              <p>No roles matched this filter.</p>
              <button
                type="button"
                onClick={() => setJourneyFilter("all")}
                className="px-3.5 py-1 rounded-full bg-sky-500 text-white font-bold uppercase text-[11px] cursor-pointer"
              >
                Show All Passes
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {/* ── TOP: ALL WORK EXPERIENCES AS HANGING ID PASSES (Present First) ── */}
              <div
                className={`grid gap-6 items-stretch ${
                  filteredJourneyStops.length === 1
                    ? "grid-cols-1 max-w-md mx-auto"
                    : filteredJourneyStops.length === 2
                      ? "grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto"
                      : "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
                }`}
              >
                {filteredJourneyStops.map((exp, idx) => {
                  const stopId = exp.id || `stop-${idx}`
                  const isCurr = isCurrentRoleItem(exp)
                  const isSelected = stopId === activeBadgeStopId
                  const passSkills = getCleanSkillChips(exp.skillsUsed)
                  const passDistinctHighlights = getDistinctHighlights(
                    exp.description || "",
                    exp.highlights
                  )

                  return (
                    <div key={stopId} className="relative pt-2.5">
                      {/* Washi Tape Accent on Active / Selected Pass */}
                      {isSelected && (
                        <>
                          <div
                            className="pointer-events-none select-none absolute top-0 left-6 z-20 w-14 h-4 rounded-[2px] bg-amber-200/95 dark:bg-amber-400/85 border border-dashed border-black/45 -rotate-[12deg]"
                            aria-hidden="true"
                          />
                          <div
                            className="pointer-events-none select-none absolute top-0 right-6 z-20 w-14 h-4 rounded-[2px] bg-emerald-200/95 dark:bg-emerald-400/85 border border-dashed border-black/45 rotate-[12deg]"
                            aria-hidden="true"
                          />
                        </>
                      )}

                      <div
                        className={`relative rounded-[26px] border-[2.5px] bg-[#fffdf6] dark:bg-[#0f121b] overflow-hidden transition-all duration-200 ${
                          isSelected
                            ? isCurr
                              ? "border-emerald-700 dark:border-emerald-400 shadow-[6px_6px_0_#059669] dark:shadow-[6px_6px_0_#10b981]"
                              : "border-black dark:border-white shadow-[6px_6px_0_#000] dark:shadow-[6px_6px_0_#6366f1]"
                            : "border-black/65 dark:border-white/35 shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#334155] hover:border-black dark:hover:border-white/75"
                        }`}
                        style={{
                          backgroundImage:
                            "radial-gradient(rgba(15, 23, 42, 0.085) 1.2px, transparent 1.2px)",
                          backgroundSize: "16px 16px",
                        }}
                      >
                        {/* Dark mode blueprint dot overlay */}
                        <div
                          className="pointer-events-none absolute inset-0 hidden dark:block"
                          style={{
                            backgroundImage:
                              "radial-gradient(rgba(129, 140, 248, 0.16) 1.2px, transparent 1.2px)",
                            backgroundSize: "16px 16px",
                          }}
                          aria-hidden="true"
                        />

                        {/* Spotlight glow on selected pass */}
                        {isSelected && (
                          <div
                            className={`pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full blur-3xl opacity-25 dark:opacity-20 ${
                              isCurr ? "bg-emerald-400" : "bg-indigo-400"
                            }`}
                            aria-hidden="true"
                          />
                        )}

                        {/* Pass Rack Top Header */}
                        <div
                          onClick={() => selectWorkPass(stopId, true)}
                          className="relative z-10 px-4 py-2.5 bg-white/90 dark:bg-[#131724]/95 border-b-2 border-black/15 dark:border-white/10 flex items-center justify-between gap-2 font-mono cursor-pointer"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`px-2 py-0.5 rounded-md border-[1.5px] text-[10px] font-black uppercase shrink-0 ${
                                isSelected
                                  ? "bg-amber-300 border-black text-black shadow-[1.5px_1.5px_0_#000]"
                                  : "bg-stone-100 dark:bg-stone-800 border-black/30 dark:border-white/30 text-stone-700 dark:text-stone-200"
                              }`}
                            >
                              PASS #{String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="text-[10.5px] font-black uppercase tracking-wider text-stone-800 dark:text-stone-200 truncate">
                              {exp.company}
                            </span>
                          </div>

                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border-[1.5px] text-[9.5px] font-black uppercase shrink-0 ${
                              isCurr
                                ? "bg-emerald-200 dark:bg-emerald-950/85 border-black dark:border-emerald-400 text-emerald-950 dark:text-emerald-300"
                                : "bg-sky-100 dark:bg-sky-950/75 border-black/60 dark:border-sky-400/60 text-sky-950 dark:text-sky-200"
                            }`}
                          >
                            {isCurr && (
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-pulse" />
                            )}
                            <span>{isCurr ? "LIVE NOW" : "PAST"}</span>
                          </span>
                        </div>

                        {/* Interactive Lanyard ID Card */}
                        <LanyardBadge
                          height="430px"
                          cardWidth={198}
                          strapLabel={exp.company.toUpperCase()}
                          strapText={`${(exp.type || "work & leadership").toLowerCase()} · ${exp.period}`}
                          strapColor={isCurr ? "#0f172a" : "#1e1b4b"}
                          inkColor={isCurr ? "#34d399" : "#fbbf24"}
                          cardColor="#fffdf6"
                          flipOnClick={isSelected}
                          onSelect={() => selectWorkPass(stopId, false)}
                          front={
                            <div
                              className="relative h-full w-full bg-[#fffdf6] text-slate-950 flex flex-col justify-between p-3.5 pt-5 select-none"
                              style={{
                                backgroundImage:
                                  "radial-gradient(rgba(15, 23, 42, 0.055) 1px, transparent 1px)",
                                backgroundSize: "12px 12px",
                              }}
                            >
                              {/* Top colored ribbon */}
                              <div
                                className={`absolute top-0 inset-x-0 h-2.5 border-b border-black/80 ${
                                  isCurr
                                    ? "bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400"
                                    : "bg-gradient-to-r from-amber-300 via-rose-400 to-indigo-400"
                                }`}
                              />

                              {/* Slot reinforcement ring */}
                              <div
                                aria-hidden="true"
                                className="absolute top-[6px] left-1/2 -translate-x-1/2 w-11 h-3 rounded-full border border-black/20 bg-white/60 pointer-events-none"
                              />

                              {/* Identity Body */}
                              <div className="space-y-2.5 pt-1">
                                <div className="flex items-start justify-between gap-1 font-mono">
                                  <span className="px-2 py-0.5 rounded-lg bg-amber-100 border-[1.5px] border-black shadow-[1.5px_1.5px_0_#000] text-[8px] font-black uppercase tracking-wide leading-tight line-clamp-2">
                                    @{exp.company}
                                  </span>
                                  <span
                                    className={`px-1.5 py-0.5 rounded-md border-[1.5px] border-black text-[7.5px] font-black uppercase shrink-0 ${
                                      isCurr
                                        ? "bg-emerald-300 text-slate-950"
                                        : "bg-sky-200 text-slate-950"
                                    }`}
                                  >
                                    {isCurr ? "● ACTIVE" : "PAST"}
                                  </span>
                                </div>

                                <div className="flex items-center gap-2 pt-0.5">
                                  <div className="relative w-9 h-9 rounded-xl overflow-hidden border-[1.5px] border-black shadow-[1.5px_1.5px_0_#000] bg-stone-200 shrink-0">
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
                                    />
                                  </div>
                                  <div className="min-w-0">
                                    <div className="font-mono text-[8px] font-black uppercase tracking-widest text-stone-500 truncate">
                                      {exp.type || "Work Role"}
                                    </div>
                                    <div className="font-mono text-[8.5px] font-bold text-slate-800 truncate">
                                      ID #{String(idx + 1).padStart(2, "0")} · VERIFIED
                                    </div>
                                  </div>
                                </div>

                                <h4 className="font-['Space_Grotesk'] text-[18px] font-black uppercase leading-[1.06] tracking-tight text-black line-clamp-2">
                                  {exp.role}
                                </h4>

                                <div className="flex flex-wrap gap-1 font-mono text-[8.5px]">
                                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-sky-50 border border-sky-300/80 font-bold text-slate-800">
                                    <Calendar className="w-2.5 h-2.5 text-sky-600 shrink-0" />
                                    <span>{exp.period}</span>
                                  </span>
                                  {exp.location && (
                                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-rose-50 border border-rose-300/80 font-bold text-slate-800">
                                      <MapPin className="w-2.5 h-2.5 text-rose-500 shrink-0" />
                                      <span className="truncate max-w-[95px]">{exp.location}</span>
                                    </span>
                                  )}
                                </div>
                              </div>

                              {/* Clean Signature + Barcode Footer */}
                              <div className="pt-2 border-t border-dashed border-stone-300 flex items-end justify-between gap-2">
                                <div>
                                  <div className="font-signature text-base font-bold leading-none text-black">
                                    {personal?.name || "Harsh Aryan"}
                                  </div>
                                  <div className="font-mono text-[7px] uppercase tracking-widest text-stone-500 mt-0.5">
                                    {isSelected ? "Click to flip ↻" : "Click to inspect"}
                                  </div>
                                </div>

                                <div className="flex items-end gap-[1.5px] h-4 opacity-75 shrink-0" aria-hidden="true">
                                  <span className="w-[2px] h-3.5 bg-black" />
                                  <span className="w-[1px] h-4 bg-black" />
                                  <span className="w-[2px] h-3 bg-black" />
                                  <span className="w-[1px] h-4 bg-black" />
                                  <span className="w-[2px] h-3.5 bg-black" />
                                  <span className="w-[1px] h-2.5 bg-black" />
                                  <span className="w-[2px] h-4 bg-black" />
                                </div>
                              </div>
                            </div>
                          }
                          back={
                            <div className="relative h-full w-full bg-[#0f172a] text-white flex flex-col justify-between p-3.5 pt-8 select-none">
                              <div className="absolute top-4 inset-x-0 h-4 bg-black/70 border-y border-white/10 flex items-center justify-between px-3 font-mono text-[7px] tracking-widest uppercase text-slate-400">
                                <span>VERIFIED PASS</span>
                                <span>#{String(idx + 1).padStart(2, "0")}</span>
                              </div>

                              <div className="space-y-2 pt-2">
                                <div className="flex items-center justify-between gap-2 font-mono border-b border-white/15 pb-1">
                                  <span className="text-[8.5px] font-black uppercase tracking-widest text-emerald-300">
                                    {passDistinctHighlights.length > 0 ? "KEY IMPACT" : "SUMMARY"}
                                  </span>
                                  <span className="text-[8px] font-bold text-slate-400 truncate max-w-[95px]">
                                    @{exp.company}
                                  </span>
                                </div>

                                {passDistinctHighlights.length > 0 ? (
                                  <ul className="space-y-1">
                                    {passDistinctHighlights.slice(0, 2).map((h, i) => (
                                      <li
                                        key={i}
                                        className="flex items-start gap-1.5 text-[9.5px] leading-snug text-slate-200"
                                      >
                                        <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400 shrink-0 mt-0.5" />
                                        <span className="line-clamp-3">{h}</span>
                                      </li>
                                    ))}
                                  </ul>
                                ) : (
                                  <p className="text-[9.5px] leading-relaxed text-slate-200 line-clamp-5">
                                    {exp.description || "Details coming soon."}
                                  </p>
                                )}
                              </div>

                              <div className="space-y-1.5 pt-2 border-t border-dashed border-white/15">
                                {passSkills.length > 0 && (
                                  <div className="flex flex-wrap gap-1">
                                    {passSkills.slice(0, 3).map((sk) => (
                                      <span
                                        key={sk}
                                        className="px-1.5 py-0.5 rounded-full bg-white/10 border border-white/20 font-mono text-[8px] font-bold text-cyan-200"
                                      >
                                        {sk}
                                      </span>
                                    ))}
                                  </div>
                                )}

                                <div className="flex items-center justify-between gap-2 font-mono">
                                  {exp.companyUrl ? (
                                    <a
                                      href={
                                        exp.companyUrl.startsWith("http")
                                          ? exp.companyUrl
                                          : `https://${exp.companyUrl}`
                                      }
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onPointerDown={(e) => e.stopPropagation()}
                                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-400 text-slate-950 text-[8px] font-black uppercase hover:bg-emerald-300 transition-colors"
                                    >
                                      <span>Visit</span>
                                      <ArrowUpRight className="w-2.5 h-2.5" />
                                    </a>
                                  ) : (
                                    <span className="text-[8px] text-slate-400 uppercase">
                                      {exp.period}
                                    </span>
                                  )}
                                  <span className="text-[7.5px] text-slate-400 uppercase">
                                    Flip ↻
                                  </span>
                                </div>
                              </div>
                            </div>
                          }
                        />

                        {/* Pass Footer Action Bar */}
                        <button
                          type="button"
                          onClick={() => selectWorkPass(stopId, true)}
                          className={`relative z-10 w-full px-4 py-2.5 border-t-2 flex items-center justify-between gap-2 font-mono text-[10.5px] font-black uppercase transition-colors cursor-pointer ${
                            isSelected
                              ? isCurr
                                ? "bg-emerald-400 text-slate-950 border-black/20"
                                : "bg-black text-white dark:bg-white dark:text-black border-black/20"
                              : "bg-white/90 dark:bg-[#131724]/95 text-stone-700 dark:text-stone-300 border-black/15 dark:border-white/10 hover:bg-amber-100 dark:hover:bg-stone-800"
                          }`}
                        >
                          <span className="truncate">{exp.role}</span>
                          <span className="shrink-0">
                            {isSelected ? "✦ Viewing Details ↓" : "Inspect Details ↓"}
                          </span>
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* ── BOTTOM: CLICKED / SELECTED ID PASS FULL DETAILS BOARD ── */}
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

                return (
                  <div ref={detailsPanelRef} className="scroll-mt-24">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeBadgeStopId}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className={`relative rounded-[28px] border-[2.5px] overflow-hidden backdrop-blur-xl ${
                          isActiveBadgeCurr
                            ? "border-emerald-700 dark:border-emerald-400 bg-white/95 dark:bg-[#0e1415]/95 shadow-[6px_6px_0_#059669] dark:shadow-[6px_6px_0_#10b981]"
                            : "border-black dark:border-white/85 bg-[#fffdf6] dark:bg-[#0f121b] shadow-[6px_6px_0_#000] dark:shadow-[6px_6px_0_#6366f1]"
                        }`}
                      >
                        {/* Top Accent Ribbon */}
                        <div
                          className={`h-2 w-full border-b-2 border-black/80 dark:border-white/20 ${
                            isActiveBadgeCurr
                              ? "bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400"
                              : "bg-gradient-to-r from-amber-300 via-rose-400 to-indigo-400"
                          }`}
                          aria-hidden="true"
                        />

                        <div className="p-5 sm:p-7 space-y-5">
                          {/* Details Header Row */}
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-dashed border-stone-300 dark:border-stone-700">
                            <div className="space-y-2">
                              <div className="flex flex-wrap items-center gap-2 font-mono">
                                <span className="px-2.5 py-0.5 rounded-md bg-amber-200 dark:bg-amber-400/20 border-[1.5px] border-black dark:border-amber-300 text-[10px] font-black uppercase text-black dark:text-amber-200">
                                  PASS #{String(activeBadgeIndex + 1).padStart(2, "0")}
                                </span>

                                <span
                                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase border ${
                                    isActiveBadgeCurr
                                      ? "bg-emerald-400 text-slate-950 border-black"
                                      : "bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-cyan-300 border-sky-400/50"
                                  }`}
                                >
                                  {isActiveBadgeCurr && (
                                    <span className="w-1.5 h-1.5 rounded-full bg-slate-950 animate-pulse" />
                                  )}
                                  <span>{isActiveBadgeCurr ? "LIVE NOW" : "COMPLETED"}</span>
                                </span>

                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800/80 text-[11px] font-bold text-stone-700 dark:text-stone-300">
                                  <Calendar className="w-3 h-3 text-sky-500" />
                                  {activeBadgeExp.period}
                                </span>

                                {activeBadgeExp.location && (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/40 text-[11px] font-bold text-rose-700 dark:text-rose-300">
                                    <MapPin className="w-3 h-3 shrink-0" />
                                    <span>{activeBadgeExp.location}</span>
                                  </span>
                                )}

                                {activeBadgeExp.type && (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/50 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                                    <Briefcase className="w-3 h-3 shrink-0" />
                                    <span>{activeBadgeExp.type}</span>
                                  </span>
                                )}
                              </div>

                              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                                <h4 className="font-['Space_Grotesk'] text-xl sm:text-3xl font-black uppercase tracking-tight text-black dark:text-white">
                                  {activeBadgeExp.role}
                                </h4>
                                <span className="font-mono text-sm sm:text-base font-black text-indigo-600 dark:text-cyan-300">
                                  @{activeBadgeExp.company}
                                </span>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                              {activeBadgeExp.companyUrl && (
                                <Link
                                  href={
                                    activeBadgeExp.companyUrl.startsWith("http")
                                      ? activeBadgeExp.companyUrl
                                      : `https://${activeBadgeExp.companyUrl}`
                                  }
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-600 text-white border-2 border-black shadow-[2px_2px_0_#000] font-mono text-[11px] font-black uppercase hover:bg-indigo-700 transition-colors"
                                >
                                  <span>Visit @{activeBadgeExp.company}</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </Link>
                              )}
                            </div>
                          </div>

                          {/* Details Body (Deduplicated) */}
                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            <div
                              className={`${
                                distinctHighlights.length > 0 ? "lg:col-span-7" : "lg:col-span-12"
                              } p-4 sm:p-5 rounded-2xl bg-[#faf8f3] dark:bg-stone-900/75 border border-stone-200 dark:border-stone-800 space-y-2.5`}
                            >
                              <span className="block font-mono text-[10.5px] font-black uppercase tracking-wider text-sky-700 dark:text-cyan-400">
                                {distinctHighlights.length > 0
                                  ? "What I Built & Contributed"
                                  : "Role Summary & Contributions"}
                              </span>
                              {bullets.length > 1 ? (
                                <ul className="space-y-2">
                                  {bullets.map((item, bIdx) => (
                                    <li
                                      key={bIdx}
                                      className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed"
                                    >
                                      <span className="shrink-0 mt-1 text-sky-600 dark:text-cyan-400 font-black text-xs">
                                        ▸
                                      </span>
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              ) : desc ? (
                                <p className="text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
                                  {desc}
                                </p>
                              ) : (
                                <p className="text-xs text-stone-400 italic font-mono">
                                  Details coming soon.
                                </p>
                              )}
                            </div>

                            {distinctHighlights.length > 0 && (
                              <div className="lg:col-span-5 p-4 sm:p-5 rounded-2xl bg-emerald-50/75 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 space-y-2.5">
                                <span className="block font-mono text-[10.5px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                                  Key Impact
                                </span>
                                <ul className="space-y-2">
                                  {distinctHighlights.map((h, hIdx) => (
                                    <li
                                      key={hIdx}
                                      className="flex items-start gap-2 text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed"
                                    >
                                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                                      <span>{h}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>

                          {/* Skills & Pass Navigation Footer */}
                          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 font-mono">
                            <div className="flex flex-wrap items-center gap-1.5">
                              {cleanSkills.map((skill) => (
                                <span
                                  key={skill}
                                  className="px-3 py-1 rounded-full bg-white dark:bg-stone-900 border border-black/20 dark:border-white/20 text-[11px] font-bold text-stone-800 dark:text-stone-200"
                                >
                                  ✦ {skill}
                                </span>
                              ))}
                            </div>

                            {filteredJourneyStops.length > 1 && (
                              <div className="flex items-center gap-2 ml-auto">
                                <button
                                  type="button"
                                  disabled={activeBadgeIndex <= 0}
                                  onClick={() => openSpecificJourneyStop(activeBadgeIndex - 1)}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-stone-100 dark:bg-stone-800 border border-black/20 dark:border-white/20 text-[10.5px] font-black uppercase text-stone-700 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-700 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                                >
                                  <ArrowLeft className="w-3 h-3" />
                                  <span>Prev Pass</span>
                                </button>
                                <button
                                  type="button"
                                  disabled={activeBadgeIndex >= filteredJourneyStops.length - 1}
                                  onClick={() => openSpecificJourneyStop(activeBadgeIndex + 1)}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-sky-500 text-white border border-black text-[10.5px] font-black uppercase shadow-[2px_2px_0_#000] hover:bg-sky-600 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                                >
                                  <span>Next Pass</span>
                                  <ArrowRight className="w-3 h-3" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                )
              })()}

              {/* Open Horizon Banner */}
              <div className="px-4 py-3 rounded-2xl border-2 border-dashed border-sky-400/60 dark:border-cyan-500/40 bg-sky-50/50 dark:bg-cyan-950/20 flex flex-wrap items-center justify-between gap-2 font-mono">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" />
                  <span className="text-[11px] font-black uppercase tracking-wider text-sky-900 dark:text-cyan-200">
                    Next Chapter: {personal?.availability || "Open for Summer 2026 Internships & Collabs"}
                  </span>
                </div>
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-1 text-[10.5px] font-black uppercase text-indigo-600 dark:text-cyan-300 hover:underline"
                >
                  <span>Collaborate</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
