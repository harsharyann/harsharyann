"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePortfolio } from "@/context/PortfolioContext"
import { motion, AnimatePresence } from "framer-motion"
import { buildPhotoFallbackChain, getPhotoFramingStyle } from "@/lib/photoFraming"
import { resolveRoleTrack } from "@/lib/roleTrack"
import LanyardBadge from "@/components/ui/lanyard-badge"
import MatchboxCarousel, { MatchboxItem } from "@/components/ui/matchbox-carousel"
import { WorkPassBackFace } from "@/components/WorkPassBackFace"
import { SketchAccentUnderline, SketchSectionTitle } from "@/components/SketchSectionTitle"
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
  Calendar,
  FileText,
  Box,
  LayoutGrid,
} from "lucide-react"
import { SocialPlatformIcon } from "@/components/SocialIcons"
import { resolveVisibleSocialLinks } from "@/lib/socialLinks"
import { usePhotoPalette, hexToRgba, getReadableInkOnHex, resolvePhotoPaletteColor } from "@/lib/colorExtractor"
import { resolveSyncedQuickStats } from "@/lib/portfolioStats"
import { formatExperiencePeriod } from "@/lib/experiencePeriod"
import { resolveValidResumeUrl } from "@/lib/coverSkills"

/**
 * Handcrafted Bespoke Doodle #1 — The Thinker's Spark (Section-Adaptive)
 */
function ThinkerLightbulbDoodle({
  className = "",
  isPhone = false,
  accent = "#f59e0b",
}: {
  className?: string;
  isPhone?: boolean;
  accent?: string;
}) {
  const safeAccent = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(accent.trim())
    ? accent.trim()
    : "#f59e0b";

  const bulbSvg = (
    <svg
      viewBox="0 0 112 128"
      className={
        isPhone
          ? "w-11 h-12 sm:w-14 sm:h-16 overflow-visible"
          : "w-18 h-21 sm:w-21 sm:h-24 overflow-visible"
      }
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Soft ambient halo tinted to the active section color */}
      <circle
        cx="56"
        cy="54"
        r="34"
        fill={hexToRgba(safeAccent, 0.16)}
        className="animate-spark-glow"
        stroke="none"
      />

      {/* Animated pulsing light rays & mini sparkles */}
      <g className="animate-bulb-rays">
        <path d="M56 6 L56 15" stroke={safeAccent} strokeWidth="3.2" />
        <path d="M23 19 L30 26" stroke={safeAccent} strokeWidth="3" />
        <path d="M89 19 L82 26" stroke={safeAccent} strokeWidth="3" />
        <path d="M12 52 L21 52" stroke={safeAccent} strokeWidth="3" />
        <path d="M100 52 L91 52" stroke={safeAccent} strokeWidth="3" />
        {/* Tiny playful 4-point star top-right */}
        <path
          d="M93 30 L94.8 34.2 L99 36 L94.8 37.8 L93 42 L91.2 37.8 L87 36 L91.2 34.2 Z"
          fill={safeAccent}
          stroke="none"
        />
      </g>

      {/* Bulb glass body with soft adaptive fill */}
      <path
        d="M39 81 C27 72 22 57 25 43 C29 25 43 18 56 18 C69 18 83 25 87 43 C90 57 85 72 73 81 L71 92 C71 94 69 96 67 96 L45 96 C43 96 41 94 41 92 Z"
        fill={hexToRgba(safeAccent, 0.34)}
        stroke="var(--foreground)"
        strokeWidth="2.8"
      />

      {/* Glossy glass highlight arc */}
      <path
        d="M36 44 C37 33 43 27 51 25"
        stroke="rgba(255,255,255,0.82)"
        strokeWidth="3.2"
      />
      <circle cx="35" cy="51" r="1.8" fill="rgba(255,255,255,0.75)" stroke="none" />

      {/* Warm internal filament stem + glowing coil */}
      <path
        d="M47 95 L47 74 C47 68 42 66 43 60 M65 95 L65 74 C65 68 70 66 69 60"
        stroke={safeAccent}
        strokeWidth="1.9"
        opacity="0.72"
      />
      <path
        d="M44 37 Q48 31 52 37 Q56 31 60 37 Q64 31 68 37"
        stroke={safeAccent}
        strokeWidth="2.5"
      />

      {/* Cute expressive eyes looking slightly right toward the bubble */}
      <circle cx="48" cy="53" r="3.6" fill="var(--foreground)" stroke="none" />
      <circle cx="66" cy="53" r="3.6" fill="var(--foreground)" stroke="none" />
      <circle cx="49.3" cy="51.6" r="1.3" fill="var(--surface)" stroke="none" />
      <circle cx="67.3" cy="51.6" r="1.3" fill="var(--surface)" stroke="none" />

      {/* Soft adaptive blush cheeks */}
      <ellipse cx="42" cy="60" rx="3.4" ry="2" fill={hexToRgba(safeAccent, 0.6)} stroke="none" />
      <ellipse cx="72" cy="60" rx="3.4" ry="2" fill={hexToRgba(safeAccent, 0.6)} stroke="none" />

      {/* Happy curved smile */}
      <path
        d="M52 60 Q57 65 62 60"
        stroke="var(--foreground)"
        strokeWidth="2.2"
      />

      {/* Detailed screw base collar */}
      <rect
        x="42"
        y="96"
        width="28"
        height="16"
        rx="6"
        fill="var(--surface)"
        stroke="var(--foreground)"
        strokeWidth="2.5"
      />
      <path d="M43 102 L69 102" stroke="var(--foreground)" strokeWidth="2.1" />
      <path d="M44 107.5 L68 107.5" stroke="var(--foreground)" strokeWidth="2.1" />
      {/* Bottom contact point */}
      <path
        d="M49 112 C49 117 63 117 63 112"
        fill={safeAccent}
        stroke="var(--foreground)"
        strokeWidth="2.2"
      />
    </svg>
  );

  if (isPhone) {
    return (
      <div
        className={`relative inline-flex items-center align-middle animate-doodle-float ${className}`}
        aria-hidden="true"
      >
        {bulbSvg}
      </div>
    );
  }

  return (
    <div className={`relative inline-flex items-center gap-3 ${className}`} aria-hidden="true">
      <div className="animate-doodle-float shrink-0">{bulbSvg}</div>

      {/* Adaptive Neo-Brutalist Speech Bubble Sticker */}
      <div
        className="hidden sm:flex relative items-center gap-2 px-4 py-2 rounded-2xl border-[2px] border-[var(--border)] -rotate-[1.8deg] animate-doodle-float-reverse transition-all duration-200 hover:rotate-0 hover:-translate-y-0.5 cursor-default group/sticker"
        style={{
          backgroundColor: "var(--surface)",
          backgroundImage: `linear-gradient(135deg, ${hexToRgba(safeAccent, 0.2)} 0%, ${hexToRgba(safeAccent, 0.08)} 100%)`,
          boxShadow: `3.5px 3.5px 0 ${safeAccent}`,
        }}
      >
        {/* Crisp Speech Bubble Tail pointing to the lightbulb */}
        <span
          aria-hidden="true"
          className="absolute -left-[9px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 rotate-45 border-l-[2px] border-b-[2px] border-[var(--border)] rounded-[1px]"
          style={{
            backgroundColor: "var(--surface)",
            backgroundImage: `linear-gradient(135deg, ${hexToRgba(safeAccent, 0.2)} 0%, ${hexToRgba(safeAccent, 0.14)} 100%)`,
          }}
        />

        {/* Mini Accent Dot */}
        <span
          aria-hidden="true"
          className="w-2 h-2 rounded-full border border-[var(--border)] shrink-0"
          style={{ backgroundColor: safeAccent }}
        />

        <span
          className="text-[15.5px] font-bold tracking-wide text-[var(--foreground)] leading-none inline-flex items-center gap-1.5 whitespace-nowrap"
          style={{ fontFamily: "'Patrick Hand', cursive" }}
        >
          <span>curiosity</span>
          <span
            className="font-mono text-[13px] font-black leading-none px-1 py-0.5 rounded"
            style={{
              backgroundColor: hexToRgba(safeAccent, 0.26),
              color: "var(--foreground)",
            }}
          >
            &gt;
          </span>
          <span>complexity</span>
        </span>

        {/* Hand-drawn adaptive SVG sparkle (replaces duplicate emoji) */}
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover/sticker:scale-125 group-hover/sticker:rotate-12 animate-spark-glow"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 2.5 L14.1 9.1 L20.8 11.2 L14.1 13.3 L12 20 L9.9 13.3 L3.2 11.2 L9.9 9.1 Z"
            fill={safeAccent}
            stroke="var(--foreground)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

/**
 * Handcrafted Bespoke Doodle #2 — The Toolkit Gear & Code Spark (For Technical Arsenal)
 */
function ToolkitGearDoodle({
  accent = "#f59e0b",
  className = "",
  isPhone = false,
}: {
  accent?: string
  className?: string
  isPhone?: boolean
}) {
  const safeAccent = accent.startsWith("#") ? accent : "#f59e0b"
  const gearSvg = (
    <svg
      viewBox="0 0 88 54"
      className={
        isPhone
          ? "w-16 h-10 overflow-visible animate-doodle-float shrink-0"
          : "w-20 sm:w-24 h-12 sm:h-14 overflow-visible animate-doodle-float shrink-0"
      }
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
        {/* Hand-drawn code gear (back) */}
        <g transform="translate(26, 28)">
          <circle cx="0" cy="0" r="11.5" fill={hexToRgba(safeAccent, 0.24)} stroke="var(--foreground)" strokeWidth="2.1" />
          <circle cx="0" cy="0" r="4.8" fill="var(--surface)" stroke="var(--foreground)" strokeWidth="1.9" />
          {/* Gear teeth */}
          <path d="M0 -15.5 V-12 M0 12 V15.5 M-15.5 0 H-12 M12 0 H15.5 M-11 -11 L-8.5 -8.5 M8.5 8.5 L11 11 M11 -11 L8.5 -8.5 M-8.5 8.5 L-11 11" stroke="var(--foreground)" strokeWidth="2.2" />
        </g>
        {/* Floating tilted wrench / tool tile */}
        <g transform="translate(56, 22) rotate(-8)">
          <rect
            x="-16"
            y="-12"
            width="32"
            height="24"
            rx="6"
            fill="var(--surface)"
            stroke="var(--foreground)"
            strokeWidth="2"
          />
          <rect
            x="-13"
            y="-9"
            width="26"
            height="18"
            rx="4"
            fill={hexToRgba(safeAccent, 0.16)}
            stroke="none"
          />
          {/* Tiny </> glyph */}
          <path d="M-6 -4 L-10 0 L-6 4" stroke={safeAccent} strokeWidth="2.2" />
          <path d="M6 -4 L10 0 L6 4" stroke={safeAccent} strokeWidth="2.2" />
          <path d="M1.8 -5 L-1.8 5" stroke="var(--foreground)" strokeWidth="1.9" />
        </g>
        {/* 4-point sparkle accent */}
        <path
          d="M78 8 L79.3 11.4 L82.6 12.6 L79.3 13.8 L78 17.2 L76.7 13.8 L73.4 12.6 L76.7 11.4 Z"
          fill={safeAccent}
          stroke="none"
          className="animate-spark-glow"
        />
        {/* Tiny dotted ink trail */}
        <circle cx="8" cy="14" r="1.5" fill={safeAccent} stroke="none" />
        <circle cx="14" cy="9" r="1.1" fill="var(--foreground)" opacity="0.5" stroke="none" />
    </svg>
  )

  if (isPhone) {
    return (
      <div className={`relative inline-flex items-center shrink-0 ${className}`} aria-hidden="true">
        {gearSvg}
      </div>
    )
  }

  return (
    <div className={`relative inline-flex items-center gap-2.5 shrink-0 ${className}`} aria-hidden="true">
      {gearSvg}

      <div
        className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-[1.8px] border-[var(--border)] -rotate-[1.5deg] animate-doodle-float-reverse transition-transform duration-200 hover:rotate-0"
        style={{
          backgroundColor: "var(--surface)",
          backgroundImage: `linear-gradient(135deg, ${hexToRgba(safeAccent, 0.18)} 0%, ${hexToRgba(safeAccent, 0.06)} 100%)`,
          boxShadow: `2.5px 2.5px 0 ${safeAccent}`,
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full shrink-0"
          style={{ backgroundColor: safeAccent }}
        />
        <span
          className="text-[13.5px] font-bold tracking-wide text-[var(--foreground)] whitespace-nowrap leading-none"
          style={{ fontFamily: "'Patrick Hand', cursive" }}
        >
          built to solve
        </span>
      </div>
    </div>
  )
}

/**
 * Handcrafted Bespoke Doodle #3 — The Journey Route & Milestone Pin (For Experience & Credentials)
 */
function JourneyRouteDoodle({
  accent = "#06b6d4",
  className = "",
  isPhone = false,
}: {
  accent?: string
  className?: string
  isPhone?: boolean
}) {
  const safeAccent = accent.startsWith("#") ? accent : "#06b6d4"
  const routeSvg = (
    <svg
      viewBox="0 0 112 52"
      className={
        isPhone
          ? "w-[78px] h-9 overflow-visible animate-doodle-float shrink-0"
          : "w-24 sm:w-28 h-12 sm:h-14 overflow-visible animate-doodle-float shrink-0"
      }
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
        {/* Dashed ascending milestone route */}
        <path
          d="M 8 42 Q 26 42 32 30 Q 40 16 56 26 Q 70 34 86 18"
          stroke={safeAccent}
          strokeWidth="2.2"
          strokeDasharray="3.5 3.5"
        />
        {/* Past milestone stops */}
        <circle cx="8" cy="42" r="3.6" fill="var(--surface)" stroke="var(--foreground)" strokeWidth="2" />
        <circle cx="32" cy="30" r="3.6" fill={hexToRgba(safeAccent, 0.35)} stroke="var(--foreground)" strokeWidth="2" />
        <circle cx="56" cy="26" r="3.6" fill={hexToRgba(safeAccent, 0.65)} stroke="var(--foreground)" strokeWidth="2" />
        {/* Current destination map pin */}
        <g transform="translate(86, 17)">
          <path
            d="M 0 0 C -7 -8 -8 -15 0 -15 C 8 -15 7 -8 0 0 Z"
            fill={safeAccent}
            stroke="var(--foreground)"
            strokeWidth="2"
          />
          <circle cx="0" cy="-9.5" r="2.6" fill="var(--surface)" stroke="var(--foreground)" strokeWidth="1.4" />
        </g>
        {/* Mini sparkle beside pin */}
        <path
          d="M101 5 L102.2 8.2 L105.4 9.4 L102.2 10.6 L101 13.8 L99.8 10.6 L96.6 9.4 L99.8 8.2 Z"
          fill={safeAccent}
          stroke="none"
          className="animate-spark-glow"
        />
        <circle cx="19" cy="18" r="1.3" fill={safeAccent} stroke="none" opacity="0.7" />
    </svg>
  )

  if (isPhone) {
    return (
      <div className={`relative inline-flex items-center shrink-0 ${className}`} aria-hidden="true">
        {routeSvg}
      </div>
    )
  }

  return (
    <div className={`relative inline-flex items-center gap-2.5 shrink-0 ${className}`} aria-hidden="true">
      {routeSvg}

      <div
        className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-[1.8px] border-[var(--border)] rotate-[1.4deg] animate-doodle-float-reverse transition-transform duration-200 hover:rotate-0"
        style={{
          backgroundColor: "var(--surface)",
          backgroundImage: `linear-gradient(135deg, ${hexToRgba(safeAccent, 0.18)} 0%, ${hexToRgba(safeAccent, 0.06)} 100%)`,
          boxShadow: `2.5px 2.5px 0 ${safeAccent}`,
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full shrink-0"
          style={{ backgroundColor: safeAccent }}
        />
        <span
          className="text-[13.5px] font-bold tracking-wide text-[var(--foreground)] whitespace-nowrap leading-none"
          style={{ fontFamily: "'Patrick Hand', cursive" }}
        >
          stop by stop
        </span>
      </div>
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
  const { data: portfolio, verifiedLocalResumeUrl } = usePortfolio()
  const { personal, skills, experiences, socialLinks } = portfolio
  const quickStats = resolveSyncedQuickStats(portfolio)
  const aboutResumeUrl = React.useMemo(
    () => resolveValidResumeUrl(personal.resumeUrl, verifiedLocalResumeUrl),
    [personal.resumeUrl, verifiedLocalResumeUrl]
  )

  const aboutPhotoCandidates = React.useMemo(
    () => buildPhotoFallbackChain(personal.aboutPhotoUrl, personal.coverPhotoUrl),
    [personal.aboutPhotoUrl, personal.coverPhotoUrl]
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
  const [skillsViewMode, setSkillsViewMode] = React.useState<"matchbox" | "grid">("matchbox")
  const aboutPalette = usePhotoPalette(aboutPhotoSrc)

  const skillMatchboxItems = React.useMemo<MatchboxItem[]>(() => {
    if (!skills || skills.length === 0) return []
    return skills.map((group, idx) => {
      const photoAccentHex = resolvePhotoPaletteColor(group.color, aboutPalette)
      const rawHex = (group.color || "").trim()
      const t = getSkillGroupTheme(group, idx)
      const tint = photoAccentHex || (/^#[0-9a-fA-F]{6}$/.test(rawHex) ? rawHex : t.hex)
      const count = group.items?.length || 0

      return {
        eyebrow: `CAP. ${String(idx + 1).padStart(2, "0")}`,
        title: group.category,
        detail: `${count} ${count === 1 ? "tool" : "tools"}`,
        tint,
        icon: renderSkillIcon(group.icon, "w-4 h-4 shrink-0"),
        content: (
          <div className="h-full flex flex-col justify-between gap-2 font-mono">
            <div className="min-h-0 flex-1 flex flex-col">
              {/* Perforated ticket-stub header with tear-seam registration dots */}
              <div className="relative flex items-center justify-between gap-2 pb-1 mb-1.5 border-b-2 border-dashed border-stone-900/20 dark:border-white/18 shrink-0">
                <span
                  aria-hidden="true"
                  className="absolute -bottom-[4px] -left-0.5 w-1.5 h-1.5 rounded-full border border-black/80"
                  style={{ backgroundColor: tint }}
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-[4px] -right-0.5 w-1.5 h-1.5 rounded-full border border-black/80"
                  style={{ backgroundColor: tint }}
                />
                <span className="inline-flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.14em] text-stone-700 dark:text-stone-200 pl-2">
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: tint }}
                  />
                  <span>Stub · {String(idx + 1).padStart(2, "0")}</span>
                </span>
                <span
                  className="text-[8.5px] font-black uppercase tracking-[0.1em] px-1.5 py-0 rounded border pr-1.5 shrink-0"
                  style={{
                    borderColor: hexToRgba(tint, 0.55),
                    backgroundColor: hexToRgba(tint, 0.14),
                    color: `var(--mbx-accent-text, ${tint})`,
                  }}
                >
                  {count} {count === 1 ? "tool" : "tools"}
                </span>
              </div>

              {/* Crisp numbered specimen rows */}
              <div className="flex flex-col divide-y divide-dashed divide-stone-900/15 dark:divide-white/12 my-auto px-0.5">
                {(group.items || []).map((item, i) => (
                  <div
                    key={item}
                    className="group/row flex items-center gap-2 py-[3px] sm:py-1 px-1 transition-transform duration-150 hover:translate-x-1"
                  >
                    <span
                      className="text-[9px] font-black tabular-nums w-4 shrink-0"
                      style={{ color: `var(--mbx-accent-text, ${tint})` }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[10.5px] sm:text-[11px] font-bold text-stone-900 dark:text-stone-100 leading-tight truncate">
                      {item}
                    </span>
                    <span
                      className="ml-auto text-[9px] opacity-0 group-hover/row:opacity-100 transition-opacity shrink-0"
                      style={{ color: tint }}
                      aria-hidden="true"
                    >
                      ✦
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Ticket stub bottom rail with tiny handwritten note */}
            <div className="hidden sm:flex items-center justify-between gap-2 pt-1 px-1 border-t border-dashed border-stone-900/15 dark:border-white/15 shrink-0">
              <span
                className="text-[11px] font-bold -rotate-1 leading-none"
                style={{
                  fontFamily: "'Patrick Hand', cursive",
                  color: `var(--mbx-accent-text, ${tint})`,
                }}
              >
                packed & ready ✦
              </span>
              <span className="text-[8px] font-black uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
                CAP · {String(idx + 1).padStart(2, "0")}
              </span>
            </div>
          </div>
        ),
      }
    })
  }, [skills, aboutPalette])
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

  const flipJobTitle = (personal?.aboutCurrentWork || personal?.role || "").trim()
  const flipJobOrg = (personal?.aboutWorkPlace || "").trim()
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
      const rack = passRackRef.current
      const el = passItemRefs.current[stopId]
      if (rack && el) {
        const targetLeft = el.offsetLeft - (rack.clientWidth - el.clientWidth) / 2
        rack.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" })
      }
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
  const activePassControlColor =
    (activeBadgeExp?.ribbonColor || "").trim() ||
    (isActiveBadgeCurr ? "#10b981" : "#b59a6c")

  return (
    <section id={id} className="overflow-x-clip py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl xl:max-w-7xl mx-auto space-y-12 sm:space-y-16 scroll-mt-14">
      {/* ── HEADER ── */}
      <div className="pb-6 border-b-2 border-black dark:border-stone-800 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 lg:max-w-2xl">
            <div className="flex items-end justify-between gap-3">
              <div className="min-w-0 flex-1 space-y-2">
                <SketchSectionTitle
                  text={personal.aboutHeading || "Behind the Terminal"}
                  accent={(personal.aboutChapterColor || personal.aboutPersonaColor || "#f59e0b").trim()}
                  fallbackAccent="#f59e0b"
                  className="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-[1.08] text-black dark:text-white font-hero-heading"
                />
                <SketchAccentUnderline
                  accent={(personal.aboutChapterColor || personal.aboutPersonaColor || "#f59e0b").trim()}
                  fallbackAccent="#f59e0b"
                />
              </div>
              {/* On phone & tablet: compact Thinker Doodle anchored neatly right beside heading */}
              <div className="lg:hidden shrink-0 pb-0.5">
                <ThinkerLightbulbDoodle
                  isPhone
                  accent={(personal.aboutChapterColor || personal.aboutPersonaColor || "#f59e0b").trim()}
                />
              </div>
            </div>
            <p className="text-xs sm:text-sm font-mono text-stone-700 dark:text-stone-300 leading-relaxed">
              {personal.aboutSubtitle || "Curious mind blending machine learning fundamentals with expressive software architecture. Here is who I am, how I build, and where I am headed."}
            </p>
          </div>

          {/* On laptop & desktop: keep the right-hand Thinker Doodle with speech bubble */}
          <div className="hidden lg:block self-start lg:self-end shrink-0">
            <ThinkerLightbulbDoodle
              accent={(personal.aboutChapterColor || personal.aboutPersonaColor || "#f59e0b").trim()}
            />
          </div>
        </div>
      </div>

      {/* ── PROFILE & BIO ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Unified Bespoke Physical Exhibition Frame (3D Flippable) */}
        <div className="lg:col-span-5 flex flex-col items-center sm:items-start space-y-3">
          {/* Top Washi Tape (Single Photo-Adaptive Color with Hand-Drawn Doodle Print) */}
          <div
            className="w-32 sm:w-36 h-6 border-t border-b border-black/25 dark:border-white/25 rotate-[-1.5deg] mx-auto sm:ml-10 -mb-4 z-20 relative overflow-hidden backdrop-blur-xs rounded-[2px] pointer-events-none flex items-center justify-center transition-colors duration-500"
            style={{
              backgroundColor: hexToRgba(aboutPalette.dominant, 0.86),
              boxShadow: "0 2px 6px rgba(0,0,0,0.14), inset 0 1px 0 rgba(255,255,255,0.38)",
              color: getReadableInkOnHex(aboutPalette.dominant, "#FAF8F3", "#171717"),
            }}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 144 24"
              preserveAspectRatio="none"
              className="w-full h-full opacity-75"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Left 4-point sparkle */}
              <path
                d="M14 5 L15.4 9.2 L19.6 10.6 L15.4 12 L14 16.2 L12.6 12 L8.4 10.6 L12.6 9.2 Z"
                fill="currentColor"
                fillOpacity="0.22"
              />
              {/* Tiny dot accents */}
              <circle cx="28" cy="7.5" r="1.1" fill="currentColor" stroke="none" />
              <circle cx="34" cy="16.5" r="1.2" fill="currentColor" stroke="none" />
              {/* Playful hand-drawn wavy line */}
              <path d="M40 12.5 Q46 6.5 52 12.5 T64 12.5 T76 12.5" />
              {/* Center mini heart doodle */}
              <path
                d="M90 15.2 C86.8 12.6 84.5 10.2 84.5 8.1 C84.5 6.3 85.9 5.2 87.4 5.2 C88.6 5.2 89.5 5.9 90 6.8 C90.5 5.9 91.4 5.2 92.6 5.2 C94.1 5.2 95.5 6.3 95.5 8.1 C95.5 10.2 93.2 12.6 90 15.2 Z"
                fill="currentColor"
                fillOpacity="0.18"
              />
              {/* Tiny sparkle cross */}
              <path d="M107 7 V13 M104 10 H110" />
              {/* Little dashed loop / swirl */}
              <path d="M116 14.5 Q120 7 124 12 Q127 16 130 9.5" />
              {/* Right mini star dot */}
              <circle cx="136" cy="14" r="1.2" fill="currentColor" stroke="none" />
              {/* Subtle top & bottom stitching ticks */}
              <path d="M4 2.5 H12 M22 2.5 H30 M112 2.5 H120 M130 2.5 H140" opacity="0.4" strokeWidth="1" />
              <path d="M8 21.5 H16 M52 21.5 H64 M98 21.5 H108 M124 21.5 H134" opacity="0.4" strokeWidth="1" />
            </svg>
          </div>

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

                  {/* Location + Resume CTA + Flip Trigger */}
                  {(personal.location || aboutResumeUrl || canFlipPhoto) && (
                    <div className="pt-2 border-t border-stone-200 dark:border-stone-800/80 flex items-center justify-between gap-2 text-[11px] font-mono text-stone-600 dark:text-stone-400 flex-wrap">
                      {personal.location ? (
                        <div className="flex items-center gap-1.5 min-w-0">
                          <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                          <span className="truncate">{personal.location}</span>
                        </div>
                      ) : (
                        <span />
                      )}

                      <div className="flex items-center gap-1.5 shrink-0">
                        {aboutResumeUrl && (() => {
                          const raw = (aboutPalette.dominant || "#FDE047").trim();
                          const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(raw) ? raw : "#FDE047";
                          const full =
                            hex.length === 4
                              ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`
                              : hex;
                          const r = parseInt(full.slice(1, 3), 16);
                          const g = parseInt(full.slice(3, 5), 16);
                          const b = parseInt(full.slice(5, 7), 16);
                          const fg = (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.58 ? "#171717" : "#FFFFFF";
                          return (
                            <Link
                              href={aboutResumeUrl}
                              target={aboutResumeUrl.startsWith("http") ? "_blank" : undefined}
                              rel={aboutResumeUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border-[1.5px] border-[var(--border)] text-[10px] font-black uppercase tracking-wider shrink-0 transition-all hover:-translate-y-0.5 hover:opacity-95"
                              style={{
                                backgroundColor: hex,
                                color: fg,
                                boxShadow: "1.5px 1.5px 0 var(--border)",
                              }}
                            >
                              <FileText className="w-2.5 h-2.5" />
                              <span>Resume</span>
                            </Link>
                          );
                        })()}

                        {canFlipPhoto && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800/90 border border-black/15 dark:border-white/20 text-[10px] font-bold text-stone-700 dark:text-stone-200 shrink-0 group-hover:bg-amber-100 dark:group-hover:bg-stone-700 transition-colors">
                            <RotateCw className="w-3 h-3" />
                            <span>Flip</span>
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* ── BACK FACE: Crisp Photo-Adaptive Backstage Pass & Timeline Dossier ── */}
              {canFlipPhoto && (
                <div
                  className={`absolute inset-0 w-full h-full rounded-2xl bg-[#FFFDFA] dark:bg-[#11131C] text-[var(--foreground)] border-2 sm:border-3 border-black dark:border-white/85 shadow-[8px_8px_0_#000] dark:shadow-[8px_8px_0_#fff] flex flex-col overflow-hidden [backface-visibility:hidden] ${
                    isFlipped ? "pointer-events-auto" : "pointer-events-none"
                  }`}
                  style={{ transform: "rotateY(180deg)" }}
                >
                  {/* Subtle drafting dot-grid micro-texture */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-45 dark:opacity-25"
                    style={{
                      backgroundImage: "radial-gradient(currentColor 0.75px, transparent 0.75px)",
                      backgroundSize: "14px 14px",
                      color: hexToRgba(aboutPalette.dominant, 0.35),
                    }}
                  />

                  {/* Top Photo-Synced Accent Bar */}
                  <div
                    aria-hidden="true"
                    className="relative z-20 h-1.5 w-full shrink-0"
                    style={{ background: aboutPalette.gradient }}
                  />

                  {/* Header: Mini Portrait + Signature + Live Palette Dots + Front Flip Pill */}
                  <div className="relative z-10 px-3.5 sm:px-4 pt-2.5 pb-2 border-b border-dashed border-[var(--divider)] flex items-center justify-between gap-2 shrink-0 bg-[#FFFDFA]/85 dark:bg-[#11131C]/85 backdrop-blur-sm">
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        className="relative w-8 h-8 rounded-full overflow-hidden border-2 bg-stone-200 dark:bg-stone-800 shrink-0"
                        style={{
                          borderColor: aboutPalette.dominant,
                          boxShadow: `0 0 0 2px ${hexToRgba(aboutPalette.dominant, 0.22)}`,
                        }}
                      >
                        <Image
                          src={aboutPhotoSrc}
                          alt={personal.name || "Harsh Aryan"}
                          fill
                          unoptimized
                          sizes="32px"
                          className="object-cover"
                          style={getPhotoFramingStyle(
                            personal.aboutPhotoZoom,
                            personal.aboutPhotoPositionX,
                            personal.aboutPhotoPositionY
                          )}
                          onError={markAboutPhotoFailed}
                        />
                      </div>
                      <div className="min-w-0 flex flex-col">
                        <h4 className="font-signature text-[19px] sm:text-[21px] font-bold text-[var(--foreground)] leading-none truncate">
                          {personal.name || "Harsh Aryan"}
                        </h4>
                        <div className="flex items-center gap-1 mt-0.5" aria-hidden="true">
                          {[aboutPalette.dominant, aboutPalette.secondary, aboutPalette.accent].map((hex, i) => (
                            <span
                              key={i}
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <span
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--foreground)] text-[var(--background)] font-mono text-[8.5px] font-black uppercase tracking-wider shrink-0"
                      style={{ boxShadow: `2px 2px 0 ${aboutPalette.dominant}` }}
                    >
                      <RotateCw className="w-2.5 h-2.5" />
                      <span>Front</span>
                    </span>
                  </div>

                  {/* Body: Connected Timeline Cards (Zero top/bottom clipping!) */}
                  <div className="relative z-10 flex-1 min-h-0 px-3.5 sm:px-4 py-2.5 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden flex flex-col">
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
                          <div
                            className="my-auto relative overflow-hidden rounded-xl border border-[var(--border)]/20 bg-[var(--surface)] p-4 text-center space-y-2"
                            style={{
                              boxShadow: `3px 3px 0 ${hexToRgba(aboutPalette.dominant, 0.25)}`,
                            }}
                          >
                            <div
                              className="w-8 h-8 rounded-full mx-auto flex items-center justify-center border"
                              style={{
                                backgroundColor: hexToRgba(aboutPalette.dominant, 0.14),
                                borderColor: hexToRgba(aboutPalette.dominant, 0.4),
                                color: aboutPalette.dominant,
                              }}
                            >
                              <Sparkles className="w-4 h-4" />
                            </div>
                            <p
                              className="text-xs font-semibold text-[var(--foreground)] leading-relaxed"
                              style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
                            >
                              &ldquo;{personal.headline || "Profile details can be customized from the Admin Panel."}&rdquo;
                            </p>
                          </div>
                        );
                      }

                      return (
                        <div className="relative pl-5 my-auto flex flex-col gap-2.5">
                          {/* Vertical Photo-Synced Spine */}
                          {activeNodesCount >= 2 && (
                            <div
                              aria-hidden="true"
                              className="absolute left-[5.5px] top-3 bottom-3 w-[1.5px] rounded-full opacity-70"
                              style={{
                                background: `linear-gradient(180deg, ${aboutPalette.dominant}, ${aboutPalette.secondary}, ${aboutPalette.accent})`,
                              }}
                            />
                          )}

                          {/* 01 · Current Role */}
                          {hasJobNode && (
                            <div className="group/node relative">
                              <span
                                aria-hidden="true"
                                className="absolute -left-5 top-2.5 w-3 h-3 rounded-full bg-[var(--surface)] border-2 flex items-center justify-center"
                                style={{ borderColor: aboutPalette.dominant }}
                              >
                                <span
                                  className="w-1 h-1 rounded-full animate-pulse motion-reduce:animate-none"
                                  style={{ backgroundColor: aboutPalette.dominant }}
                                />
                              </span>

                              <div
                                className="relative flex items-stretch gap-2 rounded-xl bg-[var(--surface)] border border-[var(--border)]/18 dark:border-white/14 px-2.5 py-2 transition-transform duration-150 group-hover/node:-translate-y-0.5"
                                style={{ boxShadow: `2.5px 2.5px 0 ${hexToRgba(aboutPalette.dominant, 0.25)}` }}
                              >
                                <span
                                  aria-hidden="true"
                                  className="w-[3px] rounded-full shrink-0"
                                  style={{ backgroundColor: aboutPalette.dominant }}
                                />
                                <div className="flex-1 min-w-0 space-y-1">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="inline-flex items-center gap-1 font-mono text-[8.5px] font-black uppercase tracking-[0.14em] text-[var(--muted-foreground)] leading-none">
                                      <Briefcase className="w-2.5 h-2.5 shrink-0" style={{ color: aboutPalette.dominant }} aria-hidden="true" />
                                      <span>01 · Role</span>
                                    </span>
                                    {flipJobPeriod && (
                                      <span
                                        className="px-1.5 py-0.5 rounded-full border font-mono text-[7.5px] font-black uppercase tracking-wider leading-none text-[var(--foreground)]"
                                        style={{
                                          backgroundColor: hexToRgba(aboutPalette.dominant, 0.14),
                                          borderColor: hexToRgba(aboutPalette.dominant, 0.4),
                                        }}
                                      >
                                        {flipJobPeriod}
                                      </span>
                                    )}
                                  </div>

                                  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                                    {flipJobTitle && (
                                      <span
                                        className="text-[13.5px] sm:text-[14.5px] font-bold tracking-[-0.025em] text-[var(--foreground)] leading-tight"
                                        style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif" }}
                                      >
                                        {flipJobTitle}
                                      </span>
                                    )}
                                    {flipJobOrg && (
                                      <span
                                        className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md border font-mono text-[8.5px] font-extrabold text-[var(--foreground)] leading-none"
                                        style={{
                                          backgroundColor: hexToRgba(aboutPalette.dominant, 0.13),
                                          borderColor: hexToRgba(aboutPalette.dominant, 0.36),
                                        }}
                                      >
                                        <span style={{ color: aboutPalette.dominant }} aria-hidden="true">@</span>
                                        <span>{flipJobOrg}</span>
                                      </span>
                                    )}
                                    {flipJobLocation && (
                                      <span className="inline-flex items-center gap-0.5 font-mono text-[8.5px] font-medium text-[var(--muted-foreground)] leading-none">
                                        <MapPin className="w-2.5 h-2.5 shrink-0" style={{ color: aboutPalette.dominant }} aria-hidden="true" />
                                        <span>{flipJobLocation}</span>
                                      </span>
                                    )}
                                  </div>

                                  {flipJobSummary && (
                                    <p
                                      className="text-[10.5px] font-medium text-[var(--muted-foreground)] leading-snug line-clamp-2"
                                      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
                                    >
                                      {flipJobSummary}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                          )}

                          {/* 02 · Education */}
                          {hasEduNode && (
                            <div className="group/node relative">
                              <span
                                aria-hidden="true"
                                className="absolute -left-5 top-2.5 w-3 h-3 rounded-full bg-[var(--surface)] border-2 flex items-center justify-center"
                                style={{ borderColor: aboutPalette.secondary }}
                              >
                                <span
                                  className="w-1 h-1 rounded-full"
                                  style={{ backgroundColor: aboutPalette.secondary }}
                                />
                              </span>

                              <div
                                className="relative flex items-stretch gap-2 rounded-xl bg-[var(--surface)] border border-[var(--border)]/18 dark:border-white/14 px-2.5 py-2 transition-transform duration-150 group-hover/node:-translate-y-0.5"
                                style={{ boxShadow: `2.5px 2.5px 0 ${hexToRgba(aboutPalette.secondary, 0.25)}` }}
                              >
                                <span
                                  aria-hidden="true"
                                  className="w-[3px] rounded-full shrink-0"
                                  style={{ backgroundColor: aboutPalette.secondary }}
                                />
                                <div className="flex-1 min-w-0 space-y-1">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="inline-flex items-center gap-1 font-mono text-[8.5px] font-black uppercase tracking-[0.14em] text-[var(--muted-foreground)] leading-none">
                                      <GraduationCap className="w-2.5 h-2.5 shrink-0" style={{ color: aboutPalette.secondary }} aria-hidden="true" />
                                      <span>02 · Education</span>
                                    </span>
                                    {(flipEduPeriod || flipEduStatus) && (
                                      <span
                                        className="px-1.5 py-0.5 rounded-full border font-mono text-[7.5px] font-black uppercase tracking-wider leading-none text-[var(--foreground)]"
                                        style={{
                                          backgroundColor: hexToRgba(aboutPalette.secondary, 0.14),
                                          borderColor: hexToRgba(aboutPalette.secondary, 0.4),
                                        }}
                                      >
                                        {flipEduPeriod || flipEduStatus}
                                      </span>
                                    )}
                                  </div>

                                  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                                    {flipEduDegree && (
                                      <span
                                        className="text-[13.5px] sm:text-[14.5px] font-bold tracking-[-0.025em] text-[var(--foreground)] leading-tight"
                                        style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif" }}
                                      >
                                        {flipEduDegree}
                                      </span>
                                    )}
                                    {flipEduCollege && (
                                      <span
                                        className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md border font-mono text-[8.5px] font-extrabold text-[var(--foreground)] leading-none"
                                        style={{
                                          backgroundColor: hexToRgba(aboutPalette.secondary, 0.13),
                                          borderColor: hexToRgba(aboutPalette.secondary, 0.36),
                                        }}
                                      >
                                        <span style={{ color: aboutPalette.secondary }} aria-hidden="true">@</span>
                                        <span>{flipEduCollege}</span>
                                      </span>
                                    )}
                                    {flipEduStatus && flipEduPeriod && (
                                      <span className="font-mono text-[8.5px] font-medium text-[var(--muted-foreground)] leading-none">
                                        · {flipEduStatus}
                                      </span>
                                    )}
                                  </div>

                                  {flipEduSummary && (
                                    <p
                                      className="text-[10.5px] font-medium text-[var(--muted-foreground)] leading-snug line-clamp-2"
                                      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
                                    >
                                      {flipEduSummary}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                          )}

                          {/* 03 · Focus / Highlights */}
                          {hasExtraNode && (
                            <div className="group/node relative">
                              <span
                                aria-hidden="true"
                                className="absolute -left-5 top-2.5 w-3 h-3 rounded-full bg-[var(--surface)] border-2 flex items-center justify-center"
                                style={{ borderColor: aboutPalette.accent }}
                              >
                                <span
                                  className="w-1 h-1 rounded-full"
                                  style={{ backgroundColor: aboutPalette.accent }}
                                />
                              </span>

                              <div
                                className="relative flex items-stretch gap-2 rounded-xl bg-[var(--surface)] border border-[var(--border)]/18 dark:border-white/14 px-2.5 py-2 transition-transform duration-150 group-hover/node:-translate-y-0.5"
                                style={{ boxShadow: `2.5px 2.5px 0 ${hexToRgba(aboutPalette.accent, 0.25)}` }}
                              >
                                <span
                                  aria-hidden="true"
                                  className="w-[3px] rounded-full shrink-0"
                                  style={{ backgroundColor: aboutPalette.accent }}
                                />
                                <div className="flex-1 min-w-0 space-y-1">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="inline-flex items-center gap-1 font-mono text-[8.5px] font-black uppercase tracking-[0.14em] text-[var(--muted-foreground)] leading-none">
                                      <Sparkles className="w-2.5 h-2.5 shrink-0" style={{ color: aboutPalette.accent }} aria-hidden="true" />
                                      <span>03 · {flipExtraLabel || "Focus"}</span>
                                    </span>
                                    {flipExtraBadge && (
                                      <span
                                        className="px-1.5 py-0.5 rounded-full border font-mono text-[7.5px] font-black uppercase tracking-wider leading-none text-[var(--foreground)]"
                                        style={{
                                          backgroundColor: hexToRgba(aboutPalette.accent, 0.14),
                                          borderColor: hexToRgba(aboutPalette.accent, 0.4),
                                        }}
                                      >
                                        {flipExtraBadge}
                                      </span>
                                    )}
                                  </div>

                                  {flipExtraTitle && (
                                    <div
                                      className="text-[13.5px] sm:text-[14.5px] font-bold tracking-[-0.025em] text-[var(--foreground)] leading-tight"
                                      style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif" }}
                                    >
                                      {flipExtraTitle}
                                    </div>
                                  )}

                                  {flipExtraSummary && (
                                    <p
                                      className="text-[10.5px] font-medium text-[var(--muted-foreground)] leading-snug line-clamp-2"
                                      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
                                    >
                                      {flipExtraSummary}
                                    </p>
                                  )}

                                  {flipExtraTags.length > 0 && (
                                    <div className="flex flex-wrap gap-1 pt-0.5">
                                      {flipExtraTags.map((tag) => (
                                        <span
                                          key={tag}
                                          className="px-1.5 py-0.5 rounded-md border font-mono text-[8.5px] font-bold leading-none text-[var(--foreground)]"
                                          style={{
                                            backgroundColor: hexToRgba(aboutPalette.accent, 0.12),
                                            borderColor: hexToRgba(aboutPalette.accent, 0.36),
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

                  {/* Sleek Single-Row Footer Dock */}
                  <div className="relative z-10 shrink-0 px-3.5 sm:px-4 py-2.5 border-t border-dashed border-[var(--divider)] bg-[var(--background)]/80 dark:bg-white/[0.025] flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[var(--muted-foreground)] truncate">
                      <MapPin className="w-3 h-3 shrink-0" style={{ color: aboutPalette.accent }} aria-hidden="true" />
                      <span className="truncate">{(personal.location || "India").replace(/,(\S)/g, ", $1")}</span>
                    </span>

                    {showFlipSocials && providedFlipSocials.length > 0 && (
                      <div className="flex items-center gap-1.5 shrink-0">
                        {providedFlipSocials.map((item) => (
                          <a
                            key={item.id}
                            href={item.href}
                            target={item.platform === "email" ? undefined : "_blank"}
                            rel={item.platform === "email" ? undefined : "noopener noreferrer"}
                            onClick={(e) => e.stopPropagation()}
                            title={item.label}
                            aria-label={item.label}
                            className="w-7 h-7 rounded-lg border-[1.5px] border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] shadow-[1.5px_1.5px_0_var(--border)] flex items-center justify-center transition-all duration-150 hover:-translate-y-0.5 hover:bg-[var(--brand-primary)] hover:text-[#171717] hover:border-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-indigo)]"
                          >
                            {item.icon}
                          </a>
                        ))}
                      </div>
                    )}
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
              const rawColor = (personal.aboutPersonaColor || "#FDE047").trim();
              const pColor = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(rawColor) ? rawColor : "#FDE047";
              const fullHex =
                pColor.length === 4
                  ? `#${pColor[1]}${pColor[1]}${pColor[2]}${pColor[2]}${pColor[3]}${pColor[3]}`
                  : pColor;
              const r = parseInt(fullHex.slice(1, 3), 16);
              const g = parseInt(fullHex.slice(3, 5), 16);
              const b = parseInt(fullHex.slice(5, 7), 16);
              const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
              const badgeFg = luminance > 0.58 ? "#171717" : "#FFFFFF";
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
                <div className="flex items-center gap-3 sm:gap-3.5 pb-1.5 pt-0.5 flex-wrap sm:flex-nowrap">
                  {pHeading && (
                    <span className="relative inline-flex items-baseline shrink-0">
                      <span
                        className="relative z-10 text-[1.65rem] sm:text-[1.95rem] font-extrabold tracking-[-0.035em] leading-[1.05] text-[var(--foreground)] select-none"
                        style={{
                          fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif",
                        }}
                      >
                        {pHeading}
                      </span>
                      {/* Curved hand-drawn Brand-Kit marker swipe */}
                      <svg
                        viewBox="0 0 120 12"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-1 left-0 w-full h-[9px] sm:h-[10px] z-0"
                      >
                        <path
                          d="M2 8.5 Q 42 2.5, 118 6.8"
                          fill="none"
                          stroke={pColor}
                          strokeWidth="6.5"
                          strokeLinecap="round"
                          opacity="0.88"
                        />
                        <path
                          d="M6 10.2 Q 52 5.2, 114 8.6"
                          fill="none"
                          stroke="var(--foreground)"
                          strokeWidth="1.2"
                          strokeLinecap="round"
                          opacity="0.22"
                        />
                      </svg>
                    </span>
                  )}

                  {pBadge && (
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border-[1.5px] border-[var(--border)] shadow-[2px_2px_0_var(--border)] -rotate-2 hover:rotate-0 transition-transform duration-150 font-mono text-[9.5px] sm:text-[10px] font-black uppercase tracking-[0.14em] leading-none shrink-0 select-none"
                      style={{
                        backgroundColor: pColor,
                        color: badgeFg,
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: badgeFg }}
                        aria-hidden="true"
                      />
                      <span>{pBadge}</span>
                    </span>
                  )}

                  {/* Sketchbook editorial rule completing the row */}
                  <span
                    className="hidden sm:flex items-center flex-1 min-w-[24px] gap-1.5 opacity-80"
                    aria-hidden="true"
                  >
                    <span className="flex-1 border-t-[1.5px] border-dashed border-[var(--divider)]" />
                    <span
                      className="w-2 h-2 rotate-45 rounded-[1px] border-[1.5px] border-[var(--border)] shrink-0"
                      style={{ backgroundColor: pColor }}
                    />
                  </span>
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

          {/* Quick Stats Grid (Photo-Adaptive Sketchbook Sticker Cards — Dynamically Synced) */}
          {quickStats.length > 0 && (() => {
            const bmPalette = [
              aboutPalette.dominant,
              aboutPalette.secondary,
              aboutPalette.accent,
              `color-mix(in srgb, ${aboutPalette.dominant} 50%, ${aboutPalette.secondary})`,
            ];
            return (
              <div className="space-y-3 pt-3">
                <div>
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-mono text-[10px] sm:text-[11px] font-black uppercase tracking-wider -rotate-1 select-none transition-shadow duration-300"
                    style={{ boxShadow: `2px 2px 0 ${aboutPalette.dominant}` }}
                  >
                    <span>🏷️</span>
                    <span>KEY BENCHMARKS</span>
                  </span>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5 pt-1.5">
                  {quickStats?.map((st, i) => {
                    const theme = getBenchmarkStickerTheme(st, i);
                    const bmColor = bmPalette[i % bmPalette.length];
                    return (
                      <div
                        key={i}
                        className={`benchmark-adaptive-card group relative pt-3.5 pb-2.5 px-3 sm:px-3.5 rounded-2xl border-2 ${theme.tilt} transition-all duration-200 hover:rotate-0 hover:-translate-y-1.5 hover:scale-[1.03] select-none cursor-default`}
                        style={{ "--bm-color": bmColor } as React.CSSProperties}
                      >
                        {/* Photo-Adaptive Washi Tape pinned at top */}
                        <div
                          className="benchmark-adaptive-tape absolute -top-1.5 left-1/2 -translate-x-1/2 w-10 sm:w-12 h-2.5 border shadow-xs rotate-[-1deg] rounded-xs backdrop-blur-xs pointer-events-none z-10 transition-colors duration-300"
                          aria-hidden="true"
                        />

                        {/* Top Row: Mini Tag Badge & Index */}
                        <div className="flex items-center justify-between gap-1 mb-1.5">
                          <span className="benchmark-adaptive-badge inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[8.5px] sm:text-[9px] font-mono font-black uppercase tracking-wider border transition-colors duration-300">
                            {theme.icon && <span>{theme.icon}</span>}
                            <span>{st.tag || theme.tag}</span>
                          </span>
                          <span className="text-[9.5px] font-mono font-bold text-black/35 dark:text-white/40">
                            #{String(i + 1).padStart(2, "0")}
                          </span>
                        </div>

                        {/* Big Metric Value */}
                        <div className="benchmark-adaptive-value text-xl sm:text-2xl font-black font-mono tracking-tight leading-none transition-colors duration-300">
                          {st.value}
                        </div>

                        {/* Label */}
                        <div className="benchmark-adaptive-label text-[10.5px] sm:text-[11px] font-mono font-black uppercase tracking-wider mt-1.5 leading-tight transition-colors duration-300">
                          {st.label}
                        </div>

                        {/* Sublabel */}
                        {st.sublabel && (
                          <div className="benchmark-adaptive-sublabel text-[9px] font-mono truncate mt-0.5 leading-tight font-medium transition-colors duration-300">
                            {st.sublabel}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </div>
      </div>

      {/* ── TECHNICAL ARSENAL ── */}
      <div className="space-y-6 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-black/10 dark:border-white/10">
          <div className="space-y-1.5 min-w-0 flex-1">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap min-w-0">
                <span className="sketch-stamp font-black">
                  {(personal?.skillsBadge || "CORE CAPABILITIES").trim()}
                </span>
                <span className="font-mono text-xs font-black uppercase text-stone-500 dark:text-stone-400">
                  {`// ${(personal?.skillsHeading || "TECHNICAL ARSENAL").trim()}`}
                </span>
              </div>
              <div className="sm:hidden shrink-0">
                <ToolkitGearDoodle
                  isPhone
                  accent={(personal.aboutChapterColor || personal.aboutPersonaColor || "#f59e0b").trim()}
                />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-0.5">
              <p className="text-xs sm:text-sm font-mono text-stone-600 dark:text-stone-400 max-w-2xl">
                {(personal?.skillsSubtitle || "").trim() ||
                  "Languages, frameworks, data tools, and core foundations powering my projects and research."}
              </p>

              {skills && skills.length > 0 && (
                <div
                  role="group"
                  aria-label="Technical arsenal view mode"
                  className="inline-flex items-center self-start sm:self-auto p-0.5 rounded-xl border-2 border-black dark:border-white/35 bg-white dark:bg-[#141621] shadow-[2.5px_2.5px_0_#000] dark:shadow-[2.5px_2.5px_0_rgba(99,102,241,0.5)] shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => setSkillsViewMode("matchbox")}
                    className={`px-2.5 py-1 rounded-lg font-mono text-[10px] font-black uppercase tracking-wider inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                      skillsViewMode === "matchbox"
                        ? "bg-black text-white dark:bg-white dark:text-black"
                        : "text-stone-600 dark:text-stone-300 hover:text-black dark:hover:text-white"
                    }`}
                  >
                    <Box className="w-3 h-3" />
                    <span>Boxes</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSkillsViewMode("grid")}
                    className={`px-2.5 py-1 rounded-lg font-mono text-[10px] font-black uppercase tracking-wider inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                      skillsViewMode === "grid"
                        ? "bg-black text-white dark:bg-white dark:text-black"
                        : "text-stone-600 dark:text-stone-300 hover:text-black dark:hover:text-white"
                    }`}
                  >
                    <LayoutGrid className="w-3 h-3" />
                    <span>Grid</span>
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="hidden sm:block shrink-0">
            <ToolkitGearDoodle
              accent={(personal.aboutChapterColor || personal.aboutPersonaColor || "#f59e0b").trim()}
            />
          </div>
        </div>

        {(!skills || skills.length === 0) ? (
          <div className="p-8 text-center rounded-2xl bg-white/50 dark:bg-stone-900/40 border border-dashed border-stone-300 dark:border-stone-700 font-mono text-xs text-stone-500">
            Technical skills will be listed here soon.
          </div>
        ) : skillsViewMode === "matchbox" ? (
          <div className="-mx-4 sm:-mx-6 lg:-mx-8 pt-1">
            <MatchboxCarousel
              items={skillMatchboxItems}
              variant="sketchbook"
              view="angle"
              autoplay={false}
              defaultOpen={false}
              showControls={false}
              label="Technical Arsenal"
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 sm:gap-6 pt-2">
            {skills.map((group, idx) => {
            const photoAccentHex = resolvePhotoPaletteColor(group.color, aboutPalette);
            const rawHex = (group.color || "").trim();
            const customHex = photoAccentHex || (/^#[0-9a-fA-F]{6}$/.test(rawHex) ? rawHex : null);
            const t = getSkillGroupTheme(group, idx);
            const isAdaptive = Boolean(customHex);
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
                className={`relative p-5 sm:p-6 rounded-3xl dark-etch-surface ${colSpan} ${
                  isAdaptive
                    ? "skill-adaptive-card"
                    : `${t.bg} ${t.border} ${t.shadow} ${t.hoverShadow}`
                } transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between space-y-4`}
                style={isAdaptive && customHex ? ({ "--skill-color": customHex } as React.CSSProperties) : undefined}
              >
                {/* Washi tape pin on top */}
                <div
                  className={`absolute -top-2 left-1/2 -translate-x-1/2 w-14 sm:w-16 h-3 ${
                    isAdaptive ? "skill-adaptive-tape" : t.tape
                  } border border-black/25 dark:border-white/20 shadow-xs rotate-[-1deg] rounded-xs pointer-events-none z-10`}
                  aria-hidden="true"
                />

                {/* Header row */}
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b-2 border-dashed border-black/15 dark:border-white/15">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md font-mono text-[10px] font-black uppercase tracking-wider border ${
                        isAdaptive ? "skill-adaptive-badge" : t.badgeBg
                      }`}
                    >
                      <span>0{idx + 1}</span>
                    </span>
                    <span className="font-mono text-xs font-black uppercase tracking-wide text-black dark:text-white flex items-center gap-1.5">
                      {renderSkillIcon(group.icon, `w-4 h-4 shrink-0 ${isAdaptive ? "skill-adaptive-icon" : t.iconColor}`)}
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
                      className={`px-3 py-1.5 rounded-xl border border-black/20 dark:border-white/18 bg-white/95 dark:bg-[#181a28] text-stone-900 dark:text-stone-100 font-bold shadow-xs hover:scale-105 hover:-translate-y-0.5 hover:shadow-[2px_2px_0_#000] dark:hover:shadow-[2px_2px_0_rgba(129,140,248,0.85)] transition-all duration-150 flex items-center gap-1.5 select-none ${
                        isAdaptive ? "skill-adaptive-chip" : t.chipHover
                      }`}
                    >
                      <span className={`${isAdaptive ? "skill-adaptive-star" : t.starColor} text-[10px]`}>✦</span>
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
        <div data-experience-zone="true" className="space-y-10 pt-8">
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
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-black/10 dark:border-white/10">
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap min-w-0">
                      <span className="sketch-stamp font-black">
                        {expEyebrow || "EXPERIENCE & CREDENTIALS"}
                      </span>
                      {expTitle && (
                        <span className="font-mono text-xs font-black uppercase text-stone-500 dark:text-stone-400">
                          {`// ${expTitle}`}
                        </span>
                      )}
                    </div>
                    <div className="sm:hidden shrink-0">
                      <JourneyRouteDoodle
                        isPhone
                        accent={activePassControlColor}
                      />
                    </div>
                  </div>
                  {expSubtitle && (
                    <p className="text-xs sm:text-sm font-mono text-stone-600 dark:text-stone-400 max-w-2xl">
                      {expSubtitle}
                    </p>
                  )}
                </div>
                <div className="hidden sm:block shrink-0">
                  <JourneyRouteDoodle accent={activePassControlColor} />
                </div>
              </div>
            );
          })()}

          {/* Empty State */}
          {orderedJourneyStops.length === 0 ? (
            <div className="p-10 rounded-2xl border border-dashed border-black/15 dark:border-white/15 text-center space-y-2 font-mono">
              <Briefcase className="w-5 h-5 mx-auto text-stone-400" />
              <p className="text-xs font-medium text-stone-600 dark:text-stone-300">
                No work experiences published yet.
              </p>
              <p className="text-[11px] text-stone-400">
                Verified internships, research positions, and roles will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {/* ── TOP: OPEN-AIR CLASSIC HANGING LANYARD PASSES (Full-Bleed Free-Swing Stage) ── */}
              <div className="space-y-3">
                <div
                  ref={passRackRef}
                  onScroll={handlePassRackScroll}
                  className={`relative left-1/2 -translate-x-1/2 w-screen flex flex-nowrap overflow-x-auto overflow-y-hidden overscroll-x-contain snap-x snap-mandatory gap-4 lg:gap-6 px-6 md:px-10 xl:px-12 pt-1 pb-12 -mb-7 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden items-start scroll-smooth ${
                    orderedJourneyStops.length <= 4
                      ? "xl:overflow-visible xl:justify-center xl:pb-6 xl:mb-0"
                      : "justify-start"
                  }`}
                  style={{ WebkitOverflowScrolling: "touch" }}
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
                    const formattedPeriod = formatExperiencePeriod(exp.period, isCurr)
                    const passAccent =
                      (exp.ribbonColor || "").trim() || (isCurr ? "#059669" : "#b59a6c")
                    const summaryText = (exp.description || "").trim()
                    const topOutcome = passDistinctHighlights[0] || ""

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
                        className={`relative flex flex-col items-center snap-center shrink-0 ${
                          orderedJourneyStops.length === 1
                            ? "w-full max-w-[330px] mx-auto"
                            : "w-[82vw] max-w-[296px] md:w-[272px] xl:w-[274px]"
                        }`}
                      >
                      {/* Open-Air Hanging Lanyard Pass — Preserved Physics & Flip with Clear Front-Face Readability */}
                      <LanyardBadge
                        height="490px"
                        cardWidth={252}
                        strapLabel={exp.company.toUpperCase()}
                        strapText={`${(exp.type || "experience").toLowerCase()} · ${formattedPeriod}`}
                        strapColor={passStrapColor}
                        inkColor={passInkColor}
                        cardColor="#f7f4ec"
                        flipButton={false}
                        flipOnClick={isSelected && passCanFlip}
                        onSelect={() => selectWorkPass(stopId, false)}
                        front={
                          <div className="relative h-full w-full bg-[#FAF8F3] dark:bg-[#191B26] text-[#171717] dark:text-[#F5F5F4] flex flex-col justify-between p-4 pt-5 select-none transition-colors duration-200">
                            {/* Subtle archival hairline inner frame */}
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-2 rounded-[10px] border border-black/[0.08] dark:border-white/[0.12] border-dashed"
                            />

                            {/* Top ribbon band (Custom Ribbon Color or Green Present / Classic Brass Past) */}
                            <div
                              className="absolute top-0 inset-x-0 h-1.5"
                              style={{ backgroundColor: passAccent }}
                            />

                            {/* Top Block: Status, Company, Role, Dates, Summary & Measurable Highlight */}
                            <div className="relative flex flex-col gap-2.5 pt-1 min-h-0">
                              {/* Status & Type Row */}
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full font-mono text-[9.5px] font-black uppercase tracking-[0.12em] leading-none border ${
                                    isCurr
                                      ? "bg-emerald-500/14 border-emerald-500/40 text-emerald-800 dark:text-emerald-300"
                                      : "bg-stone-500/10 border-stone-500/25 text-stone-700 dark:text-stone-300"
                                  }`}
                                >
                                  {isCurr && (
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                  )}
                                  <span>{isCurr ? "Current" : "Archive"}</span>
                                </span>

                                <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] text-stone-600 dark:text-stone-400 truncate">
                                  {exp.type || "Experience"}
                                </span>
                              </div>

                              {/* Wearer Portrait + Stronger Company Name */}
                              <div className="flex items-center gap-2.5">
                                <div className="relative w-10 h-10 rounded-full overflow-hidden border-[1.5px] border-black/20 dark:border-white/25 bg-stone-200 dark:bg-[#0D0E15] shrink-0">
                                  <Image
                                    src={aboutPhotoSrc}
                                    alt={personal?.name || "Harsh Aryan"}
                                    fill
                                    unoptimized
                                    sizes="40px"
                                    className="object-cover"
                                    style={getPhotoFramingStyle(
                                      personal?.aboutPhotoZoom,
                                      personal?.aboutPhotoPositionX,
                                      personal?.aboutPhotoPositionY
                                    )}
                                    onError={markAboutPhotoFailed}
                                  />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div
                                    className="font-mono text-[12px] font-black uppercase tracking-[0.06em] leading-tight truncate text-[#171717] dark:text-[#F5F5F4]"
                                    title={exp.company}
                                  >
                                    {exp.company}
                                  </div>
                                  {exp.location && (
                                    <div className="mt-0.5 inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-stone-600 dark:text-stone-400 truncate max-w-full">
                                      <MapPin className="w-2.5 h-2.5 shrink-0" style={{ color: passAccent }} />
                                      <span className="truncate">{exp.location}</span>
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Role Title */}
                              <div className="space-y-1.5">
                                <h4
                                  className="text-[19px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#171717] dark:text-white line-clamp-2"
                                  style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif" }}
                                >
                                  {exp.role}
                                </h4>

                                {/* Prominent Dates Pill (No squinting!) */}
                                <div
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-mono text-[10.5px] font-bold leading-none max-w-full"
                                  style={{
                                    backgroundColor: hexToRgba(passAccent, 0.1),
                                    borderColor: hexToRgba(passAccent, 0.38),
                                  }}
                                >
                                  <Calendar className="w-3 h-3 shrink-0" style={{ color: passAccent }} />
                                  <span className="truncate text-[#171717] dark:text-[#F5F5F4]">
                                    {formattedPeriod}
                                  </span>
                                </div>
                              </div>

                              {/* Readable Role Summary (No Flip Needed!) */}
                              {summaryText && (
                                <p className="text-[11.5px] leading-[1.42] text-stone-700 dark:text-stone-300 line-clamp-2">
                                  {summaryText}
                                </p>
                              )}

                              {/* Key Outcome / Measurable Contribution Preview */}
                              {topOutcome && (
                                <div
                                  className="rounded-lg border-l-[3px] px-2.5 py-1.5 bg-black/[0.03] dark:bg-white/[0.05] text-[10.5px] font-medium leading-[1.35] text-[#171717] dark:text-stone-200 line-clamp-2"
                                  style={{ borderLeftColor: passAccent }}
                                >
                                  {topOutcome}
                                </div>
                              )}

                              {/* Compact Skill Chips */}
                              {passSkills.length > 0 && (
                                <div className="flex flex-wrap items-center gap-1 pt-0.5">
                                  {passSkills.slice(0, 3).map((sk) => (
                                    <span
                                      key={sk}
                                      className="px-1.5 py-0.5 rounded bg-white dark:bg-[#0D0E15] border border-black/15 dark:border-white/15 font-mono text-[9px] font-bold text-stone-700 dark:text-stone-300 leading-none"
                                    >
                                      {sk}
                                    </span>
                                  ))}
                                  {passSkills.length > 3 && (
                                    <span className="font-mono text-[9px] font-bold text-stone-500 dark:text-stone-400">
                                      +{passSkills.length - 3}
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>

                            {/* Signature Footer + Crisp Flip Cue */}
                            <div className="relative pt-2 border-t border-black/10 dark:border-white/15 flex items-center justify-between gap-2 shrink-0">
                              <div className="font-signature text-[17px] leading-none text-[#171717] dark:text-white truncate">
                                {personal?.name || "Harsh Aryan"}
                              </div>
                              <span
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-mono text-[9px] font-bold uppercase tracking-wider border shrink-0 ${
                                  isSelected
                                    ? "bg-[#171717] text-[#FDE047] border-[#171717] dark:bg-[#FDE047] dark:text-[#171717] dark:border-[#FDE047]"
                                    : "bg-transparent border-black/15 dark:border-white/20 text-stone-600 dark:text-stone-300"
                                }`}
                              >
                                {passCanFlip && isSelected && <RotateCw className="w-2.5 h-2.5" />}
                                <span>
                                  {!passCanFlip
                                    ? isSelected
                                      ? "Active"
                                      : "Select"
                                    : isSelected
                                      ? "Flip"
                                      : "Details"}
                                </span>
                              </span>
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

                {/* Single-Line Swipe Dots & Arrows (Ribbon-Color Adaptive) */}
                {orderedJourneyStops.length > 1 && (
                  <div className="relative z-10 flex items-center justify-center gap-3 pt-1 font-mono">
                    <button
                      type="button"
                      disabled={activeBadgeIndex <= 0}
                      onClick={() => {
                        const prev = orderedJourneyStops[activeBadgeIndex - 1]
                        if (prev) selectWorkPass(prev.id || `stop-${activeBadgeIndex - 1}`, false)
                      }}
                      aria-label="Previous work pass"
                      className="p-2 rounded-full border-2 bg-[var(--surface)] disabled:opacity-30 cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95 disabled:hover:scale-100"
                      style={{
                        borderColor: `${activePassControlColor}99`,
                        color: activePassControlColor,
                        boxShadow:
                          activeBadgeIndex > 0
                            ? `0 0 12px ${activePassControlColor}28`
                            : undefined,
                      }}
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-1.5">
                      {orderedJourneyStops.map((stop, idx) => {
                        const sId = stop.id || `stop-${idx}`
                        const active = sId === activeBadgeStopId
                        const stopIsCurr = isCurrentRoleItem(stop)
                        const dotColor =
                          (stop.ribbonColor || "").trim() ||
                          (stopIsCurr ? "#10b981" : "#b59a6c")
                        return (
                          <button
                            key={sId}
                            type="button"
                            onClick={() => selectWorkPass(sId, false)}
                            aria-label={`Select pass ${idx + 1}: ${stop.company}`}
                            className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                              active ? "w-6 opacity-100" : "w-2 opacity-45 hover:opacity-85"
                            }`}
                            style={{
                              backgroundColor: dotColor,
                              boxShadow: active ? `0 0 10px ${dotColor}70` : undefined,
                            }}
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
                      className="p-2 rounded-full border-2 bg-[var(--surface)] disabled:opacity-30 cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95 disabled:hover:scale-100"
                      style={{
                        borderColor: `${activePassControlColor}99`,
                        color: activePassControlColor,
                        boxShadow:
                          activeBadgeIndex < orderedJourneyStops.length - 1
                            ? `0 0 12px ${activePassControlColor}28`
                            : undefined,
                      }}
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
                              <span>{formatExperiencePeriod(activeBadgeExp.period, isActiveBadgeCurr)}</span>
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
