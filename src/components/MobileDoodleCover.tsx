"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Lock, Zap, Star, Send } from "lucide-react";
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
  onTogglePreviewDark,
}: {
  previewData?: PortfolioData;
  previewDark?: boolean;
  isPreview?: boolean;
  onTogglePreviewDark?: () => void;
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

  const leaveToSection = (sectionId?: string) => {
    if (isPreview) return;
    closeCover();
    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 120);
    }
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
      }, 180);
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
        }, 180);
      }
    }

    setTouchStartX(null);
    setTouchStartY(null);
    setHasMoved(false);
  };

  // Shared Cover Photo synchronization (Single source of truth with Desktop Cover)
  const photoCandidates = React.useMemo(
    () =>
      buildPhotoFallbackChain(
        portfolio?.personal?.coverPhotoUrl || portfolio?.personal?.desktopPhotoUrl,
        portfolio?.personal?.mobilePhotoUrl || portfolio?.personal?.desktopPhotoUrl
      ),
    [
      portfolio?.personal?.coverPhotoUrl,
      portfolio?.personal?.desktopPhotoUrl,
      portfolio?.personal?.mobilePhotoUrl,
    ]
  );
  const [failedUrls, setFailedUrls] = useState<string[]>([]);

  const displayPhotoSrc =
    photoCandidates.find((src) => !failedUrls.includes(src)) ||
    photoCandidates[photoCandidates.length - 1];

  const [photoPalette, setPhotoPalette] = useState<PhotoPalette>(DEFAULT_PHOTO_PALETTE);

  useEffect(() => {
    let alive = true;
    if (displayPhotoSrc) {
      extractPhotoPalette(displayPhotoSrc, DEFAULT_PHOTO_PALETTE).then((pal) => {
        if (alive && pal) setPhotoPalette(pal);
      });
    }
    return () => {
      alive = false;
    };
  }, [displayPhotoSrc]);

  const wordmark = (
    portfolio?.personal?.desktopWordmark ||
    portfolio?.personal?.mobileCardName ||
    portfolio?.personal?.name ||
    "HARSH ARYAN"
  ).toUpperCase();

  const signature =
    portfolio?.personal?.desktopPhotoSignature ||
    portfolio?.personal?.name ||
    "Harsh Aryan";
  const photoTag = portfolio?.personal?.desktopPhotoTag || "AI & DS";
  const headline =
    portfolio?.personal?.desktopHeadline ||
    portfolio?.personal?.headline ||
    "Exploring Data Science, Machine Learning Foundations & Scientific Computing";

  // Same Role & Workplace Beacon logic as Desktop Cover
  const rawRole = (
    portfolio?.personal?.aboutCurrentWork ||
    portfolio?.personal?.role ||
    ""
  ).trim();
  const workplace = (portfolio?.personal?.aboutWorkPlace || "").trim();
  const displayRole =
    workplace && rawRole.toLowerCase().includes(`@ ${workplace.toLowerCase()}`)
      ? rawRole.replace(new RegExp(`\\s*@\\s*${workplace}`, "i"), "").trim()
      : rawRole;
  const customTrackColor = portfolio?.personal?.coverRoleTrackColor;
  const track = resolveRoleTrack(
    rawRole,
    workplace,
    portfolio?.personal?.aboutRoleType,
    customTrackColor,
    portfolio?.personal?.aboutRoleStatusText,
    portfolio?.personal?.aboutRoleIcon
  );
  const showRolePill =
    portfolio?.personal?.showDesktopCurrentRole !== false &&
    (Boolean(rawRole) || Boolean(workplace));

  const emailHref = portfolio?.personal?.email
    ? portfolio.personal.email.startsWith("mailto:")
      ? portfolio.personal.email
      : `mailto:${portfolio.personal.email}`
    : "mailto:harsharyan@outlook.com";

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
      } ${
        isPreview && isDark ? "dark" : ""
      } select-none bg-[#faf8f3] dark:bg-[#07080d] text-black dark:text-white flex flex-col justify-between overflow-hidden transition-colors duration-300`}
      aria-label="Harsh Aryan Portfolio Mobile Cover"
    >
      {/* ── ADAPTIVE LIQUID GLASSMORPHISM WALLPAPER BACKDROP (Light & Dark Adaptive) ── */}
      <div
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none"
        style={{ contain: "strict" }}
        aria-hidden="true"
      >
        {/* 1. Soft Blurred Wallpaper Wash matching current Cover Photo */}
        {displayPhotoSrc && (
          <Image
            src={displayPhotoSrc}
            alt=""
            fill
            unoptimized
            aria-hidden="true"
            className="object-cover scale-125 blur-[48px] saturate-150 opacity-[0.22] dark:opacity-[0.34] transition-opacity duration-700"
          />
        )}

        {/* 2. Drifting Adaptive Liquid Orbs powered by extracted Photo Palette */}
        <div
          className="liquid-orb liquid-orb-1 absolute -top-16 -left-16 w-72 h-72 rounded-full blur-[65px] opacity-35 dark:opacity-45 transform-gpu"
          style={{
            background: `radial-gradient(circle, ${photoPalette.dominant} 0%, transparent 70%)`,
          }}
        />
        <div
          className="liquid-orb liquid-orb-2 absolute top-[32%] -right-20 w-80 h-80 rounded-full blur-[70px] opacity-30 dark:opacity-40 transform-gpu"
          style={{
            background: `radial-gradient(circle, ${photoPalette.secondary} 0%, transparent 70%)`,
          }}
        />
        <div
          className="liquid-orb liquid-orb-3 absolute -bottom-16 left-[12%] w-72 h-72 rounded-full blur-[65px] opacity-28 dark:opacity-38 transform-gpu"
          style={{
            background: `radial-gradient(circle, ${photoPalette.accent} 0%, transparent 70%)`,
          }}
        />

        {/* 3. Frosted Liquid Glass Veil + Subtle Architectural Drafting Grid */}
        <div
          className={`absolute inset-0 backdrop-blur-2xl transition-colors duration-300 ${
            isDark ? "bg-[#07080d]/55" : "bg-[#faf8f3]/52"
          }`}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: isDark
              ? "linear-gradient(to right, rgba(147, 197, 253, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(147, 197, 253, 0.04) 1px, transparent 1px)"
              : "linear-gradient(to right, rgba(24, 24, 27, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(24, 24, 27, 0.035) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: isDark
              ? "linear-gradient(180deg, rgba(255, 255, 255, 0.06) 0%, transparent 32%, rgba(0, 0, 0, 0.25) 100%)"
              : "linear-gradient(180deg, rgba(255, 255, 255, 0.45) 0%, transparent 35%, rgba(245, 240, 230, 0.22) 100%)",
          }}
        />
      </div>

      {/* ── EXPANDING TAP RIPPLE EFFECT ── */}
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          initial={{ scale: 0.1, opacity: 0.85 }}
          animate={{ scale: 4.5, opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute rounded-full border-2 border-amber-400 z-50"
          style={{
            left: r.x - 35,
            top: r.y - 35,
            width: 70,
            height: 70,
            boxShadow:
              "0 0 32px rgba(245, 158, 11, 0.65), inset 0 0 18px rgba(245, 158, 11, 0.3)",
          }}
        />
      ))}

      {/* ── 1. TOP BAR: THEME TOGGLE & CANDY SOCIAL ICONS (Matches Desktop Header) ── */}
      <header
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        onTouchEnd={(e) => e.stopPropagation()}
        className={`relative z-30 w-full flex items-center justify-between gap-2 px-4 ${
          isPreview ? "pt-6" : "pt-3.5"
        } shrink-0`}
      >
        <div className="shrink-0">
          {isPreview ? (
            <button
              type="button"
              onClick={onTogglePreviewDark}
              className={`inline-flex h-8 w-[76px] items-center justify-center rounded-full border-2 font-mono text-[9.5px] font-black tracking-wider cursor-pointer ${
                isDark
                  ? "border-white/80 bg-[#0c0d14] text-cyan-300 shadow-[2px_2px_0_#fff]"
                  : "border-black bg-amber-300 text-stone-950 shadow-[2px_2px_0_#000]"
              }`}
            >
              {isDark ? "☾ DARK" : "☀ LIGHT"}
            </button>
          ) : (
            <ThemeToggle />
          )}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={portfolio?.socialLinks?.github || "https://github.com/harsharyann"}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            title="GitHub"
            className="w-9 h-9 rounded-full border-[1.5px] border-black dark:border-white/80 bg-[#fffdf8] dark:bg-stone-900 text-black dark:text-white flex items-center justify-center shadow-[2.5px_2.5px_0_#000] dark:shadow-[2.5px_2.5px_0_#fff] active:translate-y-0.5 transition-all"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          <a
            href={portfolio?.socialLinks?.linkedin || "https://linkedin.com"}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
            className="w-9 h-9 rounded-full border-[1.5px] border-black dark:border-white/80 bg-[#eff6ff] dark:bg-stone-900 text-[#0a66c2] dark:text-sky-400 flex items-center justify-center shadow-[2.5px_2.5px_0_#000] dark:shadow-[2.5px_2.5px_0_#fff] active:translate-y-0.5 transition-all"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>

          <a
            href={emailHref}
            aria-label="Send Email"
            title="Email"
            className="w-9 h-9 rounded-full border-[1.5px] border-black dark:border-white/80 bg-[#fff1f2] dark:bg-stone-900 text-rose-600 dark:text-rose-400 flex items-center justify-center shadow-[2.5px_2.5px_0_#000] dark:shadow-[2.5px_2.5px_0_#fff] active:translate-y-0.5 transition-all"
          >
            <Mail className="w-4 h-4" />
          </a>

          <a
            href="/admin"
            aria-label="Admin Control Center"
            title="Admin Control Center"
            className="w-9 h-9 rounded-full border-[1.5px] border-black dark:border-white/80 bg-[#fffdf8] dark:bg-stone-900 text-stone-700 dark:text-stone-300 flex items-center justify-center shadow-[2.5px_2.5px_0_#000] dark:shadow-[2.5px_2.5px_0_#fff] active:translate-y-0.5 transition-all"
          >
            <Lock className="w-4 h-4" />
          </a>
        </div>
      </header>

      {/* ── 2. STUDIO PORTRAIT PHOTO PLAQUE (Full Hero Proportions on Phone + Liquid Glass Surface) ── */}
      <div className="relative z-20 flex-1 min-h-0 w-full flex items-center justify-center px-5 py-3">
        <div className="w-full max-w-[305px] sm:max-w-[320px] h-full max-h-[385px] min-h-[210px] rounded-3xl bg-[#fffdfa]/82 dark:bg-[#13141b]/74 backdrop-blur-xl border-2 border-black dark:border-white shadow-[6px_6px_0_#000,inset_0_1px_0_rgba(255,255,255,0.65)] dark:shadow-[6px_6px_0_#fff,inset_0_1px_0_rgba(255,255,255,0.12)] p-3 flex flex-col gap-2.5">
          {/* Photo Inset Frame */}
          <div className="relative flex-1 min-h-0 w-full rounded-2xl overflow-hidden border-2 border-black/20 dark:border-white/20 bg-stone-200 dark:bg-stone-900 shadow-inner">
            {(portfolio?.personal?.coverPhotoZoom ?? portfolio?.personal?.desktopPhotoZoom ?? 1) < 1 && (
              <Image
                src={displayPhotoSrc}
                alt=""
                fill
                unoptimized
                aria-hidden="true"
                className="object-cover scale-115 blur-xl opacity-45 pointer-events-none select-none"
              />
            )}
            <Image
              key={displayPhotoSrc}
              src={displayPhotoSrc}
              alt={portfolio?.personal?.name || "Harsh Aryan"}
              fill
              priority
              unoptimized
              sizes="(max-width: 640px) 310px, 320px"
              className="transition-transform duration-300 select-none"
              style={getPhotoFramingStyle(
                portfolio?.personal?.coverPhotoZoom ?? portfolio?.personal?.desktopPhotoZoom,
                portfolio?.personal?.coverPhotoPositionX ?? portfolio?.personal?.desktopPhotoPositionX,
                portfolio?.personal?.coverPhotoPositionY ?? portfolio?.personal?.desktopPhotoPositionY
              )}
              onError={() => {
                setFailedUrls((prev) =>
                  prev.includes(displayPhotoSrc) ? prev : [...prev, displayPhotoSrc]
                );
              }}
            />

            {/* Architectural Camera Corner Brackets */}
            <div className="absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t-2 border-r-2 border-white/75 pointer-events-none" />
            <div className="absolute bottom-2.5 left-2.5 w-3.5 h-3.5 border-b-2 border-l-2 border-white/75 pointer-events-none" />
            <div className="absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b-2 border-r-2 border-white/75 pointer-events-none" />
          </div>

          {/* Lower Plaque inside Frame */}
          <div className="pt-2 border-t-2 border-dashed border-stone-300 dark:border-stone-700/80 flex items-center justify-between gap-2 shrink-0">
            <span className="font-signature text-2xl font-bold tracking-wide italic text-black dark:text-white leading-none rotate-[-1deg] truncate">
              {signature}
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-400 font-mono font-black uppercase text-[10.5px] shrink-0">
              {photoTag}
            </span>
          </div>
        </div>
      </div>

      {/* ── 3. TYPOGRAPHY, ACTIVE ROLE BEACON, ACTIONS & YELLOW ENTER CTA ── */}
      <div className="relative z-20 w-full max-w-[390px] mx-auto px-4 pb-5 pt-1 flex flex-col items-center text-center space-y-3 shrink-0">
        {/* Bold Name Heading */}
        <h1 className="font-hero-heading text-[clamp(1.95rem,8.4vw,2.55rem)] font-black uppercase tracking-tight text-black dark:text-white leading-none">
          {wordmark}
        </h1>

        {/* Active Role Beacon Pill (Same Neo-Brutalist Style as Laptop + Frosted Glass) */}
        {showRolePill && (
          <div
            className="inline-flex items-center flex-wrap justify-center gap-2 py-1.5 px-3 rounded-xl bg-[#fffdf6]/82 dark:bg-stone-900/75 backdrop-blur-lg border-2 border-black dark:border-white shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#fff]"
            style={customTrackColor ? { borderColor: customTrackColor } : undefined}
          >
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2.5 w-2.5">
                <span
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full ${
                    customTrackColor ? "" : track.beaconRing
                  } opacity-75`}
                  style={customTrackColor ? { backgroundColor: customTrackColor } : undefined}
                />
                <span
                  className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                    customTrackColor ? "" : track.beaconCore
                  }`}
                  style={customTrackColor ? { backgroundColor: customTrackColor } : undefined}
                />
              </span>
              <span
                className={`font-mono text-[10px] font-black uppercase tracking-wider ${
                  customTrackColor ? "" : track.labelColor
                } flex items-center gap-1`}
                style={customTrackColor ? { color: customTrackColor } : undefined}
              >
                {track.icon}
                <span>{track.label}</span>
              </span>
            </div>

            {Boolean(displayRole) && (
              <span className="text-xs font-black uppercase tracking-tight text-black dark:text-white font-['Space_Grotesk'] pl-2 border-l border-stone-300 dark:border-stone-700 leading-none">
                {displayRole}
              </span>
            )}

            {Boolean(workplace) && (
              <div
                className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md ${
                  customTrackColor
                    ? "text-stone-900 dark:text-stone-100"
                    : track.workplaceBadgeBg
                } font-mono text-[10.5px] font-black uppercase tracking-wider`}
                style={
                  customTrackColor
                    ? {
                        backgroundColor: `${customTrackColor}22`,
                        border: `1px solid ${customTrackColor}60`,
                      }
                    : undefined
                }
              >
                <span
                  className={`${customTrackColor ? "" : track.workplaceAtColor} font-sans font-bold text-xs`}
                  style={customTrackColor ? { color: customTrackColor } : undefined}
                >
                  @
                </span>
                <span>{workplace}</span>
              </div>
            )}
          </div>
        )}

        {/* Headline / Subtitle */}
        <p className="text-xs font-mono text-stone-700 dark:text-stone-300 leading-snug max-w-[350px] line-clamp-2">
          {headline}
        </p>

        {/* 3 Action Buttons (Balanced Single-Row Fit on Phones) */}
        <div
          className="flex items-center justify-center gap-1.5 flex-wrap sm:flex-nowrap w-full pt-0.5"
          onClick={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          onTouchEnd={(e) => e.stopPropagation()}
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              leaveToSection("projects");
            }}
            className="inline-flex items-center gap-1 h-8 px-2.5 rounded-full border-[1.5px] border-black dark:border-white bg-black dark:bg-white text-white dark:text-black font-['Space_Grotesk'] text-[10.5px] min-[400px]:text-[11px] font-extrabold shadow-[2.5px_2.5px_0_#555] dark:shadow-[2.5px_2.5px_0_#6366f1] active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
          >
            <Zap className="w-3 h-3 fill-current shrink-0" />
            <span>{portfolio?.personal?.desktopProjectsBtnText || "Explore Projects"}</span>
            <span className="text-[10px]">↗</span>
          </a>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              leaveToSection("about");
            }}
            className="inline-flex items-center gap-1 h-8 px-2.5 rounded-full border-[1.5px] border-black dark:border-white bg-white dark:bg-stone-900 text-black dark:text-white font-['Space_Grotesk'] text-[10.5px] min-[400px]:text-[11px] font-extrabold shadow-[2.5px_2.5px_0_#000] dark:shadow-[2.5px_2.5px_0_#fff] active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
          >
            <Star className="w-3 h-3 shrink-0" />
            <span>{portfolio?.personal?.desktopAboutBtnText || "About & Story"}</span>
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              leaveToSection("contact");
            }}
            className="inline-flex items-center gap-1 h-8 px-2.5 rounded-full border-[1.5px] border-black dark:border-white bg-white dark:bg-stone-900 text-black dark:text-white font-['Space_Grotesk'] text-[10.5px] min-[400px]:text-[11px] font-extrabold shadow-[2.5px_2.5px_0_#000] dark:shadow-[2.5px_2.5px_0_#fff] active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
          >
            <Send className="w-3 h-3 shrink-0" />
            <span>{portfolio?.personal?.desktopContactBtnText || "Contact Desk"}</span>
          </a>
        </div>

        {/* ── YELLOW NEO-BRUTALIST ENTER PORTFOLIO CTA (Exact Laptop Sibling) ── */}
        <div className="relative w-full max-w-[355px] pt-2.5">
          {/* Floating Comic "CLICK HERE 👇" Speech Bubble */}
          <div className="absolute -top-0.5 right-4 z-20 pointer-events-none select-none">
            <div className="px-2.5 py-0.5 bg-yellow-300 text-black border-[1.5px] border-black rounded-full font-mono text-[9px] font-black uppercase tracking-wider shadow-[2px_2px_0_#000] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping shrink-0" />
              <span>{portfolio?.personal?.desktopClickHereText || "CLICK HERE"}</span>
              <span className="text-[10.5px] leading-none">👇</span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              triggerRipple(e.clientX, e.clientY, e.currentTarget);
              leaveToSection();
            }}
            className="w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-[#fde047] hover:bg-[#facc15] text-black border-2 border-black shadow-[4.5px_4.5px_0_#000] dark:shadow-[4.5px_4.5px_0_#fff] active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-[1.5px_1.5px_0_#000] cursor-pointer select-none transition-all"
            aria-label="Click here to enter portfolio"
          >
            <div className="w-7 h-7 rounded-full bg-black text-amber-300 flex items-center justify-center shrink-0">
              <span className="text-xs font-black">✦</span>
            </div>

            <div className="flex flex-col text-left leading-tight flex-1 min-w-0">
              <span className="font-['Space_Grotesk'] text-[13px] font-black uppercase tracking-wider text-black flex items-center gap-1 truncate">
                <span>{portfolio?.personal?.desktopCtaTitle || "ENTER PORTFOLIO"}</span>
                <span className="text-amber-800">✦</span>
              </span>
              <span className="font-mono text-[9.5px] text-stone-800 font-bold tracking-tight truncate">
                {portfolio?.personal?.desktopCtaSubtitle || "Tap to explore projects & story"}
              </span>
            </div>

            <div className="w-7 h-7 rounded-lg bg-black text-white flex items-center justify-center shrink-0">
              <svg
                viewBox="0 0 16 16"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M8 2 L8 13 M3 8 L8 13 L13 8" />
              </svg>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
