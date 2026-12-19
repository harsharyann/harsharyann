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

/** Playful hand-drawn sparkle doodle accent */
function SparkleDoodle({ color, className = "" }: { color: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`pointer-events-none select-none ${className}`} fill="none" aria-hidden="true">
      <path
        d="M12 2L14.2 9.4L22 12L14.2 14.6L12 22L9.8 14.6L2 12L9.8 9.4L12 2Z"
        fill={color}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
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

  const textPrimary = isCrimson ? "text-white" : "text-black"
  const textMuted = isCrimson ? "text-stone-300" : "text-stone-700"
  const textFaint = isCrimson ? "text-stone-400" : "text-stone-500"
  const borderInk = isCrimson ? "border-white/80" : "border-black"
  const ruleStyle: React.CSSProperties = {
    borderColor: isCrimson ? hexToRgba(accent, 0.4) : "rgba(0,0,0,0.22)",
  }

  const techList = project.technologies || []
  const features = project.features || []
  const metrics = project.metrics || []

  if (layout === "featured") {
    return (
      <div className="relative pt-2">
        {/* Hand-drawn tilted washi tape sticker pinned to top edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-0.5 right-12 z-30 w-20 h-4.5 rounded-[2px] border border-dashed border-black/45 dark:border-white/45 rotate-[2.5deg] shadow-[1.5px_1.5px_0_rgba(0,0,0,0.18)]"
          style={{
            background: `repeating-linear-gradient(-45deg, ${hexToRgba(accent, 0.48)}, ${hexToRgba(accent, 0.48)} 5px, ${hexToRgba(accent, 0.25)} 5px, ${hexToRgba(accent, 0.25)} 10px)`,
          }}
        />

        <TicketFrameCard
          id={project.id}
          variant={variant}
          seedKey={`${project.id}-${project.title}`}
          accent={accent}
          cornerRadius={28}
          plateMask="left"
          plateOpacity={isCrimson ? 0.36 : 0.24}
          splats={showSplats ? (isCrimson ? 1 : 2) : 0}
          tilt={tilt}
          onHoverChange={setHovered}
          className={`scroll-mt-28 w-full ${className}`}
          contentClassName="flex flex-col lg:flex-row min-h-[340px] lg:min-h-[385px]"
        >
          {/* LEFT STUB — big playful numeral + sparkle doodle + category sticker */}
          <div
            className="relative lg:w-[31%] shrink-0 p-6 sm:p-8 flex flex-col justify-between border-b-2 lg:border-b-0 lg:border-r-2 border-dashed"
            style={ruleStyle}
          >
            {/* Registration dot ticks on tear seam */}
            <span
              aria-hidden="true"
              className="hidden lg:block absolute top-3 -right-[5px] w-2 h-2 rounded-full pointer-events-none border border-black"
              style={{ backgroundColor: accent }}
            />
            <span
              aria-hidden="true"
              className="hidden lg:block absolute bottom-3 -right-[5px] w-2 h-2 rounded-full pointer-events-none border border-black"
              style={{ backgroundColor: accent }}
            />

            <div className="flex items-center justify-between gap-2">
              <div className={`font-mono text-[10px] font-black uppercase tracking-[0.18em] leading-snug ${textMuted}`}>
                <div>PROJECT</div>
                <div style={{ color: accent }}>Nº {num}</div>
              </div>
              <SparkleDoodle color={accent} className={`w-5 h-5 ${textPrimary} animate-spark-glow`} />
            </div>

            {/* Oversized sketchbook layered numeral */}
            <div className="my-6 lg:my-0 relative select-none" aria-hidden="true">
              <span
                className="block font-black leading-[0.82] tracking-[-0.06em]"
                style={{
                  fontSize: "clamp(5.2rem, 10.5vw, 8rem)",
                  color: accent,
                  opacity: isCrimson ? 0.55 : 0.3,
                  transform: hovered ? "translate(6px, 5px) rotate(-2deg)" : "translate(4px, 3px) rotate(-1deg)",
                  transition: "transform 250ms cubic-bezier(0.3,1.4,0.5,1)",
                }}
              >
                {num}
              </span>
              <span
                className={`block absolute inset-0 font-black leading-[0.82] tracking-[-0.06em] ${textPrimary}`}
                style={{
                  fontSize: "clamp(5.2rem, 10.5vw, 8rem)",
                  transform: hovered ? "rotate(-2deg)" : "rotate(-1deg)",
                  transition: "transform 250ms cubic-bezier(0.3,1.4,0.5,1)",
                }}
              >
                {num}
              </span>
            </div>

            {/* Bottom category pill + key metrics */}
            <div className="space-y-3">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 ${borderInk} text-[10px] font-mono font-black uppercase tracking-[0.12em]`}
                style={{
                  backgroundColor: accent,
                  color: badgeFg,
                  boxShadow: isCrimson ? "2px 2px 0 #ffffff" : "2px 2px 0 #000000",
                }}
              >
                <span>✦</span>
                <span>{project.category || "BUILD"}</span>
              </span>

              {metrics.length > 0 && (
                <div className={`pt-0.5 font-mono text-[10.5px] leading-snug space-y-1 ${textMuted}`}>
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

          {/* RIGHT BLOCK — barcode, bold headline, highlights, rounded tech pills, Neo-Brutalist CTAs */}
          <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between gap-6">
            {/* Top metadata rail */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-3.5 border-b-2 border-dashed" style={ruleStyle}>
              <div className={`font-mono text-[10px] font-bold uppercase tracking-[0.14em] leading-tight ${textMuted}`}>
                <div>VERIFIED BUILD</div>
                <div className={textFaint}>{totalStr ? `PROJECT ${num} OF ${totalStr}` : `ARCHIVE Nº ${num}`}</div>
              </div>

              {showBarcode && (
                <div className="w-[144px] shrink-0">
                  <div className={textPrimary}>
                    <TicketBarcode code={barcodeText} width={144} height={14} accent={accent} active={hovered} />
                  </div>
                  <div className={`mt-1 flex justify-between font-mono text-[9px] font-black uppercase tracking-[0.14em] ${textFaint}`}>
                    <span>{hovered ? "ACTIVE" : "READY"}</span>
                    <span>Nº {num}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Headline + hand-drawn mini accent bar + copy */}
            <div className="space-y-3">
              <div>
                <h3 className={`text-2xl sm:text-4xl font-black uppercase tracking-[-0.025em] leading-[1.0] ${textPrimary}`}>
                  {project.title}
                </h3>
                {project.tagline && (
                  <p
                    className="mt-2 font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.04em]"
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
                <ul className={`pt-1 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1.5 text-xs ${textPrimary}`}>
                  {features.slice(0, 4).map((feat, i) => (
                    <li key={i} className="flex items-start gap-2 leading-snug font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: accent }} />
                      <span className="opacity-90">{feat}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Perforated Footer: Sketchbook Tech Pills + Neo-Brutalist Buttons */}
            <div
              className="pt-4 border-t-2 border-dashed flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              style={ruleStyle}
            >
              <div className="flex flex-wrap gap-1.5">
                {techList.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-[0.04em] border-[1.5px] ${
                      isCrimson
                        ? "border-white/35 text-stone-100 bg-white/[0.06]"
                        : "border-black/80 text-black bg-white shadow-[1.5px_1.5px_0_rgba(0,0,0,0.85)]"
                    }`}
                  >
                    {tech}
                  </span>
                ))}
                {techList.length > 5 && (
                  <span className={`px-1.5 py-0.5 font-mono text-[10px] font-black ${textFaint}`}>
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
                    className={`px-4 py-2 rounded-xl font-mono text-[11px] font-black uppercase tracking-[0.08em] inline-flex items-center gap-1.5 border-2 transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0.5 ${
                      isCrimson
                        ? "bg-white text-black border-white shadow-[3px_3px_0_rgba(255,255,255,0.45)]"
                        : "bg-black text-white border-black"
                    }`}
                    style={!isCrimson ? { boxShadow: `3px 3px 0 ${accent}` } : undefined}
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
                    className={`px-4 py-2 rounded-xl font-mono text-[11px] font-black uppercase tracking-[0.08em] inline-flex items-center gap-1.5 border-2 ${borderInk} transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0.5`}
                    style={{
                      backgroundColor: accent,
                      color: badgeFg,
                      boxShadow: isCrimson ? "3px 3px 0 #ffffff" : "3px 3px 0 #000000",
                    }}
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
      </div>
    )
  }

  // GRID CARD — crisp sketchbook die-cut stub with washi tape & pill badges
  return (
    <div className="relative pt-2 h-full">
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-0.5 right-8 z-30 w-16 h-3.5 rounded-[2px] border border-dashed border-black/45 dark:border-white/45 rotate-[2deg]"
        style={{
          background: `repeating-linear-gradient(-45deg, ${hexToRgba(accent, 0.45)}, ${hexToRgba(accent, 0.45)} 4px, ${hexToRgba(accent, 0.2)} 4px, ${hexToRgba(accent, 0.2)} 8px)`,
        }}
      />

      <TicketFrameCard
        id={project.id}
        variant={variant}
        seedKey={`${project.id}-${project.title}`}
        accent={accent}
        cornerRadius={20}
        plateMask="edges"
        plateOpacity={isCrimson ? 0.34 : 0.22}
        splats={showSplats ? 1 : 0}
        tilt={tilt}
        onHoverChange={setHovered}
        className={`scroll-mt-28 h-full ${className}`}
        contentClassName="p-5 sm:p-6 flex flex-col justify-between gap-4"
      >
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3 pb-3 border-b-2 border-dashed" style={ruleStyle}>
            <div className="flex items-center gap-2 flex-wrap min-w-0">
              <span
                className={`px-2.5 py-0.5 rounded-full border-2 ${borderInk} font-mono text-[10px] font-black uppercase tracking-[0.1em]`}
                style={{
                  backgroundColor: accent,
                  color: badgeFg,
                  boxShadow: isCrimson ? "1.5px 1.5px 0 #fff" : "1.5px 1.5px 0 #000",
                }}
              >
                Nº {num}
              </span>
              <span className={`font-mono text-[10px] font-bold uppercase tracking-[0.1em] truncate ${textMuted}`}>
                {project.category}
              </span>
            </div>

            {showBarcode && (
              <div className="w-[92px] shrink-0">
                <div className={textPrimary}>
                  <TicketBarcode code={barcodeText} width={92} height={11} accent={accent} active={hovered} />
                </div>
                <div className={`mt-1 flex justify-between font-mono text-[8px] font-bold uppercase tracking-[0.1em] ${textFaint}`}>
                  <span>{hovered ? "ACTIVE" : "STUB"}</span>
                  <span>{totalStr ? `${num}/${totalStr}` : `Nº ${num}`}</span>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <h3 className={`text-xl sm:text-2xl font-black uppercase tracking-[-0.02em] leading-[1.05] ${textPrimary}`}>
              {project.title}
            </h3>
            {project.tagline && (
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.04em]" style={{ color: accent }}>
                {project.tagline}
              </p>
            )}
          </div>

          <p className={`text-xs sm:text-[13px] leading-relaxed ${textMuted}`}>{project.description}</p>

          {features.length > 0 && (
            <ul className={`space-y-1 text-[11.5px] ${textPrimary}`}>
              {features.slice(0, 3).map((feat, i) => (
                <li key={i} className="flex items-start gap-2 leading-snug font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: accent }} />
                  <span className="opacity-88">{feat}</span>
                </li>
              ))}
            </ul>
          )}

          {metrics.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {metrics.map((m, i) => (
                <span
                  key={i}
                  className="px-2.5 py-0.5 rounded-lg font-mono text-[10px] font-bold border border-dashed"
                  style={{
                    borderColor: hexToRgba(accent, isCrimson ? 0.55 : 0.45),
                    backgroundColor: hexToRgba(accent, isCrimson ? 0.12 : 0.08),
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

        <div
          className="pt-3.5 border-t-2 border-dashed flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          style={ruleStyle}
        >
          <div className="flex flex-wrap gap-1">
            {techList.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className={`px-2 py-0.5 rounded-full font-mono text-[9.5px] font-bold uppercase border-[1.5px] ${
                  isCrimson
                    ? "border-white/30 text-stone-200 bg-white/[0.05]"
                    : "border-black/75 text-black bg-white shadow-[1px_1px_0_#000]"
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
                className={`px-3 py-1.5 rounded-xl font-mono text-[10.5px] font-black uppercase tracking-[0.06em] inline-flex items-center gap-1 border-2 transition-all hover:-translate-y-0.5 ${
                  isCrimson
                    ? "bg-white text-black border-white shadow-[2px_2px_0_rgba(255,255,255,0.4)]"
                    : "bg-black text-white border-black"
                }`}
                style={!isCrimson ? { boxShadow: `2px 2px 0 ${accent}` } : undefined}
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
                className={`px-3 py-1.5 rounded-xl font-mono text-[10.5px] font-black uppercase tracking-[0.06em] inline-flex items-center gap-1.5 border-2 ${borderInk} transition-all hover:-translate-y-0.5`}
                style={{
                  backgroundColor: accent,
                  color: badgeFg,
                  boxShadow: isCrimson ? "2px 2px 0 #fff" : "2px 2px 0 #000",
                }}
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
    </div>
  )
}
