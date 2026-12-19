"use client";

import React from "react";
import Link from "next/link";
import {
  FileText,
  ExternalLink,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  Save,
  LayoutTemplate,
} from "lucide-react";
import {
  BaseTabProps,
  AdminSectionBanner,
  ColorPickerField,
  INK_CARD_CLASS,
  INK_INPUT_CLASS,
  INK_BUTTON_PRIMARY,
  INK_BUTTON_SECONDARY,
} from "../shared";
import { EuropassResumeView } from "@/components/EuropassResumeView";
import type { PortfolioData } from "@/data/portfolioData";

const CV_ACCENT_PRESETS = [
  { label: "Europass Blue", hex: "#003399" },
  { label: "Indigo", hex: "#4F46E5" },
  { label: "Emerald", hex: "#047857" },
  { label: "Crimson", hex: "#BE123C" },
  { label: "Ink", hex: "#171717" },
];

export function ResumeTab({
  portfolio,
  setPortfolio,
  saveInstantly,
}: BaseTabProps) {
  const p = portfolio.personal;

  const updatePersonal = (patch: Partial<PortfolioData["personal"]>) => {
    setPortfolio((prev) => ({
      ...prev,
      personal: { ...prev.personal, ...patch },
    }));
  };

  const educationEntries = Array.isArray(p.resumeCvEducation) ? p.resumeCvEducation : [];

  const handleAddEducation = () => {
    const next = [
      ...educationEntries,
      {
        id: `edu-${Date.now()}`,
        degree: "",
        institution: "",
        period: "",
        location: "",
        score: "",
        details: "",
      },
    ];
    updatePersonal({ resumeCvEducation: next });
  };

  const handleUpdateEducation = (
    idx: number,
    patch: Partial<(typeof educationEntries)[number]>
  ) => {
    const next = educationEntries.map((entry, i) =>
      i === idx ? { ...entry, ...patch } : entry
    );
    updatePersonal({ resumeCvEducation: next });
  };

  const handleRemoveEducation = (idx: number) => {
    const next = educationEntries.filter((_, i) => i !== idx);
    updatePersonal({ resumeCvEducation: next });
  };

  const sectionToggles: {
    key: keyof PortfolioData["personal"];
    label: string;
    val: boolean;
  }[] = [
    { key: "resumeCvShowPhoto", label: "Photo", val: p.resumeCvShowPhoto !== false },
    { key: "resumeCvShowSummary", label: "About / Summary", val: p.resumeCvShowSummary !== false },
    { key: "resumeCvShowExperience", label: "Work Experience", val: p.resumeCvShowExperience !== false },
    { key: "resumeCvShowEducation", label: "Education", val: p.resumeCvShowEducation !== false },
    { key: "resumeCvShowProjects", label: "Projects", val: p.resumeCvShowProjects !== false },
    { key: "resumeCvShowSkills", label: "Digital Skills", val: p.resumeCvShowSkills !== false },
    { key: "resumeCvShowCerts", label: "Certifications", val: p.resumeCvShowCerts !== false },
    { key: "resumeCvShowLaurels", label: "Honors & Awards", val: p.resumeCvShowLaurels !== false },
    { key: "resumeCvShowLanguages", label: "Languages", val: p.resumeCvShowLanguages !== false },
  ];

  return (
    <div className="space-y-6">
      <AdminSectionBanner
        chapter="CV STUDIO"
        title="Europass Resume / CV"
        subtitle="Auto-synced from your live portfolio (Experience, Projects, Skills, Certificates & Laurels) with A4 PDF export at /resume."
        accentHex="#003399"
        icon={<FileText className="w-5 h-5" />}
      >
        <Link
          href="/resume"
          target="_blank"
          className={INK_BUTTON_SECONDARY}
        >
          <span>Open /resume</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
        <button
          type="button"
          onClick={() => void saveInstantly(portfolio, "Resume / CV settings saved!")}
          className={INK_BUTTON_PRIMARY}
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save CV</span>
        </button>
      </AdminSectionBanner>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* ── LEFT: FULL CV EDITOR (5 cols) ── */}
        <div className="xl:col-span-5 space-y-5">
          {/* 1. Template & Accent */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <h3 className="font-mono text-xs font-black uppercase tracking-wider text-[var(--foreground)] pb-2 border-b border-[var(--divider)]">
              1. Template &amp; Theme
            </h3>

            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: "europass", label: "Europass Classic" },
                  { id: "ats", label: "ATS Single-Col" },
                ] as const
              ).map((tpl) => {
                const active = (p.resumeCvTemplate || "europass") === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => updatePersonal({ resumeCvTemplate: tpl.id })}
                    className={`px-3 py-2.5 rounded-xl border-[1.5px] font-mono text-[10.5px] font-black uppercase flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                      active
                        ? "bg-[var(--brand-primary)] text-[#171717] border-[#171717] shadow-[2px_2px_0_#171717]"
                        : "bg-[var(--background)] text-[var(--foreground)] border-[var(--divider)]"
                    }`}
                  >
                    <LayoutTemplate className="w-3.5 h-3.5" />
                    <span>{tpl.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {CV_ACCENT_PRESETS.map((preset) => {
                const active = (p.resumeCvAccent || "#003399").toLowerCase() === preset.hex.toLowerCase();
                return (
                  <button
                    key={preset.hex}
                    type="button"
                    onClick={() => updatePersonal({ resumeCvAccent: preset.hex })}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[9.5px] font-bold cursor-pointer ${
                      active
                        ? "border-[#171717] dark:border-white bg-[var(--background)]"
                        : "border-[var(--divider)] bg-transparent opacity-80 hover:opacity-100"
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: preset.hex }}
                    />
                    <span>{preset.label}</span>
                  </button>
                );
              })}
            </div>

            <ColorPickerField
              label="Custom Accent Color"
              value={p.resumeCvAccent || "#003399"}
              onChange={(hex) => updatePersonal({ resumeCvAccent: hex })}
            />

            <div className="pt-1 space-y-1.5">
              <span className="block font-mono text-[10px] font-bold text-[var(--muted-foreground)] uppercase">
                Page Density
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => updatePersonal({ resumeCvCompact: false })}
                  className={`px-3 py-2 rounded-xl border-[1.5px] font-mono text-[10.5px] font-black uppercase cursor-pointer transition-all ${
                    !p.resumeCvCompact
                      ? "bg-[#171717] text-[#FDE047] border-[#171717] dark:bg-[var(--brand-primary)] dark:text-[#171717]"
                      : "bg-[var(--background)] text-[var(--foreground)] border-[var(--divider)]"
                  }`}
                >
                  Standard
                </button>
                <button
                  type="button"
                  onClick={() => updatePersonal({ resumeCvCompact: true })}
                  className={`px-3 py-2 rounded-xl border-[1.5px] font-mono text-[10.5px] font-black uppercase cursor-pointer transition-all ${
                    p.resumeCvCompact === true
                      ? "bg-[#171717] text-[#FDE047] border-[#171717] dark:bg-[var(--brand-primary)] dark:text-[#171717]"
                      : "bg-[var(--background)] text-[var(--foreground)] border-[var(--divider)]"
                  }`}
                >
                  Compact (1-Page)
                </button>
              </div>
            </div>
          </div>

          {/* 2. Section Visibility & Limits */}
          <div className={`${INK_CARD_CLASS} space-y-4`}>
            <h3 className="font-mono text-xs font-black uppercase tracking-wider text-[var(--foreground)] pb-2 border-b border-[var(--divider)]">
              2. Visible Sections &amp; Counts
            </h3>

            <div className="flex flex-wrap gap-1.5">
              {sectionToggles.map((tog) => (
                <button
                  key={tog.key}
                  type="button"
                  onClick={() => updatePersonal({ [tog.key]: !tog.val })}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-mono text-[10px] font-bold cursor-pointer transition-colors ${
                    tog.val
                      ? "bg-[#10b981]/14 border-[#10b981]/40 text-[#047857] dark:text-[#6ee7b7]"
                      : "bg-[var(--background)] border-[var(--divider)] text-[var(--muted-foreground)] opacity-75"
                  }`}
                >
                  {tog.val ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  <span>{tog.label}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block font-mono text-[10px] font-bold text-[var(--muted-foreground)] mb-1">
                  Max Projects Shown
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={p.resumeCvMaxProjects ?? 6}
                  onChange={(e) =>
                    updatePersonal({ resumeCvMaxProjects: Number(e.target.value) || 6 })
                  }
                  className={INK_INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] font-bold text-[var(--muted-foreground)] mb-1">
                  Max Certificates Shown
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={p.resumeCvMaxCerts ?? 6}
                  onChange={(e) =>
                    updatePersonal({ resumeCvMaxCerts: Number(e.target.value) || 6 })
                  }
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>
          </div>

          {/* 3. Europass Personal & Contact Details */}
          <div className={`${INK_CARD_CLASS} space-y-3`}>
            <h3 className="font-mono text-xs font-black uppercase tracking-wider text-[var(--foreground)] pb-2 border-b border-[var(--divider)]">
              3. CV Header, Summary &amp; Contact
            </h3>

            <div>
              <label className="block font-mono text-[10px] font-bold text-[var(--muted-foreground)] mb-1">
                Target Role / Subtitle (leave blank to sync from profile)
              </label>
              <input
                type="text"
                value={p.resumeCvSubtitle || ""}
                onChange={(e) => updatePersonal({ resumeCvSubtitle: e.target.value })}
                placeholder={p.role || "Data Science & AI Undergraduate"}
                className={INK_INPUT_CLASS}
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] font-bold text-[var(--muted-foreground)] mb-1">
                Custom CV Summary (leave blank to sync from About bio)
              </label>
              <textarea
                rows={3}
                value={p.resumeCvSummary || ""}
                onChange={(e) => updatePersonal({ resumeCvSummary: e.target.value })}
                placeholder="Write a concise 2-3 sentence summary tailored for recruiters..."
                className={INK_INPUT_CLASS}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[10px] font-bold text-[var(--muted-foreground)] mb-1">
                  Phone (Optional)
                </label>
                <input
                  type="text"
                  value={p.resumeCvPhone || ""}
                  onChange={(e) => updatePersonal({ resumeCvPhone: e.target.value })}
                  placeholder="+91 XXXXX XXXXX"
                  className={INK_INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] font-bold text-[var(--muted-foreground)] mb-1">
                  Nationality (Optional)
                </label>
                <input
                  type="text"
                  value={p.resumeCvNationality || ""}
                  onChange={(e) => updatePersonal({ resumeCvNationality: e.target.value })}
                  placeholder="Indian"
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[10px] font-bold text-[var(--muted-foreground)] mb-1">
                  Address / City
                </label>
                <input
                  type="text"
                  value={p.resumeCvAddress || ""}
                  onChange={(e) => updatePersonal({ resumeCvAddress: e.target.value })}
                  placeholder={p.location || "Chennai, India"}
                  className={INK_INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] font-bold text-[var(--muted-foreground)] mb-1">
                  Portfolio Website URL
                </label>
                <input
                  type="text"
                  value={p.resumeCvWebsite || ""}
                  onChange={(e) => updatePersonal({ resumeCvWebsite: e.target.value })}
                  placeholder="https://harsharyann.me"
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[10px] font-bold text-[var(--muted-foreground)] mb-1">
                Languages (Comma separated)
              </label>
              <input
                type="text"
                value={p.resumeCvLanguages || ""}
                onChange={(e) => updatePersonal({ resumeCvLanguages: e.target.value })}
                placeholder="English (C1 – Proficient), Hindi (Native)"
                className={INK_INPUT_CLASS}
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] font-bold text-[var(--muted-foreground)] mb-1">
                Button Destination (`/` uses built-in `/resume`, or type `hidden`)
              </label>
              <input
                type="text"
                value={p.resumeUrl || ""}
                onChange={(e) => updatePersonal({ resumeUrl: e.target.value })}
                placeholder="/resume"
                className={INK_INPUT_CLASS}
              />
            </div>
          </div>

          {/* 4. Education Entries Override */}
          <div className={`${INK_CARD_CLASS} space-y-3`}>
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--divider)]">
              <h3 className="font-mono text-xs font-black uppercase tracking-wider text-[var(--foreground)]">
                4. Education Entries ({educationEntries.length})
              </h3>
              <button
                type="button"
                onClick={handleAddEducation}
                className="px-2.5 py-1 rounded-lg bg-[var(--brand-primary)] border border-[#171717] font-mono text-[10px] font-black text-[#171717] inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                <span>Add</span>
              </button>
            </div>

            {educationEntries.length === 0 ? (
              <p className="font-mono text-[10.5px] text-[var(--muted-foreground)] leading-relaxed">
                Currently auto-syncing from your profile ({p.degree || "Degree"} @ {p.college || "College"}). Click <strong>Add</strong> to define multiple degrees, scores, or coursework.
              </p>
            ) : (
              <div className="space-y-3">
                {educationEntries.map((edu, idx) => (
                  <div
                    key={edu.id}
                    className="p-3 rounded-xl bg-[var(--background)] border border-[var(--divider)] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-black uppercase text-[var(--muted-foreground)]">
                        Entry #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveEducation(idx)}
                        className="p-1 rounded-md text-rose-600 hover:bg-rose-500/15 cursor-pointer"
                        title="Remove education entry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) => handleUpdateEducation(idx, { degree: e.target.value })}
                      placeholder="Degree (e.g. BS in Data Science & Applications)"
                      className={INK_INPUT_CLASS}
                    />
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) => handleUpdateEducation(idx, { institution: e.target.value })}
                      placeholder="Institution (e.g. IIT Madras)"
                      className={INK_INPUT_CLASS}
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={edu.period}
                        onChange={(e) => handleUpdateEducation(idx, { period: e.target.value })}
                        placeholder="2023 – 2027"
                        className={INK_INPUT_CLASS}
                      />
                      <input
                        type="text"
                        value={edu.score || ""}
                        onChange={(e) => handleUpdateEducation(idx, { score: e.target.value })}
                        placeholder="CGPA / Grade (optional)"
                        className={INK_INPUT_CLASS}
                      />
                    </div>
                    <input
                      type="text"
                      value={edu.details || ""}
                      onChange={(e) => handleUpdateEducation(idx, { details: e.target.value })}
                      placeholder="Key coursework or thesis (optional)"
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ── RIGHT: LIVE ADAPTIVE EUROPASS A4 PREVIEW (7 cols) ── */}
        <div className="xl:col-span-7 space-y-2 xl:sticky xl:top-[64px]" data-preview-canvas="true">
          <div className="flex items-center justify-between px-1 font-mono text-[10px] font-black uppercase tracking-wider text-[var(--muted-foreground)]">
            <span>Live A4 Preview ({p.resumeCvTemplate === "ats" ? "ATS Clean" : "Europass Classic"})</span>
            <Link href="/resume" target="_blank" className="text-[var(--brand-indigo)] hover:underline">
              Full Screen / Export PDF ↗
            </Link>
          </div>
          <div className="max-h-[78vh] overflow-y-auto rounded-2xl border border-[var(--divider)] p-2 bg-[#E7E5E4]/60 dark:bg-[#0D0E15]/80">
            <EuropassResumeView dataOverride={portfolio} isPreview />
          </div>
        </div>
      </div>
    </div>
  );
}
