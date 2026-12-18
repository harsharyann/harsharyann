"use client"

import React, { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Certificate, LaurelItem } from "@/data/portfolioData"
import { usePortfolio } from "@/context/PortfolioContext"
import { ArrowLeft, ArrowRight, Award, Trophy } from "lucide-react"
import {
  CertificateLightboxModal,
  CertificateTicketCard,
  getLaurelTypeMeta,
  LaurelTicketCard,
} from "@/components/CertificateTicketCard"
import {
  contrastInk,
  hexToRgba,
  StockPreference,
  TicketBarcode,
  TicketFrameCard,
  useEffectiveStock,
} from "@/components/ui/ticket-plate"

export function CertificatesSection({ id = "certificates" }: { id?: string }) {
  const { data: portfolio } = usePortfolio()
  const p = portfolio?.personal
  const certsList: Certificate[] = (Array.isArray(portfolio?.certificates)
    ? portfolio.certificates
    : []
  ).filter((c) => c.isVisible !== false)

  const [activeCategory, setActiveCategory] = useState("All")
  const [vaultIndex, setVaultIndex] = useState(0)
  const [inspected, setInspected] = useState<{ cert: Certificate; index: number } | null>(null)

  const [activeLaurelType, setActiveLaurelType] = useState<string>("all")
  const [expandedLaurels, setExpandedLaurels] = useState<Record<string, boolean>>({})
  const [activeLaurelMobileIdx, setActiveLaurelMobileIdx] = useState(0)
  const laurelTrackRef = React.useRef<HTMLDivElement | null>(null)

  // All display/theme settings are controlled strictly from the Admin Panel
  const viewMode: "vault" | "grid" = p?.certificatesViewMode === "grid" ? "grid" : "vault"
  const stockPref: StockPreference = p?.certificatesStock || "auto"
  const laurelStockPref: StockPreference = p?.laurelsStock || "auto"
  const effectiveStock = useEffectiveStock(stockPref)
  const laurelStock = useEffectiveStock(laurelStockPref)
  const isCrimson = effectiveStock === "crimson"
  const sectionAccent = (p?.certificatesAccentColor || p?.certificatesChapterColor || "#10b981").trim()
  const accentFg = contrastInk(sectionAccent)
  const editionLabel = p?.certificatesEditionLabel ?? "PRESS EDITION · 03"
  const eyebrowNote = p?.certificatesEyebrowNote ?? "VERIFIED ARCHIVE · CREDENTIALS"
  const showBarcode = p?.certificatesShowBarcode !== false
  const showSplats = p?.certificatesShowSplats === true
  const tilt = typeof p?.certificatesTilt === "number" ? p.certificatesTilt : 3.5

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
                {p?.certificatesHeading || "Certifications and Laurels"}
              </span>
              <span className="relative">{p?.certificatesHeading || "Certifications and Laurels"}</span>
            </h2>

            <p className="text-xs sm:text-sm font-mono text-stone-700 dark:text-stone-300 leading-relaxed">
              {p?.certificatesSubtitle ||
                "Verified academic achievements, hackathon laurels, and institutional recognitions issued as numbered archival ticket stubs."}
            </p>
          </div>

          {showBarcode && (
            <div className="self-start lg:self-end flex flex-col items-start lg:items-end gap-2 shrink-0">
              <div className="w-[168px] text-[#151413] dark:text-[#f4f0e8]">
                <TicketBarcode
                  code={`CERTS-${certsList.length}-LAURELS-${visibleLaurels.length}`}
                  width={168}
                  height={16}
                  accent={sectionAccent}
                  active={certsList.length > 0 || visibleLaurels.length > 0}
                />
              </div>
              <div className="flex items-center gap-2.5 font-mono text-[10px] font-black uppercase tracking-[0.16em] text-[#151413]/70 dark:text-[#f4f0e8]/70">
                <span>{String(filtered.length).padStart(2, "0")} VERIFIED STUBS</span>
              </div>
            </div>
          )}
        </div>

        {/* ── CLEAN VISITOR CATEGORY FILTERS (No editor/theme switches on public site) ── */}
        {certsList.length > 0 && categories.length > 2 && (
          <div className="pt-2 flex flex-wrap items-center gap-1.5 font-mono text-[10.5px] uppercase">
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
                      ? "bg-[#151413] text-[#f6f2ea] border-[#151413]"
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
            className="w-12 h-12 flex items-center justify-center border"
            style={{
              borderColor: sectionAccent,
              backgroundColor: hexToRgba(sectionAccent, 0.1),
            }}
          >
            <Award className="w-6 h-6" style={{ color: sectionAccent }} />
          </div>
          <div className="space-y-1.5 max-w-md">
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.22em]" style={{ color: sectionAccent }}>
              CREDENTIAL Nº 000 · UNISSUED
            </p>
            <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight">
              No Certificates Published Yet
            </h3>
            <p className="text-xs font-mono opacity-70 leading-relaxed">
              Verified certificates added via the Socius Admin Console will be stamped and displayed inside this archival ticket vault automatically.
            </p>
          </div>
          {showBarcode && (
            <div className="w-36 opacity-75">
              <TicketBarcode code="NO-CERTS-YET" width={144} height={12} accent={sectionAccent} />
            </div>
          )}
        </TicketFrameCard>
      ) : viewMode === "vault" && currentCert ? (
        <div
          tabIndex={0}
          onKeyDown={handleVaultKeyDown}
          aria-label="Certificate ticket vault"
          className="space-y-5 outline-none focus-visible:ring-1 focus-visible:ring-emerald-500/40"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${currentCert.id}-${effectiveStock}-${sectionAccent}`}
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
                  return (
                    <button
                      key={cert.id}
                      type="button"
                      onClick={() => setVaultIndex(idx)}
                      aria-label={`View certificate ${idx + 1}: ${cert.title}`}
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
                  {currentCert.title}
                </span>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous certificate ticket"
                  className="px-3 py-1.5 border border-[#151413]/30 dark:border-[#f4f0e8]/25 bg-[#f6f2ea]/85 dark:bg-[#0e0f15]/85 text-[#151413] dark:text-[#f4f0e8] hover:bg-[#151413] hover:text-[#f6f2ea] dark:hover:bg-[#f4f0e8] dark:hover:text-[#0e0f15] font-mono text-[10.5px] font-black uppercase tracking-[0.12em] inline-flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next certificate ticket"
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
          style={{ borderColor: hexToRgba(sectionAccent, isCrimson ? 0.36 : 0.28) }}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-black/15 dark:border-white/10">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span
                  className="px-2.5 py-0.5 font-mono text-[10.5px] font-black uppercase tracking-[0.18em]"
                  style={{ backgroundColor: sectionAccent, color: accentFg }}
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

            {showBarcode && (
              <div className="w-[128px] shrink-0 text-[#151413] dark:text-[#f4f0e8] hidden sm:block">
                <TicketBarcode
                  code={`LAURELS-${visibleLaurels.length}`}
                  width={128}
                  height={12}
                  accent={sectionAccent}
                  active={visibleLaurels.length > 0}
                />
              </div>
            )}
          </div>

          {visibleLaurels.length === 0 ? (
            <TicketFrameCard
              variant={laurelStock}
              seedKey="laurels-empty-proof"
              accent={sectionAccent}
              cornerRadius={22}
              plateMask="corners"
              splats={0}
              tilt={Math.min(tilt, 2)}
              contentClassName="px-6 py-12 flex flex-col items-center text-center gap-3"
            >
              <div
                className="w-11 h-11 flex items-center justify-center border"
                style={{
                  borderColor: sectionAccent,
                  backgroundColor: hexToRgba(sectionAccent, 0.1),
                }}
              >
                <Trophy className="w-5 h-5" style={{ color: sectionAccent }} />
              </div>
              <div className="space-y-1 max-w-md">
                <h4 className="text-sm font-black uppercase tracking-[0.1em]">
                  No Laurels Published Yet
                </h4>
                <p className="text-xs font-mono opacity-68">
                  Accolades, research preprints, and books added through the Socius Admin Console will appear here automatically as engraved honor stubs.
                </p>
              </div>
            </TicketFrameCard>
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
                        <LaurelTicketCard
                          item={item}
                          index={idx}
                          variant={laurelStock}
                          sectionAccent={sectionAccent}
                          showBarcode={showBarcode}
                          showSplats={showSplats}
                          tilt={tilt}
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
