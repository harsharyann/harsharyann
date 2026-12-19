"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  Check,
  Upload,
  Image as ImageIcon,
  Highlighter,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  BarChart3,
  RotateCw,
  Briefcase,
  GraduationCap,
  Share2,
  MapPin,
  Sparkles,
  User,
} from "lucide-react";
import { SketchAccentUnderline, SketchSectionTitle } from "@/components/SketchSectionTitle";
import { useTheme } from "@/components/ThemeProvider";
import {
  BaseTabProps,
  AdminSectionBanner,
  PhotoFramingControls,
  ColorPickerField,
  INK_CARD_CLASS,
  INK_INPUT_CLASS,
  INK_BUTTON_PRIMARY,
  INK_BUTTON_SECONDARY,
} from "../shared";
import { buildPhotoFallbackChain, getPhotoFramingStyle } from "@/lib/photoFraming";
import { compressImageFile } from "@/lib/imageCompressor";
import { SocialLinksManager } from "../SocialLinksManager";
import { SocialPlatformIcon } from "@/components/SocialIcons";
import { resolveVisibleSocialLinks } from "@/lib/socialLinks";
import { usePhotoPalette, hexToRgba } from "@/lib/colorExtractor";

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
  onNavigateTab,
}: BaseTabProps) {
  const { theme } = useTheme();
  const previewDark = theme === "dark";
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [previewFlipped, setPreviewFlipped] = useState(false);
  const [failedPreviewUrls, setFailedPreviewUrls] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAddQuickStat = () => {
    const newStat = {
      label: "New Benchmark",
      value: "99+",
      sublabel: "Verified Metric",
      tag: "METRIC",
      color: "indigo",
      icon: "✨",
    };
    const updated = {
      ...portfolio,
      quickStats: [...(portfolio.quickStats || []), newStat],
    };
    setPortfolio(updated);
    void saveInstantly(updated, "Added new benchmark capsule!");
  };

  const handleDeleteQuickStat = (idx: number) => {
    const updatedStats = (portfolio.quickStats || []).filter((_, i) => i !== idx);
    const updated = { ...portfolio, quickStats: updatedStats };
    setPortfolio(updated);
    void saveInstantly(updated, "Benchmark capsule removed.");
  };

  const photoCandidates = React.useMemo(
    () =>
      buildPhotoFallbackChain(
        portfolio.personal.aboutPhotoUrl,
        portfolio.personal.coverPhotoUrl
      ),
    [portfolio.personal.aboutPhotoUrl, portfolio.personal.coverPhotoUrl]
  );

  const photoFormatted =
    photoCandidates.find((src) => !failedPreviewUrls.includes(src)) ||
    photoCandidates[photoCandidates.length - 1];

  const previewPalette = usePhotoPalette(photoFormatted);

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
      <AdminSectionBanner
        chapter="CH. 01"
        title="About & Bio"
        subtitle="Control your interactive 3D identity card, persona statement, highlighted story, benchmarks, and social links."
        accentHex="#8b5cf6"
        icon={<User className="w-5 h-5" />}
      >
        <span className="px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[var(--divider)] font-mono text-[10px] font-bold text-[var(--muted-foreground)]">
          {(portfolio.quickStats || []).length} Benchmarks
        </span>
      </AdminSectionBanner>

      {/* ── SPLIT-PANE EDITOR + LIVE ABOUT PLAQUE PREVIEW ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Section Headings & Core Identity */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-black/10">
              <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                1. Chapter Banner &amp; Identity
              </h3>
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
                  Full Name (Site-Wide &amp; SEO Metadata):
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
                  Chapter Zone Badge:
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

              <div className="md:col-span-2">
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Section Title (Live Site):
                </label>
                <input
                  type="text"
                  value={portfolio.personal?.aboutHeading ?? "Behind the Terminal"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, aboutHeading: e.target.value },
                    }))
                  }
                  placeholder="Behind the Terminal"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Section Narrative Subtitle:
                </label>
                <input
                  type="text"
                  value={
                    portfolio.personal?.aboutSubtitle ??
                    "Curious mind blending machine learning fundamentals with expressive software architecture."
                  }
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, aboutSubtitle: e.target.value },
                    }))
                  }
                  placeholder="Curious mind blending machine learning fundamentals..."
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

          {/* 2b. Photo Card 3D Flip, Current Job & Education (Back Face Controls) */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-black/10">
              <div className="flex items-center gap-2">
                <RotateCw className="w-4 h-4 text-emerald-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                  2b. Photo Card Flip &amp; Back Details
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const nextVal = portfolio.personal?.enableAboutPhotoFlip === false;
                    const updated = {
                      ...portfolio,
                      personal: {
                        ...portfolio.personal,
                        enableAboutPhotoFlip: nextVal,
                      },
                    };
                    setPortfolio(updated);
                    void saveInstantly(
                      updated,
                      nextVal ? "Photo Card Flip enabled!" : "Photo Card Flip disabled!"
                    );
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-black font-mono text-[11px] font-black uppercase shadow-[2px_2px_0_#000] transition-all cursor-pointer ${
                    portfolio.personal?.enableAboutPhotoFlip !== false
                      ? "bg-emerald-300 text-black"
                      : "bg-stone-200 text-stone-700"
                  }`}
                >
                  <RotateCw className="w-3 h-3" />
                  <span>
                    Flip: {portfolio.personal?.enableAboutPhotoFlip !== false ? "ON" : "OFF"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    void saveInstantly(portfolio, "Photo card back details saved!")
                  }
                  className={INK_BUTTON_PRIMARY}
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Save</span>
                </button>
              </div>
            </div>

            <p className="font-mono text-[11px] text-stone-600">
              Visitors can click the About Photo Card to flip it over and view your Current Job &amp; Current Education. Toggle Flip ON/OFF or Hide/Unhide each section anytime.
            </p>

            {/* Current Job Details Editor */}
            <div className="p-4 rounded-2xl bg-emerald-50/70 border-2 border-black space-y-3 shadow-[3px_3px_0_#000]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-black/15">
                <span className="inline-flex items-center gap-1.5 font-['Space_Grotesk'] text-xs font-black uppercase text-emerald-950">
                  <Briefcase className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Current Job Details (Back of Photo Card)</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const nextVal = portfolio.personal?.showAboutFlipJob === false;
                    const updated = {
                      ...portfolio,
                      personal: {
                        ...portfolio.personal,
                        showAboutFlipJob: nextVal,
                      },
                    };
                    setPortfolio(updated);
                    void saveInstantly(
                      updated,
                      nextVal ? "Current Job visible on card back!" : "Current Job hidden on card back."
                    );
                  }}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-black font-mono text-[10px] font-black uppercase cursor-pointer ${
                    portfolio.personal?.showAboutFlipJob !== false
                      ? "bg-emerald-300 text-black"
                      : "bg-rose-200 text-rose-950"
                  }`}
                >
                  {portfolio.personal?.showAboutFlipJob !== false ? (
                    <>
                      <Eye className="w-3 h-3" />
                      <span>Visible</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3 h-3" />
                      <span>Hidden</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-mono text-[10px] font-bold text-stone-700 mb-0.5">
                    Job Title / Role (Synced: Cover · About · Contact):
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
                  <label className="block font-mono text-[10px] font-bold text-stone-700 mb-0.5">
                    Company / Organization (Synced: Cover · About · Contact):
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
                <div>
                  <label className="block font-mono text-[10px] font-bold text-stone-700 mb-0.5">
                    Period / Tag:
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.aboutFlipJobPeriod ?? "Current"}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, aboutFlipJobPeriod: e.target.value },
                      }))
                    }
                    placeholder="2025 - Present"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] font-bold text-stone-700 mb-0.5">
                    Job Location:
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.aboutFlipJobLocation ?? ""}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, aboutFlipJobLocation: e.target.value },
                      }))
                    }
                    placeholder={portfolio.personal.location || "Chennai, India"}
                    className={INK_INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] font-bold text-stone-700 mb-0.5">
                  Short Job Summary:
                </label>
                <textarea
                  rows={2}
                  value={portfolio.personal.aboutFlipJobSummary ?? ""}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, aboutFlipJobSummary: e.target.value },
                    }))
                  }
                  placeholder="What you build or lead in your current role..."
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>

            {/* Current Education Details Editor */}
            <div className="p-4 rounded-2xl bg-sky-50/75 border-2 border-black space-y-3 shadow-[3px_3px_0_#000]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-black/15">
                <span className="inline-flex items-center gap-1.5 font-['Space_Grotesk'] text-xs font-black uppercase text-indigo-950">
                  <GraduationCap className="w-3.5 h-3.5 text-indigo-700" />
                  <span>Current Education Details (Back of Photo Card)</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const nextVal = portfolio.personal?.showAboutFlipEducation === false;
                    const updated = {
                      ...portfolio,
                      personal: {
                        ...portfolio.personal,
                        showAboutFlipEducation: nextVal,
                      },
                    };
                    setPortfolio(updated);
                    void saveInstantly(
                      updated,
                      nextVal
                        ? "Current Education visible on card back!"
                        : "Current Education hidden on card back."
                    );
                  }}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-black font-mono text-[10px] font-black uppercase cursor-pointer ${
                    portfolio.personal?.showAboutFlipEducation !== false
                      ? "bg-emerald-300 text-black"
                      : "bg-rose-200 text-rose-950"
                  }`}
                >
                  {portfolio.personal?.showAboutFlipEducation !== false ? (
                    <>
                      <Eye className="w-3 h-3" />
                      <span>Visible</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3 h-3" />
                      <span>Hidden</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-mono text-[10px] font-bold text-stone-700 mb-0.5">
                    Degree / Program:
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.aboutFlipEduDegree ?? ""}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, aboutFlipEduDegree: e.target.value },
                      }))
                    }
                    placeholder={portfolio.personal.aboutEducationDegree || portfolio.personal.degree || "BS in Data Science"}
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] font-bold text-stone-700 mb-0.5">
                    College / University:
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.aboutFlipEduCollege ?? ""}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, aboutFlipEduCollege: e.target.value },
                      }))
                    }
                    placeholder={portfolio.personal.aboutEducationCollege || portfolio.personal.college || "IIT Madras"}
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] font-bold text-stone-700 mb-0.5">
                    Duration / Period:
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.aboutFlipEduPeriod ?? "2024 - 2028"}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, aboutFlipEduPeriod: e.target.value },
                      }))
                    }
                    placeholder="2024 - 2028"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] font-bold text-stone-700 mb-0.5">
                    Status / Level:
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.aboutFlipEduStatus ?? "Undergraduate"}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, aboutFlipEduStatus: e.target.value },
                      }))
                    }
                    placeholder="Undergraduate"
                    className={INK_INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] font-bold text-stone-700 mb-0.5">
                  Focus / Coursework Summary:
                </label>
                <textarea
                  rows={2}
                  value={portfolio.personal.aboutFlipEduSummary ?? ""}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, aboutFlipEduSummary: e.target.value },
                    }))
                  }
                  placeholder="Foundational mathematics, machine learning, and scientific computing."
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>

            {/* 3rd Custom Section Editor (Node 03 on Back of Photo Card) */}
            <div className="p-4 rounded-2xl bg-rose-50/75 border-2 border-black space-y-3 shadow-[3px_3px_0_#000]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-black/15">
                <span className="inline-flex items-center gap-1.5 font-['Space_Grotesk'] text-xs font-black uppercase text-rose-950">
                  <Sparkles className="w-3.5 h-3.5 text-rose-700" />
                  <span>Custom 3rd Section (Focus / Stack / Highlights)</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const nextVal = portfolio.personal?.showAboutFlipExtra === false;
                    const updated = {
                      ...portfolio,
                      personal: {
                        ...portfolio.personal,
                        showAboutFlipExtra: nextVal,
                      },
                    };
                    setPortfolio(updated);
                    void saveInstantly(
                      updated,
                      nextVal ? "3rd back card section shown!" : "3rd back card section hidden."
                    );
                  }}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-black font-mono text-[10px] font-black uppercase cursor-pointer ${
                    portfolio.personal?.showAboutFlipExtra !== false
                      ? "bg-emerald-300 text-black"
                      : "bg-rose-200 text-rose-950"
                  }`}
                >
                  {portfolio.personal?.showAboutFlipExtra !== false ? (
                    <>
                      <Eye className="w-3 h-3" />
                      <span>Visible</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3 h-3" />
                      <span>Hidden</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-mono text-[10px] font-bold text-stone-700 mb-0.5">
                    Section Label:
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.aboutFlipExtraLabel ?? "Current Focus"}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, aboutFlipExtraLabel: e.target.value },
                      }))
                    }
                    placeholder="Current Focus / Core Stack / Milestone"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] font-bold text-stone-700 mb-0.5">
                    Status / Right Pill (optional):
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.aboutFlipExtraBadge ?? "Active"}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, aboutFlipExtraBadge: e.target.value },
                      }))
                    }
                    placeholder="Active / Top 5% / Open"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] font-bold text-stone-700 mb-0.5">
                    Headline / Highlight Title:
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.aboutFlipExtraTitle ?? "AI Systems & Scientific ML"}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, aboutFlipExtraTitle: e.target.value },
                      }))
                    }
                    placeholder="AI Systems & Scientific ML"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] font-bold text-stone-700 mb-0.5">
                    Short Note (optional):
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.aboutFlipExtraSummary ?? ""}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, aboutFlipExtraSummary: e.target.value },
                      }))
                    }
                    placeholder="Open to ML Research & Engineering collaborations"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10px] font-bold text-stone-700 mb-0.5">
                    Tags / Chips (comma-separated, up to 6):
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.aboutFlipExtraTags ?? "Python, PyTorch, ML, SQL"}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, aboutFlipExtraTags: e.target.value },
                      }))
                    }
                    placeholder="Python, PyTorch, Next.js, SQL"
                    className={INK_INPUT_CLASS}
                  />
                </div>
              </div>
            </div>

            {/* Social Media Icons Editor (Back of Photo Card) */}
            <div className="p-4 rounded-2xl bg-amber-50/75 border-2 border-black space-y-3 shadow-[3px_3px_0_#000]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-black/15">
                <span className="inline-flex items-center gap-1.5 font-['Space_Grotesk'] text-xs font-black uppercase text-amber-950">
                  <Share2 className="w-3.5 h-3.5 text-amber-700" />
                  <span>Social Icons on Back Card (Only Provided Links Show)</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const nextVal = portfolio.personal?.showAboutFlipSocials === false;
                    const updated = {
                      ...portfolio,
                      personal: {
                        ...portfolio.personal,
                        showAboutFlipSocials: nextVal,
                      },
                    };
                    setPortfolio(updated);
                    void saveInstantly(
                      updated,
                      nextVal ? "Social icons visible on card back!" : "Social icons hidden on card back."
                    );
                  }}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-black font-mono text-[10px] font-black uppercase cursor-pointer ${
                    portfolio.personal?.showAboutFlipSocials !== false
                      ? "bg-emerald-300 text-black"
                      : "bg-rose-200 text-rose-950"
                  }`}
                >
                  {portfolio.personal?.showAboutFlipSocials !== false ? (
                    <>
                      <Eye className="w-3 h-3" />
                      <span>Visible</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3 h-3" />
                      <span>Hidden</span>
                    </>
                  )}
                </button>
              </div>

              <SocialLinksManager portfolio={portfolio} setPortfolio={setPortfolio} />
            </div>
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
                About Statement Quote (Chapter 01 Only · Cover uses Cover Studio):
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

            <div className="p-4 rounded-2xl bg-[#fdf8ed] border-[1.5px] border-black/25 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                    Persona Heading:
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.aboutPersonaHeading ?? "Persona"}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, aboutPersonaHeading: e.target.value },
                      }))
                    }
                    placeholder="Persona"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase text-stone-600 mb-1">
                    Persona Badge:
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal.aboutPersonaBadge ?? "STATEMENT"}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, aboutPersonaBadge: e.target.value },
                      }))
                    }
                    placeholder="STATEMENT"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <ColorPickerField
                  label="Persona Statement Color"
                  value={portfolio.personal.aboutPersonaColor || "#f59e0b"}
                  onChange={(val) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, aboutPersonaColor: val },
                    }))
                  }
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end pt-2 border-t border-black/10">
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
          </div>

          {/* 4. Key Benchmarks & Stat Capsules */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-black/10">
              <div className="flex flex-wrap items-center gap-2">
                <BarChart3 className="w-4 h-4" style={{ color: previewPalette.dominant }} />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                  4. Key Benchmarks &amp; Stat Capsules ({portfolio.quickStats?.length || 0})
                </h3>
                <span
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-black/20 font-mono text-[9.5px] font-black uppercase tracking-wider"
                  style={{
                    backgroundColor: hexToRgba(previewPalette.dominant, 0.16),
                    color: "var(--foreground)",
                  }}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: previewPalette.dominant }}
                  />
                  <span>Photo-Adaptive</span>
                </span>
              </div>
              <button
                type="button"
                onClick={handleAddQuickStat}
                className={INK_BUTTON_SECONDARY}
              >
                <Plus className="w-3.5 h-3.5 stroke-[3]" />
                <span>Add Stat Capsule</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {(portfolio.quickStats || []).map((stat, idx) => {
                const adaptiveSlots = [
                  { label: "Primary", bg: previewPalette.dominant },
                  { label: "Secondary", bg: previewPalette.secondary },
                  { label: "Accent", bg: previewPalette.accent },
                  {
                    label: "Blend",
                    bg: `color-mix(in srgb, ${previewPalette.dominant} 50%, ${previewPalette.secondary})`,
                  },
                ];
                const slot = adaptiveSlots[idx % adaptiveSlots.length];

                return (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-[#fdfbf7] border-2 border-black space-y-2.5"
                    style={{ boxShadow: `4px 4px 0 ${slot.bg}` }}
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-black/10">
                      <span
                        className="px-2 py-0.5 rounded-full border border-black font-mono text-[10px] font-black uppercase text-black"
                        style={{ backgroundColor: `color-mix(in srgb, ${slot.bg} 28%, #FFFFFF)` }}
                      >
                        {stat.icon || "✨"} STAT #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteQuickStat(idx)}
                        className="p-1.5 rounded-lg bg-rose-100 hover:bg-rose-300 border border-black text-black cursor-pointer"
                        title="Remove Stat Capsule"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block font-mono text-[10px] font-bold text-stone-600 mb-0.5">
                            Value:
                          </label>
                          <input
                            type="text"
                            value={stat.value}
                            onChange={(e) => {
                              const next = [...(portfolio.quickStats || [])];
                              next[idx] = { ...next[idx], value: e.target.value };
                              setPortfolio((prev) => ({ ...prev, quickStats: next }));
                            }}
                            className={INK_INPUT_CLASS}
                          />
                        </div>
                        <div>
                          <label className="block font-mono text-[10px] font-bold text-stone-600 mb-0.5">
                            Tag:
                          </label>
                          <input
                            type="text"
                            value={stat.tag || ""}
                            onChange={(e) => {
                              const next = [...(portfolio.quickStats || [])];
                              next[idx] = { ...next[idx], tag: e.target.value };
                              setPortfolio((prev) => ({ ...prev, quickStats: next }));
                            }}
                            placeholder="PROJECTS"
                            className={INK_INPUT_CLASS}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-mono text-[10px] font-bold text-stone-600 mb-0.5">
                          Label:
                        </label>
                        <input
                          type="text"
                          value={stat.label}
                          onChange={(e) => {
                            const next = [...(portfolio.quickStats || [])];
                            next[idx] = { ...next[idx], label: e.target.value };
                            setPortfolio((prev) => ({ ...prev, quickStats: next }));
                          }}
                          className={INK_INPUT_CLASS}
                        />
                      </div>

                      <div>
                        <label className="block font-mono text-[10px] font-bold text-stone-600 mb-0.5">
                          Sublabel:
                        </label>
                        <input
                          type="text"
                          value={stat.sublabel || ""}
                          onChange={(e) => {
                            const next = [...(portfolio.quickStats || [])];
                            next[idx] = { ...next[idx], sublabel: e.target.value };
                            setPortfolio((prev) => ({ ...prev, quickStats: next }));
                          }}
                          className={INK_INPUT_CLASS}
                        />
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1 font-mono text-[10px] text-stone-500 dark:text-stone-400">
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className="w-3 h-3 rounded-full border border-black/25 dark:border-white/30 shrink-0"
                            style={{ backgroundColor: slot.bg }}
                          />
                          <span>Auto-synced to photo palette · {slot.label}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT: Live About Plaque Preview (5 cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-4 space-y-4">
          <div className="rounded-3xl border-2 border-[var(--border)]/25 dark:border-[var(--divider)] bg-[var(--surface)] shadow-[5px_5px_0_rgba(23,23,23,0.12)] dark:shadow-[5px_5px_0_rgba(0,0,0,0.5)] overflow-hidden">
            <div className="px-4 py-2.5 bg-[var(--background)] border-b border-[var(--divider)] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-violet-500" />
                <span className="font-mono text-[11px] font-black uppercase tracking-wider text-[var(--foreground)]">
                  Live About Preview
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-mono text-[9px] font-black">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>SYNCED</span>
              </span>
            </div>

            <div
              data-preview-canvas="true"
              className={`p-5 space-y-4 transition-colors ${
                previewDark ? "bg-[#0D0E15] text-[#F5F5F4]" : "bg-[#FAF8F3] text-[#171717]"
              }`}
            >
              {/* Zone Badge & Section Title */}
              <div className="space-y-1.5">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-orange-200 text-black border border-black font-mono text-[9px] font-black uppercase">
                  {portfolio.personal?.aboutZoneBadge || "✦ THE MIND BEHIND THE ARCHITECTURE"}
                </span>
                <SketchSectionTitle
                  as="h3"
                  text={portfolio.personal?.aboutHeading || "Behind the Terminal"}
                  accent={(portfolio.personal?.aboutChapterColor || portfolio.personal?.aboutPersonaColor || "#f59e0b").trim()}
                  fallbackAccent="#f59e0b"
                  className="font-hero-heading text-xl font-black uppercase tracking-tight leading-snug"
                />
                <SketchAccentUnderline
                  accent={(portfolio.personal?.aboutChapterColor || portfolio.personal?.aboutPersonaColor || "#f59e0b").trim()}
                  fallbackAccent="#f59e0b"
                  compact
                />
                <p className="font-mono text-[10px] opacity-75">
                  {portfolio.personal?.aboutSubtitle ||
                    "Bridging rigorous computational mathematics with creative software engineering."}
                </p>
              </div>

              {/* Photo Mount Card (True 4:5 Portrait Front / Back Preview) */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 font-mono text-[9.5px]">
                  <span className="uppercase font-black opacity-70">
                    {portfolio.personal?.enableAboutPhotoFlip !== false
                      ? previewFlipped
                        ? "Card Back (Flipped)"
                        : "Card Front (4:5 Portrait)"
                      : "Flip Disabled (Front Only)"}
                  </span>
                  {portfolio.personal?.enableAboutPhotoFlip !== false && (
                    <button
                      type="button"
                      onClick={() => setPreviewFlipped((f) => !f)}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-200 text-black border border-black font-black uppercase cursor-pointer shadow-[1.5px_1.5px_0_#000]"
                    >
                      <RotateCw className="w-2.5 h-2.5" />
                      <span>{previewFlipped ? "Show Front" : "Flip Preview"}</span>
                    </button>
                  )}
                </div>

                <div
                  className={`relative mx-auto w-full max-w-[260px] rounded-2xl border-2 ${
                    portfolio.personal?.enableAboutPhotoFlip !== false && previewFlipped
                      ? previewDark
                        ? "bg-gradient-to-br from-[#161822] via-[#10121a] to-[#0a0b10] text-[#f5f2eb] border-white/85 shadow-[5px_5px_0_#fff] overflow-hidden"
                        : "bg-gradient-to-br from-[#fffdf7] via-[#faf4e8] to-[#f4ecdd] text-stone-900 border-black shadow-[5px_5px_0_#000] overflow-hidden"
                      : previewDark
                      ? "p-3.5 space-y-2.5 bg-[#13141b] border-white shadow-[5px_5px_0_#fff]"
                      : "p-3.5 space-y-2.5 bg-[#fffdfa] border-black shadow-[5px_5px_0_#000]"
                  }`}
                >
                  {/* Signature Yellow Washi Tape */}
                  <div
                    className="absolute -top-2 left-6 w-16 h-3.5 bg-amber-300/85 border border-black/30 -rotate-2 rounded-xs pointer-events-none"
                    aria-hidden="true"
                  />

                  {!(portfolio.personal?.enableAboutPhotoFlip !== false && previewFlipped) ? (
                    <>
                      <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-stone-200 dark:bg-stone-900 border-2 border-black/15 dark:border-white/20 shadow-inner">
                        {photoFormatted ? (
                          <>
                            {(portfolio.personal.aboutPhotoZoom ?? 1) < 1 && (
                              <Image
                                src={photoFormatted}
                                alt=""
                                fill
                                unoptimized
                                aria-hidden="true"
                                className="object-cover scale-115 blur-xl opacity-45 pointer-events-none select-none"
                              />
                            )}
                            <Image
                              key={photoFormatted}
                              src={photoFormatted}
                              alt="About Preview"
                              fill
                              unoptimized
                              sizes="260px"
                              style={getPhotoFramingStyle(
                                portfolio.personal.aboutPhotoZoom,
                                portfolio.personal.aboutPhotoPositionX,
                                portfolio.personal.aboutPhotoPositionY
                              )}
                              onError={() => {
                                setFailedPreviewUrls((prev) =>
                                  prev.includes(photoFormatted) ? prev : [...prev, photoFormatted]
                                );
                              }}
                            />
                          </>
                        ) : (
                          <div className="w-full h-full flex items-center justify-center font-mono text-xs text-stone-500">
                            No About Photo
                          </div>
                        )}

                        {/* Photo Corner Brackets */}
                        <div className="absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 border-white/70 pointer-events-none" />
                        <div className="absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 border-white/70 pointer-events-none" />
                        <div className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 border-white/70 pointer-events-none" />
                        <div className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 border-white/70 pointer-events-none" />
                      </div>

                      <div className="pt-1 border-t-2 border-dashed border-stone-300 dark:border-stone-700/70 space-y-1">
                        <div className="font-signature text-xl font-bold leading-none">
                          {portfolio.personal.name || "Harsh Aryan"}
                        </div>
                        <div className="flex items-center justify-between font-mono text-[9.5px] opacity-70">
                          <span className="inline-flex items-center gap-1 truncate">
                            <MapPin className="w-2.5 h-2.5 text-rose-500 shrink-0" />
                            <span>{portfolio.personal.location || "India"}</span>
                          </span>
                          {portfolio.personal?.enableAboutPhotoFlip !== false && (
                            <span className="shrink-0">↻ Flip</span>
                          )}
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="relative space-y-2.5">
                      <div
                        className="h-1 w-full"
                        style={{ background: previewPalette.gradient }}
                        aria-hidden="true"
                      />
                      <div className="p-3.5 pb-1.5 pt-2 space-y-2.5">
                        <div
                          className="flex items-center justify-between gap-2 pb-2 border-b"
                          style={{ borderColor: hexToRgba(previewPalette.dominant, 0.25) }}
                        >
                          <div className="min-w-0">
                            <span className={`font-signature text-lg font-bold truncate block leading-none ${previewDark ? "text-[#f7f4ec]" : "text-black"}`}>
                              {portfolio.personal.name || "Harsh Aryan"}
                            </span>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded-full font-mono text-[8px] font-black uppercase border ${previewDark ? "bg-white/[0.1] border-white/20 text-white" : "bg-black text-white border-black"}`}
                            style={{ boxShadow: `1.5px 1.5px 0 ${previewPalette.dominant}` }}
                          >
                            Front ↻
                          </span>
                        </div>

                        <div className="relative pl-4 space-y-2.5">
                          {(
                            (portfolio.personal?.showAboutFlipJob !== false ? 1 : 0) +
                            (portfolio.personal?.showAboutFlipEducation !== false ? 1 : 0) +
                            (portfolio.personal?.showAboutFlipExtra !== false ? 1 : 0)
                          ) >= 2 && (
                            <div
                              className="absolute left-[5px] top-2 bottom-2 w-[2px] rounded-full opacity-75"
                              style={{ background: `linear-gradient(180deg, ${previewPalette.dominant}, ${previewPalette.secondary}, ${previewPalette.accent})` }}
                            />
                          )}

                          {portfolio.personal?.showAboutFlipJob !== false && (
                            <div className="relative space-y-1">
                              <span
                                className={`absolute -left-4 top-1 w-2.5 h-2.5 rounded-full border-2 ${previewDark ? "bg-stone-900" : "bg-white"}`}
                                style={{ borderColor: previewPalette.dominant }}
                              />
                              <div
                                className={`p-2 rounded-lg border border-l-3 ${previewDark ? "bg-white/[0.04] border-white/10" : "bg-white/85 border-black/10"} space-y-0.5`}
                                style={{ borderLeftColor: previewPalette.dominant }}
                              >
                                <div className={`flex items-center justify-between font-mono text-[7.5px] font-black uppercase ${previewDark ? "text-stone-200" : "text-stone-800"}`}>
                                  <span>● Current Role</span>
                                  <span>{portfolio.personal.aboutFlipJobPeriod || "Current"}</span>
                                </div>
                                <div className={`font-['Space_Grotesk'] text-[11.5px] font-black uppercase ${previewDark ? "text-white" : "text-black"}`}>
                                  {portfolio.personal.aboutCurrentWork ||
                                    portfolio.personal.role ||
                                    "Teaching Assistant"}{" "}
                                  <span className={`font-mono text-[9px] font-bold ${previewDark ? "text-stone-200" : "text-stone-800"}`}>
                                    @
                                    {portfolio.personal.aboutWorkPlace ||
                                      "IIT Madras"}
                                  </span>
                                </div>
                                {portfolio.personal.aboutFlipJobSummary && (
                                  <p className={`text-[9.5px] leading-snug line-clamp-2 ${previewDark ? "text-stone-300" : "text-stone-700"}`}>
                                    {portfolio.personal.aboutFlipJobSummary}
                                  </p>
                                )}
                              </div>
                            </div>
                          )}

                          {portfolio.personal?.showAboutFlipEducation !== false && (
                            <div className="relative space-y-1">
                              <span
                                className={`absolute -left-4 top-1 w-2.5 h-2.5 rounded-full border-2 ${previewDark ? "bg-stone-900" : "bg-white"}`}
                                style={{ borderColor: previewPalette.secondary }}
                              />
                              <div
                                className={`p-2 rounded-lg border border-l-3 ${previewDark ? "bg-white/[0.04] border-white/10" : "bg-white/85 border-black/10"} space-y-0.5`}
                                style={{ borderLeftColor: previewPalette.secondary }}
                              >
                                <div className={`flex items-center justify-between font-mono text-[7.5px] font-black uppercase ${previewDark ? "text-stone-200" : "text-stone-800"}`}>
                                  <span>🎓 Education</span>
                                  <span>
                                    {portfolio.personal.aboutFlipEduPeriod ||
                                      portfolio.personal.aboutFlipEduStatus ||
                                      "2024 - 2028"}
                                  </span>
                                </div>
                                <div className={`font-['Space_Grotesk'] text-[11.5px] font-black uppercase ${previewDark ? "text-white" : "text-black"}`}>
                                  {portfolio.personal.aboutFlipEduDegree ||
                                    portfolio.personal.aboutEducationDegree ||
                                    portfolio.personal.degree ||
                                    "Data Science"}{" "}
                                  <span className={`font-mono text-[9px] font-bold ${previewDark ? "text-stone-200" : "text-stone-800"}`}>
                                    @
                                    {portfolio.personal.aboutFlipEduCollege ||
                                      portfolio.personal.aboutEducationCollege ||
                                      portfolio.personal.college ||
                                      "IIT Madras"}
                                  </span>
                                </div>
                                {portfolio.personal.aboutFlipEduSummary && (
                                  <p className={`text-[9.5px] leading-snug line-clamp-2 ${previewDark ? "text-stone-300" : "text-stone-700"}`}>
                                    {portfolio.personal.aboutFlipEduSummary}
                                  </p>
                                )}
                              </div>
                            </div>
                          )}

                          {portfolio.personal?.showAboutFlipExtra !== false && (() => {
                            const extraLabel = (portfolio.personal.aboutFlipExtraLabel !== undefined ? portfolio.personal.aboutFlipExtraLabel : "Current Focus").trim();
                            const extraBadge = (portfolio.personal.aboutFlipExtraBadge !== undefined ? portfolio.personal.aboutFlipExtraBadge : "Active").trim();
                            const extraTitle = (portfolio.personal.aboutFlipExtraTitle !== undefined ? portfolio.personal.aboutFlipExtraTitle : "AI Systems & Scientific ML").trim();
                            const extraSummary = (portfolio.personal.aboutFlipExtraSummary || "").trim();
                            const extraTags = (portfolio.personal.aboutFlipExtraTags !== undefined ? portfolio.personal.aboutFlipExtraTags : "Python, PyTorch, ML, SQL")
                              .split(",")
                              .map((t) => t.trim())
                              .filter(Boolean)
                              .slice(0, 6);
                            if (!extraTitle && !extraSummary && extraTags.length === 0) return null;

                            return (
                              <div className="relative space-y-1">
                                <span
                                  className={`absolute -left-4 top-1 w-2.5 h-2.5 rounded-full border-2 ${previewDark ? "bg-stone-900" : "bg-white"}`}
                                  style={{ borderColor: previewPalette.accent }}
                                />
                                <div
                                  className={`p-2 rounded-lg border border-l-3 ${previewDark ? "bg-white/[0.04] border-white/10" : "bg-white/85 border-black/10"} space-y-1`}
                                  style={{ borderLeftColor: previewPalette.accent }}
                                >
                                  <div className={`flex items-center justify-between font-mono text-[7.5px] font-black uppercase ${previewDark ? "text-stone-200" : "text-stone-800"}`}>
                                    <span>✦ {extraLabel || "Highlights"}</span>
                                    {extraBadge && <span>{extraBadge}</span>}
                                  </div>
                                  {extraTitle && (
                                    <div className={`font-['Space_Grotesk'] text-[11px] font-black uppercase ${previewDark ? "text-white" : "text-black"}`}>
                                      {extraTitle}
                                    </div>
                                  )}
                                  {extraSummary && (
                                    <p className={`text-[9px] leading-snug line-clamp-2 ${previewDark ? "text-stone-300" : "text-stone-700"}`}>
                                      {extraSummary}
                                    </p>
                                  )}
                                  {extraTags.length > 0 && (
                                    <div className="flex flex-wrap gap-1 pt-0.5">
                                      {extraTags.map((tag) => (
                                        <span
                                          key={tag}
                                          className={`px-1.5 py-0.2 rounded border font-mono text-[7.5px] font-bold ${previewDark ? "text-stone-200" : "text-stone-900"}`}
                                          style={{
                                            backgroundColor: hexToRgba(previewPalette.accent, 0.14),
                                            borderColor: hexToRgba(previewPalette.accent, 0.4),
                                          }}
                                        >
                                          {tag}
                                        </span>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })()}

                          {portfolio.personal?.showAboutFlipJob === false &&
                            portfolio.personal?.showAboutFlipEducation === false &&
                            portfolio.personal?.showAboutFlipExtra === false && (
                              <div
                                className="p-3 rounded-xl border text-center font-mono text-[9.5px] space-y-1.5"
                                style={{
                                  borderColor: hexToRgba(previewPalette.dominant, 0.45),
                                  background: `linear-gradient(135deg, ${hexToRgba(previewPalette.dominant, 0.14)} 0%, ${hexToRgba(previewPalette.secondary, 0.1)} 100%)`,
                                }}
                              >
                                <span className="inline-block text-xs" style={{ color: previewPalette.dominant }}>✦</span>
                                <p className="font-bold opacity-90">
                                  &ldquo;{portfolio.personal.headline || "Both Job & Education sections are hidden."}&rdquo;
                                </p>
                              </div>
                            )}
                        </div>
                      </div>

                      {/* Ticket Seam + Stub */}
                      <div>
                        <div className="flex items-center">
                          <span className={`w-2.5 h-4 -ml-[2px] rounded-r-full border-y-2 border-r-2 ${previewDark ? "bg-[#09090f] border-white/85" : "bg-[#faf8f3] border-black"}`} />
                          <div className="flex-1 border-t-2 border-dashed mx-1" style={{ borderColor: hexToRgba(previewPalette.dominant, 0.35) }} />
                          <span className={`w-2.5 h-4 -mr-[2px] rounded-l-full border-y-2 border-l-2 ${previewDark ? "bg-[#09090f] border-white/85" : "bg-[#faf8f3] border-black"}`} />
                        </div>

                        {portfolio.personal?.showAboutFlipSocials !== false && (
                          <div
                            className="px-3.5 py-2 flex flex-wrap items-center justify-between gap-1.5 font-mono text-[8.5px]"
                            style={{
                              background: `linear-gradient(135deg, ${hexToRgba(previewPalette.dominant, 0.14)} 0%, ${hexToRgba(previewPalette.secondary, 0.11)} 100%)`,
                            }}
                          >
                            <span className={`font-bold ${previewDark ? "text-stone-100" : "text-stone-900"}`}>
                              connect <span style={{ color: previewPalette.dominant }}>✦</span>
                            </span>
                            <div className="flex flex-wrap gap-1">
                              {resolveVisibleSocialLinks(
                                portfolio.socialLinks,
                                portfolio.personal?.email
                              ).map((item) => (
                                <span
                                  key={item.id}
                                  title={item.label}
                                  className={`w-5 h-5 rounded-full border inline-flex items-center justify-center ${
                                    previewDark
                                      ? "bg-white/[0.08] border-white/20 text-stone-200"
                                      : "bg-white border-black text-black"
                                  }`}
                                >
                                  <SocialPlatformIcon platform={item.platform} className="w-2.5 h-2.5" />
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
