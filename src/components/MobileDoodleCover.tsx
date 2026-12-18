"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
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

  // Resolve mobile photo source (Dedicated Phone Cover Photo with fallback)
  const photoCandidates = React.useMemo(
    () =>
      buildPhotoFallbackChain(
        portfolio?.personal?.mobilePhotoUrl,
        portfolio?.personal?.coverPhotoUrl
      ),
    [portfolio?.personal?.mobilePhotoUrl, portfolio?.personal?.coverPhotoUrl]
  );
  const [failedUrls, setFailedUrls] = useState<string[]>([]);

  const displayPhotoSrc =
    photoCandidates.find((src) => !failedUrls.includes(src)) ||
    photoCandidates[photoCandidates.length - 1];
  const [photoPalette, setPhotoPalette] = useState<PhotoPalette>(DEFAULT_PHOTO_PALETTE);

  useEffect(() => {
    if (displayPhotoSrc) {
      extractPhotoPalette(displayPhotoSrc)
        .then((pal) => {
          if (pal) setPhotoPalette(pal);
        })
        .catch(() => {});
    }
  }, [displayPhotoSrc]);

  const nameString =
    portfolio?.personal?.mobileCardName || portfolio?.personal?.name || "HARSH ARYAN";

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
  const trackLabel =
    portfolio?.personal?.mobileCenterTrackText ||
    (track.label || "RESEARCH").replace(/\s+LAB$/i, "");

  const roleText =
    portfolio?.personal?.mobileRolePillText || displayRole || "Data Science";
  const rawWorkplaceText =
    portfolio?.personal?.mobileWorkplacePillText ||
    (workplace ? `@ ${workplace}` : "@ IIT Madras");
  const workplaceText = rawWorkplaceText.startsWith("@")
    ? rawWorkplaceText
    : `@ ${rawWorkplaceText}`;

  const chips = React.useMemo(() => {
    if (portfolio?.personal?.showMobileFocusChips === false) return [];
    return (portfolio?.personal?.mobileFocusChips ?? "Python, PyTorch, Data Science, ML")
      .split(",")
      .map((c) => c.trim())
      .filter(Boolean)
      .slice(0, 4);
  }, [portfolio?.personal?.showMobileFocusChips, portfolio?.personal?.mobileFocusChips]);

  const accentGlow = photoPalette?.dominant || "#f59e0b";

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
      } select-none bg-[#faf8f3] dark:bg-[#08090f] text-stone-950 dark:text-white flex flex-col justify-between overflow-hidden transition-colors duration-300`}
      aria-label="Harsh Aryan Portfolio Mobile Cover"
    >
      <style>{`
        .mobile-cover-grid {
          background-image:
            linear-gradient(to right, rgba(0, 0, 0, 0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 0, 0, 0.045) 1px, transparent 1px);
          background-size: 22px 22px;
        }
        .dark .mobile-cover-grid {
          background-image:
            linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
        }
      `}</style>

      {/* ── ARCHITECTURAL GRID & AMBIENT RADIAL GLOW ── */}
      <div className="absolute inset-0 mobile-cover-grid pointer-events-none z-0" aria-hidden="true" />
      <div
        className="absolute -top-20 left-1/2 -translate-x-1/2 w-[125%] h-72 rounded-full blur-3xl opacity-20 dark:opacity-25 pointer-events-none z-0"
        style={{
          background: `radial-gradient(circle, ${accentGlow} 0%, transparent 70%)`,
        }}
        aria-hidden="true"
      />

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

      {/* ── 1. TOP SAFE-AREA FLOATING STATUS & THEME BAR ── */}
      {portfolio?.personal?.showMobileTopHud !== false && (
        <header
          onClick={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          onTouchEnd={(e) => e.stopPropagation()}
          className={`relative z-30 w-full flex items-center justify-between gap-2 px-4 ${
            isPreview ? "pt-6" : "pt-3.5"
          } shrink-0`}
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 dark:bg-white/[0.06] backdrop-blur-md border border-black/10 dark:border-white/15 shadow-xs font-mono text-[10px] font-semibold text-stone-700 dark:text-stone-200 max-w-[68%] truncate">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 animate-pulse" />
            <span className="truncate">
              {portfolio?.personal?.mobileTopStatusText || "Chennai · Open to AI/ML"}
            </span>
          </div>

          {isPreview ? (
            <span
              className={`inline-flex h-6 px-2.5 items-center justify-center rounded-full border font-mono text-[9px] font-bold tracking-wider shrink-0 ${
                isDark
                  ? "border-white/20 bg-white/10 text-cyan-300"
                  : "border-black/15 bg-amber-100 text-stone-900"
              }`}
            >
              {isDark ? "☾ DARK" : "☀ LIGHT"}
            </span>
          ) : (
            <div className="scale-90 origin-right shrink-0">
              <ThemeToggle />
            </div>
          )}
        </header>
      )}

      {/* ── 2. FRAMED EDITORIAL PORTRAIT CARD ── */}
      <div className="relative z-20 flex-1 min-h-0 w-full flex items-center justify-center px-5 py-2.5">
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[330px] h-full max-h-[430px] rounded-[26px] overflow-hidden border border-black/12 dark:border-white/15 bg-stone-200 dark:bg-stone-900 shadow-[0_24px_54px_-18px_rgba(0,0,0,0.28)] dark:shadow-[0_24px_54px_-18px_rgba(0,0,0,0.85)]"
        >
          {/* Portrait Image */}
          <motion.div
            className="relative w-full h-full"
            initial={{ scale: 1 }}
            animate={{ scale: [1, 1.025, 1] }}
            transition={{
              duration: 18,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          >
            <Image
              key={displayPhotoSrc}
              src={displayPhotoSrc}
              alt={portfolio?.personal?.name || "Harsh Aryan"}
              fill
              priority
              unoptimized
              sizes="(max-width: 768px) 340px, 100vw"
              className="transition-transform duration-300 select-none"
              style={getPhotoFramingStyle(
                portfolio?.personal?.mobilePhotoZoom ?? portfolio?.personal?.coverPhotoZoom,
                portfolio?.personal?.mobilePhotoPositionX ?? portfolio?.personal?.coverPhotoPositionX,
                portfolio?.personal?.mobilePhotoPositionY ?? portfolio?.personal?.coverPhotoPositionY
              )}
              onError={() => {
                setFailedUrls((prev) =>
                  prev.includes(displayPhotoSrc) ? prev : [...prev, displayPhotoSrc]
                );
              }}
            />
          </motion.div>

          {/* Subtle Viewfinder Corner Hairlines */}
          <div
            className="absolute top-3 left-3 w-3.5 h-3.5 border-t-[1.5px] border-l-[1.5px] border-white/60 rounded-tl-xs pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute top-3 right-3 w-3.5 h-3.5 border-t-[1.5px] border-r-[1.5px] border-white/60 rounded-tr-xs pointer-events-none"
            aria-hidden="true"
          />

          {/* Soft Bottom Gradient for Legibility */}
          <div
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 via-black/25 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          {/* Floating Track Pill inside Portrait Bottom Edge */}
          {portfolio?.personal?.showMobileCenterTrackPill !== false && (
            <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2 pointer-events-none">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/20 font-mono text-[9.5px] font-bold uppercase tracking-wider text-white">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{trackLabel || "ACTIVE"}</span>
              </span>

              <span className="px-2 py-0.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 font-mono text-[9px] font-semibold uppercase tracking-widest text-white/90">
                {portfolio?.personal?.mobileNowBadgeText || "PORTFOLIO"}
              </span>
            </div>
          )}
        </motion.div>
      </div>

      {/* ── 3. CLEAN EDITORIAL IDENTITY & CREDENTIALS ── */}
      <div className="relative z-20 w-full max-w-[380px] mx-auto px-5 pt-1 pb-2 text-center shrink-0 space-y-2">
        <div className="space-y-1">
          <h1 className="font-hero-heading text-[clamp(1.65rem,7.2vw,2.15rem)] font-black uppercase tracking-tight leading-none text-stone-950 dark:text-white">
            {nameString}
          </h1>

          {portfolio?.personal?.showMobileSubtitle !== false && (
            <p className="font-mono text-[11px] leading-snug text-stone-600 dark:text-stone-400 max-w-[310px] mx-auto truncate">
              {portfolio?.personal?.mobileSubtitle ||
                portfolio?.personal?.headline ||
                "Exploring Data Science, ML & Scientific Computing"}
            </p>
          )}
        </div>

        {/* Unified Role & Workplace Glass Strip */}
        {portfolio?.personal?.showMobileCurrentRole !== false && (
          <div className="flex justify-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-white/85 dark:bg-white/[0.06] border border-black/10 dark:border-white/15 backdrop-blur-md shadow-2xs font-mono text-[10.5px]">
              <span className="inline-flex items-center gap-1 font-semibold text-stone-800 dark:text-stone-100">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                <span>{roleText}</span>
              </span>
              <span className="text-stone-400 dark:text-stone-600" aria-hidden="true">
                ·
              </span>
              <span className="font-bold text-stone-950 dark:text-white">
                {workplaceText}
              </span>
            </div>
          </div>
        )}

        {/* Minimal Focus Stack Chips */}
        {chips.length > 0 && (
          <div className="flex items-center justify-center gap-1.5 flex-wrap">
            {chips.map((chip) => (
              <span
                key={chip}
                className="px-2 py-0.5 rounded-md bg-black/[0.04] dark:bg-white/[0.06] border border-black/[0.08] dark:border-white/10 font-mono text-[9.5px] font-medium text-stone-700 dark:text-stone-300"
              >
                {chip}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* ── 4. BOTTOM ACTION DOCK: SOCIAL CONNECT + PRIMARY CTA ── */}
      <footer className="relative z-30 w-full max-w-[380px] mx-auto px-5 pb-4 pt-1 shrink-0 space-y-2.5">
        <div className="flex items-center gap-2.5">
          {/* Minimal Social Squircle/Circle Buttons */}
          <div
            className="flex items-center gap-1.5 shrink-0"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
            onTouchEnd={(e) => e.stopPropagation()}
          >
            <a
              href={portfolio?.socialLinks?.github || "https://github.com/harsharyann"}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              title="GitHub"
              className="w-10 h-10 rounded-full bg-white/90 dark:bg-white/[0.07] border border-black/12 dark:border-white/15 text-stone-900 dark:text-white flex items-center justify-center shadow-2xs hover:-translate-y-0.5 active:scale-95 transition-all"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href={portfolio?.socialLinks?.linkedin || "https://linkedin.com"}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
              className="w-10 h-10 rounded-full bg-white/90 dark:bg-white/[0.07] border border-black/12 dark:border-white/15 text-[#0077b5] dark:text-sky-400 flex items-center justify-center shadow-2xs hover:-translate-y-0.5 active:scale-95 transition-all"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${portfolio?.personal?.email || "harsharyan@outlook.com"}`}
              aria-label="Send Email"
              title="Email"
              className="w-10 h-10 rounded-full bg-white/90 dark:bg-white/[0.07] border border-black/12 dark:border-white/15 text-rose-500 dark:text-rose-400 flex items-center justify-center shadow-2xs hover:-translate-y-0.5 active:scale-95 transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Sleek High-Contrast Primary CTA */}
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
            className="group flex-1 h-10 px-4 rounded-full bg-stone-950 text-white dark:bg-white dark:text-stone-950 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.35)] dark:shadow-[0_10px_24px_-8px_rgba(255,255,255,0.2)] flex items-center justify-between gap-2 cursor-pointer select-none active:scale-[0.98] transition-all"
          >
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider truncate">
              {portfolio?.personal?.mobileCtaButtonText || "EXPLORE PORTFOLIO"}
            </span>
            <span className="w-6 h-6 rounded-full bg-white/15 dark:bg-black/10 flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition-transform">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>

        <p className="text-center font-mono text-[9.5px] uppercase tracking-[0.22em] text-stone-400 dark:text-stone-500 pointer-events-none">
          Swipe up or tap to enter
        </p>
      </footer>
    </section>
  );
}
