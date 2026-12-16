"use client";

import React, { useState, useRef } from "react";
import {
  Monitor,
  Image as ImageIcon,
  Upload,
  Check,
  Sparkles,
  Smile,
  Calendar,
  Sun,
  Moon,
  Type,
  Eye,
  EyeOff,
} from "lucide-react";
import {
  BaseTabProps,
  PhotoFramingControls,
  ColorPickerField,
  LiveCoverViewport,
  normalizeHexForPicker,
  INK_CARD_CLASS,
  INK_INPUT_CLASS,
  INK_BUTTON_PRIMARY,
  INK_BUTTON_SECONDARY,
} from "../shared";
import { compressImageFile } from "@/lib/imageCompressor";
import { DailyThought, DEFAULT_DAILY_THOUGHTS, resolveDailyThoughtColor } from "@/data/portfolioData";
import { DoodleCrewCover } from "@/components/DoodleCrewCover";

export function DesktopCoverStudioTab({
  portfolio,
  setPortfolio,
  saveInstantly,
  onNavigateTab,
}: BaseTabProps) {
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [previewDark, setPreviewDark] = useState(false);
  const [previewDayIndex, setPreviewDayIndex] = useState<number | null>(null);
  const desktopFileInputRef = useRef<HTMLInputElement>(null);

  const handleDesktopPhotoUpload = async (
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
          desktopPhotoUrl: compressedDataUrl,
        },
      };
      setPortfolio(updated);
      await saveInstantly(updated, "Desktop cover photo updated!");
    } catch (err) {
      console.error(err);
      alert("Failed to upload desktop photo.");
    } finally {
      e.target.value = "";
      setIsUploadingPhoto(false);
    }
  };

  const activeThoughtsList: DailyThought[] =
    portfolio.dailyThoughts && portfolio.dailyThoughts.length > 0
      ? portfolio.dailyThoughts
      : DEFAULT_DAILY_THOUGHTS;

  return (
    <div className="space-y-6">
      {/* ── STATION HEADER ── */}
      <div className={`${INK_CARD_CLASS} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
        <div>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-indigo-100 border-2 border-slate-900 shadow-[2px_2px_0_#0f172a]">
              <Monitor className="w-4 h-4 text-indigo-700" />
            </span>
            <div>
              <span className="block font-mono text-[10px] font-black uppercase tracking-widest text-indigo-600">
                Desktop &amp; Laptop Cover (md+ Breakpoint)
              </span>
              <h2 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-black uppercase text-slate-900 tracking-tight leading-none">
                Desktop &amp; Laptop Stage Studio
              </h2>
            </div>
          </div>
          <p className="font-mono text-xs text-slate-600 mt-2">
            Dedicated editor for the widescreen interactive sketchbook hero, desktop portrait plaque, and Daily Spark card. Changes here do not touch your mobile phone cover.
          </p>
        </div>

        <button
          type="button"
          onClick={() => saveInstantly(portfolio, "Desktop cover settings saved!")}
          className={INK_BUTTON_PRIMARY}
        >
          <Check className="w-4 h-4" />
          <span>Save Desktop Cover</span>
        </button>
      </div>

      {/* ── SPLIT-PANE EDITOR + LIVE DESKTOP SIMULATOR ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: Desktop Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Desktop Wordmark & Headline */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex items-center justify-between pb-3 border-b-2 border-slate-900/10">
              <div className="flex items-center gap-2">
                <Type className="w-4 h-4 text-indigo-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-slate-900">
                  1. Desktop Hero Wordmark &amp; Headline
                </h3>
              </div>
              <span className="font-mono text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-indigo-100 border border-slate-900/30 text-indigo-900">
                Laptop / PC Only
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Desktop Brush Wordmark:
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
                  placeholder="HARSH ARYAN"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Portrait Cursive Signature:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.desktopPhotoSignature ?? portfolio.personal.name ?? "Harsh Aryan"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, desktopPhotoSignature: e.target.value },
                    }))
                  }
                  placeholder="Harsh Aryan"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Photo Plaque Corner Tag:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.desktopPhotoTag ?? "AI & DS"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, desktopPhotoTag: e.target.value },
                    }))
                  }
                  placeholder="AI & DS"
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                Desktop Hero Subtitle / Headline:
              </label>
              <textarea
                rows={2}
                value={
                  portfolio.personal.desktopHeadline ??
                  portfolio.personal.headline ??
                  "Exploring Data Science, Machine Learning Foundations & Scientific Computing"
                }
                onChange={(e) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, desktopHeadline: e.target.value },
                  }))
                }
                placeholder="Exploring Data Science, Machine Learning Foundations & Scientific Computing"
                className={INK_INPUT_CLASS}
              />
            </div>
          </div>

          {/* 2. Desktop Portrait Photo & Framing */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex items-center justify-between pb-3 border-b-2 border-slate-900/10">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-indigo-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-slate-900">
                  2. Desktop Portrait Photo &amp; Focal Crop
                </h3>
              </div>
              <span className="font-mono text-[10px] font-bold text-stone-500">
                4:5 Framed Plaque
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block font-mono text-[11px] font-bold text-stone-700">
                    Desktop Photo URL or Google Drive Link:
                  </label>
                  {(Boolean(portfolio.personal.desktopPhotoUrl) || Boolean(portfolio.personal.coverPhotoUrl)) && (
                    <button
                      type="button"
                      onClick={() =>
                        setPortfolio((prev) => {
                          const legacyFallback = prev.personal.coverPhotoUrl;
                          return {
                            ...prev,
                            personal: {
                              ...prev.personal,
                              desktopPhotoUrl: "",
                              // Preserve shared legacy cover photo for Mobile if Mobile didn't have its own yet, then clear fallback
                              mobilePhotoUrl: prev.personal.mobilePhotoUrl || legacyFallback || "",
                              coverPhotoUrl: "",
                            },
                          };
                        })
                      }
                      className="font-mono text-[10px] font-bold text-rose-600 hover:underline cursor-pointer"
                    >
                      Clear Photo
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={
                    ((portfolio.personal.desktopPhotoUrl || portfolio.personal.coverPhotoUrl || "").startsWith("data:")
                      ? ""
                      : portfolio.personal.desktopPhotoUrl || portfolio.personal.coverPhotoUrl || "")
                  }
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, desktopPhotoUrl: e.target.value },
                    }))
                  }
                  placeholder={
                    (portfolio.personal.desktopPhotoUrl || portfolio.personal.coverPhotoUrl || "").startsWith("data:")
                      ? "Uploaded photo active (paste URL to replace)"
                      : "https://drive.google.com/file/d/..."
                  }
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Or Upload Desktop Photo Directly:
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
                  className={`${INK_BUTTON_SECONDARY} w-full justify-center`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{isUploadingPhoto ? "Compressing..." : "Upload Desktop Photo"}</span>
                </button>
              </div>
            </div>

            <PhotoFramingControls
              label="Desktop Portrait Zoom & Focal Alignment"
              zoom={
                portfolio.personal.desktopPhotoZoom ??
                portfolio.personal.coverPhotoZoom ??
                1
              }
              positionX={
                portfolio.personal.desktopPhotoPositionX ??
                portfolio.personal.coverPhotoPositionX ??
                50
              }
              positionY={
                portfolio.personal.desktopPhotoPositionY ??
                portfolio.personal.coverPhotoPositionY ??
                20
              }
              onChange={(updates) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: {
                    ...prev.personal,
                    ...(updates.zoom !== undefined && { desktopPhotoZoom: updates.zoom }),
                    ...(updates.positionX !== undefined && {
                      desktopPhotoPositionX: updates.positionX,
                    }),
                    ...(updates.positionY !== undefined && {
                      desktopPhotoPositionY: updates.positionY,
                    }),
                  },
                }))
              }
              onReset={() =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: {
                    ...prev.personal,
                    desktopPhotoZoom: 1,
                    desktopPhotoPositionX: 50,
                    desktopPhotoPositionY: 20,
                  },
                }))
              }
            />
          </div>

          {/* 3. Desktop Role Beacon Pill & Track Color */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-slate-900/10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-slate-900">
                  3. Desktop Role Beacon &amp; Track Accent
                </h3>
              </div>

              <button
                type="button"
                onClick={() =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: {
                      ...prev.personal,
                      showDesktopCurrentRole:
                        prev.personal.showDesktopCurrentRole === false ? true : false,
                    },
                  }))
                }
                className={`px-3 py-1 rounded-full font-mono text-[10px] font-black uppercase border-2 border-black flex items-center gap-1.5 cursor-pointer transition-all ${
                  portfolio.personal.showDesktopCurrentRole !== false
                    ? "bg-emerald-300 text-black shadow-[2px_2px_0_#000]"
                    : "bg-stone-200 text-stone-600"
                }`}
              >
                {portfolio.personal.showDesktopCurrentRole !== false ? (
                  <>
                    <Eye className="w-3 h-3" />
                    <span>Beacon Visible</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3 h-3" />
                    <span>Beacon Hidden</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Role Title:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.aboutCurrentWork ?? portfolio.personal.role ?? ""}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, aboutCurrentWork: e.target.value },
                    }))
                  }
                  placeholder="Data Science & AI Student"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Organization / Lab (@ Badge):
                </label>
                <input
                  type="text"
                  value={portfolio.personal.aboutWorkPlace ?? ""}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, aboutWorkPlace: e.target.value },
                    }))
                  }
                  placeholder="IIT Madras"
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Track Mode:
                </label>
                <select
                  value={portfolio.personal.aboutRoleType || "auto"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, aboutRoleType: e.target.value },
                    }))
                  }
                  className={INK_INPUT_CLASS}
                >
                  <option value="auto">Auto-Detect</option>
                  <option value="research">Research</option>
                  <option value="internship">Internship</option>
                  <option value="job">Job / Engineering</option>
                  <option value="academic">Academic</option>
                  <option value="fellowship">Fellowship</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Custom Beacon Label:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.aboutRoleStatusText ?? ""}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, aboutRoleStatusText: e.target.value },
                    }))
                  }
                  placeholder="e.g. Research · Active"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <ColorPickerField
                label="Track Accent Hex"
                value={portfolio.personal.coverRoleTrackColor || "#6366f1"}
                onChange={(val) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, coverRoleTrackColor: val },
                  }))
                }
              />
            </div>
          </div>

          {/* 4. Daily Spark 7-Day Thoughts */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex items-center justify-between pb-3 border-b-2 border-slate-900/10">
              <div className="flex items-center gap-2">
                <Smile className="w-4 h-4 text-indigo-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-slate-900">
                  4. Desktop Daily Spark (7-Day Rotating Thoughts)
                </h3>
              </div>
              <span className="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-900 border border-slate-900/20 flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span>Sun – Sat (Click day to preview)</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-2xl bg-slate-50 border-[1.5px] border-slate-300">
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase text-slate-600 mb-1">
                  Card Eyebrow Header:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.coverDailyThoughtHeader ?? "A LITTLE THOUGHT FOR TODAY"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, coverDailyThoughtHeader: e.target.value },
                    }))
                  }
                  placeholder="A LITTLE THOUGHT FOR TODAY"
                  className={INK_INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase text-slate-600 mb-1">
                  Card Footer Signature:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.coverDailyThoughtSignature ?? "— Harsh’s Daily Thoughts"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, coverDailyThoughtSignature: e.target.value },
                    }))
                  }
                  placeholder="— Harsh’s Daily Thoughts"
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeThoughtsList.map((item, idx) => {
                const sparkHex = normalizeHexForPicker(
                  resolveDailyThoughtColor(item.dayIndex, item.personaColor),
                  "#6366f1"
                );
                const isSelectedPreview =
                  (previewDayIndex ?? new Date().getDay()) === item.dayIndex;
                return (
                  <div
                    key={item.dayName || idx}
                    className={`p-3 rounded-2xl border-[1.5px] space-y-2 transition-colors ${
                      isSelectedPreview
                        ? "bg-indigo-50/70 border-indigo-400"
                        : "bg-slate-50 border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setPreviewDayIndex(item.dayIndex)}
                        className="font-mono text-[11px] font-black uppercase text-slate-900 hover:text-indigo-700 cursor-pointer flex items-center gap-1.5"
                        title="Preview this day on the Desktop Cover"
                      >
                        <span>{item.dayName}</span>
                        {isSelectedPreview && (
                          <span className="px-1.5 py-0.2 rounded bg-indigo-600 text-white text-[8.5px]">
                            LIVE
                          </span>
                        )}
                      </button>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={item.persona}
                          onFocus={() => setPreviewDayIndex(item.dayIndex)}
                          onChange={(e) => {
                            const next = [...activeThoughtsList];
                            next[idx] = { ...next[idx], persona: e.target.value };
                            setPortfolio((prev) => ({ ...prev, dailyThoughts: next }));
                          }}
                          className="w-28 px-2 py-0.5 rounded-lg bg-white border border-slate-300 font-mono text-[10px] font-bold text-slate-800"
                          placeholder="Persona"
                        />
                        <label
                          className="relative w-6 h-6 rounded-full border-2 border-slate-900 cursor-pointer overflow-hidden shrink-0 shadow-[1.5px_1.5px_0_#0f172a]"
                          style={{ backgroundColor: sparkHex }}
                          title="Spark Accent Color"
                        >
                          <input
                            type="color"
                            value={sparkHex}
                            onFocus={() => setPreviewDayIndex(item.dayIndex)}
                            onChange={(e) => {
                              const next = [...activeThoughtsList];
                              next[idx] = { ...next[idx], personaColor: e.target.value };
                              setPortfolio((prev) => ({ ...prev, dailyThoughts: next }));
                            }}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          />
                        </label>
                      </div>
                    </div>
                    <input
                      type="text"
                      value={item.quote}
                      onFocus={() => setPreviewDayIndex(item.dayIndex)}
                      onChange={(e) => {
                        const next = [...activeThoughtsList];
                        next[idx] = { ...next[idx], quote: e.target.value };
                        setPortfolio((prev) => ({ ...prev, dailyThoughts: next }));
                      }}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 font-mono text-xs text-slate-900 focus:border-indigo-600 focus:outline-none"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* 5. Desktop Action Pills, CTA Button & Top Links */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-slate-900/10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-slate-900">
                  5. Action Buttons &amp; Enter Portfolio CTA
                </h3>
              </div>
              {onNavigateTab && (
                <button
                  type="button"
                  onClick={() => onNavigateTab("contact")}
                  className="font-mono text-[10px] font-black text-indigo-700 hover:underline cursor-pointer"
                >
                  Edit Top-Right Social &amp; Email Links →
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Projects Button Label:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.desktopProjectsBtnText ?? "Explore Projects"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, desktopProjectsBtnText: e.target.value },
                    }))
                  }
                  placeholder="Explore Projects"
                  className={INK_INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  About Button Label:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.desktopAboutBtnText ?? "About & Story"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, desktopAboutBtnText: e.target.value },
                    }))
                  }
                  placeholder="About & Story"
                  className={INK_INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Contact Button Label:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.desktopContactBtnText ?? "Contact Desk"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, desktopContactBtnText: e.target.value },
                    }))
                  }
                  placeholder="Contact Desk"
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Floating CTA Bubble:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.desktopClickHereText ?? "CLICK HERE"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, desktopClickHereText: e.target.value },
                    }))
                  }
                  placeholder="CLICK HERE"
                  className={INK_INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Enter CTA Title:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.desktopCtaTitle ?? "ENTER PORTFOLIO"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, desktopCtaTitle: e.target.value },
                    }))
                  }
                  placeholder="ENTER PORTFOLIO"
                  className={INK_INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Enter CTA Subtitle:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.desktopCtaSubtitle ?? "Tap to explore projects & story"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, desktopCtaSubtitle: e.target.value },
                    }))
                  }
                  placeholder="Tap to explore projects & story"
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: 1:1 Real Live Desktop Cover Preview (5 cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-4 space-y-4">
          <div className="rounded-3xl bg-[#18181b] border-2 border-slate-900 shadow-[6px_6px_0_#0f172a] overflow-hidden text-white">
            {/* Browser Chrome Bar */}
            <div className="px-4 py-2.5 bg-[#09090b] border-b border-white/10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                </div>
                <span className="font-mono text-[10px] text-stone-300 ml-1 px-2 py-0.5 rounded bg-white/5 border border-white/10 truncate">
                  Live 1:1 Desktop Cover
                </span>
              </div>

              <button
                type="button"
                onClick={() => setPreviewDark((p) => !p)}
                className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 font-mono text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors shrink-0"
                title="Toggle Light/Dark Simulator Theme"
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

            {/* Real Scaled DoodleCrewCover Canvas */}
            <LiveCoverViewport virtualWidth={1220} virtualHeight={740}>
              <DoodleCrewCover
                isPreview
                previewData={portfolio}
                previewDark={previewDark}
                previewDayIndex={previewDayIndex}
                doodleCount={14}
                interactive={false}
                onTogglePreviewDark={() => setPreviewDark((p) => !p)}
              />
            </LiveCoverViewport>
          </div>
          <p className="font-mono text-[10.5px] text-slate-500 text-center">
            Exact live mirror of your desktop cover page — every edit updates instantly.
          </p>
        </div>
      </div>
    </div>
  );
}
