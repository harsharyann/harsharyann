"use client";

import React from "react";
import { Sliders, ZoomIn, Move, RotateCcw } from "lucide-react";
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
  { id: "amber", name: "Amber", hex: "#f59e0b", bg: "bg-amber-400" },
  { id: "emerald", name: "Emerald", hex: "#10b981", bg: "bg-emerald-400" },
  { id: "indigo", name: "Indigo", hex: "#6366f1", bg: "bg-indigo-400" },
  { id: "cyan", name: "Cyan", hex: "#06b6d4", bg: "bg-cyan-400" },
  { id: "rose", name: "Rose", hex: "#f43f5e", bg: "bg-rose-400" },
  { id: "purple", name: "Purple", hex: "#8b5cf6", bg: "bg-purple-400" },
  { id: "orange", name: "Orange", hex: "#f97316", bg: "bg-orange-400" },
  { id: "teal", name: "Teal", hex: "#14b8a6", bg: "bg-teal-400" },
];

export const SKILL_ICON_PRESETS = [
  { id: "code", label: "Code", emoji: "💻" },
  { id: "brain", label: "AI / Brain", emoji: "🧠" },
  { id: "laptop", label: "Laptop", emoji: "💻" },
  { id: "terminal", label: "Terminal", emoji: "⌨️" },
  { id: "git", label: "Git", emoji: "🔀" },
  { id: "database", label: "Database", emoji: "🗄️" },
  { id: "cpu", label: "CPU / Chip", emoji: "⚡" },
  { id: "sparkles", label: "Sparkles", emoji: "✨" },
  { id: "book", label: "Theory / Book", emoji: "📚" },
  { id: "globe", label: "Web / Globe", emoji: "🌐" },
];

export const INK_INPUT_CLASS =
  "w-full px-3.5 py-2.5 rounded-xl bg-[#faf7f0] border-[1.5px] border-black/25 font-mono text-xs text-stone-900 placeholder:text-stone-400 focus:bg-white focus:border-black focus:shadow-[2.5px_2.5px_0_#000] focus:outline-none transition-all";

export const INK_CARD_CLASS =
  "p-5 sm:p-6 rounded-3xl bg-[#fffdf8] border-2 border-black shadow-[5px_5px_0_#000] transition-all";

export const INK_SUBCARD_CLASS =
  "p-4 rounded-2xl bg-[#faf7f0] border-[1.5px] border-black/25 transition-all";

export const INK_BUTTON_PRIMARY =
  "px-4 py-2 rounded-full bg-amber-300 hover:bg-amber-400 text-black font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0_#000] hover:-translate-y-0.5 active:translate-y-0 active:shadow-[1px_1px_0_#000] transition-all cursor-pointer inline-flex items-center gap-1.5 disabled:opacity-50";

export const INK_BUTTON_SECONDARY =
  "px-3.5 py-2 rounded-full bg-white hover:bg-stone-100 text-stone-900 font-mono text-xs font-bold border-2 border-black shadow-[2.5px_2.5px_0_#000] hover:-translate-y-0.5 active:translate-y-0 active:shadow-[1px_1px_0_#000] transition-all cursor-pointer inline-flex items-center gap-1.5 disabled:opacity-50";

export function ColorPickerField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div>
      <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-stone-600 mb-1">
        {label}
      </label>
      <div className="flex items-center gap-1.5">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-8 h-8 rounded-lg border-2 border-black p-0.5 cursor-pointer bg-white shrink-0"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full min-w-0 px-2 py-1.5 rounded-lg bg-[#faf7f0] border-[1.5px] border-stone-900/25 font-mono text-[11px] text-stone-900 focus:bg-white focus:border-black focus:outline-none"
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
    <div className="p-4 rounded-2xl bg-[#fdf8ed] border-2 border-black/80 shadow-[2px_2px_0_#000] space-y-3.5 my-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-black/15">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-amber-600" />
          <span className="font-mono text-xs font-black uppercase text-stone-900 tracking-wide">
            {label}
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-black bg-amber-200 px-2.5 py-0.5 rounded-md border border-black font-bold">
          <span>Zoom: {Math.round(currentZoom * 100)}%</span>
          <span>•</span>
          <span>X: {currentPosX}%</span>
          <span>•</span>
          <span>Y: {currentPosY}%</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
        {/* Zoom / Scale Control */}
        <div className="p-2.5 rounded-xl bg-white border-[1.5px] border-black/20 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-bold text-stone-700 flex items-center gap-1">
              <ZoomIn className="w-3.5 h-3.5 text-stone-500" />
              Scale / Zoom
            </span>
            <span className="font-mono text-[10.5px] font-black text-amber-700">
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
            className="w-full accent-black cursor-pointer"
          />
          <div className="flex items-center justify-between gap-1 pt-0.5">
            {[0.9, 1.0, 1.2, 1.4].map((z) => (
              <button
                key={z}
                type="button"
                onClick={() => onChange({ zoom: z })}
                className={`flex-1 py-1 px-1 rounded text-[9.5px] font-mono font-bold border transition-all cursor-pointer ${
                  Math.abs(currentZoom - z) < 0.03
                    ? "bg-black text-amber-300 border-black"
                    : "bg-stone-100 hover:bg-stone-200 border-stone-200 text-stone-700"
                }`}
              >
                {z}x
              </button>
            ))}
          </div>
        </div>

        {/* Vertical Position (Y-Axis) */}
        <div className="p-2.5 rounded-xl bg-white border-[1.5px] border-black/20 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-bold text-stone-700 flex items-center gap-1">
              <Move className="w-3.5 h-3.5 text-stone-500" />
              Vertical Pan (Y)
            </span>
            <span className="font-mono text-[10.5px] font-black text-amber-700">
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
            className="w-full accent-black cursor-pointer"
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
                className={`flex-1 py-1 px-1 rounded text-[9px] font-mono font-bold border transition-all cursor-pointer ${
                  Math.abs(currentPosY - p.val) <= 5
                    ? "bg-black text-amber-300 border-black"
                    : "bg-stone-100 hover:bg-stone-200 border-stone-200 text-stone-700"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Horizontal Position (X-Axis) */}
        <div className="p-2.5 rounded-xl bg-white border-[1.5px] border-black/20 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-bold text-stone-700 flex items-center gap-1">
              <Move className="w-3.5 h-3.5 text-stone-500" />
              Horizontal Pan (X)
            </span>
            <span className="font-mono text-[10.5px] font-black text-amber-700">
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
            className="w-full accent-black cursor-pointer"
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
                className={`flex-1 py-1 px-1 rounded text-[9px] font-mono font-bold border transition-all cursor-pointer ${
                  Math.abs(currentPosX - p.val) <= 5
                    ? "bg-black text-amber-300 border-black"
                    : "bg-stone-100 hover:bg-stone-200 border-stone-200 text-stone-700"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Framing Presets & Reset */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-black/10">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="font-mono text-[10px] font-bold text-stone-500 uppercase">Presets:</span>
          <button
            type="button"
            onClick={() => onChange({ zoom: 1.05, positionX: 50, positionY: 10 })}
            className="px-2.5 py-1 rounded-lg bg-white border border-black/30 hover:border-black font-mono text-[10px] font-bold text-stone-900 transition-all cursor-pointer"
          >
            👤 Headshot Top
          </button>
          <button
            type="button"
            onClick={() => onChange({ zoom: 1.0, positionX: 50, positionY: 25 })}
            className="px-2.5 py-1 rounded-lg bg-white border border-black/30 hover:border-black font-mono text-[10px] font-bold text-stone-900 transition-all cursor-pointer"
          >
            👔 Upper Torso
          </button>
          <button
            type="button"
            onClick={() => onChange({ zoom: 1.0, positionX: 50, positionY: 50 })}
            className="px-2.5 py-1 rounded-lg bg-white border border-black/30 hover:border-black font-mono text-[10px] font-bold text-stone-900 transition-all cursor-pointer"
          >
            🎯 Centered
          </button>
          <button
            type="button"
            onClick={() => onChange({ zoom: 1.25, positionX: 50, positionY: 15 })}
            className="px-2.5 py-1 rounded-lg bg-white border border-black/30 hover:border-black font-mono text-[10px] font-bold text-stone-900 transition-all cursor-pointer"
          >
            🔍 Portrait Zoom (1.25x)
          </button>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 border border-black/30 font-mono text-[10px] font-bold text-stone-800 transition-all cursor-pointer"
        >
          <RotateCcw className="w-3 h-3 text-stone-600" />
          <span>Reset Framing</span>
        </button>
      </div>
    </div>
  );
}

export interface BaseTabProps {
  portfolio: PortfolioData;
  setPortfolio: React.Dispatch<React.SetStateAction<PortfolioData>>;
  saveInstantly: (dataToSave?: PortfolioData, successMsg?: string) => Promise<void>;
}
