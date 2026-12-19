"use client";

import React from "react";
import { GraduationCap } from "lucide-react";
import type { PortfolioData } from "@/data/portfolioData";
import { resolveRoleTrack } from "@/lib/roleTrack";
import { resolveCoverSkillChips, resolveCoverSkillColor } from "@/lib/coverSkills";

interface CoverAffiliationBadgeProps {
  personal?: PortfolioData["personal"];
  compact?: boolean;
  className?: string;
}

/**
 * Structured, high-readability neo-brutalist affiliation & active role badge.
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
  const displayRole =
    workplace && rawRole.toLowerCase().includes(`@ ${workplace.toLowerCase()}`)
      ? rawRole.replace(new RegExp(`\\s*@\\s*${escapedWorkplace}`, "i"), "").trim()
      : rawRole;

  const customTrackColor = (personal?.coverRoleTrackColor || "").trim();
  const track = resolveRoleTrack(
    rawRole,
    workplace,
    personal?.aboutRoleType,
    customTrackColor,
    personal?.aboutRoleStatusText,
    personal?.aboutRoleIcon
  );

  // Compose optional academic affiliation subtitle strictly from existing personal data
  const showEduLine = personal?.showEducationBadge !== false;
  const eduYear = (personal?.year || "").trim();
  const eduDegree = (personal?.aboutEducationDegree || personal?.degree || "").trim();
  const eduMeta = showEduLine ? [eduYear, eduDegree].filter(Boolean).join(" · ") : "";

  const ariaParts = [
    track.label,
    displayRole && workplace
      ? `${displayRole} at ${workplace}`
      : displayRole || workplace,
    eduMeta,
  ].filter(Boolean);

  return (
    <div
      aria-label={ariaParts.join(" — ")}
      className={`group/pill inline-flex flex-col rounded-xl bg-[#fffdf6]/95 dark:bg-stone-900/90 border-2 border-black dark:border-white shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#fff] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none ${
        compact ? "max-w-full backdrop-blur-lg" : "max-w-xl"
      } ${className}`}
      style={customTrackColor ? { borderColor: customTrackColor } : undefined}
    >
      {/* Top Row: Role Title & Organization + Status Indicator */}
      <div
        className={`flex items-center flex-wrap ${
          compact
            ? "justify-center gap-x-2 gap-y-1 px-3 py-1.5"
            : "justify-start gap-x-2.5 gap-y-1.5 px-3.5 py-2"
        }`}
      >
        {/* Live Status Pill */}
        <span
          className="inline-flex items-center gap-1.5 shrink-0"
          title={track.label}
        >
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span
              className={`animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full ${
                customTrackColor ? "" : track.beaconRing
              } opacity-75`}
              style={customTrackColor ? { backgroundColor: customTrackColor } : undefined}
            />
            <span
              className={`relative inline-flex rounded-full h-2 w-2 ${
                customTrackColor ? "" : track.beaconCore
              }`}
              style={customTrackColor ? { backgroundColor: customTrackColor } : undefined}
            />
          </span>
          <span
            className={`font-mono ${
              compact ? "text-[9.5px]" : "text-[10px]"
            } font-black uppercase tracking-wider leading-none flex items-center gap-1 ${
              customTrackColor ? "" : track.labelColor
            }`}
            style={customTrackColor ? { color: customTrackColor } : undefined}
          >
            <span aria-hidden="true" className="inline-flex items-center">
              {track.icon}
            </span>
            <span>{track.label}</span>
          </span>
        </span>

        {/* Divider */}
        {(Boolean(displayRole) || Boolean(workplace)) && (
          <span
            className="hidden sm:inline-block h-3.5 w-[1.5px] bg-black/15 dark:bg-white/20 shrink-0"
            aria-hidden="true"
          />
        )}

        {/* Role + @ Organization */}
        <div
          className={`inline-flex items-center flex-wrap ${
            compact ? "justify-center gap-1.5" : "gap-2"
          }`}
        >
          {Boolean(displayRole) && (
            <span
              className={`${
                compact ? "text-[11.5px]" : "text-xs sm:text-[13.5px]"
              } font-black tracking-tight text-stone-950 dark:text-white font-['Space_Grotesk'] leading-tight`}
            >
              {displayRole}
            </span>
          )}

          {Boolean(workplace) && (
            <span
              className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md border font-mono ${
                compact ? "text-[10px]" : "text-[10.5px] sm:text-[11px]"
              } font-black uppercase tracking-wider leading-none ${
                customTrackColor
                  ? "text-stone-950 dark:text-stone-50"
                  : track.workplaceBadgeBg
              }`}
              style={
                customTrackColor
                  ? {
                      backgroundColor: `${customTrackColor}22`,
                      borderColor: `${customTrackColor}70`,
                    }
                  : undefined
              }
            >
              <span
                className={`${
                  customTrackColor ? "" : track.workplaceAtColor
                } font-sans font-bold`}
                style={customTrackColor ? { color: customTrackColor } : undefined}
                aria-hidden="true"
              >
                @
              </span>
              <span>{workplace}</span>
            </span>
          )}
        </div>
      </div>

      {/* Bottom Academic Affiliation Line (only when verified personal data is present) */}
      {Boolean(eduMeta) && (
        <div
          className={`flex items-center gap-1.5 border-t border-dashed border-black/15 dark:border-white/15 bg-black/[0.025] dark:bg-white/[0.04] ${
            compact ? "justify-center px-2.5 py-1 text-[9.5px]" : "justify-start px-3.5 py-1 text-[10.5px]"
          } font-mono font-bold text-stone-700 dark:text-stone-300 leading-tight`}
        >
          <GraduationCap
            className={`${compact ? "w-3 h-3" : "w-3.5 h-3.5"} shrink-0 text-stone-600 dark:text-stone-300`}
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
