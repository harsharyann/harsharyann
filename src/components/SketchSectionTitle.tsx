"use client";

import React from "react";

function isVeryLightHex(hex: string): boolean {
  const clean = (hex || "").replace("#", "").trim();
  let r = 99;
  let g = 102;
  let b = 241;
  if (clean.length === 3) {
    r = parseInt(clean[0] + clean[0], 16);
    g = parseInt(clean[1] + clean[1], 16);
    b = parseInt(clean[2] + clean[2], 16);
  } else if (clean.length === 6) {
    r = parseInt(clean.slice(0, 2), 16);
    g = parseInt(clean.slice(2, 4), 16);
    b = parseInt(clean.slice(4, 6), 16);
  }
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return false;
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.62;
}

function normalizeHex(raw: string | undefined, fallback: string): string {
  const v = (raw || "").trim();
  if (/^#[0-9a-fA-F]{6}$/.test(v)) return v;
  if (/^#[0-9a-fA-F]{3}$/.test(v)) {
    const [, r, g, b] = v;
    return `#${r}${r}${g}${g}${b}${b}`;
  }
  return fallback;
}

interface SketchSectionTitleProps {
  text: string;
  accent?: string;
  fallbackAccent?: string;
  as?: "h2" | "h3";
  className?: string;
  children?: React.ReactNode;
}

/**
 * Editorial brush heading with an accent-highlighted final word.
 * Adapts automatically to each section's live chapter color in Light & Dark modes.
 */
export function SketchSectionTitle({
  text,
  accent,
  fallbackAccent = "#6366f1",
  as = "h2",
  className = "",
  children,
}: SketchSectionTitleProps) {
  const color = normalizeHex(accent, fallbackAccent);
  const bright = isVeryLightHex(color);
  const words = (text || "").trim().split(/\s+/).filter(Boolean);
  const leadText = words.length > 1 ? words.slice(0, -1).join(" ") : "";
  const accentWord = words.length > 0 ? words[words.length - 1] : text;
  const Tag = as;

  const accentStyle: React.CSSProperties = bright
    ? {
        position: "relative",
        display: "inline-block",
      }
    : {
        position: "relative",
        display: "inline-block",
        color,
        filter: "drop-shadow(0 1px 0 rgba(0,0,0,0.1))",
      };

  return (
    <Tag className={className}>
      <span>
        {leadText ? <>{leadText} </> : null}
        <span
          className={bright ? "text-[#171717] dark:text-[#171717] px-1.5 -mx-0.5" : "px-0.5"}
          style={accentStyle}
        >
          {/* Organic hand-drawn brush swoop attached tightly behind the word (never detached) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 28"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -bottom-[0.06em] left-[-2%] right-[-2%] w-[104%] -z-10"
            style={{
              height: bright ? "0.86em" : "0.3em",
              color,
            }}
          >
            {bright ? (
              <path
                d="M 4 6 Q 36 2 68 5 Q 100 2 117 7 L 115 23 Q 84 27 52 24 Q 20 27 3 22 Z"
                fill="currentColor"
                fillOpacity="0.88"
              />
            ) : (
              <path
                d="M 2 18 Q 34 8 64 15 Q 94 21 118 11"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.28"
                strokeWidth="12"
                strokeLinecap="round"
              />
            )}
          </svg>
          <span className="relative z-10">{accentWord}</span>
        </span>
      </span>
      {children}
    </Tag>
  );
}

interface SketchAccentUnderlineProps {
  accent?: string;
  fallbackAccent?: string;
  compact?: boolean;
}

/**
 * Dual-layer hand-drawn accent underline with trailing spark dot.
 */
export function SketchAccentUnderline({
  accent,
  fallbackAccent = "#6366f1",
  compact = false,
}: SketchAccentUnderlineProps) {
  const color = normalizeHex(accent, fallbackAccent);
  return (
    <svg
      className={`${compact ? "w-36 sm:w-48 h-3" : "w-44 sm:w-64 h-3.5"} max-w-full overflow-visible`}
      style={{ color }}
      viewBox="0 0 248 12"
      fill="none"
      aria-hidden="true"
    >
      {/* Soft marker echo stroke */}
      <path
        d="M 2 7.5 Q 44 2.5 84 7.5 Q 124 12 164 6.5 Q 200 2.5 232 7"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* Crisp ink accent brush stroke */}
      <path
        d="M 2 6 Q 40 1.2 80 6 Q 120 10.8 160 5 Q 198 1.2 232 6"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Trailing accent spark dot */}
      <circle cx="242" cy="5.8" r="2.6" fill="currentColor" />
    </svg>
  );
}
