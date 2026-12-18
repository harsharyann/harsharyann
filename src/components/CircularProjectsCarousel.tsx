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
  /** Three-stop glossy orb colors */
  colors: [string, string, string]
  glow: string
  badgeClass: string
  iconClass: string
  checkClass: string
}

const PROJECT_PALETTES: ProjectPalette[] = [
  {
    id: 0,
    accent: "#ea580c",
    colors: ["#ea580c", "#f43f5e", "#facc15"],
    glow: "rgba(249, 115, 22, 0.28)",
    badgeClass:
      "bg-amber-500/12 border-amber-600/25 text-amber-800 dark:bg-amber-400/15 dark:border-amber-300/35 dark:text-amber-200",
    iconClass: "text-amber-700 dark:text-amber-300",
    checkClass: "text-amber-600 dark:text-amber-300",
  },
  {
    id: 1,
    accent: "#059669",
    colors: ["#059669", "#a3e635", "#06b6d4"],
    glow: "rgba(16, 185, 129, 0.26)",
    badgeClass:
      "bg-emerald-500/12 border-emerald-600/25 text-emerald-800 dark:bg-emerald-400/15 dark:border-emerald-300/35 dark:text-emerald-200",
    iconClass: "text-emerald-700 dark:text-emerald-300",
    checkClass: "text-emerald-600 dark:text-emerald-300",
  },
  {
    id: 2,
    accent: "#6d28d9",
    colors: ["#6d28d9", "#ec4899", "#22d3ee"],
    glow: "rgba(139, 92, 246, 0.28)",
    badgeClass:
      "bg-indigo-500/12 border-indigo-600/25 text-indigo-800 dark:bg-indigo-400/15 dark:border-indigo-300/35 dark:text-indigo-200",
    iconClass: "text-indigo-700 dark:text-indigo-300",
    checkClass: "text-indigo-600 dark:text-indigo-300",
  },
  {
    id: 3,
    accent: "#1d4ed8",
    colors: ["#1d4ed8", "#8b5cf6", "#2dd4bf"],
    glow: "rgba(59, 130, 246, 0.28)",
    badgeClass:
      "bg-sky-500/12 border-sky-600/25 text-sky-800 dark:bg-sky-400/15 dark:border-sky-300/35 dark:text-sky-200",
    iconClass: "text-sky-700 dark:text-sky-300",
    checkClass: "text-sky-600 dark:text-sky-300",
  },
  {
    id: 4,
    accent: "#be123c",
    colors: ["#be123c", "#f43f5e", "#fb923c"],
    glow: "rgba(225, 29, 72, 0.26)",
    badgeClass:
      "bg-rose-500/12 border-rose-600/25 text-rose-800 dark:bg-rose-400/15 dark:border-rose-300/35 dark:text-rose-200",
    iconClass: "text-rose-700 dark:text-rose-300",
    checkClass: "text-rose-600 dark:text-rose-300",
  },
  {
    id: 5,
    accent: "#7c3aed",
    colors: ["#7c3aed", "#c084fc", "#38bdf8"],
    glow: "rgba(124, 58, 237, 0.28)",
    badgeClass:
      "bg-violet-500/12 border-violet-600/25 text-violet-800 dark:bg-violet-400/15 dark:border-violet-300/35 dark:text-violet-200",
    iconClass: "text-violet-700 dark:text-violet-300",
    checkClass: "text-violet-600 dark:text-violet-300",
  },
  {
    id: 6,
    accent: "#ea580c",
    colors: ["#ea580c", "#fb923c", "#fde047"],
    glow: "rgba(234, 88, 12, 0.26)",
    badgeClass:
      "bg-orange-500/12 border-orange-600/25 text-orange-800 dark:bg-orange-400/15 dark:border-orange-300/35 dark:text-orange-200",
    iconClass: "text-orange-700 dark:text-orange-300",
    checkClass: "text-orange-600 dark:text-orange-300",
  },
  {
    id: 7,
    accent: "#0f766e",
    colors: ["#0f766e", "#2dd4bf", "#60a5fa"],
    glow: "rgba(20, 184, 166, 0.26)",
    badgeClass:
      "bg-teal-500/12 border-teal-600/25 text-teal-800 dark:bg-teal-400/15 dark:border-teal-300/35 dark:text-teal-200",
    iconClass: "text-teal-700 dark:text-teal-300",
    checkClass: "text-teal-600 dark:text-teal-300",
  },
]

const PROJECT_THEME_CSS = `
.pf-proj-pal-0 { --pf-t-grad: linear-gradient(100deg, #9a3412, #c2410c 34%, #b45309 64%, #9a3412); --pf-bar: linear-gradient(90deg, #c2410c, #d97706); }
.pf-proj-pal-1 { --pf-t-grad: linear-gradient(100deg, #065f46, #047857 34%, #0f766e 64%, #065f46); --pf-bar: linear-gradient(90deg, #059669, #0d9488); }
.pf-proj-pal-2 { --pf-t-grad: linear-gradient(100deg, #3730a3, #6d28d9 34%, #be185d 64%, #3730a3); --pf-bar: linear-gradient(90deg, #4f46e5, #db2777); }
.pf-proj-pal-3 { --pf-t-grad: linear-gradient(100deg, #1e40af, #0369a1 34%, #0f766e 64%, #1e40af); --pf-bar: linear-gradient(90deg, #2563eb, #0d9488); }
.pf-proj-pal-4 { --pf-t-grad: linear-gradient(100deg, #9f1239, #be123c 34%, #c2410c 64%, #9f1239); --pf-bar: linear-gradient(90deg, #e11d48, #ea580c); }
.pf-proj-pal-5 { --pf-t-grad: linear-gradient(100deg, #5b21b6, #7e22ce 34%, #0369a1 64%, #5b21b6); --pf-bar: linear-gradient(90deg, #7c3aed, #0284c7); }
.pf-proj-pal-6 { --pf-t-grad: linear-gradient(100deg, #9a3412, #ea580c 34%, #b45309 64%, #9a3412); --pf-bar: linear-gradient(90deg, #ea580c, #f59e0b); }
.pf-proj-pal-7 { --pf-t-grad: linear-gradient(100deg, #115e59, #0f766e 34%, #1d4ed8 64%, #115e59); --pf-bar: linear-gradient(90deg, #0d9488, #2563eb); }

html.dark .pf-proj-pal-0 { --pf-t-grad: linear-gradient(100deg, #fb923c, #f43f5e 32%, #facc15 58%, #fb923c); --pf-bar: linear-gradient(90deg, #f97316, #facc15); }
html.dark .pf-proj-pal-1 { --pf-t-grad: linear-gradient(100deg, #34d399, #a3e635 32%, #22d3ee 58%, #34d399); --pf-bar: linear-gradient(90deg, #22c55e, #22d3ee); }
html.dark .pf-proj-pal-2 { --pf-t-grad: linear-gradient(100deg, #a78bfa, #f472b6 32%, #22d3ee 58%, #a78bfa); --pf-bar: linear-gradient(90deg, #a855f7, #ec4899); }
html.dark .pf-proj-pal-3 { --pf-t-grad: linear-gradient(100deg, #60a5fa, #a78bfa 32%, #2dd4bf 58%, #60a5fa); --pf-bar: linear-gradient(90deg, #3b82f6, #2dd4bf); }
html.dark .pf-proj-pal-4 { --pf-t-grad: linear-gradient(100deg, #fb7185, #f43f5e 32%, #fb923c 58%, #fb7185); --pf-bar: linear-gradient(90deg, #f43f5e, #fb923c); }
html.dark .pf-proj-pal-5 { --pf-t-grad: linear-gradient(100deg, #c084fc, #a78bfa 32%, #38bdf8 58%, #c084fc); --pf-bar: linear-gradient(90deg, #8b5cf6, #38bdf8); }
html.dark .pf-proj-pal-6 { --pf-t-grad: linear-gradient(100deg, #fdba74, #fb923c 32%, #fde047 58%, #fdba74); --pf-bar: linear-gradient(90deg, #fb923c, #fde047); }
html.dark .pf-proj-pal-7 { --pf-t-grad: linear-gradient(100deg, #5eead4, #2dd4bf 32%, #60a5fa 58%, #5eead4); --pf-bar: linear-gradient(90deg, #14b8a6, #60a5fa); }

.pf-grad-title {
  background-image: var(--pf-t-grad);
  background-size: 240% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
}
.pf-grad-bar {
  background-image: var(--pf-bar);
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

  // Pointer-tracking 3D tilt + radial glare (zero React re-renders)
  const ptrX = useMotionValue(0)
  const ptrY = useMotionValue(0)
  const hovering = useMotionValue(0)

  const smoothX = useSpring(ptrX, { stiffness: 180, damping: 18, mass: 0.5 })
  const smoothY = useSpring(ptrY, { stiffness: 180, damping: 18, mass: 0.5 })
  const smoothHov = useSpring(hovering, { stiffness: 200, damping: 24 })

  const tiltRx = useTransform(smoothY, [-1, 1], [8, -8])
  const tiltRy = useTransform(smoothX, [-1, 1], [-10, 10])
  const glareX = useTransform(smoothX, [-1, 1], [10, 90])
  const glareY = useTransform(smoothY, [-1, 1], [10, 90])
  const glareAngle = useTransform(smoothX, [-1, 1], [102, 142])
  const titlePosX = useTransform(smoothX, [-1, 1], [0, 100])
  const shadowX = useTransform(smoothX, [-1, 1], [16, -10])
  const shadowY = useTransform(smoothY, [-1, 1], [18, 8])
  const orbX = useTransform(smoothX, [-1, 1], [-8, 8])
  const orbY = useTransform(smoothY, [-1, 1], [-6, 6])

  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.28), rgba(255,255,255,0) 52%), linear-gradient(${glareAngle}deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.12) 48%, rgba(255,255,255,0) 64%)`
  const titleBgPos = useMotionTemplate`${titlePosX}% 50%`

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

  return (
    <div
      ref={setCardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`pf-proj-pal-${pal.id} relative snap-center shrink-0 w-[86vw] max-w-[368px] md:w-auto md:max-w-none h-full flex flex-col`}
      style={{
        perspective: "1300px",
        zIndex: isFlipped ? 30 : 1,
      }}
    >
      {/* Floating Soft Drop Shadow Layer (Theme-Adaptive) */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{
            x: isFlipped ? 8 : shadowX,
            y: isFlipped ? 18 : shadowY,
          }}
          animate={{
            scale: isFlipped ? 0.96 : 0.94,
            opacity: isFlipped ? 0.36 : 0.2,
          }}
          transition={{ duration: 0.4 }}
          className="pointer-events-none absolute inset-x-4 top-6 bottom-1 rounded-[30px] bg-slate-900/45 dark:bg-black/90 blur-2xl"
        />
      )}

      {/* Outer Pointer-Tracking Tilt Shell */}
      <motion.div
        style={{
          transformStyle: "preserve-3d",
          rotateX: prefersReducedMotion || isFlipped ? 0 : tiltRx,
          rotateY: prefersReducedMotion || isFlipped ? 0 : tiltRy,
        }}
        className="relative w-full h-full flex-1"
      >
        {/* Inner 3D Flip Core — CSS Grid overlap auto-sizes to fit BOTH faces with ZERO scroll */}
        <motion.div
          initial={false}
          animate={{
            rotateY: isFlipped ? 180 : 0,
            scale: prefersReducedMotion ? 1 : isFlipped ? 1.025 : 1,
            y: prefersReducedMotion ? 0 : isFlipped ? -5 : 0,
          }}
          transition={
            prefersReducedMotion
              ? { duration: 0.2 }
              : {
                  rotateY: { type: "spring", stiffness: 195, damping: 21, mass: 0.92 },
                  scale: { type: "spring", stiffness: 260, damping: 24 },
                  y: { type: "spring", stiffness: 260, damping: 24 },
                }
          }
          className="relative grid w-full h-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* ══════════════════════════════════════════════════════
              FRONT FACE — Theme-Adaptive Cream / Obsidian Card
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
            className={`group col-start-1 row-start-1 relative rounded-[24px] overflow-hidden bg-[#f7f4ec] dark:bg-[#10141f] text-[#141312] dark:text-[#f4f4f5] border border-black/[0.11] dark:border-white/[0.12] hover:border-black/[0.24] dark:hover:border-white/[0.26] shadow-[0_10px_28px_-14px_rgba(15,23,42,0.14)] dark:shadow-[0_12px_32px_-14px_rgba(0,0,0,0.72)] transition-[border-color,box-shadow] duration-300 cursor-pointer flex flex-col justify-between p-5 sm:p-6 ${
              isFlipped ? "pointer-events-none" : "pointer-events-auto"
            }`}
          >
            {/* Subtle Inner Archival Hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-[16px] border border-black/[0.05] dark:border-white/[0.06]"
            />

            {/* Atmospheric Iridescent Glossy Orb Aura */}
            <motion.div
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: orbX, y: orbY }}
              className="pointer-events-none absolute right-[-22px] top-[56px] w-44 h-44 sm:w-48 sm:h-48"
            >
              <div
                className="w-full h-full rounded-full blur-3xl opacity-25 dark:opacity-45 group-hover:opacity-40 dark:group-hover:opacity-65 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at 35% 35%, ${pal.colors[1]}, ${pal.colors[0]} 50%, ${pal.colors[2]} 85%, transparent 100%)`,
                }}
              />
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 sm:w-24 sm:h-24 rounded-full opacity-25 dark:opacity-40 group-hover:opacity-40 dark:group-hover:opacity-60 group-hover:scale-105 transition-all duration-500"
                style={{
                  background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.9) 0%, ${pal.colors[1]} 24%, ${pal.colors[0]} 60%, ${pal.colors[2]} 100%)`,
                  boxShadow: `inset -8px -12px 22px rgba(0,0,0,0.32), 0 0 36px ${pal.glow}`,
                }}
              />
            </motion.div>

            {/* Top Row: Category Heading + Subtitle & Circular Action Button */}
            <div className="relative z-10 flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <div className="font-['Space_Grotesk'] text-[10.5px] font-bold uppercase tracking-[0.14em] leading-tight text-[#141312] dark:text-[#f4f4f5] flex items-center gap-1.5">
                  <span className={pal.iconClass}>
                    {getCategoryIcon(proj.category)}
                  </span>
                  <span className="truncate">{proj.category}</span>
                </div>
                <div className="font-mono text-[10px] font-medium tracking-[0.04em] text-stone-500 dark:text-[#a1a1aa] flex items-center gap-1.5">
                  {proj.liveUrl ? (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                      <span>Live Deployment</span>
                    </>
                  ) : (
                    <span>Project · {String(idx + 1).padStart(2, "0")}</span>
                  )}
                </div>
              </div>

              <span
                aria-hidden="true"
                className="w-9 h-9 rounded-full border border-black/15 dark:border-white/20 bg-white/75 dark:bg-white/[0.07] group-hover:bg-white dark:group-hover:bg-white/[0.16] group-hover:scale-[1.08] transition-all duration-300 grid place-items-center shrink-0 shadow-[0_2px_8px_rgba(15,23,42,0.06)] dark:shadow-none"
              >
                <RotateCw className="w-3.5 h-3.5 text-[#141312] dark:text-[#f4f4f5] transition-transform duration-500 group-hover:rotate-180" />
              </span>
            </div>

            {/* Bottom Block: Full Gradient Title + 3px Bar + Tagline + Tech Preview */}
            <div className="relative z-10 space-y-3 mt-auto pt-12">
              <div className="space-y-2">
                <motion.h4
                  style={{
                    backgroundPosition: prefersReducedMotion ? "50% 50%" : titleBgPos,
                  }}
                  className="pf-grad-title font-['Space_Grotesk'] text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] leading-[1.16] pr-1"
                >
                  {proj.title}
                </motion.h4>

                {/* Signature Rounded Gradient Bar */}
                <div
                  aria-hidden="true"
                  className="pf-grad-bar h-[3px] w-7 rounded-full transition-all duration-300 group-hover:w-12"
                />

                <p className="text-[12.5px] font-medium leading-[1.48] text-stone-600 dark:text-zinc-300">
                  {proj.tagline}
                </p>
              </div>

              {/* Footer: Compact Tech Pills + Flip Hint */}
              <div className="pt-3 border-t border-black/[0.08] dark:border-white/10 flex items-center justify-between gap-2 font-mono">
                <div className="flex items-center gap-1.5 overflow-hidden">
                  {techList.slice(0, 2).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.08] border border-black/[0.07] dark:border-white/10 text-[9.5px] font-semibold text-stone-700 dark:text-zinc-200 truncate max-w-[92px]"
                    >
                      {tech}
                    </span>
                  ))}
                  {techList.length > 2 && (
                    <span className="text-[9.5px] font-bold text-stone-500 dark:text-[#a1a1aa] shrink-0">
                      +{techList.length - 2}
                    </span>
                  )}
                </div>

                <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-stone-500 dark:text-[#a1a1aa] group-hover:text-black dark:group-hover:text-white transition-colors shrink-0">
                  Flip ↻
                </span>
              </div>
            </div>

            {/* Interactive Pointer-Tracking Radial Glare */}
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
              BACK FACE — Theme-Adaptive No-Scroll Details Dossier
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
            className={`group/back col-start-1 row-start-1 relative rounded-[24px] overflow-hidden bg-[#fffdf8] dark:bg-[#0e121c] text-[#141312] dark:text-[#f4f4f5] border border-black/[0.14] dark:border-white/[0.16] shadow-[0_18px_44px_-18px_rgba(15,23,42,0.22)] dark:shadow-[0_24px_56px_-18px_rgba(0,0,0,0.88)] cursor-pointer flex flex-col justify-between p-4 sm:p-5 ${
              isFlipped ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            {/* Subtle Ambient Corner Tint */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -left-16 w-48 h-48 rounded-full blur-3xl opacity-18 dark:opacity-30"
              style={{
                background: `radial-gradient(circle, ${pal.colors[1]}, ${pal.colors[0]} 55%, transparent 100%)`,
              }}
            />

            {/* Specular Flip-Reveal Sheen Sweep */}
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{
                  x: isFlipped ? "290%" : "-120%",
                  opacity: isFlipped ? [0, 0.45, 0] : 0,
                }}
                transition={{
                  x: { duration: 0.72, delay: isFlipped ? 0.14 : 0, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.72, delay: isFlipped ? 0.14 : 0 },
                }}
                className="pointer-events-none absolute -inset-y-12 left-0 w-1/3 rotate-[20deg] z-20"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent)",
                }}
              />
            )}

            {/* Top Header */}
            <div className="relative z-10 flex items-center justify-between gap-2 pb-2.5 border-b border-black/[0.08] dark:border-white/10">
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-mono text-[8.5px] font-bold uppercase tracking-[0.14em] truncate ${pal.badgeClass}`}
              >
                {getCategoryIcon(proj.category)}
                <span className="truncate">{proj.category}</span>
              </span>

              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/[0.05] dark:bg-white/[0.08] group-hover/back:bg-black/[0.1] dark:group-hover/back:bg-white/[0.16] border border-black/10 dark:border-white/15 font-mono text-[8.5px] font-bold uppercase tracking-wider text-stone-700 dark:text-zinc-100 transition-colors shrink-0">
                <RotateCcw className="w-2.5 h-2.5 transition-transform duration-300 group-hover/back:-rotate-180" />
                <span>Front</span>
              </span>
            </div>

            {/* Complete No-Scroll Dossier Body */}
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
              className="relative z-10 flex-1 py-3 space-y-2.5"
            >
              <div className="space-y-1">
                <h4 className="pf-grad-title font-['Space_Grotesk'] text-[16px] sm:text-[17px] font-bold leading-snug">
                  {proj.title}
                </h4>
                <div aria-hidden="true" className="pf-grad-bar h-[2.5px] w-6 rounded-full" />
              </div>

              {proj.description && (
                <p className="text-[11.5px] leading-[1.48] text-stone-700 dark:text-zinc-300">
                  {proj.description}
                </p>
              )}

              {featureList.length > 0 && (
                <div className="space-y-1">
                  <div className="font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-stone-400 dark:text-zinc-400">
                    Highlights
                  </div>
                  <ul className="space-y-1">
                    {featureList.map((feat, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start gap-1.5 text-[11px] leading-snug text-stone-800 dark:text-zinc-200"
                      >
                        <CheckCircle2 className={`w-3 h-3 mt-0.5 shrink-0 ${pal.checkClass}`} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {metricList.length > 0 && (
                <div className="space-y-1">
                  <div className="font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-stone-400 dark:text-zinc-400">
                    Benchmarks
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {metricList.map((metric, mIdx) => (
                      <span
                        key={mIdx}
                        className="px-2 py-0.5 rounded-full bg-black/[0.045] dark:bg-white/[0.06] border border-black/[0.08] dark:border-white/12 font-mono text-[9px] font-medium text-stone-700 dark:text-zinc-200"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {techList.length > 0 && (
                <div className="space-y-1">
                  <div className="font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-stone-400 dark:text-zinc-400">
                    Tech Stack ({techList.length})
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {techList.map((tech) => (
                      <span
                        key={tech}
                        className="px-1.5 py-0.5 rounded-md bg-black/[0.045] dark:bg-white/[0.07] border border-black/[0.07] dark:border-white/10 font-mono text-[8.5px] font-medium text-stone-700 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>

            {/* Footer Actions */}
            <div className="relative z-10 pt-2.5 border-t border-black/[0.08] dark:border-white/10 flex items-center justify-between gap-2 font-mono">
              <div className="flex items-center gap-1.5 min-w-0">
                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={isFlipped ? 0 : -1}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141312] text-white dark:bg-white dark:text-[#0b0b0c] text-[10px] font-bold hover:opacity-85 transition-opacity"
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
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-emerald-600/35 bg-emerald-500/12 text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-400/15 dark:text-emerald-200 text-[10px] font-bold hover:bg-emerald-500/20 dark:hover:bg-emerald-400/25 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                    <span>Live</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </div>

              <span className="text-[9px] font-semibold text-stone-400 dark:text-zinc-500 tabular-nums shrink-0">
                {String(idx + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

/**
 * Theme-Adaptive 3D Tilt + Specular Glare + No-Scroll Flip Project Cards.
 * Inspired by Mascot Cards' tactile physics & craft while matching the
 * portfolio's own light/dark editorial theme.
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
        No projects published yet. Add builds from the Admin Studio.
      </div>
    )
  }

  return (
    <div className={`max-w-5xl mx-auto space-y-5 select-none ${className}`}>
      <style>{PROJECT_THEME_CSS}</style>

      {/* ── THEME-ADAPTIVE 3D TILT & FLIP CARDS ── */}
      <div
        ref={rackRef}
        onScroll={handleRackScroll}
        className={`flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-5 px-5 -mx-4 pb-8 pt-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:overflow-visible md:px-0 md:mx-0 md:pb-4 md:pt-3 md:grid md:gap-7 items-stretch ${
          projectsLength === 1
            ? "md:grid-cols-1 md:max-w-md md:mx-auto"
            : projectsLength === 2
              ? "md:grid-cols-2 md:max-w-[780px] md:mx-auto"
              : "md:grid-cols-2 xl:grid-cols-3"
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
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-[24px] bg-[#fffdf8] dark:bg-[#141519] shadow-[0_12px_34px_rgba(0,0,0,0.08),inset_0_0_0_1px_rgba(0,0,0,0.08)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.6),inset_0_0_0_1px_rgba(255,255,255,0.1)]">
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
                    className="relative flex flex-col items-center gap-1 p-1 rounded-lg transition-transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className={`relative block w-6 h-8 rounded-[5px] overflow-hidden transition-colors duration-300 border ${
                        isActive
                          ? "bg-[#141312] dark:bg-[#0b0b0c] border-black/20 dark:border-white/25 shadow-[0_3px_8px_rgba(0,0,0,0.22)]"
                          : "bg-stone-300 dark:bg-zinc-700 border-black/10 dark:border-white/10"
                      }`}
                    >
                      <span className="absolute left-1 top-1 w-2.5 h-[2px] rounded-full bg-white/75" />
                      <span
                        className="absolute left-1.5 right-1.5 top-2.5 h-2.5 rounded-full opacity-90"
                        style={{
                          background: `linear-gradient(135deg, ${pal.colors[1]}, ${pal.colors[0]})`,
                        }}
                      />
                      <span
                        className="absolute left-1 bottom-1.5 w-3.5 h-[2.5px] rounded-full"
                        style={{ backgroundColor: pal.accent, opacity: isActive ? 1 : 0.6 }}
                      />
                    </span>
                    <span
                      className={`block h-[2.5px] rounded-full transition-all duration-300 ${
                        isActive ? "w-3.5 bg-[#141312] dark:bg-white" : "w-1 bg-transparent"
                      }`}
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
