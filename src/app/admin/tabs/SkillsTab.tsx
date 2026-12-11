"use client";

import React, { useState } from "react";
import {
  Code2,
  Plus,
  Trash2,
  Edit,
  ArrowUp,
  ArrowDown,
  Check,
  X,
  Sparkles,
} from "lucide-react";
import { BaseTabProps } from "../shared";

export function SkillsTab({
  portfolio,
  setPortfolio,
  saveInstantly,
}: BaseTabProps) {
  const [editingSkillCatIdx, setEditingSkillCatIdx] = useState<number | null>(null);
  const [newCatNameInput, setNewCatNameInput] = useState("");
  const [newSkillItemInput, setNewSkillItemInput] = useState<{ [catIdx: number]: string }>({});

  // Add a new Category
  const handleAddCategory = () => {
    const val = newCatNameInput.trim();
    if (!val) return;
    const newCat = {
      category: val,
      items: ["Example Skill 1", "Example Skill 2"],
    };
    const updated = {
      ...portfolio,
      skills: [...(portfolio.skills || []), newCat],
    };
    setPortfolio(updated);
    setNewCatNameInput("");
    saveInstantly(updated, `Added "${val}" to Technical Arsenal!`);
  };

  // Remove a Category
  const handleRemoveCategory = (catIdx: number) => {
    if (!confirm("Are you sure you want to delete this skill category?")) return;
    const current = portfolio.skills || [];
    const updated = current.filter((_, idx) => idx !== catIdx);
    const newPort = { ...portfolio, skills: updated };
    setPortfolio(newPort);
    saveInstantly(newPort, "Category removed.");
  };

  // Move Category Order
  const handleMoveCategory = (catIdx: number, direction: "up" | "down") => {
    const current = [...(portfolio.skills || [])];
    const targetIdx = direction === "up" ? catIdx - 1 : catIdx + 1;
    if (targetIdx < 0 || targetIdx >= current.length) return;
    const temp = current[catIdx];
    current[catIdx] = current[targetIdx];
    current[targetIdx] = temp;
    const newPort = { ...portfolio, skills: current };
    setPortfolio(newPort);
    saveInstantly(newPort, "Category reordered.");
  };

  // Add Item to a Category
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
    saveInstantly(newPort, `Added "${text}" to ${targetCat.category}`);
  };

  // Remove Item from a Category
  const handleRemoveItemFromCategory = (catIdx: number, itemIdx: number) => {
    const current = [...(portfolio.skills || [])];
    const targetCat = current[catIdx];
    if (!targetCat) return;

    const items = targetCat.items.filter((_, idx) => idx !== itemIdx);
    current[catIdx] = { ...targetCat, items };
    const newPort = { ...portfolio, skills: current };
    setPortfolio(newPort);
    saveInstantly(newPort, "Skill chip removed.");
  };

  return (
    <div className="space-y-6">
      {/* ── TOP SECTION HEADING & CONTROLS ── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#fffdf8] border-2 border-black shadow-[4px_4px_0_#000] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-violet-300 border-2 border-black shadow-[2px_2px_0_#000]">
              <Code2 className="w-4 h-4 text-black" />
            </span>
            <div>
              <span className="block font-mono text-[10px] font-black uppercase tracking-widest text-violet-700">
                Capabilities • {portfolio.skills?.length || 0} Stacks
              </span>
              <h2 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-black uppercase text-stone-900 leading-none">
                Technical Arsenal &amp; Capabilities
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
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
              className="px-3 py-2 text-xs rounded-xl border border-stone-300 font-mono focus:border-black focus:outline-none bg-stone-50 w-48 sm:w-60"
            />
            <button
              type="button"
              onClick={handleAddCategory}
              className="px-4 py-2 rounded-xl bg-black text-white hover:bg-stone-800 font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Add Category</span>
            </button>
          </div>
        </div>

        {/* Embedded Section Titles Editor */}
        <div className="pt-3 border-t border-stone-200 grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-mono text-[10.5px] font-bold text-stone-600 mb-1">
              Section Title (Live Site):
            </label>
            <input
              type="text"
              value={portfolio.personal?.skillsHeading ?? "TECHNICAL ARSENAL & CORE CAPABILITIES"}
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, skillsHeading: e.target.value },
                }))
              }
              placeholder="TECHNICAL ARSENAL & CORE CAPABILITIES"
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
                portfolio.personal?.skillsSubtitle ??
                "Engineered with mathematical precision, scalable systems architecture, and modern full-stack workflows."
              }
              onChange={(e) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, skillsSubtitle: e.target.value },
                }))
              }
              placeholder="Engineered with mathematical precision..."
              className="w-full px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* ── SKILL CATEGORIES STACK ── */}
      <div className="space-y-5">
        {(portfolio.skills || []).map((cat, cIdx) => {
          const isEditingThisCat = editingSkillCatIdx === cIdx;
          return (
            <div
              key={cIdx}
              className="p-5 sm:p-6 rounded-3xl bg-white border-2 border-black shadow-[3.5px_3.5px_0_#000] space-y-4"
            >
              {/* Category Header with Reorder Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-200">
                <div className="flex items-center gap-2.5 flex-1 min-w-[240px]">
                  <span className="px-2 py-0.5 rounded-md bg-black text-amber-300 font-mono text-[10px] font-black shrink-0">
                    STACK #{String(cIdx + 1).padStart(2, "0")}
                  </span>

                  {!isEditingThisCat ? (
                    <div className="flex items-center gap-2">
                      <h3 className="font-['Space_Grotesk'] text-base font-black text-stone-900 uppercase">
                        {cat.category || "Untitled Category"}
                      </h3>
                      <span className="text-[10px] font-mono text-stone-500 font-bold bg-stone-100 px-2 py-0.5 rounded-md border border-stone-200">
                        {(cat.items || []).length} Tools &amp; Libraries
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
                      className="flex-1 px-3 py-1.5 rounded-xl bg-white border border-stone-300 font-mono text-xs font-black text-stone-900 focus:border-black focus:outline-none uppercase"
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
                        saveInstantly(portfolio, `Saved category "${cat.category}"`);
                      } else {
                        setEditingSkillCatIdx(cIdx);
                      }
                    }}
                    className={`px-3 py-1 rounded-xl font-mono text-[11px] font-black cursor-pointer flex items-center gap-1 border border-black shadow-[1.5px_1.5px_0_#000] active:translate-y-0.5 transition-all ${
                      isEditingThisCat
                        ? "bg-emerald-400 text-black hover:bg-emerald-300"
                        : "bg-amber-400 text-black hover:bg-amber-300"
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
                        <span>Edit Title</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleMoveCategory(cIdx, "up")}
                    disabled={cIdx === 0}
                    className={`p-1.5 rounded-lg border bg-white cursor-pointer ${
                      cIdx === 0
                        ? "border-stone-200 text-stone-300 cursor-not-allowed"
                        : "border-stone-300 text-stone-600 hover:text-black hover:border-black"
                    }`}
                    title="Move Category Up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMoveCategory(cIdx, "down")}
                    disabled={cIdx === (portfolio.skills?.length || 1) - 1}
                    className={`p-1.5 rounded-lg border bg-white cursor-pointer ${
                      cIdx === (portfolio.skills?.length || 1) - 1
                        ? "border-stone-200 text-stone-300 cursor-not-allowed"
                        : "border-stone-300 text-stone-600 hover:text-black hover:border-black"
                    }`}
                    title="Move Category Down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemoveCategory(cIdx)}
                    className="p-1.5 rounded-lg border border-stone-300 text-stone-500 hover:text-red-600 hover:border-red-400 bg-white cursor-pointer ml-1"
                    title="Delete Category"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Skill Items List (Chips Grid) */}
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {(cat.items || []).map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 border border-stone-300 font-mono text-xs font-bold text-stone-800 transition-colors"
                    >
                      <Sparkles className="w-3 h-3 text-amber-500" />
                      <span>{skill}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveItemFromCategory(cIdx, sIdx)}
                        className="w-3.5 h-3.5 rounded-full hover:bg-stone-300 flex items-center justify-center text-stone-400 hover:text-black cursor-pointer ml-0.5"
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
                    className="flex-1 px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-300 font-mono text-xs focus:border-black focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddItemToCategory(cIdx)}
                    className="px-3 py-1.5 rounded-xl bg-black text-white hover:bg-stone-800 font-mono text-xs font-bold cursor-pointer"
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
