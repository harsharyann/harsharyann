"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  User,
  GraduationCap,
  Sparkles,
  Check,
  RotateCcw,
  Upload,
  Image as ImageIcon,
  Palette,
  FileText,
  Highlighter,
  Sliders,
} from "lucide-react";
import {
  BaseTabProps,
  PhotoFramingControls,
  ADMIN_PALETTE_COLORS,
} from "../shared";
import { formatGoogleDriveImageUrl } from "@/lib/googleDrive";
import { compressImageFile } from "@/lib/imageCompressor";

export function AboutTab({
  portfolio,
  setPortfolio,
  saveInstantly,
}: BaseTabProps) {
  const [aboutSubTab, setAboutSubTab] = useState<"all" | "identity" | "bio">("all");
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const photoRaw = portfolio.personal.aboutPhotoUrl || portfolio.personal.coverPhotoUrl;
  const photoFormatted = formatGoogleDriveImageUrl(photoRaw);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingPhoto(true);
    try {
      const compressedDataUrl = await compressImageFile(file, 1400, 0.85);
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
      setIsUploadingPhoto(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* ── TOP SECTION HEADING & CONTROLS ── */}
      <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-black uppercase text-stone-900 flex items-center gap-2">
              <User className="w-5 h-5 text-amber-500" />
              <span>Identity, Bio &amp; Architectural Plaque</span>
            </h2>
            <p className="font-mono text-xs text-stone-500 mt-1">
              Architectural photo mount, interactive bio plaque with custom highlighter, and academic credentials.
            </p>
          </div>

          <button
            type="button"
            onClick={() => saveInstantly(portfolio, "About section changes saved!")}
            className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Check className="w-4 h-4" />
            <span>Save About</span>
          </button>
        </div>

        {/* Embedded Section Titles Editor */}
        <div className="pt-3 border-t border-stone-200 grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
              Section Title (Displayed on Live Site):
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
              placeholder="THE ARCHITECT & MIND BEHIND THE CODE"
              className="w-full px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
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
              placeholder="Bridging rigorous computational mathematics..."
              className="w-full px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* ── 1. STUDIO PHOTO FRAME & ARCHITECTURAL MOUNT ── */}
      <div className="p-6 rounded-3xl bg-white border-2 border-black shadow-[4px_4px_0_#000] space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-amber-500" />
            <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
              1. Architectural Photo Mount &amp; Framing
            </h3>
          </div>
          <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-stone-100 text-stone-700 border border-stone-200">
            About Section Portrait
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
              Photo URL (Direct or Google Drive):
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
              className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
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
              className="w-full py-2 px-3 rounded-xl border border-stone-300 bg-stone-50 hover:bg-stone-100 font-mono text-xs font-bold text-stone-800 flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <Upload className="w-3.5 h-3.5 text-stone-500" />
              <span>{isUploadingPhoto ? "Processing..." : "Select File"}</span>
            </button>
          </div>
        </div>

        {/* Photo Tag Sticker */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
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
              placeholder="✦ TA @ IIT MADRAS"
              className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
              Zone Badge:
            </label>
            <input
              type="text"
              value={portfolio.personal.aboutZoneBadge ?? "✦ THE ARCHITECT & MIND"}
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, aboutZoneBadge: e.target.value },
                }))
              }
              placeholder="✦ THE ARCHITECT & MIND"
              className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
            />
          </div>
        </div>

        {/* Photo Framing Controls */}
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

      {/* ── 2. STATEMENT, BIO & ARBITRARY COLOR HIGHLIGHTER ── */}
      <div className="p-6 rounded-3xl bg-white border-2 border-black shadow-[4px_4px_0_#000] space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <Highlighter className="w-4 h-4 text-amber-500" />
            <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
              2. Statement, Bio &amp; Color Highlighter
            </h3>
          </div>
          <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">
            Interactive Highlighter
          </span>
        </div>

        {/* Statement / Manifesto */}
        <div>
          <label className="block font-mono text-xs font-bold text-stone-800 mb-1">
            Personal Statement / Mission Headline:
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
            placeholder="Statement quote displayed prominently..."
            className="w-full p-3 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
          />
        </div>

        {/* Full Bio */}
        <div>
          <label className="block font-mono text-xs font-bold text-stone-800 mb-1">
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
            placeholder="Comprehensive biography text..."
            className="w-full p-3 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs leading-relaxed focus:border-black focus:outline-none"
          />
        </div>

        {/* Highlighter Controls */}
        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-black uppercase text-amber-900 flex items-center gap-1.5">
              <Highlighter className="w-3.5 h-3.5 text-amber-600" />
              Highlighter Keywords &amp; Color Accent:
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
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
                placeholder="Harsh Aryan, IIT Madras, Artificial Intelligence, Deep Learning"
                className="w-full px-3 py-2 rounded-xl bg-white border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
                Highlighter Color:
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={portfolio.personal.aboutHighlightColor || "#f59e0b"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, aboutHighlightColor: e.target.value },
                    }))
                  }
                  className="w-8 h-8 rounded-lg border border-black p-0.5 cursor-pointer"
                />
                <input
                  type="text"
                  value={portfolio.personal.aboutHighlightColor || "#f59e0b"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, aboutHighlightColor: e.target.value },
                    }))
                  }
                  className="w-24 px-2 py-1 rounded bg-white border border-stone-300 font-mono text-xs"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── 3. ACADEMIC BACKGROUND & DEGREE ── */}
      <div className="p-6 rounded-3xl bg-white border-2 border-black shadow-[4px_4px_0_#000] space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-amber-500" />
            <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
              3. Academic Background &amp; Degree Card
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
              placeholder="e.g. BS in Data Science & Applications"
              className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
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
              placeholder="e.g. IIT Madras"
              className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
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
              placeholder="e.g. Active Student / CGPA"
              className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
