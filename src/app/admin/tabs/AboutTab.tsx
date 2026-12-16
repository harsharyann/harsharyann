"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  User,
  GraduationCap,
  Check,
  Upload,
  Image as ImageIcon,
  Highlighter,
  Eye,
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
import { buildPhotoFallbackChain, getPhotoFramingStyle } from "@/lib/photoFraming";
import { compressImageFile } from "@/lib/imageCompressor";

function renderHighlightedBio(bio: string, wordsCsv: string, highlightColor: string) {
  if (!bio) return null;
  const keywords = wordsCsv
    .split(",")
    .map((w) => w.trim())
    .filter(Boolean);

  if (keywords.length === 0) return bio;

  const escaped = keywords.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = bio.split(regex);

  return parts.map((part, idx) => {
    const isMatch = keywords.some((k) => k.toLowerCase() === part.toLowerCase());
    if (!isMatch) return <React.Fragment key={idx}>{part}</React.Fragment>;
    return (
      <mark
        key={idx}
        className="px-1 py-0.2 rounded font-bold text-black"
        style={{ backgroundColor: `${highlightColor}44`, borderBottom: `2px solid ${highlightColor}` }}
      >
        {part}
      </mark>
    );
  });
}

export function AboutTab({
  portfolio,
  setPortfolio,
  saveInstantly,
}: BaseTabProps) {
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [previewDark, setPreviewDark] = useState(false);
  const [previewPhotoIdx, setPreviewPhotoIdx] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const photoCandidates = React.useMemo(
    () =>
      buildPhotoFallbackChain(
        portfolio.personal.aboutPhotoUrl,
        portfolio.personal.coverPhotoUrl
      ),
    [portfolio.personal.aboutPhotoUrl, portfolio.personal.coverPhotoUrl]
  );

  React.useEffect(() => {
    setPreviewPhotoIdx(0);
  }, [photoCandidates]);

  const photoFormatted =
    photoCandidates[previewPhotoIdx] || photoCandidates[photoCandidates.length - 1];

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingPhoto(true);
    try {
      const compressedDataUrl = await compressImageFile(file, 1080, 0.78);
      const updated = {
        ...portfolio,
        personal: {
          ...portfolio.personal,
          aboutPhotoUrl: compressedDataUrl,
        },
      };
      setPortfolio(updated);
      await saveInstantly(updated, "About photo updated!");
    } catch (err) {
      console.error(err);
      alert("Failed to upload photo.");
    } finally {
      e.target.value = "";
      setIsUploadingPhoto(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* ── STATION HEADER ── */}
      <div className={`${INK_CARD_CLASS} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
        <div>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-violet-100 border-2 border-slate-900 shadow-[2px_2px_0_#0f172a]">
              <User className="w-4 h-4 text-violet-700" />
            </span>
            <div>
              <span className="block font-mono text-[10px] font-black uppercase tracking-widest text-violet-600">
                Chapter 01 • Live Split-Pane Editor
              </span>
              <h2 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-black uppercase text-slate-900 tracking-tight leading-none">
                Identity, Bio &amp; Architectural Plaque
              </h2>
            </div>
          </div>
          <p className="font-mono text-xs text-stone-600 mt-2">
            Configure your About portrait mount, highlighted narrative bio, and academic credential plaque with real-time preview.
          </p>
        </div>

        <button
          type="button"
          onClick={() => saveInstantly(portfolio, "About section changes saved!")}
          className={INK_BUTTON_PRIMARY}
        >
          <Check className="w-4 h-4" />
          <span>Save About</span>
        </button>
      </div>

      {/* ── SPLIT-PANE EDITOR + LIVE ABOUT PLAQUE PREVIEW ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Section Headings & Core Identity */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900 pb-2 border-b-2 border-black/10">
              1. Chapter Banner &amp; Identity
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Full Name (About Plaque &amp; Site Metadata):
                </label>
                <input
                  type="text"
                  value={portfolio.personal.name || ""}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, name: e.target.value },
                    }))
                  }
                  placeholder="Harsh Aryan"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Zone Badge:
                </label>
                <input
                  type="text"
                  value={portfolio.personal?.aboutZoneBadge ?? "✦ THE MIND BEHIND THE ARCHITECTURE"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, aboutZoneBadge: e.target.value },
                    }))
                  }
                  placeholder="✦ THE MIND BEHIND THE ARCHITECTURE"
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Section Title (Live Site):
                </label>
                <input
                  type="text"
                  value={portfolio.personal?.aboutHeading ?? "THE ARCHITECT & MIND BEHIND THE CODE"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, aboutHeading: e.target.value },
                    }))
                  }
                  className={INK_INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Section Narrative Subtitle:
                </label>
                <input
                  type="text"
                  value={
                    portfolio.personal?.aboutSubtitle ??
                    "Bridging rigorous computational mathematics with creative software engineering and deep learning."
                  }
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, aboutSubtitle: e.target.value },
                    }))
                  }
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>
          </div>

          {/* Photo Mount & Framing */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex items-center justify-between pb-2 border-b-2 border-black/10">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-orange-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                  2. Architectural Photo Mount &amp; Framing
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  About Photo URL (Direct or Google Drive):
                </label>
                <input
                  type="text"
                  value={portfolio.personal.aboutPhotoUrl || ""}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, aboutPhotoUrl: e.target.value },
                    }))
                  }
                  placeholder="https://drive.google.com/file/d/..."
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Or Upload File:
                </label>
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploadingPhoto}
                  className={`${INK_BUTTON_SECONDARY} w-full justify-center`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{isUploadingPhoto ? "Compressing..." : "Select File"}</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                Photo Tag Sticker (Chin Label):
              </label>
              <input
                type="text"
                value={portfolio.personal.aboutPhotoTag ?? "✦ TA @ IIT MADRAS"}
                onChange={(e) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, aboutPhotoTag: e.target.value },
                  }))
                }
                className={INK_INPUT_CLASS}
              />
            </div>

            <PhotoFramingControls
              label="About Portrait Scale, Zoom & Focal Offset"
              zoom={portfolio.personal.aboutPhotoZoom ?? 1}
              positionX={portfolio.personal.aboutPhotoPositionX ?? 50}
              positionY={portfolio.personal.aboutPhotoPositionY ?? 20}
              onChange={(updates) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: {
                    ...prev.personal,
                    ...(updates.zoom !== undefined && { aboutPhotoZoom: updates.zoom }),
                    ...(updates.positionX !== undefined && { aboutPhotoPositionX: updates.positionX }),
                    ...(updates.positionY !== undefined && { aboutPhotoPositionY: updates.positionY }),
                  },
                }))
              }
              onReset={() =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: {
                    ...prev.personal,
                    aboutPhotoZoom: 1,
                    aboutPhotoPositionX: 50,
                    aboutPhotoPositionY: 20,
                  },
                }))
              }
            />
          </div>

          {/* Statement, Bio & Highlighter */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex items-center justify-between pb-2 border-b-2 border-black/10">
              <div className="flex items-center gap-2">
                <Highlighter className="w-4 h-4 text-orange-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                  3. Statement, Bio &amp; Color Highlighter
                </h3>
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                About Statement Quote (Chapter 01 Only — Cover uses Cover Studio):
              </label>
              <textarea
                rows={2}
                value={portfolio.personal.headline || ""}
                onChange={(e) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, headline: e.target.value },
                  }))
                }
                className={INK_INPUT_CLASS}
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                Full Narrative Bio Plaque:
              </label>
              <textarea
                rows={5}
                value={portfolio.personal.bio || ""}
                onChange={(e) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, bio: e.target.value },
                  }))
                }
                className={`${INK_INPUT_CLASS} leading-relaxed`}
              />
            </div>

            <div className="p-4 rounded-2xl bg-[#fdf8ed] border-[1.5px] border-black/25 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                  Highlighted Words (Comma separated):
                </label>
                <input
                  type="text"
                  value={portfolio.personal.aboutHighlightedWords || ""}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, aboutHighlightedWords: e.target.value },
                    }))
                  }
                  placeholder="Harsh Aryan, IIT Madras, Artificial Intelligence"
                  className={INK_INPUT_CLASS}
                />
              </div>
              <ColorPickerField
                label="Highlighter Color"
                value={portfolio.personal.aboutHighlightColor || "#f59e0b"}
                onChange={(val) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, aboutHighlightColor: val },
                  }))
                }
              />
            </div>
          </div>

          {/* Academic Background */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex items-center gap-2 pb-2 border-b-2 border-black/10">
              <GraduationCap className="w-4 h-4 text-orange-600" />
              <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                4. Academic Background &amp; Degree Card
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Degree &amp; Program:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.degree || ""}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, degree: e.target.value },
                    }))
                  }
                  className={INK_INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  College / University:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.college || ""}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, college: e.target.value },
                    }))
                  }
                  className={INK_INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Score / Status / CGPA:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.cgpa || ""}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, cgpa: e.target.value },
                    }))
                  }
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Live About Plaque Preview (5 cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-4 space-y-4">
          <div className="rounded-3xl bg-[#18181b] border-2 border-slate-900 shadow-[6px_6px_0_#0f172a] overflow-hidden text-white">
            <div className="px-4 py-2.5 bg-[#09090b] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-violet-400" />
                <span className="font-mono text-xs font-black uppercase tracking-wider">
                  Live About Plaque Preview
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

            <div
              className={`p-5 space-y-4 transition-colors ${
                previewDark ? "bg-[#09090f] text-white" : "bg-[#faf8f3] text-stone-900"
              }`}
            >
              {/* Zone Badge & Section Title */}
              <div className="space-y-1.5">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-orange-200 text-black border border-black font-mono text-[9px] font-black uppercase">
                  {portfolio.personal?.aboutZoneBadge || "✦ THE MIND BEHIND THE ARCHITECTURE"}
                </span>
                <h4 className="font-['Space_Grotesk'] text-base font-black uppercase tracking-tight leading-snug">
                  {portfolio.personal?.aboutHeading || "THE ARCHITECT & MIND BEHIND THE CODE"}
                </h4>
                <p className="font-mono text-[10px] opacity-70">
                  {portfolio.personal?.aboutSubtitle ||
                    "Bridging rigorous computational mathematics with creative software engineering."}
                </p>
              </div>

              {/* Photo Mount Card */}
              <div
                className={`p-2.5 rounded-2xl border-2 ${
                  previewDark
                    ? "bg-[#13141b] border-white shadow-[3px_3px_0_#fff]"
                    : "bg-white border-black shadow-[3px_3px_0_#000]"
                }`}
              >
                <div className="relative h-48 w-full rounded-xl overflow-hidden bg-stone-200 border border-black/15">
                  {photoFormatted ? (
                    <Image
                      key={photoFormatted}
                      src={photoFormatted}
                      alt="About Preview"
                      fill
                      unoptimized
                      style={getPhotoFramingStyle(
                        portfolio.personal.aboutPhotoZoom,
                        portfolio.personal.aboutPhotoPositionX,
                        portfolio.personal.aboutPhotoPositionY
                      )}
                      onError={() => {
                        setPreviewPhotoIdx((idx) =>
                          idx + 1 < photoCandidates.length ? idx + 1 : idx
                        );
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-mono text-xs text-stone-500">
                      No About Photo
                    </div>
                  )}
                </div>
                <div className="pt-2 flex items-center justify-between font-mono text-[10px] font-bold">
                  <span>{portfolio.personal.name || "Harsh Aryan"}</span>
                  <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-900 border border-indigo-400 text-[9px] font-black">
                    {portfolio.personal.aboutPhotoTag || "✦ TA @ IIT MADRAS"}
                  </span>
                </div>
              </div>

              {/* Bio Plaque */}
              <div
                className={`p-3.5 rounded-2xl border-2 space-y-2.5 ${
                  previewDark
                    ? "bg-[#13141b] border-white/30"
                    : "bg-white border-black shadow-[3px_3px_0_#000]"
                }`}
              >
                {portfolio.personal.headline && (
                  <p className="font-['Space_Grotesk'] text-xs font-black italic border-l-2 border-indigo-500 pl-2.5">
                    &ldquo;{portfolio.personal.headline}&rdquo;
                  </p>
                )}
                <p className="font-mono text-[10.5px] leading-relaxed opacity-90">
                  {renderHighlightedBio(
                    portfolio.personal.bio || "",
                    portfolio.personal.aboutHighlightedWords || "",
                    portfolio.personal.aboutHighlightColor || "#f59e0b"
                  )}
                </p>
              </div>

              {/* Degree Pill */}
              <div
                className={`p-3 rounded-xl border-[1.5px] flex items-center justify-between gap-2 font-mono text-[10px] ${
                  previewDark
                    ? "bg-stone-900 border-white/25"
                    : "bg-indigo-50 border-indigo-300"
                }`}
              >
                <div>
                  <div className="font-black uppercase">
                    {portfolio.personal.college || "IIT Madras"}
                  </div>
                  <div className="opacity-75">
                    {portfolio.personal.degree || "BS in Data Science & Applications"}
                  </div>
                </div>
                {portfolio.personal.cgpa && (
                  <span className="px-2 py-0.5 rounded bg-indigo-600 text-white font-black text-[9px] shrink-0">
                    {portfolio.personal.cgpa}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
