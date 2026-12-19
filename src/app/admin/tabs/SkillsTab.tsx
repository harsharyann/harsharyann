"use client";

import React, { useState } from "react";
import {
  Plus,
  Trash2,
  Edit,
  ArrowUp,
  ArrowDown,
  Check,
  X,
  Sparkles,
  Cpu,
} from "lucide-react";
import {
  ADMIN_PALETTE_COLORS,
  SKILL_ICON_PRESETS,
  BaseTabProps,
  AdminSectionBanner,
  INK_CARD_CLASS,
  INK_INPUT_CLASS,
  INK_BUTTON_SECONDARY,
} from "../shared";
import { buildPhotoFallbackChain } from "@/lib/photoFraming";
import {
  usePhotoPalette,
  getPhotoPaletteSlots,
  resolvePhotoPaletteColor,
} from "@/lib/colorExtractor";

export function SkillsTab({
  portfolio,
  setPortfolio,
  saveInstantly,
}: BaseTabProps) {
  const [editingSkillCatIdx, setEditingSkillCatIdx] = useState<number | null>(null);
  const [newCatNameInput, setNewCatNameInput] = useState("");
  const [newSkillItemInput, setNewSkillItemInput] = useState<{ [catIdx: number]: string }>({});

  const photoCandidates = React.useMemo(
    () =>
      buildPhotoFallbackChain(
        portfolio.personal?.aboutPhotoUrl,
        portfolio.personal?.coverPhotoUrl
      ),
    [portfolio.personal?.aboutPhotoUrl, portfolio.personal?.coverPhotoUrl]
  );
  const photoPalette = usePhotoPalette(photoCandidates[0]);
  const photoPaletteSlots = React.useMemo(
    () => getPhotoPaletteSlots(photoPalette),
    [photoPalette]
  );

  const handleAddCategory = () => {
    const val = newCatNameInput.trim();
    if (!val) return;
    const paletteColor = ADMIN_PALETTE_COLORS[(portfolio.skills?.length || 0) % ADMIN_PALETTE_COLORS.length]?.id || "amber";
    const newCat = {
      category: val,
      icon: "code",
      color: paletteColor,
      items: ["Example Tool"],
    };
    const updated = {
      ...portfolio,
      skills: [...(portfolio.skills || []), newCat],
    };
    setPortfolio(updated);
    setNewCatNameInput("");
    void saveInstantly(updated, `Added "${val}" to Technical Arsenal!`);
  };

  const handleRemoveCategory = (catIdx: number) => {
    if (!confirm("Are you sure you want to delete this skill category?")) return;
    const current = portfolio.skills || [];
    const updated = current.filter((_, idx) => idx !== catIdx);
    const newPort = { ...portfolio, skills: updated };
    setPortfolio(newPort);
    void saveInstantly(newPort, "Category removed.");
  };

  const handleMoveCategory = (catIdx: number, direction: "up" | "down") => {
    const current = [...(portfolio.skills || [])];
    const targetIdx = direction === "up" ? catIdx - 1 : catIdx + 1;
    if (targetIdx < 0 || targetIdx >= current.length) return;
    const temp = current[catIdx];
    current[catIdx] = current[targetIdx];
    current[targetIdx] = temp;
    const newPort = { ...portfolio, skills: current };
    setPortfolio(newPort);
    void saveInstantly(newPort, "Category reordered.");
  };

  const handleAddItemToCategory = (catIdx: number) => {
    const text = (newSkillItemInput[catIdx] || "").trim();
    if (!text) return;
    const current = [...(portfolio.skills || [])];
    const targetCat = current[catIdx];
    if (!targetCat) return;

    const items = [...(targetCat.items || []), text];
    current[catIdx] = { ...targetCat, items };
    const newPort = { ...portfolio, skills: current };
    setPortfolio(newPort);
    setNewSkillItemInput((prev) => ({ ...prev, [catIdx]: "" }));
    void saveInstantly(newPort, `Added "${text}" to ${targetCat.category}`);
  };

  const handleRemoveItemFromCategory = (catIdx: number, itemIdx: number) => {
    const current = [...(portfolio.skills || [])];
    const targetCat = current[catIdx];
    if (!targetCat) return;

    const items = targetCat.items.filter((_, idx) => idx !== itemIdx);
    current[catIdx] = { ...targetCat, items };
    const newPort = { ...portfolio, skills: current };
    setPortfolio(newPort);
    void saveInstantly(newPort, "Skill chip removed.");
  };

  const totalSkillItems = (portfolio.skills || []).reduce(
    (sum, cat) => sum + (cat.items?.length || 0),
    0
  );

  return (
    <div className="space-y-6">
      <AdminSectionBanner
        chapter="CH. 01"
        title="Technical Arsenal"
        subtitle="Organize your skill stacks, icons, colors, and individual technologies displayed in the About section."
        accentHex="#fb923c"
        icon={<Cpu className="w-5 h-5" />}
      >
        <span className="px-2.5 py-1 rounded-lg bg-[var(--background)] border border-[var(--divider)] font-mono text-[10px] font-black text-[var(--foreground)]">
          {(portfolio.skills || []).length} Stacks
        </span>
        <span className="px-2.5 py-1 rounded-lg bg-[#fb923c]/16 border border-[#fb923c]/40 font-mono text-[10px] font-black text-[#c2410c] dark:text-[#fdba74]">
          {totalSkillItems} Skills
        </span>
      </AdminSectionBanner>

      {/* ── ADD STACK & SECTION TITLES ── */}
      <div className={`${INK_CARD_CLASS} space-y-4`}>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={newCatNameInput}
            onChange={(e) => setNewCatNameInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddCategory();
              }
            }}
            placeholder="New Category Name..."
            className={`${INK_INPUT_CLASS} max-w-[260px]`}
          />
          <button
            type="button"
            onClick={handleAddCategory}
            className={INK_BUTTON_SECONDARY}
          >
            <Plus className="w-3.5 h-3.5 stroke-[3]" />
            <span>Add Stack</span>
          </button>
        </div>

        {/* Embedded Section Titles Editor + Live Stamp Preview */}
        <div className="pt-3 border-t-2 border-black/10 space-y-3">
          <div className="px-3.5 py-2.5 rounded-xl bg-[var(--background)]/75 border border-[var(--divider)] space-y-1.5">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="sketch-stamp font-black">
                {(portfolio.personal?.skillsBadge || "CORE CAPABILITIES").trim()}
              </span>
              <span className="font-mono text-xs font-black uppercase text-[var(--muted-foreground)]">
                {`// ${(portfolio.personal?.skillsHeading || "TECHNICAL ARSENAL").trim()}`}
              </span>
            </div>
            <p className="text-[11px] font-mono text-[var(--muted-foreground)] max-w-2xl">
              {(portfolio.personal?.skillsSubtitle || "").trim() ||
                "Languages, frameworks, data tools, and core foundations powering my projects and research."}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                Stamp Badge Label:
              </label>
              <input
                type="text"
                value={portfolio.personal?.skillsBadge ?? "CORE CAPABILITIES"}
                onChange={(e) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, skillsBadge: e.target.value },
                  }))
                }
                placeholder="CORE CAPABILITIES"
                className={INK_INPUT_CLASS}
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                {"//"} Sub-Section Title (Live Site):
              </label>
              <input
                type="text"
                value={portfolio.personal?.skillsHeading ?? "TECHNICAL ARSENAL"}
                onChange={(e) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, skillsHeading: e.target.value },
                  }))
                }
                placeholder="TECHNICAL ARSENAL"
                className={INK_INPUT_CLASS}
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] font-bold text-stone-700 mb-1">
                Sub-Section Subtitle:
              </label>
              <input
                type="text"
                value={portfolio.personal?.skillsSubtitle ?? ""}
                onChange={(e) =>
                  setPortfolio((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, skillsSubtitle: e.target.value },
                  }))
                }
                placeholder="Languages, frameworks, data tools, and core foundations powering my projects and research."
                className={INK_INPUT_CLASS}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── SKILL CATEGORIES STACK ── */}
      <div className="space-y-5">
        {(portfolio.skills || []).map((cat, cIdx) => {
          const isEditingThisCat = editingSkillCatIdx === cIdx;
          const normalizedCatColor = (cat.color || "").toLowerCase().trim();
          const matchedPhotoSlot = photoPaletteSlots.find(
            (slot) => slot.id === normalizedCatColor || (normalizedCatColor === "photo-dominant" && slot.id === "photo-primary")
          );
          const matchedPhotoHex = resolvePhotoPaletteColor(cat.color, photoPalette);
          const colorInfo = matchedPhotoSlot
            ? { id: matchedPhotoSlot.id, name: matchedPhotoSlot.name, hex: matchedPhotoSlot.hex }
            : matchedPhotoHex
            ? { id: cat.color || "", name: "Photo Color", hex: matchedPhotoHex }
            : /^#[0-9a-fA-F]{6}$/.test(normalizedCatColor)
            ? { id: normalizedCatColor, name: normalizedCatColor.toUpperCase(), hex: normalizedCatColor }
            : ADMIN_PALETTE_COLORS.find((c) => c.id === cat.color) ||
              ADMIN_PALETTE_COLORS[cIdx % ADMIN_PALETTE_COLORS.length];
          const iconPreset =
            SKILL_ICON_PRESETS.find((p) => p.id === cat.icon) || SKILL_ICON_PRESETS[0];

          return (
            <div
              key={cIdx}
              className={`${INK_CARD_CLASS} space-y-4`}
              style={{ boxShadow: `5px 5px 0 ${colorInfo.hex}` }}
            >
              {/* Category Header with Reorder Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-black/10">
                <div className="flex items-center gap-2.5 flex-1 min-w-[240px]">
                  <span
                    className="px-2.5 py-0.5 rounded-full border-2 border-black font-mono text-[10px] font-black shrink-0 text-black"
                    style={{ backgroundColor: `${colorInfo.hex}44` }}
                  >
                    {iconPreset.emoji} STACK #{String(cIdx + 1).padStart(2, "0")}
                  </span>

                  {!isEditingThisCat ? (
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-['Space_Grotesk'] text-base font-black text-stone-900 uppercase">
                        {cat.category || "Untitled Category"}
                      </h3>
                      <span className="text-[10px] font-mono text-stone-700 font-bold bg-[#faf7f0] px-2.5 py-0.5 rounded-full border border-black/20">
                        {(cat.items || []).length} Tools
                      </span>
                    </div>
                  ) : (
                    <input
                      type="text"
                      value={cat.category}
                      onChange={(e) => {
                        const val = e.target.value;
                        setPortfolio((prev) => {
                          const updated = [...(prev.skills || [])];
                          updated[cIdx] = { ...updated[cIdx], category: val };
                          return { ...prev, skills: updated };
                        });
                      }}
                      className={`${INK_INPUT_CLASS} flex-1 font-black uppercase`}
                      placeholder="Category Name"
                    />
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      if (isEditingThisCat) {
                        setEditingSkillCatIdx(null);
                        void saveInstantly(portfolio, `Saved stack "${cat.category}"`);
                      } else {
                        setEditingSkillCatIdx(cIdx);
                      }
                    }}
                    className={`px-3 py-1 rounded-full font-mono text-[11px] font-black cursor-pointer flex items-center gap-1 border-2 border-slate-900 shadow-[2px_2px_0_#0f172a] transition-all ${
                      isEditingThisCat
                        ? "bg-emerald-400 text-slate-900 hover:bg-emerald-500"
                        : "bg-indigo-600 text-white hover:bg-indigo-700"
                    }`}
                  >
                    {isEditingThisCat ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>Done</span>
                      </>
                    ) : (
                      <>
                        <Edit className="w-3 h-3" />
                        <span>Edit Stack</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleMoveCategory(cIdx, "up")}
                    disabled={cIdx === 0}
                    className={`p-1.5 rounded-xl border-2 bg-white cursor-pointer ${
                      cIdx === 0
                        ? "border-slate-200 text-slate-300 cursor-not-allowed"
                        : "border-slate-900 text-slate-900 hover:bg-indigo-100 shadow-[1.5px_1.5px_0_#0f172a]"
                    }`}
                    title="Move Category Up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMoveCategory(cIdx, "down")}
                    disabled={cIdx === (portfolio.skills?.length || 1) - 1}
                    className={`p-1.5 rounded-xl border-2 bg-white cursor-pointer ${
                      cIdx === (portfolio.skills?.length || 1) - 1
                        ? "border-slate-200 text-slate-300 cursor-not-allowed"
                        : "border-slate-900 text-slate-900 hover:bg-indigo-100 shadow-[1.5px_1.5px_0_#0f172a]"
                    }`}
                    title="Move Category Down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemoveCategory(cIdx)}
                    className="p-1.5 rounded-xl border-2 border-black bg-rose-100 hover:bg-rose-300 text-black cursor-pointer ml-1 shadow-[1.5px_1.5px_0_#000]"
                    title="Delete Category"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Stack Appearance Picker when editing */}
              {isEditingThisCat && (
                <div className="p-3.5 rounded-2xl bg-[#faf7f0] border-[1.5px] border-black/20 grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <span className="block font-mono text-[10px] font-black uppercase text-stone-600 mb-1.5">
                      Stack Accent Color:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {ADMIN_PALETTE_COLORS.map((col) => {
                        const active = (cat.color || colorInfo.id) === col.id;
                        return (
                          <button
                            key={col.id}
                            type="button"
                            onClick={() => {
                              setPortfolio((prev) => {
                                const updated = [...(prev.skills || [])];
                                updated[cIdx] = { ...updated[cIdx], color: col.id };
                                return { ...prev, skills: updated };
                              });
                            }}
                            className={`px-2 py-1 rounded-full border font-mono text-[10px] font-bold flex items-center gap-1 cursor-pointer ${
                              active
                                ? "bg-indigo-600 text-white border-indigo-600"
                                : "bg-white dark:bg-white/[0.06] text-stone-800 dark:text-stone-200 border-black/25 dark:border-white/20"
                            }`}
                          >
                            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: col.hex }} />
                            <span>{col.name}</span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-2 pt-2 border-t border-black/10 dark:border-white/10">
                      <span className="flex items-center gap-1.5 font-mono text-[9.5px] font-black uppercase text-stone-500 dark:text-stone-400 mb-1.5">
                        <span
                          className="w-2 h-2 rounded-full border border-black/20 shrink-0"
                          style={{ backgroundColor: photoPalette.dominant }}
                        />
                        <span>Photo Palette (4 Colors):</span>
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {photoPaletteSlots.map((slot) => {
                          const active =
                            normalizedCatColor === slot.id ||
                            (slot.id === "photo-primary" && normalizedCatColor === "photo-dominant") ||
                            normalizedCatColor === slot.hex.toLowerCase();
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              title={`${slot.name} (${slot.hex.toUpperCase()})`}
                              onClick={() => {
                                setPortfolio((prev) => {
                                  const updated = [...(prev.skills || [])];
                                  updated[cIdx] = { ...updated[cIdx], color: slot.id };
                                  return { ...prev, skills: updated };
                                });
                              }}
                              className={`px-2 py-1 rounded-full border font-mono text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-all ${
                                active
                                  ? "bg-indigo-600 text-white border-indigo-600"
                                  : "bg-white dark:bg-white/[0.06] text-stone-800 dark:text-stone-200 border-black/25 dark:border-white/20 hover:border-indigo-500"
                              }`}
                            >
                              <span
                                className="w-2.5 h-2.5 rounded-full border border-black/20 shrink-0"
                                style={{ backgroundColor: slot.hex }}
                              />
                              <span>{slot.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] font-black uppercase text-stone-600 mb-1.5">
                      Stack Icon Preset:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {SKILL_ICON_PRESETS.map((ic) => {
                        const active = (cat.icon || "code") === ic.id;
                        return (
                          <button
                            key={ic.id}
                            type="button"
                            onClick={() => {
                              setPortfolio((prev) => {
                                const updated = [...(prev.skills || [])];
                                updated[cIdx] = { ...updated[cIdx], icon: ic.id };
                                return { ...prev, skills: updated };
                              });
                            }}
                            className={`px-2 py-1 rounded-full border font-mono text-[10px] font-bold cursor-pointer ${
                              active
                                ? "bg-indigo-600 text-white border-slate-900 font-black"
                                : "bg-white text-slate-700 border-slate-300"
                            }`}
                          >
                            {ic.emoji} {ic.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Skill Items List (Chips Grid) */}
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {(cat.items || []).map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#faf7f0] hover:bg-white border-[1.5px] border-black/30 font-mono text-xs font-bold text-stone-900 transition-all shadow-[1.5px_1.5px_0_rgba(0,0,0,0.18)]"
                    >
                      <Sparkles className="w-3 h-3" style={{ color: colorInfo.hex }} />
                      <span>{skill}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveItemFromCategory(cIdx, sIdx)}
                        className="w-4 h-4 rounded-full hover:bg-rose-200 flex items-center justify-center text-stone-500 hover:text-black cursor-pointer ml-0.5"
                        title={`Remove "${skill}"`}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>

                {/* Add new skill chip input */}
                <div className="flex items-center gap-2 pt-1 max-w-md">
                  <input
                    type="text"
                    value={newSkillItemInput[cIdx] || ""}
                    onChange={(e) =>
                      setNewSkillItemInput((prev) => ({
                        ...prev,
                        [cIdx]: e.target.value,
                      }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddItemToCategory(cIdx);
                      }
                    }}
                    placeholder="Add tool/skill (e.g. PyTorch, Next.js)..."
                    className={INK_INPUT_CLASS}
                  />
                  <button
                    type="button"
                    onClick={() => handleAddItemToCategory(cIdx)}
                    className="px-3.5 py-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 font-mono text-xs font-black whitespace-nowrap border-2 border-slate-900 shadow-[2px_2px_0_#0f172a] cursor-pointer"
                  >
                    + Add Tool
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
