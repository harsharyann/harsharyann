"use client";

import React, { useState, useRef } from "react";
import {
  Phone,
  Image as ImageIcon,
  Upload,
  Wand2,
  Sparkles,
  Palette,
  Check,
  Sun,
  Moon,
  Type,
  Trash2,
} from "lucide-react";
import {
  BaseTabProps,
  PhotoFramingControls,
  ColorPickerField,
  LiveCoverViewport,
  INK_CARD_CLASS,
  INK_INPUT_CLASS,
  INK_BUTTON_PRIMARY,
  INK_BUTTON_SECONDARY,
} from "../shared";
import { formatGoogleDriveImageUrl } from "@/lib/googleDrive";
import { buildPhotoFallbackChain } from "@/lib/photoFraming";
import { extractPhotoPalette } from "@/lib/colorExtractor";
import { compressImageFile } from "@/lib/imageCompressor";
import { MobileDoodleCover } from "@/components/MobileDoodleCover";

export function MobileCoverStudioTab({
  portfolio,
  setPortfolio,
  saveInstantly,
  onNavigateTab,
}: BaseTabProps) {
  const [isSamplingPalette, setIsSamplingPalette] = useState(false);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [previewDark, setPreviewDark] = useState(false);
  const [activeGroup, setActiveGroup] = useState<"all" | "photo" | "card" | "cta">("photo");
  const mobileFileInputRef = useRef<HTMLInputElement>(null);

  const mobilePhotoCandidates = React.useMemo(
    () =>
      buildPhotoFallbackChain(
        portfolio.personal.mobilePhotoUrl,
        portfolio.personal.coverPhotoUrl
      ),
    [portfolio.personal.mobilePhotoUrl, portfolio.personal.coverPhotoUrl]
  );

  const mobilePhotoFormatted =
    mobilePhotoCandidates[0] ||
    formatGoogleDriveImageUrl(portfolio.personal.mobilePhotoUrl || portfolio.personal.coverPhotoUrl);

  const handleAutoMatchPhotoColors = async () => {
    setIsSamplingPalette(true);
    try {
      const pal = await extractPhotoPalette(mobilePhotoFormatted);
      if (pal) {
        const updated = {
          ...portfolio,
          personal: {
            ...portfolio.personal,
            mobileCtaButtonBg: "#000000",
            mobileCtaButtonTextColor: "#ffffff",
            mobileCtaButtonShadowColor: pal.dominant,
            mobileClickHereBadgeBg: pal.accent || pal.dominant,
            mobileClickHereBadgeTextColor: "#000000",
            mobileCardShadowColor: pal.dominant,
            mobileRolePillBorder: pal.dominant,
            mobileWorkplacePillBorder: pal.secondary || pal.dominant,
            mobileCenterTrackBg: `${pal.dominant}20`,
            mobileCenterTrackBorder: pal.dominant,
            mobileCenterTrackTextColor: pal.dominant,
            mobileCoverAutoPhotoColors: true,
          },
        };
        setPortfolio(updated);
        await saveInstantly(
          updated,
          "Auto-matched mobile cover colors from photo palette!"
        );
      }
    } catch {
      alert("Could not extract photo colors. Defaulting to portfolio palette.");
    } finally {
      setIsSamplingPalette(false);
    }
  };

  const handleMobilePhotoUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingPhoto(true);
    try {
      const compressedDataUrl = await compressImageFile(file, 1080, 0.78);
      const updated = {
        ...portfolio,
        personal: {
          ...portfolio.personal,
          mobilePhotoUrl: compressedDataUrl,
          showMobilePhoto: true,
        },
      };
      setPortfolio(updated);
      await saveInstantly(updated, "Mobile photo updated!");
    } catch (err) {
      console.error(err);
      alert("Failed to upload mobile photo.");
    } finally {
      e.target.value = "";
      setIsUploadingPhoto(false);
    }
  };

  const applyPreset = (presetKey: string) => {
    let updates: Partial<typeof portfolio.personal> = {};

    if (presetKey === "comic") {
      updates = {
        mobileWashiTapeColor: "#facc15",
        mobileWashiTapeStyle: "striped",
        mobileNowBadgeText: "NOW",
        mobileNowBadgeBg: "#f43f5e",
        mobileNowBadgeTextColor: "#ffffff",
        mobileCenterTrackIcon: "✦",
        mobileCenterTrackText: "INTERNSHIP · ACTIVE",
        mobileCenterTrackTextColor: "#0369a1",
        mobileCenterTrackBg: "#e0f2fe",
        mobileCenterTrackBorder: "#0284c7",
        mobileCenterTrackShadowColor: "#000000",
        mobileRolePillText: "Data Science Intern",
        mobileRolePillIcon: "✦",
        mobileRolePillBg: "#fef08a",
        mobileRolePillBorder: "#8b5cf6",
        mobileRolePillTextColor: "#6d28d9",
        mobileWorkplacePillText: "@ IIT Madras",
        mobileWorkplacePillIcon: "✦",
        mobileWorkplacePillBg: "#bae6fd",
        mobileWorkplacePillBorder: "#8b5cf6",
        mobileWorkplacePillTextColor: "#0369a1",
        mobileSocialButtonStyle: "light",
        mobileConnectNote: "LET'S CONNECT",
        mobileConnectNoteColor: "#000000",
        mobileCardBg: "#ffffff",
        mobileCardBorder: "#000000",
        mobileCardShadowColor: "#000000",
        mobileCtaButtonBg: "#4f46e5",
        mobileCtaButtonTextColor: "#ffffff",
        mobileCtaButtonShadowColor: "#f43f5e",
        mobileClickHereBadgeBg: "#86efac",
        mobileClickHereBadgeTextColor: "#000000",
      };
    } else if (presetKey === "midnight") {
      updates = {
        mobileWashiTapeColor: "#6366f1",
        mobileWashiTapeStyle: "striped",
        mobileNowBadgeText: "LIVE",
        mobileNowBadgeBg: "#6366f1",
        mobileNowBadgeTextColor: "#ffffff",
        mobileCenterTrackIcon: "✦",
        mobileCenterTrackText: "AI & ML STUDIO",
        mobileCenterTrackTextColor: "#e0e7ff",
        mobileCenterTrackBg: "#1e1b4b",
        mobileCenterTrackBorder: "#818cf8",
        mobileCenterTrackShadowColor: "#000000",
        mobileRolePillText: "ML Engineer & Researcher",
        mobileRolePillIcon: "✦",
        mobileRolePillBg: "#eef2ff",
        mobileRolePillBorder: "#4f46e5",
        mobileRolePillTextColor: "#312e81",
        mobileWorkplacePillText: "@ IIT Madras",
        mobileWorkplacePillIcon: "✦",
        mobileWorkplacePillBg: "#ecfeff",
        mobileWorkplacePillBorder: "#06b6d4",
        mobileWorkplacePillTextColor: "#155e75",
        mobileSocialButtonStyle: "light",
        mobileConnectNote: "LET'S CONNECT",
        mobileConnectNoteColor: "#e2e8f0",
        mobileCardBg: "#0f172a",
        mobileCardBorder: "#6366f1",
        mobileCardShadowColor: "#4f46e5",
        mobileNameColor: "#ffffff",
        mobileCtaButtonBg: "#4f46e5",
        mobileCtaButtonTextColor: "#ffffff",
        mobileCtaButtonShadowColor: "#22d3ee",
        mobileClickHereBadgeBg: "#e0e7ff",
        mobileClickHereBadgeTextColor: "#1e1b4b",
      };
    } else if (presetKey === "cyber") {
      updates = {
        mobileWashiTapeColor: "#22c55e",
        mobileWashiTapeStyle: "dots",
        mobileNowBadgeText: "ONLINE",
        mobileNowBadgeBg: "#22c55e",
        mobileNowBadgeTextColor: "#000000",
        mobileCenterTrackIcon: "⚡",
        mobileCenterTrackText: "AI LAB · CURRENT",
        mobileCenterTrackTextColor: "#4ade80",
        mobileCenterTrackBg: "#09090b",
        mobileCenterTrackBorder: "#22c55e",
        mobileCenterTrackShadowColor: "#22c55e",
        mobileRolePillText: "AI Systems Engineer",
        mobileRolePillIcon: "⚡",
        mobileRolePillBg: "#0f172a",
        mobileRolePillBorder: "#22c55e",
        mobileRolePillTextColor: "#4ade80",
        mobileWorkplacePillText: "@ Deep Computing",
        mobileWorkplacePillIcon: "🌐",
        mobileWorkplacePillBg: "#0f172a",
        mobileWorkplacePillBorder: "#38bdf8",
        mobileWorkplacePillTextColor: "#38bdf8",
        mobileSocialButtonStyle: "dark",
        mobileConnectNote: "DISPATCH COMMS",
        mobileConnectNoteColor: "#22c55e",
        mobileCardBg: "#09090b",
        mobileCardBorder: "#22c55e",
        mobileCardShadowColor: "#22c55e",
        mobileCtaButtonBg: "#000000",
        mobileCtaButtonTextColor: "#4ade80",
        mobileCtaButtonShadowColor: "#22c55e",
        mobileClickHereBadgeBg: "#22c55e",
        mobileClickHereBadgeTextColor: "#000000",
      };
    } else if (presetKey === "sunset") {
      updates = {
        mobileWashiTapeColor: "#fb923c",
        mobileWashiTapeStyle: "striped",
        mobileNowBadgeText: "NOW",
        mobileNowBadgeBg: "#ea580c",
        mobileNowBadgeTextColor: "#ffffff",
        mobileCenterTrackIcon: "🔥",
        mobileCenterTrackText: "RESEARCH FELLOW",
        mobileCenterTrackTextColor: "#9a3412",
        mobileCenterTrackBg: "#ffedd5",
        mobileCenterTrackBorder: "#ea580c",
        mobileCenterTrackShadowColor: "#000000",
        mobileRolePillText: "Machine Learning Researcher",
        mobileRolePillIcon: "✦",
        mobileRolePillBg: "#ffedd5",
        mobileRolePillBorder: "#ea580c",
        mobileRolePillTextColor: "#c2410c",
        mobileWorkplacePillText: "@ IIT Madras",
        mobileWorkplacePillIcon: "🏛️",
        mobileWorkplacePillBg: "#fef3c7",
        mobileWorkplacePillBorder: "#d97706",
        mobileWorkplacePillTextColor: "#b45309",
        mobileSocialButtonStyle: "light",
        mobileConnectNote: "SAY HELLO",
        mobileConnectNoteColor: "#c2410c",
        mobileCardBg: "#fffaf5",
        mobileCardBorder: "#ea580c",
        mobileCardShadowColor: "#ea580c",
        mobileCtaButtonBg: "#ea580c",
        mobileCtaButtonTextColor: "#ffffff",
        mobileCtaButtonShadowColor: "#000000",
        mobileClickHereBadgeBg: "#fde047",
        mobileClickHereBadgeTextColor: "#000000",
      };
    } else if (presetKey === "minimalist") {
      updates = {
        mobileWashiTapeColor: "#e5e7eb",
        mobileWashiTapeStyle: "none",
        mobileNowBadgeText: "STATUS",
        mobileNowBadgeBg: "#000000",
        mobileNowBadgeTextColor: "#ffffff",
        mobileCenterTrackIcon: "●",
        mobileCenterTrackText: "RESEARCH & DEV",
        mobileCenterTrackTextColor: "#000000",
        mobileCenterTrackBg: "#f4f4f5",
        mobileCenterTrackBorder: "#000000",
        mobileCenterTrackShadowColor: "#000000",
        mobileRolePillText: "Software Engineer",
        mobileRolePillIcon: "—",
        mobileRolePillBg: "#f4f4f5",
        mobileRolePillBorder: "#000000",
        mobileRolePillTextColor: "#000000",
        mobileWorkplacePillText: "IIT Madras",
        mobileWorkplacePillIcon: "—",
        mobileWorkplacePillBg: "#ffffff",
        mobileWorkplacePillBorder: "#000000",
        mobileWorkplacePillTextColor: "#000000",
        mobileSocialButtonStyle: "white",
        mobileConnectNote: "CONNECT",
        mobileConnectNoteColor: "#000000",
        mobileCardBg: "#ffffff",
        mobileCardBorder: "#000000",
        mobileCardShadowColor: "#000000",
        mobileCtaButtonBg: "#000000",
        mobileCtaButtonTextColor: "#ffffff",
        mobileCtaButtonShadowColor: "#71717a",
        mobileClickHereBadgeBg: "#000000",
        mobileClickHereBadgeTextColor: "#ffffff",
      };
    }

    if (presetKey !== "midnight" && presetKey !== "cyber") {
      updates.mobileNameColor = updates.mobileNameColor ?? "#000000";
    }

    const updated = {
      ...portfolio,
      personal: {
        ...portfolio.personal,
        ...updates,
      },
    };
    setPortfolio(updated);
    saveInstantly(updated, `Applied "${presetKey}" mobile preset!`);
  };

  return (
    <div className="space-y-6">
      {/* ── STATION HEADER ── */}
      <div className={`${INK_CARD_CLASS} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-rose-300 border-2 border-black shadow-[2px_2px_0_#000]">
              <Phone className="w-4 h-4 text-black" />
            </span>
            <div>
              <span className="block font-mono text-[10px] font-black uppercase tracking-widest text-rose-700">
                Mobile Phone Cover (iOS &amp; Android &lt; 768px)
              </span>
              <h2 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-black uppercase text-stone-900 tracking-tight leading-none">
                Mobile Bento Dossier Studio
              </h2>
            </div>
          </div>
          <p className="font-mono text-xs text-stone-600 mt-2">
            Dedicated editor for your full-page portrait photo, frosted bottom Bento Dossier card, Mandate pill, and Explore CTA button on phones. Completely independent from Desktop.
          </p>
        </div>

        <button
          type="button"
          onClick={() => saveInstantly(portfolio, "Mobile cover settings saved!")}
          className={INK_BUTTON_PRIMARY}
        >
          <Check className="w-4 h-4" />
          <span>Save Mobile Cover</span>
        </button>
      </div>

      {/* ── SPLIT-PANE EDITOR + LIVE PHONE SIMULATOR ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: Mobile Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Clean Studio Section Switcher */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white border-2 border-slate-900 shadow-[3px_3px_0_#0f172a]">
            {[
              { id: "photo", label: "1. Photo & HUD" },
              { id: "card", label: "2. Card & Badges" },
              { id: "cta", label: "3. Socials & CTA" },
              { id: "all", label: "All Sections" },
            ].map((grp) => {
              const isSelected = activeGroup === grp.id;
              return (
                <button
                  key={grp.id}
                  type="button"
                  onClick={() => setActiveGroup(grp.id as typeof activeGroup)}
                  className={`px-3 py-1.5 rounded-xl font-mono text-[11px] font-black transition-all cursor-pointer ${
                    isSelected
                      ? "bg-indigo-600 text-white shadow-xs"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {grp.label}
                </button>
              );
            })}
          </div>

          {/* 1. Top HUD & Dual-Mode Cover Visual (Photo or No-Photo Editorial) */}
          {(activeGroup === "all" || activeGroup === "photo") && (
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-black/10">
              <div className="flex items-center gap-2">
                {portfolio.personal.showMobilePhoto !== false ? (
                  <ImageIcon className="w-4 h-4 text-rose-600" />
                ) : (
                  <Type className="w-4 h-4 text-indigo-600" />
                )}
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                  1. Top HUD &amp; Cover Visual Mode
                </h3>
              </div>
              {portfolio.personal.showMobilePhoto !== false && (
                <button
                  type="button"
                  onClick={handleAutoMatchPhotoColors}
                  disabled={isSamplingPalette}
                  className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 font-mono text-[10px] font-black uppercase flex items-center gap-1.5 cursor-pointer border-2 border-indigo-950 shadow-[2px_2px_0_#312e81] disabled:opacity-50"
                >
                  <Wand2 className="w-3.5 h-3.5 text-cyan-200" />
                  <span>{isSamplingPalette ? "Sampling..." : "Auto-Match Colors From Photo"}</span>
                </button>
              )}
            </div>

            {/* Dual-Mode Toggle: With Photo (70/30 Blur) vs No-Photo Editorial */}
            <div className="p-3 rounded-2xl bg-indigo-50/70 border-[1.5px] border-indigo-200 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-black uppercase text-indigo-950">
                  Cover Background Style
                </span>
                <span className="font-mono text-[10px] font-bold text-indigo-700">
                  {portfolio.personal.showMobilePhoto !== false ? "Photo Active" : "Editorial (No Photo)"}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, showMobilePhoto: true },
                    }))
                  }
                  className={`px-3 py-2 rounded-xl font-mono text-[11px] font-black flex items-center justify-center gap-1.5 border-2 transition-all cursor-pointer ${
                    portfolio.personal.showMobilePhoto !== false
                      ? "bg-slate-900 text-white border-slate-900 shadow-[2.5px_2.5px_0_#4f46e5]"
                      : "bg-white text-slate-700 border-slate-300 hover:border-slate-900"
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Full-Bleed Photo</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, showMobilePhoto: false },
                    }))
                  }
                  className={`px-3 py-2 rounded-xl font-mono text-[11px] font-black flex items-center justify-center gap-1.5 border-2 transition-all cursor-pointer ${
                    portfolio.personal.showMobilePhoto === false
                      ? "bg-indigo-600 text-white border-slate-900 shadow-[2.5px_2.5px_0_#0f172a]"
                      : "bg-white text-slate-700 border-slate-300 hover:border-indigo-500"
                  }`}
                >
                  <Type className="w-3.5 h-3.5" />
                  <span>No Photo (Editorial)</span>
                </button>
              </div>
            </div>

            {/* Top HUD Status Bar */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border-[1.5px] border-slate-300 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-black uppercase text-stone-900">
                  Top Floating HUD Pill (With Light/Dark Toggle)
                </span>
                <label className="flex items-center gap-1.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={portfolio.personal.showMobileTopHud !== false}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, showMobileTopHud: e.target.checked },
                      }))
                    }
                    className="rounded border-slate-900 text-indigo-600 focus:ring-0 cursor-pointer"
                  />
                  <span className="font-mono text-[10.5px] font-bold text-slate-800">Show HUD</span>
                </label>
              </div>
              <input
                type="text"
                value={portfolio.personal.mobileTopStatusText ?? "📍 Chennai · Open to AI/ML"}
                onChange={(e) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, mobileTopStatusText: e.target.value },
                  }))
                }
                placeholder="📍 Chennai · Open to AI/ML"
                className={INK_INPUT_CLASS}
              />
            </div>

            {portfolio.personal.showMobilePhoto !== false ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block font-mono text-[11px] font-bold text-stone-700">
                        Mobile Photo URL or Google Drive Link:
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: {
                              ...prev.personal,
                              mobilePhotoUrl: "",
                              showMobilePhoto: false,
                            },
                          }))
                        }
                        className="inline-flex items-center gap-1 font-mono text-[10px] font-black text-rose-600 hover:underline cursor-pointer"
                        title="Remove mobile photo and switch to No-Photo Editorial Cover"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Remove Photo</span>
                      </button>
                    </div>
                    <input
                      type="text"
                      value={
                        (portfolio.personal.mobilePhotoUrl || "").startsWith("data:")
                          ? ""
                          : portfolio.personal.mobilePhotoUrl || ""
                      }
                      onChange={(e) =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: {
                            ...prev.personal,
                            mobilePhotoUrl: e.target.value,
                            showMobilePhoto: true,
                          },
                        }))
                      }
                      placeholder={
                        (portfolio.personal.mobilePhotoUrl || "").startsWith("data:")
                          ? "Uploaded photo active (paste URL to replace)"
                          : "https://drive.google.com/file/d/..."
                      }
                      className={INK_INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                      Or Upload Mobile Photo Directly:
                    </label>
                    <input
                      type="file"
                      ref={mobileFileInputRef}
                      accept="image/*"
                      onChange={handleMobilePhotoUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => mobileFileInputRef.current?.click()}
                      disabled={isUploadingPhoto}
                      className={`${INK_BUTTON_SECONDARY} w-full justify-center`}
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>{isUploadingPhoto ? "Compressing..." : "Select Mobile Photo"}</span>
                    </button>
                  </div>
                </div>

                <PhotoFramingControls
                  label="Mobile Portrait Crop, Scale & Focal Offset"
                  zoom={portfolio.personal.mobilePhotoZoom ?? portfolio.personal.coverPhotoZoom ?? 1}
                  positionX={portfolio.personal.mobilePhotoPositionX ?? 50}
                  positionY={portfolio.personal.mobilePhotoPositionY ?? 20}
                  onChange={(updates) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: {
                        ...prev.personal,
                        ...(updates.zoom !== undefined && { mobilePhotoZoom: updates.zoom }),
                        ...(updates.positionX !== undefined && {
                          mobilePhotoPositionX: updates.positionX,
                        }),
                        ...(updates.positionY !== undefined && {
                          mobilePhotoPositionY: updates.positionY,
                        }),
                      },
                    }))
                  }
                  onReset={() =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: {
                        ...prev.personal,
                        mobilePhotoZoom: 1,
                        mobilePhotoPositionX: 50,
                        mobilePhotoPositionY: 20,
                      },
                    }))
                  }
                />
              </>
            ) : (
              <div className="p-4 rounded-2xl bg-slate-50 border-[1.5px] border-slate-300 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-black uppercase text-stone-900">
                    No-Photo Editorial Hero Typography
                  </span>
                  <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-300">
                    Aurora + HA Monogram
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                      Edition Stamp Pill
                    </label>
                    <input
                      type="text"
                      value={portfolio.personal.mobileEditorialBadgeText ?? "EDITION // 2026"}
                      onChange={(e) =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, mobileEditorialBadgeText: e.target.value },
                        }))
                      }
                      placeholder="EDITION // 2026"
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                      Hero Display Statement
                    </label>
                    <input
                      type="text"
                      value={portfolio.personal.mobileEditorialHeadline ?? "TEACHING MACHINES TO LEARN"}
                      onChange={(e) =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, mobileEditorialHeadline: e.target.value },
                        }))
                      }
                      placeholder="TEACHING MACHINES TO LEARN"
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                </div>
                <p className="font-mono text-[10px] text-slate-500">
                  Tip: The 3 floating domain pills pull directly from your Focus Chips in Section 2, and the subtitle reflects your Headline.
                </p>
              </div>
            )}
          </div>
          )}

          {/* 2. Bento Dossier Card Studio */}
          {(activeGroup === "all" || activeGroup === "card") && (
          <div className={`${INK_CARD_CLASS} space-y-5`}>
            <div className="flex items-center justify-between pb-3 border-b-2 border-black/10">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-rose-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                  2. Bento Dossier Card Studio
                </h3>
              </div>
              <span className="font-mono text-[10px] font-black px-2 py-0.5 rounded bg-emerald-200 text-black border border-black">
                100% Themeable
              </span>
            </div>

            {/* 1-Click Aesthetic Presets */}
            <div className="space-y-2">
              <span className="block font-mono text-xs font-black uppercase text-stone-800">
                1-Click Colorway Presets:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                <button
                  type="button"
                  onClick={() => applyPreset("comic")}
                  className="p-2 rounded-xl border-2 border-black bg-pink-200 hover:bg-pink-300 font-mono text-[11px] font-black text-black cursor-pointer shadow-[2px_2px_0_#000] active:translate-y-0.5"
                >
                  🎨 Pop Comic
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset("midnight")}
                  className="p-2 rounded-xl border-2 border-slate-900 bg-indigo-950 text-indigo-100 hover:bg-indigo-900 font-mono text-[11px] font-black cursor-pointer shadow-[2px_2px_0_#6366f1] active:translate-y-0.5"
                >
                  🌌 Midnight
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset("cyber")}
                  className="p-2 rounded-xl border-2 border-black bg-emerald-950 text-emerald-300 hover:bg-emerald-900 font-mono text-[11px] font-black cursor-pointer shadow-[2px_2px_0_#22c55e] active:translate-y-0.5"
                >
                  ⚡ Cyber
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset("sunset")}
                  className="p-2 rounded-xl border-2 border-slate-900 bg-rose-100 hover:bg-rose-200 font-mono text-[11px] font-black text-rose-950 cursor-pointer shadow-[2px_2px_0_#0f172a] active:translate-y-0.5"
                >
                  🌇 Sunset
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset("minimalist")}
                  className="p-2 rounded-xl border-2 border-black bg-white hover:bg-stone-100 font-mono text-[11px] font-black text-black cursor-pointer shadow-[2px_2px_0_#000] active:translate-y-0.5 col-span-2 sm:col-span-1"
                >
                  ⚪ Minimal
                </button>
              </div>
            </div>

            {/* A. Hero Name & Card Surface */}
            <div className="p-4 rounded-2xl bg-slate-50 border-[1.5px] border-slate-300 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="block font-mono text-xs font-black uppercase text-stone-900">
                  A. Dossier Card Name &amp; Surface Colors
                </span>
                <label className="flex items-center gap-1.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={portfolio.personal.mobileDarkAdaptiveCard !== false}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, mobileDarkAdaptiveCard: e.target.checked },
                      }))
                    }
                    className="rounded border-slate-900 text-indigo-600 focus:ring-0 cursor-pointer"
                  />
                  <span className="font-mono text-[10px] font-bold text-slate-700">
                    Dark Mode Glass Adapt
                  </span>
                </label>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                    Card Display Name:
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.mobileCardName ?? portfolio.personal.name ?? "HARSH ARYAN"}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, mobileCardName: e.target.value },
                      }))
                    }
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <ColorPickerField
                  label="Name Text Color"
                  value={portfolio.personal.mobileNameColor || "#000000"}
                  onChange={(val) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, mobileNameColor: val },
                    }))
                  }
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <ColorPickerField
                  label="Card Fill"
                  value={portfolio.personal.mobileCardBg || "#ffffff"}
                  onChange={(val) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, mobileCardBg: val },
                    }))
                  }
                />
                <ColorPickerField
                  label="Card Border"
                  value={portfolio.personal.mobileCardBorder || "#000000"}
                  onChange={(val) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, mobileCardBorder: val },
                    }))
                  }
                />
                <ColorPickerField
                  label="Card Shadow"
                  value={portfolio.personal.mobileCardShadowColor || "#000000"}
                  onChange={(val) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, mobileCardShadowColor: val },
                    }))
                  }
                />
              </div>
            </div>

            {/* A2. Mobile Bio Line & Quick Focus Chips */}
            <div className="p-4 rounded-2xl bg-slate-50 border-[1.5px] border-slate-300 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-black uppercase text-stone-900">
                  Focus Tagline &amp; Micro Stack Chips
                </span>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-1.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={portfolio.personal.showMobileSubtitle !== false}
                      onChange={(e) =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, showMobileSubtitle: e.target.checked },
                        }))
                      }
                      className="rounded border-slate-900 text-indigo-600 focus:ring-0 cursor-pointer"
                    />
                    <span className="font-mono text-[10px] font-bold text-slate-700">Subtitle</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={portfolio.personal.showMobileFocusChips !== false}
                      onChange={(e) =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, showMobileFocusChips: e.target.checked },
                        }))
                      }
                      className="rounded border-slate-900 text-indigo-600 focus:ring-0 cursor-pointer"
                    />
                    <span className="font-mono text-[10px] font-bold text-slate-700">Chips</span>
                  </label>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                    Mobile Card Subtitle:
                  </label>
                  <input
                    type="text"
                    value={
                      portfolio.personal.mobileSubtitle ??
                      "Exploring Data Science, ML & Scientific Computing"
                    }
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, mobileSubtitle: e.target.value },
                      }))
                    }
                    placeholder="Exploring Data Science, ML & Scientific Computing"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                    Focus Stack Chips (Comma-separated, max 4):
                  </label>
                  <input
                    type="text"
                    value={
                      portfolio.personal.mobileFocusChips ?? "Python, PyTorch, Data Science, ML"
                    }
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, mobileFocusChips: e.target.value },
                      }))
                    }
                    placeholder="Python, PyTorch, Data Science, ML"
                    className={INK_INPUT_CLASS}
                  />
                </div>
              </div>
            </div>

            {/* B. Japanese Washi Tape */}
            <div className="p-4 rounded-2xl bg-slate-50 border-[1.5px] border-slate-300 space-y-3">
              <span className="block font-mono text-xs font-black uppercase text-stone-900">
                B. Signature Washi Tape
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                    Tape Style Texture:
                  </label>
                  <select
                    value={portfolio.personal.mobileWashiTapeStyle || "striped"}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, mobileWashiTapeStyle: e.target.value },
                      }))
                    }
                    className={INK_INPUT_CLASS}
                  >
                    <option value="striped">Striped Texture</option>
                    <option value="dots">Halftone Dots</option>
                    <option value="solid">Solid Masking Tape</option>
                    <option value="none">Hidden (No Tape)</option>
                  </select>
                </div>
                <ColorPickerField
                  label="Tape Color"
                  value={portfolio.personal.mobileWashiTapeColor || "#facc15"}
                  onChange={(val) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, mobileWashiTapeColor: val },
                    }))
                  }
                />
              </div>
            </div>

            {/* C. Header Row Badges & Mandate Pill Studio */}
            <div className="p-4 rounded-2xl bg-slate-50 border-[1.5px] border-slate-300 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-black uppercase text-stone-900">
                  C. Header Badges &amp; Mandate Pill Studio
                </span>
                <label className="flex items-center gap-1.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={portfolio.personal.showMobileCenterTrackPill !== false}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: {
                          ...prev.personal,
                          showMobileCenterTrackPill: e.target.checked,
                        },
                      }))
                    }
                    className="rounded border-black text-black focus:ring-0 cursor-pointer"
                  />
                  <span className="font-mono text-[10.5px] font-bold text-stone-800">
                    Show Mandate Pill
                  </span>
                </label>
              </div>

              {/* NOW Pill */}
              <div className="p-3 rounded-xl bg-white border border-black/20 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                    NOW Pill Text
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.mobileNowBadgeText ?? "NOW"}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, mobileNowBadgeText: e.target.value },
                      }))
                    }
                    placeholder="NOW"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <ColorPickerField
                  label="NOW Background"
                  value={portfolio.personal.mobileNowBadgeBg || "#f43f5e"}
                  onChange={(val) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, mobileNowBadgeBg: val },
                    }))
                  }
                />
                <ColorPickerField
                  label="NOW Text"
                  value={portfolio.personal.mobileNowBadgeTextColor || "#ffffff"}
                  onChange={(val) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, mobileNowBadgeTextColor: val },
                    }))
                  }
                />
              </div>

              {/* Mandate Pill */}
              <div className="p-3 rounded-xl bg-white border border-black/20 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <div>
                    <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                      Icon
                    </label>
                    <input
                      type="text"
                      value={portfolio.personal.mobileCenterTrackIcon ?? "✦"}
                      onChange={(e) =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, mobileCenterTrackIcon: e.target.value },
                        }))
                      }
                      className={`${INK_INPUT_CLASS} text-center`}
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                      Mandate Status Text
                    </label>
                    <input
                      type="text"
                      value={portfolio.personal.mobileCenterTrackText ?? ""}
                      onChange={(e) =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, mobileCenterTrackText: e.target.value },
                        }))
                      }
                      placeholder="Auto-follows Role Track if left blank (e.g. INTERNSHIP · ACTIVE)"
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-mono text-[9.5px] text-stone-500">Icons:</span>
                  {["✦", "🛸", "⚡", "⚗️", "●", "🔥", "👾", "🔬", "✨", "⭐"].map((icon) => (
                    <button
                      key={icon}
                      type="button"
                      onClick={() =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, mobileCenterTrackIcon: icon },
                        }))
                      }
                      className={`w-6 h-6 rounded flex items-center justify-center font-mono text-xs cursor-pointer border ${
                        (portfolio.personal.mobileCenterTrackIcon ?? "✦") === icon
                          ? "bg-black text-white border-black"
                          : "bg-stone-50 hover:bg-stone-200 border-stone-300"
                      }`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <ColorPickerField
                    label="Pill Fill"
                    value={portfolio.personal.mobileCenterTrackBg || "#e0f2fe"}
                    onChange={(val) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, mobileCenterTrackBg: val },
                      }))
                    }
                  />
                  <ColorPickerField
                    label="Pill Border"
                    value={portfolio.personal.mobileCenterTrackBorder || "#0284c7"}
                    onChange={(val) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, mobileCenterTrackBorder: val },
                      }))
                    }
                  />
                  <ColorPickerField
                    label="Pill Text"
                    value={portfolio.personal.mobileCenterTrackTextColor || "#0369a1"}
                    onChange={(val) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, mobileCenterTrackTextColor: val },
                      }))
                    }
                  />
                  <ColorPickerField
                    label="3D Shadow"
                    value={portfolio.personal.mobileCenterTrackShadowColor || "#000000"}
                    onChange={(val) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, mobileCenterTrackShadowColor: val },
                      }))
                    }
                  />
                </div>
              </div>
            </div>

            {/* D. Role & Workplace Capsules */}
            <div className="p-4 rounded-2xl bg-slate-50 border-[1.5px] border-slate-300 space-y-3">
              <span className="block font-mono text-xs font-black uppercase text-stone-900">
                D. Role &amp; Workplace Capsules
              </span>

              <div className="p-3 rounded-xl bg-white border border-black/20 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                  <div>
                    <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                      Icon
                    </label>
                    <input
                      type="text"
                      value={portfolio.personal.mobileRolePillIcon ?? "✦"}
                      onChange={(e) =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, mobileRolePillIcon: e.target.value },
                        }))
                      }
                      className={`${INK_INPUT_CLASS} text-center`}
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                      Role Capsule Text
                    </label>
                    <input
                      type="text"
                      value={portfolio.personal.mobileRolePillText ?? "Data Science Intern"}
                      onChange={(e) =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, mobileRolePillText: e.target.value },
                        }))
                      }
                      placeholder="Data Science Intern"
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <ColorPickerField
                    label="Fill"
                    value={portfolio.personal.mobileRolePillBg || "#fef08a"}
                    onChange={(val) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, mobileRolePillBg: val },
                      }))
                    }
                  />
                  <ColorPickerField
                    label="Border"
                    value={portfolio.personal.mobileRolePillBorder || "#8b5cf6"}
                    onChange={(val) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, mobileRolePillBorder: val },
                      }))
                    }
                  />
                  <ColorPickerField
                    label="Text"
                    value={portfolio.personal.mobileRolePillTextColor || "#6d28d9"}
                    onChange={(val) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, mobileRolePillTextColor: val },
                      }))
                    }
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white border border-black/20 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                  <div>
                    <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                      Icon
                    </label>
                    <input
                      type="text"
                      value={portfolio.personal.mobileWorkplacePillIcon ?? "✦"}
                      onChange={(e) =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, mobileWorkplacePillIcon: e.target.value },
                        }))
                      }
                      className={`${INK_INPUT_CLASS} text-center`}
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                      Workplace Capsule Text
                    </label>
                    <input
                      type="text"
                      value={portfolio.personal.mobileWorkplacePillText ?? "@ IIT Madras"}
                      onChange={(e) =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, mobileWorkplacePillText: e.target.value },
                        }))
                      }
                      placeholder="@ IIT Madras"
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <ColorPickerField
                    label="Fill"
                    value={portfolio.personal.mobileWorkplacePillBg || "#bae6fd"}
                    onChange={(val) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, mobileWorkplacePillBg: val },
                      }))
                    }
                  />
                  <ColorPickerField
                    label="Border"
                    value={portfolio.personal.mobileWorkplacePillBorder || "#8b5cf6"}
                    onChange={(val) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, mobileWorkplacePillBorder: val },
                      }))
                    }
                  />
                  <ColorPickerField
                    label="Text"
                    value={portfolio.personal.mobileWorkplacePillTextColor || "#0369a1"}
                    onChange={(val) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, mobileWorkplacePillTextColor: val },
                      }))
                    }
                  />
                </div>
              </div>
            </div>
          </div>
          )}

          {/* 3. Social Buttons, Note & Explore CTA */}
          {(activeGroup === "all" || activeGroup === "cta") && (
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex items-center gap-2 pb-3 border-b-2 border-black/10">
              <Sparkles className="w-4 h-4 text-rose-600" />
              <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                3. Social Connect &amp; &quot;Explore Portfolio&quot; CTA
              </h3>
            </div>

            {/* Social Buttons & Curved Note */}
            <div className="p-4 rounded-2xl bg-slate-50 border-[1.5px] border-slate-300 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-black uppercase text-stone-900">
                  Social Buttons &amp; Note
                </span>
                {onNavigateTab && (
                  <button
                    type="button"
                    onClick={() => onNavigateTab("contact")}
                    className="font-mono text-[10px] font-black text-indigo-700 hover:underline cursor-pointer"
                  >
                    Edit GitHub / LinkedIn / Email URLs →
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                    Social Button Style
                  </label>
                  <select
                    value={portfolio.personal.mobileSocialButtonStyle || "light"}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, mobileSocialButtonStyle: e.target.value },
                      }))
                    }
                    className={INK_INPUT_CLASS}
                  >
                    <option value="light">Tinted Colorway (Sky &amp; Rose)</option>
                    <option value="white">Clean White &amp; Solid Border</option>
                    <option value="dark">Jet Black Minimalist</option>
                  </select>
                </div>
                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                    Handwritten Note Text
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.mobileConnectNote ?? "LET'S CONNECT"}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, mobileConnectNote: e.target.value },
                      }))
                    }
                    placeholder="LET'S CONNECT"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <ColorPickerField
                  label="Note Color"
                  value={portfolio.personal.mobileConnectNoteColor || "#18181b"}
                  onChange={(val) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, mobileConnectNoteColor: val },
                    }))
                  }
                />
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border-[1.5px] border-slate-300 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                  Floating Badge Text
                </label>
                <input
                  type="text"
                  value={portfolio.personal.mobileClickHereBadgeText ?? "CLICK HERE ↓"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, mobileClickHereBadgeText: e.target.value },
                    }))
                  }
                  placeholder="CLICK HERE ↓"
                  className={INK_INPUT_CLASS}
                />
              </div>
              <ColorPickerField
                label="Badge Fill"
                value={portfolio.personal.mobileClickHereBadgeBg || "#86efac"}
                onChange={(val) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, mobileClickHereBadgeBg: val },
                  }))
                }
              />
              <ColorPickerField
                label="Badge Text"
                value={portfolio.personal.mobileClickHereBadgeTextColor || "#000000"}
                onChange={(val) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, mobileClickHereBadgeTextColor: val },
                  }))
                }
              />
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border-[1.5px] border-slate-300 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-3">
                <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                  CTA Button Label
                </label>
                <input
                  type="text"
                  value={portfolio.personal.mobileCtaButtonText ?? "EXPLORE PORTFOLIO"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, mobileCtaButtonText: e.target.value },
                    }))
                  }
                  placeholder="EXPLORE PORTFOLIO"
                  className={INK_INPUT_CLASS}
                />
              </div>
              <ColorPickerField
                label="CTA Fill"
                value={portfolio.personal.mobileCtaButtonBg || "#4f46e5"}
                onChange={(val) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, mobileCtaButtonBg: val },
                  }))
                }
              />
              <ColorPickerField
                label="CTA Text"
                value={portfolio.personal.mobileCtaButtonTextColor || "#ffffff"}
                onChange={(val) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, mobileCtaButtonTextColor: val },
                  }))
                }
              />
              <ColorPickerField
                label="CTA 3D Shadow"
                value={portfolio.personal.mobileCtaButtonShadowColor || "#f43f5e"}
                onChange={(val) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, mobileCtaButtonShadowColor: val },
                  }))
                }
              />
            </div>
          </div>
          )}
        </div>

        {/* RIGHT: 1:1 Real Live Mobile Cover Preview (5 cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-4 space-y-4">
          <div className="p-4 rounded-3xl bg-[#18181b] border-2 border-slate-900 shadow-[6px_6px_0_#0f172a] text-white">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-rose-400" />
                <span className="font-mono text-xs font-black uppercase tracking-wider">
                  Live 1:1 Mobile Cover
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDark((p) => !p)}
                className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 font-mono text-[10px] font-bold flex items-center gap-1 cursor-pointer"
              >
                {previewDark ? (
                  <>
                    <Sun className="w-3 h-3 text-cyan-300" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3 h-3 text-indigo-300" />
                    <span>Dark</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-4 mx-auto w-full max-w-[320px] rounded-[36px] border-[5px] border-black overflow-hidden shadow-2xl relative bg-[#faf8f3]">
              {/* Dynamic Island Notch */}
              <div className="absolute top-2 inset-x-0 mx-auto w-24 h-4 rounded-full bg-black z-40 pointer-events-none" />
              <LiveCoverViewport virtualWidth={390} virtualHeight={780}>
                <MobileDoodleCover
                  isPreview
                  previewData={portfolio}
                  previewDark={previewDark}
                />
              </LiveCoverViewport>
            </div>
          </div>
          <p className="font-mono text-[10.5px] text-slate-500 text-center">
            Exact live mirror of your mobile phone cover — edits reflect immediately.
          </p>
        </div>
      </div>
    </div>
  );
}
