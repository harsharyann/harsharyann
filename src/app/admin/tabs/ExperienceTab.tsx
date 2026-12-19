"use client";

import React, { useMemo, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Check,
  X,
  Calendar,
  MapPin,
  ExternalLink,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  Sparkles,
  RotateCw,
  Briefcase,
  Search,
  Copy,
} from "lucide-react";
import { Experience } from "@/data/portfolioData";
import { WorkPassBackFace } from "@/components/WorkPassBackFace";
import { useTheme } from "@/components/ThemeProvider";
import {
  BaseTabProps,
  AdminSectionBanner,
  INK_CARD_CLASS,
  INK_SUBCARD_CLASS,
  INK_INPUT_CLASS,
  INK_BUTTON_PRIMARY,
  INK_BUTTON_SECONDARY,
} from "../shared";
import {
  EXPERIENCE_MONTHS,
  buildExperiencePeriod,
  formatExperiencePeriod,
  isIncompletePeriod,
  parseExperiencePeriod,
} from "@/lib/experiencePeriod";

const YEAR_OPTIONS = Array.from({ length: 16 }, (_, i) => String(2018 + i));
const ROLE_TYPE_PRESETS = [
  "Internship",
  "Research",
  "Full-Time",
  "Part-Time",
  "Freelance",
  "Teaching Assistant",
  "Leadership",
];

interface ExpFormState {
  id: string;
  role: string;
  company: string;
  companyUrl: string;
  location: string;
  period: string;
  type: string;
  isCurrent: boolean;
  description: string;
  highlightsText: string;
  skillsText: string;
  backContentModeOverride: "inherit" | "auto" | "impact" | "overview" | "both" | "skills" | "custom";
  backLayoutOverride: "inherit" | "editorial" | "cards" | "dossier";
  backThemeOverride: "inherit" | "obsidian" | "paper" | "emerald" | "glass";
  backCustomNote: string;
  ribbonColor: string;
  ribbonInkColor: string;
}

const RIBBON_PRESETS = [
  { id: "auto", label: "Auto", strap: "", ink: "" },
  { id: "emerald", label: "Emerald", strap: "#065f46", ink: "#a7f3d0" },
  { id: "obsidian", label: "Obsidian", strap: "#1c1e24", ink: "#c9a96e" },
  { id: "navy", label: "Navy", strap: "#1e3a8a", ink: "#bfdbfe" },
  { id: "burgundy", label: "Burgundy", strap: "#7f1d1d", ink: "#fecaca" },
  { id: "violet", label: "Violet", strap: "#4c1d95", ink: "#ddd6fe" },
  { id: "copper", label: "Copper", strap: "#78350f", ink: "#fde68a" },
];

const EMPTY_FORM: ExpFormState = {
  id: "",
  role: "",
  company: "",
  companyUrl: "",
  location: "Remote / India",
  period: "",
  type: "Internship",
  isCurrent: false,
  description: "",
  highlightsText: "",
  skillsText: "",
  backContentModeOverride: "inherit",
  backLayoutOverride: "inherit",
  backThemeOverride: "inherit",
  backCustomNote: "",
  ribbonColor: "",
  ribbonInkColor: "",
};

const parseStartYear = (period?: string) => {
  if (!period) return 9999;
  const matches = period.match(/\b(20\d{2})\b/g);
  return matches && matches.length > 0 ? Math.min(...matches.map(Number)) : 9999;
};

const parseEndYear = (period?: string) => {
  if (!period) return 9999;
  const matches = period.match(/\b(20\d{2})\b/g);
  return matches && matches.length > 0 ? Math.max(...matches.map(Number)) : 9999;
};

export function ExperienceTab({
  portfolio,
  setPortfolio,
  saveInstantly,
}: BaseTabProps) {
  const [filterMode, setFilterMode] = useState<"all" | "current" | "past">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [designerTargetId, setDesignerTargetId] = useState<string>("__global__");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ExpFormState>(EMPTY_FORM);
  const { theme } = useTheme();
  const modalPreviewDark = theme === "dark";
  const [modalPreviewFlipped, setModalPreviewFlipped] = useState(false);
  const [designerPreviewSide, setDesignerPreviewSide] = useState<"both" | "front" | "back">("both");

  const experiences = useMemo(() => portfolio.experiences || [], [portfolio.experiences]);
  const isVisible = portfolio.personal?.showExperienceSection !== false;

  const isCurrentRole = (exp: Experience) =>
    exp.isCurrent === true || Boolean(exp.period && /present|current|now|active/i.test(exp.period));

  // Matches Main Site order: custom Admin sortOrder first, else Present/Active FIRST -> newest-to-oldest
  const chronologicalList = useMemo(() => {
    return [...experiences].sort((a, b) => {
      const aHasOrder = typeof a.sortOrder === "number";
      const bHasOrder = typeof b.sortOrder === "number";
      if (aHasOrder && bHasOrder && a.sortOrder !== b.sortOrder) {
        return (a.sortOrder as number) - (b.sortOrder as number);
      }
      if (aHasOrder !== bHasOrder) return aHasOrder ? -1 : 1;
      const aCurr = isCurrentRole(a);
      const bCurr = isCurrentRole(b);
      if (aCurr !== bCurr) return aCurr ? -1 : 1;
      const endDiff = parseEndYear(b.period) - parseEndYear(a.period);
      if (endDiff !== 0) return endDiff;
      return parseStartYear(b.period) - parseStartYear(a.period);
    });
  }, [experiences]);

  const hasCustomOrder = useMemo(
    () => experiences.some((exp) => typeof exp.sortOrder === "number"),
    [experiences]
  );

  const filteredList = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return chronologicalList.filter((e) => {
      if (filterMode === "current" && !isCurrentRole(e)) return false;
      if (filterMode === "past" && isCurrentRole(e)) return false;
      if (!q) return true;
      return (
        e.role.toLowerCase().includes(q) ||
        e.company.toLowerCase().includes(q) ||
        (e.location || "").toLowerCase().includes(q) ||
        (e.type || "").toLowerCase().includes(q) ||
        (e.description || "").toLowerCase().includes(q) ||
        (e.skillsUsed || []).some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [chronologicalList, filterMode, searchQuery]);

  const [startMonth, setStartMonth] = useState("");
  const [startYear, setStartYear] = useState("");
  const [endMonth, setEndMonth] = useState("");
  const [endYear, setEndYear] = useState("");

  const syncDateParts = (next: {
    startMonth?: string;
    startYear?: string;
    endMonth?: string;
    endYear?: string;
    isCurrent?: boolean;
  }) => {
    const sm = next.startMonth !== undefined ? next.startMonth : startMonth;
    const sy = next.startYear !== undefined ? next.startYear : startYear;
    const em = next.endMonth !== undefined ? next.endMonth : endMonth;
    const ey = next.endYear !== undefined ? next.endYear : endYear;
    const ic = next.isCurrent !== undefined ? next.isCurrent : form.isCurrent;
    setStartMonth(sm);
    setStartYear(sy);
    setEndMonth(em);
    setEndYear(ey);
    const built = buildExperiencePeriod({
      startMonth: sm,
      startYear: sy,
      endMonth: em,
      endYear: ey,
      isCurrent: ic,
    });
    setForm((p) => ({ ...p, isCurrent: ic, period: built || p.period }));
  };

  const openAddModal = () => {
    setEditingId(null);
    setStartMonth("");
    setStartYear("");
    setEndMonth("");
    setEndYear("");
    setForm({
      ...EMPTY_FORM,
      id: `exp-${Date.now()}`,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (exp: Experience) => {
    setEditingId(exp.id);
    const parsed = parseExperiencePeriod(exp.period, exp.isCurrent);
    setStartMonth(parsed.startMonth);
    setStartYear(parsed.startYear);
    setEndMonth(parsed.endMonth);
    setEndYear(parsed.endYear);
    setForm({
      id: exp.id,
      role: exp.role || "",
      company: exp.company || "",
      companyUrl: exp.companyUrl || "",
      location: exp.location || "",
      period: exp.period || "",
      type: exp.type || "",
      isCurrent: Boolean(exp.isCurrent),
      description: exp.description || "",
      highlightsText: (exp.highlights || []).join("\n"),
      skillsText: (exp.skillsUsed || []).join(", "),
      backContentModeOverride: exp.backContentModeOverride || "inherit",
      backLayoutOverride: exp.backLayoutOverride || "inherit",
      backThemeOverride: exp.backThemeOverride || "inherit",
      backCustomNote: exp.backCustomNote || "",
      ribbonColor: exp.ribbonColor || "",
      ribbonInkColor: exp.ribbonInkColor || "",
    });
    setIsModalOpen(true);
  };

  const handleSaveRole = () => {
    if (!form.role.trim() || !form.company.trim()) return;

    const entry: Experience = {
      id: editingId || form.id || `exp-${Date.now()}`,
      role: form.role.trim(),
      company: form.company.trim(),
      companyUrl: form.companyUrl.trim() || undefined,
      location: form.location.trim() || undefined,
      period: form.period.trim() || "2026 – Present",
      type: form.type.trim() || undefined,
      isCurrent: form.isCurrent,
      description: form.description.trim(),
      highlights: form.highlightsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      skillsUsed: form.skillsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      backContentModeOverride:
        form.backContentModeOverride !== "inherit" ? form.backContentModeOverride : undefined,
      backLayoutOverride:
        form.backLayoutOverride !== "inherit" ? form.backLayoutOverride : undefined,
      backThemeOverride:
        form.backThemeOverride !== "inherit" ? form.backThemeOverride : undefined,
      backCustomNote: form.backCustomNote.trim() || undefined,
      ribbonColor: form.ribbonColor.trim() || undefined,
      ribbonInkColor: form.ribbonInkColor.trim() || undefined,
    };

    const updatedExperiences = editingId
      ? experiences.map((item) => (item.id === editingId ? entry : item))
      : [...experiences, entry];

    const updated = { ...portfolio, experiences: updatedExperiences };
    setPortfolio(updated);
    setIsModalOpen(false);
    void saveInstantly(
      updated,
      editingId ? "Updated career journey entry!" : "Added new career journey stop!"
    );
  };

  const handleDeleteRole = (id: string) => {
    if (!confirm("Delete this career journey entry?")) return;
    const updated = {
      ...portfolio,
      experiences: experiences.filter((item) => item.id !== id),
    };
    setPortfolio(updated);
    void saveInstantly(updated, "Removed career journey entry.");
  };

  const handleDuplicateRole = (exp: Experience) => {
    const duplicate: Experience = {
      ...exp,
      id: `exp-${Date.now()}`,
      role: `${exp.role} (Copy)`,
      isCurrent: false,
    };
    const updated = {
      ...portfolio,
      experiences: [...experiences, duplicate],
    };
    setPortfolio(updated);
    void saveInstantly(updated, `Duplicated "${exp.role}"!`);
  };

  const handleToggleCurrent = (id: string) => {
    const updated = {
      ...portfolio,
      experiences: experiences.map((item) =>
        item.id === id ? { ...item, isCurrent: !item.isCurrent } : item
      ),
    };
    setPortfolio(updated);
    void saveInstantly(updated, "Updated active role status!");
  };

  const handleMoveRole = (id: string, dir: -1 | 1) => {
    const currentIndex = chronologicalList.findIndex((item) => item.id === id);
    const targetIndex = currentIndex + dir;
    if (currentIndex < 0 || targetIndex < 0 || targetIndex >= chronologicalList.length) return;
    const reordered = [...chronologicalList];
    const [moved] = reordered.splice(currentIndex, 1);
    reordered.splice(targetIndex, 0, moved);
    const withOrder = reordered.map((item, idx) => ({ ...item, sortOrder: idx }));
    const updated = { ...portfolio, experiences: withOrder };
    setPortfolio(updated);
    void saveInstantly(updated, `Moved pass to position #${targetIndex + 1}`);
  };

  const handleResetAutoOrder = () => {
    const cleared = experiences.map((item) => {
      const copy = { ...item };
      delete copy.sortOrder;
      return copy;
    });
    const updated = { ...portfolio, experiences: cleared };
    setPortfolio(updated);
    void saveInstantly(updated, "Work order reset to Present-first!");
  };

  const handleToggleVisibility = () => {
    const nextVal = !isVisible;
    const updated = {
      ...portfolio,
      personal: { ...portfolio.personal, showExperienceSection: nextVal },
    };
    setPortfolio(updated);
    void saveInstantly(
      updated,
      nextVal ? "Work & Journey visible inside About section!" : "Work & Journey hidden from live site."
    );
  };

  const activeCount = experiences.filter(isCurrentRole).length;
  const pastCount = experiences.length - activeCount;
  const incompleteDateCount = experiences.filter((e) => isIncompletePeriod(e.period)).length;

  const selectedExp =
    designerTargetId !== "__global__"
      ? chronologicalList.find((e) => e.id === designerTargetId) || null
      : null;

  const previewExp: Experience =
    selectedExp ||
    chronologicalList[chronologicalList.length - 1] ||
    chronologicalList[0] || {
      id: "preview",
      role: "Data Science & AI Researcher",
      company: "ICMR",
      location: "Chennai, India",
      period: "2026 – Present",
      type: "Internship",
      isCurrent: true,
      description:
        "Built interactive analytical dashboards and automated ETL cleaning pipelines for clinical study datasets.",
      highlights: [
        "Developed interactive analytical dashboards",
        "Improved data quality through automated cleaning",
      ],
      skillsUsed: ["Python", "SQL", "Excel", "Power BI"],
    };

  const updateSelectedExp = (updates: Partial<Experience>) => {
    if (!selectedExp) return;
    setPortfolio((prev) => ({
      ...prev,
      experiences: (prev.experiences || []).map((item) =>
        item.id === selectedExp.id ? { ...item, ...updates } : item
      ),
    }));
  };

  const backMode = selectedExp
    ? selectedExp.backContentModeOverride && selectedExp.backContentModeOverride !== "inherit"
      ? selectedExp.backContentModeOverride
      : portfolio.personal?.workPassBackMode || "auto"
    : portfolio.personal?.workPassBackMode || "auto";

  const backLayout = selectedExp
    ? selectedExp.backLayoutOverride && selectedExp.backLayoutOverride !== "inherit"
      ? selectedExp.backLayoutOverride
      : portfolio.personal?.workPassBackLayout || "editorial"
    : portfolio.personal?.workPassBackLayout || "editorial";

  const backTheme = selectedExp
    ? selectedExp.backThemeOverride && selectedExp.backThemeOverride !== "inherit"
      ? selectedExp.backThemeOverride
      : portfolio.personal?.workPassBackTheme || "obsidian"
    : portfolio.personal?.workPassBackTheme || "obsidian";

  const flipEnabled = selectedExp
    ? selectedExp.enableFlipOverride ?? (portfolio.personal?.enableWorkPassFlip !== false)
    : portfolio.personal?.enableWorkPassFlip !== false;

  const showBackHeader = selectedExp
    ? selectedExp.showBackHeaderOverride ?? (portfolio.personal?.showWorkPassBackHeader !== false)
    : portfolio.personal?.showWorkPassBackHeader !== false;

  const showBackSkills = selectedExp
    ? selectedExp.showBackSkillsOverride ?? (portfolio.personal?.showWorkPassBackSkills !== false)
    : portfolio.personal?.showWorkPassBackSkills !== false;

  const showBackFooter = selectedExp
    ? selectedExp.showBackFooterOverride ?? (portfolio.personal?.showWorkPassBackFooter !== false)
    : portfolio.personal?.showWorkPassBackFooter !== false;

  const previewIsCurr = isCurrentRole(previewExp);
  const previewStrapColor =
    (previewExp.ribbonColor || "").trim() || (previewIsCurr ? "#065f46" : "#1c1e24");
  const previewInkColor =
    (previewExp.ribbonInkColor || "").trim() || (previewIsCurr ? "#a7f3d0" : "#a89f91");

  return (
    <div className="space-y-6">
        <AdminSectionBanner
        chapter="CH. 01"
        title="Work & Journey"
        subtitle="Manage your hanging ID-card experience timeline, back-face dossier layouts, and ribbon colors inside About."
        accentHex="#06b6d4"
        icon={<Briefcase className="w-5 h-5" />}
      >
        <span className="px-2.5 py-1 rounded-lg bg-[#10b981]/14 border border-[#10b981]/40 font-mono text-[10px] font-black text-[#047857] dark:text-[#6ee7b7]">
          {activeCount} Active
        </span>
        <span className="px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[var(--divider)] font-mono text-[10px] font-bold text-[var(--muted-foreground)]">
          {pastCount} Completed
        </span>
        {incompleteDateCount > 0 && (
          <span className="px-2.5 py-1 rounded-lg bg-amber-100 border border-amber-400 font-mono text-[10px] font-black text-amber-900">
            {incompleteDateCount} Incomplete Date{incompleteDateCount > 1 ? "s" : ""}
          </span>
        )}
        <button
          type="button"
          onClick={handleToggleVisibility}
          className={`px-3 py-2 rounded-xl font-mono text-[10.5px] font-black uppercase tracking-wider border-[1.5px] transition-all cursor-pointer inline-flex items-center gap-1.5 ${
            isVisible
              ? "bg-[#10b981]/15 text-[#047857] dark:text-[#6ee7b7] border-[#10b981]/40"
              : "bg-[var(--background)] text-[var(--muted-foreground)] border-[var(--divider)]"
          }`}
        >
          {isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>{isVisible ? "Visible" : "Hidden"}</span>
        </button>

        <button type="button" onClick={openAddModal} className={INK_BUTTON_PRIMARY}>
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Add Stop</span>
        </button>
      </AdminSectionBanner>

      {/* ── HEADER & LIVE CONTROLS ── */}
      <div className={`${INK_CARD_CLASS} space-y-5`}>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--divider)]">
          <span className="font-mono text-xs font-black uppercase tracking-wider text-[var(--foreground)]">
            Timeline Eyebrow, Heading &amp; Subtitle
          </span>
          <span className="px-2.5 py-0.5 rounded-md bg-[var(--background)] border border-[var(--divider)] font-mono text-[10px] font-bold text-[var(--muted-foreground)]">
            {(portfolio.experiences || []).length} Stops Configured
          </span>
        </div>

        {/* Live Sub-Section Stamp Header Preview */}
        <div className="flex items-center gap-2.5 flex-wrap px-3.5 py-2.5 rounded-xl bg-[var(--background)]/75 border border-[var(--divider)]">
          <span className="sketch-stamp font-black">
            {(portfolio.personal?.experienceEyebrow || "Experience & Credentials").trim()}
          </span>
          {(portfolio.personal?.experienceTitle || "WORK & JOURNEY").trim() && (
            <span className="font-mono text-xs font-black uppercase text-[var(--muted-foreground)]">
              {`// ${(portfolio.personal?.experienceTitle || "WORK & JOURNEY").trim()}`}
            </span>
          )}
        </div>

        {/* Sub-section Stamp Badge, // Title & Subtitle */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block font-mono text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Stamp Badge Label:
            </label>
            <input
              type="text"
              value={portfolio.personal?.experienceEyebrow ?? "Experience & Credentials"}
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, experienceEyebrow: e.target.value },
                }))
              }
              placeholder="Experience & Credentials"
              className={INK_INPUT_CLASS}
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {"//"} Sub-Section Title:
            </label>
            <input
              type="text"
              value={portfolio.personal?.experienceTitle ?? "WORK & JOURNEY"}
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, experienceTitle: e.target.value },
                }))
              }
              placeholder="WORK & JOURNEY"
              className={INK_INPUT_CLASS}
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Sub-Section Subtitle:
            </label>
            <input
              type="text"
              value={
                portfolio.personal?.experienceSubtitle ??
                "Select any hanging pass to view role details, impact, and key tools."
              }
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, experienceSubtitle: e.target.value },
                }))
              }
              placeholder="Select any hanging pass..."
              className={INK_INPUT_CLASS}
            />
          </div>
        </div>

        {/* Chronological Mini Route Preview */}
        {chronologicalList.length > 0 && (
          <div className={`${INK_SUBCARD_CLASS} flex flex-wrap items-center gap-2`}>
            <span className="font-mono text-[10px] font-black uppercase tracking-wider text-sky-600 dark:text-cyan-400 mr-1">
              LIVE STORY ORDER:
            </span>
            {chronologicalList.map((item, idx) => {
              const curr = isCurrentRole(item);
              return (
                <React.Fragment key={item.id || idx}>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[11px] font-bold border ${
                      curr
                        ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300"
                        : "bg-white/80 dark:bg-white/5 border-slate-900/15 dark:border-white/15 text-slate-800 dark:text-slate-200"
                    }`}
                  >
                    <span className="text-[10px] opacity-70">
                      {curr ? "NOW" : String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{item.role}</span>
                    <span className="opacity-60">@{item.company}</span>
                  </span>
                  {idx < chronologicalList.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        )}
      </div>

      {/* ── WORK PASS BACKSIDE DESIGNER (WHAT TO SHOW & HOW TO SHOW) ── */}
      <div className={`${INK_CARD_CLASS} space-y-5`}>
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-slate-900/10 dark:border-white/10">
          <div>
            <h3 className="font-['Space_Grotesk'] text-base sm:text-lg font-black uppercase tracking-tight text-slate-900 dark:text-white">
              Work Pass Backside &amp; Ribbon Designer
            </h3>
            <p className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
              Customize globally OR select any individual work card to set its own back content, layout, theme &amp; ribbon color.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {selectedExp && (
              <button
                type="button"
                onClick={() =>
                  updateSelectedExp({
                    backContentModeOverride: undefined,
                    backLayoutOverride: undefined,
                    backThemeOverride: undefined,
                    backCustomHeading: undefined,
                    backCustomNote: undefined,
                    enableFlipOverride: undefined,
                    showBackHeaderOverride: undefined,
                    showBackSkillsOverride: undefined,
                    showBackFooterOverride: undefined,
                    ribbonColor: undefined,
                    ribbonInkColor: undefined,
                  })
                }
                className="px-3 py-1.5 rounded-full font-mono text-[10px] font-black uppercase border border-amber-500/40 bg-amber-500/15 text-amber-800 dark:text-amber-200 cursor-pointer"
              >
                Reset Card to Global
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                const next = !flipEnabled;
                if (selectedExp) {
                  updateSelectedExp({ enableFlipOverride: next });
                } else {
                  const updated = {
                    ...portfolio,
                    personal: { ...portfolio.personal, enableWorkPassFlip: next },
                  };
                  setPortfolio(updated);
                  void saveInstantly(
                    updated,
                    next ? "Work pass flipping enabled!" : "Work pass flipping disabled."
                  );
                }
              }}
              className={`px-3 py-1.5 rounded-full font-mono text-[10.5px] font-black uppercase border transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                flipEnabled
                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40"
                  : "bg-slate-200/80 dark:bg-white/10 text-slate-600 dark:text-slate-300 border-slate-400/30"
              }`}
            >
              <RotateCw className="w-3 h-3" />
              <span>Flip: {flipEnabled ? "ON" : "OFF"}</span>
            </button>

            <button
              type="button"
              onClick={() => void saveInstantly(portfolio, "Work pass styling saved!")}
              className={INK_BUTTON_SECONDARY}
            >
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>Save Changes</span>
            </button>
          </div>
        </div>

        {/* Target Selector Strip: Global vs Individual Work Cards */}
        <div className={`${INK_SUBCARD_CLASS} flex flex-wrap items-center gap-2`}>
          <span className="font-mono text-[10px] font-black uppercase tracking-wider text-slate-600 dark:text-slate-400 mr-1">
            Editing Target:
          </span>
          <button
            type="button"
            onClick={() => setDesignerTargetId("__global__")}
            className={`px-3 py-1 rounded-full font-mono text-[10.5px] font-black uppercase border transition-all cursor-pointer ${
              !selectedExp
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950 border-slate-900 dark:border-white shadow-xs"
                : "bg-white/75 dark:bg-white/5 border-slate-900/15 dark:border-white/15 text-slate-700 dark:text-slate-300"
            }`}
          >
            All (Global Default)
          </button>

          {chronologicalList.map((exp, idx) => {
            const active = selectedExp?.id === exp.id;
            const hasCustom = Boolean(
              exp.ribbonColor ||
                (exp.backContentModeOverride && exp.backContentModeOverride !== "inherit") ||
                (exp.backLayoutOverride && exp.backLayoutOverride !== "inherit") ||
                (exp.backThemeOverride && exp.backThemeOverride !== "inherit") ||
                exp.backCustomNote
            );
            return (
              <button
                key={exp.id || idx}
                type="button"
                onClick={() => setDesignerTargetId(exp.id)}
                className={`px-3 py-1 rounded-full font-mono text-[10.5px] font-bold border transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                  active
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                    : "bg-white/75 dark:bg-white/5 border-slate-900/15 dark:border-white/15 text-slate-700 dark:text-slate-300"
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{
                    backgroundColor:
                      (exp.ribbonColor || "").trim() || (isCurrentRole(exp) ? "#10b981" : "#64748b"),
                  }}
                />
                <span>{exp.company}</span>
                {hasCustom && (
                  <span className="text-[8px] px-1 rounded bg-amber-400 text-black font-black">
                    CUSTOM
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Controls Column (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            {/* 1. What to Show (Content Mode) */}
            <div className="space-y-1.5">
              <label className="block font-mono text-[11px] font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                1. What to Show on Card Back {selectedExp ? `(${selectedExp.company})` : "(Default)"}:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { id: "auto", label: "Auto Smart", desc: "Impact if set, else Overview" },
                  { id: "impact", label: "Impact Bullets", desc: "Key highlights only" },
                  { id: "overview", label: "Overview", desc: "Role summary paragraph" },
                  { id: "both", label: "Brief + Impact", desc: "Summary + top bullets" },
                  { id: "skills", label: "Skills Matrix", desc: "Tech stack badges focus" },
                  { id: "custom", label: "Custom Note", desc: "Custom text / per-role note" },
                ].map((opt) => {
                  const active = backMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        if (selectedExp) {
                          updateSelectedExp({
                            backContentModeOverride: opt.id as Experience["backContentModeOverride"],
                          });
                        } else {
                          setPortfolio((prev) => ({
                            ...prev,
                            personal: { ...prev.personal, workPassBackMode: opt.id },
                          }));
                        }
                      }}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950 border-slate-900 dark:border-white shadow-sm"
                          : "bg-white/75 dark:bg-white/[0.04] hover:bg-white border-slate-900/15 dark:border-white/15 text-slate-800 dark:text-slate-200"
                      }`}
                    >
                      <span className="block font-mono text-[11px] font-black leading-tight">
                        {opt.label}
                      </span>
                      <span className={`block font-mono text-[9px] mt-0.5 ${active ? "opacity-80" : "opacity-65"}`}>
                        {opt.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {backMode === "custom" && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-2xl bg-amber-500/10 border border-amber-500/25">
                <div>
                  <label className="block font-mono text-[10.5px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Custom Section Heading:
                  </label>
                  <input
                    type="text"
                    value={
                      selectedExp
                        ? selectedExp.backCustomHeading ?? ""
                        : portfolio.personal?.workPassBackCustomHeading ?? "KEY NOTE"
                    }
                    onChange={(e) => {
                      if (selectedExp) {
                        updateSelectedExp({ backCustomHeading: e.target.value });
                      } else {
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, workPassBackCustomHeading: e.target.value },
                        }));
                      }
                    }}
                    placeholder="KEY NOTE"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[10.5px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {selectedExp ? `${selectedExp.company} Back Note:` : "Default Back Note:"}
                  </label>
                  <input
                    type="text"
                    value={
                      selectedExp
                        ? selectedExp.backCustomNote ?? ""
                        : portfolio.personal?.workPassBackCustomNote ?? ""
                    }
                    onChange={(e) => {
                      if (selectedExp) {
                        updateSelectedExp({ backCustomNote: e.target.value });
                      } else {
                        setPortfolio((prev) => ({
                          ...prev,
                          personal: { ...prev.personal, workPassBackCustomNote: e.target.value },
                        }));
                      }
                    }}
                    placeholder="e.g. Verified credentials & key deliverables..."
                    className={INK_INPUT_CLASS}
                  />
                </div>
              </div>
            )}

            {/* 2. How to Show It (Layout + Surface Theme) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block font-mono text-[11px] font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  2. Layout Format (Kaise Show Ho):
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: "editorial", label: "Editorial" },
                    { id: "cards", label: "Mini Cards" },
                    { id: "dossier", label: "Spec Sheet" },
                  ].map((lay) => {
                    const active = backLayout === lay.id;
                    return (
                      <button
                        key={lay.id}
                        type="button"
                        onClick={() => {
                          if (selectedExp) {
                            updateSelectedExp({
                              backLayoutOverride: lay.id as Experience["backLayoutOverride"],
                            });
                          } else {
                            setPortfolio((prev) => ({
                              ...prev,
                              personal: { ...prev.personal, workPassBackLayout: lay.id },
                            }));
                          }
                        }}
                        className={`py-2 px-2 rounded-xl border font-mono text-[10.5px] font-black transition-all cursor-pointer ${
                          active
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                            : "bg-white/75 dark:bg-white/[0.04] hover:bg-white border-slate-900/15 dark:border-white/15 text-slate-700 dark:text-slate-200"
                        }`}
                      >
                        {lay.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block font-mono text-[11px] font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  3. Back Card Surface Theme:
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { id: "obsidian", label: "Dark", swatch: "bg-[#141519] text-[#c9a96e]" },
                    { id: "paper", label: "Cream", swatch: "bg-[#f7f4ec] text-[#141312]" },
                    { id: "emerald", label: "Green", swatch: "bg-[#08221b] text-[#6ee7b7]" },
                    { id: "glass", label: "Slate", swatch: "bg-[#1b2236] text-sky-300" },
                  ].map((th) => {
                    const active = backTheme === th.id;
                    return (
                      <button
                        key={th.id}
                        type="button"
                        data-preview-canvas="true"
                        data-keep-ink="true"
                        onClick={() => {
                          if (selectedExp) {
                            updateSelectedExp({
                              backThemeOverride: th.id as Experience["backThemeOverride"],
                            });
                          } else {
                            setPortfolio((prev) => ({
                              ...prev,
                              personal: { ...prev.personal, workPassBackTheme: th.id },
                            }));
                          }
                        }}
                        className={`py-2 px-1.5 rounded-xl border font-mono text-[10px] font-black transition-all cursor-pointer flex items-center justify-center gap-1 ${
                          active
                            ? "ring-2 ring-indigo-500 border-slate-900 dark:border-white"
                            : "border-slate-900/20 dark:border-white/20 opacity-85 hover:opacity-100"
                        } ${th.swatch}`}
                      >
                        <span>{th.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 4. Ribbon / Strap Color Customizer (Per-Card) */}
            <div className="p-3 rounded-2xl bg-white/55 dark:bg-white/[0.03] border border-slate-900/10 dark:border-white/10 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="font-mono text-[11px] font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  4. Lanyard Ribbon Color {selectedExp ? `(${selectedExp.company})` : "(Select a card above to customize ribbon)"}:
                </label>
                {selectedExp && (
                  <div className="flex items-center gap-2 font-mono text-[10px]">
                    <label className="inline-flex items-center gap-1 cursor-pointer">
                      <span className="font-bold text-slate-600 dark:text-slate-400">Ribbon:</span>
                      <input
                        type="color"
                        value={previewStrapColor}
                        onChange={(e) => updateSelectedExp({ ribbonColor: e.target.value })}
                        className="w-6 h-6 rounded border border-black/20 cursor-pointer bg-transparent"
                      />
                    </label>
                    <label className="inline-flex items-center gap-1 cursor-pointer">
                      <span className="font-bold text-slate-600 dark:text-slate-400">Ink:</span>
                      <input
                        type="color"
                        value={previewInkColor}
                        onChange={(e) => updateSelectedExp({ ribbonInkColor: e.target.value })}
                        className="w-6 h-6 rounded border border-black/20 cursor-pointer bg-transparent"
                      />
                    </label>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {RIBBON_PRESETS.map((preset) => {
                  const active =
                    selectedExp &&
                    ((preset.strap === "" && !selectedExp.ribbonColor) ||
                      selectedExp.ribbonColor?.toLowerCase() === preset.strap.toLowerCase());
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      disabled={!selectedExp}
                      onClick={() =>
                        updateSelectedExp({
                          ribbonColor: preset.strap || undefined,
                          ribbonInkColor: preset.ink || undefined,
                        })
                      }
                      className={`px-2.5 py-1 rounded-full font-mono text-[10px] font-bold border transition-all inline-flex items-center gap-1.5 ${
                        !selectedExp
                          ? "opacity-45 cursor-not-allowed border-slate-300 dark:border-white/10 text-slate-500"
                          : active
                          ? "border-slate-900 dark:border-white ring-2 ring-indigo-500 cursor-pointer"
                          : "border-slate-900/15 dark:border-white/15 cursor-pointer hover:opacity-100 opacity-85"
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-black/20"
                        style={{
                          backgroundColor: preset.strap || "#10b981",
                        }}
                      />
                      <span>{preset.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Element Toggles */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="font-mono text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">
                Show Elements:
              </span>
              {[
                {
                  globalKey: "showWorkPassBackHeader" as const,
                  expKey: "showBackHeaderOverride" as const,
                  label: "Top Label & Company",
                  val: showBackHeader,
                },
                {
                  globalKey: "showWorkPassBackSkills" as const,
                  expKey: "showBackSkillsOverride" as const,
                  label: "Skills Strip",
                  val: showBackSkills,
                },
                {
                  globalKey: "showWorkPassBackFooter" as const,
                  expKey: "showBackFooterOverride" as const,
                  label: "Footer (Period / Visit Link)",
                  val: showBackFooter,
                },
              ].map((tog) => (
                <button
                  key={tog.globalKey}
                  type="button"
                  onClick={() => {
                    if (selectedExp) {
                      updateSelectedExp({ [tog.expKey]: !tog.val });
                    } else {
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, [tog.globalKey]: !tog.val },
                      }));
                    }
                  }}
                  className={`px-3 py-1 rounded-full font-mono text-[10px] font-bold border transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                    tog.val
                      ? "bg-sky-500/15 text-sky-800 dark:text-sky-200 border-sky-500/40"
                      : "bg-slate-100 dark:bg-white/[0.04] text-slate-500 border-slate-300 dark:border-white/15 line-through"
                  }`}
                >
                  {tog.val ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  <span>{tog.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Live Front & Back Pass Preview with Matching Ribbon Preview (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center p-3.5 rounded-2xl bg-[var(--background)]/75 border border-[var(--divider)] space-y-2.5">
            <div className="w-full flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[9.5px] font-black uppercase tracking-widest text-[var(--muted-foreground)] truncate">
                Preview · {previewExp.company}
              </span>
              <div className="inline-flex p-0.5 rounded-full bg-[var(--surface)] border border-[var(--divider)] shrink-0">
                {(
                  [
                    { id: "both" as const, label: "Both" },
                    { id: "front" as const, label: "Front" },
                    { id: "back" as const, label: "Back" },
                  ]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDesignerPreviewSide(opt.id)}
                    className={`px-2 py-0.5 rounded-full font-mono text-[9px] font-black uppercase cursor-pointer transition-colors ${
                      designerPreviewSide === opt.id
                        ? "bg-[var(--brand-indigo)] text-white"
                        : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {(() => {
              const previewAccent = (previewExp.ribbonColor || "").trim() || (previewIsCurr ? "#059669" : "#b59a6c");
              const previewPeriod = formatExperiencePeriod(previewExp.period, previewIsCurr);
              const previewHighlights = previewExp.highlights || [];
              const previewSkills = previewExp.skillsUsed || [];
              const isDarkPreview = modalPreviewDark;
              const frontCard = (
                <div
                  className={`relative h-full w-full flex flex-col justify-between p-4 pt-5 select-none ${
                    isDarkPreview ? "bg-[#191B26] text-[#F5F5F4]" : "bg-[#FAF8F3] text-[#171717]"
                  }`}
                >
                  <div className="absolute top-0 inset-x-0 h-1.5" style={{ backgroundColor: previewAccent }} />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-2 rounded-[10px] border border-dashed ${
                      isDarkPreview ? "border-white/12" : "border-black/12"
                    }`}
                  />
                  <div className="relative flex flex-col gap-2.5 pt-1 min-h-0">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full font-mono text-[9px] font-black uppercase tracking-[0.12em] leading-none border ${
                          previewIsCurr
                            ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-700"
                            : "bg-stone-500/10 border-stone-500/25 opacity-80"
                        }`}
                        style={previewIsCurr && isDarkPreview ? { color: "#6ee7b7" } : undefined}
                      >
                        {previewIsCurr && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                        <span>{previewIsCurr ? "Current" : "Archive"}</span>
                      </span>
                      <span className="font-mono text-[9px] font-bold uppercase tracking-[0.12em] opacity-70 truncate">
                        {previewExp.type || "Experience"}
                      </span>
                    </div>

                    <div className="space-y-0.5">
                      <div className="font-mono text-[12px] font-black uppercase tracking-[0.06em] truncate">
                        {previewExp.company}
                      </div>
                      {previewExp.location && (
                        <div className="inline-flex items-center gap-1 font-mono text-[9.5px] font-semibold opacity-70 truncate max-w-full">
                          <MapPin className="w-2.5 h-2.5 shrink-0" style={{ color: previewAccent }} />
                          <span className="truncate">{previewExp.location}</span>
                        </div>
                      )}
                    </div>

                    <h4
                      className="text-[18px] font-extrabold tracking-[-0.025em] leading-[1.12] line-clamp-2"
                      style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif" }}
                    >
                      {previewExp.role}
                    </h4>

                    <div
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-mono text-[10px] font-bold leading-none max-w-full self-start"
                      style={{
                        borderColor: `${previewAccent}66`,
                        backgroundColor: `${previewAccent}1A`,
                      }}
                    >
                      <Calendar className="w-3 h-3 shrink-0" style={{ color: previewAccent }} />
                      <span className="truncate">{previewPeriod}</span>
                    </div>

                    {previewExp.description && (
                      <p className="text-[11px] leading-[1.4] opacity-80 line-clamp-2">
                        {previewExp.description}
                      </p>
                    )}

                    {previewHighlights[0] && (
                      <div
                        className="rounded-lg border-l-[3px] px-2.5 py-1.5 text-[10px] font-medium leading-[1.35] line-clamp-2"
                        style={{
                          borderLeftColor: previewAccent,
                          backgroundColor: isDarkPreview ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)",
                        }}
                      >
                        {previewHighlights[0]}
                      </div>
                    )}

                    {previewSkills.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1 pt-0.5">
                        {previewSkills.slice(0, 3).map((sk) => (
                          <span
                            key={sk}
                            className={`px-1.5 py-0.5 rounded border font-mono text-[8.5px] font-bold leading-none ${
                              isDarkPreview ? "bg-[#0D0E15] border-white/15" : "bg-white border-black/15"
                            }`}
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div
                    className={`relative pt-2 border-t flex items-center justify-between gap-2 ${
                      isDarkPreview ? "border-white/15" : "border-black/10"
                    }`}
                  >
                    <div className="font-signature text-[16px] leading-none truncate">
                      {portfolio.personal?.name || "Harsh Aryan"}
                    </div>
                    <span className="px-2 py-0.5 rounded-full border border-current/20 font-mono text-[8px] font-bold uppercase opacity-75">
                      Front
                    </span>
                  </div>
                </div>
              );

              const backCard = (
                <WorkPassBackFace
                  exp={previewExp}
                  personal={portfolio.personal}
                  highlights={previewHighlights}
                  skills={previewSkills}
                  isPreview
                />
              );

              const strapHeader = (
                <div className="flex flex-col items-center -mb-1.5 z-10 relative">
                  <div
                    className="w-6 h-7 rounded-t-md border border-black/25 flex items-center justify-center font-mono text-[5.5px] font-black uppercase tracking-widest overflow-hidden shadow-xs"
                    style={{ backgroundColor: previewStrapColor, color: previewInkColor }}
                  >
                    <span className="-rotate-90 whitespace-nowrap">{previewExp.company.slice(0, 6)}</span>
                  </div>
                  <div className="w-3 h-1.5 rounded-b-sm bg-gradient-to-r from-stone-200 via-stone-400 to-stone-200 border border-black/30" />
                </div>
              );

              if (designerPreviewSide === "both") {
                return (
                  <div className="w-full grid grid-cols-2 gap-2.5 items-start justify-items-center">
                    <div className="flex flex-col items-center w-full">
                      {strapHeader}
                      <div
                        data-preview-canvas="true"
                        className="relative w-[138px] h-[205px] rounded-[10px] overflow-hidden shadow-[0_12px_26px_-10px_rgba(0,0,0,0.4)] border border-[var(--border)]/25 dark:border-white/25 bg-[var(--surface)]"
                      >
                        <div className="origin-top-left w-[218px] h-[324px] scale-[0.633]">
                          {frontCard}
                        </div>
                      </div>
                      <span className="mt-1 font-mono text-[8.5px] font-black uppercase tracking-wider text-[var(--muted-foreground)]">
                        Front Side
                      </span>
                    </div>
                    <div className="flex flex-col items-center w-full">
                      {strapHeader}
                      <div
                        data-preview-canvas="true"
                        className="relative w-[138px] h-[205px] rounded-[10px] overflow-hidden shadow-[0_12px_26px_-10px_rgba(0,0,0,0.4)] border border-[var(--border)]/25 dark:border-white/25 bg-[var(--surface)]"
                      >
                        <div className="origin-top-left w-[218px] h-[324px] scale-[0.633]">
                          {backCard}
                        </div>
                      </div>
                      <span className="mt-1 font-mono text-[8.5px] font-black uppercase tracking-wider text-[var(--muted-foreground)]">
                        Back Side
                      </span>
                    </div>
                  </div>
                );
              }

              return (
                <div className="flex flex-col items-center">
                  {strapHeader}
                  <div
                    data-preview-canvas="true"
                    className="w-[218px] h-[324px] rounded-[14px] overflow-hidden shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)] border-2 border-[var(--border)]/25 dark:border-white/25 bg-[var(--surface)]"
                  >
                    {designerPreviewSide === "front" ? frontCard : backCard}
                  </div>
                  <span className="mt-1.5 font-mono text-[9px] font-black uppercase tracking-wider text-[var(--muted-foreground)]">
                    {designerPreviewSide === "front" ? "Front Side" : "Back Side"}
                  </span>
                </div>
              );
            })()}
          </div>
        </div>
      </div>

      {/* ── FILTER & ROLE CARDS ── */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-2xl bg-white/80 dark:bg-white/[0.06] backdrop-blur-md border border-slate-900/15 dark:border-white/15 gap-1">
          {[
            { id: "all" as const, label: `All (${experiences.length})` },
            { id: "current" as const, label: `Active (${activeCount})` },
            { id: "past" as const, label: `Completed (${pastCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterMode(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl font-mono text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                filterMode === tab.id
                  ? "bg-sky-500 text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[var(--muted-foreground)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search role, company, skill..."
              className={`${INK_INPUT_CLASS} pl-8 py-1.5 w-52 sm:w-60`}
            />
          </div>
          {hasCustomOrder && (
            <button
              type="button"
              onClick={handleResetAutoOrder}
              className={INK_BUTTON_SECONDARY}
              title="Clear custom order and sort Present / Newest first"
            >
              <RotateCcw className="w-3.5 h-3.5 text-amber-600" />
              <span>Auto Order</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => void saveInstantly(portfolio, "Work & Journey headings saved!")}
            className={INK_BUTTON_SECONDARY}
          >
            <Check className="w-3.5 h-3.5 text-emerald-600" />
            <span>Save Headings</span>
          </button>
        </div>
      </div>

      {filteredList.length === 0 ? (
        <div className={`${INK_CARD_CLASS} text-center py-10 space-y-3`}>
          <p className="font-mono text-xs text-slate-600 dark:text-slate-400">
            No career stops found in this view. Add your first internship, freelance project, or leadership role.
          </p>
          <button type="button" onClick={openAddModal} className={INK_BUTTON_PRIMARY}>
            <Plus className="w-4 h-4" />
            <span>Add First Stop</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredList.map((exp, idx) => {
            const curr = isCurrentRole(exp);
            const fullOrderIdx = chronologicalList.findIndex((item) => item.id === exp.id);
            const orderNum = fullOrderIdx >= 0 ? fullOrderIdx + 1 : idx + 1;
            return (
              <div key={exp.id || idx} className={`${INK_CARD_CLASS} space-y-3.5 flex flex-col justify-between`}>
                <div className="space-y-3">
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-900/10 dark:border-white/10">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className="px-2 py-0.5 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-950 font-mono text-[10px] font-black"
                          title="Display position (Admin only · hidden on live site)"
                        >
                          #{orderNum}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-black uppercase ${
                            curr
                              ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/35"
                              : "bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/35"
                          }`}
                        >
                          {curr ? "● LIVE NOW" : "ARCHIVE"}
                        </span>
                        {exp.type && (
                          <span className="px-2 py-0.5 rounded-full bg-slate-900/5 dark:bg-white/10 font-mono text-[10px] font-bold text-slate-600 dark:text-slate-300">
                            {exp.type}
                          </span>
                        )}
                      </div>
                      <h3 className="font-['Space_Grotesk'] text-base sm:text-lg font-black uppercase text-slate-900 dark:text-white truncate">
                        {exp.role}
                      </h3>
                      <p className="font-mono text-xs font-bold text-indigo-600 dark:text-cyan-300 flex items-center gap-1.5">
                        <span>@{exp.company}</span>
                        {exp.companyUrl && <ExternalLink className="w-3 h-3 opacity-70" />}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleMoveRole(exp.id, -1)}
                        disabled={fullOrderIdx <= 0}
                        className="p-2 rounded-xl bg-white/80 dark:bg-white/10 hover:bg-sky-50 dark:hover:bg-sky-500/20 border border-slate-900/15 dark:border-white/15 text-slate-700 dark:text-white cursor-pointer transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        title="Move Earlier in Display Order"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveRole(exp.id, 1)}
                        disabled={fullOrderIdx < 0 || fullOrderIdx >= chronologicalList.length - 1}
                        className="p-2 rounded-xl bg-white/80 dark:bg-white/10 hover:bg-sky-50 dark:hover:bg-sky-500/20 border border-slate-900/15 dark:border-white/15 text-slate-700 dark:text-white cursor-pointer transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        title="Move Later in Display Order"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditModal(exp)}
                        className="p-2 rounded-xl bg-white/80 dark:bg-white/10 hover:bg-indigo-50 dark:hover:bg-indigo-500/20 border border-slate-900/15 dark:border-white/15 text-slate-700 dark:text-white cursor-pointer transition-colors"
                        title="Edit Role"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDuplicateRole(exp)}
                        className="p-2 rounded-xl bg-white/80 dark:bg-white/10 hover:bg-amber-50 dark:hover:bg-amber-500/20 border border-slate-900/15 dark:border-white/15 text-slate-700 dark:text-white cursor-pointer transition-colors"
                        title="Duplicate Role"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteRole(exp.id)}
                        className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-600 dark:text-rose-300 cursor-pointer transition-colors"
                        title="Delete Role"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1 font-bold text-slate-800 dark:text-slate-200">
                      <Calendar className="w-3.5 h-3.5 text-sky-500" />
                      {formatExperiencePeriod(exp.period, exp.isCurrent)}
                    </span>
                    {isIncompletePeriod(exp.period) && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-100 border border-amber-400 text-amber-900 font-black text-[9px] uppercase">
                        Incomplete date ({exp.period || "empty"})
                      </span>
                    )}
                    {(!exp.highlights || exp.highlights.length === 0) && (
                      <span className="px-2 py-0.5 rounded-full bg-indigo-50 border border-indigo-300 text-indigo-800 font-bold text-[9px] uppercase">
                        Add metrics highlight
                      </span>
                    )}
                    {exp.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-rose-500" />
                        {exp.location}
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  {exp.description && (
                    <p className="font-mono text-xs text-slate-700 dark:text-slate-300 line-clamp-3 leading-relaxed">
                      {exp.description}
                    </p>
                  )}

                  {/* Skills */}
                  {exp.skillsUsed && exp.skillsUsed.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {exp.skillsUsed.slice(0, 6).map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-0.5 rounded-full bg-white/80 dark:bg-white/10 border border-slate-900/12 dark:border-white/15 font-mono text-[10px] font-bold text-slate-700 dark:text-slate-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-900/10 dark:border-white/10 flex items-center justify-between font-mono text-[11px]">
                  <button
                    type="button"
                    onClick={() => handleToggleCurrent(exp.id)}
                    className={`px-2.5 py-1 rounded-lg font-bold border cursor-pointer transition-colors ${
                      curr
                        ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300"
                        : "bg-white/70 dark:bg-white/5 border-slate-900/15 dark:border-white/15 text-slate-600 dark:text-slate-400 hover:text-emerald-600"
                    }`}
                  >
                    {curr ? "✓ Active Current Role" : "Mark as Active Role"}
                  </button>

                  <span className="text-[10px] text-slate-400">
                    {(exp.highlights || []).length} impact notes
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── SPLIT-PANE ADD / EDIT MODAL WITH LIVE ID CARD PREVIEW ── */}
      {isModalOpen && (() => {
        const modalHighlights = form.highlightsText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
        const modalSkills = form.skillsText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
        const modalAccent =
          (form.ribbonColor || "").trim() || (form.isCurrent ? "#059669" : "#b59a6c");
        const modalFormattedPeriod = formatExperiencePeriod(form.period, form.isCurrent);
        const modalPreviewExp: Experience = {
          id: editingId || form.id || "preview",
          role: form.role.trim() || "Role / Position Title",
          company: form.company.trim() || "Organization",
          companyUrl: form.companyUrl.trim() || undefined,
          location: form.location.trim() || undefined,
          period: modalFormattedPeriod,
          type: form.type.trim() || undefined,
          isCurrent: form.isCurrent,
          description: form.description.trim(),
          highlights: modalHighlights,
          skillsUsed: modalSkills,
          backContentModeOverride: form.backContentModeOverride,
          backLayoutOverride: form.backLayoutOverride,
          backThemeOverride: form.backThemeOverride,
          backCustomNote: form.backCustomNote.trim() || undefined,
          ribbonColor: form.ribbonColor.trim() || undefined,
          ribbonInkColor: form.ribbonInkColor.trim() || undefined,
        };

        return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/65 backdrop-blur-sm">
          <div className="relative w-full max-w-5xl rounded-3xl bg-[var(--surface)] border-2 border-[#171717] dark:border-[var(--divider)] shadow-2xl p-5 sm:p-6 space-y-4 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--divider)]">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-sky-500" />
                <h3
                  className="text-lg font-extrabold tracking-tight text-[var(--foreground)]"
                  style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif" }}
                >
                  {editingId ? "Edit Career Stop" : "Add Career Journey Stop"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-600 dark:text-rose-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* LEFT: FORM FIELDS (7 cols) */}
            <div className="lg:col-span-7 space-y-3.5 font-mono text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Role / Title *:
                  </label>
                  <input
                    type="text"
                    value={form.role}
                    onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
                    placeholder="Data Analytics Intern"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Company / Organization *:
                  </label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                    placeholder="ICMR / Socius / IIT Madras"
                    className={INK_INPUT_CLASS}
                  />
                </div>
              </div>

              {/* Structured Month & Year Date Builder */}
              <div className="p-3.5 rounded-xl bg-[var(--background)] border border-[var(--divider)] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    Employment Duration (Month &amp; Year)
                  </span>
                  <span className="font-mono text-[10px] font-bold text-indigo-700 dark:text-amber-300">
                    Preview: {formatExperiencePeriod(form.period, form.isCurrent)}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                      Start Month
                    </label>
                    <select
                      value={startMonth}
                      onChange={(e) => syncDateParts({ startMonth: e.target.value })}
                      className={INK_INPUT_CLASS}
                    >
                      <option value="">Month (Optional)</option>
                      {EXPERIENCE_MONTHS.map((m) => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                      Start Year
                    </label>
                    <select
                      value={startYear}
                      onChange={(e) => syncDateParts({ startYear: e.target.value })}
                      className={INK_INPUT_CLASS}
                    >
                      <option value="">Year</option>
                      {YEAR_OPTIONS.map((y) => (
                        <option key={y} value={y}>{y}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                      End Month
                    </label>
                    <select
                      value={endMonth}
                      disabled={form.isCurrent}
                      onChange={(e) => syncDateParts({ endMonth: e.target.value })}
                      className={`${INK_INPUT_CLASS} disabled:opacity-45`}
                    >
                      <option value="">Month (Optional)</option>
                      {EXPERIENCE_MONTHS.map((m) => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                      End Year
                    </label>
                    <select
                      value={endYear}
                      disabled={form.isCurrent}
                      onChange={(e) => syncDateParts({ endYear: e.target.value })}
                      className={`${INK_INPUT_CLASS} disabled:opacity-45`}
                    >
                      <option value="">Year</option>
                      {YEAR_OPTIONS.map((y) => (
                        <option key={y} value={y}>{y}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Timeframe Label (Editable) *:
                  </label>
                  <input
                    type="text"
                    value={form.period}
                    onChange={(e) => setForm((p) => ({ ...p, period: e.target.value }))}
                    placeholder="Mar 2026 – Present"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Role Type:
                  </label>
                  <input
                    type="text"
                    value={form.type}
                    onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
                    placeholder="Internship / Research"
                    className={INK_INPUT_CLASS}
                  />
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {ROLE_TYPE_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setForm((p) => ({ ...p, type: preset }))}
                        className={`px-2 py-0.5 rounded-full text-[9px] font-bold border cursor-pointer transition-colors ${
                          form.type.toLowerCase() === preset.toLowerCase()
                            ? "bg-[var(--brand-primary)] border-[#171717] text-[#171717]"
                            : "bg-[var(--background)] border-[var(--divider)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Location:
                  </label>
                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                    placeholder="Remote / Chennai"
                    className={INK_INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Organization URL (Optional):
                  </label>
                  <input
                    type="text"
                    value={form.companyUrl}
                    onChange={(e) => setForm((p) => ({ ...p, companyUrl: e.target.value }))}
                    placeholder="https://..."
                    className={INK_INPUT_CLASS}
                  />
                </div>

                <label className="flex items-center gap-2.5 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={form.isCurrent}
                    onChange={(e) => syncDateParts({ isCurrent: e.target.checked })}
                    className="w-4 h-4 accent-emerald-600 rounded"
                  />
                  <span className="font-bold text-emerald-800 dark:text-emerald-300">
                    Currently Active Role (NOW)
                  </span>
                </label>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  What You Built / Did:
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  placeholder="Describe your responsibilities and contributions..."
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Key Outcomes / Measurable Highlights (One per line):
                </label>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mb-1.5">
                  Line 1 appears directly on the front of the hanging ID card (no flip needed). Add concrete numbers where verified.
                </p>
                <textarea
                  rows={3}
                  value={form.highlightsText}
                  onChange={(e) => setForm((p) => ({ ...p, highlightsText: e.target.value }))}
                  placeholder={"Cleaned and structured 10,000+ clinical study records\nBuilt analytics pipeline reducing weekly reporting time by 40%"}
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Skills &amp; Tools Used (Comma separated):
                </label>
                <input
                  type="text"
                  value={form.skillsText}
                  onChange={(e) => setForm((p) => ({ ...p, skillsText: e.target.value }))}
                  placeholder="Python, Pandas, Figma, Next.js"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div className="space-y-3 p-3.5 rounded-2xl bg-slate-500/5 border border-slate-900/10 dark:border-white/10">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Pass Back Mode:
                    </label>
                    <select
                      value={form.backContentModeOverride}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          backContentModeOverride: e.target.value as ExpFormState["backContentModeOverride"],
                        }))
                      }
                      className={INK_INPUT_CLASS}
                    >
                      <option value="inherit">Use Global</option>
                      <option value="auto">Auto Smart</option>
                      <option value="impact">Impact Bullets</option>
                      <option value="overview">Overview Summary</option>
                      <option value="both">Overview + Impact</option>
                      <option value="skills">Skills Matrix</option>
                      <option value="custom">Custom Note</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Back Layout:
                    </label>
                    <select
                      value={form.backLayoutOverride}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          backLayoutOverride: e.target.value as ExpFormState["backLayoutOverride"],
                        }))
                      }
                      className={INK_INPUT_CLASS}
                    >
                      <option value="inherit">Use Global</option>
                      <option value="editorial">Editorial Classic</option>
                      <option value="cards">Mini Cards</option>
                      <option value="dossier">Spec Sheet</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Back Theme:
                    </label>
                    <select
                      value={form.backThemeOverride}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          backThemeOverride: e.target.value as ExpFormState["backThemeOverride"],
                        }))
                      }
                      className={INK_INPUT_CLASS}
                    >
                      <option value="inherit">Use Global</option>
                      <option value="obsidian">Obsidian Dark</option>
                      <option value="paper">Warm Cream</option>
                      <option value="emerald">Deep Emerald</option>
                      <option value="glass">Smoked Slate</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Custom Pass Back Note (Optional):
                    </label>
                    <input
                      type="text"
                      value={form.backCustomNote}
                      onChange={(e) => setForm((p) => ({ ...p, backCustomNote: e.target.value }))}
                      placeholder="Specific note shown when mode is Custom..."
                      className={INK_INPUT_CLASS}
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <label className="flex-1 block">
                      <span className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Ribbon Color:
                      </span>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={form.ribbonColor || (form.isCurrent ? "#065f46" : "#1c1e24")}
                          onChange={(e) => setForm((p) => ({ ...p, ribbonColor: e.target.value }))}
                          className="w-8 h-8 rounded border border-black/20 cursor-pointer shrink-0"
                        />
                        {form.ribbonColor && (
                          <button
                            type="button"
                            onClick={() => setForm((p) => ({ ...p, ribbonColor: "", ribbonInkColor: "" }))}
                            className="text-[10px] font-bold text-rose-600 hover:underline cursor-pointer"
                          >
                            Auto
                          </button>
                        )}
                      </div>
                    </label>

                    <label className="flex-1 block">
                      <span className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Ribbon Text Ink:
                      </span>
                      <input
                        type="color"
                        value={form.ribbonInkColor || (form.isCurrent ? "#a7f3d0" : "#a89f91")}
                        onChange={(e) => setForm((p) => ({ ...p, ribbonInkColor: e.target.value }))}
                        className="w-8 h-8 rounded border border-black/20 cursor-pointer"
                      />
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: LIVE HANGING ID CARD PREVIEW (5 cols) */}
            <div className="lg:col-span-5 space-y-3 lg:sticky lg:top-0" data-preview-canvas="true">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-black uppercase tracking-wider text-[var(--muted-foreground)]">
                  Live ID Card Preview
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setModalPreviewFlipped((v) => !v)}
                    className="px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[var(--divider)] font-mono text-[9.5px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCw className="w-3 h-3" />
                    <span>{modalPreviewFlipped ? "Front" : "Back"}</span>
                  </button>
                </div>
              </div>

              <div
                className={`rounded-2xl border p-5 flex items-center justify-center transition-colors ${
                  modalPreviewDark
                    ? "bg-[#0D0E15] border-white/15"
                    : "bg-[#FAF8F3] border-black/15"
                }`}
              >
                <div className="w-[268px] h-[396px] rounded-[16px] overflow-hidden shadow-[0_18px_36px_-14px_rgba(0,0,0,0.4)] relative">
                  {modalPreviewFlipped ? (
                    <WorkPassBackFace
                      exp={modalPreviewExp}
                      personal={portfolio.personal}
                      highlights={modalHighlights}
                      skills={modalSkills}
                      isPreview
                    />
                  ) : (
                    <div
                      className={`relative h-full w-full flex flex-col justify-between p-4 pt-5 select-none ${
                        modalPreviewDark
                          ? "bg-[#191B26] text-[#F5F5F4]"
                          : "bg-[#FAF8F3] text-[#171717]"
                      }`}
                    >
                      <div
                        className="absolute top-0 inset-x-0 h-1.5"
                        style={{ backgroundColor: modalAccent }}
                      />
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-2 rounded-[10px] border border-dashed ${
                          modalPreviewDark ? "border-white/12" : "border-black/10"
                        }`}
                      />

                      <div className="relative flex flex-col gap-2.5 pt-1 min-h-0">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full font-mono text-[9.5px] font-black uppercase tracking-[0.12em] leading-none border ${
                              form.isCurrent
                                ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-700"
                                : "bg-stone-500/10 border-stone-500/25 opacity-80"
                            }`}
                            style={
                              form.isCurrent && modalPreviewDark
                                ? { color: "#6ee7b7" }
                                : undefined
                            }
                          >
                            {form.isCurrent && (
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            )}
                            <span>{form.isCurrent ? "Current" : "Archive"}</span>
                          </span>
                          <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] opacity-70 truncate">
                            {form.type || "Experience"}
                          </span>
                        </div>

                        <div className="space-y-0.5">
                          <div className="font-mono text-[12px] font-black uppercase tracking-[0.06em] truncate">
                            {modalPreviewExp.company}
                          </div>
                          {modalPreviewExp.location && (
                            <div className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold opacity-70 truncate max-w-full">
                              <MapPin className="w-2.5 h-2.5 shrink-0" style={{ color: modalAccent }} />
                              <span className="truncate">{modalPreviewExp.location}</span>
                            </div>
                          )}
                        </div>

                        <h4
                          className="text-[19px] font-extrabold tracking-[-0.025em] leading-[1.12] line-clamp-2"
                          style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif" }}
                        >
                          {modalPreviewExp.role}
                        </h4>

                        <div
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-mono text-[10.5px] font-bold leading-none max-w-full self-start"
                          style={{
                            borderColor: `${modalAccent}66`,
                            backgroundColor: `${modalAccent}1A`,
                          }}
                        >
                          <Calendar className="w-3 h-3 shrink-0" style={{ color: modalAccent }} />
                          <span className="truncate">{modalFormattedPeriod}</span>
                        </div>

                        {modalPreviewExp.description && (
                          <p className="text-[11.5px] leading-[1.42] opacity-80 line-clamp-2">
                            {modalPreviewExp.description}
                          </p>
                        )}

                        {modalHighlights[0] && (
                          <div
                            className="rounded-lg border-l-[3px] px-2.5 py-1.5 text-[10.5px] font-medium leading-[1.35] line-clamp-2"
                            style={{
                              borderLeftColor: modalAccent,
                              backgroundColor: modalPreviewDark
                                ? "rgba(255,255,255,0.06)"
                                : "rgba(0,0,0,0.04)",
                            }}
                          >
                            {modalHighlights[0]}
                          </div>
                        )}

                        {modalSkills.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1 pt-0.5">
                            {modalSkills.slice(0, 3).map((sk) => (
                              <span
                                key={sk}
                                className={`px-1.5 py-0.5 rounded border font-mono text-[9px] font-bold leading-none ${
                                  modalPreviewDark
                                    ? "bg-[#0D0E15] border-white/15"
                                    : "bg-white border-black/15"
                                }`}
                              >
                                {sk}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div
                        className={`relative pt-2 border-t flex items-center justify-between gap-2 ${
                          modalPreviewDark ? "border-white/15" : "border-black/10"
                        }`}
                      >
                        <div className="font-signature text-[17px] leading-none truncate">
                          {portfolio.personal?.name || "Harsh Aryan"}
                        </div>
                        <span className="px-2 py-0.5 rounded-full border border-current/20 font-mono text-[8.5px] font-bold uppercase opacity-75">
                          Flip
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <p className="font-mono text-[10px] text-center text-[var(--muted-foreground)]">
                First highlight line appears right on the front of the card.
              </p>
            </div>
            </div>

            <div className="pt-3 border-t border-[var(--divider)] flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className={INK_BUTTON_SECONDARY}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveRole}
                disabled={!form.role.trim() || !form.company.trim()}
                className={INK_BUTTON_PRIMARY}
              >
                <Check className="w-4 h-4" />
                <span>{editingId ? "Update Stop" : "Save Stop"}</span>
              </button>
            </div>
          </div>
        </div>
        );
      })()}
    </div>
  );
}
