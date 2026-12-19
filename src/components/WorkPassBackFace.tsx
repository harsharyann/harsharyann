"use client"

import React from "react"
import { ArrowUpRight } from "lucide-react"
import type { Experience, PortfolioData } from "@/data/portfolioData"
import { formatExperiencePeriod } from "@/lib/experiencePeriod"

export type WorkPassBackMode = "auto" | "impact" | "overview" | "both" | "skills" | "custom"
export type WorkPassBackLayout = "editorial" | "cards" | "dossier"
export type WorkPassBackTheme = "obsidian" | "paper" | "emerald" | "glass"

interface WorkPassBackFaceProps {
  exp: Experience
  personal?: PortfolioData["personal"]
  highlights: string[]
  skills: string[]
  isPreview?: boolean
}

const THEME_CLASSES: Record<
  WorkPassBackTheme,
  {
    root: string
    frame: string
    accent: string
    muted: string
    body: string
    divider: string
    subBox: string
    skillPill: string
  }
> = {
  obsidian: {
    root: "bg-[#141519] text-[#f5f2eb]",
    frame: "border-white/[0.08]",
    accent: "text-[#c9a96e]",
    muted: "text-stone-400",
    body: "text-stone-300",
    divider: "border-white/10",
    subBox: "bg-white/[0.04] border-white/10",
    skillPill: "bg-white/[0.08] border-white/15 text-stone-200",
  },
  paper: {
    root: "bg-[#faf8f3] text-[#171717]",
    frame: "border-[#171717]/15",
    accent: "text-[#854d0e]",
    muted: "text-stone-600",
    body: "text-stone-800",
    divider: "border-[#171717]/15",
    subBox: "bg-white/90 border-[#171717]/15",
    skillPill: "bg-white border-[#171717]/20 text-[#171717]",
  },
  emerald: {
    root: "bg-[#08221b] text-[#ecfdf5]",
    frame: "border-emerald-300/15",
    accent: "text-[#6ee7b7]",
    muted: "text-emerald-200/70",
    body: "text-emerald-50/90",
    divider: "border-emerald-300/15",
    subBox: "bg-emerald-400/[0.07] border-emerald-300/20",
    skillPill: "bg-emerald-400/15 border-emerald-300/25 text-emerald-100",
  },
  glass: {
    root: "bg-gradient-to-br from-[#1f2638] via-[#121624] to-[#0a0d16] text-slate-100",
    frame: "border-white/20",
    accent: "text-sky-300",
    muted: "text-slate-400",
    body: "text-slate-200",
    divider: "border-white/15",
    subBox: "bg-white/[0.06] border-white/15 backdrop-blur-md",
    skillPill: "bg-sky-400/15 border-sky-300/25 text-sky-100",
  },
}

export function WorkPassBackFace({
  exp,
  personal,
  highlights,
  skills,
  isPreview = false,
}: WorkPassBackFaceProps) {
  const modeRaw =
    exp.backContentModeOverride && exp.backContentModeOverride !== "inherit"
      ? exp.backContentModeOverride
      : personal?.workPassBackMode || "auto"
  const mode = (["auto", "impact", "overview", "both", "skills", "custom"].includes(modeRaw)
    ? modeRaw
    : "auto") as WorkPassBackMode

  const layoutRaw =
    exp.backLayoutOverride && exp.backLayoutOverride !== "inherit"
      ? exp.backLayoutOverride
      : personal?.workPassBackLayout || "editorial"
  const layout = (["editorial", "cards", "dossier"].includes(layoutRaw)
    ? layoutRaw
    : "editorial") as WorkPassBackLayout

  const themeRaw =
    exp.backThemeOverride && exp.backThemeOverride !== "inherit"
      ? exp.backThemeOverride
      : personal?.workPassBackTheme || "obsidian"
  const themeKey = (["obsidian", "paper", "emerald", "glass"].includes(themeRaw)
    ? themeRaw
    : "obsidian") as WorkPassBackTheme
  const t = THEME_CLASSES[themeKey]

  const showHeader = exp.showBackHeaderOverride ?? (personal?.showWorkPassBackHeader !== false)
  const showSkills = exp.showBackSkillsOverride ?? (personal?.showWorkPassBackSkills !== false)
  const showFooter = exp.showBackFooterOverride ?? (personal?.showWorkPassBackFooter !== false)
  const canFlip = exp.enableFlipOverride ?? (personal?.enableWorkPassFlip !== false)

  const resolvedMode: Exclude<WorkPassBackMode, "auto"> =
    mode === "auto" ? (highlights.length > 0 ? "impact" : "overview") : mode

  const customNote =
    (exp.backCustomNote || "").trim() ||
    (personal?.workPassBackCustomNote || "").trim() ||
    exp.description ||
    "Details coming soon."

  const customHeading =
    (exp.backCustomHeading || "").trim() ||
    (personal?.workPassBackCustomHeading || "Note").trim() ||
    "Note"

  const headerLabel =
    resolvedMode === "impact"
      ? "Impact"
      : resolvedMode === "overview"
      ? "Overview"
      : resolvedMode === "both"
      ? "Role Brief"
      : resolvedMode === "skills"
      ? "Tech Stack"
      : customHeading

  const renderContent = () => {
    // ── DOSSIER SPEC SHEET LAYOUT ──
    if (layout === "dossier") {
      return (
        <div className="space-y-1.5 font-mono text-[8.5px]">
          <div className={`p-1.5 rounded-md border ${t.subBox} flex items-center justify-between gap-2`}>
            <span className={`${t.accent} uppercase font-bold`}>Role</span>
            <span className={`${t.body} font-semibold truncate text-right`}>{exp.role}</span>
          </div>
          {exp.location && (
            <div className={`p-1.5 rounded-md border ${t.subBox} flex items-center justify-between gap-2`}>
              <span className={`${t.accent} uppercase font-bold`}>Loc</span>
              <span className={`${t.body} truncate text-right`}>{exp.location}</span>
            </div>
          )}
          <div className={`p-2 rounded-md border ${t.subBox}`}>
            <span className={`${t.accent} uppercase font-bold block mb-0.5`}>{headerLabel}</span>
            {resolvedMode === "skills" ? (
              <div className="flex flex-wrap gap-1 pt-0.5">
                {(skills.length > 0 ? skills.slice(0, 6) : ["General"]).map((s) => (
                  <span key={s} className={`px-1.5 py-0.5 rounded border text-[8px] ${t.skillPill}`}>
                    {s}
                  </span>
                ))}
              </div>
            ) : resolvedMode === "impact" && highlights.length > 0 ? (
              <p className={`font-sans text-[9px] leading-snug ${t.body} line-clamp-4`}>
                • {highlights[0]}
              </p>
            ) : resolvedMode === "custom" ? (
              <p className={`font-sans text-[9px] leading-snug ${t.body} line-clamp-4`}>
                {customNote}
              </p>
            ) : (
              <p className={`font-sans text-[9px] leading-snug ${t.body} line-clamp-4`}>
                {exp.description || highlights[0] || "Details coming soon."}
              </p>
            )}
          </div>
        </div>
      )
    }

    // ── MINI-CARDS LAYOUT ──
    if (layout === "cards") {
      if (resolvedMode === "skills") {
        return (
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {(skills.length > 0 ? skills.slice(0, 6) : ["Python", "Analytics"]).map((s) => (
              <span
                key={s}
                className={`px-2 py-1 rounded-md border font-mono text-[8.5px] font-bold ${t.skillPill}`}
              >
                {s}
              </span>
            ))}
          </div>
        )
      }

      if (resolvedMode === "both") {
        return (
          <div className="space-y-1.5">
            {exp.description && (
              <div className={`p-2 rounded-lg border ${t.subBox} text-[9px] leading-snug ${t.body} line-clamp-2`}>
                {exp.description}
              </div>
            )}
            {highlights.slice(0, 2).map((h, i) => (
              <div key={i} className={`p-1.5 rounded-lg border ${t.subBox} text-[9px] leading-snug ${t.body} line-clamp-2`}>
                • {h}
              </div>
            ))}
          </div>
        )
      }

      if (resolvedMode === "impact" && highlights.length > 0) {
        return (
          <div className="space-y-1.5">
            {highlights.slice(0, 2).map((h, i) => (
              <div key={i} className={`p-2 rounded-lg border ${t.subBox} text-[9px] leading-snug ${t.body} line-clamp-3`}>
                • {h}
              </div>
            ))}
          </div>
        )
      }

      return (
        <div className={`p-2.5 rounded-lg border ${t.subBox} text-[9.5px] leading-relaxed ${t.body} line-clamp-5`}>
          {resolvedMode === "custom" ? customNote : exp.description || "Details coming soon."}
        </div>
      )
    }

    // ── EDITORIAL CLASSIC LAYOUT (Default) ──
    if (resolvedMode === "skills") {
      return (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1.5">
            {(skills.length > 0 ? skills.slice(0, 6) : ["General"]).map((s) => (
              <span
                key={s}
                className={`px-2 py-0.5 rounded-md border font-mono text-[8.5px] font-semibold ${t.skillPill}`}
              >
                {s}
              </span>
            ))}
          </div>
          {exp.description && (
            <p className={`text-[9px] leading-snug ${t.muted} line-clamp-2`}>
              {exp.description}
            </p>
          )}
        </div>
      )
    }

    if (resolvedMode === "both") {
      return (
        <div className="space-y-1.5">
          {exp.description && (
            <p className={`text-[9px] leading-snug ${t.body} line-clamp-2`}>
              {exp.description}
            </p>
          )}
          {highlights.length > 0 && (
            <ul className="space-y-1 pt-0.5">
              {highlights.slice(0, 2).map((h, i) => (
                <li key={i} className={`text-[9px] leading-snug ${t.muted} line-clamp-2`}>
                  • {h}
                </li>
              ))}
            </ul>
          )}
        </div>
      )
    }

    if (resolvedMode === "impact" && highlights.length > 0) {
      return (
        <ul className="space-y-1.5">
          {highlights.slice(0, 2).map((h, i) => (
            <li key={i} className={`text-[9.5px] leading-relaxed ${t.body} line-clamp-3`}>
              • {h}
            </li>
          ))}
        </ul>
      )
    }

    return (
      <p className={`text-[9.5px] leading-relaxed ${t.body} line-clamp-6`}>
        {resolvedMode === "custom" ? customNote : exp.description || "Details coming soon."}
      </p>
    )
  }

  return (
    <div className={`relative h-full w-full ${t.root} flex flex-col justify-between p-4 pt-6 select-none`}>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-2.5 rounded-[8px] border ${t.frame}`}
      />

      <div className="relative space-y-2.5 pt-1 min-h-0">
        {showHeader && (
          <div className={`flex items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-[0.18em] ${t.accent} border-b ${t.divider} pb-2`}>
            <span>{headerLabel}</span>
            <span className={`${t.muted} truncate max-w-[95px]`}>{exp.company}</span>
          </div>
        )}

        {renderContent()}
      </div>

      {(showSkills || showFooter) && (
        <div className={`relative space-y-2 pt-2 border-t ${t.divider}`}>
          {showSkills && resolvedMode !== "skills" && skills.length > 0 && (
            <p className={`font-mono text-[8px] ${t.muted} truncate`}>
              {skills.slice(0, 4).join("  ·  ")}
            </p>
          )}

          {showFooter && (
            <div className="flex items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-wider">
              {exp.companyUrl && !isPreview ? (
                <a
                  href={
                    exp.companyUrl.startsWith("http")
                      ? exp.companyUrl
                      : `https://${exp.companyUrl}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerDown={(e) => e.stopPropagation()}
                  className={`inline-flex items-center gap-1 ${t.accent} hover:underline`}
                >
                  <span>Visit</span>
                  <ArrowUpRight className="w-2.5 h-2.5" />
                </a>
              ) : (
                <span className={t.muted}>{formatExperiencePeriod(exp.period, exp.isCurrent)}</span>
              )}
              <span className={t.muted}>{canFlip ? "Tap to flip" : exp.type || "Pass"}</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
