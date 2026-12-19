"use client"

import * as React from "react"
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp, Eye, LayoutGrid, Moon, Save, Sparkles, Sun, Ticket, Type } from "lucide-react"
import { Certificate, LaurelItem, PortfolioData, Project } from "@/data/portfolioData"
import { ProjectTicketCard } from "@/components/ProjectTicketCard"
import { CertificateTicketCard } from "@/components/CertificateTicketCard"
import { LaurelHonorCard } from "@/components/LaurelHonorCard"
import {
  TicketBarcode,
  useEffectiveStock,
} from "@/components/ui/ticket-plate"
import { ColorPickerField, INK_BUTTON_PRIMARY, INK_CARD_CLASS, INK_INPUT_CLASS } from "./shared"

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
  const [showHeadingEditor, setShowHeadingEditor] = React.useState(false)
  const [selectedProjectId, setSelectedProjectId] = React.useState<string>("")
  const [selectedCertId, setSelectedCertId] = React.useState<string>("")
  const [selectedLaurelId, setSelectedLaurelId] = React.useState<string>("")
  const [previewAll, setPreviewAll] = React.useState(false)

  const viewMode = isProjects
    ? p.projectsViewMode === "grid"
      ? "grid"
      : "deck"
    : p.certificatesViewMode === "grid"
      ? "grid"
      : "vault"

  const effectiveAccent = (
    isProjects
      ? p.projectsChapterColor || "#6366f1"
      : p.certificatesChapterColor || "#10b981"
  ).trim()

  const heading = isProjects
    ? p.projectsHeading || "Projects and Builds"
    : p.certificatesHeading || "Certifications and Laurels"

  const subtitle = isProjects
    ? p.projectsSubtitle || ""
    : p.certificatesSubtitle || ""

  const effectivePreviewVariant = useEffectiveStock("auto", previewDark)

  const allProjects = portfolio.projects || []
  const allCerts = portfolio.certificates || []
  const allLaurels = portfolio.laurelItems || []

  const sampleProject =
    allProjects.find((item) => item.id === selectedProjectId) ||
    allProjects.find((item) => item.isVisible !== false) ||
    allProjects[0] ||
    SAMPLE_PROJECT
  const sampleProjectIndex = Math.max(
    0,
    allProjects.findIndex((item) => item.id === sampleProject.id)
  )

  const sampleCert =
    allCerts.find((item) => item.id === selectedCertId) ||
    allCerts.find((item) => item.isVisible !== false) ||
    allCerts[0] ||
    SAMPLE_CERT
  const sampleCertIndex = Math.max(
    0,
    allCerts.findIndex((item) => item.id === sampleCert.id)
  )

  const sampleLaurel =
    allLaurels.find((item) => item.id === selectedLaurelId) ||
    allLaurels.find((item) => item.isVisible !== false) ||
    allLaurels[0] ||
    SAMPLE_LAUREL
  const sampleLaurelIndex = Math.max(
    0,
    allLaurels.findIndex((item) => item.id === sampleLaurel.id)
  )

  const activePreviewList = isProjects
    ? allProjects
    : previewTab === "laurel"
      ? allLaurels
      : allCerts
  const activePreviewIdx = isProjects
    ? sampleProjectIndex
    : previewTab === "laurel"
      ? sampleLaurelIndex
      : sampleCertIndex
  const isShowingAll = viewMode === "grid" || previewAll

  const jumpPreviewByIndex = (nextIdx: number) => {
    if (activePreviewList.length === 0) return
    const wrapped = (nextIdx + activePreviewList.length) % activePreviewList.length
    const target = activePreviewList[wrapped]
    if (!target) return
    if (isProjects) setSelectedProjectId(target.id)
    else if (previewTab === "laurel") setSelectedLaurelId(target.id)
    else setSelectedCertId(target.id)
  }

  const updatePersonal = (patch: Partial<PortfolioData["personal"]>) => {
    setPortfolio((prev) => ({
      ...prev,
      personal: { ...prev.personal, ...patch },
    }))
  }

  const handleSaveSettings = () => {
    void saveInstantly(
      portfolio,
      isProjects ? "Saved Projects section settings." : "Saved Certificates section settings."
    )
  }

  return (
    <div className={`${INK_CARD_CLASS} space-y-5`}>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b-2 border-black/10 dark:border-white/10">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2 flex-wrap">
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <h3 className="font-mono text-xs sm:text-sm font-black uppercase tracking-wider text-[var(--foreground)]">
              {isProjects ? "Projects Studio & Live Preview" : "Certificates & Laurels Studio"}
            </h3>
            <span className="px-2 py-0.5 rounded-full text-[9.5px] font-mono font-black uppercase bg-emerald-100 text-emerald-800 border border-emerald-300">
              Auto Light / Dark
            </span>
          </div>
          <p className="text-[11px] font-mono text-[var(--muted-foreground)]">
            Customize layout, heading, subtitle, accent color &amp; preview any live ticket card before publishing.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowHeadingEditor((v) => !v)}
            className="px-3 py-2 rounded-xl border border-[var(--border)]/20 dark:border-white/15 bg-[var(--surface)] text-[var(--foreground)] hover:border-indigo-400 font-mono text-[10.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Type className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Heading &amp; Color</span>
            {showHeadingEditor ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={handleSaveSettings}
            className={INK_BUTTON_PRIMARY}
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Style</span>
          </button>
        </div>
      </div>

      {/* Collapsible Inline Section Heading / Subtitle / Color Editor */}
      {showHeadingEditor && (
        <div className="p-4 rounded-2xl bg-[var(--background)]/80 dark:bg-white/[0.04] border border-[var(--divider)] dark:border-white/15 space-y-3.5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div>
              <label className="block font-mono text-[10.5px] font-bold uppercase text-[var(--muted-foreground)] mb-1">
                Section Heading
              </label>
              <input
                type="text"
                value={heading}
                onChange={(e) =>
                  updatePersonal(
                    isProjects
                      ? { projectsHeading: e.target.value }
                      : { certificatesHeading: e.target.value }
                  )
                }
                placeholder={isProjects ? "Projects and Builds" : "Certifications and Laurels"}
                className={INK_INPUT_CLASS}
              />
            </div>

            <ColorPickerField
              label="Section Accent Color"
              value={effectiveAccent}
              onChange={(hex) =>
                updatePersonal(
                  isProjects
                    ? { projectsChapterColor: hex }
                    : { certificatesChapterColor: hex }
                )
              }
            />
          </div>

          <div>
            <label className="block font-mono text-[10.5px] font-bold uppercase text-[var(--muted-foreground)] mb-1">
              Section Subtitle
            </label>
            <textarea
              rows={2}
              value={subtitle}
              onChange={(e) =>
                updatePersonal(
                  isProjects
                    ? { projectsSubtitle: e.target.value }
                    : { certificatesSubtitle: e.target.value }
                )
              }
              placeholder={
                isProjects
                  ? "End-to-end exploratory data analysis, foundational ML algorithms..."
                  : "Verified academic achievements, hackathon laurels, and institutional recognitions..."
              }
              className={INK_INPUT_CLASS}
            />
          </div>

          {!isProjects && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-dashed border-[var(--divider)]">
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase text-[var(--muted-foreground)] mb-1">
                  Laurels Pill Title
                </label>
                <input
                  type="text"
                  value={p.laurelsTitle ?? "LAURELS"}
                  onChange={(e) => updatePersonal({ laurelsTitle: e.target.value })}
                  placeholder="LAURELS"
                  className={INK_INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase text-[var(--muted-foreground)] mb-1">
                  Laurels Bracket Tag
                </label>
                <input
                  type="text"
                  value={p.laurelsBadgeText ?? "[HONORS & ACCOLADES]"}
                  onChange={(e) => updatePersonal({ laurelsBadgeText: e.target.value })}
                  placeholder="[HONORS & ACCOLADES]"
                  className={INK_INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase text-[var(--muted-foreground)] mb-1">
                  Laurels Subtitle
                </label>
                <input
                  type="text"
                  value={p.laurelsSubtitle ?? ""}
                  onChange={(e) => updatePersonal({ laurelsSubtitle: e.target.value })}
                  placeholder="Academic accolades, hackathons & papers..."
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Controls Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        {/* 1. Layout Mode */}
        <div className="space-y-1.5 flex-1 max-w-md">
          <label className="block font-mono text-[10.5px] font-black uppercase tracking-wider text-[var(--muted-foreground)]">
            Public Layout Mode
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() =>
                updatePersonal(
                  isProjects ? { projectsViewMode: "deck" } : { certificatesViewMode: "vault" }
                )
              }
              className={`px-3 py-2 rounded-xl border-2 text-[11px] font-mono font-black uppercase flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                viewMode === (isProjects ? "deck" : "vault")
                  ? "bg-indigo-600 text-white border-indigo-600 dark:bg-indigo-500 dark:border-indigo-400 shadow-[2px_2px_0_rgba(79,70,229,0.35)]"
                  : "bg-[var(--background)] dark:bg-white/[0.05] text-[var(--foreground)] border-[var(--border)]/20 dark:border-white/15 hover:border-indigo-500"
              }`}
            >
              <Ticket className="w-3.5 h-3.5" />
              <span>{isProjects ? "Ticket Deck" : "Ticket Vault"}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                updatePersonal(
                  isProjects ? { projectsViewMode: "grid" } : { certificatesViewMode: "grid" }
                )
              }
              className={`px-3 py-2 rounded-xl border-2 text-[11px] font-mono font-black uppercase flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                viewMode === "grid"
                  ? "bg-indigo-600 text-white border-indigo-600 dark:bg-indigo-500 dark:border-indigo-400 shadow-[2px_2px_0_rgba(79,70,229,0.35)]"
                  : "bg-[var(--background)] dark:bg-white/[0.05] text-[var(--foreground)] border-[var(--border)]/20 dark:border-white/15 hover:border-indigo-500"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{isProjects ? "Press Grid" : "Archive Grid"}</span>
            </button>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)]/15 dark:border-white/15 bg-[var(--background)]/80 dark:bg-white/[0.04] font-mono text-[10px] text-[var(--muted-foreground)] shrink-0">
          <span
            className="w-3 h-3 rounded-full border border-black/20 dark:border-white/30 shrink-0"
            style={{ backgroundColor: effectiveAccent }}
          />
          <span>Accent: {effectiveAccent}</span>
        </div>
      </div>

      {/* ── LIVE INTERACTIVE PREVIEW ── */}
      <div className="space-y-3 pt-2 border-t-2 border-black/10 dark:border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-[11px] font-black uppercase tracking-wider text-[var(--foreground)]">
            <Eye className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Live Public Preview</span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Real Item Selector Dropdown */}
            {isProjects && allProjects.length > 0 && (
              <select
                value={selectedProjectId || sampleProject.id}
                onChange={(e) => setSelectedProjectId(e.target.value)}
                className="px-2.5 py-1 rounded-full border border-[var(--border)]/20 dark:border-white/20 bg-[var(--surface)] text-[var(--foreground)] font-mono text-[10px] font-bold max-w-[200px] truncate cursor-pointer"
                aria-label="Choose project to preview"
              >
                {allProjects.map((item, i) => (
                  <option key={item.id} value={item.id}>
                    {String(i + 1).padStart(2, "0")} · {item.title}{item.isVisible === false ? " (Hidden)" : ""}
                  </option>
                ))}
              </select>
            )}

            {!isProjects && previewTab === "main" && allCerts.length > 0 && (
              <select
                value={selectedCertId || sampleCert.id}
                onChange={(e) => setSelectedCertId(e.target.value)}
                className="px-2.5 py-1 rounded-full border border-[var(--border)]/20 dark:border-white/20 bg-[var(--surface)] text-[var(--foreground)] font-mono text-[10px] font-bold max-w-[200px] truncate cursor-pointer"
                aria-label="Choose certificate to preview"
              >
                {allCerts.map((item, i) => (
                  <option key={item.id} value={item.id}>
                    {String(i + 1).padStart(2, "0")} · {item.title}{item.isVisible === false ? " (Hidden)" : ""}
                  </option>
                ))}
              </select>
            )}

            {!isProjects && previewTab === "laurel" && allLaurels.length > 0 && (
              <select
                value={selectedLaurelId || sampleLaurel.id}
                onChange={(e) => setSelectedLaurelId(e.target.value)}
                className="px-2.5 py-1 rounded-full border border-[var(--border)]/20 dark:border-white/20 bg-[var(--surface)] text-[var(--foreground)] font-mono text-[10px] font-bold max-w-[200px] truncate cursor-pointer"
                aria-label="Choose laurel to preview"
              >
                {allLaurels.map((item, i) => (
                  <option key={item.id} value={item.id}>
                    {String(i + 1).padStart(2, "0")} · {item.title}{item.isVisible === false ? " (Hidden)" : ""}
                  </option>
                ))}
              </select>
            )}

            {!isProjects && (
              <div className="inline-flex rounded-full border-2 border-black/20 dark:border-white/15 bg-[var(--background)] dark:bg-white/[0.05] p-0.5">
                <button
                  type="button"
                  onClick={() => setPreviewTab("main")}
                  className={`px-2.5 py-0.5 rounded-full font-mono text-[9.5px] font-black uppercase cursor-pointer ${
                    previewTab === "main" ? "bg-indigo-600 text-white" : "text-[var(--muted-foreground)]"
                  }`}
                >
                  Certificate
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewTab("laurel")}
                  className={`px-2.5 py-0.5 rounded-full font-mono text-[9.5px] font-black uppercase cursor-pointer ${
                    previewTab === "laurel" ? "bg-indigo-600 text-white" : "text-[var(--muted-foreground)]"
                  }`}
                >
                  Laurel Plaque
                </button>
              </div>
            )}

            <div className="inline-flex items-center rounded-full border-2 border-black/20 dark:border-white/15 bg-[var(--background)] dark:bg-white/[0.05] p-0.5">
              <button
                type="button"
                title="Preview in Light Mode"
                onClick={() => setPreviewDark(false)}
                className={`px-2.5 py-0.5 rounded-full font-mono text-[9.5px] font-black uppercase inline-flex items-center gap-1 cursor-pointer ${
                  !previewDark ? "bg-indigo-600 text-white" : "text-[var(--muted-foreground)]"
                }`}
              >
                <Sun className="w-3 h-3" />
                <span>Light</span>
              </button>
              <button
                type="button"
                title="Preview in Dark Mode"
                onClick={() => setPreviewDark(true)}
                className={`px-2.5 py-0.5 rounded-full font-mono text-[9.5px] font-black uppercase inline-flex items-center gap-1 cursor-pointer ${
                  previewDark ? "bg-indigo-600 text-white" : "text-[var(--muted-foreground)]"
                }`}
              >
                <Moon className="w-3 h-3" />
                <span>Dark</span>
              </button>
            </div>
          </div>
        </div>

        {/* Simulated Site Canvas matching actual Light (#faf8f3) / Dark (#0d0e15) surfaces */}
        <div
          data-preview-canvas="true"
          className={`rounded-2xl border-2 p-4 sm:p-6 space-y-5 transition-colors duration-200 ${
            previewDark
              ? "bg-[#0D0E15] border-white/15 text-[#F5F5F4]"
              : "bg-[#FAF8F3] border-black/20 text-[#171717]"
          }`}
        >
          {/* Mini Masthead Preview */}
          <div className="flex flex-wrap items-end justify-between gap-3 pb-3 border-b border-current/15">
            <div className="space-y-1">
              <div className="text-xl sm:text-2xl font-black uppercase tracking-tight font-hero-heading">
                {heading}
              </div>
              {subtitle && (
                <p className="font-mono text-[10.5px] opacity-70 max-w-xl line-clamp-1">
                  {subtitle}
                </p>
              )}
            </div>
            <div className="w-[116px] shrink-0">
              <TicketBarcode
                code={`PREVIEW-${mode}`}
                width={116}
                height={12}
                accent={effectiveAccent}
                active
              />
            </div>
          </div>

          {/* Live Rendered Ticket Card(s) — Single Deck/Vault or All Grid */}
          {isProjects ? (
            isShowingAll && allProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                {allProjects.map((item, idx) => (
                  <ProjectTicketCard
                    key={item.id}
                    project={item}
                    index={idx}
                    total={allProjects.length}
                    variant={effectivePreviewVariant}
                    layout="grid"
                    sectionAccent={effectiveAccent}
                    showBarcode
                    showSplats={false}
                    tilt={2}
                  />
                ))}
              </div>
            ) : (
              <div className={viewMode === "grid" ? "max-w-md" : "w-full"}>
                <ProjectTicketCard
                  project={sampleProject}
                  index={sampleProjectIndex}
                  total={Math.max(1, allProjects.length)}
                  variant={effectivePreviewVariant}
                  layout={viewMode === "grid" ? "grid" : "featured"}
                  sectionAccent={effectiveAccent}
                  showBarcode
                  showSplats={false}
                  tilt={3}
                />
              </div>
            )
          ) : previewTab === "laurel" ? (
            isShowingAll && allLaurels.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                {allLaurels.map((item, idx) => (
                  <LaurelHonorCard
                    key={item.id}
                    item={item}
                    index={idx}
                    forceDark={previewDark}
                    isExpanded={false}
                    onToggleExpand={() => {}}
                  />
                ))}
              </div>
            ) : (
              <div className="max-w-md">
                <LaurelHonorCard
                  item={sampleLaurel}
                  index={sampleLaurelIndex}
                  forceDark={previewDark}
                  isExpanded={false}
                  onToggleExpand={() => {}}
                />
              </div>
            )
          ) : isShowingAll && allCerts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 items-stretch">
              {allCerts.map((item, idx) => (
                <CertificateTicketCard
                  key={item.id}
                  certificate={item}
                  index={idx}
                  total={allCerts.length}
                  variant={effectivePreviewVariant}
                  layout="grid"
                  sectionAccent={effectiveAccent}
                  showBarcode
                  showSplats={false}
                  tilt={2}
                  onInspect={() => {}}
                />
              ))}
            </div>
          ) : (
            <div className={viewMode === "grid" ? "max-w-sm" : "w-full"}>
              <CertificateTicketCard
                certificate={sampleCert}
                index={sampleCertIndex}
                total={Math.max(1, allCerts.length)}
                variant={effectivePreviewVariant}
                layout={viewMode === "grid" ? "grid" : "featured"}
                sectionAccent={effectiveAccent}
                showBarcode
                showSplats={false}
                tilt={3}
                onInspect={() => {}}
              />
            </div>
          )}

          {/* Live Preview Browse Controls: 01, 02, 03..., Prev/Next, and Show All Toggle */}
          {activePreviewList.length > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-current/12">
              <div className="flex items-center gap-1.5 flex-wrap">
                {!isShowingAll &&
                  activePreviewList.map((item, idx) => {
                    const isCurrent = idx === activePreviewIdx
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => jumpPreviewByIndex(idx)}
                        className={`px-2.5 py-1 rounded-full font-mono text-[10px] font-black border transition-all cursor-pointer ${
                          isCurrent
                            ? "border-transparent text-white"
                            : "border-current/25 opacity-75 hover:opacity-100"
                        }`}
                        style={isCurrent ? { backgroundColor: effectiveAccent } : undefined}
                        title={item.title}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </button>
                    )
                  })}
                {isShowingAll && (
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-70">
                    Showing all {activePreviewList.length}{" "}
                    {isProjects ? "projects" : previewTab === "laurel" ? "laurels" : "certificates"}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {!isShowingAll && (
                  <>
                    <button
                      type="button"
                      onClick={() => jumpPreviewByIndex(activePreviewIdx - 1)}
                      className="px-3 py-1 rounded-full border border-current/30 font-mono text-[10px] font-black uppercase inline-flex items-center gap-1 hover:opacity-80 cursor-pointer"
                    >
                      <ArrowLeft className="w-3 h-3" />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpPreviewByIndex(activePreviewIdx + 1)}
                      className="px-3 py-1 rounded-full border border-current/30 font-mono text-[10px] font-black uppercase inline-flex items-center gap-1 hover:opacity-80 cursor-pointer"
                    >
                      <span>Next</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </>
                )}

                {viewMode !== "grid" && (
                  <button
                    type="button"
                    onClick={() => setPreviewAll((prev) => !prev)}
                    className="px-3 py-1 rounded-full border font-mono text-[10px] font-black uppercase inline-flex items-center gap-1.5 cursor-pointer transition-all"
                    style={
                      previewAll
                        ? { backgroundColor: effectiveAccent, borderColor: effectiveAccent, color: "#fff" }
                        : { borderColor: effectiveAccent, color: effectiveAccent }
                    }
                  >
                    {previewAll ? <Ticket className="w-3 h-3" /> : <LayoutGrid className="w-3 h-3" />}
                    <span>{previewAll ? "Single Card" : `View All (${activePreviewList.length})`}</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
