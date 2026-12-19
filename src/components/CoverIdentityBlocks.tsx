"use client";

import React from "react";
import { Briefcase, FlaskConical, GraduationCap, Rocket } from "lucide-react";
import type { PortfolioData } from "@/data/portfolioData";
import { resolveCoverSkillChips, resolveCoverSkillColor } from "@/lib/coverSkills";

export type CoverBadgeTypeId = "study" | "job" | "internship" | "research";

export const COVER_BADGE_TYPES: {
  id: CoverBadgeTypeId;
  label: string;
  color: string;
  textLight: string;
  textDark: string;
}[] = [
  { id: "study", label: "Study", color: "#06B6D4", textLight: "#0E7490", textDark: "#67E8F9" },
  { id: "job", label: "Job", color: "#10B981", textLight: "#047857", textDark: "#6EE7B7" },
  { id: "internship", label: "Internship", color: "#FB923C", textLight: "#C2410C", textDark: "#FDBA74" },
  { id: "research", label: "Research", color: "#6366F1", textLight: "#4338CA", textDark: "#A5B4FC" },
];

export function resolveCoverBadgeType(personal?: PortfolioData["personal"]): CoverBadgeTypeId {
  const explicit = personal?.coverBadgeType;
  if (explicit === "study" || explicit === "job" || explicit === "internship" || explicit === "research") {
    return explicit;
  }
  const legacyType = (personal?.aboutRoleType || "").trim().toLowerCase();
  if (legacyType === "research") return "research";
  if (legacyType === "internship") return "internship";
  if (legacyType === "academic") return "study";

  const combined = `${personal?.aboutCurrentWork || personal?.role || ""} ${personal?.aboutWorkPlace || ""}`.toLowerCase();
  if (/research|scientist|\blab\b|fellow/.test(combined)) return "research";
  if (/intern|trainee|co-op/.test(combined)) return "internship";
  if (/undergrad|student|study|btech|mtech|phd|degree|university|college|iit|teaching|\bta\b/.test(combined)) return "study";
  if (legacyType === "job") return "job";
  return "study";
}

function CoverBadgeTypeIcon({
  type,
  className = "w-3 h-3 shrink-0",
}: {
  type: CoverBadgeTypeId;
  className?: string;
}) {
  switch (type) {
    case "study":
      return <GraduationCap className={className} aria-hidden="true" />;
    case "job":
      return <Briefcase className={className} aria-hidden="true" />;
    case "internship":
      return <Rocket className={className} aria-hidden="true" />;
    case "research":
      return <FlaskConical className={className} aria-hidden="true" />;
  }
}

export const COVER_NAME_FONTS = [
  { id: "bricolage", label: "Bricolage", family: "'Bricolage Grotesque', system-ui, sans-serif", weight: 800, tracking: "-0.04em" },
  { id: "jakarta", label: "Jakarta", family: "'Plus Jakarta Sans', system-ui, sans-serif", weight: 800, tracking: "-0.04em" },
  { id: "grotesk", label: "Space", family: "'Space Grotesk', system-ui, sans-serif", weight: 700, tracking: "-0.035em" },
  { id: "syne", label: "Syne", family: "'Syne', system-ui, sans-serif", weight: 800, tracking: "-0.03em" },
  { id: "brush", label: "Brush", family: "'Amanojaku', 'Dela Gothic One', system-ui, sans-serif", weight: 900, tracking: "0.03em" },
] as const;

export function smartTitleCase(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return trimmed;
  // Convert all-lowercase single/multi words cleanly (e.g. "undergrad" -> "Undergrad")
  // or all-caps longer strings (e.g. "HARSH ARYAN" -> "Harsh Aryan"), preserving acronyms like "IIT"
  if (trimmed === trimmed.toLowerCase()) {
    return trimmed.replace(/\b\w/g, (c) => c.toUpperCase());
  }
  if (trimmed === trimmed.toUpperCase() && trimmed.length > 3) {
    return trimmed.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
  }
  return trimmed;
}

interface CoverHeroNameProps {
  personal?: PortfolioData["personal"];
  fallback?: string;
  isDark?: boolean;
  compact?: boolean;
  align?: "left" | "center";
  adaptiveColor?: string;
  adaptiveSecondaryColor?: string;
  className?: string;
}

/**
 * Shared configurable hero display name for both Desktop & Mobile covers.
 * Supports 5 curated fonts, hand-drawn curved SVG underline (never clips descenders),
 * clean marker highlight, solid accent word, or minimal plain text.
 * Automatically adapts to the cover photo palette unless overridden in Admin.
 */
export function CoverHeroName({
  personal,
  fallback = "Harsh Aryan",
  isDark = false,
  compact = false,
  align = "left",
  adaptiveColor,
  adaptiveSecondaryColor,
  className = "",
}: CoverHeroNameProps) {
  const fontId = personal?.coverNameFont || "bricolage";
  const fontDef = COVER_NAME_FONTS.find((f) => f.id === fontId) || COVER_NAME_FONTS[0];
  const accentStyle = personal?.coverNameAccentStyle || "underline";
  const customAccent = (personal?.coverNameAccentColor || "").trim();
  const autoAccent = (adaptiveColor || "").trim();
  const autoSecondary = (adaptiveSecondaryColor || "").trim();
  const accentHex = customAccent || autoAccent || (isDark ? "#6366F1" : "#FDE047");
  const accentStrokeHex = customAccent || autoSecondary || (isDark ? "#818CF8" : "#F59E0B");
  const textAccentHex = customAccent || autoAccent || (isDark ? "#FDE047" : "#4F46E5");

  const rawName = (personal?.desktopWordmark || personal?.name || fallback).trim();
  const displayName = fontId === "brush" ? rawName.toUpperCase() : smartTitleCase(rawName);
  const parts = displayName.split(/\s+/);
  const hasTwoWords = parts.length >= 2;
  const lastWord = hasTwoWords ? parts.pop() : displayName;
  const firstPart = hasTwoWords ? parts.join(" ") : "";

  return (
    <h1
      className={`text-[var(--foreground)] select-none ${
        compact
          ? "text-[clamp(2rem,8.8vw,2.75rem)] leading-[1.02]"
          : "text-[clamp(2.65rem,5.2vw,4.45rem)] leading-[0.98]"
      } ${align === "center" ? "text-center" : "text-left"} ${className}`}
      style={{
        fontFamily: fontDef.family,
        fontWeight: fontDef.weight,
        letterSpacing: fontDef.tracking,
      }}
    >
      {firstPart ? <span className="inline-block mr-[0.22em]">{firstPart}</span> : null}
      <span
        className="relative inline-block transition-colors duration-500"
        style={accentStyle === "solid" ? { color: textAccentHex } : undefined}
      >
        {accentStyle === "highlight" && (
          <span
            aria-hidden="true"
            className="absolute -inset-x-1.5 bottom-[8%] h-[36%] -z-10 -rotate-[1.2deg] rounded-[4px] transition-colors duration-500"
            style={{
              backgroundColor: customAccent || autoAccent
                ? `${accentHex}55`
                : isDark
                  ? "rgba(99, 102, 241, 0.42)"
                  : "rgba(253, 224, 71, 0.65)",
            }}
          />
        )}
        <span className="relative z-10">{lastWord}</span>
        {accentStyle === "underline" && (
          <svg
            aria-hidden="true"
            viewBox="0 0 180 18"
            preserveAspectRatio="none"
            className={`pointer-events-none absolute left-[-2%] w-[104%] overflow-visible ${
              compact ? "-bottom-[7px] h-[9px]" : "-bottom-[11px] h-[12px]"
            }`}
          >
            <path
              d="M3 10.5 C46 3.5, 132 3, 177 9.5"
              fill="none"
              stroke={accentHex}
              strokeWidth={compact ? "6" : "7"}
              strokeLinecap="round"
              opacity={isDark ? "0.92" : "0.92"}
              style={{ transition: "stroke 500ms ease" }}
            />
            <path
              d="M8 13.5 C52 7.5, 128 7, 171 12.2"
              fill="none"
              stroke={accentStrokeHex}
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.65"
              style={{ transition: "stroke 500ms ease" }}
            />
          </svg>
        )}
      </span>
    </h1>
  );
}

interface CoverAffiliationBadgeProps {
  personal?: PortfolioData["personal"];
  compact?: boolean;
  className?: string;
}

/**
 * Structured, high-readability affiliation & active role eyebrow badge.
 * Supports 3 Admin-selectable styles: editorial (default), brutalist, inline.
 * Reads strictly from existing verified portfolio fields — no hardcoded claims.
 */
export function CoverAffiliationBadge({
  personal,
  compact = false,
  className = "",
}: CoverAffiliationBadgeProps) {
  const showRole = compact
    ? personal?.showMobileCurrentRole !== false
    : personal?.showDesktopCurrentRole !== false;

  const rawRole = (personal?.aboutCurrentWork || personal?.role || "").trim();
  const workplace = (personal?.aboutWorkPlace || "").trim();

  if (!showRole || (!rawRole && !workplace)) {
    return null;
  }

  const escapedWorkplace = workplace.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const rawDisplayRole =
    workplace && rawRole.toLowerCase().includes(`@ ${workplace.toLowerCase()}`)
      ? rawRole.replace(new RegExp(`\\s*@\\s*${escapedWorkplace}`, "i"), "").trim()
      : rawRole;
  const displayRole = smartTitleCase(rawDisplayRole);

  const customTrackColor = (personal?.coverRoleTrackColor || "").trim();
  const badgeTypeId = resolveCoverBadgeType(personal);
  const badgeTypeMeta = COVER_BADGE_TYPES.find((t) => t.id === badgeTypeId) || COVER_BADGE_TYPES[0];
  const badgeStyle = personal?.coverBadgeStyle || "editorial";
  const accentColor = customTrackColor || badgeTypeMeta.color;
  const fgVars = (
    customTrackColor
      ? { "--badge-fg-light": customTrackColor, "--badge-fg-dark": customTrackColor }
      : { "--badge-fg-light": badgeTypeMeta.textLight, "--badge-fg-dark": badgeTypeMeta.textDark }
  ) as React.CSSProperties;

  // Compose optional academic affiliation subtitle strictly from existing personal data
  const showEduLine = personal?.showEducationBadge !== false;
  const eduYear = (personal?.year || "").trim();
  const eduDegree = (personal?.aboutEducationDegree || personal?.degree || "").trim();
  const eduMeta = showEduLine ? [eduYear, eduDegree].filter(Boolean).join(" · ") : "";

  const ariaParts = [
    badgeTypeMeta.label,
    displayRole && workplace
      ? `${displayRole} at ${workplace}`
      : displayRole || workplace,
    eduMeta,
  ].filter(Boolean);

  if (badgeStyle === "inline") {
    return (
      <div
        aria-label={ariaParts.join(" | ")}
        className={`inline-flex flex-col gap-0.5 ${compact ? "items-center" : "items-start"} ${className}`}
      >
        <div
          className={`inline-flex items-center flex-wrap gap-x-2 gap-y-0.5 leading-none ${
            compact ? "justify-center" : "justify-start"
          }`}
        >
          <span
            className="cover-badge-fg inline-flex items-center gap-1 font-mono text-[10px] font-black uppercase tracking-[0.1em] shrink-0"
            style={fgVars}
          >
            <CoverBadgeTypeIcon type={badgeTypeId} className="w-3 h-3 shrink-0" />
            <span>{badgeTypeMeta.label}</span>
          </span>
          {(Boolean(displayRole) || Boolean(workplace)) && (
            <span className="text-[var(--muted-foreground)] opacity-45 select-none" aria-hidden="true">
              /
            </span>
          )}
          {Boolean(displayRole) && (
            <span
              className={`${compact ? "text-[11px]" : "text-[12.5px]"} font-bold tracking-[-0.01em] text-[var(--foreground)]`}
              style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
            >
              {displayRole}
            </span>
          )}
          {Boolean(displayRole) && Boolean(workplace) && (
            <span className="text-[var(--muted-foreground)] opacity-50 select-none" aria-hidden="true">
              ·
            </span>
          )}
          {Boolean(workplace) && (
            <span
              className={`cover-badge-fg ${compact ? "text-[11px]" : "text-[12px]"} font-mono font-bold tracking-[0.03em]`}
              style={fgVars}
            >
              {workplace}
            </span>
          )}
        </div>
        {Boolean(eduMeta) && (
          <span className="font-mono text-[10px] font-medium text-[var(--muted-foreground)] pl-0.5">
            {eduMeta}
          </span>
        )}
      </div>
    );
  }

  const isBrutalist = badgeStyle === "brutalist";

  return (
    <div
      aria-label={ariaParts.join(" | ")}
      className={`group/pill inline-flex flex-col overflow-hidden transition-all duration-200 motion-reduce:transition-none ${
        compact ? "max-w-full" : "max-w-xl"
      } ${
        isBrutalist
          ? "rounded-xl bg-[var(--surface)] border-2 border-[var(--border)] shadow-[3px_3px_0_var(--border)]"
          : "rounded-full bg-[var(--surface)] border-[1.5px] border-[var(--border)]/80 dark:border-white/25 shadow-[2px_2px_0_var(--border)] dark:shadow-[2px_2px_0_rgba(255,255,255,0.16)]"
      } ${className}`}
    >
      {/* Clean Single Eyebrow Row with Distinct Type Chip (Study / Job / Internship / Research) */}
      <div
        className={`flex items-center flex-wrap ${
          compact
            ? "justify-center gap-x-1.5 gap-y-1 px-2 py-1"
            : "justify-start gap-x-2 gap-y-1 px-2 py-1.5 pr-3.5"
        }`}
      >
        {/* Distinct Type Chip */}
        <span
          className={`cover-badge-fg inline-flex items-center gap-1 shrink-0 font-mono font-black uppercase tracking-[0.08em] leading-none border ${
            isBrutalist ? "rounded-lg" : "rounded-full"
          } ${
            compact ? "px-2 py-1 text-[9px]" : "px-2.5 py-1 text-[9.5px]"
          }`}
          style={{
            ...fgVars,
            backgroundColor: `${accentColor}1F`,
            borderColor: `${accentColor}55`,
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ backgroundColor: accentColor }}
            aria-hidden="true"
          />
          <CoverBadgeTypeIcon type={badgeTypeId} className={compact ? "w-2.5 h-2.5 shrink-0" : "w-3 h-3 shrink-0"} />
          <span>{badgeTypeMeta.label}</span>
        </span>

        {/* Role + Workplace */}
        <div
          className={`inline-flex items-center flex-wrap leading-none ${
            compact ? "justify-center gap-1.5 px-1" : "gap-2 pl-0.5"
          }`}
        >
          {Boolean(displayRole) && (
            <span
              className={`${
                compact ? "text-[11px]" : "text-[12.5px]"
              } font-bold tracking-[-0.01em] text-[var(--foreground)]`}
              style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
            >
              {displayRole}
            </span>
          )}

          {Boolean(displayRole) && Boolean(workplace) && (
            <span
              className="h-3 w-[1.5px] bg-[var(--divider)] shrink-0"
              aria-hidden="true"
            />
          )}

          {Boolean(workplace) && (
            <span
              className={`cover-badge-fg ${
                compact ? "text-[10.5px]" : "text-[11.5px]"
              } font-mono font-extrabold tracking-[0.03em]`}
              style={fgVars}
            >
              {workplace}
            </span>
          )}
        </div>
      </div>

      {/* Optional Academic Line (only when verified data exists) */}
      {Boolean(eduMeta) && (
        <div
          className={`flex items-center gap-1.5 border-t border-dashed border-[var(--divider)] ${
            compact ? "justify-center px-3 py-0.5 text-[9.5px]" : "justify-start px-3.5 py-0.5 text-[10px]"
          } font-mono font-medium text-[var(--muted-foreground)] leading-tight`}
        >
          <GraduationCap
            className={`${compact ? "w-2.5 h-2.5" : "w-3 h-3"} shrink-0 opacity-75`}
            aria-hidden="true"
          />
          <span className={compact ? "truncate max-w-[290px]" : ""}>{eduMeta}</span>
        </div>
      )}
    </div>
  );
}

interface CoverSkillHighlightsProps {
  personal?: PortfolioData["personal"];
  compact?: boolean;
  className?: string;
}

/**
 * Minimal, color-coded neo-brutalist technical highlight chips for the cover page.
 * Fully configurable (add/remove/recolor/toggle) from the Admin Panel.
 */
export function CoverSkillHighlights({
  personal,
  compact = false,
  className = "",
}: CoverSkillHighlightsProps) {
  if (personal?.showCoverSkills === false) {
    return null;
  }

  const chips = resolveCoverSkillChips(personal?.coverSkills);
  if (chips.length === 0) {
    return null;
  }

  return (
    <ul
      aria-label="Core technical highlights"
      className={`list-none p-0 m-0 flex flex-wrap items-center ${
        compact ? "justify-center gap-1.5 max-w-[360px]" : "justify-start gap-2 max-w-xl"
      } ${className}`}
    >
      {chips.map((chip, idx) => {
        const token = resolveCoverSkillColor(chip.color, idx);
        return (
          <li
            key={chip.id}
            className={`inline-flex items-center gap-1.5 rounded-lg border-[1.5px] font-mono font-bold tracking-tight leading-none select-none transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none ${
              compact ? "px-2 py-1 text-[9.5px]" : "px-2.5 py-1.5 text-[11px]"
            } ${token.chipClass}`}
          >
            <span
              className={`rounded-full shrink-0 ${compact ? "w-1.5 h-1.5" : "w-2 h-2"} ${token.dotClass}`}
              aria-hidden="true"
            />
            <span>{chip.label}</span>
          </li>
        );
      })}
    </ul>
  );
}
