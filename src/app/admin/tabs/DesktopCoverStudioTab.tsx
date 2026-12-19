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
  Type,
  Eye,
  EyeOff,
  Plus,
  X,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  Cpu,
  Save,
  SlidersHorizontal,
  GraduationCap,
  Briefcase,
  Rocket,
  FlaskConical,
} from "lucide-react";
import {
  BaseTabProps,
  AdminSectionBanner,
  PhotoFramingControls,
  ColorPickerField,
  LiveCoverViewport,
  normalizeHexForPicker,
  INK_CARD_CLASS,
  INK_INPUT_CLASS,
  INK_BUTTON_SECONDARY,
} from "../shared";
import { compressImageFile } from "@/lib/imageCompressor";
import { processLabIconFile } from "@/lib/processLabIcon";
import { DailyThought, DEFAULT_DAILY_THOUGHTS, resolveDailyThoughtColor } from "@/data/portfolioData";
import {
  COVER_SKILL_COLORS,
  DEFAULT_COVER_SKILLS,
  LAB_ILLUSTRATION_OPTIONS,
  MIN_COVER_SKILLS,
  inferLabIllustration,
  resolveCoverSkillChips,
  resolveCoverSkillColor,
  type CoverSkillColorId,
  type LabIllustrationKind,
} from "@/lib/coverSkills";
import { usePhotoPalette } from "@/lib/colorExtractor";
import {
  COVER_BADGE_TYPES,
  COVER_NAME_FONTS,
  resolveCoverBadgeType,
} from "@/components/CoverIdentityBlocks";
import { DoodleCrewCover } from "@/components/DoodleCrewCover";
import { MobileDoodleCover } from "@/components/MobileDoodleCover";
import { useTheme } from "@/components/ThemeProvider";

export function DesktopCoverStudioTab({
  portfolio,
  setPortfolio,
  saveInstantly,
  onNavigateTab,
  defaultDevice = "desktop",
}: BaseTabProps & { defaultDevice?: "desktop" | "mobile" }) {
  const { theme } = useTheme();
  const previewDark = theme === "dark";
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">(defaultDevice);
  const [previewDayIndex, setPreviewDayIndex] = useState<number | null>(null);
  const [mobilePane, setMobilePane] = useState<"edit" | "preview">("edit");
  const [newCoverSkillLabel, setNewCoverSkillLabel] = useState("");
  const [newCoverSkillColor, setNewCoverSkillColor] = useState<CoverSkillColorId>("yellow");
  const [newCoverSkillIllustration, setNewCoverSkillIllustration] = useState<string>("auto");
  const [newCoverSkillDescription, setNewCoverSkillDescription] = useState("");
  const [newCoverSkillIconUrl, setNewCoverSkillIconUrl] = useState<string | null>(null);
  const [newCoverSkillIconStyle, setNewCoverSkillIconStyle] = useState<"thematic" | "original">("thematic");
  const [newCoverSkillIconIsDark, setNewCoverSkillIconIsDark] = useState<boolean>(false);
  const [labIconStatus, setLabIconStatus] = useState<string | null>(null);
  const [isProcessingLabIcon, setIsProcessingLabIcon] = useState(false);
  const [editingLabSkillId, setEditingLabSkillId] = useState<string | null>(null);
  const coverFileInputRef = useRef<HTMLInputElement>(null);
  const editLabIconInputRef = useRef<HTMLInputElement>(null);
  const newLabIconInputRef = useRef<HTMLInputElement>(null);

  const coverSkillChips = resolveCoverSkillChips(portfolio.personal.coverSkills);
  const canRemoveCoverSkill = coverSkillChips.length > MIN_COVER_SKILLS;
  const showCoverSkills = portfolio.personal.showCoverSkills !== false;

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
        illustration:
          newCoverSkillIllustration === "auto"
            ? inferLabIllustration(label)
            : (newCoverSkillIllustration as LabIllustrationKind),
        description: newCoverSkillDescription.trim() || undefined,
        ...(newCoverSkillIconUrl
          ? {
              customIconUrl: newCoverSkillIconUrl,
              customIconStyle: newCoverSkillIconStyle,
              customIconIsDark: newCoverSkillIconIsDark,
            }
          : {}),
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
    setNewCoverSkillDescription("");
    setNewCoverSkillIllustration("auto");
    setNewCoverSkillIconUrl(null);
    setNewCoverSkillIconStyle("thematic");
    setNewCoverSkillIconIsDark(false);
    setLabIconStatus(null);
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

  const handleUpdateCoverSkill = (
    chipId: string,
    patch: Partial<{
      label: string;
      illustration: string;
      description: string;
      color: string;
      customIconUrl: string | undefined;
      customIconStyle: "thematic" | "original";
      customIconIsDark: boolean | undefined;
    }>
  ) => {
    const nextChips = coverSkillChips.map((chip) =>
      chip.id === chipId ? { ...chip, ...patch } : chip
    );
    const updated = {
      ...portfolio,
      personal: {
        ...portfolio.personal,
        coverSkills: nextChips,
      },
    };
    setPortfolio(updated);
  };

  const handleLabIconUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    targetChipId: string | null
  ) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setIsProcessingLabIcon(true);
    setLabIconStatus(null);
    try {
      const processed = await processLabIconFile(file);
      const statusMsg = processed.wasBackgroundRemoved
        ? `${processed.kind === "svg" ? "SVG" : "Image"} cleaned — background made transparent!`
        : `${processed.kind === "svg" ? "SVG" : "Image"} ready & themed!`;
      if (targetChipId) {
        const nextChips = coverSkillChips.map((chip) =>
          chip.id === targetChipId
            ? {
                ...chip,
                customIconUrl: processed.dataUrl,
                customIconStyle: chip.customIconStyle || "thematic",
                customIconIsDark: processed.isDarkArt,
              }
            : chip
        );
        const updated = {
          ...portfolio,
          personal: {
            ...portfolio.personal,
            coverSkills: nextChips,
          },
        };
        setPortfolio(updated);
        setLabIconStatus(statusMsg);
        void saveInstantly(updated, statusMsg);
      } else {
        setNewCoverSkillIconUrl(processed.dataUrl);
        setNewCoverSkillIconIsDark(processed.isDarkArt);
        setLabIconStatus(statusMsg);
      }
    } catch (err) {
      setLabIconStatus(
        err instanceof Error ? err.message : "Failed to process icon file."
      );
    } finally {
      setIsProcessingLabIcon(false);
    }
  };

  const handleResetCoverSkills = () => {
    const updated = {
      ...portfolio,
      personal: {
        ...portfolio.personal,
        showCoverSkills: true,
        coverLabTitle: "The Curious Lab",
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
  const adaptivePalette = usePhotoPalette(sharedCoverPhotoUrl || undefined);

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

  const jumpToSection = (sectionId: string) => {
    setMobilePane("edit");
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const handleSaveCover = () => {
    void saveInstantly(portfolio, "Cover settings saved for Laptop & Phone!");
  };

  return (
    <div className="space-y-5">
      <AdminSectionBanner
        chapter="STAGE"
        title="Cover Studio"
        subtitle="Edit your Polaroid portrait, hero name, status badge, Curious Lab marquee, and daily spark for both laptop and phone."
        accentHex="#6366f1"
        icon={<Monitor className="w-5 h-5" />}
      >
        <span className="px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[var(--divider)] font-mono text-[10px] font-bold text-[var(--muted-foreground)]">
          {coverSkillChips.length} Lab Skills
        </span>
        <span className="px-2.5 py-1 rounded-lg bg-[#10b981]/14 border border-[#10b981]/35 font-mono text-[10px] font-black text-[#047857] dark:text-[#6ee7b7]">
          Laptop &amp; Phone Synced
        </span>
      </AdminSectionBanner>

      {/* ── COVER STUDIO COMMAND BAR (Quick Jump + Mobile Edit/Preview Switch + Save) ── */}
      <div className="sticky top-[57px] md:top-[53px] z-20 rounded-2xl bg-[var(--surface)]/95 backdrop-blur-md border-[1.5px] border-[var(--border)]/20 dark:border-[var(--divider)] shadow-[2px_2px_0_rgba(23,23,23,0.08)] px-3 py-2 flex flex-wrap items-center justify-between gap-2.5">
        {/* Mobile Edit / Live Preview Switcher */}
        <div className="flex lg:hidden items-center p-0.5 rounded-full bg-slate-900/6 dark:bg-white/10 border border-slate-900/10 dark:border-white/10 shrink-0">
          <button
            type="button"
            onClick={() => setMobilePane("edit")}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10.5px] font-bold cursor-pointer transition-colors ${
              mobilePane === "edit"
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                : "text-slate-600 dark:text-slate-300"
            }`}
          >
            <SlidersHorizontal className="w-3 h-3" />
            <span>Edit</span>
          </button>
          <button
            type="button"
            onClick={() => setMobilePane("preview")}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10.5px] font-bold cursor-pointer transition-colors ${
              mobilePane === "preview"
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                : "text-slate-600 dark:text-slate-300"
            }`}
          >
            <Eye className="w-3 h-3" />
            <span>Preview</span>
          </button>
        </div>

        {/* Section Quick-Jump Chips (Desktop & Scrollable on Phone) */}
        <div className="hidden sm:flex items-center gap-1 overflow-x-auto max-w-full">
          {[
            { id: "cs-identity", label: "Identity" },
            { id: "cs-photo", label: "Photo" },
            { id: "cs-badge", label: "Badge" },
            { id: "cs-lab", label: "Lab" },
            { id: "cs-spark", label: "Spark" },
            { id: "cs-buttons", label: "Buttons" },
          ].map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => jumpToSection(sec.id)}
              className="px-2.5 py-1 rounded-full font-mono text-[10px] font-bold text-slate-700 dark:text-slate-200 hover:bg-indigo-100 hover:text-indigo-900 dark:hover:bg-white/15 border border-transparent hover:border-indigo-300/60 dark:hover:border-white/20 cursor-pointer whitespace-nowrap transition-colors"
            >
              {sec.label}
            </button>
          ))}
        </div>

        {/* Device Status + Save Action */}
        <div className="flex items-center gap-2 ml-auto shrink-0">
          <div className="hidden md:flex items-center p-0.5 rounded-full bg-slate-900/6 dark:bg-white/10 border border-slate-900/10 dark:border-white/10">
            <button
              type="button"
              onClick={() => setPreviewDevice("desktop")}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-[10px] font-bold cursor-pointer transition-colors ${
                previewDevice === "desktop"
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              <Monitor className="w-3 h-3" />
              <span>Laptop</span>
            </button>
            <button
              type="button"
              onClick={() => setPreviewDevice("mobile")}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-[10px] font-bold cursor-pointer transition-colors ${
                previewDevice === "mobile"
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              <Smartphone className="w-3 h-3" />
              <span>Phone</span>
            </button>
          </div>
          <button
            type="button"
            onClick={handleSaveCover}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-[10.5px] font-black uppercase tracking-wide shadow-xs cursor-pointer transition-colors"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Cover</span>
          </button>
        </div>
      </div>

      {/* ── SPLIT-PANE EDITOR + LIVE SIMULATOR (Synced Laptop & Phone) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: Controls (7 cols) */}
        <div className={`lg:col-span-7 space-y-6 ${mobilePane === "preview" ? "hidden lg:block" : "block"}`}>
          {/* 1. Hero Identity, Typography & Layout */}
          <div id="cs-identity" className={`${INK_CARD_CLASS} space-y-4 scroll-mt-28`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-slate-900/10">
              <div className="flex items-center gap-2">
                <Type className="w-4 h-4 text-indigo-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-slate-900">
                  1. Hero Identity, Font &amp; Layout
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: {
                        ...prev.personal,
                        showCoverDoodles: prev.personal.showCoverDoodles === false ? true : false,
                      },
                    }))
                  }
                  className={`px-2.5 py-1 rounded-full font-mono text-[10px] font-black uppercase border border-slate-900/25 flex items-center gap-1 cursor-pointer transition-colors ${
                    portfolio.personal.showCoverDoodles !== false
                      ? "bg-amber-200 text-slate-900"
                      : "bg-stone-200 text-stone-600"
                  }`}
                >
                  {portfolio.personal.showCoverDoodles !== false ? (
                    <>
                      <Eye className="w-3 h-3" />
                      <span>Doodles On</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3 h-3" />
                      <span>Doodles Off</span>
                    </>
                  )}
                </button>
                <span className="font-mono text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-indigo-100 border border-slate-900/30 text-indigo-900">
                  Laptop + Phone
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Display Name:
                </label>
                <input
                  type="text"
                  value={portfolio.personal.desktopWordmark ?? portfolio.personal.name ?? "Harsh Aryan"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, desktopWordmark: e.target.value },
                    }))
                  }
                  placeholder="Harsh Aryan"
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
                  placeholder="Optional tag (blank to hide)"
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                Hero Subtitle / Headline:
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

            {/* Cover Layout + Font + Accent Controls */}
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border-[1.5px] border-slate-200 dark:border-white/12 space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Layout Selector */}
                <div>
                  <span className="block font-mono text-[10px] font-bold uppercase text-slate-600 dark:text-slate-300 mb-1.5">
                    Laptop Layout
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { id: "split", label: "Photo Left" },
                        { id: "reversed", label: "Photo Right" },
                        { id: "centered", label: "Centered" },
                      ] as const
                    ).map((opt) => {
                      const active = (portfolio.personal.coverLayout || "split") === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setPortfolio((prev) => ({
                              ...prev,
                              personal: { ...prev.personal, coverLayout: opt.id },
                            }))
                          }
                          className={`px-2.5 py-1 rounded-lg font-mono text-[10.5px] font-bold border cursor-pointer transition-all ${
                            active
                              ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white shadow-[2px_2px_0_#6366f1]"
                              : "bg-white dark:bg-slate-900/60 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-white/15 hover:border-slate-500"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name Font Selector */}
                <div>
                  <span className="block font-mono text-[10px] font-bold uppercase text-slate-600 dark:text-slate-300 mb-1.5">
                    Name Font (Both)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {COVER_NAME_FONTS.map((f) => {
                      const active = (portfolio.personal.coverNameFont || "bricolage") === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() =>
                            setPortfolio((prev) => ({
                              ...prev,
                              personal: { ...prev.personal, coverNameFont: f.id },
                            }))
                          }
                          style={{ fontFamily: f.family }}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer transition-all ${
                            active
                              ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white shadow-[2px_2px_0_#fde047]"
                              : "bg-white dark:bg-slate-900/60 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-white/15 hover:border-slate-500"
                          }`}
                        >
                          {f.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-slate-200 dark:border-white/10">
                {/* Accent Style */}
                <div>
                  <span className="block font-mono text-[10px] font-bold uppercase text-slate-600 dark:text-slate-300 mb-1.5">
                    Name Accent Style (Both)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { id: "underline", label: "Underline" },
                        { id: "highlight", label: "Highlight" },
                        { id: "solid", label: "Accent Color" },
                        { id: "none", label: "Clean" },
                      ] as const
                    ).map((opt) => {
                      const active = (portfolio.personal.coverNameAccentStyle || "underline") === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setPortfolio((prev) => ({
                              ...prev,
                              personal: { ...prev.personal, coverNameAccentStyle: opt.id },
                            }))
                          }
                          className={`px-2.5 py-1 rounded-lg font-mono text-[10.5px] font-bold border cursor-pointer transition-all ${
                            active
                              ? "bg-indigo-600 text-white border-indigo-700"
                              : "bg-white dark:bg-slate-900/60 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-white/15 hover:border-slate-500"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Photo-Adaptive Indicator + Brand Swatches + Custom Hex */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[10px] font-bold uppercase text-slate-600 dark:text-slate-300 inline-flex items-center gap-1.5">
                      <span>Accent Color</span>
                      {!portfolio.personal.coverNameAccentColor && (
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-500/25 text-indigo-800 dark:text-indigo-200 text-[8.5px] font-black normal-case">
                          <span
                            className="w-2 h-2 rounded-full border border-black/20"
                            style={{ backgroundColor: adaptivePalette.dominant }}
                          />
                          <span>Photo Adaptive</span>
                        </span>
                      )}
                    </span>
                    {Boolean(portfolio.personal.coverNameAccentColor) && (
                      <button
                        type="button"
                        onClick={() =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, coverNameAccentColor: "" },
                          }))
                        }
                        className="font-mono text-[9.5px] font-bold text-indigo-600 dark:text-indigo-300 hover:underline cursor-pointer"
                      >
                        Reset to Photo
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {["#FDE047", "#6366F1", "#06B6D4", "#10B981", "#F472B6", "#FB923C"].map((hex) => {
                      const active = (portfolio.personal.coverNameAccentColor || "").toUpperCase() === hex;
                      return (
                        <button
                          key={hex}
                          type="button"
                          onClick={() =>
                            setPortfolio((prev) => ({
                              ...prev,
                              personal: { ...prev.personal, coverNameAccentColor: hex },
                            }))
                          }
                          className={`w-6 h-6 rounded-full border-2 cursor-pointer transition-transform hover:scale-110 ${
                            active ? "border-slate-900 dark:border-white scale-110 ring-2 ring-indigo-400" : "border-black/20 dark:border-white/25"
                          }`}
                          style={{ backgroundColor: hex }}
                          title={hex}
                          aria-label={`Set name accent color ${hex}`}
                        />
                      );
                    })}
                    <input
                      type="color"
                      value={normalizeHexForPicker(portfolio.personal.coverNameAccentColor || adaptivePalette.dominant, "#fde047")}
                      onChange={(e) =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, coverNameAccentColor: e.target.value },
                        }))
                      }
                      className="w-6 h-6 rounded-full border border-slate-300 dark:border-white/25 cursor-pointer bg-transparent p-0"
                      title="Custom hex color"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Unified Cover Photo & Framing (Laptop + Phone Synced) */}
          <div id="cs-photo" className={`${INK_CARD_CLASS} space-y-4 scroll-mt-28`}>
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

          {/* 3. Affiliation Eyebrow Badge & Independent Device Visibility */}
          <div id="cs-badge" className={`${INK_CARD_CLASS} space-y-4 scroll-mt-28`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-slate-900/10 dark:border-white/10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-slate-900 dark:text-white">
                  3. Affiliation Eyebrow Badge
                </h3>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: {
                        ...prev.personal,
                        showDesktopCurrentRole: prev.personal.showDesktopCurrentRole === false ? true : false,
                      },
                    }))
                  }
                  className={`px-2.5 py-1 rounded-full font-mono text-[10px] font-black uppercase border flex items-center gap-1 cursor-pointer transition-all ${
                    portfolio.personal.showDesktopCurrentRole !== false
                      ? "bg-emerald-300/90 text-slate-950 border-black"
                      : "bg-stone-200 dark:bg-white/10 text-stone-600 dark:text-stone-400 border-stone-400/50"
                  }`}
                  title="Toggle badge on Laptop cover"
                >
                  <Monitor className="w-3 h-3" />
                  <span>{portfolio.personal.showDesktopCurrentRole !== false ? "On" : "Off"}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: {
                        ...prev.personal,
                        showMobileCurrentRole: prev.personal.showMobileCurrentRole === false ? true : false,
                      },
                    }))
                  }
                  className={`px-2.5 py-1 rounded-full font-mono text-[10px] font-black uppercase border flex items-center gap-1 cursor-pointer transition-all ${
                    portfolio.personal.showMobileCurrentRole !== false
                      ? "bg-emerald-300/90 text-slate-950 border-black"
                      : "bg-stone-200 dark:bg-white/10 text-stone-600 dark:text-stone-400 border-stone-400/50"
                  }`}
                  title="Toggle badge on Phone cover"
                >
                  <Smartphone className="w-3 h-3" />
                  <span>{portfolio.personal.showMobileCurrentRole !== false ? "On" : "Off"}</span>
                </button>
              </div>
            </div>

            {/* 4 Distinct Badge Type Selector: Study / Job / Internship / Research */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Badge Type (Icon, Label &amp; Color)
                </span>
                {Boolean(portfolio.personal.coverRoleTrackColor) && (
                  <button
                    type="button"
                    onClick={() =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, coverRoleTrackColor: "" },
                      }))
                    }
                    className="font-mono text-[9.5px] font-bold text-indigo-600 dark:text-indigo-300 hover:underline cursor-pointer"
                  >
                    Use Type Color
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {COVER_BADGE_TYPES.map((typeOpt) => {
                  const activeType = resolveCoverBadgeType(portfolio.personal);
                  const isActive = activeType === typeOpt.id;
                  const TypeIcon =
                    typeOpt.id === "study"
                      ? GraduationCap
                      : typeOpt.id === "job"
                        ? Briefcase
                        : typeOpt.id === "internship"
                          ? Rocket
                          : FlaskConical;
                  return (
                    <button
                      key={typeOpt.id}
                      type="button"
                      onClick={() =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: {
                            ...prev.personal,
                            coverBadgeType: typeOpt.id,
                            coverRoleTrackColor: "",
                          },
                        }))
                      }
                      className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border-2 font-mono text-[11px] font-black uppercase tracking-wide cursor-pointer transition-all ${
                        isActive
                          ? "scale-[1.02] shadow-[2.5px_2.5px_0_#171717] dark:shadow-[2.5px_2.5px_0_rgba(255,255,255,0.22)]"
                          : "bg-white dark:bg-slate-900/50 border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-300 hover:border-slate-400"
                      }`}
                      style={
                        isActive
                          ? {
                              backgroundColor: `${typeOpt.color}22`,
                              borderColor: typeOpt.color,
                              color: typeOpt.color,
                            }
                          : undefined
                      }
                    >
                      <TypeIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>{typeOpt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                  Role Title:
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
                  placeholder="IIT Madras"
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>

            {/* Badge Accent Color + Style Selector + Brand Swatches */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <ColorPickerField
                label="Custom Color Override (Optional)"
                value={
                  portfolio.personal.coverRoleTrackColor ||
                  (COVER_BADGE_TYPES.find((t) => t.id === resolveCoverBadgeType(portfolio.personal))?.color || "#06B6D4")
                }
                onChange={(val) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, coverRoleTrackColor: val },
                  }))
                }
              />

              <div className="flex flex-col justify-end gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-[10px] font-bold uppercase text-slate-600 dark:text-slate-300 mr-1">
                    Badge Style:
                  </span>
                  {(
                    [
                      { id: "editorial", label: "Editorial Pill" },
                      { id: "brutalist", label: "Neo-Brutalist" },
                      { id: "inline", label: "Minimal Inline" },
                    ] as const
                  ).map((opt) => {
                    const active = (portfolio.personal.coverBadgeStyle || "editorial") === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, coverBadgeStyle: opt.id },
                          }))
                        }
                        className={`px-2.5 py-1 rounded-lg font-mono text-[10.5px] font-bold border cursor-pointer transition-all ${
                          active
                            ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white"
                            : "bg-white dark:bg-slate-900/60 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-white/15 hover:border-slate-500"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[9.5px] font-bold uppercase text-slate-500 dark:text-slate-400 mr-1">
                    Presets:
                  </span>
                  {["#10B981", "#6366F1", "#06B6D4", "#F472B6", "#FB923C"].map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() =>
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, coverRoleTrackColor: hex },
                        }))
                      }
                      className={`w-5 h-5 rounded-full border cursor-pointer hover:scale-110 transition-transform ${
                        (portfolio.personal.coverRoleTrackColor || "").toUpperCase() === hex
                          ? "border-slate-900 dark:border-white ring-2 ring-indigo-300"
                          : "border-black/20 dark:border-white/25"
                      }`}
                      style={{ backgroundColor: hex }}
                      title={hex}
                      aria-label={`Set badge accent ${hex}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 4. The Curious Lab — Animated Sketchbook Skills (Editable, Min 8, Unlimited Max, Hide/Unhide) */}
          <div id="cs-lab" className={`${INK_CARD_CLASS} space-y-4 scroll-mt-28`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-slate-900/10">
              <div className="flex flex-wrap items-center gap-2">
                <Cpu className="w-4 h-4 text-indigo-600" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-slate-900">
                  4. The Curious Lab (Cover Skills)
                </h3>
                <span className="font-mono text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-indigo-100 border border-indigo-300 text-indigo-900">
                  {coverSkillChips.length} scenes · min {MIN_COVER_SKILLS} · max ∞
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetCoverSkills}
                  className="px-2.5 py-1 rounded-full font-mono text-[10px] font-bold border border-slate-900/20 bg-white hover:bg-slate-100 text-slate-700 flex items-center gap-1 cursor-pointer transition-colors"
                  title="Restore default 8 illustrated lab skills"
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
                        ? "The Curious Lab is now visible on cover."
                        : "The Curious Lab is now hidden from cover."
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

            {/* Editable Lab Title */}
            <div className="max-w-xs">
              <label className="block font-mono text-[10.5px] font-bold text-stone-700 mb-1">
                Lab Heading:
              </label>
              <input
                type="text"
                value={portfolio.personal.coverLabTitle ?? "The Curious Lab"}
                onChange={(e) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, coverLabTitle: e.target.value },
                  }))
                }
                placeholder="The Curious Lab"
                className={INK_INPUT_CLASS}
              />
            </div>

            <p className="font-mono text-[11px] text-stone-600 leading-relaxed">
              Hand-drawn animated illustrations connected along a dotted notebook pathway. Click any skill chip below to edit its <strong>label, animation scene, accent color, or tooltip description</strong>. Min <strong>{MIN_COVER_SKILLS}</strong> required · max unlimited.
            </p>

            {!showCoverSkills && (
              <div className="px-3 py-2 rounded-xl border border-dashed border-stone-400 bg-stone-100 font-mono text-[11px] text-stone-700">
                Currently <strong>hidden</strong> on the live cover page. Click <strong>Hidden · Unhide</strong> above anytime to show it again.
              </div>
            )}

            {!canRemoveCoverSkill && (
              <div className="px-3 py-2 rounded-xl border border-amber-300 bg-amber-50 font-mono text-[10.5px] text-amber-900">
                Minimum <strong>{MIN_COVER_SKILLS}</strong> specimens active. Add another skill first if you want to remove an existing one.
              </div>
            )}

            {/* Interactive Specimen Chips */}
            <div className="flex flex-wrap gap-2">
              {coverSkillChips.map((chip, idx) => {
                const token = resolveCoverSkillColor(chip.color, idx, chip.label);
                const isEditing = editingLabSkillId === chip.id;
                return (
                  <div
                    key={chip.id}
                    className={`inline-flex items-center gap-1.5 pl-2 pr-1.5 py-1 rounded-lg border-[1.5px] font-mono text-xs font-bold transition-all ${token.chipClass} ${
                      isEditing ? "ring-2 ring-indigo-500 ring-offset-1" : ""
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleCycleCoverSkillColor(chip.id)}
                      className="w-3.5 h-3.5 rounded-full border border-black/40 cursor-pointer shrink-0 hover:scale-110 transition-transform"
                      style={{ backgroundColor: token.swatch }}
                      title={`Cycle color (${token.name})`}
                      aria-label={`Change color for ${chip.label}`}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setEditingLabSkillId((cur) => (cur === chip.id ? null : chip.id))
                      }
                      className="cursor-pointer hover:underline text-left inline-flex items-center gap-1.5"
                      title="Click to edit label, illustration, custom SVG/image & description"
                    >
                      {chip.customIconUrl && (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={chip.customIconUrl}
                          alt=""
                          aria-hidden="true"
                          className="w-3.5 h-3.5 object-contain shrink-0 rounded-[2px] bg-white/70 p-[1px]"
                        />
                      )}
                      <span>{chip.label}</span>
                    </button>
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
                            : `Minimum ${MIN_COVER_SKILLS} specimens required`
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

            {/* Inline Editor for Selected Lab Specimen */}
            {editingLabSkillId && (() => {
              const target = coverSkillChips.find((c) => c.id === editingLabSkillId);
              if (!target) return null;
              return (
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-300 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] font-black uppercase text-slate-800">
                      Editing: {target.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingLabSkillId(null);
                        void saveInstantly(portfolio, `Saved "${target.label}" in The Curious Lab.`);
                      }}
                      className="px-2.5 py-1 rounded-full bg-indigo-600 text-white font-mono text-[10px] font-black cursor-pointer"
                    >
                      Save &amp; Done
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-mono text-[10px] font-bold text-slate-600 mb-1">Label</label>
                      <input
                        type="text"
                        value={target.label}
                        onChange={(e) => handleUpdateCoverSkill(target.id, { label: e.target.value })}
                        className={INK_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] font-bold text-slate-600 mb-1">Illustration Scene</label>
                      <select
                        value={target.illustration || "auto"}
                        onChange={(e) => handleUpdateCoverSkill(target.id, { illustration: e.target.value })}
                        className={INK_INPUT_CLASS}
                      >
                        <option value="auto">Auto-detect from label</option>
                        {LAB_ILLUSTRATION_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] font-bold text-slate-600 mb-1">
                      Playful Tooltip Description (shown on click/tap/focus)
                    </label>
                    <input
                      type="text"
                      value={target.description || ""}
                      onChange={(e) => handleUpdateCoverSkill(target.id, { description: e.target.value })}
                      placeholder="e.g. A curious snake untangles code."
                      className={INK_INPUT_CLASS}
                    />
                  </div>

                  {/* Custom SVG / PNG / JPEG Artwork Upload (Auto-Transparent & Thematic) */}
                  <div className="p-3 rounded-xl border border-dashed border-slate-300 dark:border-white/20 bg-white/70 dark:bg-slate-900/50 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="block font-mono text-[10px] font-black uppercase text-slate-800 dark:text-slate-200">
                          Custom SVG / PNG / JPEG Icon
                        </span>
                        <span className="block font-mono text-[9.5px] text-slate-500 dark:text-slate-400">
                          Solid backgrounds are automatically made transparent &amp; themed.
                        </span>
                      </div>
                      <input
                        ref={editLabIconInputRef}
                        type="file"
                        accept=".svg,.png,.jpg,.jpeg,.webp,image/svg+xml,image/png,image/jpeg,image/webp"
                        onChange={(e) => void handleLabIconUpload(e, target.id)}
                        className="hidden"
                      />
                      <button
                        type="button"
                        disabled={isProcessingLabIcon}
                        onClick={() => editLabIconInputRef.current?.click()}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-950 font-mono text-[10px] font-black inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                      >
                        <Upload className="w-3 h-3" />
                        <span>{isProcessingLabIcon ? "Processing..." : target.customIconUrl ? "Replace Icon" : "Upload SVG / Image"}</span>
                      </button>
                    </div>

                    {target.customIconUrl && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-slate-200/80 dark:border-white/10">
                        <div className="flex items-center gap-2.5">
                          <div
                            className="w-10 h-10 rounded-lg border border-black/20 dark:border-white/20 flex items-center justify-center p-1 shrink-0"
                            style={{
                              backgroundImage:
                                "linear-gradient(45deg, #e5e7eb 25%, transparent 25%), linear-gradient(-45deg, #e5e7eb 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #e5e7eb 75%), linear-gradient(-45deg, transparent 75%, #e5e7eb 75%)",
                              backgroundSize: "8px 8px",
                              backgroundPosition: "0 0, 0 4px, 4px -4px, -4px 0",
                            }}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={target.customIconUrl}
                              alt={target.label}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="inline-flex items-center p-0.5 rounded-full bg-slate-200/80 dark:bg-white/10 border border-slate-300 dark:border-white/15">
                            <button
                              type="button"
                              onClick={() => handleUpdateCoverSkill(target.id, { customIconStyle: "thematic" })}
                              className={`px-2 py-0.5 rounded-full font-mono text-[9.5px] font-black cursor-pointer transition-colors ${
                                (target.customIconStyle || "thematic") === "thematic"
                                  ? "bg-indigo-600 text-white"
                                  : "text-slate-600 dark:text-slate-300"
                              }`}
                            >
                              Thematic
                            </button>
                            <button
                              type="button"
                              onClick={() => handleUpdateCoverSkill(target.id, { customIconStyle: "original" })}
                              className={`px-2 py-0.5 rounded-full font-mono text-[9.5px] font-black cursor-pointer transition-colors ${
                                target.customIconStyle === "original"
                                  ? "bg-indigo-600 text-white"
                                  : "text-slate-600 dark:text-slate-300"
                              }`}
                            >
                              Original
                            </button>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleUpdateCoverSkill(target.id, {
                              customIconUrl: undefined,
                              customIconIsDark: undefined,
                            })
                          }
                          className="px-2 py-1 rounded-lg border border-rose-300 bg-rose-50 text-rose-700 font-mono text-[9.5px] font-bold inline-flex items-center gap-1 cursor-pointer hover:bg-rose-100"
                        >
                          <X className="w-3 h-3" />
                          <span>Use Built-in Scene</span>
                        </button>
                      </div>
                    )}

                    {labIconStatus && (
                      <p className="font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                        {labIconStatus}
                      </p>
                    )}
                  </div>
                </div>
              );
            })()}

            {/* Add New Lab Specimen Row */}
            <div className="pt-2 border-t border-slate-200/80 space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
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
                  placeholder="New skill (e.g. PyTorch, Excel, FastAPI)..."
                  className={`${INK_INPUT_CLASS} sm:col-span-5`}
                  aria-label="New lab skill label"
                />
                <select
                  value={newCoverSkillIllustration}
                  onChange={(e) => setNewCoverSkillIllustration(e.target.value)}
                  className={`${INK_INPUT_CLASS} sm:col-span-4`}
                  aria-label="New lab skill illustration"
                >
                  <option value="auto">Auto illustration</option>
                  {LAB_ILLUSTRATION_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleAddCoverSkill}
                  disabled={!newCoverSkillLabel.trim()}
                  className="sm:col-span-3 px-3.5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-45 text-white font-mono text-xs font-black border-2 border-black shadow-[2px_2px_0_#000] cursor-pointer inline-flex items-center justify-center gap-1.5 shrink-0"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[3]" />
                  <span>Add Scene</span>
                </button>
              </div>

              <input
                type="text"
                value={newCoverSkillDescription}
                onChange={(e) => setNewCoverSkillDescription(e.target.value)}
                placeholder="Optional playful caption shown when clicked/tapped..."
                className={INK_INPUT_CLASS}
                aria-label="Optional tooltip description"
              />

              {/* Optional Custom SVG / PNG / JPEG Icon Upload for New Skill */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl border border-dashed border-slate-300 dark:border-white/20 bg-slate-50/70 dark:bg-white/[0.03]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <input
                    ref={newLabIconInputRef}
                    type="file"
                    accept=".svg,.png,.jpg,.jpeg,.webp,image/svg+xml,image/png,image/jpeg,image/webp"
                    onChange={(e) => void handleLabIconUpload(e, null)}
                    className="hidden"
                  />
                  <button
                    type="button"
                    disabled={isProcessingLabIcon}
                    onClick={() => newLabIconInputRef.current?.click()}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 font-mono text-[10px] font-bold inline-flex items-center gap-1.5 cursor-pointer hover:border-indigo-500 disabled:opacity-50 shrink-0"
                  >
                    <Upload className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
                    <span>{isProcessingLabIcon ? "Processing..." : newCoverSkillIconUrl ? "Change SVG / Image" : "Upload SVG / JPEG"}</span>
                  </button>

                  {newCoverSkillIconUrl ? (
                    <div className="flex items-center gap-2">
                      <div
                        className="w-8 h-8 rounded-md border border-black/20 flex items-center justify-center p-0.5 shrink-0"
                        style={{
                          backgroundImage:
                            "linear-gradient(45deg, #e5e7eb 25%, transparent 25%), linear-gradient(-45deg, #e5e7eb 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #e5e7eb 75%), linear-gradient(-45deg, transparent 75%, #e5e7eb 75%)",
                          backgroundSize: "6px 6px",
                          backgroundPosition: "0 0, 0 3px, 3px -3px, -3px 0",
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={newCoverSkillIconUrl} alt="" className="w-full h-full object-contain" />
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setNewCoverSkillIconStyle((cur) => (cur === "thematic" ? "original" : "thematic"))
                        }
                        className="px-2 py-0.5 rounded-full bg-indigo-600 text-white font-mono text-[9.5px] font-black cursor-pointer"
                      >
                        {newCoverSkillIconStyle === "thematic" ? "Thematic" : "Original"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setNewCoverSkillIconUrl(null);
                          setLabIconStatus(null);
                        }}
                        className="p-0.5 rounded text-rose-600 hover:bg-rose-50 cursor-pointer"
                        title="Clear custom icon"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <span className="font-mono text-[10px] text-stone-500 truncate">
                      Optional: auto-removes white/dark background &amp; themes SVG/JPEG.
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[10px] font-bold uppercase text-stone-500 mr-1">
                  Accent:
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

          {/* 5. Daily Spark 7-Day Thoughts (Laptop Only) */}
          <div id="cs-spark" className={`${INK_CARD_CLASS} space-y-4 scroll-mt-28`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-slate-900/10 dark:border-white/10">
              <div className="flex items-center gap-2">
                <Smile className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-slate-900 dark:text-white">
                  5. Daily Spark (7-Day Thoughts)
                </h3>
                <span className="font-mono text-[9.5px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-200 border border-amber-300/60">
                  Laptop Only
                </span>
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
                  value={portfolio.personal.coverDailyThoughtSignature ?? "Harsh’s Daily Thoughts"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, coverDailyThoughtSignature: e.target.value },
                    }))
                  }
                  placeholder="Harsh’s Daily Thoughts"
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

          {/* 6. Desktop & Mobile Action Pills & Primary Enter CTA */}
          <div id="cs-buttons" className={`${INK_CARD_CLASS} space-y-4 scroll-mt-28`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--divider)]">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[var(--brand-indigo)]" />
                <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-[var(--foreground)]">
                  6. Action Buttons &amp; Enter Portfolio CTA
                </h3>
              </div>
              {onNavigateTab && (
                <button
                  type="button"
                  onClick={() => onNavigateTab("contact")}
                  className="font-mono text-[10px] font-black text-[var(--brand-indigo)] dark:text-[var(--brand-primary)] hover:underline cursor-pointer"
                >
                  Social Links →
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--muted-foreground)] mb-1">
                  Projects Button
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
                <label className="block font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--muted-foreground)] mb-1">
                  About Button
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
                <label className="block font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--muted-foreground)] mb-1">
                  Contact Button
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
              <div>
                <label className="block font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--muted-foreground)] mb-1">
                  Primary Enter CTA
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
            </div>
          </div>
        </div>

        {/* RIGHT: Live 1:1 Cover Simulator (Laptop & Phone Switcher) */}
        <div className={`lg:col-span-5 lg:sticky lg:top-20 space-y-4 ${mobilePane === "edit" ? "hidden lg:block" : "block"}`}>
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

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/10 font-mono text-[9.5px] font-bold text-stone-300 shrink-0">
                <span className={`w-1.5 h-1.5 rounded-full ${previewDark ? "bg-indigo-400" : "bg-[#FDE047]"}`} />
                <span>{previewDark ? "Dark Mode" : "Light Mode"}</span>
              </span>
            </div>

            {previewDevice === "desktop" ? (
              <LiveCoverViewport virtualWidth={1280} virtualHeight={760}>
                <DoodleCrewCover
                  isPreview
                  previewData={portfolio}
                  previewDark={previewDark}
                  previewDayIndex={previewDayIndex}
                  doodleCount={14}
                  interactive={false}
                />
              </LiveCoverViewport>
            ) : (
              <div className="py-5 px-4 flex flex-col items-center justify-center bg-[#121318]">
                <div className="w-[295px] rounded-[34px] border-[5px] border-stone-700 bg-black p-1.5 shadow-2xl">
                  <div className="w-full aspect-[390/760] rounded-[26px] overflow-hidden">
                    <LiveCoverViewport virtualWidth={390} virtualHeight={760}>
                      <MobileDoodleCover
                        isPreview
                        previewData={portfolio}
                        previewDark={previewDark}
                      />
                    </LiveCoverViewport>
                  </div>
                </div>
                <p className="mt-2.5 font-mono text-[9.5px] text-stone-400 text-center max-w-[295px] leading-relaxed">
                  Mobile cover follows the phone&apos;s OS Dark/Light theme automatically. Washi tape, <span className="text-stone-200 font-bold">Resume CV</span> &amp; <span className="text-stone-200 font-bold">Explore Projects</span> adapt to 2 distinct photo palette colors.
                </p>
              </div>
            )}
          </div>
          <p className="font-mono text-[10.5px] text-slate-500 text-center">
            Unified Laptop &amp; Phone mirror · one photo &amp; matching layout synced across both.
          </p>
        </div>
      </div>
    </div>
  );
}
