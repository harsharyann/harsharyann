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
  accent: string
  /** Three-stop iridescent palette inspired by Mascot Cards */
  colors: [string, string, string]
  glow: string
  darkBadgeBg: string
  darkBadgeBorder: string
  darkBadgeText: string
}

const PROJECT_PALETTES: ProjectPalette[] = [
  {
    accent: "#f97316",
    colors: ["#ea580c", "#f43f5e", "#facc15"],
    glow: "rgba(249, 115, 22, 0.34)",
    darkBadgeBg: "rgba(249, 115, 22, 0.14)",
    darkBadgeBorder: "rgba(251, 146, 60, 0.35)",
    darkBadgeText: "#fdba74",
  },
  {
    accent: "#22c55e",
    colors: ["#059669", "#a3e635", "#06b6d4"],
    glow: "rgba(34, 197, 94, 0.32)",
    darkBadgeBg: "rgba(34, 197, 94, 0.14)",
    darkBadgeBorder: "rgba(74, 222, 128, 0.34)",
    darkBadgeText: "#86efac",
  },
  {
    accent: "#a855f7",
    colors: ["#6d28d9", "#ec4899", "#22d3ee"],
    glow: "rgba(168, 85, 247, 0.36)",
    darkBadgeBg: "rgba(168, 85, 247, 0.16)",
    darkBadgeBorder: "rgba(192, 132, 252, 0.36)",
    darkBadgeText: "#d8b4fe",
  },
  {
    accent: "#3b82f6",
    colors: ["#1d4ed8", "#8b5cf6", "#2dd4bf"],
    glow: "rgba(59, 130, 246, 0.34)",
    darkBadgeBg: "rgba(59, 130, 246, 0.15)",
    darkBadgeBorder: "rgba(96, 165, 250, 0.35)",
    darkBadgeText: "#93c5fd",
  },
  {
    accent: "#f43f5e",
    colors: ["#be123c", "#f43f5e", "#fb923c"],
    glow: "rgba(244, 63, 94, 0.34)",
    darkBadgeBg: "rgba(244, 63, 94, 0.15)",
    darkBadgeBorder: "rgba(251, 113, 133, 0.36)",
    darkBadgeText: "#fda4af",
  },
  {
    accent: "#8b5cf6",
    colors: ["#7c3aed", "#c084fc", "#38bdf8"],
    glow: "rgba(139, 92, 246, 0.34)",
    darkBadgeBg: "rgba(139, 92, 246, 0.16)",
    darkBadgeBorder: "rgba(167, 139, 250, 0.36)",
    darkBadgeText: "#c4b5fd",
  },
  {
    accent: "#fb923c",
    colors: ["#ea580c", "#fb923c", "#fde047"],
    glow: "rgba(251, 146, 60, 0.32)",
    darkBadgeBg: "rgba(251, 146, 60, 0.15)",
    darkBadgeBorder: "rgba(253, 186, 116, 0.34)",
    darkBadgeText: "#fed7aa",
  },
  {
    accent: "#14b8a6",
    colors: ["#0f766e", "#2dd4bf", "#60a5fa"],
    glow: "rgba(20, 184, 166, 0.32)",
    darkBadgeBg: "rgba(20, 184, 166, 0.15)",
    darkBadgeBorder: "rgba(45, 212, 191, 0.35)",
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

const BACK_SCROLL_CLASS =
  "overflow-y-auto pr-1 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.2)_transparent] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/20 hover:[&::-webkit-scrollbar-thumb]:bg-white/35"

interface ProjectFlipCardProps {
  proj: Project
  idx: number
  total: number
  isFlipped: boolean
  prefersReducedMotion: boolean
  onFlipOpen: () => void
  onFlipClose: () => void
  setCardRef: (el: HTMLDivElement | null) => void
}

function ProjectFlipCard({
  proj,
  idx,
  total,
  isFlipped,
  prefersReducedMotion,
  onFlipOpen,
  onFlipClose,
  setCardRef,
}: ProjectFlipCardProps) {
  const pal = resolveProjectPalette(proj, idx)
  const techList = proj.technologies || []
  const featureList = proj.features || []
  const metricList = proj.metrics || []

  // Pointer-tracking 3D tilt + radial glare (Mascot Cards inspired, zero React re-renders)
  const ptrX = useMotionValue(0)
  const ptrY = useMotionValue(0)
  const hovering = useMotionValue(0)

  const smoothX = useSpring(ptrX, { stiffness: 180, damping: 18, mass: 0.5 })
  const smoothY = useSpring(ptrY, { stiffness: 180, damping: 18, mass: 0.5 })
  const smoothHov = useSpring(hovering, { stiffness: 200, damping: 24 })

  const tiltRx = useTransform(smoothY, [-1, 1], [10, -10])
  const tiltRy = useTransform(smoothX, [-1, 1], [-12, 12])
  const glareX = useTransform(smoothX, [-1, 1], [8, 92])
  const glareY = useTransform(smoothY, [-1, 1], [8, 92])
  const glareAngle = useTransform(smoothX, [-1, 1], [100, 145])
  const titlePosX = useTransform(smoothX, [-1, 1], [0, 100])
  const shadowX = useTransform(smoothX, [-1, 1], [24, -10])
  const shadowY = useTransform(smoothY, [-1, 1], [26, 8])

  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.14), rgba(255,255,255,0) 52%), linear-gradient(${glareAngle}deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.06) 48%, rgba(255,255,255,0) 64%)`
  const titleBgPos = useMotionTemplate`${titlePosX}% 50%`
  const orbX = useTransform(smoothX, [-1, 1], [-10, 10])
  const orbY = useTransform(smoothY, [-1, 1], [-8, 8])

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
      className="relative snap-center shrink-0 w-[86vw] max-w-[356px] md:w-auto md:max-w-none h-[370px] sm:h-[390px]"
      style={{
        perspective: "1200px",
        zIndex: isFlipped ? 30 : 1,
      }}
    >
      {/* Floating Soft Drop Shadow Layer (Mascot Cards Signature Depth) */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{
            x: isFlipped ? 12 : shadowX,
            y: isFlipped ? 26 : shadowY,
          }}
          animate={{
            scale: isFlipped ? 0.96 : 0.94,
            opacity: isFlipped ? 0.52 : 0.34,
          }}
          transition={{ duration: 0.45 }}
          className="pointer-events-none absolute inset-x-4 top-6 bottom-2 rounded-[36px] bg-black/80 blur-2xl"
        />
      )}

      {/* Outer Pointer-Tracking Tilt Shell */}
      <motion.div
        style={{
          transformStyle: "preserve-3d",
          rotateX: prefersReducedMotion || isFlipped ? 0 : tiltRx,
          rotateY: prefersReducedMotion || isFlipped ? 0 : tiltRy,
        }}
        className="relative w-full h-full"
      >
        {/* Inner 3D Flip Core */}
        <motion.div
          initial={false}
          animate={{
            rotateY: isFlipped ? 180 : 0,
            scale: prefersReducedMotion ? 1 : isFlipped ? 1.03 : 1,
            y: prefersReducedMotion ? 0 : isFlipped ? -6 : 0,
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
          className="relative w-full h-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* ══════════════════════════════════════════════════════
              FRONT FACE — Matte Obsidian Card (Mascot Cards Style)
          ══════════════════════════════════════════════════════ */}
          <div
            role="button"
            tabIndex={isFlipped ? -1 : 0}
            aria-hidden={isFlipped}
            aria-label={`Flip to view details for ${proj.title}`}
            onClick={onFlipOpen}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                onFlipOpen()
              }
            }}
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              boxShadow: "0 1px 2px rgba(0,0,0,0.35), inset 0 0 0 1px rgba(255,255,255,0.08)",
            }}
            className={`group absolute inset-0 rounded-[24px] overflow-hidden bg-[#0b0b0c] text-[#f4f4f5] cursor-pointer flex flex-col justify-between p-6 sm:p-7 ${
              isFlipped ? "pointer-events-none" : "pointer-events-auto"
            }`}
          >
            {/* Atmospheric Iridescent Glossy Orb Aura (Mascot Showcase Space) */}
            <motion.div
              aria-hidden="true"
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: orbX, y: orbY }
              }
              className="pointer-events-none absolute right-[-28px] top-[52px] w-52 h-52 sm:w-56 sm:h-56"
            >
              <div
                className="w-full h-full rounded-full blur-3xl opacity-45 group-hover:opacity-65 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at 35% 35%, ${pal.colors[1]}, ${pal.colors[0]} 48%, ${pal.colors[2]} 82%, transparent 100%)`,
                }}
              />
              {/* Glossy Tactile Floating Sphere Accent */}
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 sm:w-28 sm:h-28 rounded-full opacity-35 group-hover:opacity-55 group-hover:scale-105 transition-all duration-500"
                style={{
                  background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.85) 0%, ${pal.colors[1]} 22%, ${pal.colors[0]} 58%, ${pal.colors[2]} 100%)`,
                  boxShadow: `inset -10px -14px 26px rgba(0,0,0,0.45), 0 0 42px ${pal.glow}`,
                }}
              />
            </motion.div>

            {/* Top Row: Tracked Heading + Tagline & Circular Frosted Action Button */}
            <div className="relative z-10 flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-1.5">
                <div className="font-['Space_Grotesk'] text-[11px] font-bold uppercase tracking-[0.14em] leading-tight text-[#f4f4f5] flex items-center gap-1.5">
                  <span style={{ color: pal.darkBadgeText }}>
                    {getCategoryIcon(proj.category)}
                  </span>
                  <span className="truncate">{proj.category}</span>
                </div>
                <div className="font-mono text-[10px] font-medium tracking-[0.04em] text-[#a1a1aa] flex items-center gap-1.5">
                  {proj.liveUrl ? (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Live Deployment</span>
                    </>
                  ) : (
                    <span>Project · {String(idx + 1).padStart(2, "0")}</span>
                  )}
                </div>
              </div>

              {/* Mascot-style Circular Frosted Action Button */}
              <span
                aria-hidden="true"
                className="w-10 h-10 rounded-full border border-white/20 bg-white/[0.07] group-hover:bg-white/[0.16] group-hover:scale-108 group-active:scale-95 transition-all duration-300 grid place-items-center shrink-0"
              >
                <RotateCw className="w-3.5 h-3.5 text-[#f4f4f5] transition-transform duration-500 group-hover:rotate-180" />
              </span>
            </div>

            {/* Bottom Block: Iridescent Gradient Title + Signature 3px Bar + Description + Tech */}
            <div className="relative z-10 space-y-3.5 mt-auto pt-6">
              <div className="space-y-2.5">
                <motion.h4
                  style={{
                    backgroundImage: `linear-gradient(100deg, ${pal.colors[1]}, ${pal.accent} 32%, ${pal.colors[2]} 58%, ${pal.colors[1]} 82%, ${pal.accent})`,
                    backgroundSize: "260% 100%",
                    backgroundPosition: prefersReducedMotion ? "50% 50%" : titleBgPos,
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    WebkitTextFillColor: "transparent",
                  }}
                  className="font-['Space_Grotesk'] text-[24px] sm:text-[26px] font-semibold tracking-[-0.02em] leading-[1.12] line-clamp-2 pr-1"
                >
                  {proj.title}
                </motion.h4>

                {/* Signature Mascot Cards Rounded Gradient Bar */}
                <div
                  aria-hidden="true"
                  className="h-[3px] w-7 rounded-full transition-all duration-300 group-hover:w-12"
                  style={{
                    background: `linear-gradient(90deg, ${pal.accent}, ${pal.colors[1]})`,
                  }}
                />

                <p className="text-[12.5px] sm:text-[13px] font-medium leading-[1.45] text-[#f4f4f5]/85 line-clamp-2">
                  {proj.tagline}
                </p>
              </div>

              {/* Footer: Compact Tech Pills + Flip Hint */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2 font-mono">
                <div className="flex items-center gap-1.5 overflow-hidden">
                  {techList.slice(0, 2).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-full bg-white/[0.08] border border-white/10 text-[9.5px] font-medium text-zinc-200 truncate max-w-[92px]"
                    >
                      {tech}
                    </span>
                  ))}
                  {techList.length > 2 && (
                    <span className="text-[9.5px] font-bold text-[#a1a1aa] shrink-0">
                      +{techList.length - 2}
                    </span>
                  )}
                </div>

                <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#a1a1aa] group-hover:text-white transition-colors shrink-0">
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
                  mixBlendMode: "screen",
                }}
                className="pointer-events-none absolute inset-0 rounded-[24px] z-20"
              />
            )}

            {/* Subtle Inner Rim Highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[24px] border border-white/[0.06] group-hover:border-white/[0.16] transition-colors duration-300 z-30"
            />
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
              boxShadow: "0 1px 2px rgba(0,0,0,0.4), inset 0 0 0 1px rgba(255,255,255,0.12)",
            }}
            className={`absolute inset-0 rounded-[24px] overflow-hidden bg-[#0b0b0c] text-[#f4f4f5] flex flex-col p-5 sm:p-6 ${
              isFlipped ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            {/* Subtle Ambient 3-Color Aurora Behind Back Header */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -left-16 w-56 h-56 rounded-full blur-3xl opacity-35"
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
                  opacity: isFlipped ? [0, 0.5, 0] : 0,
                }}
                transition={{
                  x: { duration: 0.72, delay: isFlipped ? 0.14 : 0, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.72, delay: isFlipped ? 0.14 : 0 },
                }}
                className="pointer-events-none absolute -inset-y-12 left-0 w-1/3 rotate-[20deg] z-20"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)",
                }}
              />
            )}

            {/* Pinned Back Header */}
            <div className="relative z-10 flex items-center justify-between gap-2 pb-3 border-b border-white/10 shrink-0">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[8.5px] font-bold uppercase tracking-[0.14em] border truncate"
                style={{
                  backgroundColor: pal.darkBadgeBg,
                  borderColor: pal.darkBadgeBorder,
                  color: pal.darkBadgeText,
                }}
              >
                {getCategoryIcon(proj.category)}
                <span className="truncate">{proj.category}</span>
              </span>

              <button
                type="button"
                tabIndex={isFlipped ? 0 : -1}
                onClick={(e) => {
                  e.stopPropagation()
                  onFlipClose()
                }}
                aria-label={`Flip back to front of ${proj.title}`}
                title="Flip back (Esc)"
                className="group/back inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.18] active:scale-95 border border-white/20 font-mono text-[9px] font-bold uppercase tracking-wider text-zinc-100 transition-all cursor-pointer shrink-0"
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
                y: prefersReducedMotion ? 0 : isFlipped ? 0 : 10,
              }}
              transition={{
                duration: prefersReducedMotion ? 0.15 : 0.3,
                delay: isFlipped && !prefersReducedMotion ? 0.16 : 0,
              }}
              className={`relative z-10 flex-1 min-h-0 py-3.5 space-y-3.5 ${BACK_SCROLL_CLASS}`}
            >
              <div className="space-y-1.5">
                <h4
                  style={{
                    backgroundImage: `linear-gradient(100deg, ${pal.colors[1]}, ${pal.accent} 45%, ${pal.colors[2]})`,
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    WebkitTextFillColor: "transparent",
                  }}
                  className="font-['Space_Grotesk'] text-[18px] font-bold leading-snug"
                >
                  {proj.title}
                </h4>
                <div
                  aria-hidden="true"
                  className="h-[2.5px] w-6 rounded-full"
                  style={{ background: `linear-gradient(90deg, ${pal.accent}, ${pal.colors[1]})` }}
                />
              </div>

              {proj.description && (
                <div className="space-y-1">
                  <div className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-[#a1a1aa]">
                    Overview
                  </div>
                  <p className="text-[12px] leading-relaxed text-zinc-300">
                    {proj.description}
                  </p>
                </div>
              )}

              {featureList.length > 0 && (
                <div className="space-y-1.5">
                  <div className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-[#a1a1aa]">
                    Highlights
                  </div>
                  <ul className="space-y-1.5">
                    {featureList.map((feat, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start gap-1.5 text-[11.5px] leading-snug text-zinc-200"
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 mt-0.5 shrink-0"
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
                  <div className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-[#a1a1aa]">
                    Benchmarks
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {metricList.map((metric, mIdx) => (
                      <span
                        key={mIdx}
                        className="px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/12 font-mono text-[9.5px] font-medium text-zinc-200"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {techList.length > 0 && (
                <div className="space-y-1.5">
                  <div className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-[#a1a1aa]">
                    Tech Stack ({techList.length})
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {techList.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-full bg-white/[0.07] border border-white/10 font-mono text-[9.5px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>

            {/* Pinned Back Footer Actions */}
            <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between gap-2 shrink-0 font-mono">
              <div className="flex items-center gap-1.5 min-w-0">
                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={isFlipped ? 0 : -1}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#0b0b0c] text-[10px] font-bold hover:bg-zinc-200 transition-colors"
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

              <span className="text-[9.5px] font-semibold text-zinc-500 tabular-nums shrink-0">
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
 * Mascot Cards–inspired 3D Tilt + Specular Glare + 3D Flip Project Gallery.
 * Matte obsidian cards with iridescent gradient titles, live cursor tilt,
 * dynamic soft shadows, and spring-physics flip to reveal full details.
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
      {/* ── MASCOT-INSPIRED 3D TILT & FLIP CARDS ── */}
      <div
        ref={rackRef}
        onScroll={handleRackScroll}
        className={`flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-5 px-5 -mx-4 pb-8 pt-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:overflow-visible md:px-0 md:mx-0 md:pb-4 md:pt-3 md:grid md:gap-7 items-stretch ${
          projectsLength === 1
            ? "md:grid-cols-1 md:max-w-md md:mx-auto"
            : projectsLength === 2
              ? "md:grid-cols-2 md:max-w-[760px] md:mx-auto"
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
              onFlipOpen={() => flipCard(idx, true, false)}
              onFlipClose={() => setFlippedIndex(null)}
              setCardRef={(el) => {
                cardRefs.current[pKey] = el
              }}
            />
          )
        })}
      </div>

      {/* Mascot Cards–style Floating Mini-Card Dock (Mobile) */}
      {projectsLength > 1 && (
        <div className="flex md:hidden justify-center">
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-[24px] bg-white dark:bg-[#141519] shadow-[0_12px_34px_rgba(0,0,0,0.08),inset_0_0_0_1px_rgba(0,0,0,0.06)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.6),inset_0_0_0_1px_rgba(255,255,255,0.1)]">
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
                      className={`relative block w-6 h-8 rounded-[5px] overflow-hidden transition-colors duration-300 ${
                        isActive
                          ? "bg-[#0b0b0c] shadow-[0_3px_8px_rgba(0,0,0,0.28)]"
                          : "bg-[#b4b4ba] dark:bg-zinc-700"
                      }`}
                    >
                      <span className="absolute left-1 top-1 w-2.5 h-[2px] rounded-full bg-white/70" />
                      <span
                        className="absolute left-1.5 right-1.5 top-2.5 h-2.5 rounded-full opacity-85"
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
                        isActive ? "w-3.5 bg-[#0b0b0c] dark:bg-white" : "w-1 bg-transparent"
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
