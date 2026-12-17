"use client";

import React from "react";
import { Sliders, ZoomIn, Move, RotateCcw, Pipette } from "lucide-react";
import { PortfolioData } from "@/data/portfolioData";

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  category: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export const ADMIN_PALETTE_COLORS = [
  { id: "indigo", name: "Indigo", hex: "#6366f1", bg: "bg-indigo-500" },
  { id: "violet", name: "Violet", hex: "#8b5cf6", bg: "bg-violet-500" },
  { id: "cyan", name: "Cyan", hex: "#06b6d4", bg: "bg-cyan-500" },
  { id: "emerald", name: "Emerald", hex: "#10b981", bg: "bg-emerald-500" },
  { id: "rose", name: "Rose", hex: "#f43f5e", bg: "bg-rose-500" },
  { id: "sky", name: "Sky", hex: "#0ea5e9", bg: "bg-sky-500" },
  { id: "teal", name: "Teal", hex: "#14b8a6", bg: "bg-teal-500" },
  { id: "slate", name: "Slate", hex: "#0f172a", bg: "bg-slate-900" },
];

export const SKILL_ICON_PRESETS = [
  { id: "code", label: "Code", emoji: "💻" },
  { id: "brain", label: "AI / Brain", emoji: "🧠" },
  { id: "laptop", label: "Laptop", emoji: "🖥️" },
  { id: "terminal", label: "Terminal", emoji: "⌨️" },
  { id: "git", label: "Git", emoji: "🔀" },
  { id: "database", label: "Database", emoji: "🗄️" },
  { id: "cpu", label: "CPU / Chip", emoji: "⚡" },
  { id: "sparkles", label: "Sparkles", emoji: "✨" },
  { id: "book", label: "Theory / Book", emoji: "📚" },
  { id: "globe", label: "Web / Globe", emoji: "🌐" },
];

export const INK_INPUT_CLASS =
  "w-full px-3.5 py-2.5 rounded-xl bg-white/75 dark:bg-white/[0.06] backdrop-blur-md border-[1.5px] border-slate-900/20 dark:border-white/15 font-mono text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-slate-900/80 focus:border-indigo-600 dark:focus:border-indigo-400 focus:shadow-[2.5px_2.5px_0_#4f46e5] focus:outline-none transition-all";

export const INK_CARD_CLASS =
  "admin-liquid-card liquid-bento-card p-5 sm:p-6 rounded-3xl transition-all";

export const INK_SUBCARD_CLASS =
  "p-4 rounded-2xl bg-white/60 dark:bg-white/[0.04] backdrop-blur-md border-[1.5px] border-slate-900/12 dark:border-white/12 transition-all";

export const INK_BUTTON_PRIMARY =
  "px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-xs font-black uppercase tracking-wider border-2 border-slate-900 dark:border-indigo-300 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#4f46e5] hover:-translate-y-0.5 active:translate-y-0 active:shadow-[1px_1px_0_#0f172a] transition-all cursor-pointer inline-flex items-center gap-1.5 disabled:opacity-50";

export const INK_BUTTON_SECONDARY =
  "px-3.5 py-2 rounded-full bg-white/80 dark:bg-white/10 backdrop-blur-md hover:bg-white dark:hover:bg-white/15 text-slate-900 dark:text-white font-mono text-xs font-bold border-2 border-slate-900 dark:border-white/30 shadow-[2.5px_2.5px_0_#0f172a] dark:shadow-[2.5px_2.5px_0_#6366f1] hover:-translate-y-0.5 active:translate-y-0 active:shadow-[1px_1px_0_#0f172a] transition-all cursor-pointer inline-flex items-center gap-1.5 disabled:opacity-50";

const QUICK_COLOR_SWATCHES = [
  "#6366f1",
  "#8b5cf6",
  "#06b6d4",
  "#10b981",
  "#f43f5e",
  "#0f172a",
  "#ffffff",
];

/**
 * Normalizes any hex color (#RGB or #RRGGBB) into a valid 6-digit hex string
 * required by native `<input type="color">`.
 */
export function normalizeHexForPicker(raw?: string, fallback = "#6366f1"): string {
  const trimmed = (raw || "").trim();
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) return trimmed.toLowerCase();
  if (/^#[0-9a-fA-F]{8}$/.test(trimmed)) return trimmed.slice(0, 7).toLowerCase();
  const shortMatch = trimmed.match(/^#([0-9a-fA-F]{3,4})$/);
  if (shortMatch) {
    const [r, g, b] = shortMatch[1].slice(0, 3).split("");
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  return fallback;
}

export function ColorPickerField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
}) {
  const pickerHex = normalizeHexForPicker(value, "#6366f1");

  return (
    <div className="space-y-1.5 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <label className="block font-mono text-[10px] font-black uppercase tracking-wider text-slate-600 truncate">
          {label}
        </label>
        <div className="flex flex-wrap items-center gap-1">
          {QUICK_COLOR_SWATCHES.map((swatch) => {
            const isActive = pickerHex === swatch;
            return (
              <button
                key={swatch}
                type="button"
                onClick={() => onChange(swatch)}
                title={`Set ${swatch}`}
                className={`w-3.5 h-3.5 rounded-full border transition-transform cursor-pointer ${
                  isActive ? "border-slate-900 scale-125 ring-1 ring-indigo-500" : "border-slate-400 hover:scale-110"
                }`}
                style={{ backgroundColor: swatch }}
              />
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-2 p-1 rounded-xl bg-white/75 dark:bg-white/[0.06] backdrop-blur-md border-[1.5px] border-slate-900/20 dark:border-white/15 focus-within:border-indigo-600 focus-within:bg-white dark:focus-within:bg-slate-900 transition-all">
        <label
          className="relative w-7 h-7 rounded-lg border-2 border-slate-900 shadow-[1.5px_1.5px_0_#0f172a] cursor-pointer shrink-0 overflow-hidden flex items-center justify-center"
          style={{ backgroundColor: pickerHex }}
          title="Pick custom color"
        >
          <Pipette className="w-3 h-3 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] pointer-events-none" />
          <input
            type="color"
            value={pickerHex}
            onChange={(e) => onChange(e.target.value)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </label>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="#6366f1"
          className="w-full min-w-0 bg-transparent font-mono text-[11px] font-bold text-slate-900 focus:outline-none px-1"
        />
      </div>
    </div>
  );
}

export interface PhotoFramingControlsProps {
  label?: string;
  zoom?: number;
  positionX?: number;
  positionY?: number;
  onChange: (updates: { zoom?: number; positionX?: number; positionY?: number }) => void;
  onReset: () => void;
}

export function PhotoFramingControls({
  label = "Photo Framing & Focal Adjustments",
  zoom = 1,
  positionX = 50,
  positionY = 20,
  onChange,
  onReset,
}: PhotoFramingControlsProps) {
  const currentZoom = typeof zoom === "number" && !isNaN(zoom) ? zoom : 1;
  const currentPosX = typeof positionX === "number" && !isNaN(positionX) ? positionX : 50;
  const currentPosY = typeof positionY === "number" && !isNaN(positionY) ? positionY : 20;

  return (
    <div className="p-4 rounded-2xl bg-indigo-50/70 border-2 border-slate-900 shadow-[3px_3px_0_#0f172a] space-y-3.5 my-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-900/15">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-indigo-600" />
          <span className="font-mono text-xs font-black uppercase text-slate-900 tracking-wide">
            {label}
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-white bg-slate-900 px-2.5 py-0.5 rounded-full font-bold">
          <span>Zoom: {Math.round(currentZoom * 100)}%</span>
          <span>•</span>
          <span>X: {currentPosX}%</span>
          <span>•</span>
          <span>Y: {currentPosY}%</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
        {/* Zoom / Scale Control */}
        <div className="p-2.5 rounded-xl bg-white border-[1.5px] border-slate-300 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-bold text-slate-700 flex items-center gap-1">
              <ZoomIn className="w-3.5 h-3.5 text-indigo-500" />
              Scale / Zoom
            </span>
            <span className="font-mono text-[10.5px] font-black text-indigo-600">
              {currentZoom.toFixed(2)}x
            </span>
          </div>
          <input
            type="range"
            min="0.8"
            max="2.2"
            step="0.05"
            value={currentZoom}
            onChange={(e) => onChange({ zoom: parseFloat(e.target.value) })}
            className="w-full accent-indigo-600 cursor-pointer"
          />
          <div className="flex items-center justify-between gap-1 pt-0.5">
            {[0.9, 1.0, 1.2, 1.4].map((z) => (
              <button
                key={z}
                type="button"
                onClick={() => onChange({ zoom: z })}
                className={`flex-1 py-1 px-1 rounded-lg text-[9.5px] font-mono font-bold border transition-all cursor-pointer ${
                  Math.abs(currentZoom - z) < 0.03
                    ? "bg-indigo-600 text-white border-slate-900"
                    : "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                }`}
              >
                {z}x
              </button>
            ))}
          </div>
        </div>

        {/* Vertical Position (Y-Axis) */}
        <div className="p-2.5 rounded-xl bg-white border-[1.5px] border-slate-300 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-bold text-slate-700 flex items-center gap-1">
              <Move className="w-3.5 h-3.5 text-indigo-500" />
              Vertical Pan (Y)
            </span>
            <span className="font-mono text-[10.5px] font-black text-indigo-600">
              {currentPosY}% {currentPosY <= 20 ? "(Top)" : currentPosY >= 70 ? "(Bottom)" : "(Mid)"}
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={currentPosY}
            onChange={(e) => onChange({ positionY: parseInt(e.target.value, 10) })}
            className="w-full accent-indigo-600 cursor-pointer"
          />
          <div className="flex items-center justify-between gap-1 pt-0.5">
            {[
              { label: "Top", val: 10 },
              { label: "Upper", val: 25 },
              { label: "Mid", val: 50 },
            ].map((p) => (
              <button
                key={p.val}
                type="button"
                onClick={() => onChange({ positionY: p.val })}
                className={`flex-1 py-1 px-1 rounded-lg text-[9px] font-mono font-bold border transition-all cursor-pointer ${
                  Math.abs(currentPosY - p.val) <= 5
                    ? "bg-indigo-600 text-white border-slate-900"
                    : "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Horizontal Position (X-Axis) */}
        <div className="p-2.5 rounded-xl bg-white border-[1.5px] border-slate-300 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-bold text-slate-700 flex items-center gap-1">
              <Move className="w-3.5 h-3.5 text-indigo-500" />
              Horizontal Pan (X)
            </span>
            <span className="font-mono text-[10.5px] font-black text-indigo-600">
              {currentPosX}% {currentPosX <= 30 ? "(Left)" : currentPosX >= 70 ? "(Right)" : "(Center)"}
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={currentPosX}
            onChange={(e) => onChange({ positionX: parseInt(e.target.value, 10) })}
            className="w-full accent-indigo-600 cursor-pointer"
          />
          <div className="flex items-center justify-between gap-1 pt-0.5">
            {[
              { label: "Left", val: 30 },
              { label: "Center", val: 50 },
              { label: "Right", val: 70 },
            ].map((p) => (
              <button
                key={p.val}
                type="button"
                onClick={() => onChange({ positionX: p.val })}
                className={`flex-1 py-1 px-1 rounded-lg text-[9px] font-mono font-bold border transition-all cursor-pointer ${
                  Math.abs(currentPosX - p.val) <= 5
                    ? "bg-indigo-600 text-white border-slate-900"
                    : "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Framing Presets & Reset */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-900/10">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="font-mono text-[10px] font-bold text-slate-500 uppercase">Presets:</span>
          <button
            type="button"
            onClick={() => onChange({ zoom: 1.05, positionX: 50, positionY: 10 })}
            className="px-2.5 py-1 rounded-full bg-white border border-slate-300 hover:border-slate-900 font-mono text-[10px] font-bold text-slate-900 transition-all cursor-pointer"
          >
            👤 Headshot Top
          </button>
          <button
            type="button"
            onClick={() => onChange({ zoom: 1.0, positionX: 50, positionY: 25 })}
            className="px-2.5 py-1 rounded-full bg-white border border-slate-300 hover:border-slate-900 font-mono text-[10px] font-bold text-slate-900 transition-all cursor-pointer"
          >
            👔 Upper Torso
          </button>
          <button
            type="button"
            onClick={() => onChange({ zoom: 1.0, positionX: 50, positionY: 50 })}
            className="px-2.5 py-1 rounded-full bg-white border border-slate-300 hover:border-slate-900 font-mono text-[10px] font-bold text-slate-900 transition-all cursor-pointer"
          >
            🎯 Centered
          </button>
          <button
            type="button"
            onClick={() => onChange({ zoom: 1.25, positionX: 50, positionY: 15 })}
            className="px-2.5 py-1 rounded-full bg-white border border-slate-300 hover:border-slate-900 font-mono text-[10px] font-bold text-slate-900 transition-all cursor-pointer"
          >
            🔍 Portrait Zoom (1.25x)
          </button>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white hover:bg-slate-200 border border-slate-300 font-mono text-[10px] font-bold text-slate-800 transition-all cursor-pointer"
        >
          <RotateCcw className="w-3 h-3 text-slate-600" />
          <span>Reset Framing</span>
        </button>
      </div>
    </div>
  );
}

export function LiveCoverViewport({
  virtualWidth,
  virtualHeight,
  children,
}: {
  virtualWidth: number;
  virtualHeight: number;
  children: React.ReactNode;
}) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [scale, setScale] = React.useState(0.45);

  React.useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / virtualWidth);
    };
    update();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [virtualWidth]);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden"
      style={{ height: Math.max(120, Math.round(virtualHeight * scale)) }}
    >
      <div
        className="origin-top-left pointer-events-none select-none"
        style={{
          width: virtualWidth,
          height: virtualHeight,
          transform: `scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  );
}

export interface BaseTabProps {
  portfolio: PortfolioData;
  setPortfolio: React.Dispatch<React.SetStateAction<PortfolioData>>;
  saveInstantly: (dataToSave?: PortfolioData, successMsg?: string) => Promise<void>;
  onNavigateTab?: (tabId: "desktop-cover" | "mobile-cover" | "about" | "career" | "projects" | "certificates" | "skills" | "contact" | "inquiries") => void;
}
