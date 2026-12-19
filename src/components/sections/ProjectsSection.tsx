"use client"

import React, { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Project } from "@/data/portfolioData"
import { usePortfolio } from "@/context/PortfolioContext"
import { ArrowLeft, ArrowRight, FolderGit2, LayoutGrid, Ticket } from "lucide-react"
import { ProjectTicketCard } from "@/components/ProjectTicketCard"
import { SketchAccentUnderline, SketchSectionTitle } from "@/components/SketchSectionTitle"
import {
  contrastInk,
  resolveTicketAccent,
  TicketBarcode,
  TicketFrameCard,
  useEffectiveStock,
} from "@/components/ui/ticket-plate"

/** Hand-drawn Computer & Code Doodle matching the portfolio's sketchbook theme */
function ProjectHeaderDoodle({ accent = "#6366f1" }: { accent?: string }) {
  return (
    <div className="relative inline-flex items-center shrink-0" aria-hidden="true">
      <svg
        viewBox="0 0 120 105"
        className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-[2.5px_2.5px_0_rgba(0,0,0,0.16)] overflow-visible animate-doodle-float"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Floating sketchbook sparkles, bolt & dots */}
        <path d="M 16 18 L 18 11 L 20 18 L 27 20 L 20 22 L 18 29 L 16 22 L 9 20 Z" fill={accent} stroke="none" />
        <path d="M 60 6 L 55 15 L 61 15 L 57 24" stroke="#f59e0b" strokeWidth="2.4" />
        <circle cx="96" cy="14" r="3.8" fill="#06b6d4" stroke="#000000" className="dark:stroke-white" strokeWidth="1.5" />
        <path d="M 103 30 Q 108 26 113 30" stroke="#ec4899" strokeWidth="2.4" />
        <circle cx="11" cy="48" r="2.6" fill="#10b981" stroke="none" />

        {/* Outer Monitor Frame */}
        <rect
          x="18"
          y="26"
          width="84"
          height="54"
          rx="8"
          fill="#ffffff"
          stroke="#000000"
          className="dark:fill-stone-900 dark:stroke-white"
          strokeWidth="2.8"
        />

        {/* Window Dots */}
        <circle cx="27" cy="33" r="1.8" fill="#f43f5e" stroke="none" />
        <circle cx="33" cy="33" r="1.8" fill="#6366f1" stroke="none" />
        <circle cx="39" cy="33" r="1.8" fill="#10b981" stroke="none" />

        {/* Screen Surface */}
        <rect
          x="24"
          y="38"
          width="72"
          height="36"
          rx="4"
          fill="#eef2ff"
          stroke={accent}
          className="dark:fill-indigo-950/75"
          strokeWidth="2"
        />

        {/* Code Brackets & Lines */}
        <path d="M 35 49 L 30 55 L 35 61" stroke={accent} className="dark:stroke-cyan-300" strokeWidth="2.3" />
        <path d="M 46 49 L 51 55 L 46 61" stroke={accent} className="dark:stroke-cyan-300" strokeWidth="2.3" />
        <line x1="43" y1="48" x2="38" y2="62" stroke="#ec4899" strokeWidth="2.2" />
        <line x1="58" y1="48" x2="86" y2="48" stroke="#6366f1" strokeWidth="2.5" />
        <line x1="58" y1="55" x2="80" y2="55" stroke="#10b981" strokeWidth="2.5" />
        <line x1="58" y1="62" x2="73" y2="62" stroke="#a855f7" strokeWidth="2.5" />

        {/* Stand & Keyboard Base */}
        <path d="M 52 80 L 49 90 M 68 80 L 71 90" stroke="#000000" className="dark:stroke-white" strokeWidth="2.6" />
        <rect
          x="29"
          y="90"
          width="62"
          height="8"
          rx="4"
          fill="#c7d2fe"
          stroke="#000000"
          className="dark:fill-indigo-800 dark:stroke-white"
          strokeWidth="2.4"
        />
        <line x1="40" y1="94" x2="50" y2="94" stroke="#312e81" className="dark:stroke-indigo-200" strokeWidth="1.6" />
        <line x1="55" y1="94" x2="67" y2="94" stroke="#312e81" className="dark:stroke-indigo-200" strokeWidth="1.6" />
        <line x1="72" y1="94" x2="80" y2="94" stroke="#312e81" className="dark:stroke-indigo-200" strokeWidth="1.6" />
      </svg>

      <div
        className="hidden sm:block ml-2 px-3 py-1.5 bg-indigo-100 dark:bg-stone-800 border-2 border-black dark:border-white rounded-xl shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#fff] text-xs font-bold rotate-[2deg] animate-doodle-float-reverse transition-all duration-300 hover:rotate-0 hover:scale-105 cursor-default"
        style={{ fontFamily: "'Patrick Hand', cursive" }}
      >
        <span className="text-indigo-950 dark:text-indigo-200 text-sm inline-flex items-center gap-1.5">
          <span>algorithms in code</span>
          <span className="animate-spark-glow">💻</span>
        </span>
      </div>
    </div>
  )
}

export function ProjectsSection({ id = "projects" }: { id?: string }) {
  const { data: portfolio } = usePortfolio()
  const p = portfolio?.personal
  const projectsList: Project[] = (Array.isArray(portfolio?.projects)
    ? portfolio.projects
    : []
  ).filter((item) => item.isVisible !== false)

  const [activeCategory, setActiveCategory] = useState("All")
  const [deckIndex, setDeckIndex] = useState(0)
  const [viewOverride, setViewOverride] = useState<"auto" | "deck" | "grid">("auto")

  // Default view mode comes from Admin; visitors can toggle Single Deck vs All Grid anytime
  const defaultViewMode: "deck" | "grid" = p?.projectsViewMode === "grid" ? "grid" : "deck"
  const viewMode: "deck" | "grid" = viewOverride === "auto" ? defaultViewMode : viewOverride
  const effectiveStock = useEffectiveStock("auto")
  const isCrimson = effectiveStock === "crimson"
  const sectionAccent = (p?.projectsChapterColor || "#6366f1").trim()
  const accentFg = contrastInk(sectionAccent)
  const showBarcode = true
  const showSplats = false
  const tilt = 3

  const dynamicCategoryNames = React.useMemo(() => {
    const fromProjects = Array.from(
      new Set((projectsList || []).map((item) => item.category?.trim())),
    ).filter(Boolean) as string[]
    return fromProjects
  }, [projectsList])

  const effectiveCategory =
    activeCategory === "All" || dynamicCategoryNames.includes(activeCategory)
      ? activeCategory
      : "All"

  const categories = React.useMemo(() => {
    return [
      { label: "All", name: "ALL PROJECTS" },
      ...dynamicCategoryNames.map((name) => ({
        label: name,
        name: name.toUpperCase(),
      })),
    ]
  }, [dynamicCategoryNames])

  const filtered =
    effectiveCategory === "All"
      ? projectsList
      : projectsList.filter((item) => item.category === effectiveCategory)

  const safeIdx = filtered.length > 0 ? Math.min(deckIndex, filtered.length - 1) : 0
  const currentProject = filtered[safeIdx]

  const touchStartRef = React.useRef<{ x: number; y: number } | null>(null)
  const [swipeDir, setSwipeDir] = useState<1 | -1>(1)

  const goPrev = () => {
    if (filtered.length <= 1) return
    setSwipeDir(-1)
    setDeckIndex((prev) => (prev - 1 + filtered.length) % filtered.length)
  }

  const goNext = () => {
    if (filtered.length <= 1) return
    setSwipeDir(1)
    setDeckIndex((prev) => (prev + 1) % filtered.length)
  }

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (filtered.length <= 1 || e.touches.length !== 1) return
    const t = e.touches[0]
    touchStartRef.current = { x: t.clientX, y: t.clientY }
  }

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current
    touchStartRef.current = null
    if (!start || filtered.length <= 1 || e.changedTouches.length !== 1) return
    const t = e.changedTouches[0]
    const dx = t.clientX - start.x
    const dy = t.clientY - start.y
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext()
      else goPrev()
    }
  }

  const handleDeckKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") goPrev()
    else if (e.key === "ArrowRight") goNext()
  }

  return (
    <section
      id={id}
      className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl xl:max-w-7xl mx-auto space-y-8 sm:space-y-10 scroll-mt-14"
    >
      {/* ── SKETCHBOOK HEADER WITH HAND-DRAWN WAVY UNDERLINE ── */}
      <div className="pb-6 border-b-2 border-dashed border-black/25 dark:border-white/20 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <SketchSectionTitle
              text={p?.projectsHeading || "Projects and Builds"}
              accent={sectionAccent}
              fallbackAccent="#6366f1"
              className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-black dark:text-white font-hero-heading inline-flex items-center gap-2.5 flex-wrap"
            />

            <SketchAccentUnderline accent={sectionAccent} fallbackAccent="#6366f1" />

            <p className="text-xs sm:text-sm font-mono text-stone-700 dark:text-stone-300 leading-relaxed">
              {p?.projectsSubtitle ||
                "End-to-end exploratory data analysis, foundational machine learning algorithms, and scientific Python tools engineered with clean code and mathematical rigor."}
            </p>
          </div>

          <div className="hidden lg:block self-start lg:self-end">
            <ProjectHeaderDoodle accent={sectionAccent} />
          </div>
        </div>

        {/* ── CLEAN NEO-BRUTALIST FILTER PILLS + VIEW ALL / DECK SWITCHER ── */}
        {projectsList.length > 0 && (categories.length > 2 || filtered.length > 1) && (
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase">
            <div className="flex flex-wrap items-center gap-2">
              {categories.length > 2 &&
                categories.map((cat) => {
                  const count =
                    cat.label === "All"
                      ? projectsList.length
                      : projectsList.filter((item) => item.category === cat.label).length
                  const isActive = effectiveCategory === cat.label

                  return (
                    <button
                      key={cat.label}
                      type="button"
                      onClick={() => {
                        setActiveCategory(cat.label)
                        setDeckIndex(0)
                      }}
                      className={`px-3.5 py-1 rounded-full border-2 border-black dark:border-white font-black tracking-wider transition-all duration-150 cursor-pointer inline-flex items-center gap-1.5 ${
                        isActive
                          ? "-translate-y-[1px]"
                          : "bg-white text-black dark:bg-[#11121c] dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_rgba(255,255,255,0.4)]"
                      }`}
                      style={
                        isActive
                          ? {
                              backgroundColor: sectionAccent,
                              color: accentFg,
                              boxShadow: isCrimson ? "2.5px 2.5px 0 #fff" : "2.5px 2.5px 0 #000",
                            }
                          : undefined
                      }
                    >
                      <span>{cat.name}</span>
                      <span className="text-[10px] opacity-80 font-bold">({count})</span>
                    </button>
                  )
                })}
            </div>

            {filtered.length > 1 && (
              <div className="flex items-center gap-2 ml-auto">
                {viewMode === "deck" && (
                  <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full border-2 border-black dark:border-white bg-white dark:bg-[#11121c] shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_rgba(255,255,255,0.4)]">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous project"
                      className="p-1 rounded-full hover:bg-black/8 dark:hover:bg-white/10 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-1.5 font-mono text-[10.5px] font-black tabular-nums">
                      {String(safeIdx + 1).padStart(2, "0")}/{String(filtered.length).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next project"
                      className="p-1 rounded-full hover:bg-black/8 dark:hover:bg-white/10 cursor-pointer"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setViewOverride(viewMode === "grid" ? "deck" : "grid")}
                  className="px-3.5 py-1.5 rounded-full border-2 border-black dark:border-white font-mono text-[10.5px] font-black uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition-all hover:-translate-y-0.5"
                  style={
                    viewMode === "grid"
                      ? {
                          backgroundColor: sectionAccent,
                          color: accentFg,
                          boxShadow: isCrimson ? "2px 2px 0 #fff" : "2px 2px 0 #000",
                        }
                      : {
                          backgroundColor: "var(--surface)",
                          color: "var(--foreground)",
                          boxShadow: isCrimson ? "2px 2px 0 #fff" : "2px 2px 0 #000",
                        }
                  }
                >
                  {viewMode === "grid" ? <Ticket className="w-3.5 h-3.5" /> : <LayoutGrid className="w-3.5 h-3.5" />}
                  <span>{viewMode === "grid" ? "Single View" : `View All (${filtered.length})`}</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── SHOWCASE: EMPTY PROOF / TICKET DECK / PRESS GRID ── */}
      {projectsList.length === 0 ? (
        <TicketFrameCard
          variant={effectiveStock}
          seedKey="projects-empty-proof"
          accent={sectionAccent}
          cornerRadius={28}
          plateMask="left"
          splats={showSplats ? 2 : 0}
          tilt={Math.min(tilt, 2.5)}
          contentClassName="px-6 py-14 sm:py-16 flex flex-col items-center text-center gap-4"
        >
          <div
            className="w-12 h-12 flex items-center justify-center border-2 border-black dark:border-white rounded-xl"
            style={{ backgroundColor: sectionAccent, color: accentFg }}
          >
            <FolderGit2 className="w-6 h-6" />
          </div>
          <div className="space-y-1.5 max-w-md">
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.22em]" style={{ color: sectionAccent }}>
              PROJECT Nº 000 · UNPRINTED PROOF
            </p>
            <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight">
              No Projects Published Yet
            </h3>
            <p className="text-xs font-mono opacity-70 leading-relaxed">
              No projects are currently listed here. New engineering builds and case studies will be published soon.
            </p>
          </div>
          {showBarcode && (
            <div className="w-36 opacity-75">
              <TicketBarcode code="NO-PROJECTS-YET" width={144} height={12} accent={sectionAccent} />
            </div>
          )}
        </TicketFrameCard>
      ) : viewMode === "deck" && currentProject ? (
        <div
          tabIndex={0}
          onKeyDown={handleDeckKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          aria-label="Project ticket deck"
          className="space-y-5 touch-pan-y outline-none focus-visible:ring-1 focus-visible:ring-indigo-500/40"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${currentProject.id}-${effectiveStock}-${sectionAccent}`}
              initial={{ opacity: 0, x: swipeDir * 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -swipeDir * 28 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectTicketCard
                project={currentProject}
                index={safeIdx}
                total={filtered.length}
                variant={effectiveStock}
                layout="featured"
                sectionAccent={sectionAccent}
                showBarcode={showBarcode}
                showSplats={showSplats}
                tilt={tilt}
              />
            </motion.div>
          </AnimatePresence>

          {filtered.length > 1 && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                {filtered.map((proj, idx) => {
                  const active = idx === safeIdx
                  const projAccent = resolveTicketAccent(proj.category, proj.color, effectiveStock, idx, sectionAccent)
                  const projFg = contrastInk(projAccent)
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setDeckIndex(idx)}
                      aria-label={`View project ${idx + 1}: ${proj.title}`}
                      className={`px-3 py-1 rounded-full font-mono text-[11px] font-black uppercase border-2 border-black dark:border-white transition-all cursor-pointer ${
                        active
                          ? ""
                          : "bg-white text-black dark:bg-[#11121c] dark:text-stone-300 shadow-[1.5px_1.5px_0_#000] dark:shadow-[1.5px_1.5px_0_rgba(255,255,255,0.4)] hover:-translate-y-0.5"
                      }`}
                      style={
                        active
                          ? {
                              backgroundColor: projAccent,
                              color: projFg,
                              boxShadow: isCrimson ? "2px 2px 0 #fff" : "2px 2px 0 #000",
                            }
                          : undefined
                      }
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </button>
                  )
                })}
                <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.1em] text-stone-500 dark:text-stone-400 hidden md:inline truncate max-w-[260px]">
                  {currentProject.title}
                </span>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous project ticket"
                  className="px-3.5 py-1.5 rounded-full border-2 border-black dark:border-white bg-white dark:bg-[#11121c] text-black dark:text-white shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_rgba(255,255,255,0.5)] hover:-translate-y-0.5 active:translate-y-0 font-mono text-[10.5px] font-black uppercase inline-flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next project ticket"
                  className="px-3.5 py-1.5 rounded-full border-2 border-black dark:border-white bg-white dark:bg-[#11121c] text-black dark:text-white shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_rgba(255,255,255,0.5)] hover:-translate-y-0.5 active:translate-y-0 font-mono text-[10.5px] font-black uppercase inline-flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {filtered.map((proj, idx) => (
            <ProjectTicketCard
              key={proj.id}
              project={proj}
              index={idx}
              total={filtered.length}
              variant={effectiveStock}
              layout="grid"
              sectionAccent={sectionAccent}
              showBarcode={showBarcode}
              showSplats={showSplats}
              tilt={tilt}
            />
          ))}
        </div>
      )}
    </section>
  )
}
