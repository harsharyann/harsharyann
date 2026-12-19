"use client";

import React, { useState } from "react";
import { Eye, EyeOff, Plus, Trash2, Sparkles } from "lucide-react";
import type { CustomSocialLink, PortfolioData } from "@/data/portfolioData";
import {
  BUILTIN_SOCIAL_KEYS,
  SOCIAL_PLATFORM_OPTIONS,
  SocialPlatformIcon,
  detectSocialPlatform,
  getSocialPlatformMeta,
  type SocialPlatformKey,
} from "@/components/SocialIcons";
import { INK_INPUT_CLASS } from "./shared";

type BuiltinKey =
  | "github"
  | "linkedin"
  | "leetcode"
  | "kaggle"
  | "twitter"
  | "instagram"
  | "website"
  | "email";

interface SocialLinksManagerProps {
  portfolio: PortfolioData;
  setPortfolio: React.Dispatch<React.SetStateAction<PortfolioData>>;
}

export function SocialLinksManager({
  portfolio,
  setPortfolio,
}: SocialLinksManagerProps) {
  const [newPlatform, setNewPlatform] = useState<SocialPlatformKey>("youtube");
  const [newLabel, setNewLabel] = useState<string>("");
  const [newUrl, setNewUrl] = useState<string>("");
  const [platformManuallyPicked, setPlatformManuallyPicked] = useState(false);

  const hiddenSet = new Set(portfolio.socialLinks?.hiddenIds || []);
  const customLinks: CustomSocialLink[] = portfolio.socialLinks?.customLinks || [];

  const toggleHiddenId = (id: string) => {
    setPortfolio((prev) => {
      const current = new Set(prev.socialLinks?.hiddenIds || []);
      if (current.has(id)) {
        current.delete(id);
      } else {
        current.add(id);
      }
      return {
        ...prev,
        socialLinks: {
          ...prev.socialLinks,
          hiddenIds: Array.from(current),
        },
      };
    });
  };

  const updateBuiltinField = (key: BuiltinKey, value: string) => {
    setPortfolio((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [key]: value,
      },
    }));
  };

  const handleNewUrlChange = (val: string) => {
    setNewUrl(val);
    if (!platformManuallyPicked) {
      const detected = detectSocialPlatform(val);
      if (detected !== "custom") {
        setNewPlatform(detected);
      }
    }
  };

  const handleAddCustomLink = () => {
    const trimmedUrl = newUrl.trim();
    if (!trimmedUrl) return;
    const resolvedPlatform =
      newPlatform === "custom" ? detectSocialPlatform(trimmedUrl || newLabel) : newPlatform;
    const meta = getSocialPlatformMeta(resolvedPlatform);
    const label = newLabel.trim() || meta.label;
    const nextItem: CustomSocialLink = {
      id: `social-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      platform: resolvedPlatform,
      label,
      url: trimmedUrl,
      isVisible: true,
    };
    setPortfolio((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        customLinks: [...(prev.socialLinks?.customLinks || []), nextItem],
      },
    }));
    setNewUrl("");
    setNewLabel("");
    setPlatformManuallyPicked(false);
  };

  const updateCustomLink = (id: string, patch: Partial<CustomSocialLink>) => {
    setPortfolio((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        customLinks: (prev.socialLinks?.customLinks || []).map((item) =>
          item.id === id ? { ...item, ...patch } : item,
        ),
      },
    }));
  };

  const removeCustomLink = (id: string) => {
    setPortfolio((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        customLinks: (prev.socialLinks?.customLinks || []).filter((item) => item.id !== id),
        hiddenIds: (prev.socialLinks?.hiddenIds || []).filter((h) => h !== id),
      },
    }));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[10.5px] text-stone-600">
          Toggle <span className="font-bold text-black">Show / Hide</span> to control which icons appear across your portfolio without losing saved URLs.
        </p>
        <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 border border-black/30 text-amber-900">
          {BUILTIN_SOCIAL_KEYS.filter((k) => {
            const val = k === "email" ? (portfolio.socialLinks?.email || portfolio.personal?.email || "") : (portfolio.socialLinks?.[k as BuiltinKey] || "");
            return Boolean(val.trim()) && !hiddenSet.has(k);
          }).length + customLinks.filter((c) => Boolean(c.url?.trim()) && c.isVisible !== false && !hiddenSet.has(c.id)).length}{" "}
          visible
        </span>
      </div>

      {/* Built-in Platforms Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {(BUILTIN_SOCIAL_KEYS as BuiltinKey[]).map((key) => {
          const meta = getSocialPlatformMeta(key);
          const rawVal = (portfolio.socialLinks?.[key] ?? "") as string;
          const isHidden = hiddenSet.has(key);
          const effectiveHasValue =
            key === "email"
              ? Boolean((rawVal || portfolio.personal?.email || "").trim())
              : Boolean(rawVal.trim());

          return (
            <div
              key={key}
              className={`p-2.5 rounded-xl border-2 transition-all ${
                isHidden
                  ? "border-dashed border-stone-300 bg-stone-50/80 opacity-75"
                  : effectiveHasValue
                    ? "border-black/25 bg-white shadow-[2px_2px_0_rgba(0,0,0,0.06)]"
                    : "border-stone-200 bg-stone-50/40"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-black text-stone-800">
                  <span className="w-5 h-5 rounded-md border border-black/20 bg-stone-100 flex items-center justify-center text-black shrink-0">
                    <SocialPlatformIcon platform={key} className="w-3 h-3" />
                  </span>
                  <span>{meta.label}</span>
                </span>

                <button
                  type="button"
                  onClick={() => toggleHiddenId(key)}
                  title={isHidden ? `Show ${meta.label} icon` : `Hide ${meta.label} icon`}
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[9.5px] font-mono font-bold transition-colors ${
                    isHidden
                      ? "bg-rose-50 border-rose-300 text-rose-700 hover:bg-rose-100"
                      : "bg-emerald-50 border-emerald-400 text-emerald-800 hover:bg-emerald-100"
                  }`}
                >
                  {isHidden ? (
                    <>
                      <EyeOff className="w-2.5 h-2.5" />
                      <span>Hidden</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-2.5 h-2.5" />
                      <span>Shown</span>
                    </>
                  )}
                </button>
              </div>

              {key === "email" ? (
                <div className="px-3 py-2 rounded-xl bg-stone-100/90 border border-dashed border-black/20 font-mono text-[11px] text-stone-700 flex items-center justify-between gap-2">
                  <span className="truncate">
                    {(portfolio.personal?.email || rawVal || "").trim() || "No mailbox email set"}
                  </span>
                  <span className="text-[9px] font-black uppercase tracking-wider text-emerald-700 shrink-0">
                    Synced ↑
                  </span>
                </div>
              ) : (
                <input
                  type="text"
                  value={rawVal}
                  onChange={(e) => updateBuiltinField(key, e.target.value)}
                  placeholder={meta.placeholder}
                  className={INK_INPUT_CLASS}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Add More / Custom Social Links */}
      <div className="pt-3 border-t-2 border-dashed border-black/15 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-mono text-[11px] font-black uppercase tracking-wider text-stone-800 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Additional &amp; Custom Social Media ({customLinks.length})</span>
          </h4>
        </div>

        {/* Composer */}
        <div className="p-3 rounded-xl bg-amber-50/70 border-2 border-black/20 space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-end">
            <div className="sm:col-span-4">
              <label className="block font-mono text-[10px] font-bold text-stone-700 mb-1">
                Platform Icon:
              </label>
              <div className="flex items-center gap-1.5">
                <span className="w-9 h-9 rounded-lg border-2 border-black bg-white flex items-center justify-center shrink-0 text-black">
                  <SocialPlatformIcon platform={newPlatform} className="w-4 h-4" />
                </span>
                <select
                  value={newPlatform}
                  onChange={(e) => {
                    setNewPlatform(e.target.value as SocialPlatformKey);
                    setPlatformManuallyPicked(true);
                  }}
                  className={`${INK_INPUT_CLASS} py-2`}
                >
                  {SOCIAL_PLATFORM_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="sm:col-span-3">
              <label className="block font-mono text-[10px] font-bold text-stone-700 mb-1">
                Label (Tooltip):
              </label>
              <input
                type="text"
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                placeholder={getSocialPlatformMeta(newPlatform).label}
                className={INK_INPUT_CLASS}
              />
            </div>

            <div className="sm:col-span-5">
              <label className="block font-mono text-[10px] font-bold text-stone-700 mb-1">
                Profile / Link URL:
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={newUrl}
                  onChange={(e) => handleNewUrlChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddCustomLink();
                    }
                  }}
                  placeholder={getSocialPlatformMeta(newPlatform).placeholder}
                  className={INK_INPUT_CLASS}
                />
                <button
                  type="button"
                  onClick={handleAddCustomLink}
                  disabled={!newUrl.trim()}
                  className="shrink-0 inline-flex items-center gap-1 px-3 py-2 rounded-lg border-2 border-black bg-amber-300 hover:bg-amber-400 disabled:opacity-45 text-black font-mono text-[11px] font-black shadow-[2px_2px_0_#000] active:translate-y-0.5 transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Saved Custom Links List */}
        {customLinks.length > 0 && (
          <div className="space-y-2">
            {customLinks.map((item) => {
              const isVisible = item.isVisible !== false && !hiddenSet.has(item.id);
              const platform = (item.platform || detectSocialPlatform(item.url || item.label)) as SocialPlatformKey;
              return (
                <div
                  key={item.id}
                  className={`p-2.5 rounded-xl border-2 flex flex-col sm:flex-row sm:items-center gap-2 transition-all ${
                    isVisible
                      ? "border-black/25 bg-white shadow-[2px_2px_0_rgba(0,0,0,0.06)]"
                      : "border-dashed border-stone-300 bg-stone-50/75 opacity-75"
                  }`}
                >
                  <div className="flex items-center gap-2 sm:w-44 shrink-0">
                    <span className="w-8 h-8 rounded-lg border-2 border-black bg-stone-50 flex items-center justify-center shrink-0 text-black">
                      <SocialPlatformIcon platform={platform} className="w-4 h-4" />
                    </span>
                    <select
                      value={platform}
                      onChange={(e) =>
                        updateCustomLink(item.id, { platform: e.target.value })
                      }
                      aria-label="Select platform icon"
                      className={`${INK_INPUT_CLASS} py-1.5 text-[11px]`}
                    >
                      {SOCIAL_PLATFORM_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <input
                    type="text"
                    value={item.label}
                    onChange={(e) => updateCustomLink(item.id, { label: e.target.value })}
                    placeholder="Label"
                    className={`${INK_INPUT_CLASS} sm:w-32 shrink-0`}
                  />

                  <input
                    type="text"
                    value={item.url}
                    onChange={(e) => updateCustomLink(item.id, { url: e.target.value })}
                    placeholder="https://..."
                    className={`${INK_INPUT_CLASS} flex-1`}
                  />

                  <div className="flex items-center justify-end gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        updateCustomLink(item.id, { isVisible: !isVisible })
                      }
                      title={isVisible ? "Hide this icon" : "Show this icon"}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-mono text-[10px] font-bold transition-colors ${
                        isVisible
                          ? "bg-emerald-50 border-emerald-400 text-emerald-800 hover:bg-emerald-100"
                          : "bg-rose-50 border-rose-300 text-rose-700 hover:bg-rose-100"
                      }`}
                    >
                      {isVisible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      <span>{isVisible ? "Shown" : "Hidden"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => removeCustomLink(item.id)}
                      title="Remove social link"
                      aria-label="Remove social link"
                      className="p-1.5 rounded-lg border border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
