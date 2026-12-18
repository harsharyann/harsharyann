"use client"

import * as React from "react"
import { Project } from "@/data/portfolioData"
import { ArrowUpRight, CheckCircle2 } from "lucide-react"
import { GithubIcon } from "@/components/SocialIcons"
import { TicketVariant } from "@/components/ui/engraved-ticket"
import {
  contrastInk,
  hexToRgba,
  resolveTicketAccent,
  TicketBarcode,
  TicketFrameCard,
} from "@/components/ui/ticket-plate"

export interface ProjectTicketCardProps {
  project: Project
  index: number
  total?: number
  variant: TicketVariant
  layout?: "featured" | "grid"
  sectionAccent?: string
  showBarcode?: boolean
  showSplats?: boolean
  tilt?: number
  className?: string
}

export function ProjectTicketCard({
  project,
  index,
  total,
  variant,
  layout = "grid",
  sectionAccent,
  showBarcode = true,
  showSplats = false,
  tilt = 3.5,
  className = "",
}: ProjectTicketCardProps) {
  const [hovered, setHovered] = React.useState(false)

  const isCrimson = variant === "crimson"
  const accent = resolveTicketAccent(project.category, project.color, variant, index, sectionAccent)
  const badgeFg = contrastInk(accent)
  const num = String(index + 1).padStart(2, "0")
  const totalStr = total ? String(total).padStart(2, "0") : ""
  const barcodeText = `${project.id || project.title}-${num}`

  const textPrimary = isCrimson ? "text-[#f4f0e8]" : "text-[#151413]"
  const textMuted = isCrimson ? "text-[#f4f0e8]/72" : "text-[#151413]/72"
  const textFaint = isCrimson ? "text-[#f4f0e8]/52" : "text-[#151413]/52"
  const ruleStyle: React.CSSProperties = {
    borderColor: isCrimson ? hexToRgba(accent, 0.32) : "rgba(21,20,19,0.2)",
  }

  const techList = project.technologies || []
  const features = project.features || []
  const metrics = project.metrics || []

  if (layout === "featured") {
    return (
      <TicketFrameCard
        id={project.id}
        variant={variant}
        seedKey={`${project.id}-${project.title}`}
        accent={accent}
        cornerRadius={28}
        plateMask="left"
        plateOpacity={isCrimson ? 0.56 : 0.44}
        splats={showSplats ? (isCrimson ? 1 : 2) : 0}
        tilt={tilt}
        onHoverChange={setHovered}
        className={`scroll-mt-28 w-full ${className}`}
        contentClassName="flex flex-col lg:flex-row min-h-[340px] lg:min-h-[385px]"
      >
        {/* LEFT SPECIMEN STUB — engraved plate focal area with giant serial numeral */}
        <div
          className="relative lg:w-[32%] shrink-0 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-dashed"
          style={ruleStyle}
        >
          {/* Registration tick marks on desktop tear seam */}
          <span
            aria-hidden="true"
            className="hidden lg:block absolute top-0 -right-[5px] w-[9px] h-[2px] pointer-events-none"
            style={{ backgroundColor: accent }}
          />
          <span
            aria-hidden="true"
            className="hidden lg:block absolute bottom-0 -right-[5px] w-[9px] h-[2px] pointer-events-none"
            style={{ backgroundColor: accent }}
          />

          <div className={`font-mono text-[10px] font-black uppercase tracking-[0.2em] leading-snug ${textMuted}`}>
            <div>EDITION</div>
            <div style={{ color: accent }}>PROJ · Nº {num}</div>
          </div>

          {/* Oversized misregistered press numeral */}
          <div className="my-6 lg:my-0 relative select-none" aria-hidden="true">
            <span
              className="block font-black leading-[0.82] tracking-[-0.06em]"
              style={{
                fontSize: "clamp(5rem, 10.5vw, 7.8rem)",
                color: accent,
                opacity: isCrimson ? 0.42 : 0.24,
                transform: hovered ? "translate(5px, 4px)" : "translate(3px, 2px)",
                transition: "transform 300ms ease",
              }}
            >
              {num}
            </span>
            <span
              className={`block absolute inset-0 font-black leading-[0.82] tracking-[-0.06em] ${textPrimary}`}
              style={{ fontSize: "clamp(5rem, 10.5vw, 7.8rem)" }}
            >
              {num}
            </span>
          </div>

          {/* Bottom stub info */}
          <div className="space-y-2.5">
            <span
              className="inline-block px-2.5 py-1 text-[10px] font-mono font-black uppercase tracking-[0.16em]"
              style={{ backgroundColor: accent, color: badgeFg }}
            >
              {project.category || "BUILD"}
            </span>
            {metrics.length > 0 && (
              <div className={`pt-1 font-mono text-[10.5px] leading-snug space-y-1 ${textMuted}`}>
                {metrics.slice(0, 2).map((m, i) => (
                  <div key={i} className="flex items-start gap-1.5 font-bold">
                    <span style={{ color: accent }}>✦</span>
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT TYPE BLOCK — masthead barcode, heavy condensed title, fine print, actions */}
        <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between gap-6">
          {/* Top metadata rail */}
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b" style={ruleStyle}>
            <div className={`font-mono text-[10px] font-bold uppercase tracking-[0.16em] leading-tight ${textMuted}`}>
              <div>VERIFIED BUILD</div>
              <div className={textFaint}>{totalStr ? `STUB ${num} OF ${totalStr}` : `ARCHIVE Nº ${num}`}</div>
            </div>

            {showBarcode && (
              <div className="w-[144px] shrink-0">
                <div className={textPrimary}>
                  <TicketBarcode code={barcodeText} width={144} height={14} accent={accent} active={hovered} />
                </div>
                <div className={`mt-1 flex justify-between font-mono text-[9px] font-black uppercase tracking-[0.14em] ${textFaint}`}>
                  <span>{hovered ? "INSPECT" : "READY"}</span>
                  <span>Nº {num}</span>
                </div>
              </div>
            )}
          </div>

          {/* Headline + tagline + description */}
          <div className="space-y-3">
            <div>
              <h3 className={`text-2xl sm:text-4xl font-black uppercase tracking-[-0.03em] leading-[0.98] ${textPrimary}`}>
                {project.title}
              </h3>
              {project.tagline && (
                <p
                  className="mt-2 font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.06em]"
                  style={{ color: accent }}
                >
                  {project.tagline}
                </p>
              )}
            </div>

            <p className={`text-xs sm:text-sm leading-relaxed max-w-2xl ${textMuted}`}>
              {project.description}
            </p>

            {features.length > 0 && (
              <ul className={`pt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1.5 text-xs ${textPrimary}`}>
                {features.slice(0, 4).map((feat, i) => (
                  <li key={i} className="flex items-start gap-2 leading-snug">
                    <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: accent }} />
                    <span className="opacity-90">{feat}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Footer: Tech stack + Action links */}
          <div
            className="pt-4 border-t border-dashed flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            style={ruleStyle}
          >
            <div className="flex flex-wrap gap-1.5">
              {techList.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className={`px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] border ${
                    isCrimson
                      ? "border-[#f4f0e8]/20 text-[#f4f0e8]/80 bg-[#f4f0e8]/[0.04]"
                      : "border-[#151413]/22 text-[#151413]/85 bg-[#151413]/[0.03]"
                  }`}
                >
                  {tech}
                </span>
              ))}
              {techList.length > 5 && (
                <span className={`px-1.5 py-0.5 font-mono text-[10px] font-bold ${textFaint}`}>
                  +{techList.length - 5}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`px-4 py-2 font-mono text-[11px] font-black uppercase tracking-[0.14em] inline-flex items-center gap-1.5 border transition-all duration-150 hover:-translate-y-0.5 ${
                    isCrimson
                      ? "bg-[#f4f0e8] text-[#0e0f15] border-[#f4f0e8] hover:bg-white"
                      : "bg-[#151413] text-[#f6f2ea] border-[#151413] hover:bg-black"
                  }`}
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>Repo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 font-mono text-[11px] font-black uppercase tracking-[0.14em] inline-flex items-center gap-1.5 border transition-all duration-150 hover:-translate-y-0.5"
                  style={{ backgroundColor: accent, borderColor: accent, color: badgeFg }}
                >
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-current" />
                  </span>
                  <span>Live</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </TicketFrameCard>
    )
  }

  // PRESS GRID CARD — compact die-cut stub for 2-column gallery
  return (
    <TicketFrameCard
      id={project.id}
      variant={variant}
      seedKey={`${project.id}-${project.title}`}
      accent={accent}
      cornerRadius={20}
      plateMask="edges"
      plateOpacity={isCrimson ? 0.5 : 0.36}
      splats={showSplats ? 1 : 0}
      tilt={tilt}
      onHoverChange={setHovered}
      className={`scroll-mt-28 h-full ${className}`}
      contentClassName="p-5 sm:p-6 flex flex-col justify-between gap-4"
    >
      <div className="space-y-4">
        {/* Top Ticket Stub Header */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b" style={ruleStyle}>
          <div className="flex items-center gap-2 flex-wrap min-w-0">
            <span
              className="px-2 py-0.5 font-mono text-[10px] font-black uppercase tracking-[0.16em]"
              style={{ backgroundColor: accent, color: badgeFg }}
            >
              Nº {num}
            </span>
            <span className={`font-mono text-[10px] font-bold uppercase tracking-[0.14em] truncate ${textMuted}`}>
              {project.category}
            </span>
          </div>

          {showBarcode && (
            <div className="w-[96px] shrink-0">
              <div className={textPrimary}>
                <TicketBarcode code={barcodeText} width={96} height={11} accent={accent} active={hovered} />
              </div>
              <div className={`mt-1 flex justify-between font-mono text-[8px] font-bold uppercase tracking-[0.12em] ${textFaint}`}>
                <span>{hovered ? "ACTIVE" : "STUB"}</span>
                <span>{totalStr ? `${num}/${totalStr}` : `Nº ${num}`}</span>
              </div>
            </div>
          )}
        </div>

        {/* Title & Tagline */}
        <div className="space-y-1.5">
          <h3 className={`text-xl sm:text-2xl font-black uppercase tracking-[-0.025em] leading-[1.04] ${textPrimary}`}>
            {project.title}
          </h3>
          {project.tagline && (
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.05em]" style={{ color: accent }}>
              {project.tagline}
            </p>
          )}
        </div>

        {/* Editorial Body */}
        <p className={`text-xs sm:text-[13px] leading-relaxed ${textMuted}`}>{project.description}</p>

        {/* Engineering Highlights */}
        {features.length > 0 && (
          <ul className={`space-y-1 text-[11.5px] ${textPrimary}`}>
            {features.slice(0, 3).map((feat, i) => (
              <li key={i} className="flex items-start gap-2 leading-snug">
                <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: accent }} />
                <span className="opacity-85">{feat}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Metrics Strip */}
        {metrics.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {metrics.map((m, i) => (
              <span
                key={i}
                className="px-2 py-0.5 font-mono text-[10px] font-bold border border-dashed"
                style={{
                  borderColor: hexToRgba(accent, isCrimson ? 0.45 : 0.35),
                  backgroundColor: hexToRgba(accent, isCrimson ? 0.08 : 0.05),
                }}
              >
                <span style={{ color: accent }} className="mr-1">
                  ✦
                </span>
                {m}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Perforated Footer */}
      <div
        className="pt-3.5 border-t border-dashed flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        style={ruleStyle}
      >
        <div className="flex flex-wrap gap-1">
          {techList.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className={`px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.06em] border ${
                isCrimson
                  ? "border-[#f4f0e8]/18 text-[#f4f0e8]/75"
                  : "border-[#151413]/22 text-[#151413]/80"
              }`}
            >
              {tech}
            </span>
          ))}
          {techList.length > 3 && (
            <span className={`px-1 py-0.5 font-mono text-[9.5px] font-bold ${textFaint}`}>
              +{techList.length - 3}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={`px-3 py-1.5 font-mono text-[10.5px] font-black uppercase tracking-[0.12em] inline-flex items-center gap-1 border transition-all hover:-translate-y-0.5 ${
                isCrimson
                  ? "bg-[#f4f0e8] text-[#0e0f15] border-[#f4f0e8] hover:bg-white"
                  : "bg-[#151413] text-[#f6f2ea] border-[#151413] hover:bg-black"
              }`}
            >
              <GithubIcon className="w-3 h-3" />
              <span>Repo</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 font-mono text-[10.5px] font-black uppercase tracking-[0.12em] inline-flex items-center gap-1.5 border transition-all hover:-translate-y-0.5"
              style={{ backgroundColor: accent, borderColor: accent, color: badgeFg }}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-current" />
              </span>
              <span>Live</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </TicketFrameCard>
  )
}
