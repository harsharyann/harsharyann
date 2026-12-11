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
} from "lucide-react";
import { Project, PortfolioData } from "@/data/portfolioData";
import { ADMIN_PALETTE_COLORS, BaseTabProps } from "../shared";

export function ProjectsTab({ portfolio, setPortfolio, saveInstantly }: BaseTabProps) {
  const [editingTitle, setEditingTitle] = useState(false);
  const [newProjectCatInput, setNewProjectCatInput] = useState("");
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [customProjectCat, setCustomProjectCat] = useState("");
  const [techInput, setTechInput] = useState("");
  const [metricInput, setMetricInput] = useState("");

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
    saveInstantly(newPort, `Added category: "${trimmed}"`);
  };

  const handleRemoveProjectCategory = (cat: string) => {
    if (!confirm(`Remove category "${cat}"? Projects with this category will keep it until edited.`)) return;
    const updatedCats = projectCats.filter((c) => c !== cat);
    const newPort = { ...portfolio, projectCategories: updatedCats };
    setPortfolio(newPort);
    saveInstantly(newPort, `Removed category: "${cat}"`);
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
    setIsProjectModalOpen(true);
  };

  const openEditProjectModal = (p: Project) => {
    setEditingProject(p);
    setProjectForm({ ...p, color: p.color || "amber" });
    setCustomProjectCat("");
    setTechInput(p.technologies?.join(", ") || "");
    setMetricInput(p.metrics?.join(", ") || "");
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
      {/* ── 1. SECTION TITLE & SUBTITLE BAR (Consolidated from Sublines) ── */}
      <div className="p-5 sm:p-6 rounded-3xl bg-white border-2 border-black shadow-[4px_4px_0_#000] space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-indigo-500 border border-black" />
            <h3 className="font-['Space_Grotesk'] text-lg font-black uppercase text-stone-900">
              Projects Section Heading &amp; Narrative Subtitle
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              if (editingTitle) {
                saveInstantly(portfolio, "Projects section headings saved!");
              }
              setEditingTitle(!editingTitle);
            }}
            className={`px-3 py-1 rounded-xl font-mono text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 shadow-[1.5px_1.5px_0_#000] ${
              editingTitle
                ? "bg-emerald-400 hover:bg-emerald-300 text-black border-2 border-black"
                : "bg-amber-400 hover:bg-amber-300 text-black border-2 border-black"
            }`}
          >
            {editingTitle ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Save Headings</span>
              </>
            ) : (
              <>
                <Edit className="w-3.5 h-3.5" />
                <span>Edit Headings</span>
              </>
            )}
          </button>
        </div>

        {editingTitle ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-xs font-bold text-stone-700 mb-1">
                Section Main Heading:
              </label>
              <input
                type="text"
                placeholder="Projects and Builds"
                value={portfolio.personal.projectsHeading ?? ""}
                onChange={(e) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, projectsHeading: e.target.value },
                  }))
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs font-bold focus:border-black focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-xs font-bold text-stone-700 mb-1">
                Section Narrative Subtitle:
              </label>
              <textarea
                rows={2}
                placeholder="End-to-end exploratory data analysis, foundational machine learning algorithms..."
                value={portfolio.personal.projectsSubtitle ?? ""}
                onChange={(e) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, projectsSubtitle: e.target.value },
                  }))
                }
                className="w-full px-3.5 py-2 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
              />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
            <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
              <span className="text-[10px] text-stone-400 font-black uppercase block">Main Heading</span>
              <span className="font-bold text-stone-900 text-sm">
                {portfolio.personal.projectsHeading || "Projects and Builds"}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
              <span className="text-[10px] text-stone-400 font-black uppercase block">Narrative Subtitle</span>
              <span className="text-stone-700">
                {portfolio.personal.projectsSubtitle || "End-to-end exploratory data analysis..."}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* ── 2. HEADER + ADD PROJECT CTA ── */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-['Space_Grotesk'] text-2xl font-black uppercase text-stone-900">
            Projects Catalog ({portfolio.projects?.length || 0})
          </h2>
          <p className="font-mono text-xs text-stone-500">
            Manage technical builds, category filters, GitHub repositories, and live demo links
          </p>
        </div>

        <button
          type="button"
          onClick={openNewProjectModal}
          className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[2.5px_2.5px_0_#000] transition-all cursor-pointer flex items-center gap-1.5 active:translate-x-0.5 active:translate-y-0.5"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Add New Project</span>
        </button>
      </div>

      {/* ── 3. NAVIGATION DOCK ICON SELECTOR ── */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="font-mono text-xs font-black uppercase tracking-wider text-stone-900 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              <span>Projects Navigation Icon (Laptop Menu &amp; Mobile Dock)</span>
            </div>
            <p className="text-[11px] font-mono text-stone-500">
              Choose which icon represents Projects across both laptop dropdown and mobile bottom dock
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] text-stone-400">Current:</span>
            <span className="px-2 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 font-mono text-[10px] font-bold uppercase">
              {portfolio.personal.projectsNavIcon || "foldercode"}
            </span>
          </div>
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
                className={`px-3 py-2 rounded-xl font-mono text-xs font-bold border transition-all cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? "bg-black text-white border-black shadow-[2px_2px_0_#6366f1]"
                    : "bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200 hover:border-black"
                }`}
              >
                <IconComp className={`w-4 h-4 ${isSelected ? "text-indigo-400 stroke-[2.5]" : "text-stone-600"}`} />
                <span>{opt.label}</span>
                {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── 4. DYNAMIC CATEGORIES BAR ── */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-black uppercase tracking-wider text-stone-800">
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
              className="px-3 py-1.5 text-xs rounded-xl border border-stone-300 font-mono focus:border-black focus:outline-none bg-stone-50"
            />
            <button
              type="button"
              onClick={handleAddProjectCategory}
              className="px-3 py-1.5 bg-black text-white hover:bg-stone-800 text-xs font-mono font-bold rounded-xl cursor-pointer"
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
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-100 border border-stone-300 text-stone-800 font-mono text-xs font-bold shadow-xs hover:border-stone-400 transition-colors"
              >
                <span>{cat}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveProjectCategory(cat)}
                  className="w-4 h-4 rounded-full flex items-center justify-center text-stone-400 hover:text-white hover:bg-red-500 transition-colors cursor-pointer text-[10px]"
                  title={`Remove "${cat}"`}
                >
                  ✕
                </button>
              </span>
            ))
          )}
        </div>
      </div>

      {/* ── 5. PROJECTS GRID ── */}
      {(portfolio.projects || []).length === 0 ? (
        <div className="p-8 sm:p-12 text-center rounded-2xl bg-white border-2 border-dashed border-stone-200 font-mono space-y-2">
          <p className="text-stone-800 font-bold text-sm">No projects added yet</p>
          <p className="text-stone-500 text-xs">Click &quot;+ Add Project&quot; above to publish your first project.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {(portfolio.projects || []).map((proj) => (
            <div
              key={proj.id}
              className="p-5 rounded-2xl bg-white border-2 border-stone-200 hover:border-black flex flex-col justify-between space-y-4 shadow-sm hover:shadow-[4px_4px_0_#000] transition-all"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 font-mono text-[10px] font-bold uppercase">
                      {proj.category}
                    </span>
                    {proj.color && (
                      <span
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stone-100 border border-stone-300 font-mono text-[9px] font-bold uppercase text-stone-700"
                        title={`Color theme: ${proj.color}`}
                      >
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{
                            backgroundColor:
                              ADMIN_PALETTE_COLORS.find((c) => c.id === proj.color)?.hex ||
                              (proj.color.startsWith("#") ? proj.color : "#f59e0b"),
                          }}
                        />
                        <span>{proj.color}</span>
                      </span>
                    )}
                    {proj.isVisible === false && (
                      <span className="px-2 py-0.5 rounded-full bg-rose-100 border border-rose-300 text-rose-800 font-mono text-[9px] font-bold uppercase">
                        Hidden
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleToggleProjectVisibility(proj.id)}
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                        proj.isVisible !== false
                          ? "bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-black"
                          : "bg-rose-100 hover:bg-rose-200 text-rose-700"
                      }`}
                      title={proj.isVisible !== false ? "Hide project from main site" : "Show project on main site"}
                    >
                      {proj.isVisible !== false ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditProjectModal(proj)}
                      className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-black cursor-pointer"
                      title="Edit Project"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(proj.id)}
                      className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                      title="Delete Project"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="font-mono font-black text-base text-stone-900 line-clamp-1">{proj.title}</h3>
                <p className="font-mono text-xs text-stone-600 line-clamp-2 leading-relaxed">{proj.tagline}</p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {proj.technologies?.slice(0, 4).map((t, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 font-mono text-[9px] border border-stone-200">
                      {t}
                    </span>
                  ))}
                  {proj.technologies && proj.technologies.length > 4 && (
                    <span className="px-1.5 py-0.5 rounded-md bg-stone-100 text-stone-500 font-mono text-[9px]">
                      +{proj.technologies.length - 4}
                    </span>
                  )}
                </div>
              </div>

              {/* Links Footer */}
              <div className="pt-3 border-t border-stone-200 flex items-center justify-between font-mono text-xs">
                {proj.githubUrl ? (
                  <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="text-stone-700 hover:text-black flex items-center gap-1 font-bold hover:underline">
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-stone-400 text-[11px]">No GitHub Link</span>
                )}

                {proj.liveUrl ? (
                  <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="text-red-600 hover:text-red-800 flex items-center gap-1 font-bold hover:underline">
                    <span>Live</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-stone-400 text-[11px]">No Live Link</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── 6. PROJECT EDIT/ADD MODAL ── */}
      {isProjectModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 rounded-3xl bg-white border-2 border-black shadow-[10px_10px_0_#000] space-y-4 text-stone-900">
            <h3 className="font-['Space_Grotesk'] text-xl font-black uppercase text-stone-900">
              {editingProject ? "Edit Project" : "Add New Project"}
            </h3>

            <div className="space-y-3.5 font-mono text-xs">
              <div>
                <label className="block text-stone-800 font-bold mb-1">Project Title:</label>
                <input
                  type="text"
                  value={projectForm.title}
                  onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                  placeholder="e.g. Pneumonia Chest X-Ray Classifier"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 focus:border-black focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-800 font-bold mb-1">Short Tagline:</label>
                <input
                  type="text"
                  value={projectForm.tagline}
                  onChange={(e) => setProjectForm({ ...projectForm, tagline: e.target.value })}
                  placeholder="Short one-line summary"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 focus:border-black focus:bg-white focus:outline-none"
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
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 focus:border-black focus:bg-white focus:outline-none"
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
                      className="w-full px-3.5 py-2.5 rounded-xl bg-amber-50 border-2 border-amber-400 text-stone-900 focus:border-black focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {/* Color Theme Selector */}
              <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-stone-800 font-bold text-xs flex items-center gap-1.5">
                    <Palette className="w-3.5 h-3.5 text-amber-500" />
                    <span>Project Card Color Theme:</span>
                  </label>
                  <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-white border border-stone-300 text-stone-700">
                    Selected: {projectForm.color || "amber"}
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
                        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-mono font-bold border-2 transition-all cursor-pointer ${
                          isSelected
                            ? "bg-black text-white border-black shadow-xs scale-105"
                            : "bg-white text-stone-800 border-stone-200 hover:border-stone-400"
                        }`}
                      >
                        <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: col.hex }} />
                        <span>{col.name}</span>
                        {isSelected && <span className="text-amber-300 ml-0.5">✓</span>}
                      </button>
                    );
                  })}
                  <div className="flex items-center gap-1.5 px-2 py-1 rounded-xl bg-white border border-stone-200">
                    <span className="text-[10px] font-mono text-stone-500">Custom:</span>
                    <input
                      type="color"
                      value={
                        projectForm.color && projectForm.color.startsWith("#")
                          ? projectForm.color
                          : (ADMIN_PALETTE_COLORS.find((c) => c.id === projectForm.color)?.hex || "#f59e0b")
                      }
                      onChange={(e) => setProjectForm({ ...projectForm, color: e.target.value })}
                      className="w-5 h-5 rounded-full border border-stone-300 p-0 cursor-pointer overflow-hidden"
                      title="Pick custom hex color"
                    />
                  </div>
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
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 focus:border-black focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-stone-800 font-bold mb-1">Live Demo / Deployment URL:</label>
                  <input
                    type="text"
                    value={projectForm.liveUrl || ""}
                    onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
                    placeholder="https://demo.example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 focus:border-black focus:bg-white focus:outline-none"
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
                  className="w-full p-3 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 focus:border-black focus:bg-white focus:outline-none"
                />
              </div>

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
                  placeholder="Python, PyTorch, OpenCV, Scikit-Learn"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 focus:border-black focus:bg-white focus:outline-none"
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
                  placeholder="92.4% Accuracy, 5,000+ Samples, Sub-20ms Inference"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 focus:border-black focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-200 font-mono text-xs">
              <button
                type="button"
                onClick={() => setIsProjectModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveProject}
                className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-black uppercase tracking-wider border-2 border-black shadow-[2px_2px_0_#000] cursor-pointer"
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
