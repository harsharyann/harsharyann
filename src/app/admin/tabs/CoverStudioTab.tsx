"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  Sliders,
  Sparkles,
  Check,
  RotateCcw,
  Upload,
  Image as ImageIcon,
  Palette,
  Phone,
  Monitor,
  Mail,
  Wand2,
  Layers,
  Smile,
  Calendar,
  ToggleLeft,
  ToggleRight,
  ExternalLink,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import {
  BaseTabProps,
  PhotoFramingControls,
  ADMIN_PALETTE_COLORS,
} from "../shared";
import { formatGoogleDriveImageUrl } from "@/lib/googleDrive";
import {
  extractPhotoPalette,
  PhotoPalette,
  DEFAULT_PHOTO_PALETTE,
} from "@/lib/colorExtractor";
import { compressImageFile } from "@/lib/imageCompressor";
import { resolveRoleTrack, ROLE_TRACK_THEMES } from "@/lib/roleTrack";
import { DailyThought } from "@/data/portfolioData";

export function CoverStudioTab({
  portfolio,
  setPortfolio,
  saveInstantly,
}: BaseTabProps) {
  const [coverSubView, setCoverSubView] = useState<"mobile" | "desktop">("mobile");
  const [photoPalette, setPhotoPalette] = useState<PhotoPalette>(DEFAULT_PHOTO_PALETTE);
  const [isSamplingPalette, setIsSamplingPalette] = useState(false);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const mobileFileInputRef = useRef<HTMLInputElement>(null);
  const desktopFileInputRef = useRef<HTMLInputElement>(null);

  const mobilePhotoRaw =
    portfolio.personal.mobilePhotoUrl || portfolio.personal.coverPhotoUrl;
  const mobilePhotoFormatted = formatGoogleDriveImageUrl(mobilePhotoRaw);

  const desktopPhotoRaw =
    portfolio.personal.coverPhotoUrl || portfolio.personal.mobilePhotoUrl;
  const desktopPhotoFormatted = formatGoogleDriveImageUrl(desktopPhotoRaw);

  // Extract photo palette on load or photo change
  useEffect(() => {
    if (mobilePhotoFormatted) {
      extractPhotoPalette(mobilePhotoFormatted)
        .then((pal) => {
          if (pal) setPhotoPalette(pal);
        })
        .catch(() => {});
    }
  }, [mobilePhotoFormatted]);

  // Handler: 1-Click Auto-match all cover colors from photo
  const handleAutoMatchPhotoColors = async () => {
    setIsSamplingPalette(true);
    try {
      const pal = await extractPhotoPalette(mobilePhotoFormatted);
      if (pal) {
        setPhotoPalette(pal);
        const updated = {
          ...portfolio,
          personal: {
            ...portfolio.personal,
            mobileScrollColor1: pal.dominant,
            mobileScrollTextColor1: "#000000",
            mobileScrollColor2: pal.secondary || "#000000",
            mobileScrollTextColor2: pal.accent || "#fde047",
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
          "✨ Auto-matched all mobile cover colors from photo palette!"
        );
      }
    } catch {
      alert("Could not extract photo colors. Defaulting to portfolio palette.");
    } finally {
      setIsSamplingPalette(false);
    }
  };

  // Handler: Mobile Photo Upload
  const handleMobilePhotoUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingPhoto(true);
    try {
      const compressedDataUrl = await compressImageFile(file, 1200, 0.85);
      const updated = {
        ...portfolio,
        personal: {
          ...portfolio.personal,
          mobilePhotoUrl: compressedDataUrl,
        },
      };
      setPortfolio(updated);
      await saveInstantly(updated, "Mobile photo updated!");
    } catch (err) {
      console.error(err);
      alert("Failed to upload photo.");
    } finally {
      setIsUploadingPhoto(false);
    }
  };

  // Handler: Desktop Photo Upload
  const handleDesktopPhotoUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingPhoto(true);
    try {
      const compressedDataUrl = await compressImageFile(file, 1400, 0.85);
      const updated = {
        ...portfolio,
        personal: {
          ...portfolio.personal,
          coverPhotoUrl: compressedDataUrl,
        },
      };
      setPortfolio(updated);
      await saveInstantly(updated, "Desktop cover photo updated!");
    } catch (err) {
      console.error(err);
      alert("Failed to upload photo.");
    } finally {
      setIsUploadingPhoto(false);
    }
  };

  // 1-Click Aesthetic Presets for Bento Card & Ribbons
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
        mobileScrollColor1: "#f472b6",
        mobileScrollTextColor1: "#000000",
        mobileScrollColor2: "#22d3ee",
        mobileScrollTextColor2: "#000000",
        mobileCtaButtonBg: "#4f46e5",
        mobileCtaButtonTextColor: "#ffffff",
        mobileCtaButtonShadowColor: "#f43f5e",
        mobileClickHereBadgeBg: "#86efac",
        mobileClickHereBadgeTextColor: "#000000",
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
        mobileScrollColor1: "#22c55e",
        mobileScrollTextColor1: "#000000",
        mobileScrollColor2: "#000000",
        mobileScrollTextColor2: "#4ade80",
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
        mobileScrollColor1: "#f97316",
        mobileScrollTextColor1: "#ffffff",
        mobileScrollColor2: "#fbbf24",
        mobileScrollTextColor2: "#000000",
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
        mobileScrollColor1: "#000000",
        mobileScrollTextColor1: "#ffffff",
        mobileScrollColor2: "#ffffff",
        mobileScrollTextColor2: "#000000",
        mobileCtaButtonBg: "#000000",
        mobileCtaButtonTextColor: "#ffffff",
        mobileCtaButtonShadowColor: "#71717a",
        mobileClickHereBadgeBg: "#000000",
        mobileClickHereBadgeTextColor: "#ffffff",
      };
    }

    const updated = {
      ...portfolio,
      personal: {
        ...portfolio.personal,
        ...updates,
      },
    };
    setPortfolio(updated);
    saveInstantly(updated, `Applied "${presetKey}" preset!`);
  };

  // Helper for thoughts list
  const activeThoughtsList: DailyThought[] =
    portfolio.dailyThoughts && portfolio.dailyThoughts.length > 0
      ? portfolio.dailyThoughts
      : [
          { dayIndex: 1, dayName: "Monday", persona: "The Dreamer", quote: "Deep learning models require intuitive interfaces." },
          { dayIndex: 2, dayName: "Tuesday", persona: "The Builder", quote: "Algorithms are ideas translated into mathematical motion." },
          { dayIndex: 3, dayName: "Wednesday", persona: "The Thinker", quote: "Clean typography makes complex tools feel effortless." },
          { dayIndex: 4, dayName: "Thursday", persona: "The Explorer", quote: "Data without synthesis is just noise." },
          { dayIndex: 5, dayName: "Friday", persona: "The Creator", quote: "Building software that bridges theory with production." },
          { dayIndex: 6, dayName: "Saturday", persona: "The Rebel", quote: "Exploring new paradigms in neural architectures." },
          { dayIndex: 0, dayName: "Sunday", persona: "The Philosopher", quote: "Rest, reflect, and architect the next breakthrough." },
        ];

  return (
    <div className="space-y-6">
      {/* ── TOP CONTROL BAR ── */}
      <div className="p-5 sm:p-6 rounded-3xl bg-white border border-stone-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-amber-500" />
            <h2 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-black uppercase text-stone-900 tracking-tight">
              Cover Page & Hero Studio
            </h2>
          </div>
          <p className="font-mono text-xs text-stone-500 mt-1">
            Independently calibrate Mobile Bento Dossier Cover & Desktop Interactive Hero Stage.
          </p>
        </div>

        {/* View Switcher: Mobile vs Desktop */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="inline-flex p-1 rounded-xl bg-stone-100 border border-stone-200">
            <button
              type="button"
              onClick={() => setCoverSubView("mobile")}
              className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                coverSubView === "mobile"
                  ? "bg-black text-white shadow-xs font-black"
                  : "text-stone-600 hover:text-black"
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Mobile Phone Cover</span>
            </button>
            <button
              type="button"
              onClick={() => setCoverSubView("desktop")}
              className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                coverSubView === "desktop"
                  ? "bg-black text-white shadow-xs font-black"
                  : "text-stone-600 hover:text-black"
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Desktop & Laptop Stage</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => saveInstantly(portfolio, "Cover studio changes saved!")}
            className="px-4 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Save Cover</span>
          </button>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ── MOBILE COVER STUDIO ── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {coverSubView === "mobile" && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* LEFT: Mobile Controls Column (7 cols) */}
          <div className="xl:col-span-7 space-y-6">
            {/* 1. Mobile Photo Mounting & Framing */}
            <div className="p-5 sm:p-6 rounded-3xl bg-white border-2 border-black shadow-[4px_4px_0_#000] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                <div className="flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-amber-500" />
                  <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                    1. Mobile Portrait Photo & Framing
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleAutoMatchPhotoColors}
                  disabled={isSamplingPalette}
                  className="px-3 py-1 rounded-xl bg-black text-white hover:bg-stone-800 font-mono text-[10.5px] font-black uppercase flex items-center gap-1.5 cursor-pointer shadow-xs transition-transform hover:scale-[1.02] disabled:opacity-50"
                  title="Extract colors from photo and auto-color ribbons, CTA button & card"
                >
                  <Wand2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>{isSamplingPalette ? "Sampling..." : "Auto-Match Colors From Photo"}</span>
                </button>
              </div>

              {/* Upload photo or Google Drive Link */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                    Photo URL or Google Drive Link:
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.mobilePhotoUrl || ""}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, mobilePhotoUrl: e.target.value },
                      }))
                    }
                    placeholder="https://drive.google.com/file/d/..."
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                    Or Upload File Directly:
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
                    className="w-full py-2 px-3 rounded-xl border border-stone-300 bg-stone-50 hover:bg-stone-100 font-mono text-xs font-bold text-stone-800 flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <Upload className="w-3.5 h-3.5 text-stone-500" />
                    <span>{isUploadingPhoto ? "Processing..." : "Select Local Photo"}</span>
                  </button>
                </div>
              </div>

              {/* Photo Framing (Zoom & Pan Controls) */}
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
                      ...(updates.positionX !== undefined && { mobilePhotoPositionX: updates.positionX }),
                      ...(updates.positionY !== undefined && { mobilePhotoPositionY: updates.positionY }),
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
            </div>

            {/* 2. Scrolling Ribbons Manager (Crossed Tickers) */}
            <div className="p-5 sm:p-6 rounded-3xl bg-white border-2 border-black shadow-[4px_4px_0_#000] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                    2. Crossed Ticker Ribbons
                  </h3>
                </div>
                <span className="font-mono text-[10px] font-bold text-stone-500 bg-stone-100 px-2 py-0.5 rounded border border-stone-200">
                  Dual Animated Marquees
                </span>
              </div>

              {/* Top Ribbon (Ribbon 1) */}
              <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-black uppercase text-stone-800">
                    Top Ribbon (Left Marquee):
                  </span>
                </div>
                <input
                  type="text"
                  value={
                    portfolio.personal.mobileScrollText1 ??
                    portfolio.personal.mobileTagline ??
                    "TEACHING MACHINES TO LEARN ✦ BUILDING SCIENTIFIC SOFTWARE"
                  }
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: {
                        ...prev.personal,
                        mobileScrollText1: e.target.value,
                        mobileTagline: e.target.value,
                      },
                    }))
                  }
                  placeholder="e.g. TEACHING MACHINES TO LEARN ✦ BUILDING SCIENTIFIC SOFTWARE"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
                />

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
                      Background Color:
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={portfolio.personal.mobileScrollColor1 || "#f472b6"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileScrollColor1: e.target.value },
                          }))
                        }
                        className="w-8 h-8 rounded-lg border border-black p-0.5 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={portfolio.personal.mobileScrollColor1 || "#f472b6"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileScrollColor1: e.target.value },
                          }))
                        }
                        className="w-24 px-2 py-1 rounded bg-white border border-stone-300 font-mono text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
                      Text Color:
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={portfolio.personal.mobileScrollTextColor1 || "#000000"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileScrollTextColor1: e.target.value },
                          }))
                        }
                        className="w-8 h-8 rounded-lg border border-black p-0.5 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={portfolio.personal.mobileScrollTextColor1 || "#000000"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileScrollTextColor1: e.target.value },
                          }))
                        }
                        className="w-24 px-2 py-1 rounded bg-white border border-stone-300 font-mono text-xs"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Ribbon (Ribbon 2) */}
              <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-black uppercase text-stone-800">
                    Bottom Ribbon (Right Marquee):
                  </span>
                </div>
                <input
                  type="text"
                  value={
                    portfolio.personal.mobileScrollText2 ??
                    "FULL-STACK AI ✦ DEEP LEARNING ✦ DATA SYSTEMS ✦ CREATIVE COMPUTING"
                  }
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, mobileScrollText2: e.target.value },
                    }))
                  }
                  placeholder="e.g. FULL-STACK AI ✦ DEEP LEARNING ✦ DATA SYSTEMS"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
                />

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
                      Background Color:
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={portfolio.personal.mobileScrollColor2 || "#22d3ee"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileScrollColor2: e.target.value },
                          }))
                        }
                        className="w-8 h-8 rounded-lg border border-black p-0.5 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={portfolio.personal.mobileScrollColor2 || "#22d3ee"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileScrollColor2: e.target.value },
                          }))
                        }
                        className="w-24 px-2 py-1 rounded bg-white border border-stone-300 font-mono text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
                      Text Color:
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={portfolio.personal.mobileScrollTextColor2 || "#000000"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileScrollTextColor2: e.target.value },
                          }))
                        }
                        className="w-8 h-8 rounded-lg border border-black p-0.5 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={portfolio.personal.mobileScrollTextColor2 || "#000000"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileScrollTextColor2: e.target.value },
                          }))
                        }
                        className="w-24 px-2 py-1 rounded bg-white border border-stone-300 font-mono text-xs"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Bento Dossier Card Studio */}
            <div className="p-5 sm:p-6 rounded-3xl bg-white border-2 border-black shadow-[4px_4px_0_#000] space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                <div className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-amber-500" />
                  <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                    3. Bento Dossier Card Studio
                  </h3>
                </div>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300">
                  100% Themeable
                </span>
              </div>

              {/* 1-Click Aesthetic Presets */}
              <div className="space-y-2">
                <label className="block font-mono text-xs font-bold text-stone-800">
                  ⚡ 1-Click Aesthetic Colorway Presets:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => applyPreset("comic")}
                    className="p-2.5 rounded-xl border-2 border-black bg-pink-100 hover:bg-pink-200 font-mono text-xs font-bold text-black flex items-center justify-center gap-1.5 cursor-pointer shadow-xs transition-transform active:scale-95"
                  >
                    <span>🎨 Pop Comic</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset("cyber")}
                    className="p-2.5 rounded-xl border-2 border-black bg-emerald-950 text-emerald-300 hover:bg-emerald-900 font-mono text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs transition-transform active:scale-95"
                  >
                    <span>⚡ Cyber Matrix</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset("sunset")}
                    className="p-2.5 rounded-xl border-2 border-black bg-amber-100 hover:bg-amber-200 font-mono text-xs font-bold text-amber-900 flex items-center justify-center gap-1.5 cursor-pointer shadow-xs transition-transform active:scale-95"
                  >
                    <span>🌅 Sunset Amber</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset("minimalist")}
                    className="p-2.5 rounded-xl border-2 border-black bg-stone-100 hover:bg-stone-200 font-mono text-xs font-bold text-black flex items-center justify-center gap-1.5 cursor-pointer shadow-xs transition-transform active:scale-95"
                  >
                    <span>⚪ Minimal Monolith</span>
                  </button>
                </div>
              </div>

              {/* Section A: Name inside Info Card */}
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-black uppercase text-amber-900">
                    A. Hero Name Inside Dossier Box:
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
                      Display Name:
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
                      placeholder="HARSH ARYAN"
                      className="w-full px-3 py-2 rounded-xl bg-white border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
                      Name Color:
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={portfolio.personal.mobileNameColor || "#000000"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileNameColor: e.target.value },
                          }))
                        }
                        className="w-8 h-8 rounded-lg border border-black p-0.5 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={portfolio.personal.mobileNameColor || "#000000"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileNameColor: e.target.value },
                          }))
                        }
                        className="w-20 px-2 py-1 rounded bg-white border border-stone-300 font-mono text-xs"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section B: Japanese Washi Tape */}
              <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
                <span className="font-mono text-xs font-black uppercase text-stone-800">
                  B. Signature Japanese Washi Tape:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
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
                      className="w-full px-3 py-2 rounded-xl bg-white border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
                    >
                      <option value="striped">Striped Texture</option>
                      <option value="dots">Halftone Dots</option>
                      <option value="solid">Solid Masking Tape</option>
                      <option value="none">Hidden (No Tape)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
                      Tape Color:
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={portfolio.personal.mobileWashiTapeColor || "#facc15"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileWashiTapeColor: e.target.value },
                          }))
                        }
                        className="w-8 h-8 rounded-lg border border-black p-0.5 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={portfolio.personal.mobileWashiTapeColor || "#facc15"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileWashiTapeColor: e.target.value },
                          }))
                        }
                        className="w-24 px-2 py-1 rounded bg-white border border-stone-300 font-mono text-xs"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section C: Header Row Badges & Mandate Pill Studio */}
              <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-black uppercase text-stone-800">
                    C. Header Row Badges &amp; Mandate Pill Studio:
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
                      className="rounded border-stone-300 text-black focus:ring-0 cursor-pointer"
                    />
                    <span className="font-mono text-[10.5px] font-bold text-stone-700">
                      Show Mandate Pill
                    </span>
                  </label>
                </div>

                {/* Live Pill Preview Card */}
                <div className="p-3 rounded-xl bg-white border border-stone-200 flex items-center justify-between">
                  <div>
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-stone-400">
                      Live Pill Preview
                    </span>
                    <span className="font-mono text-[9px] text-stone-500">
                      Renders in top-right of Dossier card
                    </span>
                  </div>
                  {portfolio.personal.showMobileCenterTrackPill !== false ? (
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-[1.5px] font-mono text-[10px] font-black uppercase tracking-wider transition-all select-none"
                      style={{
                        backgroundColor:
                          portfolio.personal.mobileCenterTrackBg || "#e0f2fe",
                        borderColor:
                          portfolio.personal.mobileCenterTrackBorder || "#0284c7",
                        color:
                          portfolio.personal.mobileCenterTrackTextColor || "#0369a1",
                        boxShadow: `2px 2px 0 ${
                          portfolio.personal.mobileCenterTrackShadowColor || "#000000"
                        }`,
                      }}
                    >
                      {portfolio.personal.mobileCenterTrackIcon && (
                        <span className="text-[11px] drop-shadow-xs">
                          {portfolio.personal.mobileCenterTrackIcon}
                        </span>
                      )}
                      <span>
                        {portfolio.personal.mobileCenterTrackText ||
                          "INTERNSHIP · ACTIVE"}
                      </span>
                    </span>
                  ) : (
                    <span className="font-mono text-xs text-stone-400 italic">
                      (Mandate Pill Hidden)
                    </span>
                  )}
                </div>

                {/* NOW Pill Controls */}
                <div className="p-3 rounded-xl bg-white border border-stone-200 space-y-2">
                  <span className="block font-mono text-[10.5px] font-bold text-stone-700">
                    Left: NOW Pill Badge:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div className="sm:col-span-1">
                      <label className="block font-mono text-[9px] text-stone-500 mb-1">
                        Pill Text:
                      </label>
                      <input
                        type="text"
                        value={portfolio.personal.mobileNowBadgeText || "NOW"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileNowBadgeText: e.target.value },
                          }))
                        }
                        className="w-full px-2.5 py-1.5 rounded-lg bg-stone-50 border border-stone-300 font-mono text-xs"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[9px] text-stone-500 mb-1">
                        Background:
                      </label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={portfolio.personal.mobileNowBadgeBg || "#f43f5e"}
                          onChange={(e) =>
                            setPortfolio((prev) => ({
                              ...prev,
                              personal: { ...prev.personal, mobileNowBadgeBg: e.target.value },
                            }))
                          }
                          className="w-7 h-7 rounded border border-black p-0.5 cursor-pointer"
                        />
                        <span className="font-mono text-[10px] text-stone-600">
                          {portfolio.personal.mobileNowBadgeBg || "#f43f5e"}
                        </span>
                      </div>
                    </div>
                    <div>
                      <label className="block font-mono text-[9px] text-stone-500 mb-1">
                        Text Color:
                      </label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={portfolio.personal.mobileNowBadgeTextColor || "#ffffff"}
                          onChange={(e) =>
                            setPortfolio((prev) => ({
                              ...prev,
                              personal: {
                                ...prev.personal,
                                mobileNowBadgeTextColor: e.target.value,
                              },
                            }))
                          }
                          className="w-7 h-7 rounded border border-black p-0.5 cursor-pointer"
                        />
                        <span className="font-mono text-[10px] text-stone-600">
                          {portfolio.personal.mobileNowBadgeTextColor || "#ffffff"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Mandate Pill Editor (Text, Icon, Colors, Presets) */}
                <div className="p-3 rounded-xl bg-white border border-stone-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10.5px] font-bold text-stone-700">
                      Right: Mandate Status Pill (✦ INTERNSHIP · ACTIVE):
                    </span>
                    <span className="font-mono text-[9px] font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded-md border border-sky-200">
                      Neo-Brutalist Pill
                    </span>
                  </div>

                  {/* Icon & Text inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                    <div>
                      <label className="block font-mono text-[9px] text-stone-500 mb-1">
                        Icon / Symbol:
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
                        className="w-full px-2 py-1.5 rounded-lg bg-stone-50 border border-stone-300 font-mono text-xs text-center"
                        placeholder="✦"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block font-mono text-[9px] text-stone-500 mb-1">
                        Mandate Text:
                      </label>
                      <input
                        type="text"
                        value={portfolio.personal.mobileCenterTrackText || "INTERNSHIP · ACTIVE"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileCenterTrackText: e.target.value },
                          }))
                        }
                        className="w-full px-2.5 py-1.5 rounded-lg bg-stone-50 border border-stone-300 font-mono text-xs"
                        placeholder="INTERNSHIP · ACTIVE"
                      />
                    </div>
                  </div>

                  {/* Quick Icon Selector Chips */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-mono text-[9.5px] text-stone-400">Quick Icons:</span>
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
                        className={`w-6 h-6 rounded flex items-center justify-center font-mono text-xs cursor-pointer border transition-all ${
                          (portfolio.personal.mobileCenterTrackIcon ?? "✦") === icon
                            ? "bg-black text-white border-black"
                            : "bg-stone-50 hover:bg-stone-200 border-stone-200 text-stone-700"
                        }`}
                      >
                        {icon}
                      </button>
                    ))}
                  </div>

                  {/* Mandate Pill 4 Color Pickers */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 border-t border-stone-100">
                    <div>
                      <span className="block font-mono text-[9px] text-stone-500 mb-1">
                        Pill Background:
                      </span>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={portfolio.personal.mobileCenterTrackBg || "#e0f2fe"}
                          onChange={(e) =>
                            setPortfolio((prev) => ({
                              ...prev,
                              personal: { ...prev.personal, mobileCenterTrackBg: e.target.value },
                            }))
                          }
                          className="w-7 h-7 rounded border border-black p-0.5 cursor-pointer"
                        />
                        <span className="font-mono text-[10px] text-stone-600">
                          {portfolio.personal.mobileCenterTrackBg || "#e0f2fe"}
                        </span>
                      </div>
                    </div>
                    <div>
                      <span className="block font-mono text-[9px] text-stone-500 mb-1">
                        Pill Border:
                      </span>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={portfolio.personal.mobileCenterTrackBorder || "#0284c7"}
                          onChange={(e) =>
                            setPortfolio((prev) => ({
                              ...prev,
                              personal: { ...prev.personal, mobileCenterTrackBorder: e.target.value },
                            }))
                          }
                          className="w-7 h-7 rounded border border-black p-0.5 cursor-pointer"
                        />
                        <span className="font-mono text-[10px] text-stone-600">
                          {portfolio.personal.mobileCenterTrackBorder || "#0284c7"}
                        </span>
                      </div>
                    </div>
                    <div>
                      <span className="block font-mono text-[9px] text-stone-500 mb-1">
                        Pill Text:
                      </span>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={portfolio.personal.mobileCenterTrackTextColor || "#0369a1"}
                          onChange={(e) =>
                            setPortfolio((prev) => ({
                              ...prev,
                              personal: {
                                ...prev.personal,
                                mobileCenterTrackTextColor: e.target.value,
                              },
                            }))
                          }
                          className="w-7 h-7 rounded border border-black p-0.5 cursor-pointer"
                        />
                        <span className="font-mono text-[10px] text-stone-600">
                          {portfolio.personal.mobileCenterTrackTextColor || "#0369a1"}
                        </span>
                      </div>
                    </div>
                    <div>
                      <span className="block font-mono text-[9px] text-stone-500 mb-1">
                        3D Shadow:
                      </span>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={portfolio.personal.mobileCenterTrackShadowColor || "#000000"}
                          onChange={(e) =>
                            setPortfolio((prev) => ({
                              ...prev,
                              personal: {
                                ...prev.personal,
                                mobileCenterTrackShadowColor: e.target.value,
                              },
                            }))
                          }
                          className="w-7 h-7 rounded border border-black p-0.5 cursor-pointer"
                        />
                        <span className="font-mono text-[10px] text-stone-600">
                          {portfolio.personal.mobileCenterTrackShadowColor || "#000000"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 1-Click Mandate Pill Color Presets */}
                  <div className="space-y-1.5 pt-1">
                    <span className="block font-mono text-[9.5px] font-bold text-stone-500">
                      1-Click Pill Color Presets:
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                      {[
                        {
                          name: "🩵 Ice Cyan",
                          bg: "#e0f2fe",
                          border: "#0284c7",
                          text: "#0369a1",
                          shadow: "#000000",
                        },
                        {
                          name: "💚 Mint Green",
                          bg: "#dcfce7",
                          border: "#16a34a",
                          text: "#15803d",
                          shadow: "#000000",
                        },
                        {
                          name: "💛 Amber Gold",
                          bg: "#fef3c7",
                          border: "#d97706",
                          text: "#b45309",
                          shadow: "#000000",
                        },
                        {
                          name: "🩷 Neon Rose",
                          bg: "#ffe4e6",
                          border: "#e11d48",
                          text: "#be123c",
                          shadow: "#000000",
                        },
                        {
                          name: "💜 Electric",
                          bg: "#ede9fe",
                          border: "#7c3aed",
                          text: "#6d28d9",
                          shadow: "#000000",
                        },
                        {
                          name: "⚫ Cyber Dark",
                          bg: "#09090b",
                          border: "#22c55e",
                          text: "#4ade80",
                          shadow: "#22c55e",
                        },
                        {
                          name: "⚪ Pure Mono",
                          bg: "#ffffff",
                          border: "#000000",
                          text: "#000000",
                          shadow: "#000000",
                        },
                        {
                          name: "🫐 Dark Blue",
                          bg: "#1e293b",
                          border: "#38bdf8",
                          text: "#38bdf8",
                          shadow: "#000000",
                        },
                      ].map((preset) => (
                        <button
                          key={preset.name}
                          type="button"
                          onClick={() =>
                            setPortfolio((prev) => ({
                              ...prev,
                              personal: {
                                ...prev.personal,
                                mobileCenterTrackBg: preset.bg,
                                mobileCenterTrackBorder: preset.border,
                                mobileCenterTrackTextColor: preset.text,
                                mobileCenterTrackShadowColor: preset.shadow,
                              },
                            }))
                          }
                          className="px-2 py-1 rounded-lg border border-stone-200 hover:border-black font-mono text-[10px] text-left flex items-center justify-between cursor-pointer transition-all bg-white hover:bg-stone-50"
                        >
                          <span className="font-semibold text-stone-700">{preset.name}</span>
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-black/30"
                            style={{ backgroundColor: preset.bg }}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quick Helper Presets to Append/Remove/Change Text */}
                  <div className="flex items-center gap-1.5 flex-wrap pt-1.5 border-t border-stone-100">
                    <span className="font-mono text-[9.5px] text-stone-400">Quick Text:</span>
                    <button
                      type="button"
                      onClick={() =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: {
                            ...prev.personal,
                            mobileCenterTrackIcon: "✦",
                            mobileCenterTrackText: "INTERNSHIP · ACTIVE",
                          },
                        }))
                      }
                      className="px-2 py-0.5 rounded bg-stone-100 hover:bg-stone-200 border border-stone-200 font-mono text-[10px] text-stone-700 cursor-pointer"
                    >
                      ✦ INTERNSHIP · ACTIVE
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: {
                            ...prev.personal,
                            mobileCenterTrackIcon: "✦",
                            mobileCenterTrackText: "RESEARCH · ACTIVE",
                          },
                        }))
                      }
                      className="px-2 py-0.5 rounded bg-stone-100 hover:bg-stone-200 border border-stone-200 font-mono text-[10px] text-stone-700 cursor-pointer"
                    >
                      ✦ RESEARCH · ACTIVE
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const curr =
                          portfolio.personal.mobileCenterTrackText || "INTERNSHIP · ACTIVE";
                        const cleaned = curr.replace(/\s*·\s*ACTIVE\s*/i, "").trim();
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, mobileCenterTrackText: cleaned },
                        }));
                      }}
                      className="px-2 py-0.5 rounded bg-stone-100 hover:bg-stone-200 border border-stone-200 font-mono text-[10px] text-stone-700 cursor-pointer"
                    >
                      Remove &quot;· ACTIVE&quot;
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const curr =
                          portfolio.personal.mobileCenterTrackText || "INTERNSHIP";
                        if (!curr.includes("ACTIVE")) {
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: {
                              ...prev.personal,
                              mobileCenterTrackText: `${curr} · ACTIVE`,
                            },
                          }));
                        }
                      }}
                      className="px-2 py-0.5 rounded bg-stone-100 hover:bg-stone-200 border border-stone-200 font-mono text-[10px] text-stone-700 cursor-pointer"
                    >
                      Append &quot;· ACTIVE&quot;
                    </button>
                  </div>
                </div>
              </div>

              {/* Section D: Middle Row Capsules (Role & Workplace) */}
              <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
                <span className="font-mono text-xs font-black uppercase text-stone-800">
                  D. Role &amp; Workplace Capsules:
                </span>
                
                {/* Capsule 1: Role */}
                <div className="p-3 rounded-xl bg-white border border-stone-200 space-y-2">
                  <span className="font-mono text-[10.5px] font-bold text-stone-700">Role Capsule:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                    <div className="sm:col-span-2">
                      <input
                        type="text"
                        value={portfolio.personal.mobileRolePillText || "Data Science Intern"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileRolePillText: e.target.value },
                          }))
                        }
                        placeholder="Data Science Intern"
                        className="w-full px-2.5 py-1.5 rounded-lg bg-stone-50 border border-stone-300 font-mono text-xs"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono text-stone-500">BG:</span>
                        <input
                          type="color"
                          value={portfolio.personal.mobileRolePillBg || "#fef08a"}
                          onChange={(e) =>
                            setPortfolio((prev) => ({
                              ...prev,
                              personal: { ...prev.personal, mobileRolePillBg: e.target.value },
                            }))
                          }
                          className="w-7 h-7 rounded border border-black p-0.5 cursor-pointer"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono text-stone-500">Border:</span>
                        <input
                          type="color"
                          value={portfolio.personal.mobileRolePillBorder || "#8b5cf6"}
                          onChange={(e) =>
                            setPortfolio((prev) => ({
                              ...prev,
                              personal: { ...prev.personal, mobileRolePillBorder: e.target.value },
                            }))
                          }
                          className="w-7 h-7 rounded border border-black p-0.5 cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Capsule 2: Workplace */}
                <div className="p-3 rounded-xl bg-white border border-stone-200 space-y-2">
                  <span className="font-mono text-[10.5px] font-bold text-stone-700">Workplace Capsule:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                    <div className="sm:col-span-2">
                      <input
                        type="text"
                        value={portfolio.personal.mobileWorkplacePillText || "@ IIT Madras"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileWorkplacePillText: e.target.value },
                          }))
                        }
                        placeholder="@ IIT Madras"
                        className="w-full px-2.5 py-1.5 rounded-lg bg-stone-50 border border-stone-300 font-mono text-xs"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono text-stone-500">BG:</span>
                        <input
                          type="color"
                          value={portfolio.personal.mobileWorkplacePillBg || "#bae6fd"}
                          onChange={(e) =>
                            setPortfolio((prev) => ({
                              ...prev,
                              personal: { ...prev.personal, mobileWorkplacePillBg: e.target.value },
                            }))
                          }
                          className="w-7 h-7 rounded border border-black p-0.5 cursor-pointer"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono text-stone-500">Border:</span>
                        <input
                          type="color"
                          value={portfolio.personal.mobileWorkplacePillBorder || "#8b5cf6"}
                          onChange={(e) =>
                            setPortfolio((prev) => ({
                              ...prev,
                              personal: { ...prev.personal, mobileWorkplacePillBorder: e.target.value },
                            }))
                          }
                          className="w-7 h-7 rounded border border-black p-0.5 cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section E: Social Buttons & Curved Note */}
              <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
                <span className="font-mono text-xs font-black uppercase text-stone-800">
                  E. Social Icons &amp; Curved Note:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
                      Social Button Style:
                    </label>
                    <select
                      value={portfolio.personal.mobileSocialButtonStyle || "light"}
                      onChange={(e) =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, mobileSocialButtonStyle: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
                    >
                      <option value="light">Tinted Colorway (Sky &amp; Rose)</option>
                      <option value="white">Clean White &amp; Solid Border</option>
                      <option value="dark">Jet Black Minimalist</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
                      Handwritten Note Text:
                    </label>
                    <input
                      type="text"
                      value={portfolio.personal.mobileConnectNote || "LET'S CONNECT"}
                      onChange={(e) =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, mobileConnectNote: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 4. CTA Button & Click Here Badge Studio */}
            <div className="p-5 sm:p-6 rounded-3xl bg-white border-2 border-black shadow-[4px_4px_0_#000] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                    4. &quot;Explore Portfolio&quot; CTA Button &amp; Badge
                  </h3>
                </div>
              </div>

              {/* Angled Badge */}
              <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
                <span className="font-mono text-xs font-black uppercase text-stone-800">
                  Angled Floating Badge (&quot;CLICK HERE ↓&quot;):
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
                      Badge Text:
                    </label>
                    <input
                      type="text"
                      value={portfolio.personal.mobileClickHereBadgeText || "CLICK HERE ↓"}
                      onChange={(e) =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, mobileClickHereBadgeText: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-1.5 rounded-xl bg-white border border-stone-300 font-mono text-xs"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
                      Background:
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={portfolio.personal.mobileClickHereBadgeBg || "#86efac"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileClickHereBadgeBg: e.target.value },
                          }))
                        }
                        className="w-8 h-8 rounded-lg border border-black p-0.5 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={portfolio.personal.mobileClickHereBadgeBg || "#86efac"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileClickHereBadgeBg: e.target.value },
                          }))
                        }
                        className="w-20 px-2 py-1 rounded bg-white border border-stone-300 font-mono text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
                      Text Color:
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={portfolio.personal.mobileClickHereBadgeTextColor || "#000000"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileClickHereBadgeTextColor: e.target.value },
                          }))
                        }
                        className="w-8 h-8 rounded-lg border border-black p-0.5 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={portfolio.personal.mobileClickHereBadgeTextColor || "#000000"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileClickHereBadgeTextColor: e.target.value },
                          }))
                        }
                        className="w-20 px-2 py-1 rounded bg-white border border-stone-300 font-mono text-xs"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Main CTA Capsule Button */}
              <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
                <span className="font-mono text-xs font-black uppercase text-stone-800">
                  Main Capsule Action Button:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
                      Button Text:
                    </label>
                    <input
                      type="text"
                      value={portfolio.personal.mobileCtaButtonText || "EXPLORE PORTFOLIO"}
                      onChange={(e) =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, mobileCtaButtonText: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-1.5 rounded-xl bg-white border border-stone-300 font-mono text-xs"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
                      Button Background:
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={portfolio.personal.mobileCtaButtonBg || "#4f46e5"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileCtaButtonBg: e.target.value },
                          }))
                        }
                        className="w-8 h-8 rounded-lg border border-black p-0.5 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={portfolio.personal.mobileCtaButtonBg || "#4f46e5"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileCtaButtonBg: e.target.value },
                          }))
                        }
                        className="w-20 px-2 py-1 rounded bg-white border border-stone-300 font-mono text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
                      3D Shadow Color:
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={portfolio.personal.mobileCtaButtonShadowColor || "#f43f5e"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileCtaButtonShadowColor: e.target.value },
                          }))
                        }
                        className="w-8 h-8 rounded-lg border border-black p-0.5 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={portfolio.personal.mobileCtaButtonShadowColor || "#f43f5e"}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, mobileCtaButtonShadowColor: e.target.value },
                          }))
                        }
                        className="w-20 px-2 py-1 rounded bg-white border border-stone-300 font-mono text-xs"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Live Mobile Phone Simulation (5 cols) */}
          <div className="xl:col-span-5 sticky top-24 space-y-4">
            <div className="p-4 rounded-3xl bg-stone-900 border-4 border-stone-800 shadow-2xl text-white">
              <div className="flex items-center justify-between pb-3 border-b border-stone-800">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span className="font-mono text-xs font-black uppercase tracking-wider">
                    Live Mobile Simulator
                  </span>
                </div>
                <span className="font-mono text-[10px] text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                  Real-time
                </span>
              </div>

              {/* Phone Bezel Frame */}
              <div className="mt-3 mx-auto w-full max-w-[320px] rounded-[38px] border-[5px] border-black bg-[#faf8f3] text-stone-900 overflow-hidden shadow-2xl relative">
                {/* Dynamic Island Notch */}
                <div className="absolute top-2 inset-x-0 mx-auto w-24 h-4 rounded-full bg-black z-40" />

                {/* Simulated Photo Stage */}
                <div className="relative w-full h-[220px] overflow-hidden bg-stone-200">
                  {mobilePhotoFormatted && (
                    <Image
                      src={mobilePhotoFormatted}
                      alt="Preview"
                      fill
                      unoptimized
                      className="object-cover"
                      style={{
                        objectPosition: `${portfolio.personal.mobilePhotoPositionX ?? 50}% ${portfolio.personal.mobilePhotoPositionY ?? 20}%`,
                        transform: `scale(${portfolio.personal.mobilePhotoZoom ?? 1})`,
                      }}
                    />
                  )}
                  {/* Bottom fade */}
                  <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#faf8f3] to-transparent" />
                </div>

                {/* Ticker Ribbons Preview */}
                <div className="relative w-full -mt-4 z-20 flex flex-col items-center overflow-hidden">
                  <div
                    className="w-[110%] py-0.5 border-y border-black font-mono text-[7px] font-black uppercase tracking-widest px-2 whitespace-nowrap"
                    style={{
                      transform: "rotate(-2deg)",
                      backgroundColor: portfolio.personal.mobileScrollColor1 || "#f472b6",
                      color: portfolio.personal.mobileScrollTextColor1 || "#000000",
                    }}
                  >
                    {portfolio.personal.mobileScrollText1 || "TEACHING MACHINES TO LEARN ✦"}
                  </div>
                  <div
                    className="w-[110%] py-0.5 -mt-1 border-y border-black font-mono text-[6.5px] font-black uppercase tracking-widest px-2 whitespace-nowrap"
                    style={{
                      transform: "rotate(1.8deg)",
                      backgroundColor: portfolio.personal.mobileScrollColor2 || "#22d3ee",
                      color: portfolio.personal.mobileScrollTextColor2 || "#000000",
                    }}
                  >
                    {portfolio.personal.mobileScrollText2 || "FULL-STACK AI ✦ DEEP LEARNING ✦"}
                  </div>
                </div>

                {/* Bento Card Preview */}
                <div className="p-3">
                  <div
                    className="rounded-[18px] p-2.5 border-2 border-black flex flex-col gap-2 relative shadow-[3px_3px_0_#000]"
                    style={{
                      backgroundColor: portfolio.personal.mobileCardBg || "#ffffff",
                    }}
                  >
                    {/* Washi Tape */}
                    {portfolio.personal.mobileWashiTapeStyle !== "none" && (
                      <div
                        className="w-16 h-2.5 mx-auto -mt-4 mb-0 rounded-xs border border-dashed border-black/30"
                        style={{
                          backgroundColor: portfolio.personal.mobileWashiTapeColor || "#facc15",
                        }}
                      />
                    )}

                    {/* Row 1 */}
                    <div className="flex items-center justify-between text-[8px] font-mono font-bold">
                      <span
                        className="px-1.5 py-0.5 rounded-full border border-black text-[7.5px] font-black uppercase tracking-wider shadow-[1px_1px_0_#000]"
                        style={{
                          backgroundColor: portfolio.personal.mobileNowBadgeBg || "#f43f5e",
                          color: portfolio.personal.mobileNowBadgeTextColor || "#ffffff",
                        }}
                      >
                        {portfolio.personal.mobileNowBadgeText || "NOW"}
                      </span>

                      {portfolio.personal.showMobileCenterTrackPill !== false && (
                        <span
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[7.5px] font-black uppercase tracking-wider"
                          style={{
                            backgroundColor:
                              portfolio.personal.mobileCenterTrackBg || "#e0f2fe",
                            borderColor:
                              portfolio.personal.mobileCenterTrackBorder || "#0284c7",
                            color:
                              portfolio.personal.mobileCenterTrackTextColor || "#0369a1",
                            boxShadow: `1.5px 1.5px 0 ${
                              portfolio.personal.mobileCenterTrackShadowColor || "#000000"
                            }`,
                          }}
                        >
                          {(portfolio.personal.mobileCenterTrackIcon ?? "✦") && (
                            <span className="text-[8px]">
                              {portfolio.personal.mobileCenterTrackIcon ?? "✦"}
                            </span>
                          )}
                          <span>
                            {portfolio.personal.mobileCenterTrackText || "INTERNSHIP · ACTIVE"}
                          </span>
                        </span>
                      )}
                    </div>

                    {/* Name */}
                    <div className="text-center font-['Space_Grotesk'] font-black text-sm uppercase tracking-tight py-0.5">
                      <span style={{ color: portfolio.personal.mobileNameColor || "#000000" }}>
                        {portfolio.personal.mobileCardName || portfolio.personal.name || "HARSH ARYAN"}
                      </span>
                    </div>

                    {/* Capsules */}
                    <div className="flex items-center justify-center gap-1 flex-wrap">
                      <span
                        className="px-2 py-0.5 rounded-full border border-black font-mono text-[8px] font-black"
                        style={{
                          backgroundColor: portfolio.personal.mobileRolePillBg || "#fef08a",
                          color: portfolio.personal.mobileRolePillTextColor || "#6d28d9",
                        }}
                      >
                        {portfolio.personal.mobileRolePillText || "Data Science Intern"}
                      </span>
                      <span
                        className="px-2 py-0.5 rounded-full border border-black font-mono text-[8px] font-black"
                        style={{
                          backgroundColor: portfolio.personal.mobileWorkplacePillBg || "#bae6fd",
                          color: portfolio.personal.mobileWorkplacePillTextColor || "#0369a1",
                        }}
                      >
                        {portfolio.personal.mobileWorkplacePillText || "@ IIT Madras"}
                      </span>
                    </div>

                    {/* Socials & Note */}
                    <div className="flex items-center justify-between pt-1 border-t border-dashed border-stone-300">
                      <div className="flex items-center gap-1">
                        <span className="w-5 h-5 rounded-full bg-stone-100 border border-black flex items-center justify-center text-[8px]">
                          gh
                        </span>
                        <span className="w-5 h-5 rounded-full bg-sky-100 border border-black flex items-center justify-center text-[8px]">
                          in
                        </span>
                        <span className="w-5 h-5 rounded-full bg-rose-100 border border-black flex items-center justify-center text-[8px]">
                          @
                        </span>
                      </div>
                      <span className="font-mono text-[7px] font-black uppercase">
                        {portfolio.personal.mobileConnectNote || "LET'S CONNECT"}
                      </span>
                    </div>
                  </div>

                  {/* CTA Button Preview */}
                  <div className="mt-2.5 flex flex-col items-center">
                    <div className="w-full flex justify-end pr-2 -mb-1.5 z-10">
                      <span
                        className="px-1.5 py-0.5 rounded-full border border-black font-mono text-[7px] font-black"
                        style={{
                          backgroundColor: portfolio.personal.mobileClickHereBadgeBg || "#86efac",
                          color: portfolio.personal.mobileClickHereBadgeTextColor || "#000000",
                        }}
                      >
                        {portfolio.personal.mobileClickHereBadgeText || "CLICK HERE ↓"}
                      </span>
                    </div>
                    <div
                      className="w-full py-1.5 px-3 rounded-full border-2 border-black flex items-center justify-between font-mono text-[9px] font-black uppercase text-white shadow-[2px_2px_0_#f43f5e]"
                      style={{
                        backgroundColor: portfolio.personal.mobileCtaButtonBg || "#4f46e5",
                        color: portfolio.personal.mobileCtaButtonTextColor || "#ffffff",
                        boxShadow: `2.5px 2.5px 0 ${portfolio.personal.mobileCtaButtonShadowColor || "#f43f5e"}`,
                      }}
                    >
                      <span>✦ {portfolio.personal.mobileCtaButtonText || "EXPLORE PORTFOLIO"}</span>
                      <span className="w-4 h-4 rounded-full bg-white text-black text-[9px] flex items-center justify-center">
                        →
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ── DESKTOP STAGE STUDIO ── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {coverSubView === "desktop" && (
        <div className="space-y-6">
          {/* Desktop Hero Branding & Typography */}
          <div className="p-6 rounded-3xl bg-white border-2 border-black shadow-[4px_4px_0_#000] space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <div className="flex items-center gap-2">
                <Monitor className="w-4 h-4 text-amber-500" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                  Desktop Hero Wordmark, Taglines &amp; Photo
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-xs font-bold text-stone-700 mb-1">
                  Desktop Hero Wordmark:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.desktopWordmark ?? portfolio.personal.name ?? "HARSH ARYAN"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, desktopWordmark: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-xs font-bold text-stone-700 mb-1">
                  Hero Tagline / Subtitle:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.desktopTagline ?? ""}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, desktopTagline: e.target.value },
                    }))
                  }
                  placeholder="Teaching Machines to Learn • Building Scientific Software"
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
                />
              </div>
            </div>

            {/* Desktop Photo Mounting & Framing */}
            <div className="pt-2 border-t border-stone-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                    Desktop Cover Photo URL:
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.coverPhotoUrl || ""}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, coverPhotoUrl: e.target.value },
                      }))
                    }
                    placeholder="https://drive.google.com/file/d/..."
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                    Or Upload File:
                  </label>
                  <input
                    type="file"
                    ref={desktopFileInputRef}
                    accept="image/*"
                    onChange={handleDesktopPhotoUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => desktopFileInputRef.current?.click()}
                    disabled={isUploadingPhoto}
                    className="w-full py-2 px-3 rounded-xl border border-stone-300 bg-stone-50 hover:bg-stone-100 font-mono text-xs font-bold text-stone-800 flex items-center justify-center gap-2 cursor-pointer transition-all"
                  >
                    <Upload className="w-3.5 h-3.5 text-stone-500" />
                    <span>Upload Desktop Photo</span>
                  </button>
                </div>
              </div>

              <PhotoFramingControls
                label="Desktop Portrait Zoom & Focal Alignment"
                zoom={portfolio.personal.coverPhotoZoom ?? 1}
                positionX={portfolio.personal.coverPhotoPositionX ?? 50}
                positionY={portfolio.personal.coverPhotoPositionY ?? 20}
                onChange={(updates) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: {
                      ...prev.personal,
                      ...(updates.zoom !== undefined && { coverPhotoZoom: updates.zoom }),
                      ...(updates.positionX !== undefined && { coverPhotoPositionX: updates.positionX }),
                      ...(updates.positionY !== undefined && { coverPhotoPositionY: updates.positionY }),
                    },
                  }))
                }
                onReset={() =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: {
                      ...prev.personal,
                      coverPhotoZoom: 1,
                      coverPhotoPositionX: 50,
                      coverPhotoPositionY: 20,
                    },
                  }))
                }
              />
            </div>
          </div>

          {/* Badges & Persona (Merged from retired badges tab) */}
          <div className="p-6 rounded-3xl bg-white border-2 border-black shadow-[4px_4px_0_#000] space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <div className="flex items-center gap-2">
                <Smile className="w-4 h-4 text-amber-500" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                  Role Persona &amp; Daily Spark (7-Day Thoughts)
                </h3>
              </div>
              <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-300">
                Persona Hub
              </span>
            </div>

            {/* Persona Preset Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-xs font-bold text-stone-700 mb-1">
                  Primary Mandate Role Preset:
                </label>
                <select
                  value={portfolio.personal.aboutRoleType || "auto"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, aboutRoleType: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
                >
                  <option value="auto">Auto-derive from Current Role</option>
                  <option value="research">Research &amp; Scientific Computing</option>
                  <option value="internship">Data Science &amp; AI Internship</option>
                  <option value="builder">Full-Stack AI Builder &amp; Architect</option>
                  <option value="custom">Custom Role &amp; Badge</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-xs font-bold text-stone-700 mb-1">
                  Accent Persona Color:
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={portfolio.personal.coverPersonaColor || "#f59e0b"}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, coverPersonaColor: e.target.value },
                      }))
                    }
                    className="w-8 h-8 rounded-lg border border-black p-0.5 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={portfolio.personal.coverPersonaColor || "#f59e0b"}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, coverPersonaColor: e.target.value },
                      }))
                    }
                    className="w-28 px-2 py-1 rounded bg-stone-50 border border-stone-300 font-mono text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Daily Thoughts 7-Day Cycle */}
            <div className="pt-3 border-t border-stone-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-black uppercase text-stone-800 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-500" />
                  Daily Spark Thoughts (Rotates based on Day of Week):
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeThoughtsList.map((item, idx) => (
                  <div
                    key={item.dayName || idx}
                    className="p-2.5 rounded-xl bg-stone-50 border border-stone-200 space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10.5px] font-black text-amber-800">
                        {item.dayName}:
                      </span>
                      {item.persona && (
                        <span className="font-mono text-[9px] text-stone-500 font-bold bg-white px-1.5 py-0.5 rounded border border-stone-200">
                          {item.persona}
                        </span>
                      )}
                    </div>
                    <input
                      type="text"
                      value={item.quote}
                      onChange={(e) => {
                        const next = [...activeThoughtsList];
                        next[idx] = { ...next[idx], quote: e.target.value };
                        setPortfolio((prev) => ({ ...prev, dailyThoughts: next }));
                      }}
                      className="w-full px-2 py-1 rounded bg-white border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
