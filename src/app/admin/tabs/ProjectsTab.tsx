"use client";

import React, { useState } from "react";
import {
  FolderCode,
  Folder,
  Terminal,
  Code2,
  Layers,
  Sparkles,
  Plus,
  Trash2,
  Edit,
  ExternalLink,
  Eye,
  EyeOff,
  Palette,
  Check,
  X,
} from "lucide-react";
import { Project, PortfolioData } from "@/data/portfolioData";
import {
  ADMIN_PALETTE_COLORS,
  BaseTabProps,
  INK_CARD_CLASS,
  INK_INPUT_CLASS,
  INK_BUTTON_PRIMARY,
  INK_BUTTON_SECONDARY,
} from "../shared";

export function ProjectsTab({ portfolio, setPortfolio, saveInstantly }: BaseTabProps) {
  const [editingTitle, setEditingTitle] = useState(false);
  const [newProjectCatInput, setNewProjectCatInput] = useState("");
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [customProjectCat, setCustomProjectCat] = useState("");
  const [techInput, setTechInput] = useState("");
  const [metricInput, setMetricInput] = useState("");
  const [featuresInput, setFeaturesInput] = useState("");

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
    color: "amber",
  });

  const projectCats = portfolio.projectCategories || [];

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
      metrics: ["High Accuracy"],
      features: [],
      githubUrl: "https://github.com/harsharyann",
      liveUrl: "",
      imageGradient: "from-amber-400 to-orange-500",
      color: "amber",
    });
    setCustomProjectCat(projectCats.length === 0 ? "General" : "");
    setTechInput("Python");
    setMetricInput("High Accuracy");
    setFeaturesInput("");
    setIsProjectModalOpen(true);
  };

  const openEditProjectModal = (p: Project) => {
    setEditingProject(p);
    setProjectForm({ ...p, color: p.color || "amber" });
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
      category: effectiveCategory,
    };

    let updatedProjects: Project[];
    if (editingProject) {
      updatedProjects = (portfolio.projects || []).map((p) => (p.id === editingProject.id ? finalProject : p));
    } else {
      updatedProjects = [finalProject, ...(portfolio.projects || [])];
    }

    const currentCats = portfolio.projectCategories || [];
    const updatedCats = currentCats.includes(effectiveCategory) ? currentCats : [...currentCats, effectiveCategory];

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
    const updatedProjects = (portfolio.projects || []).filter((p) => p.id !== id);
    const newPortfolio: PortfolioData = {
      ...portfolio,
      projects: updatedProjects,
    };
    setPortfolio(newPortfolio);
    await saveInstantly(newPortfolio, "Project deleted.");
  };

  const handleToggleProjectVisibility = async (id: string) => {
    const updated = (portfolio.projects || []).map((p) => {
      if (p.id === id) {
        return { ...p, isVisible: p.isVisible === false ? true : false };
      }
      return p;
    });
    const nextPort = { ...portfolio, projects: updated };
    setPortfolio(nextPort);
    await saveInstantly(nextPort, "Project visibility updated!");
  };

  return (
    <div className="space-y-6">
      {/* ── 1. HEADER + ADD PROJECT CTA ── */}
      <div className={`${INK_CARD_CLASS} space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-indigo-300 border-2 border-black shadow-[2.5px_2.5px_0_#000]">
              <FolderCode className="w-4 h-4 text-black" />
            </span>
            <div>
              <span className="block font-mono text-[10px] font-black uppercase tracking-widest text-indigo-700">
                Chapter 02 • {(portfolio.projects || []).length} Builds
              </span>
              <h2 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-black uppercase text-stone-900 leading-none">
                Projects Lab &amp; Showcase
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (editingTitle) {
                  void saveInstantly(portfolio, "Projects section headings saved!");
                }
                setEditingTitle(!editingTitle);
              }}
              className={INK_BUTTON_SECONDARY}
            >
              {editingTitle ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Edit className="w-3.5 h-3.5" />}
              <span>{editingTitle ? "Save Headings" : "Edit Headings"}</span>
            </button>

            <button
              type="button"
              onClick={openNewProjectModal}
              className={INK_BUTTON_PRIMARY}
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Add Project</span>
            </button>
          </div>
        </div>

        {editingTitle ? (
          <div className="pt-3 border-t-2 border-black/10 grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                Section Main Heading:
              </label>
              <input
                type="text"
                placeholder="Projects and Builds"
                value={portfolio.personal.projectsHeading ?? "Projects and Builds"}
                onChange={(e) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, projectsHeading: e.target.value },
                  }))
                }
                className={INK_INPUT_CLASS}
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                Section Narrative Subtitle:
              </label>
              <textarea
                rows={2}
                placeholder="End-to-end exploratory data analysis, foundational machine learning algorithms..."
                value={
                  portfolio.personal.projectsSubtitle ??
                  "End-to-end exploratory data analysis, foundational machine learning algorithms, and scientific Python tools engineered with clean code and mathematical rigor."
                }
                onChange={(e) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, projectsSubtitle: e.target.value },
                  }))
                }
                className={INK_INPUT_CLASS}
              />
            </div>
          </div>
        ) : (
          <div className="pt-3 border-t-2 border-black/10 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
            <div className="p-3 rounded-2xl bg-[#faf7f0] border-[1.5px] border-black/20">
              <span className="text-[10px] text-stone-500 font-black uppercase block">Main Heading</span>
              <span className="font-bold text-stone-900 text-sm">
                {portfolio.personal.projectsHeading || "Projects and Builds"}
              </span>
            </div>
            <div className="p-3 rounded-2xl bg-[#faf7f0] border-[1.5px] border-black/20">
              <span className="text-[10px] text-stone-500 font-black uppercase block">Narrative Subtitle</span>
              <span className="text-stone-700 line-clamp-2">
                {portfolio.personal.projectsSubtitle || "End-to-end exploratory data analysis..."}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* ── 2. NAVIGATION DOCK ICON SELECTOR ── */}
      <div className={`${INK_CARD_CLASS} space-y-3`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="font-mono text-xs font-black uppercase tracking-wider text-stone-900 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Projects Navigation Icon (Laptop Menu &amp; Mobile Dock)</span>
            </div>
            <p className="text-[11px] font-mono text-stone-600">
              Choose which icon represents Projects across both laptop dropdown and mobile bottom dock.
            </p>
          </div>

          <span className="px-3 py-0.5 rounded-full bg-indigo-100 border-[1.5px] border-black text-indigo-900 font-mono text-[10px] font-black uppercase self-start">
            Active: {portfolio.personal.projectsNavIcon || "foldercode"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {[
            { id: "foldercode", label: "Folder Code (<>)", icon: FolderCode },
            { id: "code", label: "Code Brackets (</>)", icon: Code2 },
            { id: "folder", label: "Clean Folder", icon: Folder },
            { id: "terminal", label: "Terminal (>_)", icon: Terminal },
            { id: "layers", label: "Stack Layers", icon: Layers },
          ].map((opt) => {
            const isSelected = (portfolio.personal.projectsNavIcon || "foldercode") === opt.id;
            const IconComp = opt.icon;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={async () => {
                  const updated = {
                    ...portfolio,
                    personal: {
                      ...portfolio.personal,
                      projectsNavIcon: opt.id as PortfolioData["personal"]["projectsNavIcon"],
                    },
                  };
                  setPortfolio(updated);
                  await saveInstantly(updated, `✓ Projects icon changed to "${opt.label}"!`);
                }}
                className={`px-3.5 py-2 rounded-full font-mono text-xs font-bold border-2 transition-all cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? "bg-indigo-300 text-black border-black font-black shadow-[2.5px_2.5px_0_#000]"
                    : "bg-[#faf7f0] hover:bg-indigo-100/70 text-stone-800 border-black/20 hover:border-black"
                }`}
              >
                <IconComp className={`w-4 h-4 ${isSelected ? "text-black stroke-[2.5]" : "text-indigo-600"}`} />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── 3. DYNAMIC CATEGORIES BAR ── */}
      <div className={`${INK_CARD_CLASS} space-y-3`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-black uppercase tracking-wider text-stone-900">
              Project Categories ({projectCats.length}):
            </span>
            <span className="text-[11px] text-stone-500 font-mono">
              (Live filter pills on the main site)
            </span>
          </div>

          <div className="flex items-center gap-1.5">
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
              placeholder="New category name..."
              className="px-3.5 py-1.5 text-xs rounded-full border-2 border-black font-mono focus:outline-none bg-[#faf7f0] focus:bg-white shadow-[1.5px_1.5px_0_#000]"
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
          {projectCats.length === 0 ? (
            <span className="text-xs font-mono text-stone-400 italic">No project categories defined yet. Type above and click &quot;+ Add&quot;.</span>
          ) : (
            projectCats.map((cat) => (
              <span
                key={cat}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border-[1.5px] border-black text-stone-900 font-mono text-xs font-bold shadow-[1.5px_1.5px_0_#000]"
              >
                <span>{cat}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveProjectCategory(cat)}
                  className="w-4 h-4 rounded-full flex items-center justify-center text-stone-500 hover:text-white hover:bg-rose-500 transition-colors cursor-pointer text-[10px]"
                  title={`Remove "${cat}"`}
                >
                  ✕
                </button>
              </span>
            ))
          )}
        </div>
      </div>

      {/* ── 4. PROJECTS GRID ── */}
      {(portfolio.projects || []).length === 0 ? (
        <div className={`${INK_CARD_CLASS} p-8 sm:p-12 text-center border-dashed font-mono space-y-2`}>
          <p className="text-stone-900 font-black text-sm">No projects added yet</p>
          <p className="text-stone-600 text-xs">Click &quot;Add Project&quot; above to publish your first project.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {(portfolio.projects || []).map((proj) => {
            const hex =
              ADMIN_PALETTE_COLORS.find((c) => c.id === proj.color)?.hex ||
              (proj.color?.startsWith("#") ? proj.color : "#6366f1");

            return (
              <div
                key={proj.id}
                className={`${INK_CARD_CLASS} flex flex-col justify-between space-y-4 hover:-translate-y-0.5`}
                style={{ boxShadow: `5px 5px 0 ${hex}` }}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span
                        className="px-2.5 py-0.5 rounded-full border border-black font-mono text-[10px] font-black uppercase text-black"
                        style={{ backgroundColor: `${hex}33` }}
                      >
                        {proj.category}
                      </span>
                      {proj.isVisible === false && (
                        <span className="px-2 py-0.5 rounded-full bg-rose-200 border border-black text-black font-mono text-[9px] font-black uppercase">
                          Hidden
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleToggleProjectVisibility(proj.id)}
                        className={`p-1.5 rounded-xl border border-black transition-colors cursor-pointer ${
                          proj.isVisible !== false
                            ? "bg-emerald-100 hover:bg-emerald-200 text-black"
                            : "bg-rose-100 hover:bg-rose-200 text-black"
                        }`}
                        title={proj.isVisible !== false ? "Hide project from main site" : "Show project on main site"}
                      >
                        {proj.isVisible !== false ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditProjectModal(proj)}
                        className="p-1.5 rounded-xl bg-indigo-100 hover:bg-indigo-200 border border-slate-900 text-slate-900 cursor-pointer"
                        title="Edit Project"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProject(proj.id)}
                        className="p-1.5 rounded-xl bg-rose-100 hover:bg-rose-300 border border-black text-black cursor-pointer"
                        title="Delete Project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <h3 className="font-['Space_Grotesk'] font-black text-base text-stone-900 line-clamp-1 uppercase">
                    {proj.title}
                  </h3>
                  <p className="font-mono text-xs text-stone-600 line-clamp-2 leading-relaxed">{proj.tagline}</p>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {proj.technologies?.slice(0, 4).map((t, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded-full bg-[#faf7f0] text-stone-800 font-mono text-[9.5px] font-bold border border-black/20">
                        {t}
                      </span>
                    ))}
                    {proj.technologies && proj.technologies.length > 4 && (
                      <span className="px-1.5 py-0.5 rounded-full bg-stone-100 text-stone-600 font-mono text-[9.5px] font-bold">
                        +{proj.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Links Footer */}
                <div className="pt-3 border-t border-black/10 flex items-center justify-between font-mono text-xs">
                  {proj.githubUrl ? (
                    <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="text-stone-800 hover:text-black flex items-center gap-1 font-bold hover:underline">
                      <span>GitHub</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-stone-400 text-[11px]">No GitHub Link</span>
                  )}

                  {proj.liveUrl ? (
                    <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="text-indigo-700 hover:underline flex items-center gap-1 font-bold">
                      <span>Live</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-stone-400 text-[11px]">No Live Link</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── 5. PROJECT EDIT/ADD MODAL ── */}
      {isProjectModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 rounded-3xl bg-[#fffdf8] border-2 border-black shadow-[10px_10px_0_#000] space-y-4 text-stone-900">
            <div className="flex items-center justify-between pb-3 border-b-2 border-black/10">
              <h3 className="font-['Space_Grotesk'] text-xl font-black uppercase text-stone-900">
                {editingProject ? "Edit Project" : "Add New Project"}
              </h3>
              <button
                type="button"
                onClick={() => setIsProjectModalOpen(false)}
                className="w-8 h-8 rounded-full bg-rose-100 hover:bg-rose-300 border border-black flex items-center justify-center text-black cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3.5 font-mono text-xs">
              <div>
                <label className="block text-stone-800 font-bold mb-1">Project Title *:</label>
                <input
                  type="text"
                  value={projectForm.title}
                  onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                  placeholder="e.g. Pneumonia Chest X-Ray Classifier"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">Short Tagline:</label>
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
                  <label className="block text-stone-800 font-bold mb-1">Category:</label>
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
                    <label className="block text-stone-800 font-bold mb-1">Custom Category Name:</label>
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
              <div className="p-3.5 rounded-2xl bg-[#faf7f0] border-[1.5px] border-black/20 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-slate-800 font-bold text-xs flex items-center gap-1.5">
                    <Palette className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Project Card Color Theme:</span>
                  </label>
                  <span className="text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded-full bg-white border border-black/25 text-stone-800">
                    {projectForm.color || "amber"}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {ADMIN_PALETTE_COLORS.map((col) => {
                    const isSelected = (projectForm.color || "amber").toLowerCase() === col.id;
                    return (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => setProjectForm({ ...projectForm, color: col.id })}
                        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-bold border-2 transition-all cursor-pointer ${
                          isSelected
                            ? "bg-black text-white border-black shadow-xs scale-105"
                            : "bg-white text-stone-800 border-black/20 hover:border-black"
                        }`}
                      >
                        <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: col.hex }} />
                        <span>{col.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* GitHub Repo URL & Live Demo URL */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-800 font-bold mb-1">GitHub Repo URL:</label>
                  <input
                    type="text"
                    value={projectForm.githubUrl}
                    onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })}
                    placeholder="https://github.com/harsharyann/..."
                    className={INK_INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="block text-stone-800 font-bold mb-1">Live Demo / Deployment URL:</label>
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
                <label className="block text-stone-800 font-bold mb-1">Detailed Description:</label>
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
                  <label className="block text-stone-800 font-bold mb-1">Technologies (Comma separated):</label>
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
                  <label className="block text-stone-800 font-bold mb-1">Key Metrics (Comma separated):</label>
                  <input
                    type="text"
                    value={metricInput}
                    onChange={(e) => {
                      setMetricInput(e.target.value);
                      const list = e.target.value.split(",").map((s) => s.trim()).filter(Boolean);
                      setProjectForm({ ...projectForm, metrics: list });
                    }}
                    placeholder="92.4% Accuracy, Sub-20ms Inference"
                    className={INK_INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">Key Features (One per line):</label>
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

            <div className="flex items-center justify-end gap-3 pt-4 border-t-2 border-black/10 font-mono text-xs">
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
                Save Project
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
