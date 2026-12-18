"use client"

import React, { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Terminal,
  Cpu,
  BarChart3,
  RotateCcw,
  RotateCw,
} from "lucide-react"
import { GithubIcon } from "@/components/SocialIcons"
import { Project } from "@/data/portfolioData"

export interface CircularProjectsCarouselProps {
  projects: Project[]
  autoplay?: boolean
  className?: string
}

interface ProjectPalette {
  accent: string
  glow: string
  tintBg: string
  tagText: string
  darkBadgeBg: string
  darkBadgeBorder: string
  darkBadgeText: string
}

const PROJECT_PALETTES: ProjectPalette[] = [
  {
    accent: "#d97706",
    glow: "rgba(217, 119, 6, 0.24)",
    tintBg: "bg-amber-500/10 dark:bg-amber-400/15",
    tagText: "text-amber-800 dark:text-amber-300",
    darkBadgeBg: "rgba(245, 158, 11, 0.14)",
    darkBadgeBorder: "rgba(251, 191, 36, 0.34)",
    darkBadgeText: "#fcd34d",
  },
  {
    accent: "#059669",
    glow: "rgba(5, 150, 105, 0.24)",
    tintBg: "bg-emerald-500/10 dark:bg-emerald-400/15",
    tagText: "text-emerald-800 dark:text-emerald-300",
    darkBadgeBg: "rgba(16, 185, 129, 0.14)",
    darkBadgeBorder: "rgba(52, 211, 153, 0.34)",
    darkBadgeText: "#6ee7b7",
  },
  {
    accent: "#4f46e5",
    glow: "rgba(79, 70, 229, 0.26)",
    tintBg: "bg-indigo-500/10 dark:bg-indigo-400/15",
    tagText: "text-indigo-800 dark:text-indigo-300",
    darkBadgeBg: "rgba(99, 102, 241, 0.16)",
    darkBadgeBorder: "rgba(129, 140, 248, 0.36)",
    darkBadgeText: "#a5b4fc",
  },
  {
    accent: "#0891b2",
    glow: "rgba(8, 145, 178, 0.24)",
    tintBg: "bg-cyan-500/10 dark:bg-cyan-400/15",
    tagText: "text-cyan-800 dark:text-cyan-300",
    darkBadgeBg: "rgba(6, 182, 212, 0.14)",
    darkBadgeBorder: "rgba(34, 211, 238, 0.34)",
    darkBadgeText: "#67e8f9",
  },
  {
    accent: "#e11d48",
    glow: "rgba(225, 29, 72, 0.24)",
    tintBg: "bg-rose-500/10 dark:bg-rose-400/15",
    tagText: "text-rose-800 dark:text-rose-300",
    darkBadgeBg: "rgba(244, 63, 94, 0.14)",
    darkBadgeBorder: "rgba(251, 113, 133, 0.34)",
    darkBadgeText: "#fda4af",
  },
  {
    accent: "#7c3aed",
    glow: "rgba(124, 58, 237, 0.26)",
    tintBg: "bg-violet-500/10 dark:bg-violet-400/15",
    tagText: "text-violet-800 dark:text-violet-300",
    darkBadgeBg: "rgba(139, 92, 246, 0.16)",
    darkBadgeBorder: "rgba(167, 139, 250, 0.36)",
    darkBadgeText: "#c4b5fd",
  },
  {
    accent: "#ea580c",
    glow: "rgba(234, 88, 12, 0.24)",
    tintBg: "bg-orange-500/10 dark:bg-orange-400/15",
    tagText: "text-orange-800 dark:text-orange-300",
    darkBadgeBg: "rgba(249, 115, 22, 0.14)",
    darkBadgeBorder: "rgba(251, 146, 60, 0.34)",
    darkBadgeText: "#fdba74",
  },
  {
    accent: "#0d9488",
    glow: "rgba(13, 148, 136, 0.24)",
    tintBg: "bg-teal-500/10 dark:bg-teal-400/15",
    tagText: "text-teal-800 dark:text-teal-300",
    darkBadgeBg: "rgba(20, 184, 166, 0.14)",
    darkBadgeBorder: "rgba(45, 212, 191, 0.34)",
    darkBadgeText: "#5eead4",
  },
]

function resolveProjectPalette(proj: { category?: string; color?: string }, idx: number): ProjectPalette {
  const color = (proj.color || "").toLowerCase().trim()
  const cat = (proj.category || "").toLowerCase()
  let paletteIdx = idx % PROJECT_PALETTES.length

  if (color) {
    if (color.includes("amber") || color === "#f59e0b") paletteIdx = 0
    else if (color.includes("emerald") || color === "#10b981") paletteIdx = 1
    else if (color.includes("indigo") || color === "#6366f1") paletteIdx = 2
    else if (color.includes("cyan") || color === "#06b6d4") paletteIdx = 3
    else if (color.includes("rose") || color === "#f43f5e") paletteIdx = 4
    else if (color.includes("purple") || color.includes("violet") || color === "#8b5cf6") paletteIdx = 5
    else if (color.includes("orange") || color === "#f97316") paletteIdx = 6
    else if (color.includes("teal") || color === "#14b8a6") paletteIdx = 7
  } else if (cat.includes("machine learning") || cat.includes("ai")) {
    paletteIdx = 0
  } else if (cat.includes("data") || cat.includes("analytics") || cat.includes("fintech")) {
    paletteIdx = 1
  } else if (cat.includes("web") || cat.includes("tool")) {
    paletteIdx = 2
  } else if (cat.includes("python") || cat.includes("calc")) {
    paletteIdx = 3
  } else if (cat.includes("algorithm") || cat.includes("math")) {
    paletteIdx = 4
  }

  return PROJECT_PALETTES[paletteIdx]
}

function getCategoryIcon(category: string) {
  const cat = (category || "").toLowerCase()
  if (cat.includes("machine learning") || cat.includes("ai")) return <Cpu className="w-3.5 h-3.5" />
  if (cat.includes("data") || cat.includes("analytics") || cat.includes("fintech")) {
    return <BarChart3 className="w-3.5 h-3.5" />
  }
  if (cat.includes("python") || cat.includes("cli")) return <Terminal className="w-3.5 h-3.5" />
  return <Code2 className="w-3.5 h-3.5" />
}

const BACK_SCROLL_CLASS =
  "overflow-y-auto pr-1 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.2)_transparent] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/20 hover:[&::-webkit-scrollbar-thumb]:bg-white/35"

/**
 * Interactive 3D Flip-Card Project Specimen Gallery.
 * Clicking any card lifts it, sweeps a specular sheen across the surface,
 * and flips it in 3D space (spring physics) to reveal full architecture details
 * directly on the obsidian back face—no bottom sheet needed.
 */
export function CircularProjectsCarousel({
  projects = [],
  className = "",
}: CircularProjectsCarouselProps) {
  const prefersReducedMotion = useReducedMotion()
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null)
  const [mobileRackIndex, setMobileRackIndex] = useState(0)
  const rackRef = useRef<HTMLDivElement | null>(null)
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({})

  const projectsLength = projects.length
  const safeFlippedIndex =
    flippedIndex !== null && flippedIndex >= 0 && flippedIndex < projectsLength ? flippedIndex : null
  const safeMobileIndex = projectsLength > 0 ? Math.min(mobileRackIndex, projectsLength - 1) : 0

  useEffect(() => {
    if (safeFlippedIndex === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setFlippedIndex(null)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [safeFlippedIndex])

  const flipCard = (idx: number, scrollIntoView = true, toggleIfSame = true) => {
    if (!projectsLength) return
    const clamped = Math.max(0, Math.min(projectsLength - 1, idx))
    setMobileRackIndex(clamped)
    if (toggleIfSame && safeFlippedIndex === clamped) {
      setFlippedIndex(null)
      return
    }
    setFlippedIndex(clamped)
    if (scrollIntoView) {
      const targetId = projects[clamped]?.id || `proj-${clamped}`
      const node = cardRefs.current[targetId]
      if (node && typeof window !== "undefined" && window.innerWidth < 768) {
        node.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })
      }
    }
  }

  const scrollMobileTo = (idx: number) => {
    if (!projectsLength) return
    const clamped = Math.max(0, Math.min(projectsLength - 1, idx))
    setMobileRackIndex(clamped)
    if (safeFlippedIndex !== null) {
      setFlippedIndex(clamped)
    }
    const targetId = projects[clamped]?.id || `proj-${clamped}`
    const node = cardRefs.current[targetId]
    if (node) {
      node.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })
    }
  }

  const handleRackScroll = () => {
    const rack = rackRef.current
    if (!rack || projectsLength <= 1 || typeof window === "undefined" || window.innerWidth >= 768) return
    const centerX = rack.scrollLeft + rack.clientWidth / 2
    let closestIdx = safeMobileIndex
    let minDist = Number.POSITIVE_INFINITY
    projects.forEach((p, idx) => {
      const el = cardRefs.current[p.id || `proj-${idx}`]
      if (!el) return
      const dist = Math.abs(el.offsetLeft + el.offsetWidth / 2 - centerX)
      if (dist < minDist) {
        minDist = dist
        closestIdx = idx
      }
    })
    if (closestIdx !== safeMobileIndex) {
      setMobileRackIndex(closestIdx)
    }
  }

  if (!projectsLength) {
    return (
      <div className="p-8 rounded-2xl border border-dashed border-black/15 dark:border-white/15 text-center font-mono text-xs text-stone-500 dark:text-stone-400">
        No projects published yet. Add builds from the Admin Studio.
      </div>
    )
  }

  return (
    <div className={`max-w-5xl mx-auto space-y-4 select-none ${className}`}>
      {/* ── 3D FLIP SPECIMEN BUILD CARDS (Mobile Swipe Rack + Desktop Balanced Grid) ── */}
      <div
        ref={rackRef}
        onScroll={handleRackScroll}
        className={`flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-4 px-5 -mx-4 pb-6 pt-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:overflow-visible md:px-0 md:mx-0 md:pb-2 md:pt-2 md:grid md:gap-6 items-stretch ${
          projectsLength === 1
            ? "md:grid-cols-1 md:max-w-md md:mx-auto"
            : projectsLength === 2
              ? "md:grid-cols-2 md:max-w-3xl md:mx-auto"
              : "md:grid-cols-2 xl:grid-cols-3"
        }`}
      >
        {projects.map((proj, idx) => {
          const pKey = proj.id || `proj-${idx}`
          const isFlipped = idx === safeFlippedIndex
          const pal = resolveProjectPalette(proj, idx)
          const techList = proj.technologies || []
          const featureList = proj.features || []
          const metricList = proj.metrics || []

          return (
            <div
              key={pKey}
              ref={(el) => {
                cardRefs.current[pKey] = el
              }}
              className="relative snap-center shrink-0 w-[84vw] max-w-[340px] md:w-auto md:max-w-none h-[330px] sm:h-[348px]"
              style={{
                perspective: "1400px",
                zIndex: isFlipped ? 30 : 1,
              }}
            >
              <motion.div
                initial={false}
                animate={{
                  rotateY: isFlipped ? 180 : 0,
                  scale: prefersReducedMotion ? 1 : isFlipped ? 1.03 : 1,
                  y: prefersReducedMotion ? 0 : isFlipped ? -6 : 0,
                }}
                whileHover={
                  !isFlipped && !prefersReducedMotion
                    ? { y: -4, scale: 1.012 }
                    : undefined
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.2 }
                    : {
                        rotateY: { type: "spring", stiffness: 205, damping: 22, mass: 0.9 },
                        scale: { type: "spring", stiffness: 260, damping: 24 },
                        y: { type: "spring", stiffness: 260, damping: 24 },
                      }
                }
                className="relative w-full h-full"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* ══════════════════════════════════════════════════════
                    FRONT FACE — Archival Cream Specimen Card
                ══════════════════════════════════════════════════════ */}
                <div
                  role="button"
                  tabIndex={isFlipped ? -1 : 0}
                  aria-hidden={isFlipped}
                  aria-label={`Flip to view details for ${proj.title}`}
                  onClick={() => flipCard(idx, true, false)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      flipCard(idx, true, false)
                    }
                  }}
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                  className={`group absolute inset-0 rounded-2xl overflow-hidden bg-[#f7f4ec] dark:bg-[#10141f] text-[#141312] dark:text-slate-100 border border-black/12 dark:border-white/12 hover:border-black/28 dark:hover:border-white/30 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.16)] hover:shadow-[0_22px_42px_-16px_rgba(15,23,42,0.24)] dark:shadow-[0_12px_32px_-14px_rgba(0,0,0,0.72)] transition-shadow duration-300 cursor-pointer flex flex-col justify-between p-5 pt-6 ${
                    isFlipped ? "pointer-events-none" : "pointer-events-auto"
                  }`}
                >
                  {/* Hover Specular Sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 overflow-hidden rounded-2xl"
                  >
                    <div
                      className="absolute -inset-y-10 -left-1/2 w-1/2 rotate-[20deg] translate-x-[-40%] group-hover:translate-x-[340%] transition-transform duration-700 ease-out"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, rgba(255,255,255,0.42), transparent)",
                      }}
                    />
                  </div>

                  {/* Top Colored Ribbon Accent */}
                  <div
                    className="absolute top-0 inset-x-0 h-1.5 transition-all duration-300 opacity-70 group-hover:opacity-100"
                    style={{ backgroundColor: pal.accent }}
                  />

                  {/* Subtle Ambient Corner Tint */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-500"
                    style={{ background: pal.glow }}
                  />

                  {/* Subtle Inner Archival Hairline */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 rounded-xl border border-black/[0.06] dark:border-white/[0.06]"
                  />

                  <div className="relative space-y-3.5">
                    {/* Category Row & Live Indicator */}
                    <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em]">
                      <span className={`inline-flex items-center gap-1.5 font-bold ${pal.tagText}`}>
                        {getCategoryIcon(proj.category)}
                        <span className="truncate">{proj.category}</span>
                      </span>
                      {proj.liveUrl && (
                        <span className="inline-flex items-center gap-1 text-[8.5px] font-bold text-emerald-700 dark:text-emerald-300 shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span>LIVE</span>
                        </span>
                      )}
                    </div>

                    {/* Title & Tagline */}
                    <div className="space-y-2">
                      <div
                        className="w-7 h-[2px] rounded-full transition-all duration-300 group-hover:w-12"
                        style={{ backgroundColor: pal.accent }}
                      />
                      <h4 className="font-['Space_Grotesk'] text-[19px] sm:text-[20px] font-bold tracking-tight leading-snug text-[#111318] dark:text-white line-clamp-2">
                        {proj.title}
                      </h4>
                      <p className="text-[12px] sm:text-[12.5px] text-stone-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                        {proj.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Subtle Middle Preview Dots / Metrics Snippet */}
                  <div className="relative space-y-3 pt-4 mt-auto">
                    {metricList.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {metricList.slice(0, 2).map((metric, mIdx) => (
                          <span
                            key={mIdx}
                            className="px-2 py-0.5 rounded-full border border-black/[0.08] dark:border-white/[0.08] bg-white/50 dark:bg-white/[0.03] font-mono text-[9.5px] font-medium text-stone-600 dark:text-slate-300 truncate max-w-[160px]"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Archival Footer: Tech Snippet + Animated Flip Trigger */}
                    <div className="pt-3.5 border-t border-black/[0.08] dark:border-white/[0.08] flex items-center justify-between gap-2 font-mono">
                      <div className="flex items-center gap-1.5 overflow-hidden">
                        {techList.slice(0, 2).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md bg-black/[0.045] dark:bg-white/[0.06] text-[9.5px] font-semibold text-stone-700 dark:text-slate-300 truncate max-w-[92px]"
                          >
                            {tech}
                          </span>
                        ))}
                        {techList.length > 2 && (
                          <span className="text-[9.5px] font-bold text-stone-500 dark:text-slate-400 shrink-0">
                            +{techList.length - 2}
                          </span>
                        )}
                      </div>

                      <span
                        className={`inline-flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.14em] shrink-0 transition-colors ${pal.tagText}`}
                      >
                        <span>View Details</span>
                        <RotateCw className="w-3 h-3 transition-transform duration-500 group-hover:rotate-180" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* ══════════════════════════════════════════════════════
                    BACK FACE — Obsidian Editorial Project Dossier
                ══════════════════════════════════════════════════════ */}
                <div
                  aria-hidden={!isFlipped}
                  style={{
                    transform: "rotateY(180deg)",
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                  className={`absolute inset-0 rounded-2xl overflow-hidden bg-[#12151f] text-[#f5f2eb] border border-white/15 shadow-[0_26px_58px_-18px_rgba(15,23,42,0.55)] dark:shadow-[0_28px_64px_-16px_rgba(0,0,0,0.92)] flex flex-col p-4 sm:p-5 pt-5 ${
                    isFlipped ? "pointer-events-auto" : "pointer-events-none"
                  }`}
                >
                  {/* Top Full-Strength Accent Ribbon */}
                  <div
                    className="absolute top-0 inset-x-0 h-1.5"
                    style={{ backgroundColor: pal.accent }}
                  />

                  {/* Ambient Top Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -left-12 w-48 h-48 rounded-full blur-3xl opacity-80"
                    style={{ background: pal.glow }}
                  />

                  {/* Specular Flip-Reveal Sheen Sweep */}
                  {!prefersReducedMotion && (
                    <motion.div
                      aria-hidden="true"
                      initial={false}
                      animate={{
                        x: isFlipped ? "260%" : "-120%",
                        opacity: isFlipped ? [0, 0.55, 0] : 0,
                      }}
                      transition={{
                        x: { duration: 0.72, delay: isFlipped ? 0.14 : 0, ease: [0.22, 1, 0.36, 1] },
                        opacity: { duration: 0.72, delay: isFlipped ? 0.14 : 0 },
                      }}
                      className="pointer-events-none absolute -inset-y-10 left-0 w-1/3 rotate-[20deg]"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)",
                      }}
                    />
                  )}

                  {/* Inner Archival Hairline */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2 rounded-[13px] border border-white/[0.07]"
                  />

                  {/* Pinned Back Header */}
                  <div className="relative flex items-center justify-between gap-2 pb-2.5 border-b border-white/10 shrink-0">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-mono text-[8.5px] font-bold uppercase tracking-[0.14em] border truncate"
                        style={{
                          backgroundColor: pal.darkBadgeBg,
                          borderColor: pal.darkBadgeBorder,
                          color: pal.darkBadgeText,
                        }}
                      >
                        {getCategoryIcon(proj.category)}
                        <span className="truncate">{proj.category}</span>
                      </span>
                      {proj.liveUrl && (
                        <span className="inline-flex items-center gap-1 font-mono text-[8.5px] font-bold text-emerald-300 shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          LIVE
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      tabIndex={isFlipped ? 0 : -1}
                      onClick={(e) => {
                        e.stopPropagation()
                        setFlippedIndex(null)
                      }}
                      aria-label={`Flip back to front of ${proj.title}`}
                      title="Flip back (Esc)"
                      className="group/back inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white/[0.08] hover:bg-white/[0.18] border border-white/15 font-mono text-[8.5px] font-bold uppercase tracking-wider text-stone-200 transition-colors cursor-pointer shrink-0"
                    >
                      <RotateCcw className="w-3 h-3 transition-transform duration-300 group-hover/back:-rotate-180" />
                      <span>Front</span>
                    </button>
                  </div>

                  {/* Scrollable Back Dossier Content */}
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: isFlipped ? 1 : 0,
                      y: prefersReducedMotion ? 0 : isFlipped ? 0 : 8,
                    }}
                    transition={{
                      duration: prefersReducedMotion ? 0.15 : 0.28,
                      delay: isFlipped && !prefersReducedMotion ? 0.16 : 0,
                    }}
                    className={`relative flex-1 min-h-0 py-3 space-y-3 ${BACK_SCROLL_CLASS}`}
                  >
                    <h4 className="font-['Space_Grotesk'] text-[16px] sm:text-[17px] font-bold leading-snug text-white">
                      {proj.title}
                    </h4>

                    {proj.description && (
                      <div className="space-y-1">
                        <div className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-stone-400">
                          Overview
                        </div>
                        <p className="text-[11.5px] leading-relaxed text-stone-300">
                          {proj.description}
                        </p>
                      </div>
                    )}

                    {featureList.length > 0 && (
                      <div className="space-y-1.5">
                        <div className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-stone-400">
                          Highlights
                        </div>
                        <ul className="space-y-1">
                          {featureList.map((feat, fIdx) => (
                            <li
                              key={fIdx}
                              className="flex items-start gap-1.5 text-[11px] leading-snug text-stone-200"
                            >
                              <CheckCircle2
                                className="w-3 h-3 mt-0.5 shrink-0"
                                style={{ color: pal.darkBadgeText }}
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {metricList.length > 0 && (
                      <div className="space-y-1.5">
                        <div className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-stone-400">
                          Benchmarks
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {metricList.map((metric, mIdx) => (
                            <span
                              key={mIdx}
                              className="px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/12 font-mono text-[9.5px] font-medium text-stone-200"
                            >
                              {metric}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {techList.length > 0 && (
                      <div className="space-y-1.5">
                        <div className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-stone-400">
                          Tech Stack ({techList.length})
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {techList.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded-md bg-white/[0.07] border border-white/10 font-mono text-[9.5px] text-stone-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>

                  {/* Pinned Back Footer Actions */}
                  <div className="relative pt-2.5 border-t border-white/10 flex items-center justify-between gap-2 shrink-0 font-mono">
                    <div className="flex items-center gap-1.5 min-w-0">
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          tabIndex={isFlipped ? 0 : -1}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#111318] text-[10px] font-bold hover:bg-stone-200 transition-colors"
                        >
                          <GithubIcon className="w-3 h-3" />
                          <span>Code</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          tabIndex={isFlipped ? 0 : -1}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/15 text-emerald-200 text-[10px] font-bold hover:bg-emerald-400/25 transition-colors"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          <span>Live</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    <span className="text-[9px] font-semibold text-stone-500 tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, "0")}/{String(projectsLength).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          )
        })}
      </div>

      {/* Mobile Horizontal Swipe Controls */}
      {projectsLength > 1 && (
        <div className="flex md:hidden items-center justify-center gap-3 pt-0.5 font-mono">
          <button
            type="button"
            disabled={safeMobileIndex <= 0}
            onClick={() => scrollMobileTo(safeMobileIndex - 1)}
            aria-label="Previous project"
            className="p-1.5 rounded-full border border-black/15 dark:border-white/15 text-stone-700 dark:text-stone-300 disabled:opacity-30 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center gap-1.5">
            {projects.map((p, idx) => (
              <button
                key={p.id || idx}
                type="button"
                onClick={() => flipCard(idx, true, false)}
                aria-label={`View project ${p.title}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === safeMobileIndex
                    ? "w-5 bg-black dark:bg-white"
                    : "w-1.5 bg-black/20 dark:bg-white/25"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            disabled={safeMobileIndex >= projectsLength - 1}
            onClick={() => scrollMobileTo(safeMobileIndex + 1)}
            aria-label="Next project"
            className="p-1.5 rounded-full border border-black/15 dark:border-white/15 text-stone-700 dark:text-stone-300 disabled:opacity-30 cursor-pointer"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  )
}
