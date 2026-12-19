"use client";

import React, { useState } from "react";
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  Sparkles,
  ExternalLink,
  X,
} from "lucide-react";
import {
  BaseTabProps,
  AdminSectionBanner,
  ChapterRibbonEditor,
  ColorPickerField,
  INK_CARD_CLASS,
  INK_INPUT_CLASS,
  INK_BUTTON_PRIMARY,
  INK_BUTTON_SECONDARY,
} from "../shared";
import type { CustomSection, CustomSectionItem } from "@/data/portfolioData";
import {
  CUSTOM_SECTION_ICON_OPTIONS,
  CustomSectionIcon,
} from "@/components/sections/CustomSectionsRenderer";

const SECTION_ACCENTS = [
  { id: "indigo", label: "Indigo", hex: "#6366f1" },
  { id: "emerald", label: "Emerald", hex: "#10b981" },
  { id: "amber", label: "Warm Gold", hex: "#f59e0b" },
  { id: "cyan", label: "Cyan", hex: "#06b6d4" },
  { id: "violet", label: "Violet", hex: "#8b5cf6" },
  { id: "rose", label: "Rose", hex: "#f43f5e" },
];

function resolveSectionAccentHex(accentColor?: string) {
  const found = SECTION_ACCENTS.find((c) => c.id === accentColor);
  if (found) return found.hex;
  if (accentColor && accentColor.startsWith("#")) return accentColor;
  return "#6366f1";
}

export function CustomSectionsTab({
  portfolio,
  setPortfolio,
  saveInstantly,
}: BaseTabProps) {
  const sections = portfolio.customSections || [];

  // Section Modal State
  const [isSectionModalOpen, setIsSectionModalOpen] = useState(false);
  const [editingSectionId, setEditingSectionId] = useState<string | null>(null);
  const [sectionForm, setSectionForm] = useState<CustomSection>({
    id: "",
    chapterTitle: "",
    badgeTag: "",
    subtitle: "",
    icon: "sparkles",
    accentColor: "indigo",
    layout: "cards",
    isVisible: true,
    showBookmarkRibbon: true,
    bookmarkNumber: "",
    bookmarkTitle: "",
    bookmarkColor: "",
    items: [],
  });

  // Item Modal State
  const [itemTargetSectionId, setItemTargetSectionId] = useState<string | null>(null);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [itemForm, setItemForm] = useState<CustomSectionItem>({
    id: "",
    title: "",
    subtitle: "",
    date: "",
    badge: "",
    description: "",
    tags: [],
    link: "",
    linkLabel: "",
    isVisible: true,
  });
  const [tagsInput, setTagsInput] = useState("");

  // ── Section Handlers ──
  const openNewSectionModal = () => {
    setEditingSectionId(null);
    setSectionForm({
      id: `sec-${Date.now()}`,
      chapterTitle: "",
      badgeTag: "CUSTOM",
      subtitle: "",
      icon: "sparkles",
      accentColor: "indigo",
      layout: "cards",
      isVisible: true,
      showBookmarkRibbon: true,
      bookmarkNumber: String(5 + sections.length).padStart(2, "0"),
      bookmarkTitle: "",
      bookmarkColor: "#6366f1",
      items: [],
    });
    setIsSectionModalOpen(true);
  };

  const openEditSectionModal = (sec: CustomSection) => {
    setEditingSectionId(sec.id);
    setSectionForm({
      ...sec,
      icon: sec.icon || "sparkles",
      showBookmarkRibbon: sec.showBookmarkRibbon !== false,
      bookmarkNumber: sec.bookmarkNumber ?? "",
      bookmarkTitle: sec.bookmarkTitle ?? "",
      bookmarkColor: sec.bookmarkColor || resolveSectionAccentHex(sec.accentColor),
    });
    setIsSectionModalOpen(true);
  };

  const handleSaveSection = () => {
    if (!sectionForm.chapterTitle.trim()) {
      alert("Section title is required.");
      return;
    }

    const updatedSections = editingSectionId
      ? sections.map((s) => (s.id === editingSectionId ? { ...sectionForm, items: s.items } : s))
      : [...sections, sectionForm];

    const updated = { ...portfolio, customSections: updatedSections };
    setPortfolio(updated);
    setIsSectionModalOpen(false);
    void saveInstantly(
      updated,
      editingSectionId ? "Custom section updated!" : "New custom section published!"
    );
  };

  const handleDeleteSection = (id: string) => {
    if (!confirm("Delete this custom section and all its entries?")) return;
    const updated = {
      ...portfolio,
      customSections: sections.filter((s) => s.id !== id),
    };
    setPortfolio(updated);
    void saveInstantly(updated, "Custom section deleted.");
  };

  const handleToggleSectionVisibility = (id: string) => {
    const updated = {
      ...portfolio,
      customSections: sections.map((s) =>
        s.id === id ? { ...s, isVisible: s.isVisible === false ? true : false } : s
      ),
    };
    setPortfolio(updated);
    void saveInstantly(updated, "Section visibility updated.");
  };

  const updateSectionBookmark = (id: string, patch: Partial<CustomSection>) => {
    setPortfolio((prev) => ({
      ...prev,
      customSections: (prev.customSections || []).map((s) =>
        s.id === id ? { ...s, ...patch } : s
      ),
    }));
  };

  const handleMoveSection = (idx: number, dir: -1 | 1) => {
    const targetIdx = idx + dir;
    if (targetIdx < 0 || targetIdx >= sections.length) return;
    const copy = [...sections];
    const [moved] = copy.splice(idx, 1);
    copy.splice(targetIdx, 0, moved);
    const updated = { ...portfolio, customSections: copy };
    setPortfolio(updated);
    void saveInstantly(updated, "Section order updated.");
  };

  // ── Item Handlers ──
  const openNewItemModal = (sectionId: string) => {
    setItemTargetSectionId(sectionId);
    setEditingItemId(null);
    setItemForm({
      id: "",
      title: "",
      subtitle: "",
      date: new Date().getFullYear().toString(),
      badge: "",
      description: "",
      tags: [],
      link: "",
      linkLabel: "Explore",
      isVisible: true,
    });
    setTagsInput("");
    setIsSectionModalOpen(false);
  };

  const openEditItemModal = (sectionId: string, item: CustomSectionItem) => {
    setItemTargetSectionId(sectionId);
    setEditingItemId(item.id);
    setItemForm({ ...item });
    setTagsInput((item.tags || []).join(", "));
  };

  const handleSaveItem = () => {
    if (!itemTargetSectionId || !itemForm.title.trim()) {
      alert("Entry title is required.");
      return;
    }

    const parsedTags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const finalItem: CustomSectionItem = {
      ...itemForm,
      id: itemForm.id || `item-${Date.now()}`,
      tags: parsedTags,
    };

    const updatedSections = sections.map((s) => {
      if (s.id !== itemTargetSectionId) return s;
      const items = s.items || [];
      const nextItems = editingItemId
        ? items.map((it) => (it.id === editingItemId ? finalItem : it))
        : [...items, finalItem];
      return { ...s, items: nextItems };
    });

    const updated = { ...portfolio, customSections: updatedSections };
    setPortfolio(updated);
    setItemTargetSectionId(null);
    void saveInstantly(updated, editingItemId ? "Entry updated!" : "New entry added!");
  };

  const handleDeleteItem = (sectionId: string, itemId: string) => {
    if (!confirm("Delete this entry?")) return;
    const updatedSections = sections.map((s) =>
      s.id === sectionId
        ? { ...s, items: (s.items || []).filter((it) => it.id !== itemId) }
        : s
    );
    const updated = { ...portfolio, customSections: updatedSections };
    setPortfolio(updated);
    void saveInstantly(updated, "Entry deleted.");
  };

  const handleToggleItemVisibility = (sectionId: string, itemId: string) => {
    const updatedSections = sections.map((s) =>
      s.id === sectionId
        ? {
            ...s,
            items: (s.items || []).map((it) =>
              it.id === itemId ? { ...it, isVisible: it.isVisible === false ? true : false } : it
            ),
          }
        : s
    );
    const updated = { ...portfolio, customSections: updatedSections };
    setPortfolio(updated);
    void saveInstantly(updated, "Entry visibility updated.");
  };

  const handleMoveItem = (sectionId: string, idx: number, dir: -1 | 1) => {
    const updatedSections = sections.map((s) => {
      if (s.id !== sectionId) return s;
      const items = [...(s.items || [])];
      const targetIdx = idx + dir;
      if (targetIdx < 0 || targetIdx >= items.length) return s;
      const [moved] = items.splice(idx, 1);
      items.splice(targetIdx, 0, moved);
      return { ...s, items };
    });
    const updated = { ...portfolio, customSections: updatedSections };
    setPortfolio(updated);
    void saveInstantly(updated, "Entry order updated.");
  };

  return (
    <div className="space-y-6">
      <AdminSectionBanner
        chapter="EXTRA"
        title="Custom Sections"
        subtitle="Create additional portfolio chapters like Research Notes, Open Source, Speaking, or Hackathons."
        accentHex="#fde047"
        icon={<Sparkles className="w-5 h-5" />}
      >
        <span className="px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[var(--divider)] font-mono text-[10px] font-black text-[var(--foreground)]">
          {sections.length} Chapters
        </span>
        <button
          type="button"
          onClick={openNewSectionModal}
          className={INK_BUTTON_PRIMARY}
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>New Section</span>
        </button>
      </AdminSectionBanner>

      {/* ── CUSTOM SECTIONS LIST ── */}
      {sections.length === 0 ? (
        <div className={`${INK_CARD_CLASS} p-10 text-center border-dashed font-mono space-y-3`}>
          <Sparkles className="w-7 h-7 mx-auto text-indigo-500" />
          <p className="text-sm font-black text-slate-900">No custom sections created yet</p>
          <p className="text-xs text-stone-500 max-w-md mx-auto">
            Create custom portfolio chapters like Open Source, Research Notes, Hackathons, or Speaking — they sync live onto your homepage!
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {sections.map((sec, sIdx) => {
            const items = sec.items || [];
            const isHidden = sec.isVisible === false;

            return (
              <div
                key={sec.id}
                className={`${INK_CARD_CLASS} space-y-4 ${isHidden ? "opacity-70" : ""}`}
              >
                {/* Section Header Bar */}
                <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-900/10">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {sec.showBookmarkRibbon !== false && (
                        <span
                          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border-[1.5px] border-black font-mono text-[9.5px] font-black uppercase text-slate-900"
                          style={{
                            boxShadow: `2px 2px 0 ${(sec.bookmarkColor || "").trim() || resolveSectionAccentHex(sec.accentColor)}`,
                          }}
                        >
                          <span
                            className="px-1.5 py-0.2 rounded-full text-[8.5px] text-white"
                            style={{
                              backgroundColor:
                                (sec.bookmarkColor || "").trim() || resolveSectionAccentHex(sec.accentColor),
                            }}
                          >
                            #{(sec.bookmarkNumber !== undefined ? sec.bookmarkNumber : String(5 + sIdx).padStart(2, "0")).trim() || "✦"}
                          </span>
                          <span>{(sec.bookmarkTitle !== undefined ? sec.bookmarkTitle : sec.chapterTitle).trim()}</span>
                        </span>
                      )}
                      {sec.badgeTag && (
                        <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 font-mono text-[10px] font-black uppercase text-indigo-800">
                          {sec.badgeTag}
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 font-mono text-[10px] font-bold text-slate-700 uppercase">
                        {sec.layout === "timeline" ? "Timeline Layout" : "Cards Grid"}
                      </span>
                      <span className="font-mono text-[10.5px] font-bold text-stone-500">
                        {items.length} {items.length === 1 ? "Entry" : "Entries"}
                      </span>
                    </div>
                      <h3 className="font-['Space_Grotesk'] text-lg font-black uppercase text-slate-900 dark:text-white flex items-center gap-2">
                        <span
                          className="inline-flex items-center justify-center w-7 h-7 rounded-lg text-white border border-black/20 dark:border-white/25 shrink-0"
                          style={{ backgroundColor: resolveSectionAccentHex(sec.accentColor) }}
                        >
                          <CustomSectionIcon icon={sec.icon} className="w-3.5 h-3.5" />
                        </span>
                        <span>{sec.chapterTitle}</span>
                      </h3>
                    {sec.subtitle && (
                      <p className="font-mono text-xs text-stone-600">{sec.subtitle}</p>
                    )}
                  </div>

                  {/* Section Controls */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openNewItemModal(sec.id)}
                      className={INK_BUTTON_PRIMARY}
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[3]" />
                      <span>Add Entry</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleSectionVisibility(sec.id)}
                      className={`p-2 rounded-xl border cursor-pointer ${
                        isHidden
                          ? "bg-stone-200 border-stone-300 text-stone-700"
                          : "bg-emerald-100 border-emerald-300 text-emerald-800"
                      }`}
                      title={isHidden ? "Show on Main Site" : "Hide from Main Site"}
                    >
                      {isHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleMoveSection(sIdx, -1)}
                      disabled={sIdx === 0}
                      className="p-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                      title="Move Up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleMoveSection(sIdx, 1)}
                      disabled={sIdx === sections.length - 1}
                      className="p-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                      title="Move Down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditSectionModal(sec)}
                      className="p-2 rounded-xl bg-indigo-100 hover:bg-indigo-200 border border-indigo-300 text-indigo-900 cursor-pointer"
                      title="Edit Section"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteSection(sec.id)}
                      className="p-2 rounded-xl bg-rose-100 hover:bg-rose-200 border border-rose-300 text-rose-900 cursor-pointer"
                      title="Delete Section"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Entries inside Section */}
                {items.length === 0 ? (
                  <div className="p-6 text-center rounded-2xl bg-slate-50/80 border border-dashed border-slate-300 font-mono text-xs text-stone-500">
                    No entries in this section yet — click &ldquo;Add Entry&rdquo; above.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {items.map((item, iIdx) => {
                      const itemHidden = item.isVisible === false;
                      return (
                      <div
                        key={item.id}
                        className={`p-4 rounded-2xl bg-white/80 dark:bg-white/[0.04] border border-slate-900/12 dark:border-white/15 flex flex-col justify-between gap-3 ${itemHidden ? "opacity-60 border-dashed" : ""}`}
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-mono text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200">
                              {item.badge || "Entry"}
                            </span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleToggleItemVisibility(sec.id, item.id)}
                                className={`p-1 rounded-lg cursor-pointer ${
                                  itemHidden
                                    ? "bg-stone-200 text-stone-700"
                                    : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                }`}
                                title={itemHidden ? "Show Entry" : "Hide Entry"}
                              >
                                {itemHidden ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleMoveItem(sec.id, iIdx, -1)}
                                disabled={iIdx === 0}
                                className="p-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:opacity-35 cursor-pointer"
                                title="Move Entry Up"
                              >
                                <ArrowUp className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleMoveItem(sec.id, iIdx, 1)}
                                disabled={iIdx === items.length - 1}
                                className="p-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 disabled:opacity-35 cursor-pointer"
                                title="Move Entry Down"
                              >
                                <ArrowDown className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => openEditItemModal(sec.id, item)}
                                className="p-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 cursor-pointer"
                                title="Edit Entry"
                              >
                                <Edit className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteItem(sec.id, item.id)}
                                className="p-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer"
                                title="Delete Entry"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>

                          <h4 className="font-['Space_Grotesk'] text-sm font-black uppercase text-slate-900 dark:text-white">
                            {item.title}
                          </h4>
                          {item.subtitle && (
                            <p className="font-mono text-[11px] font-bold text-stone-600 dark:text-stone-300">
                              {item.subtitle}
                            </p>
                          )}
                          {item.description && (
                            <p className="font-mono text-[10.5px] text-stone-500 dark:text-stone-400 line-clamp-2">
                              {item.description}
                            </p>
                          )}
                        </div>

                        {item.link && (
                          <a
                            href={item.link.startsWith("http") ? item.link : `https://${item.link}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                          >
                            <span>{item.linkLabel || "Open Link"}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ── CHAPTER BOOKMARKS STUDIO (#01 - #04 + CUSTOM CHAPTERS) ── */}
      <div className={`${INK_CARD_CLASS} space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-900/10">
          <div>
            <h3 className="font-['Space_Grotesk'] text-lg font-black uppercase text-slate-900">
              Chapter Bookmarks Studio (#01 – #0{4 + sections.length})
            </h3>
            <p className="font-mono text-[11px] text-stone-600 mt-0.5">
              Customize built-in chapter bookmark pills (#01–#04), edit custom section bookmarks, or add a brand new chapter directly here.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={openNewSectionModal}
              className={INK_BUTTON_SECONDARY}
            >
              <Plus className="w-3.5 h-3.5 stroke-[3]" />
              <span>Add New Chapter</span>
            </button>
            <button
              type="button"
              onClick={() => void saveInstantly(portfolio, "All chapter bookmarks updated!")}
              className={INK_BUTTON_PRIMARY}
            >
              Save Bookmarks
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <div className="space-y-2.5 p-3.5 rounded-2xl border border-black/15 bg-[#faf7f0]/60">
            <span className="font-mono text-[10px] font-black uppercase tracking-wider text-violet-700">
              Chapter 01 · About &amp; Work
            </span>
            <ChapterRibbonEditor
              portfolio={portfolio}
              setPortfolio={setPortfolio}
              showKey="showAboutChapterRibbon"
              numberKey="aboutChapterNumber"
              titleKey="aboutChapterTitle"
              colorKey="aboutChapterColor"
              defaultNumber="01"
              defaultTitle="The Mind Behind the Architecture"
              defaultColor="#f59e0b"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <div>
                <label className="block font-mono text-[10px] font-bold text-stone-600 mb-1">
                  Zone Badge:
                </label>
                <input
                  type="text"
                  value={portfolio.personal?.aboutZoneBadge ?? "✦ THE MIND BEHIND THE ARCHITECTURE"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, aboutZoneBadge: e.target.value },
                    }))
                  }
                  placeholder="✦ THE MIND BEHIND THE ARCHITECTURE"
                  className={INK_INPUT_CLASS}
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] font-bold text-stone-600 mb-1">
                  Section Title (Live Site):
                </label>
                <input
                  type="text"
                  value={portfolio.personal?.aboutHeading ?? "Behind the Terminal"}
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, aboutHeading: e.target.value },
                    }))
                  }
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>
            <div>
              <label className="block font-mono text-[10px] font-bold text-stone-600 mb-1">
                Section Narrative Subtitle:
              </label>
              <input
                type="text"
                value={
                  portfolio.personal?.aboutSubtitle ??
                  "Curious mind blending machine learning fundamentals with expressive software architecture."
                }
                onChange={(e) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, aboutSubtitle: e.target.value },
                  }))
                }
                className={INK_INPUT_CLASS}
              />
            </div>
          </div>

          <div className="space-y-2.5 p-3.5 rounded-2xl border border-black/15 bg-[#faf7f0]/60">
            <span className="font-mono text-[10px] font-black uppercase tracking-wider text-indigo-700">
              Chapter 02 · Projects Lab
            </span>
            <ChapterRibbonEditor
              portfolio={portfolio}
              setPortfolio={setPortfolio}
              showKey="showProjectsChapterRibbon"
              numberKey="projectsChapterNumber"
              titleKey="projectsChapterTitle"
              colorKey="projectsChapterColor"
              defaultNumber="02"
              defaultTitle="Project Lab and Code"
              defaultColor="#6366f1"
            />
            <div>
              <label className="block font-mono text-[10px] font-bold text-stone-600 mb-1">
                Section Title (Live Site):
              </label>
              <input
                type="text"
                value={portfolio.personal?.projectsHeading ?? "Projects and Builds"}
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
              <label className="block font-mono text-[10px] font-bold text-stone-600 mb-1">
                Section Narrative Subtitle:
              </label>
              <input
                type="text"
                value={
                  portfolio.personal?.projectsSubtitle ??
                  "End-to-end exploratory data analysis, foundational machine learning algorithms, and scientific Python tools."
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

          <div className="space-y-2.5 p-3.5 rounded-2xl border border-black/15 bg-[#faf7f0]/60">
            <span className="font-mono text-[10px] font-black uppercase tracking-wider text-emerald-700">
              Chapter 03 · Credentials &amp; Skills
            </span>
            <ChapterRibbonEditor
              portfolio={portfolio}
              setPortfolio={setPortfolio}
              showKey="showCertificatesChapterRibbon"
              numberKey="certificatesChapterNumber"
              titleKey="certificatesChapterTitle"
              colorKey="certificatesChapterColor"
              defaultNumber="03"
              defaultTitle="Certifications and Laurels"
              defaultColor="#10b981"
            />
            <div>
              <label className="block font-mono text-[10px] font-bold text-stone-600 mb-1">
                Section Title (Live Site):
              </label>
              <input
                type="text"
                value={portfolio.personal?.certificatesHeading ?? "Certifications and Laurels"}
                onChange={(e) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, certificatesHeading: e.target.value },
                  }))
                }
                className={INK_INPUT_CLASS}
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] font-bold text-stone-600 mb-1">
                Section Narrative Subtitle:
              </label>
              <input
                type="text"
                value={
                  portfolio.personal?.certificatesSubtitle ??
                  "Verified academic achievements, hackathon laurels, and institutional recognitions."
                }
                onChange={(e) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, certificatesSubtitle: e.target.value },
                  }))
                }
                className={INK_INPUT_CLASS}
              />
            </div>
            <div className="pt-2 border-t border-black/10 dark:border-white/10 space-y-2">
              <span className="block font-mono text-[9.5px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Laurels Subsection Header
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-mono text-[10px] font-bold text-stone-600 mb-1">
                    Laurels Heading:
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal?.laurelsTitle ?? "LAURELS"}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, laurelsTitle: e.target.value },
                      }))
                    }
                    placeholder="LAURELS"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] font-bold text-stone-600 mb-1">
                    Bracket Tag:
                  </label>
                  <input
                    type="text"
                    value={portfolio.personal?.laurelsBadgeText ?? "[HONORS & ACCOLADES]"}
                    onChange={(e) =>
                      setPortfolio((prev) => ({
                        ...prev,
                        personal: { ...prev.personal, laurelsBadgeText: e.target.value },
                      }))
                    }
                    placeholder="[HONORS & ACCOLADES]"
                    className={INK_INPUT_CLASS}
                  />
                </div>
              </div>
              <div>
                <label className="block font-mono text-[10px] font-bold text-stone-600 mb-1">
                  Laurels Subheading:
                </label>
                <input
                  type="text"
                  value={
                    portfolio.personal?.laurelsSubtitle ??
                    "Academic accolades, hackathon triumphs, research publications & technical literature."
                  }
                  onChange={(e) =>
                    setPortfolio((prev) => ({
                      ...prev,
                      personal: { ...prev.personal, laurelsSubtitle: e.target.value },
                    }))
                  }
                  placeholder="Academic accolades, hackathon triumphs..."
                  className={INK_INPUT_CLASS}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2.5 p-3.5 rounded-2xl border border-black/15 bg-[#faf7f0]/60">
            <span className="font-mono text-[10px] font-black uppercase tracking-wider text-pink-700">
              Chapter 04 · Contact &amp; Dispatch
            </span>
            <ChapterRibbonEditor
              portfolio={portfolio}
              setPortfolio={setPortfolio}
              showKey="showContactChapterRibbon"
              numberKey="contactChapterNumber"
              titleKey="contactChapterTitle"
              colorKey="contactChapterColor"
              defaultNumber={String(4 + sections.filter((s) => s.isVisible !== false).length).padStart(2, "0")}
              defaultTitle="Direct Communications and Dispatch"
              defaultColor="#f43f5e"
            />
            <div>
              <label className="block font-mono text-[10px] font-bold text-stone-600 mb-1">
                Section Title (Live Site):
              </label>
              <input
                type="text"
                value={portfolio.personal?.contactTitle ?? "Send a Dispatch"}
                onChange={(e) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, contactTitle: e.target.value },
                  }))
                }
                className={INK_INPUT_CLASS}
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] font-bold text-stone-600 mb-1">
                Section Narrative Subtitle:
              </label>
              <input
                type="text"
                value={
                  portfolio.personal?.contactSubtitle ??
                  "Have an interesting machine learning challenge, internship opportunity, or algorithmic project in mind?"
                }
                onChange={(e) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, contactSubtitle: e.target.value },
                  }))
                }
                className={INK_INPUT_CLASS}
              />
            </div>
          </div>

          {/* Dynamic Custom Chapter Bookmark Cards */}
          {sections.map((sec, sIdx) => {
            const defaultNum = String(5 + sIdx).padStart(2, "0");
            const numVal = sec.bookmarkNumber !== undefined ? sec.bookmarkNumber : defaultNum;
            const titleVal = sec.bookmarkTitle !== undefined ? sec.bookmarkTitle : sec.chapterTitle;
            const colorVal = (sec.bookmarkColor || "").trim() || resolveSectionAccentHex(sec.accentColor);
            const isShown = sec.showBookmarkRibbon !== false;

            return (
              <div key={sec.id} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-black uppercase tracking-wider text-amber-700 truncate flex items-center gap-1.5">
                    <CustomSectionIcon icon={sec.icon} className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">Custom Chapter {defaultNum} · {sec.chapterTitle}</span>
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleMoveSection(sIdx, -1)}
                      disabled={sIdx === 0}
                      className="p-1 rounded-md border border-black/15 dark:border-white/20 bg-white dark:bg-white/10 disabled:opacity-35 cursor-pointer"
                      title="Move Chapter Up"
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveSection(sIdx, 1)}
                      disabled={sIdx === sections.length - 1}
                      className="p-1 rounded-md border border-black/15 dark:border-white/20 bg-white dark:bg-white/10 disabled:opacity-35 cursor-pointer"
                      title="Move Chapter Down"
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditSectionModal(sec)}
                      className="font-mono text-[9.5px] font-bold text-indigo-700 hover:underline cursor-pointer"
                    >
                      Edit ↗
                    </button>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-amber-50/45 border-[1.5px] border-black/15 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-[10px] font-black uppercase tracking-wider text-slate-700">
                        Top Bookmark Pill:
                      </span>
                      {isShown && (numVal.trim() || titleVal.trim()) ? (
                        <span
                          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border-2 border-black text-[10px] font-black uppercase truncate"
                          style={{ boxShadow: `2.5px 2.5px 0 ${colorVal}` }}
                        >
                          {numVal.trim() && (
                            <span
                              className="px-1.5 py-0.2 rounded-full text-[8.5px] text-white font-mono"
                              style={{ backgroundColor: colorVal }}
                            >
                              #{numVal.trim()}
                            </span>
                          )}
                          <span className="truncate">{titleVal.trim()}</span>
                          <span style={{ color: colorVal }}>✦</span>
                        </span>
                      ) : (
                        <span className="font-mono text-[10px] text-stone-500 italic">Hidden</span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => updateSectionBookmark(sec.id, { showBookmarkRibbon: !isShown })}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border font-mono text-[9.5px] font-bold cursor-pointer transition-colors ${
                        isShown
                          ? "bg-emerald-50 border-emerald-400 text-emerald-800 hover:bg-emerald-100"
                          : "bg-rose-50 border-rose-300 text-rose-700 hover:bg-rose-100"
                      }`}
                    >
                      {isShown ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      <span>{isShown ? "Pill Shown" : "Pill Hidden"}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
                    <div className="sm:col-span-3">
                      <label className="block font-mono text-[10px] font-bold text-stone-700 mb-1">
                        Badge #
                      </label>
                      <input
                        type="text"
                        value={numVal}
                        onChange={(e) => updateSectionBookmark(sec.id, { bookmarkNumber: e.target.value })}
                        placeholder={defaultNum}
                        className={INK_INPUT_CLASS}
                      />
                    </div>
                    <div className="sm:col-span-5">
                      <label className="block font-mono text-[10px] font-bold text-stone-700 mb-1">
                        Pill Title
                      </label>
                      <input
                        type="text"
                        value={titleVal}
                        onChange={(e) => updateSectionBookmark(sec.id, { bookmarkTitle: e.target.value })}
                        placeholder={sec.chapterTitle}
                        className={INK_INPUT_CLASS}
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <ColorPickerField
                        label="Accent Color"
                        value={colorVal}
                        onChange={(hex) => updateSectionBookmark(sec.id, { bookmarkColor: hex })}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Quick Dashed "+ Add New Chapter" Tile inside the Bookmarks Grid */}
          <button
            type="button"
            onClick={openNewSectionModal}
            className="min-h-[152px] rounded-2xl border-2 border-dashed border-black/20 hover:border-indigo-500 bg-slate-50/50 hover:bg-indigo-50/45 p-5 flex flex-col items-center justify-center gap-2 text-center transition-all cursor-pointer group"
          >
            <span className="w-10 h-10 rounded-full bg-white border-2 border-black shadow-[2px_2px_0_#000] group-hover:bg-indigo-600 group-hover:text-white flex items-center justify-center transition-colors">
              <Plus className="w-5 h-5 stroke-[2.6]" />
            </span>
            <span className="font-['Space_Grotesk'] text-sm font-black uppercase text-slate-900">
              Add New Chapter (#0{5 + sections.length})
            </span>
            <span className="font-mono text-[10px] text-stone-500 max-w-xs">
              Create a new portfolio section with its own custom top bookmark pill &amp; colorway.
            </span>
          </button>
        </div>
      </div>

      {/* ── SECTION CREATE/EDIT MODAL ── */}
      {isSectionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-lg bg-[#fffdf8] rounded-3xl border-2 border-black shadow-[8px_8px_0_#000] p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b-2 border-black/10">
              <h3 className="font-['Space_Grotesk'] text-lg font-black uppercase text-stone-900">
                {editingSectionId ? "Edit Custom Section" : "New Custom Section"}
              </h3>
              <button
                type="button"
                onClick={() => setIsSectionModalOpen(false)}
                className="w-8 h-8 rounded-full bg-rose-100 hover:bg-rose-300 border border-black flex items-center justify-center text-black cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div>
                <label className="block font-bold text-stone-800 mb-1">Chapter Title *:</label>
                <input
                  type="text"
                  value={sectionForm.chapterTitle}
                  onChange={(e) => setSectionForm({ ...sectionForm, chapterTitle: e.target.value })}
                  placeholder="e.g. Open Source & Community"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-800 mb-1">Badge Tag:</label>
                  <input
                    type="text"
                    value={sectionForm.badgeTag || ""}
                    onChange={(e) => setSectionForm({ ...sectionForm, badgeTag: e.target.value })}
                    placeholder="OPEN SOURCE"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-800 mb-1">Layout Style:</label>
                  <select
                    value={sectionForm.layout || "cards"}
                    onChange={(e) =>
                      setSectionForm({
                        ...sectionForm,
                        layout: e.target.value as "cards" | "timeline",
                      })
                    }
                    className={INK_INPUT_CLASS}
                  >
                    <option value="cards">Bento Cards Grid</option>
                    <option value="timeline">Timeline Track</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-800 mb-1">Narrative Subtitle:</label>
                <textarea
                  rows={2}
                  value={sectionForm.subtitle || ""}
                  onChange={(e) => setSectionForm({ ...sectionForm, subtitle: e.target.value })}
                  placeholder="Brief description shown under the section heading on your site"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block font-bold text-stone-800 mb-1.5">Section Icon:</label>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5">
                  {CUSTOM_SECTION_ICON_OPTIONS.map((opt) => {
                    const active = (sectionForm.icon || "sparkles") === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSectionForm({ ...sectionForm, icon: opt.id })}
                        className={`px-2 py-2 rounded-xl border font-mono text-[9.5px] font-bold flex flex-col items-center justify-center gap-1 cursor-pointer transition-all ${
                          active
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                            : "bg-white dark:bg-white/[0.06] text-stone-700 dark:text-stone-200 border-black/15 dark:border-white/15 hover:border-indigo-400"
                        }`}
                      >
                        <CustomSectionIcon icon={opt.id} className="w-4 h-4" />
                        <span className="truncate max-w-full">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-800 mb-1">Accent Colorway:</label>
                <div className="flex flex-wrap gap-1.5">
                  {SECTION_ACCENTS.map((col) => (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() =>
                        setSectionForm({
                          ...sectionForm,
                          accentColor: col.id,
                          bookmarkColor: col.hex,
                        })
                      }
                      className={`px-2.5 py-1 rounded-full border font-mono text-[10px] font-bold flex items-center gap-1.5 cursor-pointer ${
                        (sectionForm.accentColor || "indigo") === col.id
                          ? "bg-indigo-600 text-white border-indigo-600"
                          : "bg-white dark:bg-white/[0.06] text-stone-800 dark:text-stone-200 border-black/20 dark:border-white/20"
                      }`}
                    >
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: col.hex }} />
                      <span>{col.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Bookmark Ribbon Controls */}
              <div className="p-3.5 rounded-2xl bg-slate-50/90 border-[1.5px] border-black/15 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[10px] font-black uppercase tracking-wider text-slate-700">
                      Custom Bookmark Pill:
                    </span>
                    {sectionForm.showBookmarkRibbon !== false && (
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border-[1.5px] border-black text-[9.5px] font-black uppercase truncate"
                        style={{
                          boxShadow: `2px 2px 0 ${(sectionForm.bookmarkColor || "").trim() || resolveSectionAccentHex(sectionForm.accentColor)}`,
                        }}
                      >
                        {(sectionForm.bookmarkNumber || "").trim() && (
                          <span
                            className="px-1.5 py-0.2 rounded-full text-[8px] text-white"
                            style={{
                              backgroundColor:
                                (sectionForm.bookmarkColor || "").trim() ||
                                resolveSectionAccentHex(sectionForm.accentColor),
                            }}
                          >
                            #{(sectionForm.bookmarkNumber || "").trim()}
                          </span>
                        )}
                        <span className="truncate">
                          {(sectionForm.bookmarkTitle || sectionForm.chapterTitle || "Custom Chapter").trim()}
                        </span>
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setSectionForm({
                        ...sectionForm,
                        showBookmarkRibbon: sectionForm.showBookmarkRibbon === false,
                      })
                    }
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border font-mono text-[9.5px] font-bold cursor-pointer transition-colors ${
                      sectionForm.showBookmarkRibbon !== false
                        ? "bg-emerald-50 border-emerald-400 text-emerald-800"
                        : "bg-rose-50 border-rose-300 text-rose-700"
                    }`}
                  >
                    {sectionForm.showBookmarkRibbon !== false ? (
                      <Eye className="w-3 h-3" />
                    ) : (
                      <EyeOff className="w-3 h-3" />
                    )}
                    <span>{sectionForm.showBookmarkRibbon !== false ? "Pill Shown" : "Pill Hidden"}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
                  <div className="sm:col-span-3">
                    <label className="block font-mono text-[10px] font-bold text-stone-700 mb-1">
                      Bookmark #
                    </label>
                    <input
                      type="text"
                      value={sectionForm.bookmarkNumber ?? ""}
                      onChange={(e) => setSectionForm({ ...sectionForm, bookmarkNumber: e.target.value })}
                      placeholder="05"
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                  <div className="sm:col-span-5">
                    <label className="block font-mono text-[10px] font-bold text-stone-700 mb-1">
                      Bookmark Title
                    </label>
                    <input
                      type="text"
                      value={sectionForm.bookmarkTitle ?? ""}
                      onChange={(e) => setSectionForm({ ...sectionForm, bookmarkTitle: e.target.value })}
                      placeholder={sectionForm.chapterTitle || "Uses Chapter Title"}
                      className={INK_INPUT_CLASS}
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <ColorPickerField
                      label="Pill Color"
                      value={
                        (sectionForm.bookmarkColor || "").trim() ||
                        resolveSectionAccentHex(sectionForm.accentColor)
                      }
                      onChange={(hex) => setSectionForm({ ...sectionForm, bookmarkColor: hex })}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t-2 border-black/10">
              <button
                type="button"
                onClick={() => setIsSectionModalOpen(false)}
                className={INK_BUTTON_SECONDARY}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveSection}
                className={INK_BUTTON_PRIMARY}
              >
                Save Section
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── ENTRY CREATE/EDIT MODAL ── */}
      {itemTargetSectionId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-lg bg-[#fffdf8] rounded-3xl border-2 border-black shadow-[8px_8px_0_#000] p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b-2 border-black/10">
              <h3 className="font-['Space_Grotesk'] text-lg font-black uppercase text-stone-900">
                {editingItemId ? "Edit Section Entry" : "Add Section Entry"}
              </h3>
              <button
                type="button"
                onClick={() => setItemTargetSectionId(null)}
                className="w-8 h-8 rounded-full bg-rose-100 hover:bg-rose-300 border border-black flex items-center justify-center text-black cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div>
                <label className="block font-bold text-stone-800 mb-1">Entry Title *:</label>
                <input
                  type="text"
                  value={itemForm.title}
                  onChange={(e) => setItemForm({ ...itemForm, title: e.target.value })}
                  placeholder="e.g. FastML Feature Store PR"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-800 mb-1">Subtitle / Org:</label>
                  <input
                    type="text"
                    value={itemForm.subtitle || ""}
                    onChange={(e) => setItemForm({ ...itemForm, subtitle: e.target.value })}
                    placeholder="e.g. Core Contributor"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-800 mb-1">Date / Period:</label>
                  <input
                    type="text"
                    value={itemForm.date || ""}
                    onChange={(e) => setItemForm({ ...itemForm, date: e.target.value })}
                    placeholder="2025"
                    className={INK_INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-800 mb-1">Badge Pill:</label>
                  <input
                    type="text"
                    value={itemForm.badge || ""}
                    onChange={(e) => setItemForm({ ...itemForm, badge: e.target.value })}
                    placeholder="e.g. Merged / Keynote"
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-800 mb-1">Tags (comma-separated):</label>
                  <input
                    type="text"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    placeholder="Python, Rust, Open Source"
                    className={INK_INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-800 mb-1">Description:</label>
                <textarea
                  rows={3}
                  value={itemForm.description || ""}
                  onChange={(e) => setItemForm({ ...itemForm, description: e.target.value })}
                  placeholder="Summary or key impact of this entry"
                  className={INK_INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-800 mb-1">Link URL (Optional):</label>
                  <input
                    type="text"
                    value={itemForm.link || ""}
                    onChange={(e) => setItemForm({ ...itemForm, link: e.target.value })}
                    placeholder="https://..."
                    className={INK_INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-800 mb-1">Button Label:</label>
                  <input
                    type="text"
                    value={itemForm.linkLabel || ""}
                    onChange={(e) => setItemForm({ ...itemForm, linkLabel: e.target.value })}
                    placeholder="Explore"
                    className={INK_INPUT_CLASS}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t-2 border-black/10">
              <button
                type="button"
                onClick={() => setItemTargetSectionId(null)}
                className={INK_BUTTON_SECONDARY}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveItem}
                className={INK_BUTTON_PRIMARY}
              >
                Save Entry
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
