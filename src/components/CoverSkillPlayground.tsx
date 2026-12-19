"use client";

import React, { useState, useRef, useEffect } from "react";
import { Pause, Play } from "lucide-react";
import type { PortfolioData } from "@/data/portfolioData";
import {
  inferLabIllustration,
  resolveCoverSkillChips,
  resolveCoverSkillColor,
  resolveLabDescription,
  type LabIllustrationKind,
} from "@/lib/coverSkills";

/**
 * Hand-drawn, scientifically inspired animated SVG scenes for The Curious Lab.
 * Uses CSS variables:
 *   --clab-ink    (notebook pen ink / chalkboard chalk)
 *   --clab-accent (per-skill color accent)
 *   --clab-paper  (inner fill matching background)
 */
function LabIllustration({
  kind,
  compact = false,
}: {
  kind: LabIllustrationKind;
  compact?: boolean;
}) {
  const w = compact ? 64 : 78;
  const h = compact ? 44 : 52;

  switch (kind) {
    case "python":
      // Curious hand-drawn snake gently undulating & peeking toward its label
      return (
        <svg
          viewBox="0 0 92 56"
          width={w}
          height={h}
          className="clab-svg clab-svg-python overflow-visible"
          aria-hidden="true"
        >
          {/* Subtle coiled ground sketch */}
          <path
            d="M12 45 C26 48 64 47 78 44"
            fill="none"
            stroke="var(--clab-ink)"
            strokeOpacity="0.22"
            strokeWidth="1.2"
            strokeDasharray="2.5 3"
            strokeLinecap="round"
          />
          {/* Undulating snake body */}
          <path
            className="clab-py-body"
            d="M12 36 C20 22 30 42 42 29 C54 16 62 34 71 23"
            fill="none"
            stroke="var(--clab-accent)"
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <path
            className="clab-py-body"
            d="M12 36 C20 22 30 42 42 29 C54 16 62 34 71 23"
            fill="none"
            stroke="var(--clab-ink)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeDasharray="1 0"
          />
          {/* Tiny sketchbook scale dashes */}
          <path
            className="clab-py-body"
            d="M23 32 l2 2 M35 32 l2 -1 M48 25 l2 2 M59 27 l2 -1"
            fill="none"
            stroke="var(--clab-ink)"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
          {/* Animated head + eye + forked tongue */}
          <g className="clab-py-head" transform="translate(71, 22)">
            <ellipse
              cx="4"
              cy="-1"
              rx="8"
              ry="5.8"
              fill="var(--clab-accent)"
              stroke="var(--clab-ink)"
              strokeWidth="1.8"
            />
            <circle cx="5.5" cy="-2.2" r="1.5" fill="var(--clab-ink)" />
            <circle cx="6" cy="-2.7" r="0.55" fill="var(--clab-paper)" />
            {/* Tiny smile line */}
            <path d="M5 1.5 Q8 2.8 10 1" fill="none" stroke="var(--clab-ink)" strokeWidth="1.1" strokeLinecap="round" />
            {/* Flicking forked tongue */}
            <path
              className="clab-py-tongue"
              d="M11.5 -0.2 L17.5 0.5 L20 -1.8 M17.5 0.5 L20 2.5"
              fill="none"
              stroke="#F43F5E"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    case "sql":
      // Miniature database cylinder whose lid opens while data packets flow in
      return (
        <svg
          viewBox="0 0 92 56"
          width={w}
          height={h}
          className="clab-svg clab-svg-sql overflow-visible"
          aria-hidden="true"
        >
          {/* Floating query packets streaming downward into the open cylinder */}
          <g className="clab-sql-p1">
            <rect x="33" y="4" width="6" height="4.5" rx="1" fill="var(--clab-accent)" stroke="var(--clab-ink)" strokeWidth="1.2" />
          </g>
          <g className="clab-sql-p2">
            <rect x="44" y="2" width="5.5" height="4.5" rx="1" fill="var(--clab-paper)" stroke="var(--clab-accent)" strokeWidth="1.4" />
          </g>
          <g className="clab-sql-p3">
            <circle cx="55" cy="6" r="2.6" fill="var(--clab-accent)" stroke="var(--clab-ink)" strokeWidth="1.1" />
          </g>
          {/* Cylinder body */}
          <path
            d="M25 22 L25 43 C25 48 67 48 67 43 L67 22"
            fill="var(--clab-paper)"
            stroke="var(--clab-ink)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Table row lines */}
          <path
            d="M25 30 C25 35 67 35 67 30"
            fill="none"
            stroke="var(--clab-accent)"
            strokeWidth="1.7"
          />
          <path
            d="M25 37 C25 42 67 42 67 37"
            fill="none"
            stroke="var(--clab-ink)"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            strokeDasharray="3 2.5"
          />
          {/* Opening top ellipse lid */}
          <g className="clab-sql-lid">
            <ellipse
              cx="46"
              cy="22"
              rx="21"
              ry="6"
              fill="var(--clab-accent)"
              fillOpacity="0.32"
              stroke="var(--clab-ink)"
              strokeWidth="1.8"
            />
            <ellipse
              cx="46"
              cy="22"
              rx="14"
              ry="2.6"
              fill="none"
              stroke="var(--clab-accent)"
              strokeWidth="1.2"
              strokeDasharray="2 2"
            />
          </g>
        </svg>
      );

    case "ml":
      // 3-layer miniature neural network with sequentially pulsing signal paths
      return (
        <svg
          viewBox="0 0 92 56"
          width={w}
          height={h}
          className="clab-svg clab-svg-ml overflow-visible"
          aria-hidden="true"
        >
          {/* Synaptic connections */}
          <g stroke="var(--clab-ink)" strokeOpacity="0.35" strokeWidth="1.3">
            <line x1="20" y1="18" x2="46" y2="12" />
            <line x1="20" y1="18" x2="46" y2="28" />
            <line x1="20" y1="18" x2="46" y2="44" />
            <line x1="20" y1="38" x2="46" y2="12" />
            <line x1="20" y1="38" x2="46" y2="28" />
            <line x1="20" y1="38" x2="46" y2="44" />
            <line x1="46" y1="12" x2="73" y2="28" />
            <line x1="46" y1="28" x2="73" y2="28" />
            <line x1="46" y1="44" x2="73" y2="28" />
          </g>
          {/* Glowing active path */}
          <path
            className="clab-ml-pulse-line"
            d="M20 18 L46 28 L73 28"
            fill="none"
            stroke="var(--clab-accent)"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="clab-ml-pulse-line-2"
            d="M20 38 L46 12 L73 28"
            fill="none"
            stroke="var(--clab-accent)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Traveling signal dots */}
          <circle className="clab-ml-dot-1" cx="20" cy="18" r="2.6" fill="var(--clab-accent)" />
          <circle className="clab-ml-dot-2" cx="20" cy="38" r="2.4" fill="var(--clab-accent)" />
          {/* Input nodes */}
          <circle className="clab-ml-n1" cx="20" cy="18" r="5" fill="var(--clab-paper)" stroke="var(--clab-ink)" strokeWidth="1.8" />
          <circle className="clab-ml-n1b" cx="20" cy="38" r="5" fill="var(--clab-paper)" stroke="var(--clab-ink)" strokeWidth="1.8" />
          {/* Hidden layer nodes */}
          <circle className="clab-ml-n2" cx="46" cy="12" r="5" fill="var(--clab-paper)" stroke="var(--clab-ink)" strokeWidth="1.8" />
          <circle className="clab-ml-n2b" cx="46" cy="28" r="5.3" fill="var(--clab-paper)" stroke="var(--clab-ink)" strokeWidth="1.8" />
          <circle className="clab-ml-n2c" cx="46" cy="44" r="5" fill="var(--clab-paper)" stroke="var(--clab-ink)" strokeWidth="1.8" />
          {/* Output node */}
          <circle className="clab-ml-n3" cx="73" cy="28" r="6" fill="var(--clab-accent)" fillOpacity="0.28" stroke="var(--clab-ink)" strokeWidth="2" />
        </svg>
      );

    case "analytics":
      // Hand-drawn graph with an animated magnifying glass sweeping across peaks
      return (
        <svg
          viewBox="0 0 92 56"
          width={w}
          height={h}
          className="clab-svg clab-svg-analytics overflow-visible"
          aria-hidden="true"
        >
          {/* Sketchy axes */}
          <path
            d="M14 10 L14 45 L80 45"
            fill="none"
            stroke="var(--clab-ink)"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Subtle grid tick marks */}
          <path
            d="M14 33 L78 33 M14 21 L78 21"
            fill="none"
            stroke="var(--clab-ink)"
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="2 3"
          />
          {/* Trend curve */}
          <path
            className="clab-an-line"
            d="M18 39 L30 31 L42 35 L55 18 L66 24 L76 13"
            fill="none"
            stroke="var(--clab-accent)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Peak points */}
          <circle cx="30" cy="31" r="2.2" fill="var(--clab-paper)" stroke="var(--clab-ink)" strokeWidth="1.4" />
          <circle className="clab-an-peak" cx="55" cy="18" r="3" fill="var(--clab-accent)" stroke="var(--clab-ink)" strokeWidth="1.4" />
          <circle cx="76" cy="13" r="2.2" fill="var(--clab-paper)" stroke="var(--clab-ink)" strokeWidth="1.4" />
          {/* Sweeping magnifying glass */}
          <g className="clab-an-lens">
            <line x1="39" y1="31" x2="46" y2="39" stroke="var(--clab-ink)" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="33" cy="24" r="9" fill="var(--clab-accent)" fillOpacity="0.22" stroke="var(--clab-ink)" strokeWidth="2" />
            <path d="M28 20 Q30 17.5 34 18" fill="none" stroke="var(--clab-paper)" strokeWidth="1.4" strokeLinecap="round" />
          </g>
        </svg>
      );

    case "pandas":
      // Playful laboratory flask with rising bubbles & tiny data particles
      return (
        <svg
          viewBox="0 0 92 56"
          width={w}
          height={h}
          className="clab-svg clab-svg-pandas overflow-visible"
          aria-hidden="true"
        >
          {/* Rising bubbles & data particles above neck */}
          <circle className="clab-pd-b1" cx="42" cy="14" r="2.6" fill="var(--clab-accent)" fillOpacity="0.55" stroke="var(--clab-ink)" strokeWidth="1.1" />
          <circle className="clab-pd-b2" cx="49" cy="10" r="3.1" fill="var(--clab-paper)" stroke="var(--clab-accent)" strokeWidth="1.5" />
          <rect className="clab-pd-b3" x="45" y="16" width="4" height="4" rx="0.8" fill="var(--clab-accent)" stroke="var(--clab-ink)" strokeWidth="1" />
          {/* Flask liquid */}
          <path
            className="clab-pd-liquid"
            d="M35 32 L57 32 L63 42 C64 44.5 62.5 46 60 46 L32 46 C29.5 46 28 44.5 29 42 Z"
            fill="var(--clab-accent)"
            fillOpacity="0.34"
          />
          <path
            className="clab-pd-wave"
            d="M35 32 Q40.5 29 46 32 T57 32"
            fill="none"
            stroke="var(--clab-accent)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Flask glass outline */}
          <path
            d="M40 16 L40 24 L29 42 C28 44.5 29.5 46 32 46 L60 46 C62.5 46 64 44.5 63 42 L52 24 L52 16"
            fill="none"
            stroke="var(--clab-ink)"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Lip rim */}
          <line x1="37" y1="16" x2="55" y2="16" stroke="var(--clab-ink)" strokeWidth="2.1" strokeLinecap="round" />
          {/* Measurement ticks */}
          <path d="M35 36 L39 36 M33 40 L38 40" stroke="var(--clab-ink)" strokeWidth="1.3" strokeLinecap="round" strokeOpacity="0.6" />
        </svg>
      );

    case "numpy":
      // Floating numerical matrices that gently rearrange & multiply
      return (
        <svg
          viewBox="0 0 92 56"
          width={w}
          height={h}
          className="clab-svg clab-svg-numpy overflow-visible"
          aria-hidden="true"
        >
          {/* Left matrix bracket */}
          <g className="clab-np-left">
            <path d="M18 14 L13 14 L13 42 L18 42" fill="none" stroke="var(--clab-ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M35 14 L40 14 L40 42 L35 42" fill="none" stroke="var(--clab-ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <text x="20" y="25" fontSize="9.5" fontFamily="ui-monospace, monospace" fontWeight="800" fill="var(--clab-accent)">1</text>
            <text x="29" y="25" fontSize="9.5" fontFamily="ui-monospace, monospace" fontWeight="700" fill="var(--clab-ink)">0</text>
            <text x="20" y="38" fontSize="9.5" fontFamily="ui-monospace, monospace" fontWeight="700" fill="var(--clab-ink)">2</text>
            <text x="29" y="38" fontSize="9.5" fontFamily="ui-monospace, monospace" fontWeight="800" fill="var(--clab-accent)">3</text>
          </g>
          {/* Multiply operator spark */}
          <g className="clab-np-times">
            <path d="M44 25 L49 30 M49 25 L44 30" stroke="var(--clab-accent)" strokeWidth="2.1" strokeLinecap="round" />
          </g>
          {/* Right matrix bracket */}
          <g className="clab-np-right">
            <path d="M58 14 L53 14 L53 42 L58 42" fill="none" stroke="var(--clab-ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M75 14 L80 14 L80 42 L75 42" fill="none" stroke="var(--clab-ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <text x="60" y="25" fontSize="9.5" fontFamily="ui-monospace, monospace" fontWeight="700" fill="var(--clab-ink)">4</text>
            <text x="69" y="25" fontSize="9.5" fontFamily="ui-monospace, monospace" fontWeight="800" fill="var(--clab-accent)">1</text>
            <text x="60" y="38" fontSize="9.5" fontFamily="ui-monospace, monospace" fontWeight="800" fill="var(--clab-accent)">0</text>
            <text x="69" y="38" fontSize="9.5" fontFamily="ui-monospace, monospace" fontWeight="700" fill="var(--clab-ink)">5</text>
          </g>
        </svg>
      );

    case "sklearn":
      // Miniature decision tree that grows branches & highlights a prediction path
      return (
        <svg
          viewBox="0 0 92 56"
          width={w}
          height={h}
          className="clab-svg clab-svg-sklearn overflow-visible"
          aria-hidden="true"
        >
          {/* Secondary branches */}
          <path
            d="M46 14 L26 29 M26 29 L16 44 M26 29 L36 44 M66 29 L76 44"
            fill="none"
            stroke="var(--clab-ink)"
            strokeOpacity="0.4"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Active prediction path */}
          <path
            className="clab-sk-path"
            d="M46 14 L66 29 L56 44"
            fill="none"
            stroke="var(--clab-accent)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Root node */}
          <rect className="clab-sk-root" x="39" y="6" width="14" height="10" rx="3" fill="var(--clab-paper)" stroke="var(--clab-ink)" strokeWidth="1.8" />
          {/* Split nodes */}
          <circle cx="26" cy="29" r="4.5" fill="var(--clab-paper)" stroke="var(--clab-ink)" strokeWidth="1.6" />
          <circle className="clab-sk-mid" cx="66" cy="29" r="4.8" fill="var(--clab-paper)" stroke="var(--clab-ink)" strokeWidth="1.8" />
          {/* Leaf nodes */}
          <circle cx="16" cy="44" r="3.5" fill="var(--clab-paper)" stroke="var(--clab-ink)" strokeWidth="1.5" />
          <circle cx="36" cy="44" r="3.5" fill="var(--clab-paper)" stroke="var(--clab-ink)" strokeWidth="1.5" />
          <circle className="clab-sk-leaf" cx="56" cy="44" r="4.6" fill="var(--clab-accent)" stroke="var(--clab-ink)" strokeWidth="1.7" />
          <circle cx="76" cy="44" r="3.5" fill="var(--clab-paper)" stroke="var(--clab-ink)" strokeWidth="1.5" />
        </svg>
      );

    case "powerbi":
      // Hand-drawn bar charts that dynamically grow & bounce into position
      return (
        <svg
          viewBox="0 0 92 56"
          width={w}
          height={h}
          className="clab-svg clab-svg-powerbi overflow-visible"
          aria-hidden="true"
        >
          {/* Baseline */}
          <line x1="15" y1="45" x2="77" y2="45" stroke="var(--clab-ink)" strokeWidth="1.8" strokeLinecap="round" />
          {/* Bouncing bars */}
          <rect className="clab-bi-bar clab-bi-1" x="20" y="29" width="9" height="16" rx="2" fill="var(--clab-paper)" stroke="var(--clab-ink)" strokeWidth="1.7" />
          <rect className="clab-bi-bar clab-bi-2" x="34" y="20" width="9" height="25" rx="2" fill="var(--clab-accent)" fillOpacity="0.45" stroke="var(--clab-ink)" strokeWidth="1.7" />
          <rect className="clab-bi-bar clab-bi-3" x="48" y="25" width="9" height="20" rx="2" fill="var(--clab-paper)" stroke="var(--clab-ink)" strokeWidth="1.7" />
          <rect className="clab-bi-bar clab-bi-4" x="62" y="12" width="9" height="33" rx="2" fill="var(--clab-accent)" stroke="var(--clab-ink)" strokeWidth="1.8" />
          {/* Tiny highlight crown sparkle */}
          <path className="clab-bi-spark" d="M66.5 4 L67.6 7 L70.5 8 L67.6 9 L66.5 11.5 L65.4 9 L62.5 8 L65.4 7 Z" fill="var(--clab-accent)" />
        </svg>
      );

    case "atom":
    default:
      // Hand-drawn orbital atom specimen for custom skills added in Admin
      return (
        <svg
          viewBox="0 0 92 56"
          width={w}
          height={h}
          className="clab-svg clab-svg-atom overflow-visible"
          aria-hidden="true"
        >
          <g className="clab-at-orbits">
            <ellipse cx="46" cy="28" rx="24" ry="9" transform="rotate(-24 46 28)" fill="none" stroke="var(--clab-ink)" strokeOpacity="0.7" strokeWidth="1.6" />
            <ellipse cx="46" cy="28" rx="24" ry="9" transform="rotate(24 46 28)" fill="none" stroke="var(--clab-accent)" strokeWidth="1.7" />
          </g>
          <circle cx="46" cy="28" r="5" fill="var(--clab-accent)" stroke="var(--clab-ink)" strokeWidth="1.7" />
          <circle className="clab-at-e1" cx="27" cy="20" r="2.6" fill="var(--clab-paper)" stroke="var(--clab-ink)" strokeWidth="1.4" />
          <circle className="clab-at-e2" cx="65" cy="36" r="2.6" fill="var(--clab-accent)" stroke="var(--clab-ink)" strokeWidth="1.3" />
        </svg>
      );
  }
}

/** Renders an uploaded custom SVG / auto-transparent PNG/JPEG with thematic sketchbook styling */
function CustomLabIcon({
  url,
  label,
  styleMode,
  isDarkArt,
  isDarkTheme,
  accent,
  compact,
}: {
  url: string;
  label: string;
  styleMode: "thematic" | "original";
  isDarkArt?: boolean;
  isDarkTheme: boolean;
  accent: string;
  compact: boolean;
}) {
  const filter =
    styleMode === "original"
      ? isDarkTheme
        ? `drop-shadow(0 0 6px ${accent}66)`
        : "drop-shadow(1px 1.5px 0 rgba(23,23,23,0.18))"
      : isDarkTheme
        ? isDarkArt
          ? `brightness(0) invert(0.95) drop-shadow(0 0 7px ${accent})`
          : `contrast(1.06) saturate(1.1) drop-shadow(0 0 7px ${accent}bb)`
        : isDarkArt
          ? `contrast(1.08) drop-shadow(1.5px 1.5px 0 ${accent}80)`
          : `contrast(1.04) saturate(1.05) drop-shadow(1.5px 1.5px 0 ${accent}66)`;

  return (
    <div
      className={`clab-custom-icon-wrap flex items-center justify-center ${
        compact ? "w-[56px] h-[42px]" : "w-[74px] h-[50px]"
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={url}
        alt=""
        aria-hidden="true"
        draggable={false}
        loading="lazy"
        decoding="async"
        className="clab-custom-icon object-contain pointer-events-none select-none max-w-full max-h-full"
        style={{
          width: compact ? 36 : 44,
          height: compact ? 36 : 44,
          filter,
        }}
        data-label={label}
      />
    </div>
  );
}

/** Subtle hand-drawn sparkles shown when a visitor clicks/focuses a skill */
function LabSparkBurst() {
  return (
    <svg
      viewBox="0 0 92 56"
      className="clab-burst pointer-events-none absolute inset-0 w-full h-full overflow-visible"
      aria-hidden="true"
    >
      <path d="M12 10 L13.5 14 L17.5 15.5 L13.5 17 L12 21 L10.5 17 L6.5 15.5 L10.5 14 Z" fill="var(--clab-accent)" />
      <path d="M79 8 L80.2 11.2 L83.5 12.2 L80.2 13.2 L79 16.5 L77.8 13.2 L74.5 12.2 L77.8 11.2 Z" fill="var(--clab-accent)" />
      <circle cx="20" cy="42" r="2" fill="var(--clab-ink)" opacity="0.65" />
      <circle cx="74" cy="40" r="2.2" fill="var(--clab-accent)" />
    </svg>
  );
}

interface CoverSkillPlaygroundProps {
  personal?: PortfolioData["personal"];
  isDark?: boolean;
  compact?: boolean;
  isPreview?: boolean;
}

/**
 * The Curious Lab — An original, animated scientific sketchbook marquee where each
 * skill is brought to life through a bespoke hand-drawn illustration connected by
 * a continuous dotted pathway. Fully editable from the Admin Panel.
 */
export function CoverSkillPlayground({
  personal,
  isDark = false,
  compact = false,
}: CoverSkillPlaygroundProps) {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const [isOffscreen, setIsOffscreen] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Pause idle CSS animations when off-screen to preserve battery & GPU
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsOffscreen(!entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  if (personal?.showCoverSkills === false) {
    return null;
  }

  const chips = resolveCoverSkillChips(personal?.coverSkills);
  const labTitle = (personal?.coverLabTitle || "The Curious Lab").trim() || "The Curious Lab";
  // Ensure each half of the infinite loop is wider than even ultrawide monitors (2560px+)
  // so there is never an empty gap, snap, or blink when wrapping at -50%.
  const repeatPerHalf = Math.max(2, Math.ceil(16 / Math.max(1, chips.length)));
  const marqueeSeconds = Math.max(42, chips.length * repeatPerHalf * 4.5);

  const activateSkill = (key: string, e?: React.MouseEvent | React.FocusEvent) => {
    if (e && "stopPropagation" in e) e.stopPropagation();
    setActiveKey(key);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setActiveKey((cur) => (cur === key ? null : cur));
    }, 2800);
  };

  const renderSpecimenSet = (keyPrefix: string, duplicate: boolean) =>
    chips.map((chip, idx) => {
      const token = resolveCoverSkillColor(chip.color, idx, chip.label);
      const kind = inferLabIllustration(chip.label, chip.illustration);
      const description = resolveLabDescription(chip, kind);
      const accent = isDark ? token.inkDark : token.inkLight;
      const itemKey = `${keyPrefix}-${chip.id}`;
      const isActive = activeKey === itemKey;

      return (
        <div
          key={itemKey}
          role={duplicate ? undefined : "listitem"}
          aria-hidden={duplicate ? true : undefined}
          className="clab-item relative inline-flex flex-col items-center shrink-0"
          style={
            {
              ["--clab-accent" as string]: accent,
            } as React.CSSProperties
          }
        >
          {/* Floating handwritten tooltip on click/tap/focus */}
          {!duplicate && isActive && (
            <div
              role="tooltip"
              className="clab-tooltip pointer-events-none select-none absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-full z-30 max-w-[185px] px-2.5 py-1 rounded-lg bg-[var(--surface)] border border-[var(--border)] shadow-[2px_2px_0_var(--clab-accent)] text-center"
            >
              <p className="text-[10px] leading-snug font-medium text-[var(--foreground)] whitespace-normal" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
                {description}
              </p>
            </div>
          )}

          {/* Open hand-drawn interactive specimen button (no box / no pill container!) */}
          <button
            type="button"
            tabIndex={duplicate ? -1 : 0}
            aria-label={duplicate ? undefined : `${chip.label}: ${description}`}
            aria-pressed={duplicate ? undefined : isActive}
            onClick={(e) => activateSkill(itemKey, e)}
            onFocus={(e) => activateSkill(itemKey, e)}
            className={`clab-specimen group/spec relative flex flex-col items-center justify-end gap-0.5 bg-transparent border-0 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clab-accent)] rounded-xl transition-transform duration-200 ${
              compact ? "px-3 pt-1 pb-0.5" : "px-4 pt-1.5 pb-0.5"
            } ${isActive ? "clab-active scale-105" : "hover:-translate-y-0.5"}`}
          >
            {isActive && <LabSparkBurst />}

            {/* Animated miniature illustration (or uploaded custom SVG / transparent image) */}
            <div className="relative z-10 flex items-center justify-center">
              {chip.customIconUrl ? (
                <CustomLabIcon
                  url={chip.customIconUrl}
                  label={chip.label}
                  styleMode={chip.customIconStyle || "thematic"}
                  isDarkArt={chip.customIconIsDark}
                  isDarkTheme={isDark}
                  accent={accent}
                  compact={compact}
                />
              ) : (
                <LabIllustration kind={kind} compact={compact} />
              )}
            </div>

            {/* Tiny pathway node dot connecting illustration to the dotted line */}
            <span
              aria-hidden="true"
              className="relative z-10 w-1.5 h-1.5 rounded-full transition-transform duration-200 group-hover/spec:scale-125"
              style={{
                backgroundColor: accent,
                boxShadow: isDark ? `0 0 8px ${accent}` : "none",
              }}
            />

            {/* Readable notebook/chalkboard skill label */}
            <span
              className={`relative z-10 font-mono font-bold tracking-tight whitespace-nowrap leading-none mt-1 transition-colors duration-150 ${
                compact ? "text-[9.5px]" : "text-[10.5px]"
              } ${isActive ? "underline decoration-2 underline-offset-4" : ""}`}
              style={{
                color: isActive ? accent : "var(--clab-ink)",
                textDecorationColor: accent,
              }}
            >
              {chip.label}
            </span>
          </button>
        </div>
      );
    });

  return (
    <section
      ref={sectionRef}
      aria-label={labTitle}
      data-paused={isPausedByUser || isOffscreen ? "true" : "false"}
      data-theme={isDark ? "dark" : "light"}
      onClick={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
      className={`clab-root relative z-20 w-full shrink-0 overflow-hidden select-none ${
        compact ? "pb-2 pt-0.5" : "pb-2.5 sm:pb-3 pt-1"
      }`}
    >
      {/* Subtle right/left edge fade masks so scrolling artwork never clashes with Pause button */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-6 z-20"
        style={{
          background: "linear-gradient(to right, var(--background), transparent)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-12 z-20"
        style={{
          background: "linear-gradient(to left, var(--background) 45%, transparent)",
        }}
      />

      {/* Discreet corner Pause/Play toggle (solid surface so it never overlaps label text) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsPausedByUser((prev) => !prev);
        }}
        aria-pressed={isPausedByUser}
        aria-label={isPausedByUser ? `Resume ${labTitle} animation` : `Pause ${labTitle} animation`}
        title={isPausedByUser ? "Resume animation" : "Pause animation"}
        className="absolute bottom-2 right-2.5 z-30 inline-flex items-center justify-center w-6 h-6 rounded-full border border-[var(--border)]/35 bg-[var(--surface)]/95 shadow-xs backdrop-blur-sm text-[var(--foreground)]/80 hover:text-[var(--foreground)] hover:border-[var(--border)] transition-colors cursor-pointer opacity-90 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-indigo)]"
      >
        {isPausedByUser ? (
          <Play className="w-2.5 h-2.5 fill-current ml-0.5" aria-hidden="true" />
        ) : (
          <Pause className="w-2.5 h-2.5 fill-current" aria-hidden="true" />
        )}
      </button>

      {/* Continuous horizontal illustrated pathway */}
      <div
        className={`clab-viewport relative w-full ${
          isPausedByUser ? "overflow-x-auto touch-pan-x" : "overflow-hidden"
        } ${compact ? "pt-6" : "pt-8"}`}
      >
        {/* Continuous hand-drawn dotted pathway running across all illustrations */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 24"
          preserveAspectRatio="none"
          className={`clab-pathway pointer-events-none absolute left-0 right-0 w-full h-5 ${
            compact ? "bottom-[16px]" : "bottom-[18px]"
          }`}
        >
          <path
            d="M0 12 Q75 4 150 12 T300 12 T450 12 T600 12 T750 12 T900 12 T1050 12 T1200 12"
            fill="none"
            stroke="var(--clab-ink)"
            strokeOpacity={isDark ? "0.28" : "0.24"}
            strokeWidth="1.6"
            strokeDasharray="4 6"
            strokeLinecap="round"
          />
        </svg>

        <div
          className="clab-track flex items-end w-max"
          style={{
            animationDuration: `${marqueeSeconds}s`,
          }}
        >
          {/* Half A: Real semantic list (first copy only) + extra visual clones for ultrawide continuity */}
          <div
            className={`flex items-end shrink-0 ${compact ? "gap-3 pr-3" : "gap-5 pr-5"}`}
          >
            {Array.from({ length: repeatPerHalf }, (_, rep) => (
              <div
                key={`half-a-${rep}`}
                role={rep === 0 ? "list" : undefined}
                aria-label={rep === 0 ? `${labTitle} skills` : undefined}
                aria-hidden={rep > 0 ? true : undefined}
                className={`flex items-end shrink-0 ${compact ? "gap-3" : "gap-5"}`}
              >
                {renderSpecimenSet(`a-${rep}`, rep > 0)}
              </div>
            ))}
          </div>

          {/* Half B: Pixel-identical mirror half for seamless -50% infinite loop (hidden from screen readers) */}
          <div
            aria-hidden="true"
            className={`clab-dup flex items-end shrink-0 ${compact ? "gap-3 pr-3" : "gap-5 pr-5"}`}
          >
            {Array.from({ length: repeatPerHalf }, (_, rep) => (
              <div
                key={`half-b-${rep}`}
                className={`flex items-end shrink-0 ${compact ? "gap-3" : "gap-5"}`}
              >
                {renderSpecimenSet(`b-${rep}`, true)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
