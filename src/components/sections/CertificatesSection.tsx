"use client"

import React, { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Certificate, LaurelItem } from "@/data/portfolioData"
import { usePortfolio } from "@/context/PortfolioContext"
import { ArrowLeft, ArrowRight, Award, LayoutGrid, Ticket, Trophy } from "lucide-react"
import {
  CertificateLightboxModal,
  CertificateTicketCard,
  getLaurelTypeMeta,
} from "@/components/CertificateTicketCard"
import { LaurelHonorCard } from "@/components/LaurelHonorCard"
import { SketchAccentUnderline, SketchSectionTitle } from "@/components/SketchSectionTitle"
import {
  contrastInk,
  resolveTicketAccent,
  TicketFrameCard,
  useEffectiveStock,
} from "@/components/ui/ticket-plate"

/** Hand-drawn Laurel Medal Doodle matching the portfolio's sketchbook theme */
function CertificateHeaderDoodle() {
  return (
    <div className="relative inline-flex items-center shrink-0" aria-hidden="true">
      <svg
        viewBox="0 0 100 110"
        className="w-16 h-20 sm:w-20 sm:h-24 drop-shadow-[2px_2px_0_rgba(0,0,0,0.16)] overflow-visible animate-doodle-float"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 38 12 L 20 60 L 34 54 L 46 64 L 42 20 Z" fill="#f43f5e" stroke="#000000" className="dark:stroke-white" strokeWidth="2.2" />
        <path d="M 62 12 L 80 60 L 66 54 L 54 64 L 58 20 Z" fill="#3b82f6" stroke="#000000" className="dark:stroke-white" strokeWidth="2.2" />
        <circle cx="50" cy="58" r="24" fill="#fbbf24" stroke="#000000" className="dark:stroke-white" strokeWidth="2.6" />
        <circle cx="50" cy="58" r="18" fill="#fef08a" stroke="#d97706" strokeWidth="1.6" strokeDasharray="3 2" />
        <path
          d="M 50 46 L 53 54 L 61 54 L 55 59 L 57 67 L 50 62 L 43 67 L 45 59 L 39 54 L 47 54 Z"
          fill="#d97706"
          stroke="none"
        />
        <path d="M 78 40 L 82 44 M 82 40 L 78 44" stroke="#f59e0b" strokeWidth="2" />
        <path d="M 18 36 L 22 40 M 22 36 L 18 40" stroke="#10b981" strokeWidth="2" />
      </svg>

      <div
        className="hidden sm:block ml-2 px-3 py-1.5 bg-amber-100 dark:bg-stone-800 border-2 border-black dark:border-white rounded-xl shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#fff] text-xs font-bold rotate-[2deg] animate-doodle-float-reverse transition-all duration-300 hover:rotate-0 hover:scale-105 cursor-default"
        style={{ fontFamily: "'Patrick Hand', cursive" }}
      >
        <span className="text-amber-950 dark:text-amber-200 text-sm inline-flex items-center gap-1.5">
          <span>proof of craft</span>
          <span className="animate-spark-glow">🏅</span>
        </span>
      </div>
    </div>
  )
}

export function CertificatesSection({ id = "certificates" }: { id?: string }) {
  const { data: portfolio } = usePortfolio()
  const p = portfolio?.personal
  const certsList: Certificate[] = (Array.isArray(portfolio?.certificates)
    ? portfolio.certificates
    : []
  ).filter((c) => c.isVisible !== false)

  const [activeCategory, setActiveCategory] = useState("All")
  const [vaultIndex, setVaultIndex] = useState(0)
  const [viewOverride, setViewOverride] = useState<"auto" | "vault" | "grid">("auto")
  const [inspected, setInspected] = useState<{ cert: Certificate; index: number } | null>(null)

  const [activeLaurelType, setActiveLaurelType] = useState<string>("all")
  const [expandedLaurels, setExpandedLaurels] = useState<Record<string, boolean>>({})
  const [activeLaurelMobileIdx, setActiveLaurelMobileIdx] = useState(0)
  const laurelTrackRef = React.useRef<HTMLDivElement | null>(null)

  // Default view mode comes from Admin; visitors can toggle Single Vault vs All Grid anytime
  const defaultViewMode: "vault" | "grid" = p?.certificatesViewMode === "grid" ? "grid" : "vault"
  const viewMode: "vault" | "grid" = viewOverride === "auto" ? defaultViewMode : viewOverride
  const effectiveStock = useEffectiveStock("auto")
  const isCrimson = effectiveStock === "crimson"
  const sectionAccent = (p?.certificatesChapterColor || "#10b981").trim()
  const accentFg = contrastInk(sectionAccent)
  const showBarcode = true
  const showSplats = false
  const tilt = 3

  const showLaurelsSection = p?.showLaurelsSection !== false
  const rawLaurelItems: LaurelItem[] = Array.isArray(portfolio?.laurelItems)
    ? portfolio.laurelItems
    : []
  const visibleLaurels = rawLaurelItems.filter((item) => item.isVisible !== false)

  const uniqueLaurelTypes = React.useMemo(() => {
    return Array.from(
      new Set(visibleLaurels.map((item) => (item.type || "award").toLowerCase().trim())),
    ).filter(Boolean)
  }, [visibleLaurels])

  const filteredLaurels =
    activeLaurelType === "all"
      ? visibleLaurels
      : visibleLaurels.filter(
          (item) => (item.type || "award").toLowerCase().trim() === activeLaurelType.toLowerCase().trim(),
        )

  const dynamicCategoryNames = React.useMemo(() => {
    const fromCerts = Array.from(
      new Set((certsList || []).map((c) => c.category?.trim())),
    ).filter(Boolean) as string[]
    return fromCerts
  }, [certsList])

  const effectiveCategory =
    activeCategory === "All" || dynamicCategoryNames.includes(activeCategory)
      ? activeCategory
      : "All"

  const categories = React.useMemo(() => {
    return [
      { label: "All", name: "ALL CREDENTIALS" },
      ...dynamicCategoryNames.map((name) => ({
        label: name,
        name: name.toUpperCase(),
      })),
    ]
  }, [dynamicCategoryNames])

  const filtered =
    effectiveCategory === "All"
      ? certsList
      : certsList.filter((c) => c.category === effectiveCategory)

  const safeIdx = filtered.length > 0 ? Math.min(vaultIndex, filtered.length - 1) : 0
  const currentCert = filtered[safeIdx]

  const touchStartRef = React.useRef<{ x: number; y: number } | null>(null)
  const [swipeDir, setSwipeDir] = useState<1 | -1>(1)

  const goPrev = () => {
    if (filtered.length <= 1) return
    setSwipeDir(-1)
    setVaultIndex((prev) => (prev - 1 + filtered.length) % filtered.length)
  }

  const goNext = () => {
    if (filtered.length <= 1) return
    setSwipeDir(1)
    setVaultIndex((prev) => (prev + 1) % filtered.length)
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

  const handleVaultKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") goPrev()
    else if (e.key === "ArrowRight") goNext()
  }

  return (
    <section
      id={id}
      className="overflow-x-clip py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl xl:max-w-7xl mx-auto space-y-10 sm:space-y-12 scroll-mt-14"
    >
      {/* ── SKETCHBOOK HEADER WITH HAND-DRAWN WAVY UNDERLINE ── */}
      <div className="pb-6 border-b-2 border-dashed border-black/25 dark:border-white/20 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <SketchSectionTitle
              text={p?.certificatesHeading || "Certifications and Laurels"}
              accent={sectionAccent}
              fallbackAccent="#10b981"
              className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-black dark:text-white font-hero-heading inline-flex items-center gap-2.5 flex-wrap"
            />

            <SketchAccentUnderline accent={sectionAccent} fallbackAccent="#10b981" />

            <p className="text-xs sm:text-sm font-mono text-stone-700 dark:text-stone-300 leading-relaxed">
              {p?.certificatesSubtitle ||
                "Verified academic achievements, hackathon laurels, and institutional recognitions issued as numbered archival ticket cards."}
            </p>
          </div>

          <div className="hidden lg:block self-start lg:self-end">
            <CertificateHeaderDoodle />
          </div>
        </div>

        {/* ── CLEAN NEO-BRUTALIST FILTER PILLS + VIEW ALL / VAULT SWITCHER ── */}
        {certsList.length > 0 && (categories.length > 2 || filtered.length > 1) && (
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase">
            <div className="flex flex-wrap items-center gap-2">
              {categories.length > 2 &&
                categories.map((cat) => {
                  const count =
                    cat.label === "All"
                      ? certsList.length
                      : certsList.filter((c) => c.category === cat.label).length
                  const isActive = effectiveCategory === cat.label

                  return (
                    <button
                      key={cat.label}
                      type="button"
                      onClick={() => {
                        setActiveCategory(cat.label)
                        setVaultIndex(0)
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
                {viewMode === "vault" && (
                  <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full border-2 border-black dark:border-white bg-white dark:bg-[#11121c] shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_rgba(255,255,255,0.4)]">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous certificate"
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
                      aria-label="Next certificate"
                      className="p-1 rounded-full hover:bg-black/8 dark:hover:bg-white/10 cursor-pointer"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setViewOverride(viewMode === "grid" ? "vault" : "grid")}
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

      {/* ── CERTIFICATES TICKET VAULT / GRID / EMPTY PROOF ── */}
      {certsList.length === 0 ? (
        <TicketFrameCard
          variant={effectiveStock}
          seedKey="certs-empty-proof"
          accent={sectionAccent}
          cornerRadius={28}
          plateMask="edges"
          splats={showSplats ? 2 : 0}
          tilt={Math.min(tilt, 2.5)}
          contentClassName="px-6 py-14 sm:py-16 flex flex-col items-center text-center gap-4"
        >
          <div
            className="w-12 h-12 flex items-center justify-center border-2 border-black dark:border-white rounded-xl"
            style={{ backgroundColor: sectionAccent, color: accentFg }}
          >
            <Award className="w-6 h-6" />
          </div>
          <div className="space-y-1.5 max-w-md">
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.22em]" style={{ color: sectionAccent }}>
              CREDENTIAL Nº 000 · UNISSUED
            </p>
            <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight">
              No Certificates Published Yet
            </h3>
            <p className="text-xs font-mono opacity-70 leading-relaxed">
              Verified certificates and credentials will appear here once published.
            </p>
          </div>
        </TicketFrameCard>
      ) : viewMode === "vault" && currentCert ? (
        <div
          tabIndex={0}
          onKeyDown={handleVaultKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          aria-label="Certificate ticket vault"
          className="space-y-5 touch-pan-y outline-none focus-visible:ring-1 focus-visible:ring-emerald-500/40"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${currentCert.id}-${effectiveStock}-${sectionAccent}`}
              initial={{ opacity: 0, x: swipeDir * 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -swipeDir * 28 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <CertificateTicketCard
                certificate={currentCert}
                index={safeIdx}
                total={filtered.length}
                variant={effectiveStock}
                layout="featured"
                sectionAccent={sectionAccent}
                showBarcode={showBarcode}
                showSplats={showSplats}
                tilt={tilt}
                onInspect={(cert, idx) => setInspected({ cert, index: idx })}
              />
            </motion.div>
          </AnimatePresence>

          {filtered.length > 1 && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                {filtered.map((cert, idx) => {
                  const active = idx === safeIdx
                  const certAccent = resolveTicketAccent(cert.category, cert.color, effectiveStock, idx, sectionAccent)
                  const certFg = contrastInk(certAccent)
                  return (
                    <button
                      key={cert.id}
                      type="button"
                      onClick={() => setVaultIndex(idx)}
                      aria-label={`View certificate ${idx + 1}: ${cert.title}`}
                      className={`px-3 py-1 rounded-full font-mono text-[11px] font-black uppercase border-2 border-black dark:border-white transition-all cursor-pointer ${
                        active
                          ? ""
                          : "bg-white text-black dark:bg-[#11121c] dark:text-stone-300 shadow-[1.5px_1.5px_0_#000] dark:shadow-[1.5px_1.5px_0_rgba(255,255,255,0.4)] hover:-translate-y-0.5"
                      }`}
                      style={
                        active
                          ? {
                              backgroundColor: certAccent,
                              color: certFg,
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
                  {currentCert.title}
                </span>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous certificate ticket"
                  className="px-3.5 py-1.5 rounded-full border-2 border-black dark:border-white bg-white dark:bg-[#11121c] text-black dark:text-white shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_rgba(255,255,255,0.5)] hover:-translate-y-0.5 active:translate-y-0 font-mono text-[10.5px] font-black uppercase inline-flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next certificate ticket"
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {filtered.map((cert, idx) => (
            <CertificateTicketCard
              key={cert.id}
              certificate={cert}
              index={idx}
              total={filtered.length}
              variant={effectiveStock}
              layout="grid"
              sectionAccent={sectionAccent}
              showBarcode={showBarcode}
              showSplats={showSplats}
              tilt={tilt}
              onInspect={(c, i) => setInspected({ cert: c, index: i })}
            />
          ))}
        </div>
      )}

      {/* ── LAURELS & HONORS SUBSECTION (Theme-harmonized die-cut stubs) ── */}
      {showLaurelsSection && (
        <div
          className="pt-10 sm:pt-14 border-t border-dashed space-y-6"
          style={{ borderColor: isCrimson ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.22)" }}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-black/15 dark:border-white/10">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span
                  className="px-3 py-0.5 rounded-full border-2 border-black dark:border-white font-mono text-[10.5px] font-black uppercase tracking-[0.14em]"
                  style={{
                    backgroundColor: sectionAccent,
                    color: accentFg,
                    boxShadow: isCrimson ? "2px 2px 0 #fff" : "2px 2px 0 #000",
                  }}
                >
                  {p?.laurelsTitle || "LAURELS"}
                </span>
                <span
                  className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em]"
                  style={{ color: sectionAccent }}
                >
                  {p?.laurelsBadgeText || "[HONORS & ACCOLADES]"}
                </span>
              </div>
              <p className="text-xs font-mono text-stone-600 dark:text-stone-400">
                {p?.laurelsSubtitle ||
                  "Academic accolades, hackathon triumphs, research publications & technical literature."}
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-2 shrink-0 px-3 py-1.5 rounded-2xl border-2 border-black dark:border-white bg-amber-100 dark:bg-amber-950/50 shadow-[2.5px_2.5px_0_#000] dark:shadow-[2.5px_2.5px_0_#fbbf24] font-mono text-[10px] font-black uppercase text-amber-950 dark:text-amber-200 rotate-[1.5deg]">
              <Trophy className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>{visibleLaurels.length} {visibleLaurels.length === 1 ? "Honor" : "Honors"}</span>
            </div>
          </div>

          {visibleLaurels.length === 0 ? (
            <div className="px-6 py-12 rounded-[26px] border-2 border-dashed border-stone-400 dark:border-stone-600 bg-white/70 dark:bg-[#11121c]/70 flex flex-col items-center text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-amber-200 dark:bg-amber-500/20 border-2 border-black dark:border-amber-400 flex items-center justify-center shadow-[2px_2px_0_#000]">
                <Trophy className="w-5 h-5 text-amber-800 dark:text-amber-300" />
              </div>
              <div className="space-y-1 max-w-md">
                <h4 className="text-sm font-black uppercase tracking-[0.08em]">
                  No Laurels Published Yet
                </h4>
                <p className="text-xs font-mono opacity-70">
                  Awards, competition rankings, research papers, and academic honors will be showcased here.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {uniqueLaurelTypes.length > 1 && (
                <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] uppercase">
                  <button
                    type="button"
                    onClick={() => setActiveLaurelType("all")}
                    className={`px-3 py-1 border font-black tracking-[0.12em] transition-all cursor-pointer ${
                      activeLaurelType === "all"
                        ? ""
                        : "border-[#151413]/25 text-[#151413]/80 hover:border-[#151413] dark:border-[#f4f0e8]/20 dark:text-[#f4f0e8]/75 dark:hover:border-[#f4f0e8]/60"
                    }`}
                    style={
                      activeLaurelType === "all"
                        ? { backgroundColor: sectionAccent, borderColor: sectionAccent, color: accentFg }
                        : undefined
                    }
                  >
                    ALL [{visibleLaurels.length}]
                  </button>

                  {uniqueLaurelTypes.map((t) => {
                    const count = visibleLaurels.filter(
                      (item) => (item.type || "award").toLowerCase().trim() === t,
                    ).length
                    const meta = getLaurelTypeMeta(t)
                    const isSelected = activeLaurelType.toLowerCase().trim() === t

                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setActiveLaurelType(t)}
                        className={`px-3 py-1 border font-black tracking-[0.12em] transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                          isSelected
                            ? ""
                            : "border-[#151413]/25 text-[#151413]/80 hover:border-[#151413] dark:border-[#f4f0e8]/20 dark:text-[#f4f0e8]/75 dark:hover:border-[#f4f0e8]/60"
                        }`}
                        style={
                          isSelected
                            ? { backgroundColor: sectionAccent, borderColor: sectionAccent, color: accentFg }
                            : undefined
                        }
                      >
                        {meta.icon}
                        <span>
                          {meta.tabLabel} [{count}]
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}

              {filteredLaurels.length === 0 ? (
                <div className="p-8 text-center border border-dashed border-stone-300 dark:border-stone-700 font-mono text-xs opacity-70">
                  No honors published in this category yet.
                </div>
              ) : (
                <div className="space-y-3">
                  <div
                    ref={laurelTrackRef}
                    onScroll={() => {
                      const el = laurelTrackRef.current
                      if (!el || filteredLaurels.length <= 1) return
                      const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth)
                      const ratio = Math.min(1, Math.max(0, el.scrollLeft / maxScroll))
                      setActiveLaurelMobileIdx(Math.round(ratio * (filteredLaurels.length - 1)))
                    }}
                    className={`flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-4 px-4 -mx-4 pb-3 pt-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:overflow-visible md:px-0 md:mx-0 md:pb-0 md:grid md:gap-5 items-stretch ${
                      filteredLaurels.length === 1
                        ? "md:grid-cols-1 md:max-w-2xl"
                        : filteredLaurels.length === 2
                          ? "md:grid-cols-2"
                          : "md:grid-cols-2 xl:grid-cols-3"
                    }`}
                  >
                    {filteredLaurels.map((item, idx) => (
                      <div
                        key={item.id}
                        className={`snap-center shrink-0 md:shrink md:w-auto md:max-w-none ${
                          filteredLaurels.length === 1 ? "w-full" : "w-[86vw] max-w-[360px]"
                        }`}
                      >
                        <LaurelHonorCard
                          item={item}
                          index={idx}
                          isExpanded={Boolean(expandedLaurels[item.id])}
                          onToggleExpand={() =>
                            setExpandedLaurels((prev) => ({
                              ...prev,
                              [item.id]: !prev[item.id],
                            }))
                          }
                        />
                      </div>
                    ))}
                  </div>

                  {filteredLaurels.length > 1 && (
                    <div className="flex md:hidden items-center justify-between gap-2 px-1 font-mono text-[10px] text-stone-500 dark:text-stone-400">
                      <div className="flex items-center gap-1.5">
                        {filteredLaurels.map((item, idx) => (
                          <button
                            key={item.id}
                            type="button"
                            aria-label={`View honor ${idx + 1}`}
                            onClick={() => {
                              const el = laurelTrackRef.current
                              if (!el) return
                              const targetLeft =
                                ((el.scrollWidth - el.clientWidth) * idx) /
                                Math.max(1, filteredLaurels.length - 1)
                              el.scrollTo({ left: targetLeft, behavior: "smooth" })
                            }}
                            className={`h-1.5 transition-all cursor-pointer ${
                              idx === activeLaurelMobileIdx ? "w-5" : "w-1.5 bg-black/25 dark:bg-white/25"
                            }`}
                            style={idx === activeLaurelMobileIdx ? { backgroundColor: sectionAccent } : undefined}
                          />
                        ))}
                      </div>
                      <span className="font-bold uppercase tracking-wider">← swipe honors →</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Inspection Lightbox Modal */}
      <CertificateLightboxModal
        certificate={inspected?.cert ?? null}
        index={inspected?.index ?? 0}
        variant={effectiveStock}
        sectionAccent={sectionAccent}
        onClose={() => setInspected(null)}
      />
    </section>
  )
}
