"use client"

import React, { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Certificate, LaurelItem } from "@/data/portfolioData"
import { usePortfolio } from "@/context/PortfolioContext"
import {
  ArrowLeft,
  ArrowRight,
  Award,
  LayoutGrid,
  Ticket,
  Trophy,
} from "lucide-react"
import {
  CertificateLightboxModal,
  CertificateTicketCard,
  getLaurelTypeMeta,
  LaurelTicketCard,
} from "@/components/CertificateTicketCard"
import {
  StockPreference,
  StockSwitch,
  TicketBarcode,
  TicketFrameCard,
  useEffectiveStock,
} from "@/components/ui/ticket-plate"

export function CertificatesSection({ id = "certificates" }: { id?: string }) {
  const { data: portfolio } = usePortfolio()
  const certsList: Certificate[] = (Array.isArray(portfolio?.certificates)
    ? portfolio.certificates
    : []
  ).filter((c) => c.isVisible !== false)

  const [activeCategory, setActiveCategory] = useState("All")
  const [viewMode, setViewMode] = useState<"vault" | "grid">("vault")
  const [stockPref, setStockPref] = useState<StockPreference>("auto")
  const [vaultIndex, setVaultIndex] = useState(0)
  const [inspected, setInspected] = useState<{ cert: Certificate; index: number } | null>(null)

  const [activeLaurelType, setActiveLaurelType] = useState<string>("all")
  const [expandedLaurels, setExpandedLaurels] = useState<Record<string, boolean>>({})
  const [activeLaurelMobileIdx, setActiveLaurelMobileIdx] = useState(0)
  const laurelTrackRef = React.useRef<HTMLDivElement | null>(null)

  const effectiveStock = useEffectiveStock(stockPref)
  const isCrimson = effectiveStock === "crimson"
  // Laurels sit on the contrasting engraved plate when in auto mode for rich editorial cadence
  const laurelStock = stockPref === "auto" ? "crimson" : effectiveStock

  const showLaurelsSection = portfolio?.personal?.showLaurelsSection !== false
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

  const goPrev = () => {
    if (filtered.length <= 1) return
    setVaultIndex((prev) => (prev - 1 + filtered.length) % filtered.length)
  }

  const goNext = () => {
    if (filtered.length <= 1) return
    setVaultIndex((prev) => (prev + 1) % filtered.length)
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
      {/* ── ENGRAVED PRESS MASTHEAD HEADER ── */}
      <div className="pb-6 border-b border-black/25 dark:border-[#d9241c]/45 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center gap-3 font-mono text-[10.5px] font-black uppercase tracking-[0.2em]">
              <span className="px-2 py-0.5 bg-[#d9241c] text-[#f5f1ea]">
                PRESS EDITION · 03
              </span>
              <span className="text-[#161412]/60 dark:text-[#f1eee8]/60">
                VERIFIED ARCHIVE · CREDENTIALS
              </span>
            </div>

            <h2 className="relative inline-block text-3xl sm:text-5xl font-black uppercase tracking-[-0.025em] text-[#161412] dark:text-[#f1eee8] font-hero-heading">
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-0 text-[#d9241c] opacity-25 dark:opacity-45 translate-x-[2.5px] translate-y-[2px]"
              >
                {portfolio?.personal?.certificatesHeading || "Certifications and Laurels"}
              </span>
              <span className="relative">
                {portfolio?.personal?.certificatesHeading || "Certifications and Laurels"}
              </span>
            </h2>

            <p className="text-xs sm:text-sm font-mono text-stone-700 dark:text-stone-300 leading-relaxed">
              {portfolio?.personal?.certificatesSubtitle ||
                "Verified academic achievements, hackathon laurels, and institutional recognitions issued as numbered archival ticket stubs."}
            </p>
          </div>

          {/* Right Specimen Barcode Stamp */}
          <div className="self-start lg:self-end flex flex-col items-start lg:items-end gap-2 shrink-0">
            <div className="w-[168px] text-[#161412] dark:text-[#f1eee8]">
              <TicketBarcode
                code={`CERTS-${certsList.length}-LAURELS-${visibleLaurels.length}`}
                width={168}
                height={16}
                accent="#d9241c"
                active={certsList.length > 0 || visibleLaurels.length > 0}
              />
            </div>
            <div className="flex items-center gap-3 font-mono text-[10px] font-black uppercase tracking-[0.16em] text-[#161412]/70 dark:text-[#f1eee8]/70">
              <span>{String(filtered.length).padStart(2, "0")} VERIFIED STUBS</span>
              <span className="text-[#d9241c]">●</span>
              <span>{effectiveStock.toUpperCase()}</span>
            </div>
          </div>
        </div>

        {/* ── FILTER STAMPS, STOCK SWITCH & VIEW MODE ── */}
        <div className="pt-2 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {certsList.length > 0 ? (
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10.5px] uppercase">
              {categories.map((cat) => {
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
              CREDENTIAL VAULT · AWAITING ENTRIES
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
            <StockSwitch value={stockPref} onChange={setStockPref} />

            {certsList.length > 0 && (
              <div className="inline-flex items-center p-0.5 border border-[#161412]/30 dark:border-[#d9241c]/45 bg-[#ece9e3]/90 dark:bg-[#140e0e]/90 shadow-[2px_2px_0_rgba(22,20,18,0.18)] dark:shadow-[2px_2px_0_rgba(217,36,28,0.3)]">
                <button
                  type="button"
                  onClick={() => setViewMode("vault")}
                  className={`px-2.5 py-1 text-[10px] font-mono font-black uppercase tracking-[0.12em] flex items-center gap-1.5 transition-all cursor-pointer ${
                    viewMode === "vault"
                      ? "bg-[#161412] text-[#ece9e3] dark:bg-[#d9241c] dark:text-[#f5f1ea]"
                      : "text-[#161412]/70 dark:text-[#f1eee8]/65 hover:text-[#161412] dark:hover:text-[#f1eee8]"
                  }`}
                >
                  <Ticket className="w-3 h-3" />
                  <span>Ticket Vault</span>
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
                  <span>Archive Grid</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── CERTIFICATES TICKET VAULT / GRID / EMPTY PROOF ── */}
      {certsList.length === 0 ? (
        <TicketFrameCard
          variant={effectiveStock}
          seedKey="certs-empty-proof"
          cornerRadius={28}
          plateMask="edges"
          splats={isCrimson ? 0 : 2}
          tilt={2.5}
          contentClassName="px-6 py-14 sm:py-16 flex flex-col items-center text-center gap-4"
        >
          <div className="w-12 h-12 flex items-center justify-center border border-[#d9241c] bg-[#d9241c]/10">
            <Award className="w-6 h-6 text-[#d9241c]" />
          </div>
          <div className="space-y-1.5 max-w-md">
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.22em] text-[#d9241c]">
              CREDENTIAL Nº 000 · UNISSUED
            </p>
            <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight">
              No Certificates Published Yet
            </h3>
            <p className="text-xs font-mono opacity-70 leading-relaxed">
              Verified certificates added via the Socius Admin Console will be stamped and displayed inside this archival ticket vault automatically.
            </p>
          </div>
          <div className="w-36 opacity-75">
            <TicketBarcode code="NO-CERTS-YET" width={144} height={12} accent="#d9241c" />
          </div>
        </TicketFrameCard>
      ) : viewMode === "vault" && currentCert ? (
        <div
          tabIndex={0}
          onKeyDown={handleVaultKeyDown}
          aria-label="Certificate ticket vault"
          className="space-y-5 outline-none focus-visible:ring-1 focus-visible:ring-[#d9241c]/50"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${currentCert.id}-${effectiveStock}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <CertificateTicketCard
                certificate={currentCert}
                index={safeIdx}
                total={filtered.length}
                variant={effectiveStock}
                layout="featured"
                onInspect={(cert, idx) => setInspected({ cert, index: idx })}
              />
            </motion.div>
          </AnimatePresence>

          {filtered.length > 1 && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                {filtered.map((cert, idx) => {
                  const active = idx === safeIdx
                  return (
                    <button
                      key={cert.id}
                      type="button"
                      onClick={() => setVaultIndex(idx)}
                      aria-label={`View certificate ${idx + 1}: ${cert.title}`}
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
                <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#161412]/55 dark:text-[#f1eee8]/55 hidden md:inline truncate max-w-[260px]">
                  {currentCert.title}
                </span>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous certificate ticket"
                  className="px-3 py-1.5 border border-[#161412]/35 dark:border-[#f1eee8]/25 bg-[#ece9e3]/80 dark:bg-[#140e0e]/80 text-[#161412] dark:text-[#f1eee8] hover:bg-[#161412] hover:text-[#ece9e3] dark:hover:bg-[#d9241c] dark:hover:border-[#d9241c] font-mono text-[10.5px] font-black uppercase tracking-[0.12em] inline-flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next certificate ticket"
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {filtered.map((cert, idx) => (
            <CertificateTicketCard
              key={cert.id}
              certificate={cert}
              index={idx}
              total={filtered.length}
              variant={effectiveStock}
              layout="grid"
              onInspect={(c, i) => setInspected({ cert: c, index: i })}
            />
          ))}
        </div>
      )}

      {/* ── LAURELS & HONORS SUBSECTION (Crimson Plate Ticket Stubs) ── */}
      {showLaurelsSection && (
        <div className="pt-10 sm:pt-14 border-t border-dashed border-black/30 dark:border-[#d9241c]/40 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-black/15 dark:border-white/10">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="px-2.5 py-0.5 bg-[#161412] text-[#ece9e3] dark:bg-[#d9241c] dark:text-[#f5f1ea] font-mono text-[10.5px] font-black uppercase tracking-[0.18em]">
                  {portfolio?.personal?.laurelsTitle || "LAURELS"}
                </span>
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#d9241c]">
                  {portfolio?.personal?.laurelsBadgeText || "[HONORS & ACCOLADES]"}
                </span>
              </div>
              <p className="text-xs font-mono text-stone-600 dark:text-stone-400">
                {portfolio?.personal?.laurelsSubtitle ||
                  "Academic accolades, hackathon triumphs, research publications & technical literature."}
              </p>
            </div>

            <div className="w-[128px] shrink-0 text-[#161412] dark:text-[#f1eee8] hidden sm:block">
              <TicketBarcode
                code={`LAURELS-${visibleLaurels.length}`}
                width={128}
                height={12}
                accent="#d9241c"
                active={visibleLaurels.length > 0}
              />
            </div>
          </div>

          {visibleLaurels.length === 0 ? (
            <TicketFrameCard
              variant={laurelStock}
              seedKey="laurels-empty-proof"
              cornerRadius={22}
              plateMask="corners"
              splats={0}
              tilt={2}
              contentClassName="px-6 py-12 flex flex-col items-center text-center gap-3"
            >
              <div className="w-11 h-11 flex items-center justify-center border border-[#d9241c] bg-[#d9241c]/12">
                <Trophy className="w-5 h-5 text-[#d9241c]" />
              </div>
              <div className="space-y-1 max-w-md">
                <h4 className="text-sm font-black uppercase tracking-[0.1em]">
                  No Laurels Published Yet
                </h4>
                <p className="text-xs font-mono opacity-68">
                  Accolades, research preprints, and books added through the Socius Admin Console will appear here automatically as crimson honor stubs.
                </p>
              </div>
            </TicketFrameCard>
          ) : (
            <div className="space-y-5">
              {/* Type Filter Stamps */}
              <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] uppercase">
                <button
                  type="button"
                  onClick={() => setActiveLaurelType("all")}
                  className={`px-3 py-1 border font-black tracking-[0.12em] transition-all cursor-pointer ${
                    activeLaurelType === "all"
                      ? "bg-[#d9241c] text-[#f5f1ea] border-[#d9241c]"
                      : "border-[#161412]/30 text-[#161412]/80 hover:border-[#161412] dark:border-[#f1eee8]/20 dark:text-[#f1eee8]/75 dark:hover:border-[#d9241c]"
                  }`}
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
                          ? "bg-[#d9241c] text-[#f5f1ea] border-[#d9241c]"
                          : "border-[#161412]/30 text-[#161412]/80 hover:border-[#161412] dark:border-[#f1eee8]/20 dark:text-[#f1eee8]/75 dark:hover:border-[#d9241c]"
                      }`}
                    >
                      {meta.icon}
                      <span>
                        {meta.tabLabel} [{count}]
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Responsive Honor Ticket Grid / Mobile Snap Carousel */}
              {filteredLaurels.length === 0 ? (
                <div className="p-8 text-center border border-dashed border-[#d9241c]/40 font-mono text-xs opacity-70">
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
                        <LaurelTicketCard
                          item={item}
                          index={idx}
                          variant={laurelStock}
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
                              idx === activeLaurelMobileIdx
                                ? "w-5 bg-[#d9241c]"
                                : "w-1.5 bg-black/25 dark:bg-white/25"
                            }`}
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
        onClose={() => setInspected(null)}
      />
    </section>
  )
}
