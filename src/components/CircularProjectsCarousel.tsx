"use client"

import React, { useEffect, useRef, useState } from "react"
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion"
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
  Layers,
  Sparkles,
} from "lucide-react"
import { GithubIcon } from "@/components/SocialIcons"
import { Project } from "@/data/portfolioData"

export interface CircularProjectsCarouselProps {
  projects: Project[]
  autoplay?: boolean
  className?: string
}

interface ProjectPalette {
  id: number
  accent: string
  accentEnd: string
  tintLight: string
  tintDark: string
  badgeClass: string
  textAccentClass: string
  checkClass: string
  shadowHover: string
}

const PROJECT_PALETTES: ProjectPalette[] = [
  {
    id: 0,
    accent: "#d97706",
    accentEnd: "#ea580c",
    tintLight: "rgba(217, 119, 6, 0.08)",
    tintDark: "rgba(251, 146, 60, 0.14)",
    badgeClass:
      "bg-amber-500/10 border-amber-600/20 text-amber-800 dark:bg-amber-400/15 dark:border-amber-300/30 dark:text-amber-200",
    textAccentClass: "text-amber-700 dark:text-amber-300",
    checkClass: "text-amber-600 dark:text-amber-400",
    shadowHover: "rgba(217, 119, 6, 0.18)",
  },
  {
    id: 1,
    accent: "#059669",
    accentEnd: "#0d9488",
    tintLight: "rgba(5, 150, 105, 0.08)",
    tintDark: "rgba(52, 211, 153, 0.14)",
    badgeClass:
      "bg-emerald-500/10 border-emerald-600/20 text-emerald-800 dark:bg-emerald-400/15 dark:border-emerald-300/30 dark:text-emerald-200",
    textAccentClass: "text-emerald-700 dark:text-emerald-300",
    checkClass: "text-emerald-600 dark:text-emerald-400",
    shadowHover: "rgba(5, 150, 105, 0.18)",
  },
  {
    id: 2,
    accent: "#4f46e5",
    accentEnd: "#7c3aed",
    tintLight: "rgba(79, 70, 229, 0.08)",
    tintDark: "rgba(129, 140, 248, 0.15)",
    badgeClass:
      "bg-indigo-500/10 border-indigo-600/20 text-indigo-800 dark:bg-indigo-400/15 dark:border-indigo-300/30 dark:text-indigo-200",
    textAccentClass: "text-indigo-700 dark:text-indigo-300",
    checkClass: "text-indigo-600 dark:text-indigo-400",
    shadowHover: "rgba(79, 70, 229, 0.18)",
  },
  {
    id: 3,
    accent: "#0284c7",
    accentEnd: "#0d9488",
    tintLight: "rgba(2, 132, 199, 0.08)",
    tintDark: "rgba(56, 189, 248, 0.14)",
    badgeClass:
      "bg-sky-500/10 border-sky-600/20 text-sky-800 dark:bg-sky-400/15 dark:border-sky-300/30 dark:text-sky-200",
    textAccentClass: "text-sky-700 dark:text-sky-300",
    checkClass: "text-sky-600 dark:text-sky-400",
    shadowHover: "rgba(2, 132, 199, 0.18)",
  },
  {
    id: 4,
    accent: "#e11d48",
    accentEnd: "#ea580c",
    tintLight: "rgba(225, 29, 72, 0.075)",
    tintDark: "rgba(251, 113, 133, 0.14)",
    badgeClass:
      "bg-rose-500/10 border-rose-600/20 text-rose-800 dark:bg-rose-400/15 dark:border-rose-300/30 dark:text-rose-200",
    textAccentClass: "text-rose-700 dark:text-rose-300",
    checkClass: "text-rose-600 dark:text-rose-400",
    shadowHover: "rgba(225, 29, 72, 0.16)",
  },
  {
    id: 5,
    accent: "#7c3aed",
    accentEnd: "#db2777",
    tintLight: "rgba(124, 58, 237, 0.08)",
    tintDark: "rgba(192, 132, 252, 0.14)",
    badgeClass:
      "bg-violet-500/10 border-violet-600/20 text-violet-800 dark:bg-violet-400/15 dark:border-violet-300/30 dark:text-violet-200",
    textAccentClass: "text-violet-700 dark:text-violet-300",
    checkClass: "text-violet-600 dark:text-violet-400",
    shadowHover: "rgba(124, 58, 237, 0.18)",
  },
  {
    id: 6,
    accent: "#ea580c",
    accentEnd: "#f59e0b",
    tintLight: "rgba(234, 88, 12, 0.08)",
    tintDark: "rgba(251, 146, 60, 0.14)",
    badgeClass:
      "bg-orange-500/10 border-orange-600/20 text-orange-800 dark:bg-orange-400/15 dark:border-orange-300/30 dark:text-orange-200",
    textAccentClass: "text-orange-700 dark:text-orange-300",
    checkClass: "text-orange-600 dark:text-orange-400",
    shadowHover: "rgba(234, 88, 12, 0.18)",
  },
  {
    id: 7,
    accent: "#0d9488",
    accentEnd: "#2563eb",
    tintLight: "rgba(13, 148, 136, 0.08)",
    tintDark: "rgba(45, 212, 191, 0.14)",
    badgeClass:
      "bg-teal-500/10 border-teal-600/20 text-teal-800 dark:bg-teal-400/15 dark:border-teal-300/30 dark:text-teal-200",
    textAccentClass: "text-teal-700 dark:text-teal-300",
    checkClass: "text-teal-600 dark:text-teal-400",
    shadowHover: "rgba(13, 148, 136, 0.18)",
  },
]

const PROJECT_CARD_CSS = `
.pf-bp-grid {
  background-image: radial-gradient(rgba(15, 23, 42, 0.11) 1px, transparent 1px);
  background-size: 14px 14px;
}
html.dark .pf-bp-grid {
  background-image: radial-gradient(rgba(255, 255, 255, 0.11) 1px, transparent 1px);
}
`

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
    paletteIdx = 2
  } else if (cat.includes("data") || cat.includes("analytics") || cat.includes("fintech")) {
    paletteIdx = 0
  } else if (cat.includes("web") || cat.includes("tool")) {
    paletteIdx = 3
  } else if (cat.includes("python") || cat.includes("calc")) {
    paletteIdx = 1
  } else if (cat.includes("algorithm") || cat.includes("math") || cat.includes("enterprise")) {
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

interface ProjectFlipCardProps {
  proj: Project
  idx: number
  total: number
  isFlipped: boolean
  prefersReducedMotion: boolean
  onToggleFlip: () => void
  setCardRef: (el: HTMLDivElement | null) => void
}

function ProjectFlipCard({
  proj,
  idx,
  total,
  isFlipped,
  prefersReducedMotion,
  onToggleFlip,
  setCardRef,
}: ProjectFlipCardProps) {
  const pal = resolveProjectPalette(proj, idx)
  const techList = proj.technologies || []
  const featureList = proj.features || []
  const metricList = proj.metrics || []

  // Refined pointer-tracking 3D tilt + specular glare
  const ptrX = useMotionValue(0)
  const ptrY = useMotionValue(0)
  const hovering = useMotionValue(0)

  const smoothX = useSpring(ptrX, { stiffness: 190, damping: 20, mass: 0.55 })
  const smoothY = useSpring(ptrY, { stiffness: 190, damping: 20, mass: 0.55 })
  const smoothHov = useSpring(hovering, { stiffness: 220, damping: 26 })

  const tiltRx = useTransform(smoothY, [-1, 1], [6, -6])
  const tiltRy = useTransform(smoothX, [-1, 1], [-7, 7])
  const glareX = useTransform(smoothX, [-1, 1], [12, 88])
  const glareY = useTransform(smoothY, [-1, 1], [12, 88])
  const glareAngle = useTransform(smoothX, [-1, 1], [105, 138])

  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.24), rgba(255,255,255,0) 48%), linear-gradient(${glareAngle}deg, rgba(255,255,255,0) 32%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0) 68%)`

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || isFlipped) return
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
    ptrX.set(Math.max(-1, Math.min(1, nx)))
    ptrY.set(Math.max(-1, Math.min(1, ny)))
    hovering.set(1)
  }

  const handlePointerLeave = () => {
    ptrX.set(0)
    ptrY.set(0)
    hovering.set(0)
  }

  const repoShort = proj.githubUrl
    ? proj.githubUrl.replace(/^https?:\/\/(www\.)?github\.com\//i, "").replace(/\/$/, "")
    : ""

  return (
    <div
      ref={setCardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative snap-center shrink-0 w-[88vw] max-w-[440px] md:w-auto md:max-w-none h-full flex flex-col"
      style={{
        perspective: "1400px",
        zIndex: isFlipped ? 30 : 1,
      }}
    >
      {/* Pointer-Tracking 3D Tilt Shell */}
      <motion.div
        style={{
          transformStyle: "preserve-3d",
          rotateX: prefersReducedMotion || isFlipped ? 0 : tiltRx,
          rotateY: prefersReducedMotion || isFlipped ? 0 : tiltRy,
        }}
        className="relative w-full h-full flex-1"
      >
        {/* 3D Flip Core — CSS Grid overlap keeps BOTH faces naturally sized with zero scroll */}
        <motion.div
          initial={false}
          animate={{
            rotateY: isFlipped ? 180 : 0,
            scale: prefersReducedMotion ? 1 : isFlipped ? 1.018 : 1,
            y: prefersReducedMotion ? 0 : isFlipped ? -4 : 0,
          }}
          transition={
            prefersReducedMotion
              ? { duration: 0.2 }
              : {
                  rotateY: { type: "spring", stiffness: 195, damping: 22, mass: 0.9 },
                  scale: { type: "spring", stiffness: 260, damping: 24 },
                  y: { type: "spring", stiffness: 260, damping: 24 },
                }
          }
          className="relative grid w-full h-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* ══════════════════════════════════════════════════════
              FRONT FACE — Editorial Specimen Card (Light & Dark)
          ══════════════════════════════════════════════════════ */}
          <div
            role="button"
            tabIndex={isFlipped ? -1 : 0}
            aria-hidden={isFlipped}
            aria-label={`Flip to view details for ${proj.title}`}
            onClick={onToggleFlip}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                onToggleFlip()
              }
            }}
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
            className={`group col-start-1 row-start-1 relative rounded-[24px] overflow-hidden bg-[#f9f6ef] dark:bg-[#10141f] text-[#111318] dark:text-[#f8fafc] border border-black/[0.1] dark:border-white/[0.12] hover:border-black/[0.22] dark:hover:border-white/[0.25] shadow-[0_12px_30px_-18px_rgba(15,23,42,0.18),0_2px_6px_-2px_rgba(15,23,42,0.06)] hover:shadow-[0_22px_44px_-20px_rgba(15,23,42,0.24),0_4px_12px_-4px_rgba(15,23,42,0.08)] dark:shadow-[0_16px_38px_-18px_rgba(0,0,0,0.8)] transition-[border-color,box-shadow] duration-300 cursor-pointer flex flex-col justify-between ${
              isFlipped ? "pointer-events-none" : "pointer-events-auto"
            }`}
          >
            {/* Razor-sharp 3px Gradient Top Edge */}
            <div
              aria-hidden="true"
              className="h-[3.5px] w-full shrink-0"
              style={{
                background: `linear-gradient(90deg, ${pal.accent}, ${pal.accentEnd})`,
              }}
            />

            <div className="relative flex-1 flex flex-col justify-between p-5 sm:p-6 gap-4">
              {/* Top Header Row */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] truncate ${pal.badgeClass}`}
                  >
                    {getCategoryIcon(proj.category)}
                    <span className="truncate">{proj.category}</span>
                  </span>
                  {proj.liveUrl && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/12 border border-emerald-600/20 dark:bg-emerald-400/15 dark:border-emerald-300/30 font-mono text-[8.5px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Live</span>
                    </span>
                  )}
                </div>

                <span
                  aria-hidden="true"
                  className="w-8 h-8 rounded-full border border-black/12 dark:border-white/15 bg-white/80 dark:bg-white/[0.06] group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-[#0f172a] transition-all duration-300 grid place-items-center shrink-0"
                >
                  <RotateCw className="w-3.5 h-3.5 transition-transform duration-500 group-hover:rotate-180" />
                </span>
              </div>

              {/* Center Architectural Blueprint Showcase Panel (Replaces dead space & orb) */}
              <div className="relative rounded-2xl border border-black/[0.08] dark:border-white/[0.09] bg-white/65 dark:bg-[#0c101b] overflow-hidden p-3.5 sm:p-4 space-y-3">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 dark:hidden"
                  style={{
                    background: `linear-gradient(135deg, ${pal.tintLight} 0%, rgba(255,255,255,0.35) 100%)`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 hidden dark:block"
                  style={{
                    background: `linear-gradient(135deg, ${pal.tintDark} 0%, rgba(12,16,27,0.4) 100%)`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pf-bp-grid pointer-events-none absolute inset-0 opacity-75 dark:opacity-55"
                />

                {/* Mini Window Chrome Bar */}
                <div className="relative flex items-center justify-between gap-2 pb-2 border-b border-black/[0.07] dark:border-white/[0.08] font-mono text-[9px] text-stone-500 dark:text-slate-400">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="w-2 h-2 rounded-full bg-rose-400/80" />
                    <span className="w-2 h-2 rounded-full bg-amber-400/80" />
                    <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="truncate font-semibold opacity-80">
                    {repoShort || `specimen/${String(idx + 1).padStart(2, "0")}`}
                  </span>
                </div>

                {/* Snapshot Stats / Real Metrics */}
                <div className="relative flex flex-wrap items-center gap-1.5">
                  {metricList.length > 0 ? (
                    metricList.slice(0, 3).map((metric, mIdx) => (
                      <span
                        key={mIdx}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/85 dark:bg-white/[0.07] border border-black/[0.07] dark:border-white/[0.1] font-mono text-[10px] font-semibold text-stone-800 dark:text-slate-100 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
                      >
                        <Sparkles className={`w-2.5 h-2.5 shrink-0 ${pal.textAccentClass}`} />
                        <span>{metric}</span>
                      </span>
                    ))
                  ) : (
                    <>
                      {techList.length > 0 && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/85 dark:bg-white/[0.07] border border-black/[0.07] dark:border-white/[0.1] font-mono text-[10px] font-semibold text-stone-800 dark:text-slate-100">
                          <Layers className={`w-2.5 h-2.5 shrink-0 ${pal.textAccentClass}`} />
                          <span>{techList.length} Stack Tools</span>
                        </span>
                      )}
                      {featureList.length > 0 && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/85 dark:bg-white/[0.07] border border-black/[0.07] dark:border-white/[0.1] font-mono text-[10px] font-semibold text-stone-800 dark:text-slate-100">
                          <CheckCircle2 className={`w-2.5 h-2.5 shrink-0 ${pal.textAccentClass}`} />
                          <span>{featureList.length} Highlights</span>
                        </span>
                      )}
                    </>
                  )}
                </div>

                {/* First Key Highlight Sneak Peek */}
                {featureList[0] && (
                  <p className="relative text-[11.5px] leading-snug text-stone-700 dark:text-slate-300 line-clamp-2 flex items-start gap-1.5">
                    <CheckCircle2 className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${pal.checkClass}`} />
                    <span>{featureList[0]}</span>
                  </p>
                )}
              </div>

              {/* Title + Tagline Block */}
              <div className="space-y-2">
                <div
                  className="h-[2.5px] w-8 rounded-full transition-all duration-300 group-hover:w-14"
                  style={{
                    background: `linear-gradient(90deg, ${pal.accent}, ${pal.accentEnd})`,
                  }}
                />
                <h4 className="font-['Space_Grotesk'] text-[20px] sm:text-[22px] font-bold tracking-[-0.025em] leading-[1.18] text-[#111318] dark:text-white">
                  {proj.title}
                </h4>
                <p className="text-[12.5px] sm:text-[13px] leading-[1.5] text-stone-600 dark:text-slate-300">
                  {proj.tagline}
                </p>
              </div>

              {/* Footer: Tech Preview + Flip Cue */}
              <div className="pt-3 border-t border-black/[0.08] dark:border-white/10 flex items-center justify-between gap-2 font-mono">
                <div className="flex items-center gap-1.5 overflow-hidden">
                  {techList.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-black/[0.045] dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/[0.08] text-[9.5px] font-semibold text-stone-700 dark:text-slate-200 truncate max-w-[92px]"
                    >
                      {tech}
                    </span>
                  ))}
                  {techList.length > 3 && (
                    <span className="text-[9.5px] font-bold text-stone-500 dark:text-slate-400 shrink-0">
                      +{techList.length - 3}
                    </span>
                  )}
                </div>

                <span
                  className={`inline-flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-[0.14em] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 ${pal.textAccentClass}`}
                >
                  <span>Details</span>
                  <RotateCw className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* Subtle Pointer-Tracking Glare */}
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                style={{
                  background: glareBg,
                  opacity: smoothHov,
                }}
                className="pointer-events-none absolute inset-0 rounded-[24px] z-20 mix-blend-soft-light dark:mix-blend-screen"
              />
            )}
          </div>

          {/* ══════════════════════════════════════════════════════
              BACK FACE — Spacious 2-Column No-Scroll Dossier
              (Clicking anywhere non-interactive flips back!)
          ══════════════════════════════════════════════════════ */}
          <div
            role="button"
            tabIndex={isFlipped ? 0 : -1}
            aria-hidden={!isFlipped}
            aria-label={`Flip back to front of ${proj.title}`}
            onClick={onToggleFlip}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                onToggleFlip()
              }
            }}
            style={{
              transform: "rotateY(180deg)",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
            className={`group/back col-start-1 row-start-1 relative rounded-[24px] overflow-hidden bg-[#fffef9] dark:bg-[#121622] text-[#111318] dark:text-[#f8fafc] border border-black/[0.14] dark:border-white/[0.16] shadow-[0_20px_48px_-20px_rgba(15,23,42,0.25)] dark:shadow-[0_26px_58px_-18px_rgba(0,0,0,0.88)] cursor-pointer flex flex-col justify-between ${
              isFlipped ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            {/* Top Matching 3px Gradient Edge */}
            <div
              aria-hidden="true"
              className="h-[3.5px] w-full shrink-0"
              style={{
                background: `linear-gradient(90deg, ${pal.accent}, ${pal.accentEnd})`,
              }}
            />

            {/* Specular Flip-Reveal Sheen Sweep */}
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{
                  x: isFlipped ? "300%" : "-120%",
                  opacity: isFlipped ? [0, 0.45, 0] : 0,
                }}
                transition={{
                  x: { duration: 0.72, delay: isFlipped ? 0.14 : 0, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.72, delay: isFlipped ? 0.14 : 0 },
                }}
                className="pointer-events-none absolute -inset-y-12 left-0 w-1/3 rotate-[20deg] z-20"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.32), transparent)",
                }}
              />
            )}

            <div className="relative z-10 flex-1 flex flex-col justify-between p-5 gap-3.5">
              {/* Header */}
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-black/[0.08] dark:border-white/10">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-mono text-[8.5px] font-bold uppercase tracking-[0.12em] truncate ${pal.badgeClass}`}
                >
                  {getCategoryIcon(proj.category)}
                  <span className="truncate">{proj.category}</span>
                </span>

                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/[0.05] dark:bg-white/[0.08] group-hover/back:bg-black group-hover/back:text-white dark:group-hover/back:bg-white dark:group-hover/back:text-[#0f172a] border border-black/10 dark:border-white/15 font-mono text-[8.5px] font-bold uppercase tracking-wider transition-colors shrink-0">
                  <RotateCcw className="w-2.5 h-2.5 transition-transform duration-300 group-hover/back:-rotate-180" />
                  <span>Front</span>
                </span>
              </div>

              {/* Body */}
              <motion.div
                initial={false}
                animate={{
                  opacity: isFlipped ? 1 : 0,
                  y: prefersReducedMotion ? 0 : isFlipped ? 0 : 8,
                }}
                transition={{
                  duration: prefersReducedMotion ? 0.15 : 0.28,
                  delay: isFlipped && !prefersReducedMotion ? 0.15 : 0,
                }}
                className="flex-1 space-y-3"
              >
                <div className="space-y-1.5">
                  <h4 className="font-['Space_Grotesk'] text-[17px] sm:text-[18px] font-bold tracking-[-0.02em] leading-snug text-[#111318] dark:text-white">
                    {proj.title}
                  </h4>
                  {proj.description && (
                    <p className="text-[11.5px] leading-[1.48] text-stone-600 dark:text-slate-300">
                      {proj.description}
                    </p>
                  )}
                </div>

                {/* 2-Column Compact Grid cuts height dramatically -> zero scroll! */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {featureList.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="font-mono text-[8.5px] font-bold uppercase tracking-[0.18em] text-stone-400 dark:text-slate-400">
                        Highlights
                      </div>
                      <ul className="space-y-1">
                        {featureList.map((feat, fIdx) => (
                          <li
                            key={fIdx}
                            className="flex items-start gap-1.5 text-[10.5px] leading-snug text-stone-700 dark:text-slate-200"
                          >
                            <CheckCircle2 className={`w-3 h-3 mt-0.5 shrink-0 ${pal.checkClass}`} />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="space-y-2.5">
                    {metricList.length > 0 && (
                      <div className="space-y-1">
                        <div className="font-mono text-[8.5px] font-bold uppercase tracking-[0.18em] text-stone-400 dark:text-slate-400">
                          Benchmarks
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {metricList.map((metric, mIdx) => (
                            <span
                              key={mIdx}
                              className="px-2 py-0.5 rounded-md bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.08] dark:border-white/[0.1] font-mono text-[9px] font-semibold text-stone-800 dark:text-slate-200"
                            >
                              {metric}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {techList.length > 0 && (
                      <div className="space-y-1">
                        <div className="font-mono text-[8.5px] font-bold uppercase tracking-[0.18em] text-stone-400 dark:text-slate-400">
                          Tech Stack ({techList.length})
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {techList.map((tech) => (
                            <span
                              key={tech}
                              className="px-1.5 py-0.5 rounded-md bg-black/[0.035] dark:bg-white/[0.055] border border-black/[0.07] dark:border-white/[0.09] font-mono text-[8.5px] font-medium text-stone-700 dark:text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Footer Actions */}
              <div className="pt-2.5 border-t border-black/[0.08] dark:border-white/10 flex items-center justify-between gap-2 font-mono">
                <div className="flex items-center gap-1.5">
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={isFlipped ? 0 : -1}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111318] text-white dark:bg-white dark:text-[#0f172a] text-[10px] font-bold hover:opacity-85 transition-opacity"
                    >
                      <GithubIcon className="w-3 h-3" />
                      <span>Repository</span>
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
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-emerald-600/30 bg-emerald-500/12 text-emerald-800 dark:border-emerald-400/35 dark:bg-emerald-400/15 dark:text-emerald-200 text-[10px] font-bold hover:bg-emerald-500/20 dark:hover:bg-emerald-400/25 transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                      <span>Live</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <span className="text-[9px] font-semibold text-stone-400 dark:text-slate-500 tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

/**
 * Editorial 3D Flip-Card Project Showcase.
 * Wide, balanced specimen cards with blueprint preview window, live cursor tilt,
 * specular glare, full theme adaptation, click-anywhere flip on both sides,
 * and a 2-column no-scroll dossier back face.
 */
export function CircularProjectsCarousel({
  projects = [],
  className = "",
}: CircularProjectsCarouselProps) {
  const prefersReducedMotion = Boolean(useReducedMotion())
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
        No projects are currently published. Check back soon for upcoming builds.
      </div>
    )
  }

  return (
    <div className={`w-full space-y-5 select-none ${className}`}>
      <style>{PROJECT_CARD_CSS}</style>

      {/* Spacious 2-Column Editorial Grid on Desktop + Swipe Rack on Mobile */}
      <div
        ref={rackRef}
        onScroll={handleRackScroll}
        className={`flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-5 px-5 -mx-4 pb-6 pt-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:overflow-visible md:px-0 md:mx-0 md:pb-2 md:pt-2 md:grid md:gap-6 items-stretch ${
          projectsLength === 1 ? "md:grid-cols-1 md:max-w-xl md:mx-auto" : "md:grid-cols-2"
        }`}
      >
        {projects.map((proj, idx) => {
          const pKey = proj.id || `proj-${idx}`
          return (
            <ProjectFlipCard
              key={pKey}
              proj={proj}
              idx={idx}
              total={projectsLength}
              isFlipped={idx === safeFlippedIndex}
              prefersReducedMotion={prefersReducedMotion}
              onToggleFlip={() => flipCard(idx, true, true)}
              setCardRef={(el) => {
                cardRefs.current[pKey] = el
              }}
            />
          )
        })}
      </div>

      {/* Floating Mini-Card Dock (Mobile) */}
      {projectsLength > 1 && (
        <div className="flex md:hidden justify-center">
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-[22px] bg-[#fffef9] dark:bg-[#141824] shadow-[0_12px_30px_rgba(15,23,42,0.1),inset_0_0_0_1px_rgba(15,23,42,0.08)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.6),inset_0_0_0_1px_rgba(255,255,255,0.1)]">
            <button
              type="button"
              disabled={safeMobileIndex <= 0}
              onClick={() => scrollMobileTo(safeMobileIndex - 1)}
              aria-label="Previous project"
              className="w-7 h-7 rounded-full grid place-items-center text-zinc-700 dark:text-zinc-200 disabled:opacity-30 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center gap-1.5">
              {projects.map((p, idx) => {
                const pal = resolveProjectPalette(p, idx)
                const isActive = idx === safeMobileIndex
                return (
                  <button
                    key={p.id || idx}
                    type="button"
                    onClick={() => flipCard(idx, true, false)}
                    aria-label={`Select project ${p.title}`}
                    aria-pressed={isActive}
                    className="relative flex flex-col items-center gap-1 p-1 rounded-lg transition-transform active:scale-95 cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        isActive ? "w-6" : "w-1.5 bg-stone-300 dark:bg-zinc-600"
                      }`}
                      style={
                        isActive
                          ? { background: `linear-gradient(90deg, ${pal.accent}, ${pal.accentEnd})` }
                          : undefined
                      }
                    />
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              disabled={safeMobileIndex >= projectsLength - 1}
              onClick={() => scrollMobileTo(safeMobileIndex + 1)}
              aria-label="Next project"
              className="w-7 h-7 rounded-full grid place-items-center text-zinc-700 dark:text-zinc-200 disabled:opacity-30 cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
