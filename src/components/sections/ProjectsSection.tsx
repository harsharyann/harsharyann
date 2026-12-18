"use client"

import React, { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Project } from "@/data/portfolioData"
import { usePortfolio } from "@/context/PortfolioContext"
import { ArrowLeft, ArrowRight, FolderGit2 } from "lucide-react"
import { ProjectTicketCard } from "@/components/ProjectTicketCard"
import {
  contrastInk,
  hexToRgba,
  StockPreference,
  TicketBarcode,
  TicketFrameCard,
  useEffectiveStock,
} from "@/components/ui/ticket-plate"

export function ProjectsSection({ id = "projects" }: { id?: string }) {
  const { data: portfolio } = usePortfolio()
  const p = portfolio?.personal
  const projectsList: Project[] = (Array.isArray(portfolio?.projects)
    ? portfolio.projects
    : []
  ).filter((item) => item.isVisible !== false)

  const [activeCategory, setActiveCategory] = useState("All")
  const [deckIndex, setDeckIndex] = useState(0)

  // All display/theme settings are controlled strictly from the Admin Panel
  const viewMode: "deck" | "grid" = p?.projectsViewMode === "grid" ? "grid" : "deck"
  const stockPref: StockPreference = p?.projectsStock || "auto"
  const effectiveStock = useEffectiveStock(stockPref)
  const isCrimson = effectiveStock === "crimson"
  const sectionAccent = (p?.projectsAccentColor || p?.projectsChapterColor || "#6366f1").trim()
  const accentFg = contrastInk(sectionAccent)
  const editionLabel = p?.projectsEditionLabel ?? "PRESS EDITION · 02"
  const eyebrowNote = p?.projectsEyebrowNote ?? "ADMIT ONE · PROJECT LAB"
  const showBarcode = p?.projectsShowBarcode !== false
  const showSplats = p?.projectsShowSplats === true
  const tilt = typeof p?.projectsTilt === "number" ? p.projectsTilt : 3.5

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
      { label: "All", name: "ALL STUBS" },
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

  const goPrev = () => {
    if (filtered.length <= 1) return
    setDeckIndex((prev) => (prev - 1 + filtered.length) % filtered.length)
  }

  const goNext = () => {
    if (filtered.length <= 1) return
    setDeckIndex((prev) => (prev + 1) % filtered.length)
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
      {/* ── ENGRAVED PRESS MASTHEAD HEADER ── */}
      <div
        className="pb-6 border-b space-y-5"
        style={{
          borderColor: hexToRgba(sectionAccent, isCrimson ? 0.4 : 0.25),
        }}
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center gap-3 font-mono text-[10.5px] font-black uppercase tracking-[0.2em] flex-wrap">
              <span className="px-2 py-0.5" style={{ backgroundColor: sectionAccent, color: accentFg }}>
                {editionLabel}
              </span>
              <span className="text-[#151413]/60 dark:text-[#f4f0e8]/60">{eyebrowNote}</span>
            </div>

            <h2 className="relative inline-block text-3xl sm:text-5xl font-black uppercase tracking-[-0.025em] text-[#151413] dark:text-[#f4f0e8] font-hero-heading">
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-0 opacity-22 dark:opacity-42 translate-x-[2.5px] translate-y-[2px]"
                style={{ color: sectionAccent }}
              >
                {p?.projectsHeading || "Projects and Builds"}
              </span>
              <span className="relative">{p?.projectsHeading || "Projects and Builds"}</span>
            </h2>

            <p className="text-xs sm:text-sm font-mono text-stone-700 dark:text-stone-300 leading-relaxed">
              {p?.projectsSubtitle ||
                "End-to-end exploratory data analysis, foundational machine learning algorithms, and scientific Python tools engineered with clean code and mathematical rigor."}
            </p>
          </div>

          {showBarcode && (
            <div className="self-start lg:self-end flex flex-col items-start lg:items-end gap-2 shrink-0">
              <div className="w-[168px] text-[#151413] dark:text-[#f4f0e8]">
                <TicketBarcode
                  code={`PROJECTS-${projectsList.length}-${effectiveCategory}`}
                  width={168}
                  height={16}
                  accent={sectionAccent}
                  active={projectsList.length > 0}
                />
              </div>
              <div className="flex items-center gap-2.5 font-mono text-[10px] font-black uppercase tracking-[0.16em] text-[#151413]/70 dark:text-[#f4f0e8]/70">
                <span>{String(filtered.length).padStart(2, "0")} STUBS PRINTED</span>
              </div>
            </div>
          )}
        </div>

        {/* ── CLEAN VISITOR CATEGORY FILTERS (No editor/theme switches on public site) ── */}
        {projectsList.length > 0 && categories.length > 2 && (
          <div className="pt-2 flex flex-wrap items-center gap-1.5 font-mono text-[10.5px] uppercase">
            {categories.map((cat) => {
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
                  className={`px-3 py-1 border font-black tracking-[0.12em] transition-all duration-150 cursor-pointer inline-flex items-center gap-1.5 ${
                    isActive
                      ? "bg-[#151413] text-[#f6f2ea] border-[#151413] dark:text-[#0e0f15]"
                      : "bg-[#f6f2ea]/80 text-[#151413] border-[#151413]/25 hover:border-[#151413] dark:bg-[#0e0f15]/80 dark:text-[#f4f0e8]/80 dark:border-[#f4f0e8]/20 dark:hover:border-[#f4f0e8]/55"
                  }`}
                  style={
                    isActive
                      ? isCrimson
                        ? {
                            backgroundColor: sectionAccent,
                            borderColor: sectionAccent,
                            color: accentFg,
                            boxShadow: "2px 2px 0 rgba(244,240,232,0.8)",
                          }
                        : {
                            boxShadow: `2px 2px 0 ${sectionAccent}`,
                          }
                      : undefined
                  }
                >
                  <span>{cat.name}</span>
                  <span className="opacity-70">[{count}]</span>
                </button>
              )
            })}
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
            className="w-12 h-12 flex items-center justify-center border"
            style={{
              borderColor: sectionAccent,
              backgroundColor: hexToRgba(sectionAccent, 0.1),
            }}
          >
            <FolderGit2 className="w-6 h-6" style={{ color: sectionAccent }} />
          </div>
          <div className="space-y-1.5 max-w-md">
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.22em]" style={{ color: sectionAccent }}>
              STUB Nº 000 · UNPRINTED PROOF
            </p>
            <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight">
              No Projects Published Yet
            </h3>
            <p className="text-xs font-mono opacity-70 leading-relaxed">
              Projects added through the Socius Admin Console will be engraved and issued here as numbered die-cut tickets automatically.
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
          aria-label="Project ticket deck"
          className="space-y-5 outline-none focus-visible:ring-1 focus-visible:ring-indigo-500/40"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${currentProject.id}-${effectiveStock}-${sectionAccent}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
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
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setDeckIndex(idx)}
                      aria-label={`View project ${idx + 1}: ${proj.title}`}
                      className={`px-2.5 py-1 font-mono text-[10.5px] font-black uppercase tracking-[0.12em] border transition-all cursor-pointer ${
                        active
                          ? ""
                          : "border-[#151413]/25 text-[#151413]/65 hover:border-[#151413] hover:text-[#151413] dark:border-[#f4f0e8]/20 dark:text-[#f4f0e8]/65 dark:hover:border-[#f4f0e8]/60 dark:hover:text-[#f4f0e8]"
                      }`}
                      style={
                        active
                          ? { backgroundColor: sectionAccent, borderColor: sectionAccent, color: accentFg }
                          : undefined
                      }
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </button>
                  )
                })}
                <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#151413]/55 dark:text-[#f4f0e8]/55 hidden md:inline truncate max-w-[260px]">
                  {currentProject.title}
                </span>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous project ticket"
                  className="px-3 py-1.5 border border-[#151413]/30 dark:border-[#f4f0e8]/25 bg-[#f6f2ea]/85 dark:bg-[#0e0f15]/85 text-[#151413] dark:text-[#f4f0e8] hover:bg-[#151413] hover:text-[#f6f2ea] dark:hover:bg-[#f4f0e8] dark:hover:text-[#0e0f15] font-mono text-[10.5px] font-black uppercase tracking-[0.12em] inline-flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next project ticket"
                  className="px-3 py-1.5 border border-[#151413]/30 dark:border-[#f4f0e8]/25 bg-[#f6f2ea]/85 dark:bg-[#0e0f15]/85 text-[#151413] dark:text-[#f4f0e8] hover:bg-[#151413] hover:text-[#f6f2ea] dark:hover:bg-[#f4f0e8] dark:hover:text-[#0e0f15] font-mono text-[10.5px] font-black uppercase tracking-[0.12em] inline-flex items-center gap-1.5 transition-all cursor-pointer"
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
