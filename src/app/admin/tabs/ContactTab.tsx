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
  Copy,
  ArrowUpRight,
  Calendar,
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
import {
  contrastInk,
  hexToRgba,
  resolveTicketAccent,
  TicketBarcode,
  TicketFrameCard,
} from "@/components/ui/ticket-plate";
import { SocialPlatformIcon } from "@/components/SocialIcons";
import { resolveVisibleSocialLinks } from "@/lib/socialLinks";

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
                    Station / Role Title (Synced: Cover · About · Contact):
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.aboutCurrentWork ?? portfolio.personal.role ?? ""}
                    onChange={(e) => {
                      const val = e.target.value;
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: {
                          ...prev.personal,
                          aboutCurrentWork: val,
                          role: val,
                          aboutFlipJobTitle: val,
                          contactStationRole: val,
                        },
                      }));
                    }}
                    placeholder="Data Engineer"
                    className={INK_INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                    Organization / Workplace (@ Tag · Synced):
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.aboutWorkPlace ?? ""}
                    onChange={(e) => {
                      const val = e.target.value;
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: {
                          ...prev.personal,
                          aboutWorkPlace: val,
                          aboutFlipJobOrg: val,
                          contactStationOrg: val,
                        },
                      }));
                    }}
                    placeholder="Microsoft"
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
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

                <div>
                  <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                    Email Ticket Stub Badge Label:
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.contactEmailLabel ?? "ELECTRONIC MAIL"}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, contactEmailLabel: e.target.value },
                      }))
                    }
                    placeholder="ELECTRONIC MAIL"
                    className={INK_INPUT_CLASS}
                  />
                </div>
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

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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

              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Admin Shortcut Pill:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.footerEasterEggText ?? "socius"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, footerEasterEggText: e.target.value },
                    }))
                  }
                  placeholder="socius"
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

              {/* Mirrored Amber Electronic Mail Ticket Stub */}
              {(() => {
                const variant = previewDark ? "crimson" : "paper";
                const contactAccent = (portfolio.personal?.contactChapterColor || "#f43f5e").trim();
                const emailAccent = resolveTicketAccent("email", "amber", variant, 1, contactAccent);
                const emailBadgeFg = contrastInk(emailAccent);
                const textPrimary = previewDark ? "text-white" : "text-black";
                const textFaint = previewDark ? "text-stone-400" : "text-stone-500";
                const borderInk = previewDark ? "border-white/80" : "border-black";
                const emailValue = (portfolio.personal.email || "harsharyan@outlook.com").trim();
                const emailBadge = (portfolio.personal.contactEmailLabel || "ELECTRONIC MAIL").trim();
                const emailRuleStyle: React.CSSProperties = {
                  borderColor: previewDark ? hexToRgba(emailAccent, 0.4) : "rgba(0,0,0,0.22)",
                };

                return (
                  <div className="relative pt-2">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute -top-0.5 left-6 z-30 w-12 h-3 rounded-[2px] border border-dashed border-black/45 dark:border-white/45 -rotate-[2deg]"
                      style={{
                        background: `repeating-linear-gradient(-45deg, ${hexToRgba(emailAccent, 0.48)}, ${hexToRgba(emailAccent, 0.48)} 4px, ${hexToRgba(emailAccent, 0.22)} 4px, ${hexToRgba(emailAccent, 0.22)} 8px)`,
                      }}
                    />

                    <TicketFrameCard
                      variant={variant}
                      seedKey="contact-electronic-mail-ticket"
                      accent={emailAccent}
                      cornerRadius={14}
                      plateMask="edges"
                      plateOpacity={previewDark ? 0.3 : 0.18}
                      splats={0}
                      tilt={0}
                      className="w-full"
                      contentClassName="p-3 space-y-2.5 font-mono"
                    >
                      <div
                        className="flex items-start justify-between gap-2 pb-2 border-b-[1.5px] border-dashed"
                        style={emailRuleStyle}
                      >
                        <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border-[1.5px] ${borderInk} text-[8px] font-black uppercase tracking-[0.08em]`}
                            style={{
                              backgroundColor: emailAccent,
                              color: emailBadgeFg,
                              boxShadow: previewDark ? "1.5px 1.5px 0 #fff" : "1.5px 1.5px 0 #000",
                            }}
                          >
                            <Mail className="w-2.5 h-2.5 shrink-0" />
                            <span className="truncate">{emailBadge}</span>
                          </span>
                          <span className={`text-[7.5px] font-bold uppercase tracking-[0.1em] ${textFaint}`}>
                            DIRECT
                          </span>
                        </div>

                        <div className="w-[62px] shrink-0">
                          <div className={textPrimary}>
                            <TicketBarcode
                              code={`MAIL-${emailValue}`}
                              width={62}
                              height={9}
                              accent={emailAccent}
                            />
                          </div>
                          <div className={`mt-0.5 flex justify-between text-[7px] font-black uppercase tracking-[0.1em] ${textFaint}`}>
                            <span>AIRMAIL</span>
                            <span>Nº 01</span>
                          </div>
                        </div>
                      </div>

                      <div
                        className="px-2.5 py-2 rounded-lg border-[1.5px] border-dashed flex items-center gap-2 min-w-0"
                        style={{
                          borderColor: previewDark ? hexToRgba(emailAccent, 0.5) : "rgba(0,0,0,0.28)",
                          backgroundColor: previewDark ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.02)",
                        }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: emailAccent }}
                        />
                        <span className={`text-[10px] font-black truncate ${textPrimary}`}>
                          {emailValue}
                        </span>
                      </div>

                      <div className="flex items-center justify-end gap-1.5">
                        <span
                          className={`px-2 py-1 rounded-lg text-[8px] font-black uppercase inline-flex items-center gap-1 border-[1.5px] ${
                            previewDark
                              ? "bg-white text-black border-white"
                              : "bg-black text-white border-black"
                          }`}
                          style={!previewDark ? { boxShadow: `1.5px 1.5px 0 ${emailAccent}` } : undefined}
                        >
                          <Copy className="w-2.5 h-2.5" />
                          <span>Copy</span>
                        </span>
                        <span
                          className={`px-2 py-1 rounded-lg text-[8px] font-black uppercase inline-flex items-center gap-0.5 border-[1.5px] ${borderInk}`}
                          style={{
                            backgroundColor: emailAccent,
                            color: emailBadgeFg,
                            boxShadow: previewDark ? "1.5px 1.5px 0 #fff" : "1.5px 1.5px 0 #000",
                          }}
                        >
                          <span>Mail</span>
                          <ArrowUpRight className="w-2.5 h-2.5" />
                        </span>
                      </div>
                    </TicketFrameCard>
                  </div>
                );
              })()}

              {/* Mirrored Compact Ticket-Style Current Coordinates Card */}
              {(() => {
                const variant = previewDark ? "crimson" : "paper";
                const contactAccent = (portfolio.personal?.contactChapterColor || "#f43f5e").trim();
                const accent = resolveTicketAccent("station", contactAccent, variant, 0, contactAccent);
                const badgeFg = contrastInk(accent);
                const textPrimary = previewDark ? "text-white" : "text-black";
                const textMuted = previewDark ? "text-stone-300" : "text-stone-700";
                const textFaint = previewDark ? "text-stone-400" : "text-stone-500";
                const borderInk = previewDark ? "border-white/80" : "border-black";
                const ruleStyle: React.CSSProperties = {
                  borderColor: previewDark ? hexToRgba(accent, 0.4) : "rgba(0,0,0,0.22)",
                };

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
                  portfolio.personal.aboutCurrentWork ?? portfolio.personal.role ?? ""
                ).trim();
                const previewOrg = (portfolio.personal.aboutWorkPlace ?? "").trim();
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
                  <div className="relative pt-1.5">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute -top-0.5 right-6 z-30 w-10 h-2.5 rounded-[2px] border border-dashed border-black/45 dark:border-white/45 rotate-[2deg]"
                      style={{
                        background: `repeating-linear-gradient(-45deg, ${hexToRgba(accent, 0.45)}, ${hexToRgba(accent, 0.45)} 4px, ${hexToRgba(accent, 0.2)} 4px, ${hexToRgba(accent, 0.2)} 8px)`,
                      }}
                    />

                    <TicketFrameCard
                      variant={variant}
                      seedKey="contact-live-coordinates-station"
                      accent={accent}
                      cornerRadius={12}
                      plateMask="edges"
                      plateOpacity={previewDark ? 0.3 : 0.18}
                      splats={0}
                      tilt={0}
                      className="w-full"
                      contentClassName="p-3 space-y-2 font-mono"
                    >
                      {/* Compact Top Rail */}
                      <div
                        className="flex items-center justify-between gap-2 pb-1.5 border-b-[1.5px] border-dashed"
                        style={ruleStyle}
                      >
                        <div className="flex items-center gap-1.5 min-w-0">
                          {previewBadge ? (
                            <span
                              className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full border-[1.5px] ${borderInk} text-[7.5px] font-black uppercase tracking-[0.08em] shrink-0`}
                              style={{
                                backgroundColor: accent,
                                color: badgeFg,
                                boxShadow: previewDark ? "1px 1px 0 #fff" : "1px 1px 0 #000",
                              }}
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-current" />
                              <span>{previewBadge}</span>
                            </span>
                          ) : (
                            <span className={`text-[7.5px] font-black uppercase ${textFaint}`}>
                              CH. 04
                            </span>
                          )}
                          <span className={`text-[7px] font-bold uppercase tracking-[0.08em] truncate ${textFaint}`}>
                            STATION STUB
                          </span>
                        </div>
                        <div className="w-[60px] shrink-0">
                          <div className={textPrimary}>
                            <TicketBarcode
                              code={`STATION-${previewLocation || "HQ"}-${portfolio.personal.currentTimezoneIana || "IST"}`}
                              width={60}
                              height={8}
                              accent={accent}
                            />
                          </div>
                          <div className={`mt-0.5 flex justify-between text-[6.5px] font-black uppercase tracking-[0.08em] ${textFaint}`}>
                            <span>READY</span>
                            <span>Nº 04</span>
                          </div>
                        </div>
                      </div>

                      {/* Headline */}
                      {previewTitle && (
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`inline-flex items-center justify-center w-5 h-5 rounded-md border-[1.5px] ${borderInk} shrink-0`}
                            style={{
                              backgroundColor: hexToRgba(accent, previewDark ? 0.18 : 0.12),
                              color: accent,
                            }}
                          >
                            <MapPin className="w-2.5 h-2.5" />
                          </span>
                          <div className="min-w-0">
                            <span className={`block text-[11px] font-black uppercase tracking-tight truncate ${textPrimary}`}>
                              {previewTitle}
                            </span>
                            <span
                              className="block h-[2px] w-8 rounded-full"
                              style={{ backgroundColor: accent }}
                            />
                          </div>
                        </div>
                      )}

                      {/* Compact 2-col Stub Fields */}
                      {(Boolean(previewLocation) || showPreviewRole) && (
                        <div
                          className={`grid ${
                            previewLocation && showPreviewRole ? "grid-cols-2" : "grid-cols-1"
                          } rounded-lg border-[1.5px] border-dashed overflow-hidden`}
                          style={{
                            borderColor: previewDark ? hexToRgba(accent, 0.45) : "rgba(0,0,0,0.28)",
                            backgroundColor: previewDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)",
                          }}
                        >
                          {Boolean(previewLocation) && (
                            <div className="px-2 py-1.5 min-w-0">
                              <span className={`block text-[7px] font-black uppercase tracking-wider ${textFaint}`}>
                                Location
                              </span>
                              <span className={`text-[9px] font-black truncate block ${textPrimary}`}>
                                {previewLocation}
                              </span>
                            </div>
                          )}
                          {showPreviewRole && (
                            <div
                              className={`px-2 py-1.5 min-w-0 ${
                                previewLocation ? "border-l-[1.5px] border-dashed" : ""
                              }`}
                              style={ruleStyle}
                            >
                              <span className={`block text-[7px] font-black uppercase tracking-wider ${textFaint}`}>
                                Station / Role
                              </span>
                              <span className={`text-[9px] font-black truncate block ${textPrimary}`}>
                                {previewRole}
                                {previewOrg ? `${previewRole ? " " : ""}@${previewOrg}` : ""}
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Compact Clock + Date Pill */}
                      <div
                        className="pt-1.5 border-t-[1.5px] border-dashed space-y-1"
                        style={ruleStyle}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-[7px] font-black uppercase tracking-[0.1em] ${textFaint}`}>
                            Local Clock
                          </span>
                          {previewTimezone && (
                            <span className={`text-[7px] font-bold truncate max-w-[120px] ${textMuted}`}>
                              {previewTimezone}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span
                              className={`inline-flex items-center justify-center w-5 h-5 rounded-md border-[1.5px] ${borderInk} shrink-0`}
                              style={{ backgroundColor: accent, color: badgeFg }}
                            >
                              <Clock className="w-2.5 h-2.5" />
                            </span>
                            <span className={`text-xs font-black tabular-nums ${textPrimary}`}>
                              {currentTime || "12:00:00"}
                            </span>
                          </div>
                          <span
                            className={`px-1.5 py-0.5 rounded-md text-[7.5px] font-bold inline-flex items-center gap-1 border shrink-0 ${
                              previewDark
                                ? "border-white/25 text-stone-200 bg-white/[0.06]"
                                : "border-black/75 text-black bg-white"
                            }`}
                          >
                            <Calendar className="w-2.5 h-2.5" style={{ color: accent }} />
                            <span>Live</span>
                          </span>
                        </div>
                      </div>

                      {/* Status */}
                      {previewStatus && (
                        <div
                          className="pt-1.5 border-t-[1.5px] border-dashed flex items-center justify-between gap-2"
                          style={ruleStyle}
                        >
                          <span className={`text-[7.5px] font-black uppercase tracking-wider ${textFaint}`}>
                            Status
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border-[1.5px] ${borderInk} text-[8px] font-black truncate ${
                              previewDark ? "bg-white text-black" : "bg-black text-white"
                            }`}
                            style={{ boxShadow: `1.5px 1.5px 0 ${accent}` }}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                            <span className="truncate">{previewStatus}</span>
                          </span>
                        </div>
                      )}
                    </TicketFrameCard>
                  </div>
                );
              })()}

              {/* Ultra-Slim Footer Live Mini Preview (matches SiteFooter.tsx) */}
              {(() => {
                const miniSocials = resolveVisibleSocialLinks(
                  portfolio.socialLinks,
                  portfolio.personal.email
                );
                return (
                  <div
                    className={`rounded-xl border px-3 py-2 space-y-1.5 transition-colors ${
                      previewDark
                        ? "bg-[#141724] text-[#F5F5F4] border-white/15"
                        : "bg-white text-[#171717] border-black/15"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] shrink-0" />
                        <span
                          className="text-[11px] font-extrabold tracking-tight truncate"
                          style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif" }}
                        >
                          {portfolio.personal.footerBrandName || portfolio.personal.name || "HARSH ARYAN"}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        {miniSocials.slice(0, 4).map((item) => (
                          <span
                            key={item.id}
                            className={`w-5 h-5 inline-flex items-center justify-center rounded border ${
                              previewDark
                                ? "bg-white/[0.05] border-white/15 text-stone-200"
                                : "bg-stone-50 border-black/15 text-stone-800"
                            }`}
                          >
                            <SocialPlatformIcon platform={item.platform} className="w-2.5 h-2.5" />
                          </span>
                        ))}
                      </div>
                    </div>
                    <div
                      className={`pt-1.5 border-t border-dashed flex items-center justify-between gap-2 font-mono text-[8px] ${
                        previewDark
                          ? "border-white/15 text-stone-400"
                          : "border-black/15 text-stone-500"
                      }`}
                    >
                      <span className="truncate">
                        {portfolio.personal.footerTagline || "crafting with code & mathematics"}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded-full border font-bold lowercase shrink-0 ${
                          previewDark
                            ? "border-white/15 bg-white/[0.04]"
                            : "border-black/15 bg-stone-50"
                        }`}
                      >
                        {portfolio.personal.footerEasterEggText || "socius"}
                      </span>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
