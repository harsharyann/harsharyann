"use client";

import React, { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Home, Download, FileText, X } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { useTheme } from "./ThemeProvider";
import { getReadableInkOnHex } from "@/lib/colorExtractor";
import { resolveValidResumeUrl } from "@/lib/coverSkills";

/** Duotone / SF-Symbol-inspired nav icons — crisp outline when idle, sculpted glass fill when active. */
function NavIconCover({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`w-[18px] h-[18px] transition-all duration-200 group-hover:scale-110 ${active ? "scale-105" : ""}`}
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="4"
        y="3.5"
        width="16"
        height="17"
        rx="3.2"
        fill="currentColor"
        fillOpacity={active ? 0.24 : 0}
        stroke="currentColor"
        strokeWidth={active ? 2.05 : 1.75}
      />
      <path
        d="M8.5 8.5h7M8.5 12.2h4.5"
        stroke="currentColor"
        strokeWidth={active ? 2 : 1.65}
        strokeLinecap="round"
      />
      <path
        d="M15.4 13.8l.65 1.75 1.75.65-1.75.65-.65 1.75-.65-1.75-1.75-.65 1.75-.65.65-1.75Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Cool sculpted Socius settings icon — precision machined dial ring + central 4-point spark. */
function NavIconSocius({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`w-[19px] h-[19px] transition-transform duration-300 ease-out ${open ? "rotate-90 scale-105" : "rotate-0"}`}
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="7.1"
        fill="currentColor"
        fillOpacity={open ? 0.22 : 0.08}
        stroke="currentColor"
        strokeWidth={open ? 2 : 1.7}
        strokeDasharray={open ? "none" : "4 2.2"}
      />
      <path
        d="M12 2.4v2.3M12 19.3v2.3M2.4 12h2.3M19.3 12h2.3M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6"
        stroke="currentColor"
        strokeWidth={open ? 2.1 : 1.85}
        strokeLinecap="round"
      />
      <path
        d="M12 7.4l1.15 3.45L16.6 12l-3.45 1.15L12 16.6l-1.15-3.45L7.4 12l3.45-1.15L12 7.4Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function NavIconAbout({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`w-[19px] h-[19px] transition-all duration-200 group-hover:scale-110 ${active ? "scale-105" : ""}`}
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="8"
        r="4"
        fill="currentColor"
        fillOpacity={active ? 0.3 : 0}
        stroke="currentColor"
        strokeWidth={active ? 2.1 : 1.75}
      />
      <path
        d="M4.5 19.5c0-3.3 3.36-5.5 7.5-5.5s7.5 2.2 7.5 5.5"
        fill="currentColor"
        fillOpacity={active ? 0.22 : 0}
        stroke="currentColor"
        strokeWidth={active ? 2.1 : 1.75}
        strokeLinecap="round"
      />
      {active && <circle cx="17.8" cy="6.2" r="1.4" fill="currentColor" />}
    </svg>
  );
}

function NavIconProjects({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`w-[19px] h-[19px] transition-all duration-200 group-hover:scale-110 ${active ? "scale-105" : ""}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 7.5A2.5 2.5 0 0 1 5.5 5h3.9c.66 0 1.29.26 1.76.73l1.11 1.11c.28.28.66.44 1.06.44H18.5A2.5 2.5 0 0 1 21 9.78v7.72A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5v-10Z"
        fill="currentColor"
        fillOpacity={active ? 0.24 : 0}
        stroke="currentColor"
        strokeWidth={active ? 2.05 : 1.75}
        strokeLinejoin="round"
      />
      <path
        d="M9.8 11.7 7.8 13.7l2 2M14.2 11.7l2 2-2 2"
        stroke="currentColor"
        strokeWidth={active ? 2 : 1.65}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NavIconCertificates({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`w-[19px] h-[19px] transition-all duration-200 group-hover:scale-110 ${active ? "scale-105" : ""}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8.5 14.3 7.2 21l4.8-2.4L16.8 21l-1.3-6.7"
        fill="currentColor"
        fillOpacity={active ? 0.18 : 0}
        stroke="currentColor"
        strokeWidth={active ? 2 : 1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="12"
        cy="9.5"
        r="6"
        fill="currentColor"
        fillOpacity={active ? 0.26 : 0}
        stroke="currentColor"
        strokeWidth={active ? 2.05 : 1.75}
      />
      <path
        d="m9.6 9.6 1.7 1.7 3.3-3.4"
        stroke="currentColor"
        strokeWidth={active ? 2.1 : 1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NavIconContact({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`w-[19px] h-[19px] transition-all duration-200 group-hover:scale-110 ${active ? "scale-105" : ""}`}
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="5.5"
        width="18"
        height="13"
        rx="3"
        fill="currentColor"
        fillOpacity={active ? 0.24 : 0}
        stroke="currentColor"
        strokeWidth={active ? 2.05 : 1.75}
      />
      <path
        d="m4.2 7.2 6.5 5.1c.77.6 1.83.6 2.6 0l6.5-5.1"
        stroke="currentColor"
        strokeWidth={active ? 2.05 : 1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {active && <circle cx="19.5" cy="6" r="2.2" fill="currentColor" />}
    </svg>
  );
}

function NavIconSpark({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`w-[19px] h-[19px] transition-all duration-200 group-hover:scale-110 ${active ? "scale-105" : ""}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 3l1.9 5.9L20 11l-6.1 2.1L12 19l-1.9-5.9L4 11l6.1-2.1L12 3Z"
        fill="currentColor"
        fillOpacity={active ? 0.28 : 0}
        stroke="currentColor"
        strokeWidth={active ? 2 : 1.7}
        strokeLinejoin="round"
      />
      <path
        d="M18.5 3.5l.55 1.7 1.7.55-1.7.55-.55 1.7-.55-1.7-1.7-.55 1.7-.55.55-1.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ThemeIconSun({ className = "w-[17px] h-[17px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.9" />
      <path
        d="M12 3v2M12 19v2M3 12h2M19 12h2M5.64 5.64l1.42 1.42M16.94 16.94l1.42 1.42M18.36 5.64l-1.42 1.42M7.06 16.94l-1.42 1.42"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ThemeIconMoon({ className = "w-[17px] h-[17px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M19.5 14.5A8 8 0 1 1 9.5 4.5a6.4 6.4 0 0 0 10 10Z"
        fill="currentColor"
        fillOpacity="0.26"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M17.2 4.4l.45 1.35L19 6.2l-1.35.45-.45 1.35-.45-1.35L15.4 6.2l1.35-.45.45-1.35Z"
        fill="currentColor"
      />
    </svg>
  );
}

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
  mobileLabel?: string;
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
  const { isCoverOpen, openCover, data: portfolio, verifiedLocalResumeUrl } = usePortfolio();
  const { theme, toggleTheme } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const isLight = !mounted || theme === "light";
  const [isOpen, setIsOpen] = useState(false);
  const [isSociusOpen, setIsSociusOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("cover");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const sociusRef = useRef<HTMLDivElement>(null);
  const mobileBarRef = useRef<HTMLElement>(null);
  const allowPersistRef = useRef<boolean>(false);

  // Close menus on route change (async microtask avoids cascading sync effect)
  useEffect(() => {
    queueMicrotask(() => {
      setIsOpen(false);
      setIsSociusOpen(false);
    });
  }, [pathname]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setIsSociusOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Close desktop dropdown / mobile Socius sheet on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (isOpen && dropdownRef.current && !dropdownRef.current.contains(target)) {
        setIsOpen(false);
      }
      if (
        isSociusOpen &&
        sociusRef.current &&
        !sociusRef.current.contains(target) &&
        !(mobileBarRef.current && mobileBarRef.current.contains(target))
      ) {
        setIsSociusOpen(false);
      }
    };
    if (isOpen || isSociusOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, isSociusOpen]);

  // Delay scroll-persistence slightly after initial mount so refresh restoration is never overwritten
  useEffect(() => {
    const t = window.setTimeout(() => {
      allowPersistRef.current = true;
    }, 650);
    return () => window.clearTimeout(t);
  }, []);

  // Scroll Spy for Single Page Architecture (Throttled with requestAnimationFrame)
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        if (isCoverOpen) {
          setActiveSection((prev) => (prev !== "cover" ? "cover" : prev));
          ticking = false;
          return;
        }

        const customIds = (portfolio?.customSections || [])
          .filter((s) => s.isVisible !== false)
          .map((s) => `custom-${s.id}`)
          .reverse();
        const sectionIds = ["contact", ...customIds, "certificates", "projects", "about"];

        if (window.scrollY < 120) {
          setActiveSection((prev) => (prev !== "about" ? "about" : prev));
          ticking = false;
          return;
        }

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

    // Sync immediately from URL hash when cover is closed on refresh
    if (!isCoverOpen && typeof window !== "undefined") {
      const cleanHash = window.location.hash.replace(/^#/, "").trim();
      if (cleanHash && cleanHash !== "cover") {
        queueMicrotask(() => setActiveSection(cleanHash));
      } else {
        queueMicrotask(() => setActiveSection("about"));
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    const settleTimer = window.setTimeout(handleScroll, 500);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.clearTimeout(settleTimer);
    };
  }, [portfolio?.customSections, isCoverOpen]);

  // Persist active section, URL hash, and pixel scroll smoothly after scroll settles
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      isCoverOpen ||
      !activeSection ||
      activeSection === "cover" ||
      window.location.pathname !== "/" ||
      !allowPersistRef.current
    ) {
      return;
    }

    const persistCurrentState = () => {
      try {
        sessionStorage.setItem("socius_cover_dismissed", "true");
        sessionStorage.setItem("socius_last_section", activeSection);
        sessionStorage.setItem(
          "socius_last_scroll_y",
          JSON.stringify({
            section: activeSection,
            y: Math.round(window.scrollY),
            isMobile: window.matchMedia("(max-width: 767px)").matches,
          })
        );
        if (window.history && window.location.hash !== `#${activeSection}`) {
          window.history.replaceState(null, "", `/#${activeSection}`);
        }
      } catch {}
    };

    const timer = window.setTimeout(persistCurrentState, 180);
    const onScrollPersist = () => {
      try {
        sessionStorage.setItem(
          "socius_last_scroll_y",
          JSON.stringify({
            section: activeSection,
            y: Math.round(window.scrollY),
            isMobile: window.matchMedia("(max-width: 767px)").matches,
          })
        );
      } catch {}
    };
    window.addEventListener("scroll", onScrollPersist, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScrollPersist);
    };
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
      icon: (active) => <NavIconAbout active={active} />,
    },
    {
      name: "Projects",
      id: "projects",
      path: "/#projects",
      chapter: "02",
      badge: "Work",
      shortLabel: "Projects",
      accentHex: resolveAccentHex(personal?.projectsChapterColor, "#6366f1"),
      icon: (active) => <NavIconProjects active={active} />,
    },
    {
      name: "Certificates",
      id: "certificates",
      path: "/#certificates",
      chapter: "03",
      badge: "Laurels",
      shortLabel: "Certificates",
      mobileLabel: "Certs",
      accentHex: resolveAccentHex(personal?.certificatesChapterColor, "#10b981"),
      icon: (active) => <NavIconCertificates active={active} />,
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
        icon: (active) => <NavIconSpark active={active} />,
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
      icon: (active) => <NavIconContact active={active} />,
    },
  ];

  const handleNavClick = (targetId: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setIsOpen(false);
    setIsSociusOpen(false);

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
      if (typeof window !== "undefined") {
        try {
          sessionStorage.setItem("socius_cover_dismissed", "true");
          sessionStorage.setItem("socius_last_section", targetId);
        } catch {}
        if (window.history) {
          window.history.pushState(null, "", `/#${targetId}`);
        }
      }
    } else {
      router.push(`/#${targetId}`);
    }
  };

  const activePage = sections.find((s) => s.id === activeSection);
  const mobileDockAccent = activePage?.accentHex || "#f59e0b";
  const desktopAccentInk = getReadableInkOnHex(mobileDockAccent, "#FFFFFF", "#171717");
  const showMobileDock = !isCoverOpen;
  const resumeUrl = resolveValidResumeUrl(personal?.resumeUrl, verifiedLocalResumeUrl);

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
            className="absolute right-0 top-full mt-3 w-72 bg-[var(--surface)]/95 backdrop-blur-2xl border-2 rounded-2xl p-4 z-50 animate-in fade-in slide-in-from-top-3 duration-150 select-none transition-[border-color,box-shadow] duration-250"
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
              <ThemeIconSun
                className={`absolute w-[17px] h-[17px] transition-all duration-250 ease-out motion-reduce:transition-none ${
                  isLight
                    ? "opacity-100 rotate-0 scale-100 group-hover/theme:rotate-45"
                    : "opacity-0 -rotate-90 scale-50"
                }`}
              />
              <ThemeIconMoon
                className={`absolute w-[17px] h-[17px] transition-all duration-250 ease-out motion-reduce:transition-none ${
                  !isLight
                    ? "opacity-100 rotate-0 scale-100 group-hover/theme:-rotate-12"
                    : "opacity-0 rotate-90 scale-50"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* ── PHONE SOCIUS GLASSMORPHIC SETTINGS POPOVER ── */}
      {showMobileDock && isSociusOpen && (
        <div
          ref={sociusRef}
          role="dialog"
          aria-label="Socius Quick Settings"
          className="md:hidden fixed right-2.5 z-[51] w-[min(276px,calc(100vw-20px))] rounded-2xl border backdrop-blur-2xl backdrop-saturate-150 p-3 space-y-2.5 select-none animate-in fade-in slide-in-from-bottom-2 duration-150"
          style={{
            bottom: "calc(max(0.5rem, env(safe-area-inset-bottom)) + 64px)",
            backgroundColor: isLight ? "rgba(255, 255, 255, 0.86)" : "rgba(15, 17, 25, 0.86)",
            borderColor: isLight ? "rgba(20, 18, 16, 0.14)" : "rgba(255, 255, 255, 0.16)",
            boxShadow: isLight
              ? "0 18px 42px -12px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.95)"
              : "0 20px 48px -12px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.18)",
          }}
        >
          {/* Header */}
          <div
            className={`flex items-center justify-between pb-2 border-b ${
              isLight ? "border-black/10" : "border-white/12"
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className={`w-6 h-6 rounded-lg border flex items-center justify-center ${
                  isLight
                    ? "bg-black/[0.06] border-black/10 text-stone-950"
                    : "bg-white/[0.1] border-white/15 text-white"
                }`}
              >
                <NavIconSocius open />
              </span>
              <div className="leading-tight">
                <div className="font-mono text-[11px] font-black uppercase tracking-[0.14em] text-[var(--foreground)]">
                  Socius
                </div>
                <div className="font-mono text-[8.5px] text-[var(--muted-foreground)] tracking-wide">
                  Quick controls
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsSociusOpen(false)}
              aria-label="Close Socius menu"
              className={`w-6 h-6 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                isLight
                  ? "hover:bg-black/10 text-stone-600"
                  : "hover:bg-white/12 text-stone-300"
              }`}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Dark / Light Mode Toggle Row */}
          <button
            type="button"
            onClick={toggleTheme}
            role="switch"
            aria-checked={!isLight}
            aria-label={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
            className={`w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-xl border transition-all cursor-pointer active:scale-[0.98] ${
              isLight
                ? "bg-black/[0.04] hover:bg-black/[0.07] border-black/10 text-stone-950"
                : "bg-white/[0.06] hover:bg-white/[0.1] border-white/12 text-white"
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${
                  isLight
                    ? "bg-white border-black/10 text-amber-600"
                    : "bg-white/[0.08] border-white/15 text-sky-300"
                }`}
              >
                {isLight ? (
                  <ThemeIconSun className="w-[17px] h-[17px]" />
                ) : (
                  <ThemeIconMoon className="w-[17px] h-[17px]" />
                )}
              </span>
              <div className="text-left leading-tight min-w-0">
                <div className="font-mono text-[10.5px] font-black uppercase tracking-wider">
                  Appearance
                </div>
                <div className="font-mono text-[9px] text-[var(--muted-foreground)]">
                  {isLight ? "Light Mode active" : "Dark Mode active"}
                </div>
              </div>
            </div>

            {/* Animated Pill Switch */}
            <span
              aria-hidden="true"
              className={`relative w-11 h-6 rounded-full border p-0.5 flex items-center transition-colors shrink-0 ${
                isLight
                  ? "bg-black/10 border-black/15 justify-start"
                  : "bg-white/20 border-white/25 justify-end"
              }`}
            >
              <span
                className={`w-[18px] h-[18px] rounded-full flex items-center justify-center shadow-sm transition-transform ${
                  isLight ? "bg-white text-amber-600" : "bg-stone-950 text-sky-300"
                }`}
              >
                {isLight ? (
                  <ThemeIconSun className="w-3 h-3" />
                ) : (
                  <ThemeIconMoon className="w-3 h-3" />
                )}
              </span>
            </span>
          </button>

          {/* Resume Download Row */}
          {resumeUrl ? (() => {
            const isDirectFile =
              /^https?:\/\//i.test(resumeUrl) ||
              /\.pdf(\?|$)/i.test(resumeUrl) ||
              resumeUrl.startsWith("data:");
            const isExternal = resumeUrl.startsWith("http");
            return (
              <a
                href={resumeUrl}
                download={isDirectFile ? true : undefined}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                onClick={() => setIsSociusOpen(false)}
                className={`w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-xl border transition-all active:scale-[0.98] ${
                  isLight
                    ? "bg-stone-950 text-white border-stone-950 hover:bg-stone-800"
                    : "bg-white text-stone-950 border-white hover:bg-stone-200"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${
                      isLight
                        ? "bg-white/12 border-white/15 text-white"
                        : "bg-black/[0.08] border-black/10 text-stone-950"
                    }`}
                  >
                    <FileText className="w-4 h-4" />
                  </span>
                  <div className="text-left leading-tight min-w-0">
                    <div className="font-mono text-[10.5px] font-black uppercase tracking-wider">
                      Download Resume
                    </div>
                    <div className="font-mono text-[9px] opacity-70">
                      {isDirectFile ? "Latest PDF · CV" : "Open CV · Save PDF"}
                    </div>
                  </div>
                </div>
                <Download className="w-4 h-4 shrink-0 mr-0.5" />
              </a>
            );
          })() : (
            <div
              className={`w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-xl border opacity-55 ${
                isLight
                  ? "bg-black/[0.03] border-black/10 text-stone-600"
                  : "bg-white/[0.04] border-white/12 text-stone-400"
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-xl border border-current/20 flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </span>
                <div className="text-left leading-tight min-w-0">
                  <div className="font-mono text-[10.5px] font-black uppercase tracking-wider">
                    Resume
                  </div>
                  <div className="font-mono text-[9px]">Not linked yet</div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── PHONE NAVIGATION: FIXED FULL-WIDTH GLASSMORPHIC BOTTOM BAR (GLOBAL THEME) ── */}
      <nav
        ref={mobileBarRef}
        className={`md:hidden fixed bottom-0 left-0 right-0 z-50 w-full backdrop-blur-2xl backdrop-saturate-150 border-t px-1.5 pt-1.5 flex items-center justify-between gap-0.5 select-none transition-all duration-300 ${
          showMobileDock ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-full pointer-events-none"
        }`}
        style={{
          paddingBottom: "max(0.45rem, env(safe-area-inset-bottom))",
          backgroundColor: isLight ? "rgba(255, 255, 255, 0.76)" : "rgba(15, 17, 25, 0.76)",
          borderColor: isLight ? "rgba(20, 18, 16, 0.1)" : "rgba(255, 255, 255, 0.14)",
          boxShadow: isLight
            ? "0 -8px 28px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.9)"
            : "0 -10px 32px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.16)",
        }}
        aria-label="Mobile Navigation Dock"
      >
        {/* Cover Page Button */}
        <button
          type="button"
          onClick={(e) => handleNavClick("cover", e)}
          aria-label="Open Cover Page"
          className={`flex-1 min-w-0 group relative flex flex-col items-center justify-center py-1.5 px-0.5 rounded-2xl transition-all duration-200 active:scale-95 cursor-pointer border ${
            activeSection === "cover"
              ? isLight
                ? "bg-black/[0.06] border-black/10 text-stone-950 font-black"
                : "bg-white/[0.12] border-white/20 text-white font-black"
              : "border-transparent text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
          }`}
        >
          <span className="relative z-10 flex items-center justify-center">
            <NavIconCover active={activeSection === "cover"} />
          </span>
          <span className="relative z-10 text-[8px] min-[390px]:text-[8.5px] font-mono tracking-tight font-bold uppercase mt-0.5 truncate max-w-full">
            Cover
          </span>
        </button>

        {/* Section Links */}
        {sections.map((s) => {
          const isActive = activeSection === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={(e) => handleNavClick(s.id, e)}
              className={`flex-1 min-w-0 group relative flex flex-col items-center justify-center py-1.5 px-0.5 rounded-2xl transition-all duration-200 active:scale-95 cursor-pointer border ${
                isActive
                  ? isLight
                    ? "bg-black/[0.06] border-black/10 text-stone-950 font-black"
                    : "bg-white/[0.12] border-white/20 text-white font-black"
                  : "border-transparent text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
              }`}
              style={
                isActive
                  ? {
                      boxShadow: isLight
                        ? "inset 0 1px 0 rgba(255, 255, 255, 0.85), 0 2px 10px rgba(0, 0, 0, 0.06)"
                        : "inset 0 1px 0 rgba(255, 255, 255, 0.24), 0 4px 14px rgba(0, 0, 0, 0.28)",
                    }
                  : undefined
              }
            >
              <span className="relative z-10 flex items-center justify-center transition-transform duration-200">
                {s.icon(isActive)}
              </span>
              <span className="relative z-10 text-[8px] min-[390px]:text-[8.5px] font-mono tracking-tight font-bold uppercase mt-0.5 truncate max-w-full">
                {s.mobileLabel || s.shortLabel}
              </span>
              {isActive && (
                <span
                  aria-hidden="true"
                  className={`w-3.5 h-[2px] rounded-full mt-0.5 ${
                    isLight ? "bg-stone-900/80" : "bg-white/90"
                  }`}
                />
              )}
            </button>
          );
        })}

        {/* Subtle vertical glass divider */}
        <span
          aria-hidden="true"
          className={`w-px h-7 mx-0.5 shrink-0 ${isLight ? "bg-black/10" : "bg-white/15"}`}
        />

        {/* Socius Quick Settings Button */}
        <button
          type="button"
          onClick={() => setIsSociusOpen((prev) => !prev)}
          aria-label="Open Socius Settings"
          aria-expanded={isSociusOpen}
          className={`shrink-0 min-w-[46px] flex flex-col items-center justify-center py-1.5 px-1.5 rounded-2xl border cursor-pointer active:scale-95 transition-all duration-200 ${
            isSociusOpen
              ? isLight
                ? "bg-stone-950 border-stone-950 text-white"
                : "bg-white border-white text-stone-950"
              : isLight
                ? "bg-black/[0.045] border-black/10 text-stone-900 hover:bg-black/[0.08]"
                : "bg-white/[0.07] border-white/15 text-stone-100 hover:bg-white/[0.12]"
          }`}
          style={{
            boxShadow: isSociusOpen
              ? undefined
              : isLight
                ? "inset 0 1px 0 rgba(255, 255, 255, 0.85)"
                : "inset 0 1px 0 rgba(255, 255, 255, 0.18)",
          }}
        >
          <NavIconSocius open={isSociusOpen} />
          <span className="text-[7.5px] min-[390px]:text-[8px] font-mono tracking-tight font-black uppercase mt-0.5 leading-none">
            Socius
          </span>
        </button>
      </nav>
    </>
  );
}
