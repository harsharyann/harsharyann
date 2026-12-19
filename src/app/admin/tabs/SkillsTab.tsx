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
  Box,
  LayoutGrid,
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
  hexToRgba,
} from "@/lib/colorExtractor";
import MatchboxCarousel, { MatchboxItem } from "@/components/ui/matchbox-carousel";
import { renderSkillIcon, getSkillGroupTheme } from "@/components/sections/AboutSection";
import { useTheme } from "@/components/ThemeProvider";

export function SkillsTab({
  portfolio,
  setPortfolio,
  saveInstantly,
}: BaseTabProps) {
  const { theme } = useTheme();
  const previewDark = theme === "dark";
  const [previewMode, setPreviewMode] = useState<"boxes" | "grid">("boxes");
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

  const previewMatchboxItems = React.useMemo<MatchboxItem[]>(() => {
    const list = portfolio.skills || [];
    if (list.length === 0) return [];
    return list.map((group, idx) => {
      const photoAccentHex = resolvePhotoPaletteColor(group.color, photoPalette);
      const rawHex = (group.color || "").trim();
      const t = getSkillGroupTheme(group, idx);
      const tint = photoAccentHex || (/^#[0-9a-fA-F]{6}$/.test(rawHex) ? rawHex : t.hex);
      const count = group.items?.length || 0;

      return {
        eyebrow: `CAP. ${String(idx + 1).padStart(2, "0")}`,
        title: group.category || `Stack ${idx + 1}`,
        detail: `${count} ${count === 1 ? "tool" : "tools"}`,
        tint,
        icon: renderSkillIcon(group.icon, "w-4 h-4 shrink-0"),
        content: (
          <div className="h-full flex flex-col justify-between gap-2 font-mono">
            <div className="min-h-0 flex-1 flex flex-col">
              <div className="relative flex items-center justify-between gap-2 pb-1 mb-1.5 border-b-2 border-dashed border-stone-900/20 dark:border-white/18 shrink-0">
                <span
                  aria-hidden="true"
                  className="absolute -bottom-[4px] -left-0.5 w-1.5 h-1.5 rounded-full border border-black/80"
                  style={{ backgroundColor: tint }}
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-[4px] -right-0.5 w-1.5 h-1.5 rounded-full border border-black/80"
                  style={{ backgroundColor: tint }}
                />
                <span className="inline-flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.14em] text-stone-700 dark:text-stone-200 pl-2">
                  <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: tint }} />
                  <span>Stub · {String(idx + 1).padStart(2, "0")}</span>
                </span>
                <span
                  className="text-[8.5px] font-black uppercase tracking-[0.1em] px-1.5 py-0 rounded border pr-1.5 shrink-0"
                  style={{
                    borderColor: hexToRgba(tint, 0.55),
                    backgroundColor: hexToRgba(tint, 0.14),
                    color: `var(--mbx-accent-text, ${tint})`,
                  }}
                >
                  {count} {count === 1 ? "tool" : "tools"}
                </span>
              </div>

              <div className="flex flex-col divide-y divide-dashed divide-stone-900/15 dark:divide-white/12 my-auto px-0.5">
                {(group.items || []).map((item, i) => (
                  <div key={`${item}-${i}`} className="flex items-center gap-2 py-[3px] sm:py-1 px-1">
                    <span
                      className="text-[9px] font-black tabular-nums w-4 shrink-0"
                      style={{ color: `var(--mbx-accent-text, ${tint})` }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[10.5px] sm:text-[11px] font-bold text-stone-900 dark:text-stone-100 leading-tight truncate">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden sm:flex items-center justify-between gap-2 pt-1 px-1 border-t border-dashed border-stone-900/15 dark:border-white/15 shrink-0">
              <span
                className="text-[11px] font-bold -rotate-1 leading-none"
                style={{ fontFamily: "'Patrick Hand', cursive", color: `var(--mbx-accent-text, ${tint})` }}
              >
                packed & ready ✦
              </span>
              <span className="text-[8px] font-black uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
                CAP · {String(idx + 1).padStart(2, "0")}
              </span>
            </div>
          </div>
        ),
      };
    });
  }, [portfolio.skills, photoPalette]);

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

      {/* ── LIVE MATCHBOX / GRID ARSENAL PREVIEW (Synced with AboutSection) ── */}
      <div className="rounded-3xl border-2 border-[var(--border)]/25 dark:border-[var(--divider)] bg-[var(--surface)] shadow-[5px_5px_0_rgba(23,23,23,0.12)] dark:shadow-[5px_5px_0_rgba(0,0,0,0.5)] overflow-hidden">
        <div className="px-4 py-2.5 bg-[var(--background)] border-b border-[var(--divider)] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-black uppercase tracking-wider text-[var(--foreground)]">
              Technical Arsenal · Live Preview
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-mono text-[9px] font-black">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>SYNCED</span>
            </span>
          </div>

          <div
            role="group"
            aria-label="Preview mode"
            className="inline-flex items-center p-0.5 rounded-lg border border-[var(--border)]/40 bg-[var(--surface)]"
          >
            <button
              type="button"
              onClick={() => setPreviewMode("boxes")}
              className={`px-2 py-0.5 rounded-md font-mono text-[9.5px] font-black uppercase inline-flex items-center gap-1 cursor-pointer transition-colors ${
                previewMode === "boxes"
                  ? "bg-black text-white dark:bg-white dark:text-black"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              <Box className="w-3 h-3" />
              <span>Boxes</span>
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode("grid")}
              className={`px-2 py-0.5 rounded-md font-mono text-[9.5px] font-black uppercase inline-flex items-center gap-1 cursor-pointer transition-colors ${
                previewMode === "grid"
                  ? "bg-black text-white dark:bg-white dark:text-black"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              <LayoutGrid className="w-3 h-3" />
              <span>Grid</span>
            </button>
          </div>
        </div>

        <div
          data-preview-canvas="true"
          className={`p-4 sm:p-5 space-y-3 transition-colors ${
            previewDark ? "bg-[#0D0E15] text-[#F5F5F4]" : "bg-[#FAF8F3] text-[#171717]"
          }`}
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="sketch-stamp font-black text-[10px]">
                {(portfolio.personal?.skillsBadge || "CORE CAPABILITIES").trim()}
              </span>
              <span className="font-mono text-xs font-black uppercase opacity-75">
                {`// ${(portfolio.personal?.skillsHeading || "TECHNICAL ARSENAL").trim()}`}
              </span>
            </div>
            <p className="text-[11px] font-mono opacity-70 max-w-2xl">
              {(portfolio.personal?.skillsSubtitle || "").trim() ||
                "Languages, frameworks, data tools, and core foundations powering my projects and research."}
            </p>
          </div>

          {previewMatchboxItems.length === 0 ? (
            <div className="p-6 text-center rounded-2xl border border-dashed border-current/25 font-mono text-xs opacity-60">
              Add a skill stack below to preview the Matchbox × Ticket display.
            </div>
          ) : previewMode === "boxes" ? (
            <div className="-mx-2 sm:-mx-3 pt-1">
              <MatchboxCarousel
                items={previewMatchboxItems}
                variant="sketchbook"
                view="angle"
                autoplay={false}
                defaultOpen={false}
                showControls={false}
                label="Technical Arsenal Preview"
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
              {(portfolio.skills || []).map((group, idx) => {
                const photoAccentHex = resolvePhotoPaletteColor(group.color, photoPalette);
                const rawHex = (group.color || "").trim();
                const t = getSkillGroupTheme(group, idx);
                const hex = photoAccentHex || (/^#[0-9a-fA-F]{6}$/.test(rawHex) ? rawHex : t.hex);
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl border-2 p-3 space-y-2 ${
                      previewDark ? "bg-[#151824] border-white/25" : "bg-white border-black"
                    }`}
                    style={{ boxShadow: `3px 3px 0 ${hex}` }}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-7 h-7 rounded-lg border border-black/30 inline-flex items-center justify-center shrink-0"
                        style={{ backgroundColor: hexToRgba(hex, 0.2), color: hex }}
                      >
                        {renderSkillIcon(group.icon, "w-3.5 h-3.5")}
                      </span>
                      <span className="font-mono text-[11px] font-black uppercase truncate">
                        {group.category || `Stack ${idx + 1}`}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {(group.items || []).map((item, i) => (
                        <span
                          key={`${item}-${i}`}
                          className={`px-2 py-0.5 rounded-full font-mono text-[9.5px] font-bold border ${
                            previewDark
                              ? "bg-white/[0.06] border-white/15 text-stone-200"
                              : "bg-stone-50 border-black/20 text-stone-800"
                          }`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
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
