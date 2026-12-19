"use client";

import React, { useState, useRef, useEffect } from "react";
import type { PortfolioData } from "@/data/portfolioData";
import { resolveCoverSkillChips, resolveCoverSkillColor } from "@/lib/coverSkills";

type PlayDoodleKind = "cat" | "bird" | "ghost" | "mushroom" | "yeti" | "kid";

const DOODLE_ROTATION: PlayDoodleKind[] = [
  "cat",
  "bird",
  "ghost",
  "mushroom",
  "yeti",
  "kid",
];

const REACTION_WORDS = ["yay!", "boop!", "nice!", "★", "zap!", "fun!", "cool!", "woah!"];
const CHIP_TILTS = [-2.4, 1.9, -1.3, 2.3, -1.9, 1.5, -2.1, 1.7];

/**
 * Hand-drawn mini sketchbook characters matching DoodleCrewCover's ink style.
 * Colorful pastel fills in Light Mode, crisp charcoal + white ink in Dark Mode.
 */
function MiniPlayDoodle({
  kind,
  isDark = false,
  compact = false,
}: {
  kind: PlayDoodleKind;
  isDark?: boolean;
  compact?: boolean;
}) {
  const stroke = isDark ? "#ffffff" : "#000000";
  const bodyFill = isDark ? "#18181b" : undefined;
  const size = compact ? 26 : 34;

  switch (kind) {
    case "cat":
      return (
        <svg viewBox="-26 -44 52 46" width={size} height={Math.round(size * 0.88)} aria-hidden="true">
          {/* Wiggling tail peeking on right */}
          <path
            className="csp-tail"
            d="M12 -4 C21 -6 24 -16 20 -24"
            fill="none"
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Ears */}
          <path d="M-16 -24 L-19 -39 L-5 -31 Z" fill={bodyFill ?? "#e9d5ff"} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M5 -31 L19 -39 L16 -24 Z" fill={bodyFill ?? "#e9d5ff"} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M-14 -26 L-16 -35 L-8 -30 Z" fill="#f472b6" opacity="0.7" />
          <path d="M8 -30 L16 -35 L14 -26 Z" fill="#f472b6" opacity="0.7" />
          {/* Head */}
          <ellipse cx="0" cy="-16" rx="18" ry="15" fill={bodyFill ?? "#fffdf8"} stroke={stroke} strokeWidth="2.2" />
          {/* Blush */}
          <circle cx="-10" cy="-12" r="3" fill="#f472b6" opacity="0.55" />
          <circle cx="10" cy="-12" r="3" fill="#f472b6" opacity="0.55" />
          {/* Happy eyes */}
          <circle cx="-6" cy="-18" r="2.3" fill={stroke} />
          <circle cx="6" cy="-18" r="2.3" fill={stroke} />
          <circle cx="-5.3" cy="-18.7" r="0.8" fill={isDark ? "#000" : "#fff"} />
          <circle cx="6.7" cy="-18.7" r="0.8" fill={isDark ? "#000" : "#fff"} />
          {/* Nose & smile */}
          <path d="M-2 -14 L2 -14 L0 -11.5 Z" fill="#f43f5e" />
          <path d="M-4 -10 Q0 -7 4 -10" fill="none" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          {/* Whiskers */}
          <path d="M-13 -13 L-22 -14 M-13 -10 L-22 -9 M13 -13 L22 -14 M13 -10 L22 -9" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" />
          {/* Little paws resting on chip edge */}
          <ellipse cx="-8" cy="-1" rx="4.5" ry="3.2" fill={bodyFill ?? "#fffdf8"} stroke={stroke} strokeWidth="2" />
          <ellipse cx="8" cy="-1" rx="4.5" ry="3.2" fill={bodyFill ?? "#fffdf8"} stroke={stroke} strokeWidth="2" />
        </svg>
      );

    case "bird":
      return (
        <svg viewBox="-26 -42 52 44" width={size} height={Math.round(size * 0.85)} aria-hidden="true">
          {/* Feet */}
          <path d="M-5 0 L-5 -5 M-9 0 L-1 0 M5 0 L5 -5 M1 0 L9 0" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          {/* Crest tuft */}
          <path d="M-4 -29 L2 -40 L8 -28 Z" fill="#fde047" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="2" cy="-40" r="2.6" fill="#f43f5e" stroke={stroke} strokeWidth="1.3" />
          {/* Tail */}
          <path d="M-14 -14 L-23 -19 L-20 -9 Z" fill={bodyFill ?? "#7dd3fc"} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
          {/* Body */}
          <ellipse cx="0" cy="-16" rx="15" ry="13.5" fill={bodyFill ?? "#bae6fd"} stroke={stroke} strokeWidth="2.2" />
          {/* Wing */}
          <path d="M-10 -16 C-2 -18 2 -11 -4 -8 C-9 -7 -13 -12 -10 -16 Z" fill={isDark ? "#27272a" : "#38bdf8"} stroke={stroke} strokeWidth="1.8" />
          {/* Beak */}
          <path d="M13 -19 L23 -16 L13 -12 Z" fill="#f59e0b" stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
          {/* Blush */}
          <circle cx="8" cy="-13" r="2.6" fill="#fb7185" opacity="0.6" />
          {/* Eyes */}
          <circle cx="4" cy="-19" r="2.5" fill={stroke} />
          <circle cx="10" cy="-19" r="2.2" fill={stroke} />
          <circle cx="4.6" cy="-19.8" r="0.8" fill={isDark ? "#000" : "#fff"} />
        </svg>
      );

    case "ghost":
      return (
        <svg viewBox="-24 -42 48 44" width={size} height={Math.round(size * 0.9)} aria-hidden="true">
          {/* Waving little arms */}
          <ellipse cx="-17" cy="-16" rx="4.5" ry="3.2" transform="rotate(-25 -17 -16)" fill={bodyFill ?? "#ffffff"} stroke={stroke} strokeWidth="2" />
          <ellipse cx="17" cy="-19" rx="4.5" ry="3.2" transform="rotate(30 17 -19)" fill={bodyFill ?? "#ffffff"} stroke={stroke} strokeWidth="2" />
          {/* Body */}
          <path
            d="M-15 -2 L-15 -22 C-15 -34 -8 -39 0 -39 C8 -39 15 -34 15 -22 L15 -2 C9 1 5 -3 0 0 C-5 -3 -9 1 -15 -2 Z"
            fill={bodyFill ?? "#ffffff"}
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Blush */}
          <circle cx="-8.5" cy="-18" r="2.7" fill="#f472b6" opacity="0.55" />
          <circle cx="8.5" cy="-18" r="2.7" fill="#f472b6" opacity="0.55" />
          {/* Eyes */}
          <circle cx="-5" cy="-23" r="2.6" fill={stroke} />
          <circle cx="5" cy="-23" r="2.6" fill={stroke} />
          <circle cx="-4.3" cy="-23.8" r="0.9" fill={isDark ? "#000" : "#fff"} />
          <circle cx="5.7" cy="-23.8" r="0.9" fill={isDark ? "#000" : "#fff"} />
          {/* Cute "o" mouth */}
          <ellipse cx="0" cy="-15.5" rx="2.8" ry="2.2" fill={stroke} />
        </svg>
      );

    case "mushroom":
      return (
        <svg viewBox="-24 -42 48 44" width={size} height={Math.round(size * 0.9)} aria-hidden="true">
          {/* Stem */}
          <path d="M-8 0 C-9 -8 -8 -14 -7 -18 L7 -18 C8 -14 9 -8 8 0 Z" fill={bodyFill ?? "#fef3c7"} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
          {/* Cap */}
          <path d="M-21 -18 C-22 -34 -10 -40 0 -40 C10 -40 22 -34 21 -18 C11 -14 -11 -14 -21 -18 Z" fill={isDark ? "#be123c" : "#fb7185"} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
          {/* Spots */}
          <circle cx="-9" cy="-27" r="3.6" fill="#ffffff" />
          <circle cx="5" cy="-32" r="3" fill="#ffffff" />
          <circle cx="12" cy="-23" r="2.5" fill="#ffffff" />
          {/* Blush & face */}
          <circle cx="-5" cy="-9" r="2" fill="#f472b6" opacity="0.6" />
          <circle cx="5" cy="-9" r="2" fill="#f472b6" opacity="0.6" />
          <circle cx="-3.5" cy="-12" r="1.6" fill={stroke} />
          <circle cx="3.5" cy="-12" r="1.6" fill={stroke} />
          <path d="M-2 -8.5 Q0 -6.5 2 -8.5" fill="none" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case "yeti":
      return (
        <svg viewBox="-26 -44 52 46" width={size} height={Math.round(size * 0.88)} aria-hidden="true">
          {/* Horns */}
          <path d="M-12 -31 L-18 -42 L-6 -35 Z" fill="#fde047" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
          <path d="M12 -31 L18 -42 L6 -35 Z" fill="#fde047" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
          {/* Fluffy body peeking */}
          <path d="M-17 0 C-20 -14 -18 -29 -10 -34 C-4 -38 4 -38 10 -34 C18 -29 20 -14 17 0 Z" fill={bodyFill ?? "#a7f3d0"} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
          {/* Blush */}
          <circle cx="-10" cy="-16" r="3" fill="#fb7185" opacity="0.55" />
          <circle cx="10" cy="-16" r="3" fill="#fb7185" opacity="0.55" />
          {/* Eyes */}
          <circle cx="-6" cy="-21" r="2.7" fill={stroke} />
          <circle cx="6" cy="-21" r="2.7" fill={stroke} />
          <circle cx="-5.3" cy="-21.8" r="0.9" fill={isDark ? "#000" : "#fff"} />
          <circle cx="6.7" cy="-21.8" r="0.9" fill={isDark ? "#000" : "#fff"} />
          {/* Grin + tiny fang */}
          <path d="M-7 -12 Q0 -7 7 -12" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <path d="M2 -10 L3.5 -6.5 L5 -10.5 Z" fill="#ffffff" stroke={stroke} strokeWidth="1" />
          {/* Little paws on edge */}
          <ellipse cx="-10" cy="-1" rx="4.5" ry="3" fill={bodyFill ?? "#a7f3d0"} stroke={stroke} strokeWidth="1.9" />
          <ellipse cx="10" cy="-1" rx="4.5" ry="3" fill={bodyFill ?? "#a7f3d0"} stroke={stroke} strokeWidth="1.9" />
        </svg>
      );

    case "kid":
    default:
      return (
        <svg viewBox="-24 -44 48 46" width={size} height={Math.round(size * 0.9)} aria-hidden="true">
          {/* Beanie */}
          <path d="M-13 -27 C-12 -40 12 -40 13 -27 Z" fill={isDark ? "#4f46e5" : "#fde047"} stroke={stroke} strokeWidth="2.1" strokeLinejoin="round" />
          <circle cx="0" cy="-39" r="3" fill="#f43f5e" stroke={stroke} strokeWidth="1.5" />
          {/* Brim */}
          <rect x="-15" y="-29" width="30" height="6" rx="3" fill={bodyFill ?? "#fffdf8"} stroke={stroke} strokeWidth="2" />
          {/* Head */}
          <circle cx="0" cy="-14" r="13.5" fill={bodyFill ?? "#fed7aa"} stroke={stroke} strokeWidth="2.2" />
          {/* Blush */}
          <circle cx="-7.5" cy="-11.5" r="2.5" fill="#fb7185" opacity="0.6" />
          <circle cx="7.5" cy="-11.5" r="2.5" fill="#fb7185" opacity="0.6" />
          {/* Eyes */}
          <circle cx="-4.5" cy="-15.5" r="2" fill={stroke} />
          <circle cx="4.5" cy="-15.5" r="2" fill={stroke} />
          {/* Big happy smile */}
          <path d="M-4.5 -9.5 Q0 -5.5 4.5 -9.5" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
          {/* Little hands resting */}
          <circle cx="-11" cy="-2" r="3.4" fill={bodyFill ?? "#fed7aa"} stroke={stroke} strokeWidth="1.8" />
          <circle cx="11" cy="-2" r="3.4" fill={bodyFill ?? "#fed7aa"} stroke={stroke} strokeWidth="1.8" />
        </svg>
      );
  }
}

/** Tiny playful spark floating between stickers */
function TinySpark({ index, isDark }: { index: number; isDark: boolean }) {
  const stroke = isDark ? "#ffffff" : "#000000";
  const kind = index % 3;
  if (kind === 0) {
    return (
      <svg viewBox="-10 -10 20 20" width="13" height="13" aria-hidden="true" className="csp-spark shrink-0 opacity-85">
        <path
          d="M0 -9 C1 -3 3 -1 9 0 C3 1 1 3 0 9 C-1 3 -3 1 -9 0 C-3 -1 -1 -3 0 -9 Z"
          fill={isDark ? "#fde047" : "#c084fc"}
          stroke={stroke}
          strokeWidth="1.2"
        />
      </svg>
    );
  }
  if (kind === 1) {
    return (
      <svg viewBox="-10 -10 20 20" width="13" height="13" aria-hidden="true" className="csp-spark shrink-0 opacity-85">
        <path
          d="M2 -9 L-6 1 L-1 1 L-3 9 L6 -2 L1 -2 Z"
          fill="#fbbf24"
          stroke={stroke}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="-10 -10 20 20" width="12" height="12" aria-hidden="true" className="csp-spark shrink-0 opacity-80">
      <path
        d="M0 7 C-4 4 -8 0.5 -8 -3 C-8 -6 -5 -8 -2.5 -6.5 C-1 -5.8 -0.5 -4.5 0 -3.5 C0.5 -4.5 1 -5.8 2.5 -6.5 C5 -8 8 -6 8 -3 C8 0.5 4 4 0 7 Z"
        fill={isDark ? "#fb7185" : "#f43f5e"}
        stroke={stroke}
        strokeWidth="1.1"
      />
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
 * Playful bottom-of-cover skill strip where hand-drawn doodles perch, peek,
 * bounce, and play with color-coded neo-brutalist skill chips.
 * Always displays at least 8 chips, supports unlimited chips via seamless marquee.
 */
export function CoverSkillPlayground({
  personal,
  isDark = false,
  compact = false,
  isPreview = false,
}: CoverSkillPlaygroundProps) {
  const [bouncingKey, setBouncingKey] = useState<string | null>(null);
  const [reaction, setReaction] = useState<{ key: string; word: string } | null>(null);
  const reactionCounterRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  if (personal?.showCoverSkills === false) {
    return null;
  }

  const chips = resolveCoverSkillChips(personal?.coverSkills);
  // Smooth duration proportional to chip count so unlimited chips stay relaxed
  const marqueeSeconds = Math.max(24, chips.length * 3.4);

  const handleChipPlay = (chipKey: string, e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    const word = REACTION_WORDS[reactionCounterRef.current % REACTION_WORDS.length];
    reactionCounterRef.current += 1;
    setBouncingKey(chipKey);
    setReaction({ key: chipKey, word });
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setBouncingKey(null);
      setReaction(null);
    }, 950);
  };

  const renderChipSet = (duplicate: boolean) =>
    chips.map((chip, idx) => {
      const token = resolveCoverSkillColor(chip.color, idx);
      const tilt = CHIP_TILTS[idx % CHIP_TILTS.length];
      // Assign doodles generously across the strip so characters feel alive everywhere
      const hasDoodle = duplicate ? idx % 2 === 0 : idx % 2 === 0 || idx === chips.length - 1;
      const doodleKind = DOODLE_ROTATION[(idx + (duplicate ? 2 : 0)) % DOODLE_ROTATION.length];
      const chipKey = `${duplicate ? "dup" : "main"}-${chip.id}`;
      const isBouncing = bouncingKey === chipKey;
      const activeWord = reaction?.key === chipKey ? reaction.word : null;
      const animClass =
        idx % 3 === 0 ? "csp-idle-bob" : idx % 3 === 1 ? "csp-idle-swing" : "csp-idle-peek";

      return (
        <div
          key={chipKey}
          role={duplicate ? undefined : "listitem"}
          className="inline-flex items-end shrink-0"
        >
          <div
            className={`relative inline-flex flex-col items-center shrink-0 ${
              compact ? "pt-6" : "pt-8"
            }`}
          >
            {/* Comic reaction bubble when tapped */}
            {activeWord && (
              <span
                aria-hidden="true"
                className="csp-pop-bubble pointer-events-none select-none absolute -top-1 left-1/2 -translate-x-1/2 z-30 px-2 py-0.5 rounded-full bg-yellow-300 text-black border-[1.5px] border-black font-mono text-[9px] font-black uppercase tracking-wider shadow-[1.5px_1.5px_0_#000] whitespace-nowrap"
              >
                {activeWord}
              </span>
            )}

            {/* Doodle playing on top of the chip */}
            {hasDoodle && (
              <div
                aria-hidden="true"
                className={`pointer-events-none select-none absolute left-1/2 -translate-x-1/2 z-10 transition-transform duration-200 ${
                  compact ? "top-[3px]" : "top-[4px]"
                } ${isBouncing ? "csp-doodle-jump" : animClass}`}
                style={{
                  animationDelay: `${(idx * 0.35).toFixed(2)}s`,
                }}
              >
                <MiniPlayDoodle kind={doodleKind} isDark={isDark} compact={compact} />
              </div>
            )}

            {/* Neo-brutalist playful sticker chip */}
            <button
              type="button"
              tabIndex={duplicate ? -1 : 0}
              onClick={(e) => handleChipPlay(chipKey, e)}
              aria-label={duplicate ? undefined : `${chip.label} — click to play with doodle`}
              className={`csp-chip relative z-20 inline-flex items-center gap-1.5 rounded-xl border-[1.5px] font-mono font-bold tracking-tight leading-none whitespace-nowrap cursor-pointer select-none transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:focus-visible:outline-amber-300 ${
                compact ? "px-2.5 py-1.5 text-[10px]" : "px-3 py-1.5 text-[11.5px]"
              } ${token.chipClass} ${isBouncing ? "csp-chip-hop" : ""}`}
              style={{
                ["--csp-tilt" as string]: `${tilt}deg`,
              }}
            >
              <span
                className={`rounded-full shrink-0 ${compact ? "w-1.5 h-1.5" : "w-2 h-2"} ${token.dotClass}`}
                aria-hidden="true"
              />
              <span>{chip.label}</span>
            </button>
          </div>

          {/* Floating mini doodle spark between chips */}
          <span
            aria-hidden="true"
            className={`inline-flex items-center justify-center shrink-0 ${
              compact ? "pt-6 ml-2" : "pt-8 ml-3"
            }`}
          >
            <TinySpark index={idx} isDark={isDark} />
          </span>
        </div>
      );
    });

  return (
    <section
      aria-label="Core technical skills playground"
      onClick={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
      className={`csp-root relative z-20 w-full shrink-0 overflow-hidden select-none ${
        compact ? "pb-2 pt-0.5" : "pb-2.5 sm:pb-3 pt-1"
      }`}
    >

      {/* Subtle sketchbook ground label pill (desktop only, super compact) */}
      {!compact && (
        <div
          aria-hidden="true"
          className="pointer-events-none flex items-center justify-center gap-2 mb-0.5 px-4"
        >
          <span className="h-[1px] w-10 border-t border-dashed border-black/25 dark:border-white/25" />
          <span className="font-mono text-[9px] font-black uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
            ✦ doodle toolkit · tap to play ✦
          </span>
          <span className="h-[1px] w-10 border-t border-dashed border-black/25 dark:border-white/25" />
        </div>
      )}

      {/* Seamless Marquee Viewport with Soft Edge Fade */}
      <div
        className={`csp-viewport relative w-full overflow-hidden ${
          isPreview ? "csp-in-preview" : ""
        }`}
      >
        <div
          className="csp-track flex items-end w-max"
          style={{
            animationDuration: `${marqueeSeconds}s`,
          }}
        >
          {/* Real semantic group */}
          <div
            role="list"
            aria-label="Technical skills"
            className={`flex items-end shrink-0 ${compact ? "gap-1.5 pr-1.5" : "gap-2.5 pr-2.5"}`}
          >
            {renderChipSet(false)}
          </div>

          {/* Seamless duplicate for infinite marquee (hidden from screen readers) */}
          <div
            aria-hidden="true"
            className={`csp-dup flex items-end shrink-0 ${compact ? "gap-1.5 pr-1.5" : "gap-2.5 pr-2.5"}`}
          >
            {renderChipSet(true)}
          </div>
        </div>
      </div>

      {/* Hand-drawn dashed ground line under the playful doodles & chips */}
      <div
        aria-hidden="true"
        className={`pointer-events-none mx-4 sm:mx-8 border-b-2 border-dashed ${
          isDark ? "border-white/20" : "border-black/20"
        }`}
      />
    </section>
  );
}

