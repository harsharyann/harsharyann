"use client";

import React, { useMemo, useState } from "react";
import {
  Plus,
  Trash2,
  Edit,
  ExternalLink,
  Eye,
  EyeOff,
  Palette,
  X,
  Search,
  Copy,
  ArrowLeft,
  ArrowRight,
  Sun,
  Moon,
  LayoutGrid,
  Ticket,
  FolderGit2,
} from "lucide-react";
import { Project, PortfolioData } from "@/data/portfolioData";
import { ProjectTicketCard } from "@/components/ProjectTicketCard";
import { useEffectiveStock } from "@/components/ui/ticket-plate";
import {
  ADMIN_PALETTE_COLORS,
  BaseTabProps,
  AdminSectionBanner,
  ColorPickerField,
  INK_CARD_CLASS,
  INK_INPUT_CLASS,
  INK_BUTTON_PRIMARY,
  INK_BUTTON_SECONDARY,
} from "../shared";
import { TicketStudioPanel } from "../TicketStudioPanel";

export function ProjectsTab({ portfolio, setPortfolio, saveInstantly }: BaseTabProps) {
  const [newProjectCatInput, setNewProjectCatInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [customProjectCat, setCustomProjectCat] = useState("");
  const [techInput, setTechInput] = useState("");
  const [metricInput, setMetricInput] = useState("");
  const [featuresInput, setFeaturesInput] = useState("");
  const [modalPreviewDark, setModalPreviewDark] = useState(false);
  const [modalPreviewLayout, setModalPreviewLayout] = useState<"featured" | "grid">("featured");

  const [projectForm, setProjectForm] = useState<Project>({
    id: "",
    title: "",
    tagline: "",
    description: "",
    category: "",
    technologies: [],
    metrics: [],
    features: [],
    githubUrl: "",
    liveUrl: "",
    imageGradient: "from-amber-400 to-orange-500",
    color: "",
    isVisible: true,
  });

  const effectiveModalVariant = useEffectiveStock("auto", modalPreviewDark);
  const sectionAccent = (portfolio.personal?.projectsChapterColor || "#6366f1").trim();

  const allProjects = useMemo(() => portfolio.projects || [], [portfolio.projects]);
  const projectCats = portfolio.projectCategories || [];
  const visibleCount = allProjects.filter((p) => p.isVisible !== false).length;
  const hiddenCount = allProjects.length - visibleCount;

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allProjects
      .map((proj, realIdx) => ({ proj, realIdx }))
      .filter(({ proj }) => {
        if (filterCat !== "All" && proj.category !== filterCat) return false;
        if (!q) return true;
        return (
          proj.title.toLowerCase().includes(q) ||
          (proj.tagline || "").toLowerCase().includes(q) ||
          (proj.category || "").toLowerCase().includes(q) ||
          (proj.technologies || []).some((t) => t.toLowerCase().includes(q))
        );
      });
  }, [allProjects, filterCat, searchQuery]);

  const handleAddProjectCategory = () => {
    const trimmed = newProjectCatInput.trim();
    if (!trimmed) return;
    if (projectCats.includes(trimmed)) {
      alert("This category already exists!");
      return;
    }
    const updatedCats = [...projectCats, trimmed];
    const newPort = { ...portfolio, projectCategories: updatedCats };
    setPortfolio(newPort);
    setNewProjectCatInput("");
    void saveInstantly(newPort, `Added category: "${trimmed}"`);
  };

  const handleRemoveProjectCategory = (cat: string) => {
    if (!confirm(`Remove category "${cat}"? Projects with this category will keep it until edited.`)) return;
    const updatedCats = projectCats.filter((c) => c !== cat);
    const newPort = { ...portfolio, projectCategories: updatedCats };
    setPortfolio(newPort);
    if (filterCat === cat) setFilterCat("All");
    void saveInstantly(newPort, `Removed category: "${cat}"`);
  };

  const openNewProjectModal = () => {
    setEditingProject(null);
    setProjectForm({
      id: "proj-" + Date.now(),
      title: "",
      tagline: "",
      description: "",
      category: projectCats[0] || "General",
      technologies: ["Python"],
      metrics: [],
      features: [],
      githubUrl: "https://github.com/harsharyann",
      liveUrl: "",
      imageGradient: "from-indigo-500 to-purple-500",
      color: "",
      isVisible: true,
    });
    setCustomProjectCat(projectCats.length === 0 ? "General" : "");
    setTechInput("Python");
    setMetricInput("");
    setFeaturesInput("");
    setIsProjectModalOpen(true);
  };

  const openEditProjectModal = (p: Project) => {
    setEditingProject(p);
    setProjectForm({ ...p, color: p.color || "", isVisible: p.isVisible !== false });
    setCustomProjectCat("");
    setTechInput(p.technologies?.join(", ") || "");
    setMetricInput(p.metrics?.join(", ") || "");
    setFeaturesInput(p.features?.join("\n") || "");
    setIsProjectModalOpen(true);
  };

  const handleSaveProject = async () => {
    if (!projectForm.title.trim()) {
      alert("Please provide a project title");
      return;
    }

    const effectiveCategory = customProjectCat.trim() || projectForm.category || "General";
    const finalProject: Project = {
      ...projectForm,
      title: projectForm.title.trim(),
      category: effectiveCategory,
      isVisible: projectForm.isVisible !== false,
    };

    let updatedProjects: Project[];
    if (editingProject) {
      updatedProjects = allProjects.map((p) => (p.id === editingProject.id ? finalProject : p));
    } else {
      updatedProjects = [finalProject, ...allProjects];
    }

    const updatedCats = projectCats.includes(effectiveCategory)
      ? projectCats
      : [...projectCats, effectiveCategory];

    const newPortfolio: PortfolioData = {
      ...portfolio,
      projectCategories: updatedCats,
      projects: updatedProjects,
    };

    setPortfolio(newPortfolio);
    setIsProjectModalOpen(false);
    await saveInstantly(newPortfolio, editingProject ? "Project updated successfully!" : "New project published!");
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    const updatedProjects = allProjects.filter((p) => p.id !== id);
    const newPortfolio: PortfolioData = { ...portfolio, projects: updatedProjects };
    setPortfolio(newPortfolio);
    await saveInstantly(newPortfolio, "Project deleted.");
  };

  const handleToggleProjectVisibility = async (id: string) => {
    const updated = allProjects.map((p) =>
      p.id === id ? { ...p, isVisible: p.isVisible === false ? true : false } : p
    );
    const nextPort = { ...portfolio, projects: updated };
    setPortfolio(nextPort);
    await saveInstantly(nextPort, "Project visibility updated!");
  };

  const handleDuplicateProject = async (proj: Project) => {
    const clone: Project = {
      ...proj,
      id: `proj-${Date.now()}`,
      title: `${proj.title} (Copy)`,
      isVisible: false,
    };
    const nextPort = { ...portfolio, projects: [clone, ...allProjects] };
    setPortfolio(nextPort);
    await saveInstantly(nextPort, `Duplicated "${proj.title}" as hidden draft.`);
  };

  const handleMoveProject = async (realIdx: number, dir: -1 | 1) => {
    const targetIdx = realIdx + dir;
    if (targetIdx < 0 || targetIdx >= allProjects.length) return;
    const next = [...allProjects];
    const [moved] = next.splice(realIdx, 1);
    next.splice(targetIdx, 0, moved);
    const nextPort = { ...portfolio, projects: next };
    setPortfolio(nextPort);
    await saveInstantly(nextPort, "Reordered projects.");
  };

  const liveModalProject: Project = {
    ...projectForm,
    title: projectForm.title.trim() || "Untitled Project",
    tagline: projectForm.tagline.trim() || "Short summary appears right here",
    category: customProjectCat.trim() || projectForm.category || "General",
    technologies: projectForm.technologies.length ? projectForm.technologies : ["Python"],
  };

  return (
    <div className="space-y-6">
      <AdminSectionBanner
        chapter="CH. 02"
        title="Projects Lab"
        subtitle="Add, reorder, hide, preview, and customize project ticket cards and categories."
        accentHex="#10b981"
        icon={<FolderGit2 className="w-5 h-5" />}
      >
        <span className="px-2.5 py-1 rounded-lg bg-[#10b981]/14 border border-[#10b981]/40 font-mono text-[10px] font-black text-[#047857] dark:text-[#6ee7b7]">
          {visibleCount}/{allProjects.length} Live
        </span>
        {hiddenCount > 0 && (
          <span className="px-2.5 py-1 rounded-lg bg-rose-500/12 border border-rose-500/35 font-mono text-[10px] font-black text-rose-700 dark:text-rose-300">
            {hiddenCount} Hidden
          </span>
        )}
        <button
          type="button"
          onClick={openNewProjectModal}
          className={INK_BUTTON_PRIMARY}
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Add Project</span>
        </button>
      </AdminSectionBanner>

      {/* ── TICKET STUDIO (Layout + Inline Heading/Subtitle/Color + Real Item Preview) ── */}
      <TicketStudioPanel
        mode="projects"
        portfolio={portfolio}
        setPortfolio={setPortfolio}
        saveInstantly={saveInstantly}
      />

      {/* ── DYNAMIC CATEGORIES & SEARCH FILTER BAR ── */}
      <div className={`${INK_CARD_CLASS} space-y-3.5`}>
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-black uppercase tracking-wider text-[var(--foreground)]">
              Project Categories ({projectCats.length})
            </span>
            <span className="text-[11px] text-[var(--muted-foreground)] font-mono hidden sm:inline">
              (Filter pills &amp; quick sort)
            </span>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[var(--muted-foreground)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects..."
                className="pl-8 pr-3 py-1.5 text-xs rounded-full border border-[var(--divider)] font-mono focus:outline-none focus:border-indigo-500 bg-[var(--background)] text-[var(--foreground)] w-44"
              />
            </div>

            <input
              type="text"
              value={newProjectCatInput}
              onChange={(e) => setNewProjectCatInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddProjectCategory();
                }
              }}
              placeholder="New category..."
              className="px-3.5 py-1.5 text-xs rounded-full border-2 border-[var(--border)] font-mono focus:outline-none bg-[var(--surface)] text-[var(--foreground)] w-36"
            />
            <button
              type="button"
              onClick={handleAddProjectCategory}
              className="px-3.5 py-1.5 bg-indigo-300 hover:bg-indigo-400 text-black border-2 border-black shadow-[2px_2px_0_#000] text-xs font-mono font-black rounded-full cursor-pointer"
            >
              + Add
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => setFilterCat("All")}
            className={`px-3 py-1 rounded-full font-mono text-xs font-bold border-[1.5px] cursor-pointer transition-colors ${
              filterCat === "All"
                ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white"
                : "bg-[var(--background)] text-[var(--foreground)] border-[var(--divider)]"
            }`}
          >
            All ({allProjects.length})
          </button>
          {projectCats.map((cat) => {
            const count = allProjects.filter((p) => p.category === cat).length;
            const active = filterCat === cat;
            return (
              <span
                key={cat}
                className={`inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-full border-[1.5px] font-mono text-xs font-bold transition-colors ${
                  active
                    ? "bg-indigo-600 text-white border-indigo-700"
                    : "bg-indigo-50/80 dark:bg-indigo-500/15 border-black/25 dark:border-indigo-400/35 text-[var(--foreground)]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setFilterCat(active ? "All" : cat)}
                  className="cursor-pointer"
                >
                  {cat} ({count})
                </button>
                <button
                  type="button"
                  onClick={() => handleRemoveProjectCategory(cat)}
                  className="w-4 h-4 rounded-full flex items-center justify-center opacity-70 hover:opacity-100 hover:bg-rose-500 hover:text-white transition-colors cursor-pointer text-[10px]"
                  title={`Remove "${cat}"`}
                >
                  ✕
                </button>
              </span>
            );
          })}
        </div>
      </div>

      {/* ── PROJECTS GRID ── */}
      {filteredProjects.length === 0 ? (
        <div className={`${INK_CARD_CLASS} p-8 sm:p-12 text-center border-dashed font-mono space-y-2`}>
          <p className="text-[var(--foreground)] font-black text-sm">
            {allProjects.length === 0 ? "No projects added yet" : "No projects match your filter"}
          </p>
          <p className="text-[var(--muted-foreground)] text-xs">
            {allProjects.length === 0
              ? 'Click "Add Project" above to publish your first project.'
              : "Try clearing the search query or selecting All categories."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map(({ proj, realIdx }) => {
            const hex =
              ADMIN_PALETTE_COLORS.find((c) => c.id === proj.color)?.hex ||
              (proj.color?.startsWith("#") ? proj.color : sectionAccent);
            const isVis = proj.isVisible !== false;

            return (
              <div
                key={proj.id}
                className={`${INK_CARD_CLASS} flex flex-col justify-between space-y-4 hover:-translate-y-0.5 ${
                  !isVis ? "opacity-70 border-dashed" : ""
                }`}
                style={{ boxShadow: `5px 5px 0 ${hex}` }}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-mono text-[9.5px] font-black opacity-55">
                        #{String(realIdx + 1).padStart(2, "0")}
                      </span>
                      <span
                        className="px-2 py-0.5 rounded-full border border-black/25 dark:border-white/25 font-mono text-[10px] font-black uppercase text-[var(--foreground)]"
                        style={{ backgroundColor: `${hex}2B` }}
                      >
                        {proj.category}
                      </span>
                      {!isVis && (
                        <span className="px-2 py-0.5 rounded-full bg-rose-200 border border-black text-black font-mono text-[9px] font-black uppercase">
                          Hidden
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleMoveProject(realIdx, -1)}
                        disabled={realIdx === 0}
                        className="p-1 rounded-lg border border-[var(--divider)] hover:bg-[var(--background)] disabled:opacity-25 cursor-pointer disabled:cursor-not-allowed"
                        title="Move earlier"
                      >
                        <ArrowLeft className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveProject(realIdx, 1)}
                        disabled={realIdx === allProjects.length - 1}
                        className="p-1 rounded-lg border border-[var(--divider)] hover:bg-[var(--background)] disabled:opacity-25 cursor-pointer disabled:cursor-not-allowed"
                        title="Move later"
                      >
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <h3 className="font-['Space_Grotesk'] font-black text-base text-[var(--foreground)] line-clamp-1 uppercase">
                    {proj.title}
                  </h3>
                  <p className="font-mono text-xs text-[var(--muted-foreground)] line-clamp-2 leading-relaxed">
                    {proj.tagline}
                  </p>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {proj.technologies?.slice(0, 4).map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-full bg-[var(--background)] text-[var(--foreground)] font-mono text-[9.5px] font-bold border border-[var(--divider)]"
                      >
                        {t}
                      </span>
                    ))}
                    {proj.technologies && proj.technologies.length > 4 && (
                      <span className="px-1.5 py-0.5 rounded-full bg-[var(--background)] text-[var(--muted-foreground)] font-mono text-[9.5px] font-bold">
                        +{proj.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions & Links Footer */}
                <div className="pt-3 border-t border-[var(--divider)] space-y-2.5">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    {proj.githubUrl ? (
                      <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="text-[var(--foreground)] flex items-center gap-1 font-bold hover:underline">
                        <span>GitHub</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-[var(--muted-foreground)] text-[10.5px]">No GitHub</span>
                    )}

                    {proj.liveUrl ? (
                      <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 font-bold">
                        <span>Live</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-[var(--muted-foreground)] text-[10.5px]">No Live URL</span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditProjectModal(proj)}
                      className="flex-1 px-2.5 py-1.5 rounded-xl bg-indigo-100 hover:bg-indigo-200 border border-slate-900 text-slate-900 font-mono text-[10.5px] font-black inline-flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>Edit &amp; Preview</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleProjectVisibility(proj.id)}
                      className={`p-1.5 rounded-xl border border-black cursor-pointer ${
                        isVis ? "bg-emerald-100 hover:bg-emerald-200 text-black" : "bg-rose-100 hover:bg-rose-200 text-black"
                      }`}
                      title={isVis ? "Hide from site" : "Show on site"}
                    >
                      {isVis ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDuplicateProject(proj)}
                      className="p-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 border border-black text-black cursor-pointer"
                      title="Duplicate as draft"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(proj.id)}
                      className="p-1.5 rounded-xl bg-rose-100 hover:bg-rose-300 border border-black text-black cursor-pointer"
                      title="Delete project"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── SPLIT-PANE PROJECT EDIT/ADD MODAL WITH LIVE TICKET PREVIEW ── */}
      {isProjectModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-6xl max-h-[92vh] overflow-y-auto p-5 sm:p-7 rounded-3xl bg-[var(--surface)] border-2 border-[var(--border)] shadow-[10px_10px_0_#000] dark:shadow-[8px_8px_0_rgba(99,102,241,0.55)] space-y-5 text-[var(--foreground)]">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-[var(--divider)]">
              <div className="flex items-center gap-3 flex-wrap">
                <h3 className="font-['Space_Grotesk'] text-xl font-black uppercase">
                  {editingProject ? "Edit Project" : "Add New Project"}
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setProjectForm((prev) => ({
                      ...prev,
                      isVisible: prev.isVisible === false ? true : false,
                    }))
                  }
                  className={`px-2.5 py-1 rounded-full border font-mono text-[10px] font-black uppercase inline-flex items-center gap-1 cursor-pointer ${
                    projectForm.isVisible !== false
                      ? "bg-emerald-200 text-black border-black"
                      : "bg-rose-200 text-black border-black"
                  }`}
                >
                  {projectForm.isVisible !== false ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  <span>{projectForm.isVisible !== false ? "Visible on Site" : "Hidden Draft"}</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => setIsProjectModalOpen(false)}
                className="w-8 h-8 rounded-full bg-rose-100 hover:bg-rose-300 border border-black flex items-center justify-center text-black cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* LEFT: Full Editor Form */}
              <div className="lg:col-span-6 space-y-3.5 font-mono text-xs">
                <div>
                  <label className="block font-bold mb-1">Project Title *:</label>
                  <input
                    type="text"
                    value={projectForm.title}
                    onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                    placeholder="e.g. Pneumonia Chest X-Ray Classifier"
                    className={INK_INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1">Short Tagline:</label>
                  <input
                    type="text"
                    value={projectForm.tagline}
                    onChange={(e) => setProjectForm({ ...projectForm, tagline: e.target.value })}
                    placeholder="Short one-line summary"
                    className={INK_INPUT_CLASS}
                  />
                </div>

                {/* Category Selector */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold mb-1">Category:</label>
                    <select
                      value={customProjectCat ? "__custom__" : projectForm.category}
                      onChange={(e) => {
                        if (e.target.value === "__custom__") {
                          setCustomProjectCat("New Category");
                        } else {
                          setCustomProjectCat("");
                          setProjectForm({ ...projectForm, category: e.target.value });
                        }
                      }}
                      className={INK_INPUT_CLASS}
                    >
                      {projectCats.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                      <option value="__custom__">+ Enter Custom Category...</option>
                    </select>
                  </div>

                  {customProjectCat !== "" && (
                    <div>
                      <label className="block font-bold mb-1">Custom Category Name:</label>
                      <input
                        type="text"
                        value={customProjectCat}
                        onChange={(e) => setCustomProjectCat(e.target.value)}
                        placeholder="e.g. Robotics, GenAI"
                        className={INK_INPUT_CLASS}
                      />
                    </div>
                  )}
                </div>

                {/* Color Theme Selector */}
                <div className="p-3.5 rounded-2xl bg-[var(--background)] border border-[var(--divider)] space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <label className="font-bold text-xs flex items-center gap-1.5">
                      <Palette className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                      <span>Project Card Color:</span>
                    </label>
                    {projectForm.color ? (
                      <button
                        type="button"
                        onClick={() => setProjectForm({ ...projectForm, color: "" })}
                        className="font-mono text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                      >
                        Reset to Section Default
                      </button>
                    ) : (
                      <span className="font-mono text-[9.5px] uppercase text-[var(--muted-foreground)]">
                        Using Chapter Accent
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {ADMIN_PALETTE_COLORS.map((col) => {
                      const current = (projectForm.color || "").toLowerCase().trim();
                      const isSelected = current === col.id || current === col.hex.toLowerCase();
                      return (
                        <button
                          key={col.id}
                          type="button"
                          onClick={() => setProjectForm({ ...projectForm, color: col.hex })}
                          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border-2 transition-all cursor-pointer ${
                            isSelected
                              ? "bg-indigo-600 text-white border-indigo-600 scale-105"
                              : "bg-[var(--surface)] text-[var(--foreground)] border-[var(--divider)] hover:border-indigo-400"
                          }`}
                        >
                          <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: col.hex }} />
                          <span>{col.name}</span>
                        </button>
                      );
                    })}
                  </div>

                  <ColorPickerField
                    label="Custom Color (Optional)"
                    value={
                      ADMIN_PALETTE_COLORS.find((c) => c.id === projectForm.color)?.hex ||
                      (projectForm.color?.startsWith("#") ? projectForm.color : "") ||
                      sectionAccent
                    }
                    onChange={(hex) => setProjectForm({ ...projectForm, color: hex })}
                  />
                </div>

                {/* GitHub Repo URL & Live Demo URL */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold mb-1">GitHub Repo URL:</label>
                    <input
                      type="text"
                      value={projectForm.githubUrl}
                      onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })}
                      placeholder="https://github.com/harsharyann/..."
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Live Demo URL:</label>
                    <input
                      type="text"
                      value={projectForm.liveUrl || ""}
                      onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
                      placeholder="https://demo.example.com"
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold mb-1">Detailed Description:</label>
                  <textarea
                    rows={3}
                    value={projectForm.description}
                    onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                    placeholder="Explain the problem, methodology, and results..."
                    className={INK_INPUT_CLASS}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold mb-1">Technologies (Comma separated):</label>
                    <input
                      type="text"
                      value={techInput}
                      onChange={(e) => {
                        setTechInput(e.target.value);
                        const list = e.target.value.split(",").map((s) => s.trim()).filter(Boolean);
                        setProjectForm({ ...projectForm, technologies: list });
                      }}
                      placeholder="Python, PyTorch, OpenCV"
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Key Metrics (Comma separated):</label>
                    <input
                      type="text"
                      value={metricInput}
                      onChange={(e) => {
                        setMetricInput(e.target.value);
                        const list = e.target.value.split(",").map((s) => s.trim()).filter(Boolean);
                        setProjectForm({ ...projectForm, metrics: list });
                      }}
                      placeholder="92.4% Accuracy, Sub-20ms"
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold mb-1">Key Features (One per line):</label>
                  <textarea
                    rows={2}
                    value={featuresInput}
                    onChange={(e) => {
                      setFeaturesInput(e.target.value);
                      const list = e.target.value.split("\n").map((s) => s.trim()).filter(Boolean);
                      setProjectForm({ ...projectForm, features: list });
                    }}
                    placeholder="Real-time inference pipeline&#10;Interactive analytics dashboard"
                    className={INK_INPUT_CLASS}
                  />
                </div>
              </div>

              {/* RIGHT: Live Ticket Preview */}
              <div className="lg:col-span-6 lg:sticky lg:top-2 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] font-black uppercase tracking-wider text-[var(--muted-foreground)] inline-flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    <span>Live Ticket Preview</span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    <div className="inline-flex rounded-full border border-[var(--divider)] bg-[var(--background)] p-0.5">
                      <button
                        type="button"
                        onClick={() => setModalPreviewLayout("featured")}
                        className={`px-2 py-0.5 rounded-full font-mono text-[9.5px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                          modalPreviewLayout === "featured" ? "bg-indigo-600 text-white" : "text-[var(--muted-foreground)]"
                        }`}
                      >
                        <Ticket className="w-2.5 h-2.5" />
                        <span>Deck</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setModalPreviewLayout("grid")}
                        className={`px-2 py-0.5 rounded-full font-mono text-[9.5px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                          modalPreviewLayout === "grid" ? "bg-indigo-600 text-white" : "text-[var(--muted-foreground)]"
                        }`}
                      >
                        <LayoutGrid className="w-2.5 h-2.5" />
                        <span>Grid</span>
                      </button>
                    </div>
                    <div className="inline-flex rounded-full border border-[var(--divider)] bg-[var(--background)] p-0.5">
                      <button
                        type="button"
                        onClick={() => setModalPreviewDark(false)}
                        className={`px-2 py-0.5 rounded-full font-mono text-[9.5px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                          !modalPreviewDark ? "bg-indigo-600 text-white" : "text-[var(--muted-foreground)]"
                        }`}
                      >
                        <Sun className="w-2.5 h-2.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setModalPreviewDark(true)}
                        className={`px-2 py-0.5 rounded-full font-mono text-[9.5px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                          modalPreviewDark ? "bg-indigo-600 text-white" : "text-[var(--muted-foreground)]"
                        }`}
                      >
                        <Moon className="w-2.5 h-2.5" />
                      </button>
                    </div>
                  </div>
                </div>

                <div
                  data-preview-canvas="true"
                  className={`rounded-2xl border-2 p-4 transition-colors ${
                    modalPreviewDark
                      ? "bg-[#0D0E15] border-white/15 text-[#F5F5F4]"
                      : "bg-[#FAF8F3] border-black/20 text-[#171717]"
                  }`}
                >
                  <ProjectTicketCard
                    project={liveModalProject}
                    index={0}
                    total={Math.max(1, allProjects.length)}
                    variant={effectiveModalVariant}
                    layout={modalPreviewLayout}
                    sectionAccent={sectionAccent}
                    showBarcode
                    showSplats={false}
                    tilt={2}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t-2 border-[var(--divider)] font-mono text-xs">
              <button
                type="button"
                onClick={() => setIsProjectModalOpen(false)}
                className={INK_BUTTON_SECONDARY}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveProject}
                className={INK_BUTTON_PRIMARY}
              >
                {editingProject ? "Update Project" : "Publish Project"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
