"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { ThemeToggle } from "./ThemeToggle";
import { usePortfolio } from "@/context/PortfolioContext";
import { useTheme } from "./ThemeProvider";
import { buildPhotoFallbackChain, getPhotoFramingStyle } from "@/lib/photoFraming";
import { resolveRoleTrack } from "@/lib/roleTrack";
import { extractPhotoPalette, PhotoPalette, DEFAULT_PHOTO_PALETTE } from "@/lib/colorExtractor";
import type { PortfolioData } from "@/data/portfolioData";

export function MobileDoodleCover({
  previewData,
  previewDark,
  isPreview = false,
}: {
  previewData?: PortfolioData;
  previewDark?: boolean;
  isPreview?: boolean;
} = {}) {
  const { data: contextPortfolio, closeCover } = usePortfolio();
  const portfolio = previewData ?? contextPortfolio;
  const { theme } = useTheme();
  const isDark = previewDark !== undefined ? previewDark : theme === "dark";

  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchStartY, setTouchStartY] = useState<number | null>(null);
  const [hasMoved, setHasMoved] = useState<boolean>(false);
  const ignoreNextClickRef = useRef(false);

  // Tap Ripple Animation State
  interface RippleEffect {
    id: number;
    x: number;
    y: number;
  }
  const [ripples, setRipples] = useState<RippleEffect[]>([]);

  const triggerRipple = (clientX: number, clientY: number, currentTarget: HTMLElement) => {
    const rect = currentTarget.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const id = Date.now();
    setRipples((prev) => [...prev.slice(-2), { id, x, y }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 850);
  };

  const handleCoverClick = (e: React.MouseEvent<HTMLElement>) => {
    if (ignoreNextClickRef.current) {
      ignoreNextClickRef.current = false;
      return;
    }
    triggerRipple(e.clientX, e.clientY, e.currentTarget);
    if (!isPreview) {
      setTimeout(() => {
        closeCover();
      }, 220);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
    setTouchStartY(e.touches[0].clientY);
    setHasMoved(false);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX === null || touchStartY === null) return;
    const diffX = Math.abs(e.touches[0].clientX - touchStartX);
    const diffY = Math.abs(e.touches[0].clientY - touchStartY);
    if (diffX > 10 || diffY > 10) {
      setHasMoved(true);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartY === null || touchStartX === null) return;
    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    const diffX = Math.abs(endX - touchStartX);
    const diffY = Math.abs(endY - touchStartY);
    const swipedUp = touchStartY - endY > 45 && diffY > diffX;

    if ((!hasMoved && diffX < 10 && diffY < 10) || swipedUp) {
      triggerRipple(endX, endY, e.currentTarget);
      if (!isPreview) {
        setTimeout(() => {
          closeCover();
        }, 220);
      }
    }

    setTouchStartX(null);
    setTouchStartY(null);
    setHasMoved(false);
  };

  const showPhotoMode = portfolio?.personal?.showMobilePhoto !== false;

  // Resolve mobile photo source (Dedicated Phone Cover Photo with fallback)
  const photoCandidates = React.useMemo(
    () =>
      buildPhotoFallbackChain(
        portfolio?.personal?.mobilePhotoUrl,
        portfolio?.personal?.coverPhotoUrl
      ),
    [portfolio?.personal?.mobilePhotoUrl, portfolio?.personal?.coverPhotoUrl]
  );
  const [photoIdx, setPhotoIdx] = useState(0);

  useEffect(() => {
    setPhotoIdx(0);
  }, [photoCandidates]);

  const displayPhotoSrc = photoCandidates[photoIdx] || photoCandidates[photoCandidates.length - 1];
  const [photoPalette, setPhotoPalette] = useState<PhotoPalette>(DEFAULT_PHOTO_PALETTE);

  useEffect(() => {
    if (showPhotoMode && displayPhotoSrc) {
      extractPhotoPalette(displayPhotoSrc)
        .then((pal) => {
          if (pal) setPhotoPalette(pal);
        })
        .catch(() => {});
    }
  }, [showPhotoMode, displayPhotoSrc]);

  const nameString = portfolio?.personal?.name || "HARSH ARYAN";

  // Role & Workplace logic
  const rawRole = (
    portfolio?.personal?.role ||
    portfolio?.personal?.aboutCurrentWork ||
    "Data Research"
  ).trim();
  const workplace = (portfolio?.personal?.aboutWorkPlace || "IIT Madras").trim();

  const displayRole =
    workplace && rawRole.toLowerCase().includes(`@ ${workplace.toLowerCase()}`)
      ? rawRole.replace(new RegExp(`\\s*@\\s*${workplace}`, "i"), "").trim()
      : rawRole || "Data Research";

  const customRoleColor = portfolio?.personal?.coverRoleTrackColor;
  const track = resolveRoleTrack(
    rawRole,
    workplace,
    portfolio?.personal?.aboutRoleType,
    customRoleColor,
    portfolio?.personal?.aboutRoleStatusText,
    portfolio?.personal?.aboutRoleIcon,
    portfolio?.personal?.aboutRoleCardStyle
  );
  const trackLabel = portfolio?.personal?.mobileCenterTrackText || (track.label || "RESEARCH").replace(/\s+LAB$/i, "");

  // Auto-derived Photo Colors or Custom Admin Overrides
  const autoPhotoColors = portfolio?.personal?.mobileCoverAutoPhotoColors !== false;

  const ctaButtonBg =
    portfolio?.personal?.mobileCtaButtonBg || "#000000";

  const ctaButtonTextColor =
    portfolio?.personal?.mobileCtaButtonTextColor || "#ffffff";

  const ctaButtonShadowColor =
    portfolio?.personal?.mobileCtaButtonShadowColor ||
    (autoPhotoColors && photoPalette?.dominant) ||
    "#f59e0b";

  const clickHereBadgeBg =
    portfolio?.personal?.mobileClickHereBadgeBg ||
    (autoPhotoColors && (photoPalette?.accent || photoPalette?.dominant)) ||
    "#f59e0b";

  const clickHereBadgeTextColor =
    portfolio?.personal?.mobileClickHereBadgeTextColor || "#000000";

  return (
    <section
      onClick={handleCoverClick}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onWheel={
        isPreview
          ? undefined
          : (e) => {
              e.preventDefault();
              e.stopPropagation();
            }
      }
      className={`relative w-full ${
        isPreview ? "h-full" : "h-[100dvh] touch-none"
      } ${isPreview && isDark ? "dark" : ""} select-none bg-[#faf8f3] dark:bg-[#07080d] text-black dark:text-white flex flex-col justify-between overflow-hidden transition-colors duration-300`}
      aria-label="Harsh Aryan Comic Sketchbook Mobile Cover"
    >
      <style>{`
        .mobile-cover-grid {
          background-image: linear-gradient(to right, rgba(0, 0, 0, 0.055) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(0, 0, 0, 0.055) 1px, transparent 1px);
          background-size: 20px 20px;
        }
        .dark .mobile-cover-grid {
          background-image: linear-gradient(to right, rgba(255, 255, 255, 0.045) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255, 255, 255, 0.045) 1px, transparent 1px);
        }
      `}</style>

      {/* ── DUAL-MODE VISUAL BACKGROUND: FULL-BLEED PHOTO OR NO-PHOTO AURORA MESH ── */}
      {showPhotoMode ? (
        <>
          <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
            <motion.div
              className="relative w-full h-full"
              initial={{ scale: 1 }}
              animate={{
                scale: [1, 1.03, 1],
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
              style={{ transform: "translateZ(0)" }}
            >
              <Image
                key={displayPhotoSrc}
                src={displayPhotoSrc}
                alt={portfolio?.personal?.name || "Harsh Aryan"}
                fill
                priority
                unoptimized
                sizes="100vw"
                className="transition-transform duration-300 select-none"
                style={getPhotoFramingStyle(
                  portfolio?.personal?.mobilePhotoZoom ?? portfolio?.personal?.coverPhotoZoom,
                  portfolio?.personal?.mobilePhotoPositionX ?? portfolio?.personal?.coverPhotoPositionX,
                  portfolio?.personal?.mobilePhotoPositionY ?? portfolio?.personal?.coverPhotoPositionY
                )}
                onError={() => {
                  setPhotoIdx((idx) => (idx + 1 < photoCandidates.length ? idx + 1 : idx));
                }}
              />
            </motion.div>
          </div>

          {/* Subtle Graph Paper Texture & Top HUD Vignette */}
          <div className="absolute inset-0 mobile-cover-grid opacity-30 pointer-events-none z-[5]" />
          <div
            className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-black/35 via-black/10 to-transparent pointer-events-none z-[8]"
            aria-hidden="true"
          />

          {/* Smooth Progressive Bottom Frosted Blur & Adaptive Scrim (~30% Bottom Zone) */}
          <div
            className="absolute bottom-0 inset-x-0 h-[37%] pointer-events-none z-10 backdrop-blur-md"
            style={{
              WebkitMaskImage: "linear-gradient(to top, black 55%, rgba(0, 0, 0, 0.72) 78%, transparent 100%)",
              maskImage: "linear-gradient(to top, black 55%, rgba(0, 0, 0, 0.72) 78%, transparent 100%)",
            }}
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 inset-x-0 h-[30%] pointer-events-none z-10 backdrop-blur-xl bg-gradient-to-t from-[#faf8f3]/92 via-[#faf8f3]/68 to-transparent dark:from-[#07080d]/94 dark:via-[#07080d]/70 dark:to-transparent"
            style={{
              WebkitMaskImage: "linear-gradient(to top, black 62%, rgba(0, 0, 0, 0.8) 84%, transparent 100%)",
              maskImage: "linear-gradient(to top, black 62%, rgba(0, 0, 0, 0.8) 84%, transparent 100%)",
            }}
            aria-hidden="true"
          />
        </>
      ) : (
        <>
          {/* Mode B: No-Photo Liquid-Glass Aurora Orbs + Crisp Notebook Grid */}
          <div className="absolute inset-0 mobile-cover-grid opacity-75 pointer-events-none z-0" />
          <motion.div
            animate={{ x: [0, 24, -12, 0], y: [0, -18, 12, 0], scale: [1, 1.08, 0.96, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-16 -left-16 w-72 h-72 rounded-full bg-indigo-500/25 dark:bg-indigo-600/30 blur-3xl pointer-events-none z-[1]"
            aria-hidden="true"
          />
          <motion.div
            animate={{ x: [0, -20, 14, 0], y: [0, 20, -10, 0], scale: [1, 0.94, 1.08, 1] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[20%] -right-20 w-72 h-72 rounded-full bg-cyan-400/25 dark:bg-cyan-500/22 blur-3xl pointer-events-none z-[1]"
            aria-hidden="true"
          />
          <motion.div
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[28%] left-1/4 w-60 h-60 rounded-full bg-violet-500/18 dark:bg-fuchsia-500/16 blur-3xl pointer-events-none z-[1]"
            aria-hidden="true"
          />
        </>
      )}

      {/* ── EXPANDING GOLDEN SPARKLE TAP RIPPLE EFFECT ── */}
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          initial={{ scale: 0.1, opacity: 0.9 }}
          animate={{ scale: 4.5, opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute rounded-full border-2 border-amber-400 z-50"
          style={{
            left: r.x - 35,
            top: r.y - 35,
            width: 70,
            height: 70,
            boxShadow: "0 0 35px rgba(245, 158, 11, 0.8), inset 0 0 20px rgba(245, 158, 11, 0.4)",
          }}
        />
      ))}

      {/* ── 1. UPPER PORTRAIT VIEWPORT (~70% CLEAR AREA WITH TOP HUD & DOODLES) ── */}
      <div className="relative w-full flex-1 overflow-hidden z-20 pointer-events-none">
        {/* Top Safe-Area Floating HUD Bar */}
        {portfolio?.personal?.showMobileTopHud !== false && (
          <div
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
            onTouchEnd={(e) => e.stopPropagation()}
            className={`absolute top-0 inset-x-0 z-30 flex items-center justify-between gap-2 px-3 ${
              isPreview ? "pt-7" : "pt-2.5"
            } pointer-events-auto`}
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/85 dark:bg-stone-950/80 backdrop-blur-md border-[1.5px] border-black dark:border-white/40 shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_#fff] font-mono text-[9px] font-black text-stone-900 dark:text-stone-100 max-w-[68%] truncate">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 animate-pulse" />
              <span className="truncate">
                {portfolio?.personal?.mobileTopStatusText || "📍 Chennai · Open to AI/ML"}
              </span>
            </div>

            {isPreview ? (
              <span
                className={`inline-flex h-6 px-2 items-center justify-center rounded-full border-[1.5px] font-mono text-[8.5px] font-black tracking-wider shrink-0 ${
                  isDark
                    ? "border-white/70 bg-[#0c0d14] text-cyan-300 shadow-[1.5px_1.5px_0_#fff]"
                    : "border-black bg-amber-300 text-stone-950 shadow-[1.5px_1.5px_0_#000]"
                }`}
              >
                {isDark ? "☾ DARK" : "☀ LIGHT"}
              </span>
            ) : (
              <div className="scale-90 origin-right shrink-0">
                <ThemeToggle />
              </div>
            )}
          </div>
        )}

        {/* ── PLAYFUL COMIC DOODLE OVERLAYS ── */}

        {/* Top-Left: Paper Airplane Doodle with Looping Dashed Flight Trail */}
        <div className="absolute top-12 left-2.5 w-24 h-16 pointer-events-none z-20">
          <svg viewBox="0 0 110 70" fill="none" className="w-full h-full">
            <path
              d="M 6 52 C 16 62, 38 60, 42 40 C 46 18, 20 18, 26 34 C 32 48, 62 44, 82 22"
              stroke="#38bdf8"
              strokeWidth="2.2"
              strokeDasharray="4 4"
              strokeLinecap="round"
              fill="none"
            />
            <g transform="translate(82, 16) rotate(16)">
              <polygon points="0,0 22,8 5,12" fill="#ffffff" stroke="#000000" strokeWidth="1.6" strokeLinejoin="round" />
              <polygon points="22,8 0,18 5,12" fill="#e0f2fe" stroke="#000000" strokeWidth="1.6" strokeLinejoin="round" />
              <polygon points="5,12 11,20 12,13" fill="#93c5fd" stroke="#000000" strokeWidth="1.6" strokeLinejoin="round" />
              <line x1="5" y1="12" x2="22" y2="8" stroke="#000000" strokeWidth="1.2" />
            </g>
          </svg>
        </div>

        {/* Mid-Left: Tilted Pink Doodle Heart */}
        <div className="absolute top-[42%] left-5 w-5 h-5 pointer-events-none z-20 rotate-[-12deg]">
          <svg viewBox="0 0 24 24" fill="#f472b6" stroke="#000000" strokeWidth="1.8" strokeLinejoin="round" className="w-full h-full drop-shadow-xs">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>

        {/* Left Edge: Halftone Dotted Cluster */}
        <div className="absolute top-[33%] left-2.5 pointer-events-none z-15 opacity-70 grid grid-cols-3 gap-1.5">
          {Array.from({ length: 15 }).map((_, i) => (
            <span key={i} className="w-1 h-1 rounded-full bg-cyan-600/70 dark:bg-cyan-400/70" />
          ))}
        </div>

        {/* Right Shoulder: Cyan Zigzag Wave Doodle */}
        <div className="absolute top-[36%] right-5 w-12 h-6 pointer-events-none z-20">
          <svg viewBox="0 0 46 18" fill="none" className="w-full h-full">
            <path
              d="M 3 9 L 9 3 L 16 11 L 23 3 L 30 11 L 37 3 L 43 9"
              stroke="#06b6d4"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Scattered Colorful Mini Sparkles / Stars */}
        <span className="absolute top-[48%] right-8 pointer-events-none z-20 text-[#f97316] font-bold text-sm">✦</span>
        <span className="absolute top-[52%] right-14 pointer-events-none z-20 text-[#10b981] font-black text-xs">+</span>
        <span className="absolute top-[46%] left-14 pointer-events-none z-20 text-[#a855f7] font-black text-xs">×</span>

        {/* Architectural Camera Brackets */}
        <div
          className={`absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 pointer-events-none z-20 ${
            showPhotoMode ? "border-white/75" : "border-slate-900/35 dark:border-white/45"
          }`}
        />
        <div
          className={`absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 pointer-events-none z-20 ${
            showPhotoMode ? "border-white/75" : "border-slate-900/35 dark:border-white/45"
          }`}
        />

        {/* Mode B Centered Kinetic Editorial Showcase (when Cover Photo is OFF) */}
        {!showPhotoMode && (
          <div className="relative z-20 h-full w-full px-5 pt-12 pb-6 flex flex-col items-center justify-center text-center gap-3.5">
            {/* Floating HA Medallion + Edition Stamp */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col items-center gap-2.5"
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-16 h-16 rounded-2xl p-1.5 bg-white/80 dark:bg-white/10 backdrop-blur-xl border border-black/15 dark:border-white/25 shadow-[0_12px_30px_rgba(99,102,241,0.28)] flex items-center justify-center"
              >
                <img src="/icon.svg" alt="HA" className="w-12 h-12 object-contain" />
              </motion.div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/75 dark:bg-white/10 backdrop-blur-md border border-slate-900/20 dark:border-white/20 font-mono text-[9.5px] font-black uppercase tracking-[0.2em] text-indigo-700 dark:text-cyan-300 shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-cyan-400 animate-pulse" />
                <span>{portfolio?.personal?.mobileEditorialBadgeText || "EDITION // 2026"}</span>
              </span>
            </motion.div>

            {/* Kinetic Statement Typography */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="space-y-2 max-w-[320px]"
            >
              <h1 className="font-hero-heading text-[clamp(1.65rem,7.2vw,2.35rem)] font-black uppercase tracking-tight leading-[0.98] text-slate-950 dark:text-white">
                {portfolio?.personal?.mobileEditorialHeadline ||
                  portfolio?.personal?.mobileTagline ||
                  "TEACHING MACHINES TO LEARN"}
              </h1>
              <p className="font-mono text-[11px] font-bold leading-relaxed text-slate-600 dark:text-slate-300 px-2">
                {portfolio?.personal?.headline ||
                  "Building intelligent ML models, scientific systems & modern web software."}
              </p>
            </motion.div>

            {/* Orbiting Domain Micro-Pills */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="flex flex-wrap items-center justify-center gap-2 pt-1"
            >
              {(portfolio?.personal?.mobileFocusChips || "AI & ML, IIT Madras, Scientific Systems")
                .split(",")
                .map((chip) => chip.trim())
                .filter(Boolean)
                .slice(0, 3)
                .map((chip, idx) => (
                  <span
                    key={chip}
                    className={`px-3 py-1 rounded-full font-mono text-[10px] font-black uppercase tracking-wider border backdrop-blur-md shadow-xs ${
                      idx === 0
                        ? "bg-indigo-600 text-white border-indigo-700"
                        : idx === 1
                        ? "bg-white/85 dark:bg-white/10 text-slate-900 dark:text-white border-slate-900/20 dark:border-white/25"
                        : "bg-cyan-500/15 dark:bg-cyan-400/15 text-cyan-800 dark:text-cyan-300 border-cyan-500/35"
                    }`}
                  >
                    ✦ {chip}
                  </span>
                ))}
            </motion.div>
          </div>
        )}
      </div>

      {/* ── 2. BENTO DOSSIER CARD WITH EMBEDDED NAME ── */}
      <footer className="relative z-30 w-full px-3.5 pb-3.5 pt-1 shrink-0 flex flex-col items-center justify-end text-center overflow-visible gap-1.5">
        {/* ── BENTO ROLE CARD PINNED WITH JAPANESE WASHI TAPE ── */}
        <div className="relative w-full max-w-[340px]">
          {/* Signature Washi Tape (Realistic Semi-Transparent Striped / Solid Texture) */}
          {portfolio?.personal?.mobileWashiTapeStyle !== "none" && (
            <div
              className="w-20 h-3.5 border border-dashed border-black/35 shadow-xs mx-auto -mb-1.5 z-20 relative rounded-[2px] pointer-events-none transition-all backdrop-blur-[1px]"
              style={{
                transform: "rotate(-1.5deg)",
                backgroundColor: portfolio?.personal?.mobileWashiTapeColor || "#facc15",
                backgroundImage:
                  (portfolio?.personal?.mobileWashiTapeStyle || "striped") === "striped"
                    ? "repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.38) 0, rgba(255, 255, 255, 0.38) 6px, transparent 6px, transparent 12px)"
                    : (portfolio?.personal?.mobileWashiTapeStyle === "dots")
                    ? "radial-gradient(rgba(0, 0, 0, 0.22) 1.5px, transparent 1.5px)"
                    : undefined,
                backgroundSize:
                  portfolio?.personal?.mobileWashiTapeStyle === "dots" ? "6px 6px" : undefined,
              }}
              aria-hidden="true"
            />
          )}

          {/* Bento Card Body (Neo-Brutalist & Theme / Surface Adaptive) */}
          {(() => {
            const rawCardBg = (portfolio?.personal?.mobileCardBg || "#ffffff").trim();
            const isDefaultLightBg =
              rawCardBg.toLowerCase() === "#ffffff" || rawCardBg.toLowerCase() === "#fffaf5";
            const useDarkAdaptive =
              isDark && portfolio?.personal?.mobileDarkAdaptiveCard !== false && isDefaultLightBg;
            const resolvedBg = useDarkAdaptive
              ? "rgba(17, 19, 26, 0.84)"
              : isDefaultLightBg
              ? "rgba(255, 255, 255, 0.86)"
              : rawCardBg;
            const resolvedBorder =
              useDarkAdaptive && (!portfolio?.personal?.mobileCardBorder || portfolio.personal.mobileCardBorder === "#000000")
                ? "#52525b"
                : portfolio?.personal?.mobileCardBorder || (isDark ? "#52525b" : "#000000");
            const resolvedShadow =
              useDarkAdaptive && (!portfolio?.personal?.mobileCardShadowColor || portfolio.personal.mobileCardShadowColor === "#000000")
                ? "#ffffff"
                : portfolio?.personal?.mobileCardShadowColor || (isDark ? "#ffffff" : "#000000");
            const lowerBg = resolvedBg.toLowerCase();
            const isDarkCard =
              useDarkAdaptive ||
              lowerBg === "#09090b" ||
              lowerBg === "#0f172a" ||
              lowerBg === "#11131a" ||
              lowerBg === "#18181b" ||
              lowerBg === "#000000";

            return (
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  triggerRipple(e.clientX, e.clientY, e.currentTarget);
                  if (!isPreview) {
                    setTimeout(() => {
                      closeCover();
                    }, 220);
                  }
                }}
                className="relative w-full rounded-[20px] p-2.5 sm:p-3 border-[2px] backdrop-blur-xl flex flex-col gap-1.5 cursor-pointer select-none transition-all hover:scale-[1.01] active:scale-[0.99]"
                style={{
                  backgroundColor: resolvedBg,
                  borderColor: resolvedBorder,
                  boxShadow: `4px 4px 0 ${resolvedShadow}`,
                  color: isDarkCard ? "#f4f4f5" : "#18181b",
                }}
              >
            {/* Row 1: Header / Mandate row */}
            <div className="flex items-center justify-between w-full">
              {/* NOW Pill Badge */}
              <span
                className="inline-flex items-center gap-1 px-2 py-[1px] rounded-full border-[1.5px] border-black font-mono text-[8.5px] font-black uppercase tracking-wider shadow-[1.5px_1.5px_0_#000]"
                style={{
                  backgroundColor:
                    portfolio?.personal?.mobileNowBadgeBg || clickHereBadgeBg || "#f43f5e",
                  color: portfolio?.personal?.mobileNowBadgeTextColor || "#ffffff",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse opacity-90" />
                <span>{portfolio?.personal?.mobileNowBadgeText || "NOW"}</span>
              </span>

              {/* Center Track / Mandate Pill Badge */}
              {portfolio?.personal?.showMobileCenterTrackPill !== false && (
                <span
                  className="inline-flex items-center gap-1 px-2 py-[1px] rounded-full border-[1.5px] font-mono text-[8.5px] font-black uppercase tracking-wider transition-all select-none"
                  style={{
                    backgroundColor:
                      portfolio?.personal?.mobileCenterTrackBg ||
                      (isDark ? "#1e293b" : "#e0f2fe"),
                    borderColor:
                      portfolio?.personal?.mobileCenterTrackBorder ||
                      (isDark ? "#38bdf8" : "#0284c7"),
                    color:
                      portfolio?.personal?.mobileCenterTrackTextColor ||
                      (isDark ? "#38bdf8" : "#0369a1"),
                    boxShadow: `1.5px 1.5px 0 ${
                      portfolio?.personal?.mobileCenterTrackShadowColor ||
                      (isDark ? "#ffffff" : "#000000")
                    }`,
                  }}
                >
                  {(portfolio?.personal?.mobileCenterTrackIcon ?? "✦") && (
                    <span className="text-[10px] drop-shadow-xs">
                      {portfolio?.personal?.mobileCenterTrackIcon ?? "✦"}
                    </span>
                  )}
                  <span>
                    {portfolio?.personal?.mobileCenterTrackText || trackLabel || "INTERNSHIP · ACTIVE"}
                  </span>
                </span>
              )}
            </div>

            {/* Row 2: Profile Name & Compact Bio Subtitle inside Bento Card */}
            <div className="w-full text-center space-y-0.5 select-none">
              <motion.h2
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="font-hero-heading text-[clamp(1.1rem,4.6vw,1.4rem)] font-black uppercase tracking-tight leading-none"
                style={{
                  fontFamily: "'Amanojaku', 'Dela Gothic One', 'Syne', system-ui, sans-serif",
                  color: portfolio?.personal?.mobileNameColor || (isDarkCard ? "#ffffff" : "#000000"),
                  textShadow: isDarkCard
                    ? "1.5px 1.5px 0 #000000, -1.5px -1.5px 0 #000000, 1.5px -1.5px 0 #000000, -1.5px 1.5px 0 #000000, 2px 2px 0 rgba(99, 102, 241, 0.45)"
                    : "1.5px 1.5px 0 #ffffff, -1.5px -1.5px 0 #ffffff, 1.5px -1.5px 0 #ffffff, -1.5px 1.5px 0 #ffffff, 2px 2px 0 rgba(0, 0, 0, 0.14)",
                }}
              >
                {portfolio?.personal?.mobileCardName || nameString}
              </motion.h2>

              {portfolio?.personal?.showMobileSubtitle !== false && (
                <p className="font-mono text-[9px] leading-tight opacity-80 px-1 truncate">
                  {portfolio?.personal?.mobileSubtitle ||
                    portfolio?.personal?.headline ||
                    "Exploring Data Science, ML & Scientific Computing"}
                </p>
              )}
            </div>

            {/* Row 2: Role & Workplace Capsule Pills */}
            <div className="flex items-center justify-center gap-1.5 flex-wrap w-full">
              {/* Pill 1: Role Capsule */}
              <div
                className="flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono text-[9.5px] font-black border-[1.5px] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 select-none"
                style={{
                  backgroundColor: portfolio?.personal?.mobileRolePillBg || "#fef08a",
                  borderColor: portfolio?.personal?.mobileRolePillBorder || "#8b5cf6",
                  color: portfolio?.personal?.mobileRolePillTextColor || "#6d28d9",
                  boxShadow: `2px 2px 0 ${portfolio?.personal?.mobileRolePillBorder || "#8b5cf6"}`,
                }}
              >
                {(portfolio?.personal?.mobileRolePillIcon ?? "✦") && (
                  <span className="text-[9.5px]">
                    {portfolio?.personal?.mobileRolePillIcon ?? "✦"}
                  </span>
                )}
                <span>
                  {portfolio?.personal?.mobileRolePillText || displayRole || "Data Science Intern"}
                </span>
              </div>

              {/* Pill 2: Workplace Capsule */}
              <div
                className="flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono text-[9.5px] font-black border-[1.5px] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 select-none"
                style={{
                  backgroundColor: portfolio?.personal?.mobileWorkplacePillBg || "#bae6fd",
                  borderColor: portfolio?.personal?.mobileWorkplacePillBorder || "#8b5cf6",
                  color: portfolio?.personal?.mobileWorkplacePillTextColor || "#0369a1",
                  boxShadow: `2px 2px 0 ${
                    portfolio?.personal?.mobileWorkplacePillBorder || "#8b5cf6"
                  }`,
                }}
              >
                {(portfolio?.personal?.mobileWorkplacePillIcon ?? "✦") && (
                  <span className="text-[9.5px]">
                    {portfolio?.personal?.mobileWorkplacePillIcon ?? "✦"}
                  </span>
                )}
                <span>
                  {portfolio?.personal?.mobileWorkplacePillText ||
                    (workplace ? `@ ${workplace}` : "@ IIT Madras")}
                </span>
              </div>
            </div>

            {/* Optional Quick Stack Focus Chips */}
            {portfolio?.personal?.showMobileFocusChips !== false && (() => {
              const chips = (portfolio?.personal?.mobileFocusChips ?? "Python, PyTorch, Data Science, ML")
                .split(",")
                .map((c) => c.trim())
                .filter(Boolean)
                .slice(0, 4);
              if (chips.length === 0) return null;
              return (
                <div className="flex items-center justify-center gap-1 flex-wrap">
                  {chips.map((chip) => (
                    <span
                      key={chip}
                      className={`px-1.5 py-[1px] rounded border font-mono text-[8px] font-bold tracking-tight ${
                        isDarkCard
                          ? "border-white/25 bg-white/10 text-zinc-100"
                          : "border-black/15 bg-black/[0.04] text-stone-800"
                      }`}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              );
            })()}

            {/* Row 3: Circular Social Connect Buttons + Doodle Curved Arrow */}
            <div
              className={`flex items-center justify-between w-full pt-1 border-t border-dashed ${
                isDarkCard ? "border-white/20" : "border-stone-300"
              }`}
            >
              <div className="flex items-center gap-1.5">
                {/* GitHub */}
                <a
                  href={portfolio?.socialLinks?.github || "https://github.com/harsharyann"}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                  onTouchEnd={(e) => e.stopPropagation()}
                  aria-label="GitHub Profile"
                  title="GitHub"
                  className={`w-7 h-7 rounded-full border-[1.5px] border-black flex items-center justify-center transition-all cursor-pointer hover:-translate-y-0.5 hover:scale-105 active:scale-95 shadow-[1.5px_1.5px_0_#000] dark:shadow-[1.5px_1.5px_0_#fff] ${
                    portfolio?.personal?.mobileSocialButtonStyle === "dark"
                      ? "bg-stone-900 border-white text-white"
                      : portfolio?.personal?.mobileSocialButtonStyle === "white"
                      ? "bg-white dark:bg-stone-800 text-black dark:text-white"
                      : "bg-[#f1f5f9] dark:bg-stone-800 text-black dark:text-white hover:bg-indigo-100"
                  }`}
                >
                  <GithubIcon className="w-3 h-3" />
                </a>

                {/* LinkedIn */}
                <a
                  href={portfolio?.socialLinks?.linkedin || "https://linkedin.com"}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                  onTouchEnd={(e) => e.stopPropagation()}
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                  className={`w-7 h-7 rounded-full border-[1.5px] border-black flex items-center justify-center transition-all cursor-pointer hover:-translate-y-0.5 hover:scale-105 active:scale-95 shadow-[1.5px_1.5px_0_#000] dark:shadow-[1.5px_1.5px_0_#fff] ${
                    portfolio?.personal?.mobileSocialButtonStyle === "dark"
                      ? "bg-stone-900 border-white text-sky-400"
                      : portfolio?.personal?.mobileSocialButtonStyle === "white"
                      ? "bg-white dark:bg-stone-800 text-[#0284c7]"
                      : "bg-[#e0f2fe] dark:bg-sky-950/70 text-[#0284c7] dark:text-sky-300 hover:bg-sky-200"
                  }`}
                >
                  <LinkedinIcon className="w-3 h-3" />
                </a>

                {/* Email */}
                <a
                  href={`mailto:${portfolio?.personal?.email || "harsharyan@outlook.com"}`}
                  onClick={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                  onTouchEnd={(e) => e.stopPropagation()}
                  aria-label="Send Email"
                  title="Email"
                  className={`w-7 h-7 rounded-full border-[1.5px] border-black flex items-center justify-center transition-all cursor-pointer hover:-translate-y-0.5 hover:scale-105 active:scale-95 shadow-[1.5px_1.5px_0_#000] dark:shadow-[1.5px_1.5px_0_#fff] ${
                    portfolio?.personal?.mobileSocialButtonStyle === "dark"
                      ? "bg-stone-900 border-white text-rose-400"
                      : portfolio?.personal?.mobileSocialButtonStyle === "white"
                      ? "bg-white dark:bg-stone-800 text-rose-500"
                      : "bg-[#ffe4e6] dark:bg-rose-950/70 text-[#e11d48] dark:text-rose-300 hover:bg-rose-200"
                  }`}
                >
                  <Mail className="w-3 h-3" />
                </a>
              </div>

              {/* Doodle Curved Arrow & LET'S CONNECT text */}
              <div className="flex items-center gap-1.5 pr-1">
                <svg
                  width="34"
                  height="20"
                  viewBox="0 0 34 20"
                  fill="none"
                  className={`rotate-[-6deg] shrink-0 ${
                    isDarkCard ? "text-zinc-200" : "text-black"
                  }`}
                >
                  <path
                    d="M30 4 C 18 2, 7 7, 5 16"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M2 11 L 5 17 L 10 14"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div
                  className={`font-mono font-black text-[8.5px] uppercase tracking-wider leading-tight text-left ${
                    isDarkCard ? "text-zinc-200" : "text-stone-900"
                  }`}
                  style={(() => {
                    const noteColor = (portfolio?.personal?.mobileConnectNoteColor || "").trim().toLowerCase();
                    if (!noteColor) return undefined;
                    if (isDarkCard && (noteColor === "#000000" || noteColor === "#18181b" || noteColor === "#0f172a")) {
                      return { color: "#e4e4e7" };
                    }
                    return { color: portfolio?.personal?.mobileConnectNoteColor };
                  })()}
                >
                  <span>{portfolio?.personal?.mobileConnectNote || "LET'S CONNECT"}</span>
                </div>
              </div>
            </div>
              </div>
            );
          })()}
        </div>

        {/* ── 4. CTA AREA: "CLICK HERE ↓" BADGE & EXPLORE PORTFOLIO BUTTON ── */}
        <div className="w-full max-w-[340px] flex flex-col items-center mt-0.5">
          {/* Angled Signature Badge */}
          <div className="w-full flex justify-end pr-3 -mb-1.5 z-20 pointer-events-none">
            <span
              className="px-2 py-[1px] rounded-full border-[1.5px] border-black font-mono text-[8.5px] font-black uppercase tracking-wider shadow-[1.5px_1.5px_0_#000] rotate-[-2.5deg] flex items-center gap-1"
              style={{
                backgroundColor: clickHereBadgeBg,
                color: clickHereBadgeTextColor,
              }}
            >
              <span>{portfolio?.personal?.mobileClickHereBadgeText || "CLICK HERE ↓"}</span>
            </span>
          </div>

          {/* Main Capsule CTA Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              triggerRipple(e.clientX, e.clientY, e.currentTarget);
              if (!isPreview) {
                setTimeout(() => {
                  closeCover();
                }, 220);
              }
            }}
            className="group relative w-full px-3.5 py-2 rounded-full border-2 border-black dark:border-white active:translate-y-0.5 flex items-center justify-between cursor-pointer select-none transition-all"
            style={{
              backgroundColor: ctaButtonBg,
              color: ctaButtonTextColor,
              boxShadow: `3.5px 3.5px 0 ${ctaButtonShadowColor}`,
            }}
          >
            {/* Inner dashed stitched line */}
            <div className="absolute inset-[2.5px] rounded-full border border-dashed border-white/40 dark:border-black/40 pointer-events-none" />

            {/* Button Text */}
            <span
              className="font-mono text-[11px] font-black uppercase tracking-widest flex items-center gap-1.5 pl-1.5 z-10"
              style={{ color: ctaButtonTextColor }}
            >
              <span style={{ color: ctaButtonShadowColor }}>✦</span>
              <span>{portfolio?.personal?.mobileCtaButtonText || "EXPLORE PORTFOLIO"}</span>
            </span>

            {/* Right Arrow Circle */}
            <span
              className="w-6 h-6 rounded-full border-1.5 border-black flex items-center justify-center font-black text-xs shadow-xs z-10 group-hover:translate-x-0.5 transition-transform"
              style={{
                backgroundColor: ctaButtonShadowColor,
                color: "#000000",
              }}
            >
              →
            </span>
          </button>
        </div>
      </footer>
    </section>
  );
}
