"use client";

import React, { useMemo, useState } from "react";
import {
  Briefcase,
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
  Sparkles,
} from "lucide-react";
import { Experience } from "@/data/portfolioData";
import {
  BaseTabProps,
  INK_CARD_CLASS,
  INK_SUBCARD_CLASS,
  INK_INPUT_CLASS,
  INK_BUTTON_PRIMARY,
  INK_BUTTON_SECONDARY,
} from "../shared";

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
}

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
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ExpFormState>(EMPTY_FORM);

  const experiences = portfolio.experiences || [];
  const isVisible = portfolio.personal?.showExperienceSection !== false;

  const isCurrentRole = (exp: Experience) =>
    exp.isCurrent === true || Boolean(exp.period && /present|current|now|active/i.test(exp.period));

  // Chronological order: Earliest start -> Latest -> Active/Current last
  const chronologicalList = useMemo(() => {
    return [...experiences].sort((a, b) => {
      const aCurr = isCurrentRole(a);
      const bCurr = isCurrentRole(b);
      if (aCurr !== bCurr) return aCurr ? 1 : -1;
      const startDiff = parseStartYear(a.period) - parseStartYear(b.period);
      if (startDiff !== 0) return startDiff;
      return parseEndYear(a.period) - parseEndYear(b.period);
    });
  }, [experiences]);

  const filteredList = useMemo(() => {
    if (filterMode === "current") return chronologicalList.filter(isCurrentRole);
    if (filterMode === "past") return chronologicalList.filter((e) => !isCurrentRole(e));
    return chronologicalList;
  }, [chronologicalList, filterMode]);

  const openAddModal = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      id: `exp-${Date.now()}`,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (exp: Experience) => {
    setEditingId(exp.id);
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
    const updated = {
      ...portfolio,
      experiences: experiences.filter((item) => item.id !== id),
    };
    setPortfolio(updated);
    void saveInstantly(updated, "Removed career journey entry.");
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

  return (
    <div className="space-y-6">
      {/* ── HEADER & LIVE CONTROLS ── */}
      <div className={`${INK_CARD_CLASS} space-y-5`}>
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-900/10 dark:border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-500 text-white flex items-center justify-center shadow-sm shrink-0">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-['Space_Grotesk'] text-lg sm:text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white">
                Work &amp; Career Journey
              </h2>
              <p className="font-mono text-xs text-slate-600 dark:text-slate-400">
                Renders as an interactive chronological story track inside Chapter 01 (About).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleToggleVisibility}
              className={`px-3.5 py-2 rounded-xl font-mono text-xs font-black uppercase tracking-wider border transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                isVisible
                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40"
                  : "bg-slate-200/80 dark:bg-white/10 text-slate-600 dark:text-slate-300 border-slate-400/30"
              }`}
            >
              {isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>{isVisible ? "Visible on About" : "Hidden"}</span>
            </button>

            <button type="button" onClick={openAddModal} className={INK_BUTTON_PRIMARY}>
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Add Journey Stop</span>
            </button>
          </div>
        </div>

        {/* Sub-section Heading & Subtitle */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block font-mono text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Sub-Section Title (About Page):
            </label>
            <input
              type="text"
              value={portfolio.personal?.experienceTitle ?? "CAREER JOURNEY"}
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, experienceTitle: e.target.value },
                }))
              }
              placeholder="CAREER JOURNEY"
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
                "Chronological story track from earliest roles to what I am building today."
              }
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, experienceSubtitle: e.target.value },
                }))
              }
              placeholder="Chronological track from start to now..."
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

        <button
          type="button"
          onClick={() => void saveInstantly(portfolio, "Work & Journey headings saved!")}
          className={INK_BUTTON_SECONDARY}
        >
          <Check className="w-3.5 h-3.5 text-emerald-600" />
          <span>Save Headings</span>
        </button>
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
            return (
              <div key={exp.id || idx} className={`${INK_CARD_CLASS} space-y-3.5 flex flex-col justify-between`}>
                <div className="space-y-3">
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-900/10 dark:border-white/10">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-black uppercase ${
                            curr
                              ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/35"
                              : "bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/35"
                          }`}
                        >
                          {curr ? "● LIVE NOW" : `STEP ${String(idx + 1).padStart(2, "0")}`}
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

                    <div className="flex items-center gap-1.5 shrink-0">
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
                        onClick={() => handleDeleteRole(exp.id)}
                        className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-600 dark:text-rose-300 cursor-pointer transition-colors"
                        title="Delete Role"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-sky-500" />
                      {exp.period}
                    </span>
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

      {/* ── ADD / EDIT MODAL ── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl rounded-3xl bg-white dark:bg-[#111520] border-2 border-slate-900 dark:border-white/30 shadow-2xl p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-900/10 dark:border-white/10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-sky-500" />
                <h3 className="font-['Space_Grotesk'] text-lg font-black uppercase text-slate-900 dark:text-white">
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

            <div className="space-y-3.5 font-mono text-xs">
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

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Timeframe *:
                  </label>
                  <input
                    type="text"
                    value={form.period}
                    onChange={(e) => setForm((p) => ({ ...p, period: e.target.value }))}
                    placeholder="2026 – Present"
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
                    placeholder="Internship / Freelance"
                    className={INK_INPUT_CLASS}
                  />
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
                    onChange={(e) => setForm((p) => ({ ...p, isCurrent: e.target.checked }))}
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
                  Key Outcomes / Highlights (One per line):
                </label>
                <textarea
                  rows={3}
                  value={form.highlightsText}
                  onChange={(e) => setForm((p) => ({ ...p, highlightsText: e.target.value }))}
                  placeholder={"Built analytics pipelines reducing turnaround by 40%\nAutomated weekly reporting scripts"}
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
            </div>

            <div className="pt-3 border-t border-slate-900/10 dark:border-white/10 flex items-center justify-end gap-2">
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
      )}
    </div>
  );
}
