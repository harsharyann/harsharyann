"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
} from "lucide-react";
import { SocialPlatformIcon } from "./SocialIcons";
import { resolveVisibleSocialLinks } from "@/lib/socialLinks";
import { usePortfolio } from "@/context/PortfolioContext";
import { portfolioData } from "@/data/portfolioData";
import { contrastInk, hexToRgba } from "@/components/ui/ticket-plate";

function resolveFooterAccent(raw: string | undefined, fallback: string): string {
  const value = (raw || "").trim();
  if (/^#[0-9a-fA-F]{6}$/.test(value)) return value;
  if (/^#[0-9a-fA-F]{3}$/.test(value)) {
    const [, r, g, b] = value;
    return `#${r}${r}${g}${g}${b}${b}`;
  }
  return fallback;
}

export function SiteFooter() {
  const { data: portfolio } = usePortfolio();
  const personal = portfolio?.personal;
  const socialLinks = portfolio?.socialLinks;
  const router = useRouter();

  const [copied, setCopied] = useState(false);

  const accent = resolveFooterAccent(personal?.contactChapterColor, "#f43f5e");
  const emailAccent = "#f59e0b";
  const accentInk = contrastInk(accent);
  const emailInk = contrastInk(emailAccent);

  // Real-time live clock synced to configured timezone
  const [liveTime, setLiveTime] = useState<{
    time: string;
    day: string;
    date: string;
  }>({ time: "", day: "", date: "" });

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const tz = personal?.currentTimezoneIana || "Asia/Kolkata";
      let timeStr = "";
      let dayStr = "";
      let dateStr = "";
      try {
        timeStr = now.toLocaleTimeString("en-US", {
          timeZone: tz,
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });
        dayStr = now.toLocaleDateString("en-US", {
          timeZone: tz,
          weekday: "short",
        });
        dateStr = now.toLocaleDateString("en-US", {
          timeZone: tz,
          day: "2-digit",
          month: "short",
          year: "numeric",
        });
      } catch {
        timeStr = now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });
        dayStr = now.toLocaleDateString("en-US", { weekday: "short" });
        dateStr = now.toLocaleDateString("en-US", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        });
      }
      setLiveTime({ time: timeStr, day: dayStr, date: dateStr });
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, [personal?.currentTimezoneIana]);

  const emailToUse = personal?.email || portfolioData.personal.email;
  const emailLabel = (personal?.contactEmailLabel || "ELECTRONIC MAIL").trim();

  const formattedLocation = (() => {
    if (personal?.location !== undefined) return personal.location.trim();
    const city = personal?.currentCity?.trim();
    const country = personal?.currentCountry?.trim();
    if (city && country) {
      return city.toLowerCase().includes(country.toLowerCase()) ? city : `${city}, ${country}`;
    }
    return city || country || "";
  })();

  const stationRole = (personal?.aboutCurrentWork || personal?.role || "").trim();
  const stationOrg = (personal?.aboutWorkPlace || "").trim();
  const showLocation = Boolean(formattedLocation);
  const showRole =
    personal?.showContactStationRole !== false && (Boolean(stationRole) || Boolean(stationOrg));

  const coordinatesTitle = (
    personal?.contactCoordinatesTitle !== undefined
      ? personal.contactCoordinatesTitle
      : "CURRENT COORDINATES"
  ).trim();
  const stationBadgeText = (
    personal?.currentStationBadge !== undefined
      ? personal.currentStationBadge
      : "LIVE STATION"
  ).trim();
  const timezoneLabel = (
    personal?.currentTimezone !== undefined
      ? personal.currentTimezone
      : "Asia/Kolkata (UTC+5:30 IST)"
  ).trim();
  const statusNoteText = (
    personal?.currentStatusNote !== undefined
      ? personal.currentStatusNote
      : "Open for Opportunities & Collaborations"
  ).trim();

  const handleCopy = () => {
    navigator.clipboard.writeText(emailToUse);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSociusClick = (e: React.MouseEvent) => {
    e.preventDefault();
    router.push("/admin");
  };

  const visibleSocials = resolveVisibleSocialLinks(socialLinks, personal?.email);

  return (
    <footer className="relative w-full mt-4 overflow-hidden bg-[var(--surface)] border-t border-[var(--divider)] text-[var(--foreground)] transition-colors duration-200">
      {/* Subtle architectural dot-grid + ambient dual corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045] dark:opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full blur-3xl opacity-20 dark:opacity-15"
        style={{ backgroundColor: accent }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-20 dark:opacity-15"
        style={{ backgroundColor: emailAccent }}
      />

      <div className="relative z-10 max-w-6xl xl:max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-3.5 sm:pt-5 pb-[70px] md:pb-4 space-y-2.5 sm:space-y-3.5">
        {/* ── 1. Top Live Telemetry Rail ── */}
        <div className="flex items-center justify-between gap-2 pb-2 sm:pb-3 border-b border-dashed border-[var(--divider)] font-mono">
          <div className="flex items-center gap-2 min-w-0">
            {stationBadgeText && (
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[8.5px] sm:text-[9px] font-black uppercase tracking-[0.1em] shrink-0 border border-black/15 dark:border-white/20"
                style={{
                  backgroundColor: accent,
                  color: accentInk,
                }}
              >
                <span className="relative flex h-1.5 w-1.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-current" />
                </span>
                <span>{stationBadgeText}</span>
              </span>
            )}
            {coordinatesTitle && (
              <span className="hidden sm:inline text-[9px] font-black uppercase tracking-[0.14em] text-[var(--muted-foreground)] truncate">
                {coordinatesTitle}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-black tabular-nums text-[var(--foreground)]">
              <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" style={{ color: accent }} />
              <span>{liveTime.time || "12:00:00"}</span>
            </span>
            <span className="text-[var(--divider)] select-none text-[10px]" aria-hidden="true">
              /
            </span>
            <span className="inline-flex items-center gap-1 text-[8.5px] sm:text-[9.5px] font-bold text-[var(--muted-foreground)]">
              <Calendar className="hidden sm:inline w-3 h-3 shrink-0" style={{ color: accent }} />
              <span>
                {liveTime.day ? `${liveTime.day}, ` : ""}
                {liveTime.date || "Dec 20, 2026"}
              </span>
            </span>
            {timezoneLabel && (
              <span className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-[var(--background)] border border-[var(--divider)] text-[8.5px] font-bold text-[var(--muted-foreground)]">
                {timezoneLabel}
              </span>
            )}
          </div>
        </div>

        {/* ── 2. Integrated Editorial Grid (Mobile: balanced 2-col Left/Right, Desktop: 3-col) ── */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-3 md:gap-6 items-start">
          {/* Left Column: Brand, Tagline, Status & (on mobile) Location/Role */}
          <div className="col-span-1 md:col-span-5 space-y-2 md:space-y-2.5 min-w-0 pr-1 md:pr-0">
            <div className="space-y-0.5 sm:space-y-1">
              <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                <span
                  className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#10B981] shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.7)]"
                  aria-hidden="true"
                />
                <span
                  className="text-[15px] sm:text-2xl font-extrabold tracking-[-0.03em] text-[var(--foreground)] leading-none truncate"
                  style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif" }}
                >
                  {personal?.footerBrandName || personal?.name || "Harsh Aryan"}
                </span>
              </div>
              <p className="font-mono text-[9px] sm:text-[10.5px] text-[var(--muted-foreground)] pl-3 sm:pl-4 leading-snug line-clamp-2">
                {personal?.footerTagline || "crafting with code & mathematics"}
              </p>
            </div>

            {statusNoteText && (
              <div className="pl-3 sm:pl-4">
                <span
                  className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full font-mono text-[8px] sm:text-[9.5px] font-black border border-black/15 dark:border-white/15 bg-[var(--background)] text-[var(--foreground)] max-w-full"
                  style={{
                    boxShadow: `inset 0 0 0 1px ${hexToRgba(accent, 0.25)}`,
                  }}
                >
                  <span className="relative flex h-1.5 w-1.5 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                  </span>
                  <span className="truncate">{statusNoteText}</span>
                </span>
              </div>
            )}

            {/* Mobile-only compact Location tucked cleanly on Left side */}
            {showLocation && (
              <div className="md:hidden pl-3 pt-0.5 font-mono space-y-0.5 min-w-0">
                <div className="flex items-center gap-1 text-[7.5px] font-black uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                  <MapPin className="w-2.5 h-2.5 shrink-0" style={{ color: accent }} />
                  <span className="truncate">{formattedLocation}</span>
                </div>
              </div>
            )}
          </div>

          {/* Desktop Center Column: Location & Station / Role */}
          {(showLocation || showRole) && (
            <div className="hidden md:block md:col-span-3 md:border-l md:border-dashed md:border-[var(--divider)] md:pl-5 space-y-2.5 font-mono min-w-0">
              {showLocation && (
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5 text-[8.5px] font-black uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: accent }} />
                    <span>Location</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-black text-[var(--foreground)]">
                    <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} />
                    <span className="truncate">{formattedLocation}</span>
                  </div>
                </div>
              )}

              {showRole && (
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5 text-[8.5px] font-black uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: accent }} />
                    <span>Station / Role</span>
                  </div>
                  <div className="flex items-center gap-1.5 flex-wrap text-xs font-black text-[var(--foreground)]">
                    {stationRole && <span>{stationRole}</span>}
                    {stationOrg && (
                      <span
                        className="px-1.5 py-0.5 rounded-full text-[9px] font-bold border border-[var(--divider)] bg-[var(--background)] text-[var(--foreground)]"
                        style={{ borderColor: hexToRgba(accent, 0.45) }}
                      >
                        @{stationOrg}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Right Column: (Mobile: Role + Email/Actions, Desktop: Direct Electronic Mail) */}
          <div className={`col-span-1 border-l border-dashed border-[var(--divider)] pl-3 md:pl-5 ${showLocation || showRole ? "md:col-span-4" : "md:col-span-7"} space-y-1.5 sm:space-y-2 font-mono min-w-0`}>
            {/* Mobile-only compact Station / Role */}
            {showRole && (
              <div className="md:hidden space-y-0.5 pb-1 border-b border-dashed border-[var(--divider)]/70 min-w-0">
                <div className="flex items-center gap-1 flex-wrap text-[9.5px] font-black text-[var(--foreground)] leading-tight">
                  {stationRole && <span className="truncate">{stationRole}</span>}
                  {stationOrg && (
                    <span
                      className="px-1.5 py-0 rounded-full text-[8px] font-bold border bg-[var(--background)] text-[var(--foreground)]"
                      style={{ borderColor: hexToRgba(accent, 0.45) }}
                    >
                      @{stationOrg}
                    </span>
                  )}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between gap-1.5">
              <span className="inline-flex items-center gap-1 text-[7.5px] sm:text-[8.5px] font-black uppercase tracking-[0.12em] text-[var(--muted-foreground)] truncate">
                <Mail className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" style={{ color: emailAccent }} />
                <span className="truncate">{emailLabel}</span>
              </span>
              <span
                className="hidden sm:inline-block text-[8px] font-black uppercase tracking-[0.14em] px-1.5 py-0.5 rounded shrink-0"
                style={{
                  backgroundColor: hexToRgba(emailAccent, 0.16),
                  color: emailAccent,
                }}
              >
                Direct
              </span>
            </div>

            <a
              href={`mailto:${emailToUse}`}
              className="block text-[10.5px] sm:text-[15px] font-black text-[var(--foreground)] truncate hover:underline underline-offset-4 decoration-2"
              style={{ textDecorationColor: emailAccent }}
              title={`Email ${emailToUse}`}
            >
              {emailToUse}
            </a>

            <div className="flex items-center gap-1.5 sm:gap-2 pt-0.5">
              <button
                type="button"
                onClick={handleCopy}
                className="px-2.5 sm:px-3 py-1 rounded-full text-[8.5px] sm:text-[9.5px] font-black uppercase tracking-[0.06em] inline-flex items-center gap-1 bg-[var(--foreground)] text-[var(--background)] hover:opacity-90 active:scale-95 transition-all cursor-pointer"
                title="Copy electronic mail"
              >
                {copied ? (
                  <>
                    <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${emailToUse}`}
                className="px-2.5 sm:px-3 py-1 rounded-full text-[8.5px] sm:text-[9.5px] font-black uppercase tracking-[0.06em] inline-flex items-center gap-0.5 hover:brightness-95 active:scale-95 transition-all border border-black/15 dark:border-white/15"
                style={{
                  backgroundColor: emailAccent,
                  color: emailInk,
                }}
              >
                <span>Mail</span>
                <ArrowUpRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* ── 3. Thematic Socials + Socius Bottom Rail ── */}
        <div className="pt-2.5 sm:pt-3.5 border-t border-dashed border-[var(--divider)] flex items-center justify-between gap-3">
          {/* Left: Thematic Tactile Social Stamps */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[8.5px] font-black uppercase tracking-[0.14em] text-[var(--muted-foreground)] pr-0.5 select-none">
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: accent }}
                aria-hidden="true"
              />
              <span>Channels</span>
            </span>

            <div className="flex items-center gap-2">
              {visibleSocials.map((item) => {
                const platformAccent =
                  item.platform === "email"
                    ? emailAccent
                    : item.platform === "linkedin"
                      ? "#0ea5e9"
                      : item.platform === "github"
                        ? "#8b5cf6"
                        : accent;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.platform === "email" ? undefined : "_blank"}
                    rel={item.platform === "email" ? undefined : "noopener noreferrer"}
                    className="group relative w-8 h-8 inline-flex items-center justify-center rounded-lg bg-[var(--background)] border-[1.5px] border-black/80 dark:border-white/30 text-[var(--foreground)] transition-all duration-150 hover:-translate-y-0.5 hover:-rotate-2 active:translate-y-0"
                    style={{
                      boxShadow: `2px 2px 0 ${hexToRgba(platformAccent, 0.85)}`,
                    }}
                    title={item.label}
                    aria-label={item.label}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[6px] opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                      style={{ backgroundColor: platformAccent }}
                    />
                    <SocialPlatformIcon
                      platform={item.platform}
                      className="relative z-10 w-3.5 h-3.5 transition-colors duration-150 group-hover:text-[#111111]"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Center: Minimal Drafting Rail Accent (Desktop only) */}
          <div
            aria-hidden="true"
            className="hidden md:flex items-center gap-2 flex-1 max-w-[260px] mx-2 font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-[var(--muted-foreground)]/60 select-none"
          >
            <span className="flex-1 border-t border-dotted border-current/40" />
            <span style={{ color: accent }}>✦</span>
            <span>EOF</span>
            <span style={{ color: emailAccent }}>✦</span>
            <span className="flex-1 border-t border-dotted border-current/40" />
          </div>

          {/* Right: Thematic Socius Studio Seal Pill */}
          <button
            type="button"
            onClick={handleSociusClick}
            className="group relative inline-flex items-center gap-1.5 pl-2.5 pr-2 py-1 rounded-full bg-[var(--background)] border-[1.5px] border-black/80 dark:border-white/30 text-[var(--foreground)] transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 select-none cursor-pointer font-mono text-[10px] tracking-wider lowercase font-black shrink-0"
            style={{
              boxShadow: `2px 2px 0 ${hexToRgba(accent, 0.85)}`,
            }}
            title="Open Socius Admin Console"
            aria-label="Open Socius Admin Console"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-90 shrink-0"
              style={{ color: accent }}
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="12"
                cy="12"
                r="7.2"
                fill="currentColor"
                fillOpacity="0.18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeDasharray="4 2.2"
              />
              <path
                d="M12 7.5l1.1 3.4L16.5 12l-3.4 1.1L12 16.5l-1.1-3.4L7.5 12l3.4-1.1L12 7.5Z"
                fill="currentColor"
              />
            </svg>
            <span>{personal?.footerEasterEggText || "socius"}</span>
            <ArrowUpRight
              className="w-3 h-3 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
              style={{ color: accent }}
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
