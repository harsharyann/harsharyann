"use client";

import React, { useState } from "react";
import {
  Briefcase,
  Plus,
  Trash2,
  Edit,
  X,
  Check,
  Milestone as MilestoneIcon,
  BarChart3,
  Eye,
  EyeOff,
} from "lucide-react";
import {
  ADMIN_PALETTE_COLORS,
  BaseTabProps,
  INK_CARD_CLASS,
  INK_INPUT_CLASS,
  INK_BUTTON_PRIMARY,
  INK_BUTTON_SECONDARY,
} from "../shared";
import { Experience, TimelineMilestone } from "@/data/portfolioData";

export function CareerTab({
  portfolio,
  setPortfolio,
  saveInstantly,
}: BaseTabProps) {
  const [careerSubView, setCareerSubView] = useState<"experience" | "trajectory" | "benchmarks">("experience");
  const [expStationFilter, setExpStationFilter] = useState<"all" | "current" | "past">("all");

  // Experience Modal State
  const [isExpModalOpen, setIsExpModalOpen] = useState(false);
  const [editingExpId, setEditingExpId] = useState<string | null>(null);
  const [expForm, setExpForm] = useState<Experience>({
    id: "",
    role: "",
    company: "",
    companyUrl: "",
    location: "Remote",
    period: "2024 — Present",
    type: "Academic & Mentorship",
    isCurrent: true,
    description: "",
    highlights: [],
    skillsUsed: [],
  });
  const [expHighlightInput, setExpHighlightInput] = useState("");
  const [expSkillsInput, setExpSkillsInput] = useState("");

  // Milestone Modal State
  const [isMilestoneModalOpen, setIsMilestoneModalOpen] = useState(false);
  const [editingMilestoneId, setEditingMilestoneId] = useState<string | null>(null);
  const [milestoneForm, setMilestoneForm] = useState<TimelineMilestone>({
    phaseNumber: "01",
    period: "2023 — 2024",
    title: "",
    subtitle: "",
    description: "",
    status: "active",
    statusLabel: "",
  });

  // ── Experience Handlers ──
  const openNewExpModal = () => {
    setEditingExpId(null);
    setExpForm({
      id: `exp-${Date.now()}`,
      role: "",
      company: "",
      companyUrl: "",
      location: "Chennai, India",
      period: "2024 — Present",
      type: "Academic & Mentorship",
      isCurrent: true,
      description: "",
      highlights: [],
      skillsUsed: [],
    });
    setExpHighlightInput("");
    setExpSkillsInput("");
    setIsExpModalOpen(true);
  };

  const openEditExpModal = (exp: Experience) => {
    setEditingExpId(exp.id);
    setExpForm({ ...exp });
    setExpHighlightInput((exp.highlights || []).join("\n"));
    setExpSkillsInput((exp.skillsUsed || []).join(", "));
    setIsExpModalOpen(true);
  };

  const handleSaveExp = () => {
    if (!expForm.role.trim() || !expForm.company.trim()) {
      alert("Role and Company are required.");
      return;
    }

    const currentList = portfolio.experiences || [];
    let updatedList: Experience[];

    if (editingExpId) {
      updatedList = currentList.map((e) => (e.id === editingExpId ? expForm : e));
    } else {
      updatedList = [expForm, ...currentList];
    }

    const updated = { ...portfolio, experiences: updatedList };
    setPortfolio(updated);
    setIsExpModalOpen(false);
    void saveInstantly(updated, editingExpId ? "Experience role updated!" : "New role added!");
  };

  const handleDeleteExp = (id: string) => {
    if (!confirm("Are you sure you want to delete this experience?")) return;
    const currentList = portfolio.experiences || [];
    const updatedList = currentList.filter((e) => e.id !== id);
    const updated = { ...portfolio, experiences: updatedList };
    setPortfolio(updated);
    void saveInstantly(updated, "Experience removed.");
  };

  // ── Milestone Handlers ──
  const openNewMilestoneModal = () => {
    setEditingMilestoneId(null);
    const count = (portfolio.milestones || []).length;
    setMilestoneForm({
      phaseNumber: String(count + 1).padStart(2, "0"),
      period: "2024 — Present",
      title: "",
      subtitle: "",
      description: "",
      status: "active",
      statusLabel: "",
    });
    setIsMilestoneModalOpen(true);
  };

  const openEditMilestoneModal = (m: TimelineMilestone, idx: number) => {
    setEditingMilestoneId(String(idx));
    setMilestoneForm({ ...m });
    setIsMilestoneModalOpen(true);
  };

  const handleSaveMilestone = () => {
    if (!milestoneForm.title.trim()) {
      alert("Milestone Title is required.");
      return;
    }

    const currentList = [...(portfolio.milestones || [])];
    if (editingMilestoneId !== null) {
      const idx = parseInt(editingMilestoneId, 10);
      currentList[idx] = milestoneForm;
    } else {
      currentList.push(milestoneForm);
    }

    const updated = { ...portfolio, milestones: currentList };
    setPortfolio(updated);
    setIsMilestoneModalOpen(false);
    void saveInstantly(updated, "Milestone roadmap updated!");
  };

  const handleDeleteMilestone = (idx: number) => {
    if (!confirm("Are you sure you want to delete this phase?")) return;
    const currentList = (portfolio.milestones || []).filter((_, i) => i !== idx);
    const updated = { ...portfolio, milestones: currentList };
    setPortfolio(updated);
    void saveInstantly(updated, "Milestone phase removed.");
  };

  // ── Quick Stat Handlers ──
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

  return (
    <div className="space-y-6">
      {/* ── TOP SECTION HEADING & CONTROLS ── */}
      <div className={`${INK_CARD_CLASS} space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-sky-300 border-2 border-black shadow-[2.5px_2.5px_0_#000]">
              <Briefcase className="w-4 h-4 text-black" />
            </span>
            <div>
              <span className="block font-mono text-[10px] font-black uppercase tracking-widest text-sky-700">
                Trajectory &amp; Benchmarks
              </span>
              <h2 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-black uppercase text-stone-900 leading-none">
                Career &amp; Development Hub
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* 3-Segment Switcher */}
            <div className="inline-flex p-1 rounded-full bg-[#faf7f0] border-2 border-black shadow-[2px_2px_0_#000]">
              <button
                type="button"
                onClick={() => setCareerSubView("experience")}
                className={`px-3 py-1.5 rounded-full font-mono text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  careerSubView === "experience"
                    ? "bg-sky-300 text-black border border-black font-black shadow-2xs"
                    : "text-stone-600 hover:text-black"
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>Experiences</span>
              </button>
              <button
                type="button"
                onClick={() => setCareerSubView("trajectory")}
                className={`px-3 py-1.5 rounded-full font-mono text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  careerSubView === "trajectory"
                    ? "bg-indigo-600 text-white border border-slate-900 font-black shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <MilestoneIcon className="w-3.5 h-3.5" />
                <span>Roadmap</span>
              </button>
              <button
                type="button"
                onClick={() => setCareerSubView("benchmarks")}
                className={`px-3 py-1.5 rounded-full font-mono text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  careerSubView === "benchmarks"
                    ? "bg-emerald-300 text-black border border-black font-black shadow-2xs"
                    : "text-stone-600 hover:text-black"
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Benchmarks</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => void saveInstantly(portfolio, "Career headings & benchmarks saved!")}
              className={INK_BUTTON_PRIMARY}
            >
              <Check className="w-3.5 h-3.5" />
              <span>Save Career</span>
            </button>
          </div>
        </div>

        {/* Embedded Section Titles Editor */}
        <div className="pt-3 border-t-2 border-black/10 grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
              Section Title (Displayed on Live Site):
            </label>
            <input
              type="text"
              value={portfolio.personal?.experienceTitle ?? "WORK & LEADERSHIP"}
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, experienceTitle: e.target.value },
                }))
              }
              placeholder="WORK & LEADERSHIP"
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
                portfolio.personal?.experienceSubtitle ??
                "A chronological flight track of engineering leadership, academic mentorship, and industry contributions."
              }
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, experienceSubtitle: e.target.value },
                }))
              }
              placeholder="A chronological flight track..."
              className={INK_INPUT_CLASS}
            />
          </div>
        </div>
      </div>

      {/* ── 1. WORK EXPERIENCES SUB-VIEW ── */}
      {careerSubView === "experience" && (
        <div className="space-y-4">
          <div className={`${INK_CARD_CLASS} !p-4 flex flex-wrap items-center justify-between gap-3`}>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-xs font-black uppercase text-stone-600">Filter:</span>
              {[
                { id: "all", label: `All (${(portfolio.experiences || []).length})` },
                {
                  id: "current",
                  label: `🟢 Current (${(portfolio.experiences || []).filter((e) => e.isCurrent).length})`,
                },
                {
                  id: "past",
                  label: `Past (${(portfolio.experiences || []).filter((e) => !e.isCurrent).length})`,
                },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setExpStationFilter(f.id as "all" | "current" | "past")}
                  className={`px-3 py-1 rounded-full font-mono text-xs font-bold border-[1.5px] transition-all cursor-pointer ${
                    expStationFilter === f.id
                      ? "bg-sky-300 text-black border-black font-black shadow-[2px_2px_0_#000]"
                      : "text-stone-700 hover:text-black bg-[#faf7f0] border-black/20"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const nextVal = portfolio.personal?.showExperienceSection === false;
                  const updated = {
                    ...portfolio,
                    personal: { ...portfolio.personal, showExperienceSection: nextVal },
                  };
                  setPortfolio(updated);
                  void saveInstantly(
                    updated,
                    nextVal ? "Work & Leadership section shown!" : "Work & Leadership section hidden!"
                  );
                }}
                className={`px-3 py-1.5 rounded-full font-mono text-[10.5px] font-black uppercase border-2 border-slate-900 flex items-center gap-1.5 cursor-pointer transition-all ${
                  portfolio.personal?.showExperienceSection !== false
                    ? "bg-emerald-200 text-slate-900 shadow-[2px_2px_0_#0f172a]"
                    : "bg-slate-200 text-slate-600"
                }`}
              >
                {portfolio.personal?.showExperienceSection !== false ? (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>Section Visible</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Section Hidden</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={openNewExpModal}
                className={INK_BUTTON_PRIMARY}
              >
                <Plus className="w-4 h-4 stroke-[3]" />
                <span>Add Role</span>
              </button>
            </div>
          </div>

          {/* Experience Cards Grid */}
          <div className="space-y-4">
            {(portfolio.experiences || [])
              .filter((e) => {
                if (expStationFilter === "current") return e.isCurrent;
                if (expStationFilter === "past") return !e.isCurrent;
                return true;
              })
              .map((exp) => (
                <div
                  key={exp.id}
                  className={`${INK_CARD_CLASS} space-y-3`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-black/10">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-black uppercase border-[1.5px] border-black ${
                          exp.isCurrent
                            ? "bg-emerald-300 text-black"
                            : "bg-stone-200 text-stone-800"
                        }`}
                      >
                        {exp.isCurrent ? "🟢 Active Role" : "Past Role"}
                      </span>
                      {exp.type && (
                        <span className="px-2 py-0.5 rounded-full bg-sky-100 border border-sky-300 font-mono text-[10px] font-bold text-sky-900">
                          {exp.type}
                        </span>
                      )}
                      <span className="font-mono text-xs text-stone-600 font-bold">
                        {exp.period}
                      </span>
                      <span className="font-mono text-xs text-stone-400">•</span>
                      <span className="font-mono text-xs text-stone-600">
                        {exp.location}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditExpModal(exp)}
                        className="p-2 rounded-xl bg-indigo-100 hover:bg-indigo-200 border-[1.5px] border-slate-900 text-slate-900 cursor-pointer shadow-[1.5px_1.5px_0_#0f172a]"
                        title="Edit Role"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteExp(exp.id)}
                        className="p-2 rounded-xl bg-rose-100 hover:bg-rose-300 border-[1.5px] border-black text-black cursor-pointer shadow-[1.5px_1.5px_0_#000]"
                        title="Delete Role"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-['Space_Grotesk'] text-lg font-black uppercase text-slate-900">
                      {exp.role}
                    </h3>
                    <p className="font-mono text-xs font-bold text-indigo-600 mt-0.5">
                      @ {exp.company}
                    </p>
                  </div>

                  {exp.description && (
                    <p className="font-mono text-xs text-stone-600 leading-relaxed">
                      {exp.description}
                    </p>
                  )}

                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="space-y-1 pt-1">
                      {exp.highlights.map((h, hIdx) => (
                        <li
                          key={hIdx}
                          className="font-mono text-xs text-stone-700 flex items-start gap-2"
                        >
                          <span className="text-indigo-500 font-black">✦</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {exp.skillsUsed && exp.skillsUsed.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-black/10">
                      {exp.skillsUsed.map((s, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2.5 py-0.5 rounded-full bg-[#faf7f0] border border-black/20 font-mono text-[10px] font-bold text-stone-800"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      )}

      {/* ── 2. DEVELOPMENT TRAJECTORY ROADMAP SUB-VIEW ── */}
      {careerSubView === "trajectory" && (
        <div className="space-y-4">
          <div className={`${INK_CARD_CLASS} !p-4 flex flex-wrap items-center justify-between gap-3`}>
            <div>
              <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                Roadmap Milestones ({portfolio.milestones?.length || 0} Phases)
              </h3>
              <p className="font-mono text-xs text-stone-600">
                Phase-by-phase narrative journey of research, engineering, and product achievements.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const nextVal = portfolio.personal?.showDevelopmentTrajectory === false;
                  const updated = {
                    ...portfolio,
                    personal: { ...portfolio.personal, showDevelopmentTrajectory: nextVal },
                  };
                  setPortfolio(updated);
                  void saveInstantly(
                    updated,
                    nextVal
                      ? "Development Trajectory section shown on live site!"
                      : "Development Trajectory section hidden on live site!"
                  );
                }}
                className={`px-3.5 py-2 rounded-full font-mono text-[10.5px] font-black uppercase border-2 border-slate-900 flex items-center gap-1.5 cursor-pointer transition-all ${
                  portfolio.personal?.showDevelopmentTrajectory !== false
                    ? "bg-emerald-200 text-slate-900 shadow-[2px_2px_0_#0f172a]"
                    : "bg-slate-200 text-slate-600"
                }`}
              >
                {portfolio.personal?.showDevelopmentTrajectory !== false ? (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>Trajectory Visible</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Trajectory Hidden</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={openNewMilestoneModal}
                className={INK_BUTTON_PRIMARY}
              >
                <Plus className="w-4 h-4 stroke-[3]" />
                <span>Add Phase</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {(portfolio.milestones || []).map((m, idx) => (
              <div
                key={idx}
                className={`${INK_CARD_CLASS} space-y-3 flex flex-col justify-between`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between pb-2 border-b border-black/10">
                    <div className="flex items-center gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-indigo-600 text-white border border-slate-900 font-mono text-[10px] font-black uppercase">
                        Phase {m.phaseNumber || String(idx + 1).padStart(2, "0")}
                      </span>
                      {m.status && (
                        <span className="px-2 py-0.5 rounded-full bg-sky-100 border border-sky-300 font-mono text-[9px] font-bold uppercase text-sky-900">
                          {m.statusLabel || m.status}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEditMilestoneModal(m, idx)}
                        className="p-1.5 rounded-xl bg-indigo-100 hover:bg-indigo-200 border border-slate-900 text-slate-900 cursor-pointer"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteMilestone(idx)}
                        className="p-1.5 rounded-xl bg-rose-100 hover:bg-rose-300 border border-black text-black cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <span className="font-mono text-[11px] text-stone-500 font-bold block">
                    {m.period}
                  </span>

                  <h4 className="font-mono font-black text-sm text-stone-900 leading-snug">
                    {m.title}
                  </h4>

                  {m.subtitle && (
                    <p className="font-mono text-xs text-indigo-600 font-bold">
                      {m.subtitle}
                    </p>
                  )}

                  {m.description && (
                    <p className="font-mono text-xs text-stone-600 leading-relaxed line-clamp-3">
                      {m.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── 3. IMPACT BENCHMARKS SUB-VIEW ── */}
      {careerSubView === "benchmarks" && (
        <div className="space-y-4">
          <div className={`${INK_CARD_CLASS} !p-4 flex flex-wrap items-center justify-between gap-3`}>
            <div>
              <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                Key Benchmarks &amp; Stat Capsules ({portfolio.quickStats?.length || 0})
              </h3>
              <p className="font-mono text-xs text-stone-600">
                Numerical metrics rendered directly underneath the Bio and Statement plaques.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleAddQuickStat}
                className={INK_BUTTON_SECONDARY}
              >
                <Plus className="w-4 h-4 stroke-[3]" />
                <span>Add Stat Capsule</span>
              </button>
              <button
                type="button"
                onClick={() => void saveInstantly(portfolio, "Benchmarks saved!")}
                className={INK_BUTTON_PRIMARY}
              >
                <Check className="w-3.5 h-3.5" />
                <span>Save Benchmarks</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(portfolio.quickStats || []).map((stat, idx) => {
              const colorObj =
                ADMIN_PALETTE_COLORS.find((c) => c.id === stat.color) ||
                ADMIN_PALETTE_COLORS[idx % ADMIN_PALETTE_COLORS.length];

              return (
                <div
                  key={idx}
                  className={`${INK_CARD_CLASS} !p-4 space-y-2.5`}
                  style={{ boxShadow: `4px 4px 0 ${colorObj.hex}` }}
                >
                  <div className="flex items-center justify-between pb-2 border-b border-black/10">
                    <span
                      className="px-2 py-0.5 rounded-full border border-black font-mono text-[10px] font-black uppercase text-black"
                      style={{ backgroundColor: `${colorObj.hex}44` }}
                    >
                      {stat.icon || "✨"} STAT #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDeleteQuickStat(idx)}
                      className="p-1.5 rounded-lg bg-rose-100 hover:bg-rose-300 border border-black text-black cursor-pointer"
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

                    <div>
                      <label className="block font-mono text-[10px] font-bold text-stone-600 mb-1">
                        Color:
                      </label>
                      <div className="flex flex-wrap gap-1">
                        {ADMIN_PALETTE_COLORS.slice(0, 6).map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => {
                              const next = [...(portfolio.quickStats || [])];
                              next[idx] = { ...next[idx], color: c.id };
                              setPortfolio((prev) => ({ ...prev, quickStats: next }));
                            }}
                            className={`w-5 h-5 rounded-full border-2 cursor-pointer ${
                              (stat.color || "amber") === c.id ? "border-black scale-110" : "border-black/20"
                            }`}
                            style={{ backgroundColor: c.hex }}
                            title={c.name}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── EXPERIENCE ADD/EDIT MODAL ── */}
      {isExpModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl bg-[#fffdf8] rounded-3xl border-2 border-black shadow-[8px_8px_0_#000] p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b-2 border-black/10">
              <h3 className="font-['Space_Grotesk'] text-lg font-black uppercase text-stone-900">
                {editingExpId ? "Edit Work Role" : "Add Work Role"}
              </h3>
              <button
                type="button"
                onClick={() => setIsExpModalOpen(false)}
                className="w-8 h-8 rounded-full bg-rose-100 hover:bg-rose-300 border border-black flex items-center justify-center text-black cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Role Title *:</label>
                  <input
                    type="text"
                    value={expForm.role}
                    onChange={(e) => setExpForm({ ...expForm, role: e.target.value })}
                    placeholder="e.g. Teaching Assistant"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Company / Institution *:</label>
                  <input
                    type="text"
                    value={expForm.company}
                    onChange={(e) => setExpForm({ ...expForm, company: e.target.value })}
                    placeholder="e.g. IIT Madras"
                    className={INK_INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Organization Website URL:</label>
                  <input
                    type="text"
                    value={expForm.companyUrl || ""}
                    onChange={(e) => setExpForm({ ...expForm, companyUrl: e.target.value })}
                    placeholder="https://www.iitm.ac.in"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Engagement Type:</label>
                  <input
                    type="text"
                    value={expForm.type || ""}
                    onChange={(e) => setExpForm({ ...expForm, type: e.target.value })}
                    placeholder="Academic & Mentorship / Internship"
                    className={INK_INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Period:</label>
                  <input
                    type="text"
                    value={expForm.period}
                    onChange={(e) => setExpForm({ ...expForm, period: e.target.value })}
                    placeholder="2024 — Present"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Location:</label>
                  <input
                    type="text"
                    value={expForm.location || ""}
                    onChange={(e) => setExpForm({ ...expForm, location: e.target.value })}
                    placeholder="Chennai, India"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Role Status:</label>
                  <button
                    type="button"
                    onClick={() => setExpForm({ ...expForm, isCurrent: !expForm.isCurrent })}
                    className={`w-full py-2.5 px-3 rounded-xl border-[1.5px] border-black font-black cursor-pointer transition-all ${
                      expForm.isCurrent
                        ? "bg-emerald-300 text-black"
                        : "bg-stone-200 text-stone-700"
                    }`}
                  >
                    {expForm.isCurrent ? "🟢 Current Active Role" : "Past Role"}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">Role Description:</label>
                <textarea
                  rows={2}
                  value={expForm.description}
                  onChange={(e) => setExpForm({ ...expForm, description: e.target.value })}
                  placeholder="Overview of scope and impact"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">
                  Bullet Highlights (One bullet per line):
                </label>
                <textarea
                  rows={3}
                  value={expHighlightInput}
                  onChange={(e) => {
                    setExpHighlightInput(e.target.value);
                    const list = e.target.value.split("\n").map((s) => s.trim()).filter(Boolean);
                    setExpForm({ ...expForm, highlights: list });
                  }}
                  placeholder="Mentored 100+ students&#10;Hosted interactive Python clinics"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">
                  Skills Used (Comma separated):
                </label>
                <input
                  type="text"
                  value={expSkillsInput}
                  onChange={(e) => {
                    setExpSkillsInput(e.target.value);
                    const list = e.target.value.split(",").map((s) => s.trim()).filter(Boolean);
                    setExpForm({ ...expForm, skillsUsed: list });
                  }}
                  placeholder="Python, Algorithms, Data Structures"
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t-2 border-black/10 font-mono text-xs">
              <button
                type="button"
                onClick={() => setIsExpModalOpen(false)}
                className={INK_BUTTON_SECONDARY}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveExp}
                className={INK_BUTTON_PRIMARY}
              >
                Save Role
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── MILESTONE ADD/EDIT MODAL ── */}
      {isMilestoneModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-xl bg-[#fffdf8] rounded-3xl border-2 border-black shadow-[8px_8px_0_#000] p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b-2 border-black/10">
              <h3 className="font-['Space_Grotesk'] text-lg font-black uppercase text-stone-900">
                {editingMilestoneId !== null ? "Edit Trajectory Phase" : "Add Trajectory Phase"}
              </h3>
              <button
                type="button"
                onClick={() => setIsMilestoneModalOpen(false)}
                className="w-8 h-8 rounded-full bg-rose-100 hover:bg-rose-300 border border-black flex items-center justify-center text-black cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Phase #:</label>
                  <input
                    type="text"
                    value={milestoneForm.phaseNumber}
                    onChange={(e) => setMilestoneForm({ ...milestoneForm, phaseNumber: e.target.value })}
                    placeholder="01"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Period:</label>
                  <input
                    type="text"
                    value={milestoneForm.period}
                    onChange={(e) => setMilestoneForm({ ...milestoneForm, period: e.target.value })}
                    placeholder="Foundations"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Status:</label>
                  <select
                    value={milestoneForm.status || "active"}
                    onChange={(e) => setMilestoneForm({ ...milestoneForm, status: e.target.value })}
                    className={INK_INPUT_CLASS}
                  >
                    <option value="completed">Completed</option>
                    <option value="active">Active</option>
                    <option value="next">Next</option>
                    <option value="planned">Planned</option>
                    <option value="research">Research</option>
                  </select>
                </div>
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Status Label:</label>
                  <input
                    type="text"
                    value={milestoneForm.statusLabel || ""}
                    onChange={(e) => setMilestoneForm({ ...milestoneForm, statusLabel: e.target.value })}
                    placeholder="IN PROGRESS"
                    className={INK_INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">Phase Title *:</label>
                <input
                  type="text"
                  value={milestoneForm.title}
                  onChange={(e) => setMilestoneForm({ ...milestoneForm, title: e.target.value })}
                  placeholder="e.g. Modern AI Systems & Interactive Tools"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">Subtitle:</label>
                <input
                  type="text"
                  value={milestoneForm.subtitle || ""}
                  onChange={(e) => setMilestoneForm({ ...milestoneForm, subtitle: e.target.value })}
                  placeholder="e.g. Full-Stack AI Prototypes & Deployment"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">Description:</label>
                <textarea
                  rows={3}
                  value={milestoneForm.description}
                  onChange={(e) => setMilestoneForm({ ...milestoneForm, description: e.target.value })}
                  placeholder="Detailed phase narrative..."
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t-2 border-black/10 font-mono text-xs">
              <button
                type="button"
                onClick={() => setIsMilestoneModalOpen(false)}
                className={INK_BUTTON_SECONDARY}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveMilestone}
                className={INK_BUTTON_PRIMARY}
              >
                Save Phase
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
