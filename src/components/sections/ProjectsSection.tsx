"use client"

import React, { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Project } from "@/data/portfolioData"
import { usePortfolio } from "@/context/PortfolioContext"
import {
  ArrowLeft,
  ArrowRight,
  FolderGit2,
  LayoutGrid,
  Ticket,
} from "lucide-react"
import { ProjectTicketCard } from "@/components/ProjectTicketCard"
import {
  StockPreference,
  StockSwitch,
  TicketBarcode,
  TicketFrameCard,
  useEffectiveStock,
} from "@/components/ui/ticket-plate"

export function ProjectsSection({ id = "projects" }: { id?: string }) {
  const { data: portfolio } = usePortfolio()
  const projectsList: Project[] = (Array.isArray(portfolio?.projects)
    ? portfolio.projects
    : []
  ).filter((p) => p.isVisible !== false)

  const [activeCategory, setActiveCategory] = useState("All")
  const [viewMode, setViewMode] = useState<"deck" | "grid">("deck")
  const [stockPref, setStockPref] = useState<StockPreference>("auto")
  const [deckIndex, setDeckIndex] = useState(0)

  const effectiveStock = useEffectiveStock(stockPref)
  const isCrimson = effectiveStock === "crimson"

  const dynamicCategoryNames = React.useMemo(() => {
    const fromProjects = Array.from(
      new Set((projectsList || []).map((p) => p.category?.trim())),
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
      : projectsList.filter((p) => p.category === effectiveCategory)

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
      <div className="pb-6 border-b border-black/25 dark:border-[#d9241c]/45 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center gap-3 font-mono text-[10.5px] font-black uppercase tracking-[0.2em]">
              <span className="px-2 py-0.5 bg-[#d9241c] text-[#f5f1ea]">
                PRESS EDITION · 02
              </span>
              <span className="text-[#161412]/60 dark:text-[#f1eee8]/60">
                ADMIT ONE · PROJECT LAB
              </span>
            </div>

            <h2 className="relative inline-block text-3xl sm:text-5xl font-black uppercase tracking-[-0.025em] text-[#161412] dark:text-[#f1eee8] font-hero-heading">
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-0 text-[#d9241c] opacity-25 dark:opacity-45 translate-x-[2.5px] translate-y-[2px]"
              >
                {portfolio.personal.projectsHeading || "Projects and Builds"}
              </span>
              <span className="relative">
                {portfolio.personal.projectsHeading || "Projects and Builds"}
              </span>
            </h2>

            <p className="text-xs sm:text-sm font-mono text-stone-700 dark:text-stone-300 leading-relaxed">
              {portfolio.personal.projectsSubtitle ||
                "End-to-end exploratory data analysis, foundational machine learning algorithms, and scientific Python tools engineered with clean code and mathematical rigor."}
            </p>
          </div>

          {/* Right Specimen Barcode Stamp */}
          <div className="self-start lg:self-end flex flex-col items-start lg:items-end gap-2 shrink-0">
            <div className="w-[168px] text-[#161412] dark:text-[#f1eee8]">
              <TicketBarcode
                code={`PROJECTS-${projectsList.length}-${effectiveCategory}`}
                width={168}
                height={16}
                accent="#d9241c"
                active={projectsList.length > 0}
              />
            </div>
            <div className="flex items-center gap-3 font-mono text-[10px] font-black uppercase tracking-[0.16em] text-[#161412]/70 dark:text-[#f1eee8]/70">
              <span>{String(filtered.length).padStart(2, "0")} STUBS PRINTED</span>
              <span className="text-[#d9241c]">●</span>
              <span>{effectiveStock.toUpperCase()}</span>
            </div>
          </div>
        </div>

        {/* ── CONTROLS: CATEGORY STAMPS, VIEW MODE & PLATE STOCK ── */}
        <div className="pt-2 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {projectsList.length > 0 ? (
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10.5px] uppercase">
              {categories.map((cat) => {
                const count =
                  cat.label === "All"
                    ? projectsList.length
                    : projectsList.filter((p) => p.category === cat.label).length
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
                        ? "bg-[#161412] text-[#ece9e3] border-[#161412] dark:bg-[#d9241c] dark:text-[#f5f1ea] dark:border-[#d9241c] shadow-[2px_2px_0_#d9241c] dark:shadow-[2px_2px_0_rgba(241,238,232,0.85)]"
                        : "bg-[#ece9e3]/75 text-[#161412] border-[#161412]/30 hover:border-[#161412] dark:bg-[#140e0e]/75 dark:text-[#f1eee8]/80 dark:border-[#f1eee8]/20 dark:hover:border-[#d9241c]"
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className="opacity-70">[{count}]</span>
                  </button>
                )
              })}
            </div>
          ) : (
            <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#161412]/55 dark:text-[#f1eee8]/55">
              SPECIMEN PROOF · AWAITING ENTRIES
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
            <StockSwitch value={stockPref} onChange={setStockPref} />

            {projectsList.length > 0 && (
              <div className="inline-flex items-center p-0.5 border border-[#161412]/30 dark:border-[#d9241c]/45 bg-[#ece9e3]/90 dark:bg-[#140e0e]/90 shadow-[2px_2px_0_rgba(22,20,18,0.18)] dark:shadow-[2px_2px_0_rgba(217,36,28,0.3)]">
                <button
                  type="button"
                  onClick={() => setViewMode("deck")}
                  className={`px-2.5 py-1 text-[10px] font-mono font-black uppercase tracking-[0.12em] flex items-center gap-1.5 transition-all cursor-pointer ${
                    viewMode === "deck"
                      ? "bg-[#161412] text-[#ece9e3] dark:bg-[#d9241c] dark:text-[#f5f1ea]"
                      : "text-[#161412]/70 dark:text-[#f1eee8]/65 hover:text-[#161412] dark:hover:text-[#f1eee8]"
                  }`}
                >
                  <Ticket className="w-3 h-3" />
                  <span>Ticket Deck</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={`px-2.5 py-1 text-[10px] font-mono font-black uppercase tracking-[0.12em] flex items-center gap-1.5 transition-all cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-[#161412] text-[#ece9e3] dark:bg-[#d9241c] dark:text-[#f5f1ea]"
                      : "text-[#161412]/70 dark:text-[#f1eee8]/65 hover:text-[#161412] dark:hover:text-[#f1eee8]"
                  }`}
                >
                  <LayoutGrid className="w-3 h-3" />
                  <span>Press Grid</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── SHOWCASE: EMPTY PROOF / TICKET DECK / PRESS GRID ── */}
      {projectsList.length === 0 ? (
        <TicketFrameCard
          variant={effectiveStock}
          seedKey="projects-empty-proof"
          cornerRadius={28}
          plateMask="left"
          splats={isCrimson ? 0 : 3}
          tilt={2.5}
          contentClassName="px-6 py-14 sm:py-16 flex flex-col items-center text-center gap-4"
        >
          <div className="w-12 h-12 flex items-center justify-center border border-[#d9241c] bg-[#d9241c]/10">
            <FolderGit2 className="w-6 h-6 text-[#d9241c]" />
          </div>
          <div className="space-y-1.5 max-w-md">
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.22em] text-[#d9241c]">
              STUB Nº 000 · UNPRINTED PROOF
            </p>
            <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight">
              No Projects Published Yet
            </h3>
            <p className="text-xs font-mono opacity-70 leading-relaxed">
              Projects added through the Socius Admin Console will be engraved and issued here as numbered die-cut tickets automatically.
            </p>
          </div>
          <div className="w-36 opacity-75">
            <TicketBarcode code="NO-PROJECTS-YET" width={144} height={12} accent="#d9241c" />
          </div>
        </TicketFrameCard>
      ) : viewMode === "deck" && currentProject ? (
        <div
          tabIndex={0}
          onKeyDown={handleDeckKeyDown}
          aria-label="Project ticket deck"
          className="space-y-5 outline-none focus-visible:ring-1 focus-visible:ring-[#d9241c]/50"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${currentProject.id}-${effectiveStock}`}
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
              />
            </motion.div>
          </AnimatePresence>

          {/* Deck Pagination & Numbered Stub Selector */}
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
                          ? "bg-[#d9241c] text-[#f5f1ea] border-[#d9241c]"
                          : isCrimson
                            ? "border-[#f1eee8]/20 text-[#f1eee8]/65 hover:border-[#d9241c] hover:text-[#f1eee8]"
                            : "border-[#161412]/25 text-[#161412]/65 hover:border-[#161412] hover:text-[#161412]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </button>
                  )
                })}
                <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#161412]/55 dark:text-[#f1eee8]/55 hidden md:inline">
                  {currentProject.title}
                </span>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous project ticket"
                  className="px-3 py-1.5 border border-[#161412]/35 dark:border-[#f1eee8]/25 bg-[#ece9e3]/80 dark:bg-[#140e0e]/80 text-[#161412] dark:text-[#f1eee8] hover:bg-[#161412] hover:text-[#ece9e3] dark:hover:bg-[#d9241c] dark:hover:border-[#d9241c] font-mono text-[10.5px] font-black uppercase tracking-[0.12em] inline-flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next project ticket"
                  className="px-3 py-1.5 border border-[#161412]/35 dark:border-[#f1eee8]/25 bg-[#ece9e3]/80 dark:bg-[#140e0e]/80 text-[#161412] dark:text-[#f1eee8] hover:bg-[#161412] hover:text-[#ece9e3] dark:hover:bg-[#d9241c] dark:hover:border-[#d9241c] font-mono text-[10.5px] font-black uppercase tracking-[0.12em] inline-flex items-center gap-1.5 transition-all cursor-pointer"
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
            />
          ))}
        </div>
      )}
    </section>
  )
}
