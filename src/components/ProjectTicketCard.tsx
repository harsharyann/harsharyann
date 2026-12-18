"use client"

import * as React from "react"
import { Project } from "@/data/portfolioData"
import { ArrowUpRight, CheckCircle2, Droplets } from "lucide-react"
import { GithubIcon } from "@/components/SocialIcons"
import { TicketVariant } from "@/components/ui/engraved-ticket"
import {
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
  className?: string
}

export function ProjectTicketCard({
  project,
  index,
  total,
  variant,
  layout = "grid",
  className = "",
}: ProjectTicketCardProps) {
  const [hovered, setHovered] = React.useState(false)
  const [sprayKey, setSprayKey] = React.useState(0)

  const isCrimson = variant === "crimson"
  const accent = resolveTicketAccent(project.category, project.color, variant, index)
  const num = String(index + 1).padStart(2, "0")
  const totalStr = total ? String(total).padStart(2, "0") : ""
  const barcodeText = `${project.id || project.title}-${num}`

  const textPrimary = isCrimson ? "text-[#f1eee8]" : "text-[#161412]"
  const textMuted = isCrimson ? "text-[#f1eee8]/70" : "text-[#161412]/70"
  const textFaint = isCrimson ? "text-[#f1eee8]/50" : "text-[#161412]/52"
  const ruleClass = isCrimson ? "border-[#d9241c]/35" : "border-[#161412]/22"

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
        plateOpacity={isCrimson ? 0.66 : 0.56}
        splats={isCrimson ? 0 : 3}
        sprayKey={sprayKey}
        tilt={3.5}
        onHoverChange={setHovered}
        className={`scroll-mt-28 w-full ${className}`}
        contentClassName="flex flex-col lg:flex-row min-h-[360px] lg:min-h-[400px]"
      >
        {/* LEFT SPECIMEN STUB — engraved plate focal area with giant serial numeral */}
        <div
          className={`relative lg:w-[32%] shrink-0 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-dashed ${ruleClass}`}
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

          <div className="flex items-start justify-between gap-2">
            <div className={`font-mono text-[10px] font-black uppercase tracking-[0.2em] leading-snug ${textMuted}`}>
              <div>EDITION</div>
              <div style={{ color: accent }}>PROJ · Nº {num}</div>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setSprayKey((k) => k + 1)
              }}
              title="Re-spray ink mark"
              aria-label="Re-spray ink mark"
              className={`p-1.5 border transition-all cursor-pointer hover:scale-105 active:scale-95 ${
                isCrimson
                  ? "border-[#f1eee8]/20 text-[#f1eee8]/60 hover:text-[#f1eee8] hover:border-[#d9241c]"
                  : "border-[#161412]/25 text-[#161412]/60 hover:text-[#161412] hover:border-[#161412]"
              }`}
            >
              <Droplets className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Oversized misregistered press numeral */}
          <div className="my-6 lg:my-0 relative select-none" aria-hidden="true">
            <span
              className="block font-black leading-[0.82] tracking-[-0.06em]"
              style={{
                fontSize: "clamp(5.2rem, 11vw, 8.2rem)",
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
              style={{
                fontSize: "clamp(5.2rem, 11vw, 8.2rem)",
              }}
            >
              {num}
            </span>
          </div>

          {/* Bottom stub info */}
          <div className="space-y-2.5">
            <span
              className="inline-block px-2.5 py-1 text-[10px] font-mono font-black uppercase tracking-[0.16em]"
              style={{
                backgroundColor: accent,
                color: isCrimson && (accent === "#f59e0b" || accent === "#10b981") ? "#110d0d" : "#f5f2ec",
              }}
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
          <div className={`flex flex-wrap items-start justify-between gap-4 pb-4 border-b ${ruleClass}`}>
            <div className={`font-mono text-[10px] font-bold uppercase tracking-[0.16em] leading-tight ${textMuted}`}>
              <div>VERIFIED BUILD</div>
              <div className={textFaint}>{totalStr ? `STUB ${num} OF ${totalStr}` : `ARCHIVE Nº ${num}`}</div>
            </div>

            <div className="w-[148px] shrink-0">
              <div className={textPrimary}>
                <TicketBarcode code={barcodeText} width={148} height={14} accent={accent} active={hovered} />
              </div>
              <div className={`mt-1 flex justify-between font-mono text-[9px] font-black uppercase tracking-[0.14em] ${textFaint}`}>
                <span>{hovered ? "INSPECT" : "READY"}</span>
                <span>Nº {num}</span>
              </div>
            </div>
          </div>

          {/* Headline + tagline + description */}
          <div className="space-y-3">
            <div>
              <h3
                className={`text-2xl sm:text-4xl font-black uppercase tracking-[-0.03em] leading-[0.98] ${textPrimary}`}
              >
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

          {/* Footer: Tech stack + Press CTA stamps */}
          <div className={`pt-4 border-t border-dashed ${ruleClass} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
            <div className="flex flex-wrap gap-1.5">
              {techList.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className={`px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] border ${
                    isCrimson
                      ? "border-[#f1eee8]/20 text-[#f1eee8]/80 bg-[#f1eee8]/[0.04]"
                      : "border-[#161412]/25 text-[#161412]/85 bg-[#161412]/[0.03]"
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
                      ? "bg-[#f1eee8] text-[#100c0c] border-[#f1eee8] hover:bg-white"
                      : "bg-[#161412] text-[#ece9e3] border-[#161412] hover:bg-black"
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
                  className="px-4 py-2 font-mono text-[11px] font-black uppercase tracking-[0.14em] inline-flex items-center gap-1.5 border transition-all duration-150 hover:-translate-y-0.5 text-[#f5f2ec]"
                  style={{
                    backgroundColor: accent,
                    borderColor: accent,
                  }}
                >
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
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
      plateOpacity={isCrimson ? 0.56 : 0.42}
      splats={isCrimson ? 0 : 2}
      sprayKey={sprayKey}
      tilt={4}
      onHoverChange={setHovered}
      className={`scroll-mt-28 h-full ${className}`}
      contentClassName="p-5 sm:p-6 flex flex-col justify-between gap-4"
    >
      <div className="space-y-4">
        {/* Top Ticket Stub Header */}
        <div className={`flex items-start justify-between gap-3 pb-3 border-b ${ruleClass}`}>
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className="px-2 py-0.5 font-mono text-[10px] font-black uppercase tracking-[0.16em]"
                style={{
                  backgroundColor: accent,
                  color: isCrimson && (accent === "#f59e0b" || accent === "#10b981") ? "#110d0d" : "#f5f2ec",
                }}
              >
                Nº {num}
              </span>
              <span className={`font-mono text-[10px] font-bold uppercase tracking-[0.14em] truncate ${textMuted}`}>
                {project.category}
              </span>
            </div>
          </div>

          <div className="w-[100px] shrink-0">
            <div className={textPrimary}>
              <TicketBarcode code={barcodeText} width={100} height={11} accent={accent} active={hovered} />
            </div>
            <div className={`mt-1 flex justify-between font-mono text-[8px] font-bold uppercase tracking-[0.12em] ${textFaint}`}>
              <span>{hovered ? "ACTIVE" : "STUB"}</span>
              <span>{totalStr ? `${num}/${totalStr}` : `Nº ${num}`}</span>
            </div>
          </div>
        </div>

        {/* Title & Tagline */}
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className={`text-xl sm:text-2xl font-black uppercase tracking-[-0.025em] leading-[1.04] ${textPrimary}`}>
              {project.title}
            </h3>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setSprayKey((k) => k + 1)
              }}
              title="Re-spray ink mark"
              aria-label="Re-spray ink mark"
              className={`p-1 shrink-0 transition-opacity cursor-pointer ${textFaint} hover:opacity-100`}
            >
              <Droplets className="w-3.5 h-3.5" />
            </button>
          </div>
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
                className={`px-2 py-0.5 font-mono text-[10px] font-bold border border-dashed ${
                  isCrimson
                    ? "border-[#d9241c]/45 text-[#f1eee8]/90 bg-[#d9241c]/[0.08]"
                    : "border-[#161412]/30 text-[#161412] bg-[#161412]/[0.04]"
                }`}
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
      <div className={`pt-3.5 border-t border-dashed ${ruleClass} flex flex-col sm:flex-row sm:items-center justify-between gap-3`}>
        <div className="flex flex-wrap gap-1">
          {techList.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className={`px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.06em] border ${
                isCrimson
                  ? "border-[#f1eee8]/18 text-[#f1eee8]/75"
                  : "border-[#161412]/22 text-[#161412]/80"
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
                  ? "bg-[#f1eee8] text-[#100c0c] border-[#f1eee8] hover:bg-white"
                  : "bg-[#161412] text-[#ece9e3] border-[#161412] hover:bg-black"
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
              className="px-3 py-1.5 font-mono text-[10.5px] font-black uppercase tracking-[0.12em] inline-flex items-center gap-1.5 border transition-all hover:-translate-y-0.5 text-[#f5f2ec]"
              style={{
                backgroundColor: accent,
                borderColor: accent,
              }}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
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
