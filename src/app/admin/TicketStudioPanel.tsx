"use client"

import * as React from "react"
import { Eye, LayoutGrid, Moon, Save, Sparkles, Sun, Ticket } from "lucide-react"
import { Certificate, LaurelItem, PortfolioData, Project } from "@/data/portfolioData"
import { ProjectTicketCard } from "@/components/ProjectTicketCard"
import { CertificateTicketCard, LaurelTicketCard } from "@/components/CertificateTicketCard"
import {
  contrastInk,
  StockPreference,
  TicketBarcode,
  useEffectiveStock,
} from "@/components/ui/ticket-plate"
import { INK_CARD_CLASS, INK_INPUT_CLASS } from "./shared"

const ACCENT_PRESETS = [
  { label: "Indigo", hex: "#6366f1" },
  { label: "Emerald", hex: "#10b981" },
  { label: "Crimson", hex: "#d9241c" },
  { label: "Amber", hex: "#f59e0b" },
  { label: "Cyan", hex: "#0ea5e9" },
  { label: "Rose", hex: "#f43f5e" },
  { label: "Purple", hex: "#a855f7" },
  { label: "Teal", hex: "#14b8a6" },
]

const SAMPLE_PROJECT: Project = {
  id: "sample-proj-01",
  title: "Neural Search & Document Studio",
  tagline: "Semantic vector retrieval engine built from scratch",
  description:
    "Interactive retrieval pipeline combining dense embeddings, cosine similarity indexing, and clean citation highlighting for fast research exploration.",
  category: "Machine Learning",
  technologies: ["Python", "PyTorch", "Next.js", "Supabase"],
  metrics: ["98.4% Recall@5", "18ms Query Latency"],
  features: [
    "Hybrid BM25 + dense vector ranking",
    "Streaming token response with inline citations",
  ],
  githubUrl: "https://github.com/harsharyann",
  liveUrl: "https://example.com",
  imageGradient: "from-indigo-500 to-purple-500",
  color: "",
}

const SAMPLE_CERT: Certificate = {
  id: "sample-cert-01",
  title: "Smart Teaching and Learning with AI",
  issuer: "Politecnico di Milano / Coursera",
  issueDate: "2026",
  credentialId: "SPEC-AI-2026",
  credentialUrl: "https://coursera.org",
  category: "AI & Education",
  skillsLearned: ["Generative AI", "Instructional Design", "Active Learning"],
  description:
    "Three-course specialization covering designing learning innovation, smart learning systems, and practical AI integration.",
  verificationSource: "Coursera",
  color: "",
}

const SAMPLE_LAUREL: LaurelItem = {
  id: "sample-laurel-01",
  type: "award",
  title: "National Innovation Hackathon Finalist",
  issuerOrPublisher: "IIT Madras Technical Board",
  date: "2026",
  roleOrAward: "Top 10 Finalist",
  badge: "National",
  description: "Recognized for designing an accessible AI-assisted study toolkit built in 36 hours.",
  link: "https://example.com",
  color: "",
}

export interface TicketStudioPanelProps {
  mode: "projects" | "certificates"
  portfolio: PortfolioData
  setPortfolio: React.Dispatch<React.SetStateAction<PortfolioData>>
  saveInstantly: (next: PortfolioData, message?: string) => Promise<void> | void
}

export function TicketStudioPanel({
  mode,
  portfolio,
  setPortfolio,
  saveInstantly,
}: TicketStudioPanelProps) {
  const isProjects = mode === "projects"
  const p = portfolio.personal

  const [previewDark, setPreviewDark] = React.useState(false)
  const [previewTab, setPreviewTab] = React.useState<"main" | "laurel">("main")

  const viewMode = isProjects
    ? p.projectsViewMode === "grid"
      ? "grid"
      : "deck"
    : p.certificatesViewMode === "grid"
      ? "grid"
      : "vault"

  const stockPref: StockPreference = isProjects
    ? p.projectsStock || "auto"
    : p.certificatesStock || "auto"

  const laurelsStockPref: StockPreference = p.laurelsStock || "auto"

  const defaultAccent = isProjects
    ? p.projectsChapterColor || "#6366f1"
    : p.certificatesChapterColor || "#10b981"

  const customAccent = isProjects ? p.projectsAccentColor || "" : p.certificatesAccentColor || ""
  const effectiveAccent = (customAccent || defaultAccent).trim()
  const accentFg = contrastInk(effectiveAccent)

  const editionLabel = isProjects
    ? p.projectsEditionLabel ?? "PRESS EDITION · 02"
    : p.certificatesEditionLabel ?? "PRESS EDITION · 03"

  const eyebrowNote = isProjects
    ? p.projectsEyebrowNote ?? "ADMIT ONE · PROJECT LAB"
    : p.certificatesEyebrowNote ?? "VERIFIED ARCHIVE · CREDENTIALS"

  const showBarcode = isProjects
    ? p.projectsShowBarcode !== false
    : p.certificatesShowBarcode !== false

  const showSplats = isProjects
    ? p.projectsShowSplats === true
    : p.certificatesShowSplats === true

  const tilt = isProjects
    ? typeof p.projectsTilt === "number"
      ? p.projectsTilt
      : 3.5
    : typeof p.certificatesTilt === "number"
      ? p.certificatesTilt
      : 3.5

  const heading = isProjects
    ? p.projectsHeading || "Projects and Builds"
    : p.certificatesHeading || "Certifications and Laurels"

  const effectivePreviewVariant = useEffectiveStock(stockPref, previewDark)
  const effectiveLaurelPreviewVariant = useEffectiveStock(laurelsStockPref, previewDark)

  const sampleProject =
    (portfolio.projects || []).find((item) => item.isVisible !== false) || SAMPLE_PROJECT
  const sampleCert =
    (portfolio.certificates || []).find((item) => item.isVisible !== false) || SAMPLE_CERT
  const sampleLaurel =
    (portfolio.laurelItems || []).find((item) => item.isVisible !== false) || SAMPLE_LAUREL

  const updatePersonal = (patch: Partial<PortfolioData["personal"]>) => {
    setPortfolio((prev) => ({
      ...prev,
      personal: { ...prev.personal, ...patch },
    }))
  }

  const handleSaveSettings = () => {
    void saveInstantly(
      portfolio,
      isProjects ? "Saved Projects ticket style." : "Saved Certificates ticket style.",
    )
  }

  return (
    <div className={`${INK_CARD_CLASS} space-y-5`}>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b-2 border-black/10">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <h3 className="font-mono text-xs sm:text-sm font-black uppercase tracking-wider text-stone-900">
              {isProjects ? "Projects Ticket Studio" : "Certificates & Laurels Ticket Studio"}
            </h3>
            <span className="px-2 py-0.5 rounded-full text-[9.5px] font-mono font-black uppercase bg-emerald-100 text-emerald-800 border border-emerald-300">
              Admin Only
            </span>
          </div>
          <p className="text-[11px] font-mono text-stone-500">
            All ticket styling, layout, and stock controls live here — kept cleanly off the public site.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSaveSettings}
          className="px-4 py-1.5 rounded-full bg-black text-white border-2 border-black text-xs font-mono font-black uppercase tracking-wider inline-flex items-center gap-1.5 shadow-[2px_2px_0_#6366f1] hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Style</span>
        </button>
      </div>

      {/* Controls Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* 1. Layout Mode */}
        <div className="space-y-1.5">
          <label className="block font-mono text-[10.5px] font-black uppercase tracking-wider text-stone-700">
            Public Layout Mode
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() =>
                updatePersonal(
                  isProjects ? { projectsViewMode: "deck" } : { certificatesViewMode: "vault" },
                )
              }
              className={`px-3 py-2 rounded-xl border-2 text-[11px] font-mono font-black uppercase flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                viewMode === (isProjects ? "deck" : "vault")
                  ? "bg-black text-white border-black shadow-[2px_2px_0_#6366f1]"
                  : "bg-[#faf7f0] text-stone-700 border-black/25 hover:border-black"
              }`}
            >
              <Ticket className="w-3.5 h-3.5" />
              <span>{isProjects ? "Ticket Deck" : "Ticket Vault"}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                updatePersonal(
                  isProjects ? { projectsViewMode: "grid" } : { certificatesViewMode: "grid" },
                )
              }
              className={`px-3 py-2 rounded-xl border-2 text-[11px] font-mono font-black uppercase flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                viewMode === "grid"
                  ? "bg-black text-white border-black shadow-[2px_2px_0_#6366f1]"
                  : "bg-[#faf7f0] text-stone-700 border-black/25 hover:border-black"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{isProjects ? "Press Grid" : "Archive Grid"}</span>
            </button>
          </div>
        </div>

        {/* 2. Stock Theme */}
        <div className="space-y-1.5">
          <label className="block font-mono text-[10.5px] font-black uppercase tracking-wider text-stone-700">
            {isProjects ? "Ticket Plate Stock" : "Certificates Plate Stock"}
          </label>
          <div className="grid grid-cols-3 gap-1">
            {(["auto", "paper", "crimson"] as StockPreference[]).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() =>
                  updatePersonal(isProjects ? { projectsStock: opt } : { certificatesStock: opt })
                }
                className={`px-2 py-2 rounded-xl border-2 text-[10px] font-mono font-black uppercase cursor-pointer transition-all ${
                  stockPref === opt
                    ? "bg-black text-white border-black shadow-[2px_2px_0_#6366f1]"
                    : "bg-[#faf7f0] text-stone-700 border-black/25 hover:border-black"
                }`}
              >
                {opt === "auto" ? "Auto" : opt === "paper" ? "Paper" : "Dark"}
              </button>
            ))}
          </div>
          {!isProjects && (
            <div className="pt-1 flex items-center gap-1.5 flex-wrap">
              <span className="font-mono text-[9.5px] font-bold uppercase text-stone-500">
                Laurels:
              </span>
              {(["auto", "paper", "crimson"] as StockPreference[]).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => updatePersonal({ laurelsStock: opt })}
                  className={`px-2 py-0.5 rounded-full border text-[9.5px] font-mono font-black uppercase cursor-pointer ${
                    laurelsStockPref === opt
                      ? "bg-black text-white border-black"
                      : "bg-white text-stone-600 border-black/20 hover:border-black"
                  }`}
                >
                  {opt === "auto" ? "Auto" : opt === "paper" ? "Paper" : "Dark"}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 3. Accent Ink */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="font-mono text-[10.5px] font-black uppercase tracking-wider text-stone-700">
              Section Accent Ink
            </label>
            {customAccent && (
              <button
                type="button"
                onClick={() =>
                  updatePersonal(
                    isProjects ? { projectsAccentColor: "" } : { certificatesAccentColor: "" },
                  )
                }
                className="font-mono text-[9.5px] font-bold text-indigo-600 underline cursor-pointer"
              >
                Reset to Chapter
              </button>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {ACCENT_PRESETS.map((preset) => {
              const active = effectiveAccent.toLowerCase() === preset.hex.toLowerCase()
              return (
                <button
                  key={preset.hex}
                  type="button"
                  title={preset.label}
                  onClick={() =>
                    updatePersonal(
                      isProjects
                        ? { projectsAccentColor: preset.hex }
                        : { certificatesAccentColor: preset.hex },
                    )
                  }
                  className={`w-6 h-6 rounded-full border-2 cursor-pointer transition-transform ${
                    active ? "scale-110 border-black ring-2 ring-offset-1 ring-black/30" : "border-black/25 hover:scale-105"
                  }`}
                  style={{ backgroundColor: preset.hex }}
                />
              )
            })}
            <input
              type="color"
              aria-label="Custom section accent color"
              value={effectiveAccent}
              onChange={(e) =>
                updatePersonal(
                  isProjects
                    ? { projectsAccentColor: e.target.value }
                    : { certificatesAccentColor: e.target.value },
                )
              }
              className="w-7 h-7 rounded-md border border-black/30 cursor-pointer p-0 bg-transparent"
            />
          </div>
        </div>

        {/* 4. Masthead Edition Tag */}
        <div className="space-y-1">
          <label className="block font-mono text-[10.5px] font-black uppercase tracking-wider text-stone-700">
            Edition Tag
          </label>
          <input
            type="text"
            value={editionLabel}
            onChange={(e) =>
              updatePersonal(
                isProjects
                  ? { projectsEditionLabel: e.target.value }
                  : { certificatesEditionLabel: e.target.value },
              )
            }
            placeholder={isProjects ? "PRESS EDITION · 02" : "PRESS EDITION · 03"}
            className={INK_INPUT_CLASS}
          />
        </div>

        {/* 5. Eyebrow Note */}
        <div className="space-y-1">
          <label className="block font-mono text-[10.5px] font-black uppercase tracking-wider text-stone-700">
            Eyebrow Note
          </label>
          <input
            type="text"
            value={eyebrowNote}
            onChange={(e) =>
              updatePersonal(
                isProjects
                  ? { projectsEyebrowNote: e.target.value }
                  : { certificatesEyebrowNote: e.target.value },
              )
            }
            placeholder={isProjects ? "ADMIT ONE · PROJECT LAB" : "VERIFIED ARCHIVE · CREDENTIALS"}
            className={INK_INPUT_CLASS}
          />
        </div>

        {/* 6. Effects & Tilt */}
        <div className="space-y-2">
          <label className="block font-mono text-[10.5px] font-black uppercase tracking-wider text-stone-700">
            Engraving Effects
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                updatePersonal(
                  isProjects
                    ? { projectsShowBarcode: !showBarcode }
                    : { certificatesShowBarcode: !showBarcode },
                )
              }
              className={`px-2.5 py-1 rounded-full border-2 text-[10px] font-mono font-black uppercase cursor-pointer ${
                showBarcode
                  ? "bg-emerald-100 text-emerald-900 border-black"
                  : "bg-stone-100 text-stone-500 border-black/25"
              }`}
            >
              Barcode: {showBarcode ? "ON" : "OFF"}
            </button>
            <button
              type="button"
              onClick={() =>
                updatePersonal(
                  isProjects
                    ? { projectsShowSplats: !showSplats }
                    : { certificatesShowSplats: !showSplats },
                )
              }
              className={`px-2.5 py-1 rounded-full border-2 text-[10px] font-mono font-black uppercase cursor-pointer ${
                showSplats
                  ? "bg-amber-100 text-amber-900 border-black"
                  : "bg-stone-100 text-stone-500 border-black/25"
              }`}
            >
              Ink Splats: {showSplats ? "ON" : "OFF"}
            </button>
          </div>
          <div className="flex items-center gap-2 pt-0.5">
            <span className="font-mono text-[10px] font-bold text-stone-600 w-16">
              Tilt: {tilt.toFixed(1)}°
            </span>
            <input
              type="range"
              min={0}
              max={7}
              step={0.5}
              value={tilt}
              onChange={(e) =>
                updatePersonal(
                  isProjects
                    ? { projectsTilt: Number(e.target.value) }
                    : { certificatesTilt: Number(e.target.value) },
                )
              }
              className="flex-1 accent-black cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* ── LIVE INTERACTIVE PREVIEW ── */}
      <div className="space-y-3 pt-2 border-t-2 border-black/10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-[11px] font-black uppercase tracking-wider text-stone-700">
            <Eye className="w-3.5 h-3.5 text-indigo-600" />
            <span>Live Public Preview</span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {!isProjects && (
              <div className="inline-flex rounded-full border-2 border-black/25 bg-[#faf7f0] p-0.5">
                <button
                  type="button"
                  onClick={() => setPreviewTab("main")}
                  className={`px-2.5 py-0.5 rounded-full font-mono text-[9.5px] font-black uppercase cursor-pointer ${
                    previewTab === "main" ? "bg-black text-white" : "text-stone-600"
                  }`}
                >
                  Certificate
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewTab("laurel")}
                  className={`px-2.5 py-0.5 rounded-full font-mono text-[9.5px] font-black uppercase cursor-pointer ${
                    previewTab === "laurel" ? "bg-black text-white" : "text-stone-600"
                  }`}
                >
                  Laurel Stub
                </button>
              </div>
            )}

            <div className="inline-flex rounded-full border-2 border-black/25 bg-[#faf7f0] p-0.5">
              <button
                type="button"
                onClick={() => setPreviewDark(false)}
                className={`px-2.5 py-0.5 rounded-full font-mono text-[9.5px] font-black uppercase inline-flex items-center gap-1 cursor-pointer ${
                  !previewDark ? "bg-black text-white" : "text-stone-600"
                }`}
              >
                <Sun className="w-3 h-3" />
                <span>Light</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewDark(true)}
                className={`px-2.5 py-0.5 rounded-full font-mono text-[9.5px] font-black uppercase inline-flex items-center gap-1 cursor-pointer ${
                  previewDark ? "bg-black text-white" : "text-stone-600"
                }`}
              >
                <Moon className="w-3 h-3" />
                <span>Dark</span>
              </button>
            </div>
          </div>
        </div>

        {/* Simulated Site Canvas matching actual Light (#faf8f3) / Dark (#07080d) surfaces */}
        <div
          className={`rounded-2xl border-2 p-4 sm:p-6 space-y-5 transition-colors duration-200 ${
            previewDark
              ? "bg-[#07080d] border-white/15 text-[#f4f0e8]"
              : "bg-[#faf8f3] border-black/20 text-[#151413]"
          }`}
        >
          {/* Mini Masthead Preview */}
          <div className="flex flex-wrap items-end justify-between gap-3 pb-3 border-b border-current/15">
            <div className="space-y-1">
              <div className="flex items-center gap-2 font-mono text-[9.5px] font-black uppercase tracking-[0.18em]">
                <span className="px-2 py-0.5" style={{ backgroundColor: effectiveAccent, color: accentFg }}>
                  {editionLabel}
                </span>
                <span className="opacity-60">{eyebrowNote}</span>
              </div>
              <div className="text-xl sm:text-2xl font-black uppercase tracking-tight font-hero-heading">
                {heading}
              </div>
            </div>
            {showBarcode && (
              <div className="w-[116px] shrink-0">
                <TicketBarcode
                  code={`PREVIEW-${mode}`}
                  width={116}
                  height={12}
                  accent={effectiveAccent}
                  active
                />
              </div>
            )}
          </div>

          {/* Live Rendered Ticket Card */}
          {isProjects ? (
            <div className={viewMode === "grid" ? "max-w-md" : "w-full"}>
              <ProjectTicketCard
                project={sampleProject}
                index={0}
                total={Math.max(1, (portfolio.projects || []).length)}
                variant={effectivePreviewVariant}
                layout={viewMode === "grid" ? "grid" : "featured"}
                sectionAccent={effectiveAccent}
                showBarcode={showBarcode}
                showSplats={showSplats}
                tilt={tilt}
              />
            </div>
          ) : previewTab === "laurel" ? (
            <div className="max-w-sm">
              <LaurelTicketCard
                item={sampleLaurel}
                index={0}
                variant={effectiveLaurelPreviewVariant}
                sectionAccent={effectiveAccent}
                showBarcode={showBarcode}
                showSplats={showSplats}
                tilt={tilt}
                isExpanded={false}
                onToggleExpand={() => {}}
              />
            </div>
          ) : (
            <div className={viewMode === "grid" ? "max-w-sm" : "w-full"}>
              <CertificateTicketCard
                certificate={sampleCert}
                index={0}
                total={Math.max(1, (portfolio.certificates || []).length)}
                variant={effectivePreviewVariant}
                layout={viewMode === "grid" ? "grid" : "featured"}
                sectionAccent={effectiveAccent}
                showBarcode={showBarcode}
                showSplats={showSplats}
                tilt={tilt}
                onInspect={() => {}}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
