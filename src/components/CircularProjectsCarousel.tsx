"use client"

import React, { useMemo, useRef, useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Terminal,
  Cpu,
  BarChart3,
  X,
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
  tintBg: string
  tagText: string
}

const PROJECT_PALETTES: ProjectPalette[] = [
  {
    accent: "#d97706",
    tintBg: "bg-amber-500/10 dark:bg-amber-400/15",
    tagText: "text-amber-800 dark:text-amber-300",
  },
  {
    accent: "#059669",
    tintBg: "bg-emerald-500/10 dark:bg-emerald-400/15",
    tagText: "text-emerald-800 dark:text-emerald-300",
  },
  {
    accent: "#4f46e5",
    tintBg: "bg-indigo-500/10 dark:bg-indigo-400/15",
    tagText: "text-indigo-800 dark:text-indigo-300",
  },
  {
    accent: "#0891b2",
    tintBg: "bg-cyan-500/10 dark:bg-cyan-400/15",
    tagText: "text-cyan-800 dark:text-cyan-300",
  },
  {
    accent: "#e11d48",
    tintBg: "bg-rose-500/10 dark:bg-rose-400/15",
    tagText: "text-rose-800 dark:text-rose-300",
  },
  {
    accent: "#7c3aed",
    tintBg: "bg-violet-500/10 dark:bg-violet-400/15",
    tagText: "text-violet-800 dark:text-violet-300",
  },
  {
    accent: "#ea580c",
    tintBg: "bg-orange-500/10 dark:bg-orange-400/15",
    tagText: "text-orange-800 dark:text-orange-300",
  },
  {
    accent: "#0d9488",
    tintBg: "bg-teal-500/10 dark:bg-teal-400/15",
    tagText: "text-teal-800 dark:text-teal-300",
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

/**
 * Work-inspired Open-Air Editorial Specimen Gallery + Classic Details Sheet.
 * Replaces heavy blurred bento frames with fast, GPU-lightweight tactile cards
 * and a native horizontal swipe rack on mobile.
 */
export function CircularProjectsCarousel({
  projects = [],
  className = "",
}: CircularProjectsCarouselProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [mobileRackIndex, setMobileRackIndex] = useState(0)
  const rackRef = useRef<HTMLDivElement | null>(null)
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  const projectsLength = projects.length
  const hasSelection = selectedIndex !== null && selectedIndex >= 0 && selectedIndex < projectsLength
  const safeSelectedIndex = hasSelection ? selectedIndex : null
  const safeMobileIndex = projectsLength > 0 ? Math.min(mobileRackIndex, projectsLength - 1) : 0

  const activeProject = useMemo(() => {
    if (safeSelectedIndex === null || !projectsLength) return null
    return projects[safeSelectedIndex] || null
  }, [projects, projectsLength, safeSelectedIndex])

  const selectProject = (idx: number, scrollIntoView = true, toggleIfSame = false) => {
    if (!projectsLength) return
    const clamped = Math.max(0, Math.min(projectsLength - 1, idx))
    setMobileRackIndex(clamped)
    if (toggleIfSame && selectedIndex === clamped) {
      setSelectedIndex(null)
      return
    }
    setSelectedIndex(clamped)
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
    if (selectedIndex !== null) {
      setSelectedIndex(clamped)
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

  const activePalette =
    activeProject && safeSelectedIndex !== null
      ? resolveProjectPalette(activeProject, safeSelectedIndex)
      : PROJECT_PALETTES[0]

  return (
    <div className={`max-w-5xl mx-auto space-y-6 select-none ${className}`}>
      {/* ── TOP: OPEN-AIR SPECIMEN BUILD CARDS RACK (Mobile Swipe + Desktop Balanced Grid) ── */}
      <div className="space-y-3">
        <div
          ref={rackRef}
          onScroll={handleRackScroll}
          className={`flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-4 px-5 -mx-4 pb-3 pt-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:overflow-visible md:px-0 md:mx-0 md:pb-0 md:grid md:gap-5 items-stretch ${
            projectsLength === 1
              ? "md:grid-cols-1 md:max-w-md md:mx-auto"
              : projectsLength === 2
                ? "md:grid-cols-2 md:max-w-3xl md:mx-auto"
                : "md:grid-cols-2 xl:grid-cols-3"
          }`}
        >
          {projects.map((proj, idx) => {
            const pKey = proj.id || `proj-${idx}`
            const isSelected = idx === safeSelectedIndex
            const pal = resolveProjectPalette(proj, idx)

            return (
              <button
                key={pKey}
                ref={(el) => {
                  cardRefs.current[pKey] = el
                }}
                type="button"
                onClick={() => selectProject(idx, true, true)}
                className={`group relative snap-center shrink-0 w-[82vw] max-w-[320px] md:w-auto md:max-w-none text-left rounded-2xl overflow-hidden bg-[#f7f4ec] dark:bg-[#10141f] text-[#141312] dark:text-slate-100 border transition-all duration-200 cursor-pointer flex flex-col justify-between p-5 pt-6 ${
                  isSelected
                    ? "border-black/30 dark:border-white/35 shadow-[0_18px_38px_-16px_rgba(15,23,42,0.22)] dark:shadow-[0_20px_44px_-16px_rgba(0,0,0,0.85)] -translate-y-1"
                    : "border-black/10 dark:border-white/10 opacity-90 hover:opacity-100 hover:-translate-y-0.5 shadow-[0_6px_18px_-10px_rgba(15,23,42,0.1)]"
                }`}
              >
                {/* Top Colored Ribbon Accent (Inspired by Work Pass Ribbon) */}
                <div
                  className="absolute top-0 inset-x-0 h-1.5 transition-opacity"
                  style={{
                    backgroundColor: pal.accent,
                    opacity: isSelected ? 1 : 0.45,
                  }}
                />

                {/* Subtle Inner Archival Hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2.5 rounded-xl border border-black/[0.06] dark:border-white/[0.06]"
                />

                <div className="relative space-y-3">
                  {/* Category Row & Live Indicator */}
                  <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em]">
                    <span className={`inline-flex items-center gap-1.5 font-bold ${pal.tagText}`}>
                      {getCategoryIcon(proj.category)}
                      <span className="truncate">{proj.category}</span>
                    </span>
                    {proj.liveUrl && (
                      <span className="inline-flex items-center gap-1 text-[8.5px] font-bold text-emerald-700 dark:text-emerald-300 shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span>LIVE</span>
                      </span>
                    )}
                  </div>

                  {/* Title & Tagline */}
                  <div className="space-y-1.5">
                    <div className="w-6 h-[1.5px]" style={{ backgroundColor: pal.accent }} />
                    <h4 className="font-['Space_Grotesk'] text-[18px] font-bold tracking-tight leading-snug text-[#111318] dark:text-white line-clamp-2">
                      {proj.title}
                    </h4>
                    <p className="text-[11.5px] text-stone-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                      {proj.tagline}
                    </p>
                  </div>
                </div>

                {/* Archival Footer: Tech Snippet + Active Status */}
                <div className="relative pt-4 mt-4 border-t border-black/[0.08] dark:border-white/[0.08] flex items-center justify-between gap-2 font-mono">
                  <div className="flex items-center gap-1.5 overflow-hidden">
                    {(proj.technologies || []).slice(0, 2).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-black/[0.04] dark:bg-white/[0.06] text-[9.5px] font-semibold text-stone-700 dark:text-slate-300 truncate max-w-[95px]"
                      >
                        {tech}
                      </span>
                    ))}
                    {(proj.technologies || []).length > 2 && (
                      <span className="text-[9.5px] font-bold text-stone-500 dark:text-slate-400 shrink-0">
                        +{proj.technologies.length - 2}
                      </span>
                    )}
                  </div>

                  <span
                    className={`text-[9px] font-bold uppercase tracking-[0.16em] shrink-0 ${
                      isSelected ? pal.tagText : "text-stone-400 dark:text-slate-500"
                    }`}
                  >
                    {isSelected ? "Opened" : "View Details"}
                  </span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Mobile Horizontal Swipe Controls */}
        {projectsLength > 1 && (
          <div className="flex md:hidden items-center justify-center gap-3 pt-1 font-mono">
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
                  onClick={() => selectProject(idx, true, false)}
                  aria-label={`Select project ${p.title}`}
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

      {/* ── BOTTOM: CLASSIC EDITORIAL PROJECT SHEET (Shown Only When a Project Is Clicked) ── */}
      {activeProject && safeSelectedIndex !== null && (
      <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white/85 dark:bg-[#0d1017]/88 backdrop-blur-md shadow-[0_20px_50px_-24px_rgba(0,0,0,0.12)] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)] p-6 sm:p-8 space-y-6 transition-colors">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-black/10 dark:border-white/10">
          <div className="space-y-2 min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
              <span
                className={`px-2 py-0.5 rounded-full font-bold ${activePalette.tintBg} ${activePalette.tagText}`}
              >
                {activeProject.category}
              </span>
              {activeProject.liveUrl && (
                <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Live Deployment
                </span>
              )}
            </div>
            <h3 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold tracking-tight text-black dark:text-white leading-tight">
              {activeProject.title}
            </h3>
            <p className="text-xs sm:text-sm font-medium text-stone-600 dark:text-slate-300">
              {activeProject.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={activeProject.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black text-white dark:bg-white dark:text-black font-mono text-xs font-bold hover:opacity-90 transition-opacity"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>Repository</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {activeProject.liveUrl && (
              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 font-mono text-xs font-bold hover:bg-emerald-500/20 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Live</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}

            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close project details"
              title="Close details"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-black/15 dark:border-white/15 text-stone-600 dark:text-stone-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Two-Column Details Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-7 space-y-4">
            <div className="space-y-1.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-400">
                Architecture Overview
              </div>
              <p className="text-xs sm:text-[13.5px] leading-relaxed text-stone-700 dark:text-stone-300">
                {activeProject.description}
              </p>
            </div>

            {activeProject.features && activeProject.features.length > 0 && (
              <div className="space-y-2 pt-1">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-400">
                  Engineering Highlights
                </div>
                <ul className="space-y-1.5">
                  {activeProject.features.slice(0, 4).map((feat, fIdx) => (
                    <li
                      key={fIdx}
                      className="flex items-start gap-2 text-xs sm:text-[13px] text-stone-700 dark:text-stone-300"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-black/10 dark:lg:border-white/10 lg:pl-7 space-y-4">
            {activeProject.metrics && activeProject.metrics.length > 0 && (
              <div className="space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-400">
                  Key Benchmarks
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.metrics.map((metric, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-black/[0.035] dark:bg-white/[0.05] border border-black/10 dark:border-white/10 font-mono text-[11px] font-medium text-stone-800 dark:text-stone-200"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeProject.technologies && activeProject.technologies.length > 0 && (
              <div className="space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-400">
                  Tech Stack &amp; Tools
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 font-mono text-[11px] font-medium text-stone-700 dark:text-stone-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Clean Footer Switcher */}
        {projectsLength > 1 && (
          <div className="flex items-center justify-between gap-4 pt-4 border-t border-black/10 dark:border-white/10 font-mono">
            <span className="text-[11px] text-stone-500 dark:text-stone-400">
              {activeProject.category}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => selectProject((safeSelectedIndex - 1 + projectsLength) % projectsLength, true, false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-black/15 dark:border-white/15 text-[11px] font-medium text-stone-700 dark:text-stone-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3 h-3" /> Previous
              </button>
              <button
                type="button"
                onClick={() => selectProject((safeSelectedIndex + 1) % projectsLength, true, false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-black/15 dark:border-white/15 text-[11px] font-medium text-stone-700 dark:text-stone-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
              >
                Next <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}
      </div>
      )}
    </div>
  )
}
