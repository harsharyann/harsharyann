"use client";

import React, { useState, useRef } from "react";
import {
  Monitor,
  Smartphone,
  Image as ImageIcon,
  Upload,
  Sparkles,
  Smile,
  Calendar,
  Sun,
  Moon,
  Type,
  Eye,
  EyeOff,
  Plus,
  X,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  Cpu,
  FileText,
} from "lucide-react";
import {
  BaseTabProps,
  PhotoFramingControls,
  ColorPickerField,
  LiveCoverViewport,
  normalizeHexForPicker,
  INK_CARD_CLASS,
  INK_INPUT_CLASS,
  INK_BUTTON_SECONDARY,
} from "../shared";
import { compressImageFile } from "@/lib/imageCompressor";
import { DailyThought, DEFAULT_DAILY_THOUGHTS, resolveDailyThoughtColor } from "@/data/portfolioData";
import {
  COVER_SKILL_COLORS,
  DEFAULT_COVER_SKILLS,
  MIN_COVER_SKILLS,
  resolveCoverSkillChips,
  resolveCoverSkillColor,
  resolveValidResumeUrl,
  type CoverSkillColorId,
} from "@/lib/coverSkills";
import { usePortfolio } from "@/context/PortfolioContext";
import { DoodleCrewCover } from "@/components/DoodleCrewCover";
import { MobileDoodleCover } from "@/components/MobileDoodleCover";

export function DesktopCoverStudioTab({
  portfolio,
  setPortfolio,
  saveInstantly,
  onNavigateTab,
  defaultDevice = "desktop",
}: BaseTabProps & { defaultDevice?: "desktop" | "mobile" }) {
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [previewDark, setPreviewDark] = useState(false);
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">(defaultDevice);
  const [previewDayIndex, setPreviewDayIndex] = useState<number | null>(null);
  const [newCoverSkillLabel, setNewCoverSkillLabel] = useState("");
  const [newCoverSkillColor, setNewCoverSkillColor] = useState<CoverSkillColorId>("amber");
  const coverFileInputRef = useRef<HTMLInputElement>(null);
  const { verifiedLocalResumeUrl } = usePortfolio();

  const coverSkillChips = resolveCoverSkillChips(portfolio.personal.coverSkills);
  const canRemoveCoverSkill = coverSkillChips.length > MIN_COVER_SKILLS;
  const showCoverSkills = portfolio.personal.showCoverSkills !== false;
  const activeResumeUrl = resolveValidResumeUrl(
    portfolio.personal.resumeUrl,
    verifiedLocalResumeUrl
  );

  const handleAddCoverSkill = () => {
    const label = newCoverSkillLabel.trim();
    if (!label) return;
    if (coverSkillChips.some((c) => c.label.toLowerCase() === label.toLowerCase())) {
      setNewCoverSkillLabel("");
      return;
    }
    const slug =
      label
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "item";
    const existingIds = new Set(coverSkillChips.map((c) => c.id));
    let chipId = `cover-skill-${slug}`;
    let suffix = 2;
    while (existingIds.has(chipId)) {
      chipId = `cover-skill-${slug}-${suffix}`;
      suffix += 1;
    }
    const nextChips = [
      ...coverSkillChips,
      {
        id: chipId,
        label,
        color: newCoverSkillColor,
      },
    ];
    const updated = {
      ...portfolio,
      personal: {
        ...portfolio.personal,
        coverSkills: nextChips,
      },
    };
    setPortfolio(updated);
    setNewCoverSkillLabel("");
    // Cycle to next color so consecutive additions look naturally varied
    const curIdx = COVER_SKILL_COLORS.findIndex((c) => c.id === newCoverSkillColor);
    const nextColor = COVER_SKILL_COLORS[(curIdx + 1) % COVER_SKILL_COLORS.length].id;
    setNewCoverSkillColor(nextColor);
    void saveInstantly(updated, `Added "${label}" chip to cover!`);
  };

  const handleRemoveCoverSkill = (chipId: string, chipLabel: string) => {
    if (coverSkillChips.length <= MIN_COVER_SKILLS) return;
    const nextChips = coverSkillChips.filter((c) => c.id !== chipId);
    const updated = {
      ...portfolio,
      personal: {
        ...portfolio.personal,
        coverSkills: nextChips,
      },
    };
    setPortfolio(updated);
    void saveInstantly(updated, `Removed "${chipLabel}" from cover.`);
  };

  const handleCycleCoverSkillColor = (chipId: string) => {
    const nextChips = coverSkillChips.map((chip) => {
      if (chip.id !== chipId) return chip;
      const idx = COVER_SKILL_COLORS.findIndex((c) => c.id === chip.color);
      const nextColor = COVER_SKILL_COLORS[(idx + 1) % COVER_SKILL_COLORS.length].id;
      return { ...chip, color: nextColor };
    });
    const updated = {
      ...portfolio,
      personal: {
        ...portfolio.personal,
        coverSkills: nextChips,
      },
    };
    setPortfolio(updated);
    void saveInstantly(updated, "Updated cover skill chip color.");
  };

  const handleMoveCoverSkill = (index: number, direction: "left" | "right") => {
    const targetIdx = direction === "left" ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= coverSkillChips.length) return;
    const nextChips = [...coverSkillChips];
    const [moved] = nextChips.splice(index, 1);
    nextChips.splice(targetIdx, 0, moved);
    const updated = {
      ...portfolio,
      personal: {
        ...portfolio.personal,
        coverSkills: nextChips,
      },
    };
    setPortfolio(updated);
    void saveInstantly(updated, "Reordered cover skill chips.");
  };

  const handleResetCoverSkills = () => {
    const updated = {
      ...portfolio,
      personal: {
        ...portfolio.personal,
        showCoverSkills: true,
        coverSkills: DEFAULT_COVER_SKILLS,
      },
    };
    setPortfolio(updated);
    void saveInstantly(updated, "Restored default cover skill chips.");
  };

  const sharedCoverPhotoUrl =
    portfolio.personal.coverPhotoUrl ||
    portfolio.personal.desktopPhotoUrl ||
    portfolio.personal.mobilePhotoUrl ||
    "";

  const sharedZoom =
    portfolio.personal.coverPhotoZoom ??
    portfolio.personal.desktopPhotoZoom ??
    portfolio.personal.mobilePhotoZoom ??
    1;
  const sharedPosX =
    portfolio.personal.coverPhotoPositionX ??
    portfolio.personal.desktopPhotoPositionX ??
    portfolio.personal.mobilePhotoPositionX ??
    50;
  const sharedPosY =
    portfolio.personal.coverPhotoPositionY ??
    portfolio.personal.desktopPhotoPositionY ??
    portfolio.personal.mobilePhotoPositionY ??
    20;

  const handleCoverPhotoUpload = async (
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
          coverPhotoUrl: compressedDataUrl,
          desktopPhotoUrl: compressedDataUrl,
          mobilePhotoUrl: compressedDataUrl,
        },
      };
      setPortfolio(updated);
      await saveInstantly(updated, "Shared cover photo updated for Laptop & Phone!");
    } catch (err) {
      console.error(err);
      alert("Failed to upload cover photo.");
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
                  1. Cover Hero Identity &amp; Headline
                </h3>
              </div>
              <span className="font-mono text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-indigo-100 border border-slate-900/30 text-indigo-900">
                Laptop + Phone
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
                  value={portfolio.personal.desktopPhotoTag ?? ""}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, desktopPhotoTag: e.target.value },
                    }))
                  }
                  placeholder="Optional tag (leave blank to hide)"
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

          {/* 2. Unified Cover Photo & Framing (Laptop + Phone Synced) */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex items-center justify-between pb-3 border-b-2 border-slate-900/10">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-indigo-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-slate-900">
                  2. Shared Cover Photo &amp; Focal Crop
                </h3>
              </div>
              <span className="font-mono text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-emerald-100 border border-slate-900/20 text-emerald-900">
                Synced: Laptop + Phone
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block font-mono text-[11px] font-bold text-stone-700">
                    Cover Photo URL or Google Drive Link:
                  </label>
                  {Boolean(sharedCoverPhotoUrl) && (
                    <button
                      type="button"
                      onClick={() =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: {
                            ...prev.personal,
                            coverPhotoUrl: "",
                            desktopPhotoUrl: "",
                            mobilePhotoUrl: "",
                          },
                        }))
                      }
                      className="font-mono text-[10px] font-bold text-rose-600 hover:underline cursor-pointer"
                    >
                      Clear Photo
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={sharedCoverPhotoUrl.startsWith("data:") ? "" : sharedCoverPhotoUrl}
                  onChange={(e) => {
                    const nextUrl = e.target.value;
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: {
                        ...prev.personal,
                        coverPhotoUrl: nextUrl,
                        desktopPhotoUrl: nextUrl,
                        mobilePhotoUrl: nextUrl,
                      },
                    }));
                  }}
                  placeholder={
                    sharedCoverPhotoUrl.startsWith("data:")
                      ? "Uploaded photo active (paste URL to replace)"
                      : "https://drive.google.com/file/d/..."
                  }
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Or Upload One Photo for Both Covers:
                </label>
                <input
                  type="file"
                  ref={coverFileInputRef}
                  accept="image/*"
                  onChange={handleCoverPhotoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => coverFileInputRef.current?.click()}
                  disabled={isUploadingPhoto}
                  className={`${INK_BUTTON_SECONDARY} w-full justify-center`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{isUploadingPhoto ? "Compressing..." : "Upload Cover Photo"}</span>
                </button>
              </div>
            </div>

            <PhotoFramingControls
              label="Shared Portrait Zoom & Focal Alignment (Laptop + Phone)"
              zoom={sharedZoom}
              positionX={sharedPosX}
              positionY={sharedPosY}
              onChange={(updates) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: {
                    ...prev.personal,
                    ...(updates.zoom !== undefined && {
                      coverPhotoZoom: updates.zoom,
                      desktopPhotoZoom: updates.zoom,
                      mobilePhotoZoom: updates.zoom,
                    }),
                    ...(updates.positionX !== undefined && {
                      coverPhotoPositionX: updates.positionX,
                      desktopPhotoPositionX: updates.positionX,
                      mobilePhotoPositionX: updates.positionX,
                    }),
                    ...(updates.positionY !== undefined && {
                      coverPhotoPositionY: updates.positionY,
                      desktopPhotoPositionY: updates.positionY,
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
                    coverPhotoZoom: 1,
                    coverPhotoPositionX: 50,
                    coverPhotoPositionY: 20,
                    desktopPhotoZoom: 1,
                    desktopPhotoPositionX: 50,
                    desktopPhotoPositionY: 20,
                    mobilePhotoZoom: 1,
                    mobilePhotoPositionX: 50,
                    mobilePhotoPositionY: 20,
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
                  setPortfolio((prev) => {
                    const nextVisible = prev.personal.showDesktopCurrentRole === false;
                    return {
                      ...prev,
                      personal: {
                        ...prev.personal,
                        showDesktopCurrentRole: nextVisible,
                        showMobileCurrentRole: nextVisible,
                      },
                    };
                  })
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

          {/* 3b. Cover Technical Highlights (Playful Bottom Doodle Strip — Min 8, Unlimited Max, Hide/Unhide) */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-slate-900/10">
              <div className="flex flex-wrap items-center gap-2">
                <Cpu className="w-4 h-4 text-indigo-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-slate-900">
                  4. Bottom Doodle Skill Strip
                </h3>
                <span className="font-mono text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-indigo-100 border border-indigo-300 text-indigo-900">
                  {coverSkillChips.length} chips · min {MIN_COVER_SKILLS} · max ∞
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetCoverSkills}
                  className="px-2.5 py-1 rounded-full font-mono text-[10px] font-bold border border-slate-900/20 bg-white hover:bg-slate-100 text-slate-700 flex items-center gap-1 cursor-pointer transition-colors"
                  title="Restore default 8 chips"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextShow = !showCoverSkills;
                    const updated = {
                      ...portfolio,
                      personal: {
                        ...portfolio.personal,
                        showCoverSkills: nextShow,
                      },
                    };
                    setPortfolio(updated);
                    void saveInstantly(
                      updated,
                      nextShow
                        ? "Bottom doodle skill strip is now visible."
                        : "Bottom doodle skill strip is now hidden."
                    );
                  }}
                  aria-pressed={showCoverSkills}
                  className={`px-3 py-1 rounded-full font-mono text-[10px] font-black uppercase border-2 border-black flex items-center gap-1.5 cursor-pointer transition-all ${
                    showCoverSkills
                      ? "bg-emerald-300 text-black shadow-[2px_2px_0_#000]"
                      : "bg-stone-200 text-stone-700 shadow-[2px_2px_0_#000]"
                  }`}
                >
                  {showCoverSkills ? (
                    <>
                      <Eye className="w-3 h-3" />
                      <span>Visible · Hide</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3 h-3" />
                      <span>Hidden · Unhide</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <p className="font-mono text-[11px] text-stone-600 leading-relaxed">
              Playful animated strip anchored at the bottom of both Laptop &amp; Phone covers where doodles perch and play with your skill chips. Minimum <strong>{MIN_COVER_SKILLS}</strong> chips required — add as many as you like (no max limit). Click any color dot to change its accent.
            </p>

            {!showCoverSkills && (
              <div className="px-3 py-2 rounded-xl border border-dashed border-stone-400 bg-stone-100 font-mono text-[11px] text-stone-700">
                Currently <strong>hidden</strong> on the live cover page. Click <strong>Hidden · Unhide</strong> above anytime to show it again.
              </div>
            )}

            {!canRemoveCoverSkill && (
              <div className="px-3 py-2 rounded-xl border border-amber-300 bg-amber-50 font-mono text-[10.5px] text-amber-900">
                Minimum <strong>{MIN_COVER_SKILLS}</strong> chips active — add another chip first if you want to remove an existing one.
              </div>
            )}

            {/* Current Chips */}
            <div className="flex flex-wrap gap-2">
              {coverSkillChips.map((chip, idx) => {
                const token = resolveCoverSkillColor(chip.color, idx);
                return (
                  <div
                    key={chip.id}
                    className={`inline-flex items-center gap-1.5 pl-2 pr-1.5 py-1 rounded-lg border-[1.5px] font-mono text-xs font-bold ${token.chipClass}`}
                  >
                    <button
                      type="button"
                      onClick={() => handleCycleCoverSkillColor(chip.id)}
                      className="w-3.5 h-3.5 rounded-full border border-black/40 cursor-pointer shrink-0 hover:scale-110 transition-transform"
                      style={{ backgroundColor: token.swatch }}
                      title={`Change color (currently ${token.name})`}
                      aria-label={`Change color for ${chip.label}`}
                    />
                    <span>{chip.label}</span>
                    <div className="inline-flex items-center ml-0.5 border-l border-black/15 pl-1 gap-0.5">
                      <button
                        type="button"
                        onClick={() => handleMoveCoverSkill(idx, "left")}
                        disabled={idx === 0}
                        className="p-0.5 rounded hover:bg-black/10 disabled:opacity-25 cursor-pointer disabled:cursor-not-allowed"
                        title="Move left"
                        aria-label={`Move ${chip.label} left`}
                      >
                        <ArrowLeft className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveCoverSkill(idx, "right")}
                        disabled={idx === coverSkillChips.length - 1}
                        className="p-0.5 rounded hover:bg-black/10 disabled:opacity-25 cursor-pointer disabled:cursor-not-allowed"
                        title="Move right"
                        aria-label={`Move ${chip.label} right`}
                      >
                        <ArrowRight className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveCoverSkill(chip.id, chip.label)}
                        disabled={!canRemoveCoverSkill}
                        className="p-0.5 rounded hover:bg-rose-500/25 disabled:opacity-25 disabled:cursor-not-allowed text-current cursor-pointer"
                        title={
                          canRemoveCoverSkill
                            ? `Remove "${chip.label}"`
                            : `Minimum ${MIN_COVER_SKILLS} chips required`
                        }
                        aria-label={`Remove ${chip.label}`}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Add New Chip Row */}
            <div className="pt-2 border-t border-slate-200/80 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={newCoverSkillLabel}
                  onChange={(e) => setNewCoverSkillLabel(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddCoverSkill();
                    }
                  }}
                  placeholder="Add skill chip (e.g. PyTorch, Excel, FastAPI)..."
                  className={`${INK_INPUT_CLASS} flex-1 min-w-[200px]`}
                  aria-label="New cover skill chip label"
                />
                <button
                  type="button"
                  onClick={handleAddCoverSkill}
                  disabled={!newCoverSkillLabel.trim()}
                  className="px-3.5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-45 text-white font-mono text-xs font-black border-2 border-black shadow-[2px_2px_0_#000] cursor-pointer inline-flex items-center gap-1.5 shrink-0"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[3]" />
                  <span>Add Chip</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[10px] font-bold uppercase text-stone-500 mr-1">
                  Color:
                </span>
                {COVER_SKILL_COLORS.map((col) => {
                  const selected = newCoverSkillColor === col.id;
                  return (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => setNewCoverSkillColor(col.id)}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-mono text-[10px] font-bold cursor-pointer transition-all ${
                        selected
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-700 border-slate-300 hover:border-slate-500"
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-black/20"
                        style={{ backgroundColor: col.swatch }}
                      />
                      <span>{col.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 5. Daily Spark 7-Day Thoughts */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex items-center justify-between pb-3 border-b-2 border-slate-900/10">
              <div className="flex items-center gap-2">
                <Smile className="w-4 h-4 text-indigo-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-slate-900">
                  5. Desktop Daily Spark (7-Day Rotating Thoughts)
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

          {/* 6. Desktop Action Pills, CTA Button & Top Links */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-slate-900/10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-slate-900">
                  6. Action Buttons &amp; Enter Portfolio CTA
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

            {/* Live Résumé Button Status Notice */}
            <div
              className={`flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl border font-mono text-[11px] ${
                activeResumeUrl
                  ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                  : "bg-amber-50 border-amber-300 text-amber-900"
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">
                  {activeResumeUrl
                    ? `View Résumé button is ACTIVE (${activeResumeUrl})`
                    : `View Résumé button is hidden — "${(portfolio.personal.resumeUrl || "").trim() || "empty"}" is not found or not an external URL.`}
                </span>
              </div>
              {onNavigateTab && (
                <button
                  type="button"
                  onClick={() => onNavigateTab("contact")}
                  className="font-black underline cursor-pointer shrink-0"
                >
                  Edit Résumé Link →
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

        {/* RIGHT: Live 1:1 Cover Simulator (Laptop & Phone Switcher) */}
        <div className="lg:col-span-5 lg:sticky lg:top-4 space-y-4">
          <div className="rounded-3xl bg-[#18181b] border-2 border-slate-900 shadow-[6px_6px_0_#0f172a] overflow-hidden text-white">
            {/* Simulator Chrome Bar */}
            <div className="px-3.5 py-2.5 bg-[#09090b] border-b border-white/10 flex items-center justify-between gap-2 flex-wrap">
              <div className="inline-flex items-center p-0.5 rounded-full bg-white/10 border border-white/10">
                <button
                  type="button"
                  onClick={() => setPreviewDevice("desktop")}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-[10px] font-bold transition-colors cursor-pointer ${
                    previewDevice === "desktop"
                      ? "bg-white text-black"
                      : "text-stone-300 hover:text-white"
                  }`}
                >
                  <Monitor className="w-3 h-3" />
                  <span>Laptop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDevice("mobile")}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-[10px] font-bold transition-colors cursor-pointer ${
                    previewDevice === "mobile"
                      ? "bg-white text-black"
                      : "text-stone-300 hover:text-white"
                  }`}
                >
                  <Smartphone className="w-3 h-3" />
                  <span>Phone</span>
                </button>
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

            {previewDevice === "desktop" ? (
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
            ) : (
              <div className="py-5 px-4 flex items-center justify-center bg-[#121318]">
                <div className="w-[295px] rounded-[34px] border-[5px] border-stone-700 bg-black p-1.5 shadow-2xl">
                  <div className="w-full aspect-[390/760] rounded-[26px] overflow-hidden">
                    <LiveCoverViewport virtualWidth={390} virtualHeight={760}>
                      <MobileDoodleCover
                        isPreview
                        previewData={portfolio}
                        previewDark={previewDark}
                        onTogglePreviewDark={() => setPreviewDark((p) => !p)}
                      />
                    </LiveCoverViewport>
                  </div>
                </div>
              </div>
            )}
          </div>
          <p className="font-mono text-[10.5px] text-slate-500 text-center">
            Unified Laptop &amp; Phone mirror — one photo &amp; matching layout synced across both.
          </p>
        </div>
      </div>
    </div>
  );
}
