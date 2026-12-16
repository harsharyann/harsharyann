"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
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
  INK_CARD_CLASS,
  INK_INPUT_CLASS,
  INK_BUTTON_PRIMARY,
  INK_BUTTON_SECONDARY,
} from "../shared";
import { buildPhotoFallbackChain, getPhotoFramingStyle } from "@/lib/photoFraming";
import { compressImageFile } from "@/lib/imageCompressor";
import { resolveRoleTrack } from "@/lib/roleTrack";
import { DailyThought, DEFAULT_DAILY_THOUGHTS, resolveDailyThoughtColor } from "@/data/portfolioData";

export function DesktopCoverStudioTab({
  portfolio,
  setPortfolio,
  saveInstantly,
}: BaseTabProps) {
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [previewDark, setPreviewDark] = useState(false);
  const [previewPhotoIdx, setPreviewPhotoIdx] = useState(0);
  const desktopFileInputRef = useRef<HTMLInputElement>(null);

  const desktopPhotoCandidates = React.useMemo(
    () =>
      buildPhotoFallbackChain(
        portfolio.personal.desktopPhotoUrl,
        portfolio.personal.coverPhotoUrl
      ),
    [portfolio.personal.desktopPhotoUrl, portfolio.personal.coverPhotoUrl]
  );

  React.useEffect(() => {
    setPreviewPhotoIdx(0);
  }, [desktopPhotoCandidates]);

  const desktopPhotoFormatted =
    desktopPhotoCandidates[previewPhotoIdx] ||
    desktopPhotoCandidates[desktopPhotoCandidates.length - 1];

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

  const todayIndex = new Date().getDay();
  const todayThought =
    activeThoughtsList.find((t) => t.dayIndex === todayIndex) || activeThoughtsList[0];
  const todaySparkColor = resolveDailyThoughtColor(
    todayThought?.dayIndex ?? todayIndex,
    todayThought?.personaColor
  );

  const rawRole = (portfolio.personal.aboutCurrentWork || portfolio.personal.role || "").trim();
  const workplace = (portfolio.personal.aboutWorkPlace || "").trim();
  const displayRole =
    workplace && rawRole.toLowerCase().includes(`@ ${workplace.toLowerCase()}`)
      ? rawRole.replace(new RegExp(`\\s*@\\s*${workplace}`, "i"), "").trim()
      : rawRole;
  const customTrackColor = portfolio.personal.coverRoleTrackColor;
  const track = resolveRoleTrack(
    rawRole,
    workplace,
    portfolio.personal.aboutRoleType,
    customTrackColor,
    portfolio.personal.aboutRoleStatusText,
    portfolio.personal.aboutRoleIcon
  );

  return (
    <div className="space-y-6">
      {/* ── STATION HEADER ── */}
      <div className={`${INK_CARD_CLASS} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-amber-300 border-2 border-black shadow-[2px_2px_0_#000]">
              <Monitor className="w-4 h-4 text-black" />
            </span>
            <div>
              <span className="block font-mono text-[10px] font-black uppercase tracking-widest text-amber-700">
                Desktop &amp; Laptop Cover (md+ Breakpoint)
              </span>
              <h2 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-black uppercase text-stone-900 tracking-tight leading-none">
                Desktop &amp; Laptop Stage Studio
              </h2>
            </div>
          </div>
          <p className="font-mono text-xs text-stone-600 mt-2">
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
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT: Desktop Controls (7 cols) */}
        <div className="xl:col-span-7 space-y-6">
          {/* 1. Desktop Wordmark & Headline */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex items-center justify-between pb-3 border-b-2 border-black/10">
              <div className="flex items-center gap-2">
                <Type className="w-4 h-4 text-amber-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                  1. Desktop Hero Wordmark &amp; Headline
                </h3>
              </div>
              <span className="font-mono text-[10px] font-black uppercase px-2 py-0.5 rounded bg-amber-100 border border-black/30 text-stone-800">
                Laptop / PC Only
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Desktop Brush Wordmark &amp; Hero Name:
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
            <div className="flex items-center justify-between pb-3 border-b-2 border-black/10">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-amber-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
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
                  {(portfolio.personal.desktopPhotoUrl || "").startsWith("data:") && (
                    <button
                      type="button"
                      onClick={() =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, desktopPhotoUrl: "" },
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
                    (portfolio.personal.desktopPhotoUrl || "").startsWith("data:")
                      ? ""
                      : portfolio.personal.desktopPhotoUrl ??
                        portfolio.personal.coverPhotoUrl ??
                        ""
                  }
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, desktopPhotoUrl: e.target.value },
                    }))
                  }
                  placeholder={
                    (portfolio.personal.desktopPhotoUrl || "").startsWith("data:")
                      ? "Uploaded image active (paste URL to replace)"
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
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-black/10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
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
                value={portfolio.personal.coverRoleTrackColor || "#f59e0b"}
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
            <div className="flex items-center justify-between pb-3 border-b-2 border-black/10">
              <div className="flex items-center gap-2">
                <Smile className="w-4 h-4 text-amber-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                  4. Desktop Daily Spark (7-Day Rotating Thoughts)
                </h3>
              </div>
              <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-black/20 flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span>Sun – Sat</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeThoughtsList.map((item, idx) => (
                <div
                  key={item.dayName || idx}
                  className="p-3 rounded-xl bg-[#faf7f0] border-[1.5px] border-black/25 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-black uppercase text-stone-900">
                      {item.dayName}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        value={item.persona}
                        onChange={(e) => {
                          const next = [...activeThoughtsList];
                          next[idx] = { ...next[idx], persona: e.target.value };
                          setPortfolio((prev) => ({ ...prev, dailyThoughts: next }));
                        }}
                        className="w-28 px-2 py-0.5 rounded bg-white border border-black/20 font-mono text-[10px] font-bold text-stone-700"
                        placeholder="Persona"
                      />
                      <input
                        type="color"
                        value={resolveDailyThoughtColor(item.dayIndex, item.personaColor)}
                        onChange={(e) => {
                          const next = [...activeThoughtsList];
                          next[idx] = { ...next[idx], personaColor: e.target.value };
                          setPortfolio((prev) => ({ ...prev, dailyThoughts: next }));
                        }}
                        className="w-6 h-6 rounded border border-black p-0.5 cursor-pointer bg-white"
                        title="Spark Accent Color"
                      />
                    </div>
                  </div>
                  <input
                    type="text"
                    value={item.quote}
                    onChange={(e) => {
                      const next = [...activeThoughtsList];
                      next[idx] = { ...next[idx], quote: e.target.value };
                      setPortfolio((prev) => ({ ...prev, dailyThoughts: next }));
                    }}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-black/20 font-mono text-xs text-stone-900 focus:border-black focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: Live Desktop / Laptop Stage Simulator (5 cols) */}
        <div className="xl:col-span-5 xl:sticky xl:top-24 space-y-4">
          <div className="rounded-3xl bg-[#18181b] border-2 border-black shadow-[6px_6px_0_#000] overflow-hidden text-white">
            {/* Browser Chrome Bar */}
            <div className="px-4 py-2.5 bg-[#09090b] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                </div>
                <span className="font-mono text-[10px] text-stone-400 ml-2 px-2 py-0.5 rounded bg-white/5 border border-white/10">
                  harsharyann.me — Desktop Stage
                </span>
              </div>

              <button
                type="button"
                onClick={() => setPreviewDark((p) => !p)}
                className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 font-mono text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                title="Toggle Light/Dark Simulator Theme"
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

            {/* Simulated Desktop Canvas */}
            <div
              className={`p-5 transition-colors duration-300 ${
                previewDark
                  ? "bg-[#07080d] text-white"
                  : "bg-[#faf8f3] text-black"
              }`}
              style={{
                backgroundImage: previewDark
                  ? "linear-gradient(to right, rgba(99,102,241,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(99,102,241,0.08) 1px, transparent 1px)"
                  : "linear-gradient(to right, rgba(24,24,27,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,24,27,0.05) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            >
              {/* Simulated Top-Right Toolbar (Theme + Social Badges) */}
              <div className="flex items-center justify-end gap-1.5 pb-3 border-b border-dashed border-stone-400/25">
                <span className="px-2 py-0.5 rounded-full bg-amber-300 text-black border border-black font-mono text-[8px] font-black">
                  {previewDark ? "☾ DARK" : "☀ LIGHT"}
                </span>
                <span className="w-4 h-4 rounded bg-amber-200 border border-black inline-block" />
                <span className="w-4 h-4 rounded bg-sky-200 border border-black inline-block" />
                <span className="w-4 h-4 rounded bg-rose-200 border border-black inline-block" />
                <span className="w-4 h-4 rounded bg-white border border-black inline-block" />
              </div>

              {/* 2-Column Desktop Hero Stage */}
              <div className="grid grid-cols-12 gap-4 items-center pt-4">
                {/* Photo Plaque (5 cols) */}
                <div className="col-span-5">
                  <div
                    className={`rounded-2xl border-2 p-2 space-y-1.5 ${
                      previewDark
                        ? "bg-[#13141b] border-white shadow-[3px_3px_0_#fff]"
                        : "bg-[#fffdfa] border-black shadow-[3px_3px_0_#000]"
                    }`}
                  >
                    <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-stone-200 border border-black/15">
                      {desktopPhotoFormatted ? (
                        <Image
                          key={desktopPhotoFormatted}
                          src={desktopPhotoFormatted}
                          alt="Desktop Cover Preview"
                          fill
                          unoptimized
                          style={getPhotoFramingStyle(
                            portfolio.personal.desktopPhotoZoom ??
                              portfolio.personal.coverPhotoZoom,
                            portfolio.personal.desktopPhotoPositionX ??
                              portfolio.personal.coverPhotoPositionX,
                            portfolio.personal.desktopPhotoPositionY ??
                              portfolio.personal.coverPhotoPositionY
                          )}
                          onError={() => {
                            setPreviewPhotoIdx((idx) =>
                              idx + 1 < desktopPhotoCandidates.length ? idx + 1 : idx
                            );
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-mono text-[9px] text-stone-500">
                          No Photo
                        </div>
                      )}
                    </div>
                    <div className="flex items-center justify-between pt-1 border-t border-dashed border-stone-400/40">
                      <span className="font-['Caveat'] text-sm font-bold leading-none">
                        {portfolio.personal.name || "Harsh Aryan"}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-500/40 text-amber-600 dark:text-amber-400 font-mono text-[8px] font-black uppercase">
                        {portfolio.personal.desktopPhotoTag || "AI & DS"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Info Column (7 cols) */}
                <div className="col-span-7 space-y-2.5">
                  <div className="font-['Space_Grotesk'] text-lg font-black uppercase leading-tight">
                    {portfolio.personal.desktopWordmark ||
                      portfolio.personal.name ||
                      "HARSH ARYAN"}
                  </div>

                  {portfolio.personal.showDesktopCurrentRole !== false && (
                    <div
                      className={`inline-flex items-center flex-wrap gap-1.5 px-2.5 py-1 rounded-lg border-[1.5px] text-[9px] font-mono font-bold ${
                        previewDark
                          ? "bg-stone-900 border-white shadow-[2px_2px_0_#fff]"
                          : "bg-white border-black shadow-[2px_2px_0_#000]"
                      }`}
                      style={
                        customTrackColor
                          ? { borderColor: customTrackColor }
                          : undefined
                      }
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{
                          backgroundColor: customTrackColor || track.activeColor,
                        }}
                      />
                      <span
                        className="font-black uppercase"
                        style={{ color: customTrackColor || track.activeColor }}
                      >
                        {track.label}
                      </span>
                      {displayRole && (
                        <span className="font-bold opacity-90">· {displayRole}</span>
                      )}
                      {workplace && (
                        <span className="px-1.5 py-0.2 rounded bg-amber-200/70 text-black font-black">
                          @ {workplace}
                        </span>
                      )}
                    </div>
                  )}

                  <p className="font-mono text-[10px] leading-relaxed opacity-80 line-clamp-3">
                    {portfolio.personal.desktopHeadline ||
                      portfolio.personal.headline ||
                      "Exploring Data Science, Machine Learning Foundations & Scientific Computing"}
                  </p>

                  {/* Action Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    <span className="px-2 py-0.5 rounded-full bg-indigo-600 text-white font-mono text-[8px] font-black border border-black">
                      ⚡ Explore Projects ↗
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full font-mono text-[8px] font-bold border ${
                        previewDark ? "border-white/40" : "border-black"
                      }`}
                    >
                      ★ About
                    </span>
                  </div>

                  {/* Mini Daily Spark Card */}
                  {todayThought && (
                    <div
                      className={`p-2 rounded-xl border-[1.5px] text-[9px] font-mono ${
                        previewDark
                          ? "bg-stone-900/90 border-white/40"
                          : "bg-white border-black"
                      }`}
                      style={{ boxShadow: `2px 2px 0 ${todaySparkColor}` }}
                    >
                      <div className="flex items-center justify-between mb-0.5">
                        <span
                          className="font-black uppercase text-[8px]"
                          style={{ color: todaySparkColor }}
                        >
                          ✦ {todayThought.dayName} · {todayThought.persona}
                        </span>
                      </div>
                      <p className="italic opacity-85 line-clamp-2">
                        &ldquo;{todayThought.quote}&rdquo;
                      </p>
                    </div>
                  )}

                  {/* Enter Portfolio CTA */}
                  <div className="pt-1">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-yellow-300 text-black border-2 border-black shadow-[2px_2px_0_#000] font-mono text-[9px] font-black uppercase">
                      Enter Portfolio →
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
