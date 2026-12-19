"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Zap, Star, Send, FileText } from "lucide-react";
import { SocialPlatformIcon } from "./SocialIcons";
import { resolveVisibleSocialLinks } from "@/lib/socialLinks";
import { usePortfolio } from "@/context/PortfolioContext";
import { buildPhotoFallbackChain, getPhotoFramingStyle } from "@/lib/photoFraming";
import { CoverAffiliationBadge, CoverHeroName } from "./CoverIdentityBlocks";
import { CoverSkillPlayground } from "./CoverSkillPlayground";
import { resolveValidResumeUrl } from "@/lib/coverSkills";
import { extractPhotoPalette, getReadableInkOnHex, hexToRgba, PhotoPalette, DEFAULT_PHOTO_PALETTE } from "@/lib/colorExtractor";
import type { PortfolioData } from "@/data/portfolioData";

export function MobileDoodleCover({
  previewData,
  previewDark,
  isPreview = false,
}: {
  previewData?: PortfolioData;
  previewDark?: boolean;
  isPreview?: boolean;
  onTogglePreviewDark?: () => void;
} = {}) {
  const { data: contextPortfolio, closeCover, verifiedLocalResumeUrl } = usePortfolio();
  const portfolio = previewData ?? contextPortfolio;
  const sectionRef = useRef<HTMLElement | null>(null);

  // Mobile cover always follows the phone's OS/system theme automatically (unless Admin previewDark is passed)
  const [systemIsDark, setSystemIsDark] = useState<boolean>(false);

  useEffect(() => {
    if (isPreview || typeof window === "undefined") return;
    // Only force OS theme while the mobile cover is actually active (never clobber user's in-portfolio choice on refresh)
    const hash = window.location.hash;
    const isAlreadyInside =
      sessionStorage.getItem("socius_cover_dismissed") === "true" ||
      Boolean(hash && hash !== "#cover" && hash !== "#");
    if (isAlreadyInside) {
      queueMicrotask(() => {
        setSystemIsDark(document.documentElement.classList.contains("dark"));
      });
      return;
    }
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const syncToDeviceTheme = (dark: boolean) => {
      setSystemIsDark(dark);
      const root = document.documentElement;
      root.classList.toggle("dark", dark);
      root.classList.toggle("light", !dark);
      root.setAttribute("data-theme", dark ? "dark" : "light");
    };
    syncToDeviceTheme(mq.matches);
    const onChange = (e: MediaQueryListEvent) => syncToDeviceTheme(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [isPreview]);

  const isDark = previewDark !== undefined ? previewDark : systemIsDark;
  const validResumeUrl = React.useMemo(
    () => resolveValidResumeUrl(portfolio?.personal?.resumeUrl, verifiedLocalResumeUrl),
    [portfolio?.personal?.resumeUrl, verifiedLocalResumeUrl]
  );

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
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    closeCover();
    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 380);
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

  // Prevent wheel scrolling on mobile cover using a non-passive listener (avoids React passive listener warning)
  useEffect(() => {
    if (isPreview) return;
    const el = sectionRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [isPreview]);

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartY === null || touchStartX === null) return;
    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    const diffX = Math.abs(endX - touchStartX);
    const diffY = Math.abs(endY - touchStartY);
    const swipedUp = touchStartY - endY > 45 && diffY > diffX;

    if ((!hasMoved && diffX < 10 && diffY < 10) || swipedUp) {
      ignoreNextClickRef.current = true;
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
    if (!displayPhotoSrc) return;
    const cacheKey = `cover_palette_v1:${displayPhotoSrc}`;
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached) as PhotoPalette;
        if (parsed?.dominant && parsed?.secondary && parsed?.accent) {
          queueMicrotask(() => {
            if (alive) setPhotoPalette(parsed);
          });
        }
      }
    } catch {}
    extractPhotoPalette(displayPhotoSrc, DEFAULT_PHOTO_PALETTE).then((pal) => {
      if (alive && pal) {
        setPhotoPalette(pal);
        try {
          sessionStorage.setItem(cacheKey, JSON.stringify(pal));
        } catch {}
      }
    });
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
  const photoTag = (portfolio?.personal?.desktopPhotoTag || "").trim();
  const headline =
    portfolio?.personal?.desktopHeadline ||
    portfolio?.personal?.headline ||
    "Exploring Data Science, Machine Learning Foundations & Scientific Computing";

  const visibleSocials = resolveVisibleSocialLinks(
    portfolio?.socialLinks,
    portfolio?.personal?.email,
  );

  return (
    <section
      ref={sectionRef}
      onClick={handleCoverClick}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`relative w-full ${
        isPreview ? "h-full" : "h-[100dvh] touch-none"
      } ${
        isPreview
          ? isDark
            ? "dark dcf-preview-dark dcf-preview-dark-mobile"
            : "dcf-preview-light dcf-preview-light-mobile"
          : ""
      } select-none bg-[var(--background)] text-[var(--foreground)] flex flex-col justify-between overflow-hidden transition-colors duration-300`}
      style={
        {
          "--dcf-photo-primary": photoPalette.dominant,
          "--dcf-photo-primary-ink": getReadableInkOnHex(photoPalette.dominant),
          "--dcf-photo-secondary": photoPalette.secondary,
          "--dcf-photo-secondary-ink": getReadableInkOnHex(photoPalette.secondary),
          "--dcf-photo-accent": photoPalette.accent,
        } as React.CSSProperties
      }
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

        {/* 3. Frosted Liquid Glass Veil + Subtle Architectural Drafting Grid (CSS-driven, zero SSR flash) */}
        <div
          className={`absolute inset-0 backdrop-blur-2xl transition-colors duration-200 ${
            isPreview
              ? isDark
                ? "bg-[#0D0E15]/68"
                : "bg-[#FAF8F3]/60"
              : "bg-[#FAF8F3]/60 dark:bg-[#0D0E15]/68"
          }`}
        />
        <div className="dcf-mob-bg-grid absolute inset-0" />
        <div className="dcf-mob-bg-sheen absolute inset-0" />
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

      {/* ── 1. TOP BAR: LEFT-ALIGNED CANDY SOCIAL ICONS (Theme auto-follows phone settings) ── */}
      <header
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        onTouchEnd={(e) => e.stopPropagation()}
        className={`relative z-30 w-full flex items-center justify-start gap-2 px-4 ${
          isPreview ? "pt-4 pb-1" : "pt-4 pb-2"
        } shrink-0`}
      >
        <div className="flex flex-wrap items-center justify-start gap-2 max-w-full">
          {visibleSocials.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target={item.platform === "email" ? undefined : "_blank"}
              rel={item.platform === "email" ? undefined : "noopener noreferrer"}
              aria-label={item.label}
              title={item.label}
              className={`${
                isPreview ? "w-8 h-8" : "w-8 h-8 min-[380px]:w-9 min-[380px]:h-9"
              } rounded-full border-[1.5px] border-[var(--border)] flex items-center justify-center shadow-[2px_2px_0_var(--border)] active:translate-y-0.5 transition-all ${
                item.platform === "linkedin"
                  ? "bg-[#eff6ff] dark:bg-[#191B26] text-[#0a66c2] dark:text-[#06B6D4]"
                  : item.platform === "email"
                    ? "bg-[#fff1f2] dark:bg-[#191B26] text-rose-600 dark:text-[#F472B6]"
                    : "bg-[#FFFDFA] dark:bg-[#191B26] text-[#171717] dark:text-[#F5F5F4]"
              }`}
            >
              <SocialPlatformIcon platform={item.platform} className="w-3.5 h-3.5 min-[380px]:w-4 min-[380px]:h-4" />
            </a>
          ))}
        </div>
      </header>

      {/* ── 2. STUDIO PORTRAIT PHOTO PLAQUE (Full Hero Proportions on Phone + Liquid Glass Surface) ── */}
      <div className="relative z-20 flex-1 min-h-0 w-full flex items-center justify-center px-4 py-3">
        <div className="relative w-full max-w-[305px] h-full max-h-[365px] min-h-[140px] -rotate-[1deg] rounded-3xl bg-[var(--surface)]/92 backdrop-blur-xl border-2 border-[var(--border)] shadow-[6px_6px_0_var(--border),inset_0_1px_0_rgba(255,255,255,0.65)] dark:shadow-[6px_6px_0_var(--border),inset_0_1px_0_rgba(255,255,255,0.12)] p-2.5 flex flex-col gap-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-16 h-3.5 border border-dashed rounded-[2px] rotate-[1.2deg] z-20 transition-colors duration-500 backdrop-blur-[2px]"
            style={{
              backgroundColor: hexToRgba(photoPalette.dominant, isDark ? 0.52 : 0.62),
              borderColor: isDark ? "rgba(255,255,255,0.38)" : "rgba(23,23,23,0.3)",
            }}
          />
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
            <span className="font-signature text-2xl font-bold tracking-wide italic text-[var(--foreground)] leading-none rotate-[-1deg] truncate">
              {signature}
            </span>
            {Boolean(photoTag) && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#FDE047]/25 dark:bg-[#FDE047]/15 border border-[#854D0E]/30 dark:border-[#FDE047]/40 text-[var(--highlight-text)] font-mono font-black uppercase text-[10.5px] shrink-0">
                {photoTag}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ── 3. EYEBROW BADGE, CRISP NAME, SUBTITLE, ACTIONS & ENTER CTA ── */}
      <div className="relative z-20 w-full max-w-[390px] mx-auto px-4 pb-1 pt-1 flex flex-col items-center text-center space-y-2 shrink-0">
        {/* Sleek Editorial Eyebrow Affiliation Badge */}
        <CoverAffiliationBadge personal={portfolio?.personal} compact />

        {/* Configurable Display Name with Curved Hand-Drawn Underline */}
        <div className="pb-1.5">
          <CoverHeroName
            personal={portfolio?.personal}
            fallback={wordmark}
            isDark={isDark}
            compact
            align="center"
            adaptiveColor={photoPalette.dominant}
            adaptiveSecondaryColor={photoPalette.secondary}
          />
        </div>

        {/* Headline / Subtitle */}
        <p
          className="text-[12px] font-medium text-[var(--muted-foreground)] leading-snug max-w-[345px] line-clamp-2"
          style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
        >
          {headline}
        </p>

        {/* Action Buttons (Clear Hierarchy + Conditional View Résumé) */}
        <nav
          aria-label="Cover quick navigation"
          className="flex items-center justify-center gap-1.5 flex-wrap w-full pt-0.5"
          onClick={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          onTouchEnd={(e) => e.stopPropagation()}
        >
          {(() => {
            const secondaryBg = photoPalette.secondary;
            const secondaryInk = getReadableInkOnHex(secondaryBg, "#FFFFFF", "#171717");
            const shadowColor = isDark ? photoPalette.dominant : "#171717";
            return (
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  leaveToSection("projects");
                }}
                className="inline-flex items-center gap-1 h-8 px-2.5 rounded-full border-2 font-['Space_Grotesk'] text-[10.5px] min-[400px]:text-[11px] font-extrabold active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:focus-visible:outline-amber-300 transition-all duration-300 cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: secondaryBg,
                  color: secondaryInk,
                  borderColor: isDark && secondaryInk === "#FFFFFF" ? "rgba(255,255,255,0.65)" : "#171717",
                  boxShadow: `2.5px 2.5px 0 ${shadowColor}`,
                }}
              >
                <Zap className="w-3 h-3 fill-current shrink-0" aria-hidden="true" />
                <span>{portfolio?.personal?.desktopProjectsBtnText || "Explore Projects"}</span>
                <span className="text-[10px]" aria-hidden="true">↗</span>
              </a>
            );
          })()}

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              leaveToSection("about");
            }}
            className="inline-flex items-center gap-1 h-8 px-2.5 rounded-full border-[1.5px] border-black dark:border-white bg-[#fffdf8] dark:bg-stone-900 text-black dark:text-white font-['Space_Grotesk'] text-[10.5px] min-[400px]:text-[11px] font-bold shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_#fff] active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:focus-visible:outline-amber-300 transition-all cursor-pointer whitespace-nowrap"
          >
            <Star className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{portfolio?.personal?.desktopAboutBtnText || "About & Story"}</span>
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              leaveToSection("contact");
            }}
            className="inline-flex items-center gap-1 h-8 px-2.5 rounded-full border-[1.5px] border-black dark:border-white bg-[#fffdf8] dark:bg-stone-900 text-black dark:text-white font-['Space_Grotesk'] text-[10.5px] min-[400px]:text-[11px] font-bold shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_#fff] active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:focus-visible:outline-amber-300 transition-all cursor-pointer whitespace-nowrap"
          >
            <Send className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{portfolio?.personal?.desktopContactBtnText || "Contact Desk"}</span>
          </a>

          {validResumeUrl && (() => {
            const primaryBg = photoPalette.dominant;
            const primaryInk = getReadableInkOnHex(primaryBg, "#FFFFFF", "#171717");
            const shadowColor = isDark ? photoPalette.secondary : "#171717";
            return (
              <a
                href={validResumeUrl}
                target={validResumeUrl.startsWith("http") ? "_blank" : undefined}
                rel={validResumeUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                onClick={(e) => {
                  if (isPreview) e.preventDefault();
                }}
                aria-label="Open Resume"
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full border-2 font-['Space_Grotesk'] text-[11px] font-extrabold active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:focus-visible:outline-amber-300 transition-all duration-300 cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: primaryBg,
                  color: primaryInk,
                  borderColor: isDark && primaryInk === "#FFFFFF" ? "rgba(255,255,255,0.65)" : "#171717",
                  boxShadow: `2.5px 2.5px 0 ${shadowColor}`,
                }}
              >
                <FileText className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>Resume</span>
                <span
                  className="px-1.5 py-[1px] rounded-full font-mono text-[8px] font-black leading-none tracking-wider transition-colors duration-300"
                  style={{ backgroundColor: primaryInk, color: primaryBg }}
                  aria-hidden="true"
                >
                  CV
                </span>
              </a>
            );
          })()}
        </nav>

        {/* ── CRISP EDITORIAL NEO-BRUTALIST ENTER PORTFOLIO CTA ── */}
        <div className="pt-1.5 flex justify-center w-full">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              triggerRipple(e.clientX, e.clientY, e.currentTarget);
              leaveToSection();
            }}
            className="dcf-enter-cta-btn group cursor-pointer select-none"
            aria-label="Enter portfolio"
          >
            <span className="dcf-enter-cta-label">
              {portfolio?.personal?.desktopCtaTitle || "ENTER PORTFOLIO"}
            </span>
            <span className="dcf-enter-cta-icon" aria-hidden="true">
              <svg
                viewBox="0 0 16 16"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M8 2.5 L8 13 M3.5 8.5 L8 13 L12.5 8.5" />
              </svg>
            </span>
          </button>
        </div>
      </div>

      {/* ── 4. BOTTOM PLAYFUL DOODLE SKILL PLAYGROUND (Anchored at bottom of cover) ── */}
      <CoverSkillPlayground
        personal={portfolio?.personal}
        isDark={isDark}
        compact
        isPreview={isPreview}
      />
    </section>
  );
}
