"use client";

import React, { useState, useEffect } from "react";
import {
  Clock,
  Mail,
  Globe,
  Radio,
  FileText,
  MapPin,
  Eye,
  EyeOff,
} from "lucide-react";
import {
  BaseTabProps,
  AdminSectionBanner,
  INK_CARD_CLASS,
  INK_INPUT_CLASS,
} from "../shared";
import { SocialLinksManager } from "../SocialLinksManager";
import { SketchAccentUnderline, SketchSectionTitle } from "@/components/SketchSectionTitle";
import { useTheme } from "@/components/ThemeProvider";

export function ContactTab({
  portfolio,
  setPortfolio,
  onNavigateTab,
}: BaseTabProps) {
  const { theme } = useTheme();
  const previewDark = theme === "dark";
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      try {
        setCurrentTime(
          now.toLocaleTimeString("en-US", {
            timeZone: portfolio.personal.currentTimezoneIana || "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
          })
        );
      } catch {
        setCurrentTime(now.toLocaleTimeString("en-US"));
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [portfolio.personal.currentTimezoneIana]);

  return (
    <div className="space-y-6">
      <AdminSectionBanner
        chapter="CH. 04"
        title="Station & Contact"
        subtitle="Configure your live timezone clock, availability coordinates, direct email, footer brand, and social handles."
        accentHex="#f472b6"
        icon={<Radio className="w-5 h-5" />}
      >
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#10b981]/14 border border-[#10b981]/40 font-mono text-[10.5px] font-black text-[#047857] dark:text-[#6ee7b7]">
          <Clock className="w-3.5 h-3.5" />
          <span>{currentTime || "12:00:00 PM"}</span>
        </span>
      </AdminSectionBanner>

      {/* ── SPLIT PANE: CONTROLS + LIVE STATION PREVIEW ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: Editors (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* ── SECTION 1: LIVE COORDINATES & STATION CLOCK ── */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-slate-900/10">
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-emerald-500 animate-pulse" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-slate-900">
                  1. Current Coordinates &amp; Active Station Card
                </h3>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs bg-emerald-100 text-emerald-900 px-3 py-1 rounded-full border-[1.5px] border-slate-900 font-black shadow-[1.5px_1.5px_0_#0f172a]">
                <Clock className="w-3.5 h-3.5 text-emerald-700" />
                <span>{currentTime || "12:00:00 PM"}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Card Title:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.contactCoordinatesTitle ?? "CURRENT COORDINATES"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, contactCoordinatesTitle: e.target.value },
                    }))
                  }
                  placeholder="CURRENT COORDINATES"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Live Status Badge:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.currentStationBadge ?? "LIVE STATION"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, currentStationBadge: e.target.value },
                    }))
                  }
                  placeholder="LIVE STATION"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Station Location:
                </label>
                <input
                  type="text"
                  value={
                    portfolio.personal.location !== undefined
                      ? portfolio.personal.location
                      : [portfolio.personal.currentCity, portfolio.personal.currentCountry]
                          .filter(Boolean)
                          .join(", ")
                  }
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: {
                        ...prev.personal,
                        location: e.target.value,
                        currentCity: e.target.value,
                      },
                    }))
                  }
                  placeholder="Optional (leave blank to hide)"
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-stone-50/80 border border-black/15 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-black text-stone-800 uppercase tracking-wider">
                  Station / Role Sticky Note
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: {
                        ...prev.personal,
                        showContactStationRole:
                          prev.personal.showContactStationRole === false,
                      },
                    }))
                  }
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[10px] font-bold cursor-pointer transition-colors ${
                    portfolio.personal.showContactStationRole === false
                      ? "bg-rose-50 border-rose-300 text-rose-700 hover:bg-rose-100"
                      : "bg-emerald-50 border-emerald-400 text-emerald-800 hover:bg-emerald-100"
                  }`}
                >
                  {portfolio.personal.showContactStationRole === false ? (
                    <>
                      <EyeOff className="w-3 h-3" />
                      <span>Role Section Hidden</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3 h-3" />
                      <span>Role Section Shown</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                    Station / Role Title:
                  </label>
                  <input
                    type="text"
                    value={
                      portfolio.personal.contactStationRole !== undefined
                        ? portfolio.personal.contactStationRole
                        : (portfolio.personal.aboutCurrentWork ?? portfolio.personal.role ?? "")
                    }
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, contactStationRole: e.target.value },
                      }))
                    }
                    placeholder={
                      (portfolio.personal.aboutCurrentWork ?? portfolio.personal.role ?? "").trim()
                        ? `Auto-sync: ${portfolio.personal.aboutCurrentWork ?? portfolio.personal.role}`
                        : "Leave blank to auto-sync with Cover Studio"
                    }
                    className={INK_INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                    Organization / Workplace (@ Tag):
                  </label>
                  <input
                    type="text"
                    value={
                      portfolio.personal.contactStationOrg !== undefined
                        ? portfolio.personal.contactStationOrg
                        : (portfolio.personal.aboutWorkPlace ?? "")
                    }
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, contactStationOrg: e.target.value },
                      }))
                    }
                    placeholder={
                      (portfolio.personal.aboutWorkPlace ?? "").trim()
                        ? `Auto-sync: ${portfolio.personal.aboutWorkPlace}`
                        : "Leave blank to auto-sync with Cover Studio"
                    }
                    className={INK_INPUT_CLASS}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Clock IANA Timezone:
                </label>
                <select
                  value={portfolio.personal.currentTimezoneIana || "Asia/Kolkata"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, currentTimezoneIana: e.target.value },
                    }))
                  }
                  className={INK_INPUT_CLASS}
                >
                  <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                  <option value="UTC">UTC (Universal)</option>
                  <option value="America/New_York">America/New_York (ET)</option>
                  <option value="America/Los_Angeles">America/Los_Angeles (PT)</option>
                  <option value="Europe/London">Europe/London (GMT/BST)</option>
                  <option value="Asia/Singapore">Asia/Singapore (SGT)</option>
                  <option value="Asia/Tokyo">Asia/Tokyo (JST)</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Timezone Display Label:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.currentTimezone ?? ""}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, currentTimezone: e.target.value },
                    }))
                  }
                  placeholder="Asia/Kolkata (UTC+5:30 IST)"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Live Status Note:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.currentStatusNote ?? ""}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, currentStatusNote: e.target.value },
                    }))
                  }
                  placeholder="Active & Open for Opportunities"
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>
          </div>

          {/* ── SECTION 2: CONTACT SECTION HEADINGS & COPY ── */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-slate-900/10">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-slate-900">
                  2. Chapter Banner &amp; Dispatch Copy
                </h3>
              </div>
              {onNavigateTab && (
                <button
                  type="button"
                  onClick={() => onNavigateTab("custom-sections")}
                  className="font-mono text-[10px] font-bold text-indigo-600 dark:text-indigo-300 hover:underline cursor-pointer"
                >
                  Edit Top Bookmark Pill →
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Section Title (Live Site):
                </label>
                <input
                  type="text"
                  value={portfolio.personal?.contactTitle ?? "Send a Dispatch"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, contactTitle: e.target.value },
                    }))
                  }
                  placeholder="Send a Dispatch"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Submit Button Text:
                </label>
                <input
                  type="text"
                  value={portfolio.personal?.contactButtonText ?? "SEND DISPATCH"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, contactButtonText: e.target.value },
                    }))
                  }
                  placeholder="SEND DISPATCH"
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                Section Narrative Subtitle:
              </label>
              <input
                type="text"
                value={
                  portfolio.personal?.contactSubtitle ??
                  "Have an interesting machine learning challenge, internship opportunity, or algorithmic project in mind?"
                }
                onChange={(e) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, contactSubtitle: e.target.value },
                  }))
                }
                placeholder="Have an interesting machine learning challenge..."
                className={INK_INPUT_CLASS}
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                Handwritten Sticker Quote:
              </label>
              <input
                type="text"
                value={portfolio.personal?.contactDoodleNote ?? "drop a note anytime 💌"}
                onChange={(e) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, contactDoodleNote: e.target.value },
                  }))
                }
                placeholder="drop a note anytime 💌"
                className={INK_INPUT_CLASS}
              />
            </div>

            {onNavigateTab && (
              <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[var(--background)] border border-dashed border-[var(--divider)]">
                <span className="font-mono text-[10.5px] text-[var(--muted-foreground)]">
                  Résumé / CV link and PDF builder are managed in one place.
                </span>
                <button
                  type="button"
                  onClick={() => onNavigateTab("resume")}
                  className="font-mono text-[10.5px] font-black text-indigo-600 dark:text-indigo-300 hover:underline cursor-pointer shrink-0"
                >
                  Open Resume / CV Builder →
                </button>
              </div>
            )}
          </div>

          {/* ── SECTION 3: COMMUNICATIONS & SOCIAL CHANNELS ── */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex items-center gap-2 pb-3 border-b-2 border-black/10">
              <Mail className="w-4 h-4 text-rose-500" />
              <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                3. Communications &amp; Connected Links
              </h3>
            </div>

            <div className="space-y-4">
              <div className="max-w-md">
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Primary Mailbox Email (Auto-synced to Social Icons &amp; CV):
                </label>
                <input
                  type="email"
                  value={portfolio.personal.email ?? ""}
                  onChange={(e) => {
                    const nextEmail = e.target.value;
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, email: nextEmail },
                      socialLinks: { ...prev.socialLinks, email: nextEmail },
                    }));
                  }}
                  placeholder="harsharyan@outlook.com"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div className="pt-3 border-t-2 border-dashed border-black/15">
                <SocialLinksManager portfolio={portfolio} setPortfolio={setPortfolio} />
              </div>
            </div>
          </div>

          {/* ── SECTION 4: SITE FOOTER BRANDING ── */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex items-center gap-2 pb-3 border-b-2 border-black/10">
              <Globe className="w-4 h-4 text-indigo-600" />
              <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                4. Site Footer Wordmark &amp; Brand
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Footer Wordmark:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.footerBrandName ?? portfolio.personal.name ?? "HARSH ARYAN"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, footerBrandName: e.target.value },
                    }))
                  }
                  placeholder="HARSH ARYAN"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Footer Tagline:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.footerTagline ?? "crafting with code & mathematics"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, footerTagline: e.target.value },
                    }))
                  }
                  placeholder="crafting with code & mathematics"
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Live Station & Dispatch Preview (4 cols) */}
        <div className="lg:col-span-4 lg:sticky lg:top-4 space-y-4">
          <div className="rounded-3xl border-2 border-[var(--border)]/25 dark:border-[var(--divider)] bg-[var(--surface)] shadow-[5px_5px_0_rgba(23,23,23,0.12)] dark:shadow-[5px_5px_0_rgba(0,0,0,0.5)] overflow-hidden">
            <div className="px-4 py-2.5 bg-[var(--background)] border-b border-[var(--divider)] flex items-center justify-between">
              <span className="font-mono text-[10px] font-black uppercase tracking-wider text-[var(--foreground)]">
                Chapter 04 · Live Preview
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-mono text-[9px] font-black">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>SYNCED</span>
              </span>
            </div>

            <div
              data-preview-canvas="true"
              className={`p-4 space-y-3.5 transition-colors ${
                previewDark ? "bg-[#0D0E15] text-[#F5F5F4]" : "bg-[#FAF8F3] text-[#171717]"
              }`}
            >
              <div className="space-y-1.5">
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full border font-mono text-[9px] font-black uppercase ${
                    previewDark
                      ? "bg-[#f43f5e]/20 border-[#f43f5e]/60 text-[#fda4af]"
                      : "bg-rose-200 border-[#171717] text-[#171717]"
                  }`}
                >
                  ✦ Direct Dispatch
                </span>
                <SketchSectionTitle
                  as="h3"
                  text={portfolio.personal?.contactTitle || "Send a Dispatch"}
                  accent={(portfolio.personal?.contactChapterColor || "#f43f5e").trim()}
                  fallbackAccent="#f43f5e"
                  className="font-hero-heading text-xl font-black uppercase tracking-tight"
                />
                <SketchAccentUnderline
                  accent={(portfolio.personal?.contactChapterColor || "#f43f5e").trim()}
                  fallbackAccent="#f43f5e"
                  compact
                />
                <p className="font-mono text-[10px] opacity-75 line-clamp-2">
                  {portfolio.personal?.contactSubtitle || "Drop your inquiry directly into my terminal."}
                </p>
              </div>

              {/* Mirrored Doodles Pinboard Current Coordinates Card */}
              <div className="relative pt-2">
                <div
                  className="pointer-events-none absolute -top-0.5 left-4 z-10 w-10 h-3 rounded-[2px] bg-amber-200/90 border border-dashed border-black/45 -rotate-12"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -top-0.5 right-4 z-10 w-10 h-3 rounded-[2px] bg-sky-200/90 border border-dashed border-black/45 rotate-12"
                  aria-hidden="true"
                />
                <div
                  className={`rounded-2xl border-2 overflow-hidden font-mono text-xs transition-colors ${
                    previewDark
                      ? "bg-[#191B26] border-[#E7E5E4]/75 text-[#F5F5F4] shadow-[4px_4px_0_rgba(244,63,94,0.45)]"
                      : "bg-[#FFFDFA] border-[#171717] text-[#171717] shadow-[4px_4px_0_#171717]"
                  }`}
                  style={{
                    backgroundImage: previewDark
                      ? "radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)"
                      : "radial-gradient(rgba(15, 23, 42, 0.08) 1px, transparent 1px)",
                    backgroundSize: "12px 12px",
                  }}
                >
                  <div className="h-1.5 w-full bg-gradient-to-r from-amber-300 via-rose-400 to-cyan-400 border-b-[1.5px] border-black" />
                  <div className="p-3 space-y-2.5">
                    {(() => {
                      const previewTitle = (
                        portfolio.personal?.contactCoordinatesTitle !== undefined
                          ? portfolio.personal.contactCoordinatesTitle
                          : "CURRENT COORDINATES"
                      ).trim();
                      const previewBadge = (
                        portfolio.personal?.currentStationBadge !== undefined
                          ? portfolio.personal.currentStationBadge
                          : "LIVE STATION"
                      ).trim();
                      const previewLocation = (
                        portfolio.personal.location !== undefined
                          ? portfolio.personal.location
                          : [portfolio.personal.currentCity, portfolio.personal.currentCountry]
                              .filter(Boolean)
                              .join(", ")
                      ).trim();
                      const previewRole = (
                        portfolio.personal.contactStationRole !== undefined
                          ? portfolio.personal.contactStationRole
                          : portfolio.personal.aboutCurrentWork ?? portfolio.personal.role ?? ""
                      ).trim();
                      const previewOrg = (
                        portfolio.personal.contactStationOrg !== undefined
                          ? portfolio.personal.contactStationOrg
                          : portfolio.personal.aboutWorkPlace ?? ""
                      ).trim();
                      const showPreviewRole =
                        portfolio.personal.showContactStationRole !== false &&
                        (Boolean(previewRole) || Boolean(previewOrg));
                      const previewTimezone = (
                        portfolio.personal.currentTimezone !== undefined
                          ? portfolio.personal.currentTimezone
                          : "Asia/Kolkata (UTC+5:30 IST)"
                      ).trim();
                      const previewStatus = (
                        portfolio.personal.currentStatusNote !== undefined
                          ? portfolio.personal.currentStatusNote
                          : "Open for Opportunities & Collaborations"
                      ).trim();

                      return (
                        <>
                          <div
                            className={`flex items-center justify-between gap-2 pb-1.5 border-b border-dashed ${
                              previewDark ? "border-white/20" : "border-stone-300"
                            }`}
                          >
                            {previewTitle ? (
                              <span
                                className={`text-[9.5px] font-black uppercase flex items-center gap-1 truncate ${
                                  previewDark ? "text-[#F5F5F4]" : "text-black"
                                }`}
                              >
                                <MapPin className="w-3 h-3 text-amber-500 shrink-0" />
                                <span className="truncate">{previewTitle}</span>
                              </span>
                            ) : (
                              <span />
                            )}
                            {previewBadge && (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-200 border border-[#171717] shadow-[1.5px_1.5px_0_#171717] text-emerald-950 text-[8.5px] font-black shrink-0 rotate-1">
                                ● {previewBadge}
                              </span>
                            )}
                          </div>

                          {(Boolean(previewLocation) || showPreviewRole) && (
                            <div
                              className={`grid ${
                                previewLocation && showPreviewRole ? "grid-cols-2" : "grid-cols-1"
                              } gap-2`}
                            >
                              {Boolean(previewLocation) && (
                                <div className="p-2 rounded-xl bg-[#fef9c3] border-[1.5px] border-[#171717] shadow-[2px_2px_0_#171717] -rotate-1">
                                  <span className="block text-[8px] font-black uppercase text-amber-900">📍 Location</span>
                                  <span className="text-[10px] font-black text-[#171717] truncate block">
                                    {previewLocation}
                                  </span>
                                </div>
                              )}
                              {showPreviewRole && (
                                <div className="p-2 rounded-xl bg-[#e0f2fe] border-[1.5px] border-[#171717] shadow-[2px_2px_0_#171717] rotate-1">
                                  <span className="block text-[8px] font-black uppercase text-indigo-800">⚡ Station / Role</span>
                                  <span className="text-[10px] font-black text-slate-950 truncate block">
                                    {previewRole}
                                    {previewOrg ? `${previewRole ? " " : ""}@${previewOrg}` : ""}
                                  </span>
                                </div>
                              )}
                            </div>
                          )}

                          <div className="p-2 rounded-xl bg-[#ecfeff] text-slate-950 border-[1.5px] border-[#171717] shadow-[2.5px_2.5px_0_#06b6d4] flex items-center justify-between text-[10px]">
                            <span className="text-cyan-950 font-black">{currentTime || "12:00:00 PM"}</span>
                            {previewTimezone && (
                              <span className="text-slate-600 font-semibold text-[8.5px] truncate max-w-[120px]">
                                {previewTimezone}
                              </span>
                            )}
                          </div>

                          {previewStatus && (
                            <div className="flex items-center justify-between gap-2 pt-0.5">
                              <span
                                className={`text-[9px] font-black uppercase ${
                                  previewDark ? "text-stone-400" : "text-stone-500"
                                }`}
                              >
                                Status →
                              </span>
                              <span className="px-2 py-0.5 rounded-full bg-emerald-100 border border-[#171717] text-[9.5px] text-[#171717] font-bold truncate">
                                ✦ {previewStatus}
                              </span>
                            </div>
                          )}
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>

              {/* Footer Mini Preview */}
              <div
                className={`p-3 rounded-2xl border-2 space-y-0.5 text-center transition-colors ${
                  previewDark
                    ? "bg-[#191B26] text-[#F5F5F4] border-[#E7E5E4]/40"
                    : "bg-[#171717] text-white border-[#171717]"
                }`}
              >
                <div className="font-['Space_Grotesk'] text-sm font-black uppercase tracking-tight">
                  {portfolio.personal.footerBrandName || portfolio.personal.name || "HARSH ARYAN"}
                </div>
                <div className="font-mono text-[9px] text-stone-400">
                  {portfolio.personal.footerTagline || "crafting with code & mathematics"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
