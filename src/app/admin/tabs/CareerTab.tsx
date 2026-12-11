"use client";

import React, { useState } from "react";
import {
  Briefcase,
  Plus,
  Trash2,
  Edit,
  X,
  Milestone as MilestoneIcon,
  BarChart3,
} from "lucide-react";
import { BaseTabProps } from "../shared";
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
    saveInstantly(updated, editingExpId ? "Experience role updated!" : "New role added!");
  };

  const handleDeleteExp = (id: string) => {
    if (!confirm("Are you sure you want to delete this experience?")) return;
    const currentList = portfolio.experiences || [];
    const updatedList = currentList.filter((e) => e.id !== id);
    const updated = { ...portfolio, experiences: updatedList };
    setPortfolio(updated);
    saveInstantly(updated, "Experience removed.");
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
    saveInstantly(updated, "Milestone roadmap updated!");
  };

  const handleDeleteMilestone = (idx: number) => {
    if (!confirm("Are you sure you want to delete this phase?")) return;
    const currentList = (portfolio.milestones || []).filter((_, i) => i !== idx);
    const updated = { ...portfolio, milestones: currentList };
    setPortfolio(updated);
    saveInstantly(updated, "Milestone phase removed.");
  };

  // ── Quick Stat Handlers ──
  const handleAddQuickStat = () => {
    const newStat = {
      label: "New Benchmark",
      value: "99+",
      sublabel: "Verified Metric",
      color: "amber",
      icon: "Sparkles",
    };
    const updated = {
      ...portfolio,
      quickStats: [...(portfolio.quickStats || []), newStat],
    };
    setPortfolio(updated);
    saveInstantly(updated, "Added new benchmark capsule!");
  };

  const handleDeleteQuickStat = (idx: number) => {
    const updatedStats = (portfolio.quickStats || []).filter((_, i) => i !== idx);
    const updated = { ...portfolio, quickStats: updatedStats };
    setPortfolio(updated);
    saveInstantly(updated, "Benchmark capsule removed.");
  };

  return (
    <div className="space-y-6">
      {/* ── TOP SECTION HEADING & CONTROLS ── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#fffdf8] border-2 border-black shadow-[4px_4px_0_#000] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-sky-300 border-2 border-black shadow-[2px_2px_0_#000]">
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

          {/* 3-Segment Switcher */}
          <div className="inline-flex p-1 rounded-xl bg-stone-100 border border-stone-200">
            <button
              type="button"
              onClick={() => setCareerSubView("experience")}
              className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                careerSubView === "experience"
                  ? "bg-black text-white shadow-xs font-black"
                  : "text-stone-600 hover:text-black"
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Work Experiences</span>
            </button>
            <button
              type="button"
              onClick={() => setCareerSubView("trajectory")}
              className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                careerSubView === "trajectory"
                  ? "bg-black text-white shadow-xs font-black"
                  : "text-stone-600 hover:text-black"
              }`}
            >
              <MilestoneIcon className="w-3.5 h-3.5" />
              <span>Trajectory Roadmap</span>
            </button>
            <button
              type="button"
              onClick={() => setCareerSubView("benchmarks")}
              className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                careerSubView === "benchmarks"
                  ? "bg-black text-white shadow-xs font-black"
                  : "text-stone-600 hover:text-black"
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Impact Benchmarks</span>
            </button>
          </div>
        </div>

        {/* Embedded Section Titles Editor */}
        <div className="pt-3 border-t border-stone-200 grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
              Section Title (Displayed on Live Site):
            </label>
            <input
              type="text"
              value={portfolio.personal?.experienceTitle ?? "WORK STATIONS & LEADERSHIP ROLES"}
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, experienceTitle: e.target.value },
                }))
              }
              placeholder="WORK STATIONS & LEADERSHIP ROLES"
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
                portfolio.personal?.experienceSubtitle ??
                "Chronological work stations, research internships, teaching clinics, and computational leadership roles."
              }
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, experienceSubtitle: e.target.value },
                }))
              }
              placeholder="Chronological work stations..."
              className="w-full px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ── 1. WORK EXPERIENCES SUB-VIEW ── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {careerSubView === "experience" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-stone-200">
            <div className="flex items-center gap-2">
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
                  className={`px-3 py-1 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                    expStationFilter === f.id
                      ? "bg-black text-white shadow-xs font-black"
                      : "text-stone-600 hover:text-black bg-stone-100"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={openNewExpModal}
                className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all cursor-pointer flex items-center gap-1.5"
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
                  className="p-5 sm:p-6 rounded-3xl bg-white border-2 border-black shadow-[3.5px_3.5px_0_#000] space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-200">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-black uppercase border ${
                          exp.isCurrent
                            ? "bg-emerald-100 text-emerald-900 border-emerald-400"
                            : "bg-stone-100 text-stone-700 border-stone-300"
                        }`}
                      >
                        {exp.isCurrent ? "🟢 Active Role" : "Past Role"}
                      </span>
                      <span className="font-mono text-xs text-stone-500 font-bold">
                        {exp.period}
                      </span>
                      <span className="font-mono text-xs text-stone-400">•</span>
                      <span className="font-mono text-xs text-stone-500">
                        {exp.location}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditExpModal(exp)}
                        className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 cursor-pointer"
                        title="Edit Role"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteExp(exp.id)}
                        className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                        title="Delete Role"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-['Space_Grotesk'] text-lg font-black uppercase text-stone-900">
                      {exp.role}
                    </h3>
                    <p className="font-mono text-xs font-bold text-amber-700 mt-0.5">
                      @ {exp.company}
                    </p>
                  </div>

                  {exp.description && (
                    <p className="font-mono text-xs text-stone-600 leading-relaxed">
                      {exp.description}
                    </p>
                  )}

                  {/* Highlights Bullet List */}
                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="space-y-1 pt-1">
                      {exp.highlights.map((h, hIdx) => (
                        <li
                          key={hIdx}
                          className="font-mono text-xs text-stone-600 flex items-start gap-2"
                        >
                          <span className="text-amber-500 font-black">✦</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Skills tags */}
                  {exp.skillsUsed && exp.skillsUsed.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-stone-100">
                      {exp.skillsUsed.map((s, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded-md bg-stone-50 border border-stone-200 font-mono text-[10px] text-stone-700"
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

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ── 2. DEVELOPMENT TRAJECTORY ROADMAP SUB-VIEW ── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {careerSubView === "trajectory" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-2xl bg-white border border-stone-200">
            <div>
              <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                Roadmap Milestones ({portfolio.milestones?.length || 0} Phases)
              </h3>
              <p className="font-mono text-xs text-stone-500">
                Phase-by-phase narrative journey of research, engineering, and product achievements.
              </p>
            </div>

            <button
              type="button"
              onClick={openNewMilestoneModal}
              className="px-4 py-2 rounded-xl bg-black text-white hover:bg-stone-800 font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Add Phase</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {(portfolio.milestones || []).map((m, idx) => (
              <div
                key={idx}
                className="p-5 rounded-3xl bg-white border-2 border-black shadow-[3.5px_3.5px_0_#000] space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-black border border-black font-mono text-[10px] font-black uppercase">
                      Phase {m.phaseNumber || String(idx + 1).padStart(2, "0")}
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEditMilestoneModal(m, idx)}
                        className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 cursor-pointer"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteMilestone(idx)}
                        className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <span className="font-mono text-[11px] text-stone-400 font-bold block">
                    {m.period}
                  </span>

                  <h4 className="font-mono font-black text-sm text-stone-900 leading-snug">
                    {m.title}
                  </h4>

                  {m.subtitle && (
                    <p className="font-mono text-xs text-amber-700 font-bold">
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

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ── 3. IMPACT BENCHMARKS SUB-VIEW ── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {careerSubView === "benchmarks" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-2xl bg-white border border-stone-200">
            <div>
              <h3 className="font-['Space_Grotesk'] text-base font-black uppercase text-stone-900">
                Key Benchmarks &amp; Stat Capsules ({portfolio.quickStats?.length || 0})
              </h3>
              <p className="font-mono text-xs text-stone-500">
                Numerical metrics rendered directly underneath the Bio and Statement plaques.
              </p>
            </div>

            <button
              type="button"
              onClick={handleAddQuickStat}
              className="px-4 py-2 rounded-xl bg-black text-white hover:bg-stone-800 font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Add Stat Capsule</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(portfolio.quickStats || []).map((stat, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-white border-2 border-black shadow-[3px_3px_0_#000] space-y-3"
              >
                <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                  <span className="font-mono text-[10px] font-black uppercase text-stone-500">
                    BENCHMARK #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDeleteQuickStat(idx)}
                    className="p-1 rounded text-red-500 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-2">
                  <div>
                    <label className="block font-mono text-[10px] text-stone-600 mb-0.5">Value:</label>
                    <input
                      type="text"
                      value={stat.value}
                      onChange={(e) => {
                        const next = [...(portfolio.quickStats || [])];
                        next[idx] = { ...next[idx], value: e.target.value };
                        setPortfolio((prev) => ({ ...prev, quickStats: next }));
                      }}
                      className="w-full px-2 py-1 rounded bg-stone-50 border border-stone-300 font-mono text-xs font-bold"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] text-stone-600 mb-0.5">Label:</label>
                    <input
                      type="text"
                      value={stat.label}
                      onChange={(e) => {
                        const next = [...(portfolio.quickStats || [])];
                        next[idx] = { ...next[idx], label: e.target.value };
                        setPortfolio((prev) => ({ ...prev, quickStats: next }));
                      }}
                      className="w-full px-2 py-1 rounded bg-stone-50 border border-stone-300 font-mono text-xs"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── EXPERIENCE ADD/EDIT MODAL ── */}
      {isExpModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl border-2 border-black shadow-[6px_6px_0_#000] p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <h3 className="font-['Space_Grotesk'] text-lg font-black uppercase text-stone-900">
                {editingExpId ? "Edit Work Role" : "Add Work Role"}
              </h3>
              <button
                type="button"
                onClick={() => setIsExpModalOpen(false)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-600 cursor-pointer"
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
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Company / Institution *:</label>
                  <input
                    type="text"
                    value={expForm.company}
                    onChange={(e) => setExpForm({ ...expForm, company: e.target.value })}
                    placeholder="e.g. IIT Madras"
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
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
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Location:</label>
                  <input
                    type="text"
                    value={expForm.location}
                    onChange={(e) => setExpForm({ ...expForm, location: e.target.value })}
                    placeholder="Chennai, India"
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Role Status:</label>
                  <button
                    type="button"
                    onClick={() => setExpForm({ ...expForm, isCurrent: !expForm.isCurrent })}
                    className={`w-full py-2 px-3 rounded-xl border font-bold cursor-pointer transition-all ${
                      expForm.isCurrent
                        ? "bg-emerald-100 text-emerald-900 border-emerald-400"
                        : "bg-stone-100 text-stone-700 border-stone-300"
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
                  className="w-full p-2.5 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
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
                  className="w-full p-2.5 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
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
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-stone-200 font-mono text-xs">
              <button
                type="button"
                onClick={() => setIsExpModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-stone-300 hover:bg-stone-100 font-bold text-stone-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveExp}
                className="px-5 py-2 rounded-xl bg-black text-white hover:bg-stone-800 font-black uppercase tracking-wider cursor-pointer"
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
          <div className="relative w-full max-w-xl bg-white rounded-3xl border-2 border-black shadow-[6px_6px_0_#000] p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <h3 className="font-['Space_Grotesk'] text-lg font-black uppercase text-stone-900">
                {editingMilestoneId !== null ? "Edit Trajectory Phase" : "Add Trajectory Phase"}
              </h3>
              <button
                type="button"
                onClick={() => setIsMilestoneModalOpen(false)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Phase Number:</label>
                  <input
                    type="text"
                    value={milestoneForm.phaseNumber}
                    onChange={(e) => setMilestoneForm({ ...milestoneForm, phaseNumber: e.target.value })}
                    placeholder="01"
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-stone-800 font-bold mb-1">Period / Range:</label>
                  <input
                    type="text"
                    value={milestoneForm.period}
                    onChange={(e) => setMilestoneForm({ ...milestoneForm, period: e.target.value })}
                    placeholder="2023 — 2024"
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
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
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">Subtitle:</label>
                <input
                  type="text"
                  value={milestoneForm.subtitle || ""}
                  onChange={(e) => setMilestoneForm({ ...milestoneForm, subtitle: e.target.value })}
                  placeholder="e.g. Full-Stack AI Prototypes & Deployment"
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">Description:</label>
                <textarea
                  rows={3}
                  value={milestoneForm.description}
                  onChange={(e) => setMilestoneForm({ ...milestoneForm, description: e.target.value })}
                  placeholder="Detailed phase narrative..."
                  className="w-full p-2.5 rounded-xl bg-stone-50 border border-stone-300 focus:border-black focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-stone-200 font-mono text-xs">
              <button
                type="button"
                onClick={() => setIsMilestoneModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-stone-300 hover:bg-stone-100 font-bold text-stone-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveMilestone}
                className="px-5 py-2 rounded-xl bg-black text-white hover:bg-stone-800 font-black uppercase tracking-wider cursor-pointer"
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
