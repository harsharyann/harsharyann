"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { usePortfolio } from "@/context/PortfolioContext";
import { useTheme } from "./ThemeProvider";

function normalizeHex(raw: string | undefined | null, fallback: string): string {
  const v = (raw || "").trim();
  if (/^#[0-9a-fA-F]{6}$/.test(v)) return v;
  if (/^#[0-9a-fA-F]{3}$/.test(v)) {
    const [, r, g, b] = v;
    return `#${r}${r}${g}${g}${b}${b}`;
  }
  return fallback;
}

const PRESET_HEX: Record<string, string> = {
  amber: "#f59e0b",
  yellow: "#fde047",
  orange: "#fb923c",
  indigo: "#6366f1",
  violet: "#8b5cf6",
  emerald: "#10b981",
  cyan: "#06b6d4",
  rose: "#f43f5e",
  pink: "#f472b6",
};

function resolveAccent(raw: string | undefined | null, fallback: string): string {
  const v = (raw || "").trim();
  if (!v) return fallback;
  const preset = PRESET_HEX[v.toLowerCase()];
  if (preset) return preset;
  return normalizeHex(v, fallback);
}

/**
 * Desktop/laptop-only thematic custom cursor (`hover: hover` + `pointer: fine`).
 * Adapts automatically to the active page/section accent across Cover, About,
 * Experience, Projects, Certificates, Contact, /resume, and /admin.
 */
export function ThematicCursor() {
  const pathname = usePathname();
  const { isCoverOpen, data: portfolio } = usePortfolio();
  const { theme } = useTheme();

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    pathname,
    isCoverOpen,
    theme,
    personal: portfolio?.personal,
    customSections: portfolio?.customSections,
  });

  useEffect(() => {
    stateRef.current = {
      pathname,
      isCoverOpen,
      theme,
      personal: portfolio?.personal,
      customSections: portfolio?.customSections,
    };
  }, [pathname, isCoverOpen, theme, portfolio?.personal, portfolio?.customSections]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let visible = false;
    let hoveringInteractive = false;
    let hoveringText = false;
    let pressed = false;
    let curX = -100;
    let curY = -100;
    let ringX = -100;
    let ringY = -100;
    let currentAccent = "#6366f1";
    let raf = 0;

    const detectAccentAt = (target: EventTarget | null): string => {
      const { pathname: path, isCoverOpen: coverOpen, personal, customSections } = stateRef.current;
      const el = target instanceof Element ? target : null;

      // 1. Admin Panel: read live --admin-accent directly from .admin-studio-shell
      if (path.startsWith("/admin")) {
        const shell = el?.closest(".admin-studio-shell") || document.querySelector(".admin-studio-shell");
        if (shell) {
          const cssVal = getComputedStyle(shell).getPropertyValue("--admin-accent").trim();
          if (cssVal) return resolveAccent(cssVal, "#6366f1");
        }
        return "#6366f1";
      }

      // 2. Resume / CV route
      if (path.startsWith("/resume")) {
        return resolveAccent(personal?.resumeCvAccent, "#003399");
      }

      // 3. Cover screen: match live photo palette variable
      if (coverOpen) {
        const root = document.querySelector(".dcf-root");
        if (root) {
          const photoVar = getComputedStyle(root).getPropertyValue("--dcf-photo-primary").trim();
          if (photoVar) return resolveAccent(photoVar, "#f59e0b");
        }
        return resolveAccent(
          personal?.coverNameAccentColor || personal?.coverRoleTrackColor,
          "#f59e0b"
        );
      }

      // 4. Main portfolio chapters (match exact element under cursor!)
      if (el) {
        const sectionEl = el.closest("section[id]");
        const secId = sectionEl?.id || "";
        if (secId === "contact") {
          return resolveAccent(personal?.contactChapterColor, "#f43f5e");
        }
        if (secId === "certificates") {
          return resolveAccent(personal?.certificatesChapterColor, "#10b981");
        }
        if (secId === "projects") {
          return resolveAccent(personal?.projectsChapterColor, "#6366f1");
        }
        if (secId === "about") {
          // Experience lanyard zone sits inside About
          if (el.closest("[data-experience-zone], .lanyard-badge-root")) {
            return "#06b6d4";
          }
          return resolveAccent(personal?.aboutChapterColor || personal?.aboutPersonaColor, "#f59e0b");
        }
        if (secId.startsWith("custom-")) {
          const rawId = secId.replace("custom-", "");
          const custom = (customSections || []).find((s) => s.id === rawId);
          if (custom) {
            return resolveAccent(custom.bookmarkColor || custom.accentColor, "#6366f1");
          }
        }
      }

      // Fallback to active section hash / default
      const hash = window.location.hash.replace("#", "");
      if (hash === "contact") return resolveAccent(personal?.contactChapterColor, "#f43f5e");
      if (hash === "certificates") return resolveAccent(personal?.certificatesChapterColor, "#10b981");
      if (hash === "projects") return resolveAccent(personal?.projectsChapterColor, "#6366f1");
      return resolveAccent(personal?.aboutChapterColor || personal?.aboutPersonaColor, "#f59e0b");
    };

    const applyColors = (accent: string) => {
      if (accent === currentAccent) return;
      currentAccent = accent;
      dot.style.backgroundColor = accent;
      ring.style.borderColor = accent;
      ring.style.boxShadow =
        stateRef.current.theme === "dark" ? `0 0 12px ${accent}55` : `0 0 8px ${accent}33`;
    };

    const syncVisualState = () => {
      const isDark = stateRef.current.theme === "dark";
      const show = visible && !hoveringText;
      dot.style.opacity = show ? "1" : "0";
      ring.style.opacity = show ? (hoveringInteractive ? "0.95" : "0.85") : "0";
      ring.style.backgroundColor = hoveringInteractive
        ? `${currentAccent}${isDark ? "28" : "1c"}`
        : "transparent";
      const dotScale = pressed ? 0.72 : hoveringInteractive ? 0.55 : 1;
      const ringScale = pressed ? 0.8 : hoveringInteractive ? 1.42 : 1;
      dot.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      curX = e.clientX;
      curY = e.clientY;
      if (!visible) {
        ringX = curX;
        ringY = curY;
        visible = true;
        document.documentElement.classList.add("has-thematic-cursor");
      }

      const target = e.target instanceof Element ? e.target : null;
      hoveringText = Boolean(
        target?.closest(
          'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]), textarea, select, [contenteditable="true"]'
        )
      );
      hoveringInteractive = Boolean(
        !hoveringText &&
          target?.closest(
            'a, button, [role="button"], [role="switch"], [role="tab"], label[for], summary, .cursor-pointer'
          )
      );

      applyColors(detectAccentAt(e.target));
      syncVisualState();
    };

    const onPointerDown = () => {
      pressed = true;
      syncVisualState();
    };

    const onPointerUp = () => {
      pressed = false;
      syncVisualState();
    };

    const onLeave = () => {
      visible = false;
      syncVisualState();
    };

    const loop = () => {
      ringX += (curX - ringX) * 0.18;
      ringY += (curY - ringY) * 0.18;
      const ringScale = pressed ? 0.8 : hoveringInteractive ? 1.42 : 1;
      ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) translate(-50%, -50%) scale(${ringScale})`;
      raf = requestAnimationFrame(loop);
    };

    // Initial color
    currentAccent = detectAccentAt(null);
    dot.style.backgroundColor = currentAccent;
    ring.style.borderColor = currentAccent;

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-thematic-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[99999] hidden [@media(hover:hover)_and_(pointer:fine)]:block overflow-hidden print:hidden"
    >
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 opacity-0 transition-[opacity,border-color,background-color,box-shadow] duration-150 ease-out will-change-transform"
        style={{ borderColor: "#6366f1" }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full opacity-0 ring-[1.5px] ring-white/85 dark:ring-[#0D0E15]/90 transition-[opacity,background-color] duration-150 ease-out will-change-transform"
        style={{ backgroundColor: "#6366f1" }}
      />
    </div>
  );
}
