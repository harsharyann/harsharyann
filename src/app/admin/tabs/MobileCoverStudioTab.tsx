"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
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
} from "lucide-react";
import {
  BaseTabProps,
  PhotoFramingControls,
  ColorPickerField,
  INK_CARD_CLASS,
  INK_INPUT_CLASS,
  INK_BUTTON_PRIMARY,
  INK_BUTTON_SECONDARY,
} from "../shared";
import { formatGoogleDriveImageUrl } from "@/lib/googleDrive";
import { buildPhotoFallbackChain, getPhotoFramingStyle } from "@/lib/photoFraming";
import { extractPhotoPalette } from "@/lib/colorExtractor";
import { compressImageFile } from "@/lib/imageCompressor";

export function MobileCoverStudioTab({
  portfolio,
  setPortfolio,
  saveInstantly,
}: BaseTabProps) {
  const [isSamplingPalette, setIsSamplingPalette] = useState(false);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [previewDark, setPreviewDark] = useState(false);
  const [previewPhotoIdx, setPreviewPhotoIdx] = useState(0);
  const mobileFileInputRef = useRef<HTMLInputElement>(null);

  const mobilePhotoCandidates = React.useMemo(
    () =>
      buildPhotoFallbackChain(
        portfolio.personal.mobilePhotoUrl,
        portfolio.personal.coverPhotoUrl
      ),
    [portfolio.personal.mobilePhotoUrl, portfolio.personal.coverPhotoUrl]
  );

  React.useEffect(() => {
    setPreviewPhotoIdx(0);
  }, [mobilePhotoCandidates]);

  const mobilePhotoFormatted =
    mobilePhotoCandidates[previewPhotoIdx] ||
    mobilePhotoCandidates[mobilePhotoCandidates.length - 1] ||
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
            Dedicated editor for your portrait photo, crossed ticker ribbons, Bento Dossier card, Mandate pill, and Explore CTA button on phones. Completely independent from Desktop.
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
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT: Mobile Controls (7 cols) */}
        <div className="xl:col-span-7 space-y-6">
          {/* 1. Mobile Portrait Photo & Framing */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-black/10">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-rose-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                  1. Mobile Portrait Photo &amp; Framing
                </h3>
              </div>
              <button
                type="button"
                onClick={handleAutoMatchPhotoColors}
                disabled={isSamplingPalette}
                className="px-3 py-1.5 rounded-xl bg-black text-white hover:bg-stone-800 font-mono text-[10px] font-black uppercase flex items-center gap-1.5 cursor-pointer border-2 border-black shadow-[2px_2px_0_#f59e0b] disabled:opacity-50"
              >
                <Wand2 className="w-3.5 h-3.5 text-amber-300" />
                <span>{isSamplingPalette ? "Sampling..." : "Auto-Match Colors From Photo"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block font-mono text-[11px] font-bold text-stone-700">
                    Mobile Photo URL or Google Drive Link:
                  </label>
                  {(portfolio.personal.mobilePhotoUrl || "").startsWith("data:") && (
                    <button
                      type="button"
                      onClick={() =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, mobilePhotoUrl: "" },
                        }))
                      }
                      className="font-mono text-[10px] font-bold text-rose-600 hover:underline cursor-pointer"
                    >
                      Clear Uploaded
                    </button>
                  )}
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
                      personal: { ...prev.personal, mobilePhotoUrl: e.target.value },
                    }))
                  }
                  placeholder={
                    (portfolio.personal.mobilePhotoUrl || "").startsWith("data:")
                      ? "Uploaded image active (paste URL to replace)"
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
          </div>

          {/* 2. Crossed Ticker Ribbons */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex items-center justify-between pb-3 border-b-2 border-black/10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-rose-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                  2. Crossed Ticker Ribbons
                </h3>
              </div>
              <span className="font-mono text-[10px] font-bold text-stone-600 bg-stone-100 px-2 py-0.5 rounded border border-black/20">
                Dual Animated Marquees
              </span>
            </div>

            {/* Top Ribbon */}
            <div className="p-3.5 rounded-2xl bg-[#faf7f0] border-[1.5px] border-black/25 space-y-3">
              <span className="block font-mono text-xs font-black uppercase text-stone-900">
                Top Ribbon (Left Marquee):
              </span>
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
                className={INK_INPUT_CLASS}
              />
              <div className="grid grid-cols-2 gap-3">
                <ColorPickerField
                  label="Background"
                  value={portfolio.personal.mobileScrollColor1 || "#f472b6"}
                  onChange={(val) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, mobileScrollColor1: val },
                    }))
                  }
                />
                <ColorPickerField
                  label="Text Color"
                  value={portfolio.personal.mobileScrollTextColor1 || "#000000"}
                  onChange={(val) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, mobileScrollTextColor1: val },
                    }))
                  }
                />
              </div>
            </div>

            {/* Bottom Ribbon */}
            <div className="p-3.5 rounded-2xl bg-[#faf7f0] border-[1.5px] border-black/25 space-y-3">
              <span className="block font-mono text-xs font-black uppercase text-stone-900">
                Bottom Ribbon (Right Marquee):
              </span>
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
                className={INK_INPUT_CLASS}
              />
              <div className="grid grid-cols-2 gap-3">
                <ColorPickerField
                  label="Background"
                  value={portfolio.personal.mobileScrollColor2 || "#22d3ee"}
                  onChange={(val) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, mobileScrollColor2: val },
                    }))
                  }
                />
                <ColorPickerField
                  label="Text Color"
                  value={portfolio.personal.mobileScrollTextColor2 || "#000000"}
                  onChange={(val) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, mobileScrollTextColor2: val },
                    }))
                  }
                />
              </div>
            </div>
          </div>

          {/* 3. Bento Dossier Card Studio */}
          <div className={`${INK_CARD_CLASS} space-y-5`}>
            <div className="flex items-center justify-between pb-3 border-b-2 border-black/10">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-rose-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                  3. Bento Dossier Card Studio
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
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => applyPreset("comic")}
                  className="p-2.5 rounded-xl border-2 border-black bg-pink-200 hover:bg-pink-300 font-mono text-xs font-black text-black cursor-pointer shadow-[2px_2px_0_#000] active:translate-y-0.5"
                >
                  🎨 Pop Comic
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset("cyber")}
                  className="p-2.5 rounded-xl border-2 border-black bg-emerald-950 text-emerald-300 hover:bg-emerald-900 font-mono text-xs font-black cursor-pointer shadow-[2px_2px_0_#22c55e] active:translate-y-0.5"
                >
                  ⚡ Cyber Matrix
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset("sunset")}
                  className="p-2.5 rounded-xl border-2 border-black bg-amber-200 hover:bg-amber-300 font-mono text-xs font-black text-amber-950 cursor-pointer shadow-[2px_2px_0_#000] active:translate-y-0.5"
                >
                  🌅 Sunset Amber
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset("minimalist")}
                  className="p-2.5 rounded-xl border-2 border-black bg-white hover:bg-stone-100 font-mono text-xs font-black text-black cursor-pointer shadow-[2px_2px_0_#000] active:translate-y-0.5"
                >
                  ⚪ Minimal Mono
                </button>
              </div>
            </div>

            {/* A. Hero Name & Card Surface */}
            <div className="p-4 rounded-2xl bg-amber-50/70 border-[1.5px] border-black/25 space-y-3">
              <span className="block font-mono text-xs font-black uppercase text-stone-900">
                A. Dossier Card Name &amp; Surface Colors
              </span>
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
              <div className="grid grid-cols-3 gap-2.5">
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

            {/* B. Japanese Washi Tape */}
            <div className="p-4 rounded-2xl bg-[#faf7f0] border-[1.5px] border-black/25 space-y-3">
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
            <div className="p-4 rounded-2xl bg-[#faf7f0] border-[1.5px] border-black/25 space-y-4">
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
              <div className="p-3 rounded-xl bg-white border border-black/20 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                    NOW Pill Text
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
                      value={portfolio.personal.mobileCenterTrackText || "INTERNSHIP · ACTIVE"}
                      onChange={(e) =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, mobileCenterTrackText: e.target.value },
                        }))
                      }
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

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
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
            <div className="p-4 rounded-2xl bg-[#faf7f0] border-[1.5px] border-black/25 space-y-3">
              <span className="block font-mono text-xs font-black uppercase text-stone-900">
                D. Role &amp; Workplace Capsules
              </span>

              <div className="p-3 rounded-xl bg-white border border-black/20 grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                    Role Capsule Text
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.mobileRolePillText || "Data Science Intern"}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, mobileRolePillText: e.target.value },
                      }))
                    }
                    className={INK_INPUT_CLASS}
                  />
                </div>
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
              </div>

              <div className="p-3 rounded-xl bg-white border border-black/20 grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                    Workplace Capsule Text
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.mobileWorkplacePillText || "@ IIT Madras"}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, mobileWorkplacePillText: e.target.value },
                      }))
                    }
                    className={INK_INPUT_CLASS}
                  />
                </div>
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
              </div>
            </div>

            {/* E. Social Buttons & Curved Note */}
            <div className="p-4 rounded-2xl bg-[#faf7f0] border-[1.5px] border-black/25 grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                  value={portfolio.personal.mobileConnectNote || "LET'S CONNECT"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, mobileConnectNote: e.target.value },
                    }))
                  }
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>
          </div>

          {/* 4. Explore Portfolio CTA Button & Floating Badge */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex items-center gap-2 pb-3 border-b-2 border-black/10">
              <Sparkles className="w-4 h-4 text-rose-600" />
              <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                4. &quot;Explore Portfolio&quot; CTA &amp; Badge
              </h3>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#faf7f0] border-[1.5px] border-black/25 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                  Floating Badge Text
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

            <div className="p-3.5 rounded-2xl bg-[#faf7f0] border-[1.5px] border-black/25 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                  CTA Button Label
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
        </div>

        {/* RIGHT: Live Mobile Simulator (5 cols) */}
        <div className="xl:col-span-5 xl:sticky xl:top-24 space-y-4">
          <div className="p-4 rounded-2xl bg-[#18181b] border-2 border-black shadow-[6px_6px_0_#000] text-white">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-rose-400" />
                <span className="font-mono text-xs font-black uppercase tracking-wider">
                  Live Mobile Simulator
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDark((p) => !p)}
                className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 font-mono text-[10px] font-bold flex items-center gap-1 cursor-pointer"
              >
                {previewDark ? (
                  <>
                    <Sun className="w-3 h-3 text-amber-300" />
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

            <div
              className={`mt-4 mx-auto w-full max-w-[320px] rounded-[36px] border-[5px] border-black overflow-hidden shadow-2xl relative transition-colors ${
                previewDark ? "bg-[#07080d] text-white" : "bg-[#faf8f3] text-stone-900"
              }`}
            >
              <div className="absolute top-2 inset-x-0 mx-auto w-24 h-4 rounded-full bg-black z-40" />

              {/* Photo Stage */}
              <div className="relative w-full h-[215px] overflow-hidden bg-stone-200">
                {mobilePhotoFormatted && (
                  <Image
                    key={mobilePhotoFormatted}
                    src={mobilePhotoFormatted}
                    alt="Mobile Cover Preview"
                    fill
                    unoptimized
                    style={getPhotoFramingStyle(
                      portfolio.personal.mobilePhotoZoom ?? portfolio.personal.coverPhotoZoom,
                      portfolio.personal.mobilePhotoPositionX ?? portfolio.personal.coverPhotoPositionX,
                      portfolio.personal.mobilePhotoPositionY ?? portfolio.personal.coverPhotoPositionY
                    )}
                    onError={() => {
                      setPreviewPhotoIdx((idx) =>
                        idx + 1 < mobilePhotoCandidates.length ? idx + 1 : idx
                      );
                    }}
                  />
                )}
                <div
                  className={`absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t ${
                    previewDark ? "from-[#07080d]" : "from-[#faf8f3]"
                  } to-transparent`}
                />
              </div>

              {/* Ticker Ribbons */}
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

              {/* Bento Card */}
              <div className="p-3">
                <div
                  className="rounded-[18px] p-2.5 border-2 flex flex-col gap-2 relative"
                  style={{
                    backgroundColor: portfolio.personal.mobileCardBg || "#ffffff",
                    borderColor: portfolio.personal.mobileCardBorder || "#000000",
                    boxShadow: `3px 3px 0 ${portfolio.personal.mobileCardShadowColor || "#000000"}`,
                  }}
                >
                  {portfolio.personal.mobileWashiTapeStyle !== "none" && (
                    <div
                      className="w-16 h-2.5 mx-auto -mt-4 mb-0 rounded-xs border border-dashed border-black/30"
                      style={{
                        backgroundColor: portfolio.personal.mobileWashiTapeColor || "#facc15",
                      }}
                    />
                  )}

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
                          backgroundColor: portfolio.personal.mobileCenterTrackBg || "#e0f2fe",
                          borderColor: portfolio.personal.mobileCenterTrackBorder || "#0284c7",
                          color: portfolio.personal.mobileCenterTrackTextColor || "#0369a1",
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

                  <div className="text-center font-['Space_Grotesk'] font-black text-sm uppercase tracking-tight py-0.5">
                    <span style={{ color: portfolio.personal.mobileNameColor || "#000000" }}>
                      {portfolio.personal.mobileCardName || portfolio.personal.name || "HARSH ARYAN"}
                    </span>
                  </div>

                  <div className="flex items-center justify-center gap-1 flex-wrap">
                    <span
                      className="px-2 py-0.5 rounded-full border font-mono text-[8px] font-black"
                      style={{
                        backgroundColor: portfolio.personal.mobileRolePillBg || "#fef08a",
                        borderColor: portfolio.personal.mobileRolePillBorder || "#8b5cf6",
                        color: portfolio.personal.mobileRolePillTextColor || "#6d28d9",
                      }}
                    >
                      {portfolio.personal.mobileRolePillText || "Data Science Intern"}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded-full border font-mono text-[8px] font-black"
                      style={{
                        backgroundColor: portfolio.personal.mobileWorkplacePillBg || "#bae6fd",
                        borderColor: portfolio.personal.mobileWorkplacePillBorder || "#8b5cf6",
                        color: portfolio.personal.mobileWorkplacePillTextColor || "#0369a1",
                      }}
                    >
                      {portfolio.personal.mobileWorkplacePillText || "@ IIT Madras"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-dashed border-stone-300">
                    <div className="flex items-center gap-1">
                      <span className="w-5 h-5 rounded-full bg-stone-100 border border-black flex items-center justify-center text-[8px] text-black">
                        gh
                      </span>
                      <span className="w-5 h-5 rounded-full bg-sky-100 border border-black flex items-center justify-center text-[8px] text-black">
                        in
                      </span>
                      <span className="w-5 h-5 rounded-full bg-rose-100 border border-black flex items-center justify-center text-[8px] text-black">
                        @
                      </span>
                    </div>
                    <span
                      className="font-mono text-[7px] font-black uppercase"
                      style={
                        portfolio.personal.mobileConnectNoteColor
                          ? { color: portfolio.personal.mobileConnectNoteColor }
                          : undefined
                      }
                    >
                      {portfolio.personal.mobileConnectNote || "LET'S CONNECT"}
                    </span>
                  </div>
                </div>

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
                    className="w-full py-1.5 px-3 rounded-full border-2 border-black flex items-center justify-between font-mono text-[9px] font-black uppercase"
                    style={{
                      backgroundColor: portfolio.personal.mobileCtaButtonBg || "#4f46e5",
                      color: portfolio.personal.mobileCtaButtonTextColor || "#ffffff",
                      boxShadow: `2.5px 2.5px 0 ${
                        portfolio.personal.mobileCtaButtonShadowColor || "#f43f5e"
                      }`,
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
    </div>
  );
}
