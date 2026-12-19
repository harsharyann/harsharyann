"use client";

import React, { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Sparkles, Home, User, FolderCode, Award, Mail, Sun, Moon } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { useTheme } from "./ThemeProvider";
import { getReadableInkOnHex } from "@/lib/colorExtractor";

const emptySubscribe = () => () => {};

const ACCENT_PRESET_HEX: Record<string, string> = {
  amber: "#f59e0b",
  yellow: "#eab308",
  orange: "#fb923c",
  indigo: "#6366f1",
  violet: "#8b5cf6",
  emerald: "#10b981",
  cyan: "#06b6d4",
  rose: "#f43f5e",
  pink: "#f472b6",
};

function resolveAccentHex(raw: string | undefined, fallback: string): string {
  const value = (raw || "").trim();
  if (!value) return fallback;
  const preset = ACCENT_PRESET_HEX[value.toLowerCase()];
  if (preset) return preset;
  if (/^#[0-9a-fA-F]{6}$/.test(value)) return value;
  if (/^#[0-9a-fA-F]{3}$/.test(value)) {
    const [, r, g, b] = value;
    return `#${r}${r}${g}${g}${b}${b}`;
  }
  return fallback;
}

interface NavSection {
  name: string;
  id: string;
  path: string;
  chapter: string;
  badge: string;
  shortLabel: string;
  accentHex: string;
  icon: (active: boolean) => React.ReactNode;
}

const NAV_ITEM_THEMES: Record<
  string,
  {
    active: string;
    inactive: string;
    iconColor: string;
    numBadge: string;
    tagBadge: string;
  }
> = {
  cover: {
    active:
      "bg-amber-300 text-black dark:bg-amber-400 dark:text-black border-black dark:border-amber-300 shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#f59e0b]",
    inactive:
      "border-transparent hover:border-black dark:hover:border-amber-400 hover:bg-amber-100/70 dark:hover:bg-amber-950/40 text-stone-900 dark:text-stone-100",
    iconColor: "text-amber-600 dark:text-amber-400",
    numBadge:
      "bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-900/70 dark:text-amber-300 dark:border-amber-700",
    tagBadge:
      "bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-900/60 dark:text-amber-200 dark:border-amber-700",
  },
  about: {
    active:
      "bg-orange-300 text-black dark:bg-orange-400 dark:text-black border-black dark:border-orange-300 shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#f97316]",
    inactive:
      "border-transparent hover:border-black dark:hover:border-orange-400 hover:bg-orange-100/70 dark:hover:bg-orange-950/40 text-stone-900 dark:text-stone-100",
    iconColor: "text-orange-600 dark:text-orange-400",
    numBadge:
      "bg-orange-100 text-orange-900 border-orange-300 dark:bg-orange-900/70 dark:text-orange-300 dark:border-orange-700",
    tagBadge:
      "bg-orange-100 text-orange-900 border-orange-300 dark:bg-orange-900/60 dark:text-orange-200 dark:border-orange-700",
  },
  projects: {
    active:
      "bg-indigo-300 text-black dark:bg-indigo-400 dark:text-black border-black dark:border-indigo-300 shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#6366f1]",
    inactive:
      "border-transparent hover:border-black dark:hover:border-indigo-400 hover:bg-indigo-100/70 dark:hover:bg-indigo-950/40 text-stone-900 dark:text-stone-100",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    numBadge:
      "bg-indigo-100 text-indigo-900 border-indigo-300 dark:bg-indigo-900/70 dark:text-indigo-300 dark:border-indigo-700",
    tagBadge:
      "bg-indigo-100 text-indigo-900 border-indigo-300 dark:bg-indigo-900/60 dark:text-indigo-200 dark:border-indigo-700",
  },
  certificates: {
    active:
      "bg-emerald-300 text-black dark:bg-emerald-400 dark:text-black border-black dark:border-emerald-300 shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#10b981]",
    inactive:
      "border-transparent hover:border-black dark:hover:border-emerald-400 hover:bg-emerald-100/70 dark:hover:bg-emerald-950/40 text-stone-900 dark:text-stone-100",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    numBadge:
      "bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-900/70 dark:text-emerald-300 dark:border-emerald-700",
    tagBadge:
      "bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-900/60 dark:text-emerald-200 dark:border-emerald-700",
  },
  contact: {
    active:
      "bg-rose-300 text-black dark:bg-rose-400 dark:text-black border-black dark:border-rose-300 shadow-[3px_3px_0_#000] dark:shadow-[3px_3px_0_#f43f5e]",
    inactive:
      "border-transparent hover:border-black dark:hover:border-rose-400 hover:bg-rose-100/70 dark:hover:bg-rose-950/40 text-stone-900 dark:text-stone-100",
    iconColor: "text-rose-600 dark:text-rose-400",
    numBadge:
      "bg-rose-100 text-rose-900 border-rose-300 dark:bg-rose-900/70 dark:text-rose-300 dark:border-rose-700",
    tagBadge:
      "bg-rose-100 text-rose-900 border-rose-300 dark:bg-rose-900/60 dark:text-rose-200 dark:border-rose-700",
  },
};

export function MagazineNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { isCoverOpen, openCover, data: portfolio } = usePortfolio();
  const { theme, toggleTheme } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const isLight = !mounted || theme === "light";
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("cover");
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on route change (async microtask avoids cascading sync effect)
  useEffect(() => {
    queueMicrotask(() => setIsOpen(false));
  }, [pathname]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Scroll Spy for Single Page Architecture (Throttled with requestAnimationFrame)
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const pastCover = y > 120;
        setIsScrolled((prev) => (prev !== pastCover ? pastCover : prev));

        if (y < 120) {
          setActiveSection((prev) => (prev !== "cover" ? "cover" : prev));
          ticking = false;
          return;
        }

        const customIds = (portfolio?.customSections || [])
          .filter((s) => s.isVisible !== false)
          .map((s) => `custom-${s.id}`)
          .reverse();
        const sectionIds = ["contact", ...customIds, "certificates", "projects", "about"];
        const midTop = window.innerHeight * 0.45;
        const midBottom = window.innerHeight * 0.15;
        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= midTop && rect.bottom >= midBottom) {
              setActiveSection((prev) => (prev !== id ? id : prev));
              ticking = false;
              return;
            }
          }
        }
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [portfolio?.customSections]);

  // Persist active section & URL hash softly after scroll settles (never inside scroll frames)
  useEffect(() => {
    if (typeof window === "undefined" || isCoverOpen || !activeSection || activeSection === "cover") {
      return;
    }
    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem("socius_cover_dismissed", "true");
        sessionStorage.setItem("socius_last_section", activeSection);
        if (window.history && window.location.hash !== `#${activeSection}`) {
          window.history.replaceState(null, "", `/#${activeSection}`);
        }
      } catch {}
    }, 180);
    return () => window.clearTimeout(timer);
  }, [activeSection, isCoverOpen]);

  // Hidden on admin route
  if (pathname === "/admin" || pathname === "/resume") {
    return null;
  }

  const personal = portfolio?.personal;
  const sections: NavSection[] = [
    {
      name: "About",
      id: "about",
      path: "/#about",
      chapter: "01",
      badge: "Bio",
      shortLabel: "About",
      accentHex: resolveAccentHex(
        personal?.aboutChapterColor || personal?.aboutPersonaColor,
        "#f59e0b"
      ),
      icon: (active) => (
        <User className={`w-4 h-4 transition-transform group-hover:scale-110 ${active ? "stroke-[2.5]" : "stroke-2"}`} />
      ),
    },
    {
      name: "Projects",
      id: "projects",
      path: "/#projects",
      chapter: "02",
      badge: "Work",
      shortLabel: "Projects",
      accentHex: resolveAccentHex(personal?.projectsChapterColor, "#6366f1"),
      icon: (active) => (
        <FolderCode className={`w-4 h-4 transition-transform group-hover:scale-110 ${active ? "stroke-[2.5]" : "stroke-2"}`} />
      ),
    },
    {
      name: "Certificates",
      id: "certificates",
      path: "/#certificates",
      chapter: "03",
      badge: "Laurels",
      shortLabel: "Certificates",
      accentHex: resolveAccentHex(personal?.certificatesChapterColor, "#10b981"),
      icon: (active) => (
        <Award className={`w-4 h-4 transition-transform group-hover:scale-110 ${active ? "stroke-[2.5]" : "stroke-2"}`} />
      ),
    },
    ...(portfolio?.customSections || [])
      .filter((s) => s.isVisible !== false)
      .map((sec, idx): NavSection => ({
        name: sec.chapterTitle,
        id: `custom-${sec.id}`,
        path: `/#custom-${sec.id}`,
        chapter: String(4 + idx).padStart(2, "0"),
        badge: sec.badgeTag || "Custom",
        shortLabel: sec.chapterTitle,
        accentHex: resolveAccentHex(sec.bookmarkColor || sec.accentColor, "#6366f1"),
        icon: (active) => (
          <Sparkles className={`w-4 h-4 transition-transform group-hover:scale-110 ${active ? "stroke-[2.5]" : "stroke-2"}`} />
        ),
      })),
    {
      name: "Contact",
      id: "contact",
      path: "/#contact",
      chapter: String(
        4 + (portfolio?.customSections || []).filter((s) => s.isVisible !== false).length
      ).padStart(2, "0"),
      badge: "Dispatch",
      shortLabel: "Contact",
      accentHex: resolveAccentHex(personal?.contactChapterColor, "#f43f5e"),
      icon: (active) => (
        <Mail className={`w-4 h-4 transition-transform group-hover:scale-110 ${active ? "stroke-[2.5]" : "stroke-2"}`} />
      ),
    },
  ];

  const handleNavClick = (targetId: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setIsOpen(false);

    if (targetId === "cover") {
      openCover();
      setActiveSection("cover");
      if (typeof window !== "undefined" && window.history) {
        window.history.pushState(null, "", "/");
      }
      return;
    }

    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActiveSection(targetId);
      if (typeof window !== "undefined" && window.history) {
        window.history.pushState(null, "", `/#${targetId}`);
      }
    } else {
      router.push(`/#${targetId}`);
    }
  };

  const activePage = sections.find((s) => s.id === activeSection);
  const mobileDockAccent = activePage?.accentHex || "#f59e0b";
  const desktopAccentInk = getReadableInkOnHex(mobileDockAccent, "#FFFFFF", "#171717");
  const showMobileDock = !isCoverOpen && (isScrolled || activeSection !== "cover");

  return (
    <>
      {/* ── DESKTOP TOP-RIGHT FLOATING MENU BUTTON ── */}
      <div
        ref={dropdownRef}
        className={`hidden md:flex fixed top-6 right-6 lg:right-8 z-50 items-center gap-3 select-none transition-all duration-300 ${
          isCoverOpen ? "opacity-0 pointer-events-none -translate-y-4" : "opacity-100 pointer-events-auto translate-y-0"
        }`}
      >
        {/* EXPANDABLE SKETCHBOOK DIRECTORY POPUP */}
        {isOpen && (
          <div
            className="absolute right-0 top-full mt-3 w-80 bg-[var(--surface)]/95 backdrop-blur-2xl border-2 rounded-2xl p-4 z-50 animate-in fade-in slide-in-from-top-3 duration-150 select-none transition-[border-color,box-shadow] duration-250"
            style={{
              borderColor: mobileDockAccent,
              boxShadow: isLight
                ? `6px 6px 0 ${mobileDockAccent}, 0 18px 36px -12px rgba(0,0,0,0.2)`
                : `6px 6px 0 ${mobileDockAccent}, 0 20px 44px -12px rgba(0,0,0,0.75)`,
            }}
            role="dialog"
            aria-label="Site Navigation Directory"
          >
            {/* Playful washi tape synced to current section accent */}
            <div
              className="absolute -top-2 left-1/2 -translate-x-1/2 w-16 h-3 border border-black/30 shadow-xs rotate-[-1deg] rounded-xs pointer-events-none z-10 transition-colors duration-250"
              style={{ backgroundColor: mobileDockAccent }}
              aria-hidden="true"
            />

            {/* Header */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b-2 border-dashed border-black/15 dark:border-white/15 font-mono text-[11px] font-black uppercase">
              <span
                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#171717] text-white dark:bg-[#F5F5F4] dark:text-[#171717] font-black text-[10px] -rotate-1"
                style={{ boxShadow: `2px 2px 0 ${mobileDockAccent}` }}
              >
                <span>📑</span> EXPLORE INDEX
              </span>
              <span className="px-2 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-[9px] font-mono text-stone-500 dark:text-stone-400 font-bold">
                ESC ✕
              </span>
            </div>

            {/* Navigation Links */}
            <div className="space-y-1.5">
              {/* 00 Cover */}
              {(() => {
                const isCoverActive = activeSection === "cover";
                const theme = NAV_ITEM_THEMES.cover;
                return (
                  <button
                    type="button"
                    onClick={(e) => handleNavClick("cover", e)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl border-2 transition-all duration-150 group font-mono text-xs font-bold cursor-pointer select-none ${
                      isCoverActive ? theme.active : theme.inactive
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`text-[10px] font-black px-1.5 py-0.5 rounded border ${
                          isCoverActive
                            ? "bg-black text-amber-300 dark:bg-black dark:text-amber-300 border-black"
                            : theme.numBadge
                        }`}
                      >
                        00
                      </span>
                      <Home
                        className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                          isCoverActive ? "text-black dark:text-black stroke-[2.5]" : theme.iconColor
                        }`}
                      />
                      <span className="uppercase font-black tracking-wide">Cover Screen</span>
                    </div>
                    {isCoverActive ? (
                      <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase text-black bg-white dark:bg-black dark:text-amber-300 px-2 py-0.5 rounded-full border border-black shadow-xs">
                        <span>✦</span> CURRENT
                      </span>
                    ) : (
                      <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full border ${theme.tagBadge}`}>
                        TOP ↵
                      </span>
                    )}
                  </button>
                );
              })()}

              {/* Chapter Sections */}
              {sections.map((s) => {
                const isActive = activeSection === s.id;
                const rowAccent = s.accentHex;
                const rowInk = getReadableInkOnHex(rowAccent, "#FFFFFF", "#171717");
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={(e) => handleNavClick(s.id, e)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl border-2 transition-all duration-150 group font-mono text-xs font-bold cursor-pointer select-none ${
                      isActive
                        ? "hover:-translate-y-0.5"
                        : "border-transparent hover:bg-black/[0.04] dark:hover:bg-white/[0.06] text-[var(--foreground)]"
                    }`}
                    style={
                      isActive
                        ? {
                            backgroundColor: rowAccent,
                            color: rowInk,
                            borderColor: isLight ? "#171717" : "#F5F5F4",
                            boxShadow: isLight
                              ? "3px 3px 0 #171717"
                              : `3px 3px 0 ${rowAccent}66`,
                          }
                        : undefined
                    }
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="text-[10px] font-black px-1.5 py-0.5 rounded border"
                        style={
                          isActive
                            ? {
                                backgroundColor: rowInk === "#FFFFFF" ? "#171717" : "#171717",
                                color: rowAccent,
                                borderColor: "#171717",
                              }
                            : {
                                backgroundColor: `${rowAccent}${isLight ? "1F" : "2B"}`,
                                color: rowAccent,
                                borderColor: `${rowAccent}66`,
                              }
                        }
                      >
                        {s.chapter}
                      </span>
                      <span
                        className="flex items-center justify-center transition-transform group-hover:scale-110"
                        style={{ color: isActive ? rowInk : rowAccent }}
                      >
                        {s.icon(isActive)}
                      </span>
                      <span className="uppercase font-black tracking-wide">{s.name}</span>
                    </div>

                    {isActive ? (
                      <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase bg-white text-[#171717] px-2 py-0.5 rounded-full border border-[#171717] shadow-xs">
                        <span>✦</span> CURRENT
                      </span>
                    ) : (
                      <span
                        className="text-[9.5px] font-black uppercase px-2 py-0.5 rounded-full border"
                        style={{
                          backgroundColor: `${rowAccent}${isLight ? "1C" : "26"}`,
                          color: rowAccent,
                          borderColor: `${rowAccent}55`,
                        }}
                      >
                        {s.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ── COMBINED FLOATING PILL: MENU BUTTON + INTEGRATED DESKTOP THEME TOGGLE ── */}
        <div
          className="inline-flex items-stretch h-10 rounded-full border-2 transform-gpu transition-[background-color,border-color,box-shadow,color] duration-200 select-none"
          style={
            isOpen
              ? {
                  backgroundColor: mobileDockAccent,
                  color: desktopAccentInk,
                  borderColor: isLight ? "#171717" : "#F5F5F4",
                  boxShadow: isLight
                    ? "3.5px 3.5px 0 #171717"
                    : `3.5px 3.5px 0 ${mobileDockAccent}88`,
                }
              : {
                  backgroundColor: "var(--surface)",
                  color: "var(--foreground)",
                  borderColor: mobileDockAccent,
                  boxShadow: `3.5px 3.5px 0 ${mobileDockAccent}`,
                }
          }
        >
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="group relative inline-flex items-center gap-2.5 h-full rounded-l-full font-mono text-xs font-black uppercase pl-4 pr-3 cursor-pointer transition-colors duration-150 hover:bg-black/5 dark:hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-[-3px]"
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
          >
            {/* Active Chapter Dot */}
            <span
              className="w-2.5 h-2.5 rounded-full animate-pulse motion-reduce:animate-none flex-shrink-0"
              style={{ backgroundColor: isOpen ? desktopAccentInk : mobileDockAccent }}
            />

            <span className="tracking-wide leading-none">
              {isOpen ? "CLOSE ✕" : `${activePage?.shortLabel || "HOME"} ☰`}
            </span>
          </button>

          {/* Desktop-only Integrated Theme Toggle (flush rounded-r-full, zero gaps/seams) */}
          <button
            type="button"
            onClick={toggleTheme}
            role="switch"
            aria-checked={!isLight}
            aria-label={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
            title={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
            className="group/theme relative inline-flex items-center justify-center h-full w-10 pr-0.5 rounded-r-full border-l-[1.5px] cursor-pointer transition-colors duration-150 hover:bg-black/10 dark:hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-[-3px]"
            style={{
              borderLeftColor: isOpen
                ? `${desktopAccentInk}35`
                : `${mobileDockAccent}55`,
              color: isOpen ? desktopAccentInk : mobileDockAccent,
            }}
          >
            <span className="relative flex items-center justify-center w-4 h-4">
              <Sun
                aria-hidden="true"
                className={`absolute w-4 h-4 stroke-[2.4] transition-all duration-250 ease-out motion-reduce:transition-none ${
                  isLight
                    ? "opacity-100 rotate-0 scale-100 group-hover/theme:rotate-45"
                    : "opacity-0 -rotate-90 scale-50"
                }`}
              />
              <Moon
                aria-hidden="true"
                className={`absolute w-4 h-4 stroke-[2.4] transition-all duration-250 ease-out motion-reduce:transition-none ${
                  !isLight
                    ? "opacity-100 rotate-0 scale-100 group-hover/theme:-rotate-12"
                    : "opacity-0 rotate-90 scale-50"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* ── PHONE NAVIGATION: FLOATING BOTTOM DOCK (SECTION-ADAPTIVE ACCENT) ── */}
      <nav
        className={`md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-[375px] backdrop-blur-2xl border-2 rounded-full p-1.5 flex items-center justify-between gap-1 select-none transition-all duration-300 ${
          showMobileDock ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-6 pointer-events-none"
        }`}
        style={{
          backgroundImage: isLight
            ? `linear-gradient(135deg, ${mobileDockAccent}18, rgba(255, 253, 250, 0.88))`
            : `linear-gradient(135deg, ${mobileDockAccent}24, rgba(25, 27, 38, 0.88))`,
          borderColor: mobileDockAccent,
          boxShadow: isLight
            ? `0 8px 26px ${mobileDockAccent}2e, 3px 3px 0 ${mobileDockAccent}, inset 0 1.5px 1.5px 0 rgba(255,255,255,0.8)`
            : `0 10px 28px rgba(0,0,0,0.55), 3px 3px 0 ${mobileDockAccent}, inset 0 1.5px 1.5px 0 rgba(255,255,255,0.16)`,
        }}
        aria-label="Mobile Navigation Dock"
      >
        {/* Section Links */}
        {sections.map((s) => {
          const isActive = activeSection === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={(e) => handleNavClick(s.id, e)}
              className={`flex-1 min-w-0 relative flex flex-col items-center justify-center py-1.5 px-1 rounded-full transition-all duration-300 active:scale-90 cursor-pointer overflow-hidden border ${
                isActive
                  ? "text-black dark:text-white font-black bg-white/90 dark:bg-white/15 backdrop-blur-xl"
                  : "border-transparent text-stone-500 dark:text-stone-400 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10"
              }`}
              style={
                isActive
                  ? {
                      borderColor: `${s.accentHex}85`,
                      boxShadow: isLight
                        ? `inset 0 1.5px 1.5px 0 rgba(255,255,255,0.85), 0 2px 10px ${s.accentHex}33`
                        : `inset 0 1.5px 1.5px 0 rgba(255,255,255,0.2), 0 2px 10px ${s.accentHex}45`,
                    }
                  : undefined
              }
            >
              {/* Adaptive Liquid Sheen Tint when Active */}
              {isActive && (
                <span
                  className="absolute inset-0 rounded-full opacity-25 pointer-events-none transition-colors duration-300"
                  style={{ backgroundColor: s.accentHex }}
                />
              )}

              <span
                className="relative z-10 flex items-center justify-center transition-colors duration-300"
                style={{ color: isActive ? s.accentHex : undefined }}
              >
                {s.icon(isActive)}
              </span>
              <span
                className="relative z-10 text-[8.5px] min-[390px]:text-[9px] font-mono tracking-tight font-black uppercase mt-0.5 transition-colors duration-300 truncate max-w-full"
                style={{ color: isActive ? (isLight ? "#171717" : "#f5f5f4") : undefined }}
              >
                {s.shortLabel}
              </span>

              {/* Tiny glowing dot below active tab */}
              {isActive && (
                <span
                  className="w-1.5 h-1.5 rounded-full mt-0.5 transition-colors duration-300"
                  style={{
                    backgroundColor: s.accentHex,
                    boxShadow: `0 0 6px ${s.accentHex}aa`,
                  }}
                />
              )}
            </button>
          );
        })}

        {/* Compact Mobile Dock Theme Toggle (Light / Dark) */}
        <button
          type="button"
          onClick={toggleTheme}
          role="switch"
          aria-checked={!isLight}
          aria-label={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
          title={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
          className="shrink-0 w-8 h-8 rounded-full border-[1.5px] flex items-center justify-center cursor-pointer active:scale-90 transition-all duration-200 ml-0.5 mr-0.5"
          style={{
            borderColor: `${mobileDockAccent}66`,
            backgroundColor: isLight ? "rgba(255,253,250,0.92)" : "rgba(25,27,38,0.92)",
            color: mobileDockAccent,
          }}
        >
          {isLight ? (
            <Sun className="w-3.5 h-3.5 stroke-[2.4]" aria-hidden="true" />
          ) : (
            <Moon className="w-3.5 h-3.5 stroke-[2.4]" aria-hidden="true" />
          )}
        </button>
      </nav>
    </>
  );
}
