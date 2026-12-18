"use client";

import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useTheme } from "./ThemeProvider";
import { usePortfolio } from "@/context/PortfolioContext";
import { drawCrimsonPlate, VIEW_H, VIEW_W } from "@/components/ui/engraved-ticket";

const emptySubscribe = () => () => {};

/** Map custom section accent names to hex values matching CustomSectionsRenderer. */
function resolveCustomHex(accent?: string): string {
  const norm = (accent || "").toLowerCase().trim();
  if (norm.startsWith("#") && (norm.length === 4 || norm.length === 7)) return norm;
  switch (norm) {
    case "emerald":
      return "#10b981";
    case "amber":
      return "#f59e0b";
    case "rose":
      return "#f43f5e";
    case "cyan":
      return "#0ea5e9";
    case "violet":
    case "purple":
      return "#a855f7";
    default:
      return "#6366f1";
  }
}

/** Convert `#rrggbb` to rgba string cleanly. */
function hexAlpha(hex: string, alpha: number): string {
  const clean = (hex || "#6366f1").replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  if (full.length !== 6) return `rgba(99, 102, 241, ${alpha})`;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
    return `rgba(99, 102, 241, ${alpha})`;
  }
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Generates the mirrored engraving ornament ONCE into a white-on-transparent
 * PNG data URL so CSS `mask-image` + `background-color` can smoothly morph
 * between section colors on the GPU with zero canvas redraws during scrolling.
 */
function buildEngravingMaskUrl(): string | null {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = VIEW_W;
  c.height = VIEW_H;
  const ctx = c.getContext("2d");
  if (!ctx) return null;

  drawCrimsonPlate(ctx, 19, {
    accent: "#ffffff",
    ink: "#ffffff",
    ground: "#000000",
    type: "#ffffff",
  });

  // Convert luminance → alpha so CSS mask-image keeps ONLY the crisp engraving lines
  const img = ctx.getImageData(0, 0, VIEW_W, VIEW_H);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const lum = d[i]; // R=G=B since drawn in pure white on black
    d[i] = 255;
    d[i + 1] = 255;
    d[i + 2] = 255;
    d[i + 3] = lum;
  }
  ctx.putImageData(img, 0, 0);

  return c.toDataURL("image/png");
}

/**
 * Full-viewport blurred engraving plate rendered strictly in Dark Mode.
 * Smoothly transitions its ink color and ambient aura as the visitor scrolls
 * through each chapter section.
 */
function DarkModeAdaptiveEngraving({ activeColor }: { activeColor: string }) {
  const [maskUrl, setMaskUrl] = useState<string | null>(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const url = buildEngravingMaskUrl();
      if (url) setMaskUrl(url);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  if (!maskUrl) return null;

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{
        WebkitMaskImage:
          "radial-gradient(ellipse 72% 76% at 50% 50%, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.78) 58%, rgba(0,0,0,1) 100%)",
        maskImage:
          "radial-gradient(ellipse 72% 76% at 50% 50%, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.78) 58%, rgba(0,0,0,1) 100%)",
      }}
      aria-hidden="true"
    >
      {/* Atmospheric blurred glow plate synced to the active section's color */}
      <div
        className="absolute -inset-2"
        style={{
          backgroundColor: activeColor,
          opacity: 0.34,
          filter: "blur(1.8px)",
          WebkitMaskImage: `url("${maskUrl}")`,
          maskImage: `url("${maskUrl}")`,
          WebkitMaskSize: "cover",
          maskSize: "cover",
          WebkitMaskPosition: "center",
          maskPosition: "center",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          transition: "background-color 950ms cubic-bezier(0.22, 1, 0.36, 1)",
          willChange: "background-color",
        }}
      />
      {/* Subtle deeper soft-bloom halo behind the engraving for cinema depth */}
      <div
        className="hidden sm:block absolute -inset-4"
        style={{
          backgroundColor: activeColor,
          opacity: 0.22,
          filter: "blur(10px)",
          WebkitMaskImage: `url("${maskUrl}")`,
          maskImage: `url("${maskUrl}")`,
          WebkitMaskSize: "cover",
          maskSize: "cover",
          WebkitMaskPosition: "center",
          maskPosition: "center",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          transition: "background-color 1100ms cubic-bezier(0.22, 1, 0.36, 1)",
          willChange: "background-color",
        }}
      />
    </div>
  );
}

export function FluidBackground() {
  const { theme } = useTheme();
  const { data: portfolio } = usePortfolio();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // Build live section-id → hex accent color lookup matching the portfolio config
  const sectionColors = useMemo(() => {
    const p = portfolio?.personal;
    const map: Record<string, string> = {
      about: (p?.aboutChapterColor || "").trim() || "#f59e0b",
      projects: (p?.projectsAccentColor || p?.projectsChapterColor || "").trim() || "#6366f1",
      certificates: (p?.certificatesAccentColor || p?.certificatesChapterColor || "").trim() || "#10b981",
      contact: (p?.contactChapterColor || "").trim() || "#f43f5e",
    };
    (portfolio?.customSections || []).forEach((sec) => {
      if (sec?.id) {
        map[`custom-${sec.id}`] = (sec.bookmarkColor || "").trim() || resolveCustomHex(sec.accentColor);
      }
    });
    return map;
  }, [portfolio]);

  const [activeSectionId, setActiveSectionId] = useState<string>("projects");

  // Track which chapter section sits closest to the viewport center
  useEffect(() => {
    if (typeof window === "undefined") return;
    const ids = Object.keys(sectionColors);
    let rafId: number | null = null;

    const updateActive = () => {
      rafId = null;
      if (window.location.pathname.startsWith("/admin")) {
        setActiveSectionId("projects");
        return;
      }
      const center = window.innerHeight * 0.45;
      let bestId = "";
      let bestDist = Infinity;

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.height === 0) continue;
        // Favor any section currently spanning the focal line
        if (rect.top <= center && rect.bottom >= center) {
          bestId = id;
          break;
        }
        const dist = Math.min(Math.abs(rect.top - center), Math.abs(rect.bottom - center));
        if (dist < bestDist) {
          bestDist = dist;
          bestId = id;
        }
      }

      if (bestId) {
        setActiveSectionId((prev) => (prev === bestId ? prev : bestId));
      }
    };

    const schedule = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      mo.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [sectionColors]);

  // Mouse-tracking for liquid bento card cursor glow (throttled via RAF)
  useEffect(() => {
    if (typeof window === "undefined") return;
    let rafId: number | null = null;
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const target = e.target as HTMLElement | null;
      const card = target?.closest?.(".liquid-bento-card") as HTMLElement | null;
      if (!card) return;
      if (rafId !== null) return;
      const clientX = e.clientX;
      const clientY = e.clientY;
      rafId = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${clientY - rect.top}px`);
        rafId = null;
      });
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!mounted) {
    return (
      <div
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#faf8f3] dark:bg-[#07080d]"
        aria-hidden="true"
      />
    );
  }

  const isDark = theme === "dark";
  const activeColor = sectionColors[activeSectionId] || "#6366f1";

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#faf8f3] dark:bg-[#07080d] transition-colors duration-500"
      style={{ contain: "strict" }}
      aria-hidden="true"
    >
      {/* ── 0. Dark Mode Section-Adaptive Ambient Aurora Nebulae ── */}
      {isDark && (
        <>
          {/* Primary Atmospheric Mood Glow synced to active section color */}
          <div
            className="absolute -top-36 -right-32 w-[560px] h-[500px] sm:w-[780px] sm:h-[680px] rounded-full pointer-events-none opacity-90 blur-[85px] sm:blur-[110px] transform-gpu"
            style={{
              backgroundColor: hexAlpha(activeColor, 0.22),
              transition: "background-color 1100ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            aria-hidden="true"
          />

          {/* Mid-Left Secondary Harmonized Glow */}
          <div
            className="hidden sm:block absolute top-[36%] -left-44 w-[680px] h-[620px] rounded-full pointer-events-none opacity-85 blur-[110px] transform-gpu"
            style={{
              backgroundColor: hexAlpha(activeColor, 0.16),
              transition: "background-color 1250ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            aria-hidden="true"
          />

          {/* Bottom-Right Deep Ambient Wash */}
          <div
            className="hidden sm:block absolute -bottom-40 right-[8%] w-[640px] h-[540px] rounded-full pointer-events-none opacity-75 blur-[115px] transform-gpu"
            style={{
              backgroundColor: hexAlpha(activeColor, 0.14),
              transition: "background-color 1300ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            aria-hidden="true"
          />
        </>
      )}

      {/* ── 1. Minor Graph Paper Grid (24px x 24px Blueprint Pencil Lines) ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: isDark
            ? "linear-gradient(to right, rgba(147, 197, 253, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(147, 197, 253, 0.04) 1px, transparent 1px)"
            : "linear-gradient(to right, rgba(24, 24, 27, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(24, 24, 27, 0.045) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
        aria-hidden="true"
      />

      {/* ── 2. Major Drafting Grid (120px x 120px Architectural Sections) ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: isDark
            ? `linear-gradient(to right, ${hexAlpha(activeColor, 0.12)} 1px, transparent 1px), linear-gradient(to bottom, ${hexAlpha(activeColor, 0.12)} 1px, transparent 1px)`
            : "linear-gradient(to right, rgba(24, 24, 27, 0.085) 1px, transparent 1px), linear-gradient(to bottom, rgba(24, 24, 27, 0.085) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
          transition: "background-image 900ms ease",
        }}
        aria-hidden="true"
      />

      {/* ── 2b. Dark Mode Crosshair Intersection Grid Nodes ── */}
      {isDark && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 0px 0px, ${hexAlpha(activeColor, 0.42)} 1.5px, transparent 2.5px)`,
            backgroundSize: "120px 120px",
          }}
          aria-hidden="true"
        />
      )}

      {/* ── 3. Subtle Notebook Margin Guide (Left architectural registration line) ── */}
      <div
        className="hidden md:block absolute top-0 bottom-0 left-[72px] lg:left-[96px] w-[1px] pointer-events-none transition-colors duration-700"
        style={{
          backgroundColor: isDark ? hexAlpha(activeColor, 0.28) : "rgba(239, 68, 68, 0.18)",
          boxShadow: isDark ? `0 0 10px ${hexAlpha(activeColor, 0.4)}` : "none",
        }}
        aria-hidden="true"
      />

      {/* ── 4. Micro Paper Fiber / Stardust Texture ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-25"
        style={{
          backgroundImage: isDark
            ? "radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 0)"
            : "radial-gradient(rgba(0, 0, 0, 0.08) 1px, transparent 0)",
          backgroundSize: isDark ? "20px 20px" : "16px 16px",
        }}
        aria-hidden="true"
      />

      {/* ── 5. Ambient Vignette & Studio Lighting ── */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{
          backgroundImage: isDark
            ? "radial-gradient(ellipse at 50% 10%, rgba(20, 24, 38, 0.28) 0%, rgba(10, 12, 18, 0.56) 65%, rgba(7, 8, 13, 0.9) 100%)"
            : "radial-gradient(ellipse at 50% 10%, rgba(255, 255, 255, 0.75) 0%, rgba(250, 248, 243, 0.3) 60%, rgba(235, 230, 220, 0.45) 100%)",
        }}
        aria-hidden="true"
      />

      {/* ── 5b. Dark Mode Blurred Adaptive Engraving Plate ── */}
      {isDark && <DarkModeAdaptiveEngraving activeColor={activeColor} />}

      {/* ── 6. Subtle Edge Drafting Border Vignette ── */}
      <div
        className="absolute inset-0 pointer-events-none border-[12px] md:border-[18px] border-black/[0.015] dark:border-white/[0.015]"
        aria-hidden="true"
      />
    </div>
  );
}
