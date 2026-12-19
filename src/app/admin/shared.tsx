"use client";

import React, { useRef, useState } from "react";
import { Sliders, ZoomIn, Move, RotateCcw, Pipette, Crosshair, Eye, EyeOff } from "lucide-react";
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
  { id: "yellow", name: "Sun Yellow", hex: "#fde047", bg: "bg-[#fde047]" },
  { id: "indigo", name: "Indigo", hex: "#6366f1", bg: "bg-[#6366f1]" },
  { id: "emerald", name: "Emerald", hex: "#10b981", bg: "bg-[#10b981]" },
  { id: "cyan", name: "Cyan", hex: "#06b6d4", bg: "bg-[#06b6d4]" },
  { id: "rose", name: "Rose", hex: "#f472b6", bg: "bg-[#f472b6]" },
  { id: "orange", name: "Orange", hex: "#fb923c", bg: "bg-[#fb923c]" },
  { id: "violet", name: "Violet", hex: "#8b5cf6", bg: "bg-violet-500" },
  { id: "slate", name: "Ink", hex: "#171717", bg: "bg-[#171717]" },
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
  "w-full px-3.5 py-2.5 rounded-xl bg-[var(--background)] border-[1.5px] border-[var(--border)]/20 dark:border-[var(--divider)] font-mono text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/60 focus:bg-[var(--surface)] focus:border-[var(--brand-indigo)] dark:focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-indigo)]/15 dark:focus:ring-[var(--brand-primary)]/20 focus:outline-none transition-all";

export const INK_CARD_CLASS =
  "admin-liquid-card p-5 sm:p-6 rounded-2xl transition-all";

export const INK_SUBCARD_CLASS =
  "p-4 rounded-xl bg-[var(--background)] border-[1.5px] border-[var(--divider)] dark:border-[var(--divider)] transition-all";

export const INK_BUTTON_PRIMARY =
  "px-4 py-2.5 rounded-xl bg-[var(--brand-indigo)] hover:opacity-95 text-white font-mono text-xs font-black uppercase tracking-wider border-[1.5px] border-[#171717] dark:border-white/25 shadow-[2.5px_2.5px_0_#171717] dark:shadow-[2.5px_2.5px_0_rgba(253,224,71,0.35)] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer inline-flex items-center gap-1.5 disabled:opacity-50";

export const INK_BUTTON_SECONDARY =
  "px-3.5 py-2.5 rounded-xl bg-[var(--surface)] hover:bg-[var(--background)] text-[var(--foreground)] font-mono text-xs font-bold border-[1.5px] border-[var(--border)]/25 dark:border-[var(--divider)] shadow-[2px_2px_0_rgba(23,23,23,0.08)] dark:shadow-none hover:border-[var(--border)]/60 dark:hover:border-[var(--brand-primary)]/50 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer inline-flex items-center gap-1.5 disabled:opacity-50";

export function AdminSectionBanner({
  chapter,
  title,
  subtitle,
  accentHex = "#6366f1",
  icon,
  children,
}: {
  chapter: string;
  title: string;
  subtitle?: string;
  accentHex?: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const cleanHex = normalizeHexForPicker(accentHex, "#6366f1");
  const lightAccent = isLightHex(cleanHex);

  return (
    <div className="relative overflow-hidden rounded-2xl border-[1.5px] border-[var(--border)]/20 dark:border-[var(--divider)] bg-[var(--surface)] shadow-[3px_3px_0_rgba(23,23,23,0.09)] dark:shadow-[3px_3px_0_rgba(0,0,0,0.45)]">
      {/* Crisp Brand-Kit Accent Spine */}
      <div
        className="h-1 w-full"
        style={{ backgroundColor: cleanHex }}
        aria-hidden="true"
      />
      <div className="px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          {icon && (
            <div
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl border-[1.5px] border-[#171717] dark:border-white/25 shadow-[2px_2px_0_#171717] dark:shadow-[2px_2px_0_rgba(0,0,0,0.5)] flex items-center justify-center shrink-0"
              style={{
                backgroundColor: cleanHex,
                color: lightAccent ? "#171717" : "#FFFFFF",
              }}
              data-keep-ink
            >
              {icon}
            </div>
          )}
          <div className="min-w-0 space-y-0.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className="px-2 py-0.5 rounded-md border-[1.5px] border-[#171717] dark:border-white/25 font-mono text-[9px] font-black uppercase tracking-[0.14em] leading-none"
                style={{
                  backgroundColor: cleanHex,
                  color: lightAccent ? "#171717" : "#FFFFFF",
                }}
                data-keep-ink
              >
                {chapter}
              </span>
              <h2
                className="text-lg sm:text-xl font-extrabold tracking-[-0.03em] text-[var(--foreground)] leading-tight truncate"
                style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif" }}
              >
                {title}
              </h2>
            </div>
            {subtitle && (
              <p className="text-xs text-[var(--muted-foreground)] leading-snug max-w-2xl">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        {children && (
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}

const QUICK_COLOR_SWATCHES = [
  "#fde047", // Brand Primary Yellow
  "#6366f1", // Brand Indigo
  "#10b981", // Brand Emerald
  "#06b6d4", // Brand Cyan
  "#f472b6", // Brand Rose
  "#fb923c", // Brand Orange
  "#171717", // Ink Dark
  "#fffdfa", // Paper Light
];

function isLightHex(hex: string): boolean {
  const clean = hex.replace("#", "").trim();
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 180;
}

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
        <label className="block font-mono text-[10px] font-black uppercase tracking-wider text-slate-600 dark:text-slate-300 truncate">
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
          <Pipette
            className={`w-3 h-3 pointer-events-none ${
              isLightHex(pickerHex)
                ? "text-[#171717]"
                : "text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
            }`}
          />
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
          className="w-full min-w-0 bg-transparent font-mono text-[11px] font-bold text-slate-900 dark:text-slate-100 focus:outline-none px-1"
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

const RANGE_SLIDER_CLASS =
  "w-full h-1.5 rounded-full appearance-none cursor-pointer focus:outline-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-indigo-600 [&::-webkit-slider-thumb]:shadow-[0_2px_8px_rgba(79,70,229,0.45)] [&::-webkit-slider-thumb]:transition-transform hover:[&::-webkit-slider-thumb]:scale-115 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-indigo-600 [&::-moz-range-thumb]:shadow-[0_2px_8px_rgba(79,70,229,0.45)]";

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

  const padRef = useRef<HTMLDivElement>(null);
  const [isDraggingPad, setIsDraggingPad] = useState(false);

  const updateFromPointer = (clientX: number, clientY: number) => {
    const el = padRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const pctX = Math.round(Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100)));
    const pctY = Math.round(Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100)));
    onChange({ positionX: pctX, positionY: pctY });
  };

  const zoomPct = Math.max(0, Math.min(100, ((currentZoom - 0.8) / (2.2 - 0.8)) * 100));

  const presets = [
    { id: "headshot", label: "Headshot Top", zoom: 1.05, x: 50, y: 10 },
    { id: "torso", label: "Upper Torso", zoom: 1.0, x: 50, y: 25 },
    { id: "center", label: "Centered", zoom: 1.0, x: 50, y: 50 },
    { id: "zoom", label: "Portrait 1.25x", zoom: 1.25, x: 50, y: 15 },
  ];

  return (
    <div className="rounded-2xl bg-gradient-to-br from-white/85 via-indigo-50/45 to-cyan-50/40 dark:from-white/[0.05] dark:via-indigo-950/25 dark:to-cyan-950/20 backdrop-blur-xl border border-slate-900/12 dark:border-white/15 p-4 space-y-3.5 my-2 shadow-[0_10px_28px_-8px_rgba(79,70,229,0.12)]">
      {/* Header Strip: Title + Live Telemetry Pills + Reset */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-900/10 dark:border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-7 h-7 rounded-xl bg-indigo-500/12 dark:bg-indigo-500/20 border border-indigo-500/25 flex items-center justify-center shrink-0">
            <Sliders className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-300" />
          </span>
          <span className="font-mono text-[11px] font-black uppercase text-slate-900 dark:text-white tracking-wider truncate">
            {label}
          </span>
        </div>

        <div className="flex items-center gap-1.5 font-mono text-[10px]">
          <span className="px-2 py-0.5 rounded-lg bg-white/80 dark:bg-white/10 border border-slate-900/10 dark:border-white/15 font-black text-indigo-700 dark:text-cyan-300">
            {Math.round(currentZoom * 100)}%
          </span>
          <span className="px-2 py-0.5 rounded-lg bg-white/80 dark:bg-white/10 border border-slate-900/10 dark:border-white/15 font-bold text-slate-700 dark:text-slate-200">
            X {currentPosX}%
          </span>
          <span className="px-2 py-0.5 rounded-lg bg-white/80 dark:bg-white/10 border border-slate-900/10 dark:border-white/15 font-bold text-slate-700 dark:text-slate-200">
            Y {currentPosY}%
          </span>
          <button
            type="button"
            onClick={onReset}
            title="Reset Framing"
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-slate-900/5 dark:bg-white/10 hover:bg-rose-500/15 hover:text-rose-600 dark:hover:text-rose-300 border border-slate-900/10 dark:border-white/15 font-bold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Inspector: Interactive 2D Focal Pad + 3 Sleek Horizontal Gradient Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch">
        {/* Interactive 2D Focal Point Pad */}
        <div className="sm:col-span-4 flex flex-col gap-1.5">
          <div
            ref={padRef}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              setIsDraggingPad(true);
              updateFromPointer(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (!isDraggingPad) return;
              updateFromPointer(e.clientX, e.clientY);
            }}
            onPointerUp={(e) => {
              if (isDraggingPad) {
                e.currentTarget.releasePointerCapture(e.pointerId);
                setIsDraggingPad(false);
              }
            }}
            onPointerCancel={() => setIsDraggingPad(false)}
            className="relative flex-1 min-h-[146px] rounded-2xl bg-white/80 dark:bg-[#090d16]/75 border border-slate-900/12 dark:border-white/15 overflow-hidden cursor-crosshair select-none touch-none shadow-inner group"
            title="Click or drag to position focal point"
          >
            {/* Architectural Rule-of-Thirds & Crosshair Lines */}
            <div className="absolute inset-0 pointer-events-none opacity-45" style={{ backgroundImage: "radial-gradient(rgba(99,102,241,0.28) 1px, transparent 1px)", backgroundSize: "14px 14px" }} />
            <div
              className="absolute inset-y-0 w-px bg-indigo-500/25 pointer-events-none transition-all duration-75"
              style={{ left: `${currentPosX}%` }}
            />
            <div
              className="absolute inset-x-0 h-px bg-cyan-500/30 pointer-events-none transition-all duration-75"
              style={{ top: `${currentPosY}%` }}
            />

            {/* Draggable Glowing Target Puck */}
            <div
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-75"
              style={{ left: `${currentPosX}%`, top: `${currentPosY}%` }}
            >
              <span className="absolute -inset-2.5 rounded-full bg-indigo-500/20 animate-pulse" />
              <span className="relative flex items-center justify-center w-5 h-5 rounded-full bg-gradient-to-br from-indigo-600 to-cyan-500 text-white border-2 border-white shadow-[0_3px_10px_rgba(79,70,229,0.55)]">
                <Crosshair className="w-2.5 h-2.5" />
              </span>
            </div>

            <span className="absolute bottom-1.5 inset-x-0 text-center font-mono text-[8.5px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 pointer-events-none">
              Drag XY Focal Point
            </span>
          </div>
        </div>

        {/* Sleek Stacked Slider Controls */}
        <div className="sm:col-span-8 flex flex-col justify-between gap-2.5">
          {/* Scale / Zoom */}
          <div className="p-2.5 rounded-xl bg-white/75 dark:bg-white/[0.05] border border-slate-900/10 dark:border-white/12 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10.5px] font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 whitespace-nowrap">
                <ZoomIn className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                <span>Scale / Zoom</span>
              </span>
              <div className="flex items-center gap-1">
                {[0.9, 1.0, 1.2, 1.4].map((z) => {
                  const active = Math.abs(currentZoom - z) < 0.03;
                  return (
                    <button
                      key={z}
                      type="button"
                      onClick={() => onChange({ zoom: z })}
                      className={`px-2 py-0.5 rounded-md font-mono text-[9.5px] font-black transition-all cursor-pointer ${
                        active
                          ? "bg-indigo-600 text-white shadow-xs"
                          : "bg-slate-900/5 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:bg-indigo-500/15"
                      }`}
                    >
                      {z}x
                    </button>
                  );
                })}
              </div>
            </div>
            <input
              type="range"
              min="0.8"
              max="2.2"
              step="0.05"
              value={currentZoom}
              onChange={(e) => onChange({ zoom: parseFloat(e.target.value) })}
              className={RANGE_SLIDER_CLASS}
              style={{
                background: `linear-gradient(to right, #6366f1 0%, #06b6d4 ${zoomPct}%, rgba(148, 163, 184, 0.25) ${zoomPct}%)`,
              }}
            />
          </div>

          {/* Vertical Pan (Y) */}
          <div className="p-2.5 rounded-xl bg-white/75 dark:bg-white/[0.05] border border-slate-900/10 dark:border-white/12 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10.5px] font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 whitespace-nowrap">
                <Move className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                <span>Vertical Pan (Y)</span>
              </span>
              <div className="flex items-center gap-1">
                {[
                  { label: "Top", val: 10 },
                  { label: "Upper", val: 25 },
                  { label: "Mid", val: 50 },
                  { label: "Low", val: 80 },
                ].map((p) => {
                  const active = Math.abs(currentPosY - p.val) <= 5;
                  return (
                    <button
                      key={p.val}
                      type="button"
                      onClick={() => onChange({ positionY: p.val })}
                      className={`px-2 py-0.5 rounded-md font-mono text-[9.5px] font-black transition-all cursor-pointer ${
                        active
                          ? "bg-indigo-600 text-white shadow-xs"
                          : "bg-slate-900/5 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:bg-indigo-500/15"
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={currentPosY}
              onChange={(e) => onChange({ positionY: parseInt(e.target.value, 10) })}
              className={RANGE_SLIDER_CLASS}
              style={{
                background: `linear-gradient(to right, #6366f1 0%, #06b6d4 ${currentPosY}%, rgba(148, 163, 184, 0.25) ${currentPosY}%)`,
              }}
            />
          </div>

          {/* Horizontal Pan (X) */}
          <div className="p-2.5 rounded-xl bg-white/75 dark:bg-white/[0.05] border border-slate-900/10 dark:border-white/12 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10.5px] font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 whitespace-nowrap">
                <Move className="w-3.5 h-3.5 text-violet-500 shrink-0" />
                <span>Horizontal Pan (X)</span>
              </span>
              <div className="flex items-center gap-1">
                {[
                  { label: "Left", val: 25 },
                  { label: "Center", val: 50 },
                  { label: "Right", val: 75 },
                ].map((p) => {
                  const active = Math.abs(currentPosX - p.val) <= 6;
                  return (
                    <button
                      key={p.val}
                      type="button"
                      onClick={() => onChange({ positionX: p.val })}
                      className={`px-2 py-0.5 rounded-md font-mono text-[9.5px] font-black transition-all cursor-pointer ${
                        active
                          ? "bg-indigo-600 text-white shadow-xs"
                          : "bg-slate-900/5 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:bg-indigo-500/15"
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={currentPosX}
              onChange={(e) => onChange({ positionX: parseInt(e.target.value, 10) })}
              className={RANGE_SLIDER_CLASS}
              style={{
                background: `linear-gradient(to right, #6366f1 0%, #06b6d4 ${currentPosX}%, rgba(148, 163, 184, 0.25) ${currentPosX}%)`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Single-Row Quick Presets */}
      <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-900/10 dark:border-white/10">
        <span className="font-mono text-[9.5px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 mr-1">
          Presets
        </span>
        {presets.map((preset) => {
          const isMatched =
            Math.abs(currentZoom - preset.zoom) < 0.04 &&
            Math.abs(currentPosX - preset.x) <= 4 &&
            Math.abs(currentPosY - preset.y) <= 4;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onChange({ zoom: preset.zoom, positionX: preset.x, positionY: preset.y })}
              className={`px-3 py-1 rounded-full font-mono text-[10px] font-bold border transition-all cursor-pointer ${
                isMatched
                  ? "bg-gradient-to-r from-indigo-600 to-cyan-600 text-white border-transparent shadow-xs"
                  : "bg-white/75 dark:bg-white/[0.06] border-slate-900/12 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:border-indigo-400 hover:-translate-y-0.5"
              }`}
            >
              {preset.label}
            </button>
          );
        })}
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
  onNavigateTab?: (tabId: "desktop-cover" | "mobile-cover" | "about" | "experience" | "projects" | "certificates" | "skills" | "custom-sections" | "contact" | "inquiries" | "resume") => void;
}

type ChapterShowKey =
  | "showAboutChapterRibbon"
  | "showProjectsChapterRibbon"
  | "showCertificatesChapterRibbon"
  | "showContactChapterRibbon";

type ChapterTextKey =
  | "aboutChapterNumber"
  | "aboutChapterTitle"
  | "aboutChapterColor"
  | "projectsChapterNumber"
  | "projectsChapterTitle"
  | "projectsChapterColor"
  | "certificatesChapterNumber"
  | "certificatesChapterTitle"
  | "certificatesChapterColor"
  | "contactChapterNumber"
  | "contactChapterTitle"
  | "contactChapterColor";

export function ChapterRibbonEditor({
  portfolio,
  setPortfolio,
  showKey,
  numberKey,
  titleKey,
  colorKey,
  defaultNumber,
  defaultTitle,
  defaultColor,
  hideColorPicker = false,
  syncedColorLabel,
  onEditColor,
}: {
  portfolio: PortfolioData;
  setPortfolio: React.Dispatch<React.SetStateAction<PortfolioData>>;
  showKey: ChapterShowKey;
  numberKey: ChapterTextKey;
  titleKey: ChapterTextKey;
  colorKey: ChapterTextKey;
  defaultNumber: string;
  defaultTitle: string;
  defaultColor: string;
  hideColorPicker?: boolean;
  syncedColorLabel?: string;
  onEditColor?: () => void;
}) {
  const personal = portfolio.personal;
  const isVisible = personal?.[showKey] !== false;
  const numVal = personal?.[numberKey] !== undefined ? String(personal[numberKey]) : defaultNumber;
  const titleVal = personal?.[titleKey] !== undefined ? String(personal[titleKey]) : defaultTitle;
  const colorVal = (personal?.[colorKey] ? String(personal[colorKey]) : "") || defaultColor;

  return (
    <div className="p-3.5 rounded-2xl bg-slate-50/90 dark:bg-white/[0.04] border border-slate-900/10 dark:border-white/12 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono text-[10px] font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Top Bookmark Pill:
          </span>
          {isVisible && (numVal.trim() || titleVal.trim()) ? (
            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-white/30 text-slate-900 dark:text-white text-[10px] font-black uppercase truncate"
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
          onClick={() =>
            setPortfolio((prev) => ({
              ...prev,
              personal: {
                ...prev.personal,
                [showKey]: prev.personal?.[showKey] === false,
              },
            }))
          }
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border font-mono text-[9.5px] font-bold cursor-pointer transition-colors ${
            isVisible
              ? "bg-emerald-50 border-emerald-400 text-emerald-800 hover:bg-emerald-100"
              : "bg-rose-50 border-rose-300 text-rose-700 hover:bg-rose-100"
          }`}
        >
          {isVisible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
          <span>{isVisible ? "Pill Shown" : "Pill Hidden"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
        <div className="sm:col-span-3">
          <label className="block font-mono text-[10px] font-bold text-stone-700 dark:text-slate-300 mb-1">
            Badge # (e.g. 01):
          </label>
          <input
            type="text"
            value={numVal}
            onChange={(e) =>
              setPortfolio((prev) => ({
                ...prev,
                personal: { ...prev.personal, [numberKey]: e.target.value },
              }))
            }
            placeholder={defaultNumber}
            className={INK_INPUT_CLASS}
          />
        </div>

        <div className="sm:col-span-5">
          <label className="block font-mono text-[10px] font-bold text-stone-700 dark:text-slate-300 mb-1">
            Pill Title:
          </label>
          <input
            type="text"
            value={titleVal}
            onChange={(e) =>
              setPortfolio((prev) => ({
                ...prev,
                personal: { ...prev.personal, [titleKey]: e.target.value },
              }))
            }
            placeholder={defaultTitle}
            className={INK_INPUT_CLASS}
          />
        </div>

        <div className="sm:col-span-4">
          {hideColorPicker ? (
            <div className="space-y-1">
              <span className="block font-mono text-[10px] font-bold text-stone-700 dark:text-slate-300">
                Accent Color (Synced):
              </span>
              <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[var(--background)] border-[1.5px] border-[var(--divider)]">
                <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-bold text-[var(--foreground)] truncate">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/25 shrink-0"
                    style={{ backgroundColor: colorVal }}
                  />
                  <span className="truncate">{colorVal.toUpperCase()}</span>
                </span>
                {onEditColor && (
                  <button
                    type="button"
                    onClick={onEditColor}
                    className="font-mono text-[9.5px] font-black text-indigo-600 dark:text-indigo-300 hover:underline cursor-pointer shrink-0"
                  >
                    {syncedColorLabel || "Edit"} →
                  </button>
                )}
              </div>
            </div>
          ) : (
            <ColorPickerField
              label="Accent Color"
              value={colorVal}
              onChange={(nextHex) =>
                setPortfolio((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, [colorKey]: nextHex },
                }))
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}
