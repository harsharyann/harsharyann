"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  LogOut,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  Menu,
  X,
  ExternalLink,
  Save,
  Clock,
  PanelLeftClose,
  PanelLeftOpen,
  Mail,
} from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { PortfolioData } from "@/data/portfolioData";
import { ThemeToggle } from "@/components/ThemeToggle";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

// Modular Tabs
import { InquiriesTab } from "./tabs/InquiriesTab";
import { DesktopCoverStudioTab } from "./tabs/DesktopCoverStudioTab";
import { MobileCoverStudioTab } from "./tabs/MobileCoverStudioTab";
import { AboutTab } from "./tabs/AboutTab";
import { CareerTab } from "./tabs/CareerTab";
import { ProjectsTab } from "./tabs/ProjectsTab";
import { CertificatesTab } from "./tabs/CertificatesTab";
import { SkillsTab } from "./tabs/SkillsTab";
import { ContactTab } from "./tabs/ContactTab";

export type AdminTab =
  | "desktop-cover"
  | "mobile-cover"
  | "about"
  | "career"
  | "projects"
  | "certificates"
  | "skills"
  | "contact"
  | "inquiries";

type VersionedPortfolio = PortfolioData & { _lastSavedAt?: number };

interface GoogleCredentialResponse {
  credential?: string;
}

interface GoogleAccountsWindow extends Window {
  google?: {
    accounts?: {
      id?: {
        initialize: (opts: {
          client_id: string;
          callback: (res: GoogleCredentialResponse) => void;
        }) => void;
        renderButton: (
          el: HTMLElement,
          opts: {
            theme: string;
            size: string;
            width: number;
            text: string;
            shape: string;
          }
        ) => void;
      };
    };
  };
}

interface SidebarTheme {
  activeBtn: string;
  inactiveBtn: string;
  iconBoxActive: string;
  iconBoxInactive: string;
  badgeInactive: string;
  dotBg: string;
}

const SIDEBAR_ITEM_THEMES: Record<AdminTab, SidebarTheme> = {
  "desktop-cover": {
    activeBtn: "bg-indigo-600 text-white border-slate-900 dark:border-indigo-300 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#4f46e5]",
    inactiveBtn: "bg-white/60 dark:bg-white/[0.04] backdrop-blur-md text-slate-900 dark:text-slate-100 border-indigo-200/80 dark:border-white/12 hover:border-slate-900 dark:hover:border-indigo-400/60 hover:bg-indigo-50/80 dark:hover:bg-indigo-500/15 hover:shadow-[2.5px_2.5px_0_#0f172a]",
    iconBoxActive: "bg-white text-indigo-600 border-slate-900",
    iconBoxInactive: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border-indigo-300 dark:border-indigo-400/30",
    badgeInactive: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-900 dark:text-indigo-200 border-indigo-300 dark:border-indigo-400/30",
    dotBg: "bg-indigo-500",
  },
  "mobile-cover": {
    activeBtn: "bg-rose-500 text-white border-slate-900 dark:border-rose-300 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e11d48]",
    inactiveBtn: "bg-white/60 dark:bg-white/[0.04] backdrop-blur-md text-slate-900 dark:text-slate-100 border-rose-200/80 dark:border-white/12 hover:border-slate-900 dark:hover:border-rose-400/60 hover:bg-rose-50/80 dark:hover:bg-rose-500/15 hover:shadow-[2.5px_2.5px_0_#0f172a]",
    iconBoxActive: "bg-white text-rose-600 border-slate-900",
    iconBoxInactive: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-400/30",
    badgeInactive: "bg-rose-100 dark:bg-rose-500/20 text-rose-900 dark:text-rose-200 border-rose-300 dark:border-rose-400/30",
    dotBg: "bg-rose-500",
  },
  about: {
    activeBtn: "bg-violet-600 text-white border-slate-900 dark:border-violet-300 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#7c3aed]",
    inactiveBtn: "bg-white/60 dark:bg-white/[0.04] backdrop-blur-md text-slate-900 dark:text-slate-100 border-violet-200/80 dark:border-white/12 hover:border-slate-900 dark:hover:border-violet-400/60 hover:bg-violet-50/80 dark:hover:bg-violet-500/15 hover:shadow-[2.5px_2.5px_0_#0f172a]",
    iconBoxActive: "bg-white text-violet-600 border-slate-900",
    iconBoxInactive: "bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-300 dark:border-violet-400/30",
    badgeInactive: "bg-violet-100 dark:bg-violet-500/20 text-violet-900 dark:text-violet-200 border-violet-300 dark:border-violet-400/30",
    dotBg: "bg-violet-500",
  },
  career: {
    activeBtn: "bg-sky-600 text-white border-slate-900 dark:border-sky-300 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#0284c7]",
    inactiveBtn: "bg-white/60 dark:bg-white/[0.04] backdrop-blur-md text-slate-900 dark:text-slate-100 border-sky-200/80 dark:border-white/12 hover:border-slate-900 dark:hover:border-sky-400/60 hover:bg-sky-50/80 dark:hover:bg-sky-500/15 hover:shadow-[2.5px_2.5px_0_#0f172a]",
    iconBoxActive: "bg-white text-sky-600 border-slate-900",
    iconBoxInactive: "bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300 border-sky-300 dark:border-sky-400/30",
    badgeInactive: "bg-sky-100 dark:bg-sky-500/20 text-sky-900 dark:text-sky-200 border-sky-300 dark:border-sky-400/30",
    dotBg: "bg-sky-500",
  },
  projects: {
    activeBtn: "bg-cyan-600 text-white border-slate-900 dark:border-cyan-300 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#0891b2]",
    inactiveBtn: "bg-white/60 dark:bg-white/[0.04] backdrop-blur-md text-slate-900 dark:text-slate-100 border-cyan-200/80 dark:border-white/12 hover:border-slate-900 dark:hover:border-cyan-400/60 hover:bg-cyan-50/80 dark:hover:bg-cyan-500/15 hover:shadow-[2.5px_2.5px_0_#0f172a]",
    iconBoxActive: "bg-white text-cyan-600 border-slate-900",
    iconBoxInactive: "bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 border-cyan-300 dark:border-cyan-400/30",
    badgeInactive: "bg-cyan-100 dark:bg-cyan-500/20 text-cyan-900 dark:text-cyan-200 border-cyan-300 dark:border-cyan-400/30",
    dotBg: "bg-cyan-500",
  },
  certificates: {
    activeBtn: "bg-emerald-600 text-white border-slate-900 dark:border-emerald-300 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#059669]",
    inactiveBtn: "bg-white/60 dark:bg-white/[0.04] backdrop-blur-md text-slate-900 dark:text-slate-100 border-emerald-200/80 dark:border-white/12 hover:border-slate-900 dark:hover:border-emerald-400/60 hover:bg-emerald-50/80 dark:hover:bg-emerald-500/15 hover:shadow-[2.5px_2.5px_0_#0f172a]",
    iconBoxActive: "bg-white text-emerald-600 border-slate-900",
    iconBoxInactive: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-400/30",
    badgeInactive: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-900 dark:text-emerald-200 border-emerald-300 dark:border-emerald-400/30",
    dotBg: "bg-emerald-500",
  },
  skills: {
    activeBtn: "bg-fuchsia-600 text-white border-slate-900 dark:border-fuchsia-300 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#c026d3]",
    inactiveBtn: "bg-white/60 dark:bg-white/[0.04] backdrop-blur-md text-slate-900 dark:text-slate-100 border-fuchsia-200/80 dark:border-white/12 hover:border-slate-900 dark:hover:border-fuchsia-400/60 hover:bg-fuchsia-50/80 dark:hover:bg-fuchsia-500/15 hover:shadow-[2.5px_2.5px_0_#0f172a]",
    iconBoxActive: "bg-white text-fuchsia-600 border-slate-900",
    iconBoxInactive: "bg-fuchsia-100 dark:bg-fuchsia-500/20 text-fuchsia-700 dark:text-fuchsia-300 border-fuchsia-300 dark:border-fuchsia-400/30",
    badgeInactive: "bg-fuchsia-100 dark:bg-fuchsia-500/20 text-fuchsia-900 dark:text-fuchsia-200 border-fuchsia-300 dark:border-fuchsia-400/30",
    dotBg: "bg-fuchsia-500",
  },
  contact: {
    activeBtn: "bg-pink-600 text-white border-slate-900 dark:border-pink-300 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#db2777]",
    inactiveBtn: "bg-white/60 dark:bg-white/[0.04] backdrop-blur-md text-slate-900 dark:text-slate-100 border-pink-200/80 dark:border-white/12 hover:border-slate-900 dark:hover:border-pink-400/60 hover:bg-pink-50/80 dark:hover:bg-pink-500/15 hover:shadow-[2.5px_2.5px_0_#0f172a]",
    iconBoxActive: "bg-white text-pink-600 border-slate-900",
    iconBoxInactive: "bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300 border-pink-300 dark:border-pink-400/30",
    badgeInactive: "bg-pink-100 dark:bg-pink-500/20 text-pink-900 dark:text-pink-200 border-pink-300 dark:border-pink-400/30",
    dotBg: "bg-pink-500",
  },
  inquiries: {
    activeBtn: "bg-teal-600 text-white border-slate-900 dark:border-teal-300 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#0d9488]",
    inactiveBtn: "bg-white/60 dark:bg-white/[0.04] backdrop-blur-md text-slate-900 dark:text-slate-100 border-teal-200/80 dark:border-white/12 hover:border-slate-900 dark:hover:border-teal-400/60 hover:bg-teal-50/80 dark:hover:bg-teal-500/15 hover:shadow-[2.5px_2.5px_0_#0f172a]",
    iconBoxActive: "bg-white text-teal-600 border-slate-900",
    iconBoxInactive: "bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 border-teal-300 dark:border-teal-400/30",
    badgeInactive: "bg-teal-100 dark:bg-teal-500/20 text-teal-900 dark:text-teal-200 border-teal-300 dark:border-teal-400/30",
    dotBg: "bg-teal-500",
  },
};

function SidebarStationIcon({ tab }: { tab: AdminTab }) {
  const cls = "w-4 h-4";
  switch (tab) {
    case "desktop-cover":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="3" fill="currentColor" fillOpacity="0.14" />
          <path d="M8 21h8M12 17v4" />
          <path d="M6 8h5M6 11h8" strokeWidth="1.8" />
          <circle cx="16.5" cy="9.5" r="2" fill="currentColor" />
        </svg>
      );
    case "mobile-cover":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="2" width="12" height="20" rx="3" fill="currentColor" fillOpacity="0.14" />
          <path d="M10 5h4" />
          <rect x="8.5" y="8" width="7" height="6" rx="1.5" strokeWidth="1.6" />
          <circle cx="12" cy="18" r="1" fill="currentColor" />
        </svg>
      );
    case "about":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="3" fill="currentColor" fillOpacity="0.14" />
          <circle cx="9.5" cy="10.5" r="2.2" fill="currentColor" />
          <path d="M6.5 16.5c.8-1.8 2-2.5 3-2.5s2.2.7 3 2.5" />
          <path d="M14.5 10h3.5M14.5 13.5h3.5" strokeWidth="1.8" />
        </svg>
      );
    case "career":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="7" width="18" height="13" rx="3" fill="currentColor" fillOpacity="0.14" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <path d="M3 12.5h18" strokeWidth="1.7" />
          <circle cx="12" cy="12.5" r="1.4" fill="currentColor" />
        </svg>
      );
    case "projects":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" fill="currentColor" fillOpacity="0.14" />
          <path d="M10 11.5 8 13.5l2 2M14 11.5l2 2-2 2" strokeWidth="1.8" />
        </svg>
      );
    case "certificates":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="9" r="5.5" fill="currentColor" fillOpacity="0.14" />
          <path d="m9.5 14-1 7 3.5-2 3.5 2-1-7" />
          <path d="m10 9 1.4 1.4L14.2 7.6" strokeWidth="1.8" />
        </svg>
      );
    case "skills":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 21 7 12 12 3 7 12 2" fill="currentColor" fillOpacity="0.16" />
          <polyline points="3 12 12 17 21 12" />
          <polyline points="3 17 12 22 21 17" />
        </svg>
      );
    case "contact":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.12" />
          <circle cx="12" cy="12" r="4.5" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
          <path d="M12 3v3M21 12h-3" />
        </svg>
      );
    case "inquiries":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="3" fill="currentColor" fillOpacity="0.14" />
          <path d="m4 7 8 6 8-6" />
          <circle cx="18.5" cy="7.5" r="2" fill="currentColor" />
        </svg>
      );
  }
}

interface NavGroup {
  groupLabel: string;
  items: {
    id: AdminTab;
    label: string;
    shortLabel: string;
    badge: string;
    accentBg: string;
  }[];
}

export default function AdminPage() {
  const { data: initialData, updateData, refreshData } = usePortfolio();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [authUser, setAuthUser] = useState<{ name?: string; email?: string } | null>(null);
  const [authError, setAuthError] = useState("");
  const [inactivityNotice, setInactivityNotice] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [googleClientId, setGoogleClientId] = useState<string>(
    (process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "").trim()
  );
  const googleBtnRef = useRef<HTMLDivElement>(null);

  // Portfolio Form State & Smart Initialization (no render-time ref mutation)
  const [portfolio, setPortfolioState] = useState<PortfolioData>(initialData);
  const [isDirty, setIsDirty] = useState(false);
  const isFormInitializedRef = useRef(false);
  const isDirtyRef = useRef(false);
  const portfolioRef = useRef<PortfolioData>(initialData);

  useEffect(() => {
    portfolioRef.current = portfolio;
  }, [portfolio]);

  const setPortfolio: React.Dispatch<React.SetStateAction<PortfolioData>> = useCallback(
    (action) => {
      isDirtyRef.current = true;
      setIsDirty(true);
      setPortfolioState(action);
    },
    []
  );

  // Sync incoming initialData only when uninitialized or clean & newer
  useEffect(() => {
    if (!initialData || !initialData.personal) return;
    if (!isFormInitializedRef.current) {
      isFormInitializedRef.current = true;
      portfolioRef.current = initialData;
      // Defer state sync to microtask to satisfy react-hooks/set-state-in-effect
      queueMicrotask(() => {
        setPortfolioState(initialData);
      });
      return;
    }
    if (!isDirtyRef.current) {
      const currentSavedTime = (portfolioRef.current as VersionedPortfolio)?._lastSavedAt || 0;
      const incomingSavedTime = (initialData as VersionedPortfolio)?._lastSavedAt || 0;
      if (incomingSavedTime > currentSavedTime) {
        portfolioRef.current = initialData;
        queueMicrotask(() => {
          setPortfolioState(initialData);
        });
      }
    }
  }, [initialData]);

  // Tab & Layout States
  const [activeTab, setActiveTab] = useState<AdminTab>("desktop-cover");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [saveError, setSaveError] = useState("");

  // Check auth status on mount
  useEffect(() => {
    let active = true;
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/admin/auth", { cache: "no-store" });
        const json = await res.json();
        if (!active) return;
        if (typeof json.googleClientId === "string" && json.googleClientId.trim()) {
          setGoogleClientId(json.googleClientId.trim());
        }
        setIsAuthenticated(Boolean(json.authenticated));
        setAuthUser(json.user || null);
      } catch {
        if (!active) return;
        setIsAuthenticated(false);
      }
    };
    void checkAuth();
    return () => {
      active = false;
    };
  }, []);

  // Google OAuth Credential Handler
  const handleGoogleCredentialResponse = useCallback(
    async (response: GoogleCredentialResponse) => {
      if (!response?.credential) return;
      setIsLoggingIn(true);
      setAuthError("");
      try {
        const res = await fetch("/api/admin/auth/google", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ credential: response.credential }),
        });
        const data = await res.json();
        if (res.ok && data.success) {
          setIsAuthenticated(true);
          setAuthUser(data.user || null);
          await refreshData();
        } else {
          setAuthError(data.error || "Google authentication failed.");
        }
      } catch {
        setAuthError("Failed to authenticate with Google. Check your network connection.");
      } finally {
        setIsLoggingIn(false);
      }
    },
    [refreshData]
  );

  // Mount Google GIS Button
  useEffect(() => {
    if (isAuthenticated !== false) return;

    const clientId = googleClientId.trim();
    if (!clientId) {
      queueMicrotask(() => {
        setAuthError("Google Client ID is missing. Check .env configuration.");
      });
      return;
    }
    queueMicrotask(() => {
      setAuthError((prev) =>
        prev === "Google Client ID is missing. Check .env configuration." ? "" : prev
      );
    });

    const renderGoogleBtn = () => {
      const gWindow = window as GoogleAccountsWindow;
      const gId = gWindow.google?.accounts?.id;
      if (!gId || !googleBtnRef.current) return false;

      try {
        gId.initialize({
          client_id: clientId,
          callback: handleGoogleCredentialResponse,
        });
        googleBtnRef.current.innerHTML = "";
        gId.renderButton(googleBtnRef.current, {
          theme: "outline",
          size: "large",
          width: 320,
          text: "continue_with",
          shape: "pill",
        });
        return true;
      } catch (err) {
        console.warn("GSI render error:", err);
        return false;
      }
    };

    let script = document.querySelector(
      'script[src*="accounts.google.com/gsi/client"]'
    ) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
    }

    let attempts = 0;
    const retryTimer = setInterval(() => {
      attempts++;
      if (renderGoogleBtn() || attempts > 50) {
        clearInterval(retryTimer);
      }
    }, 100);

    return () => {
      clearInterval(retryTimer);
    };
  }, [isAuthenticated, googleClientId, handleGoogleCredentialResponse]);

  // Handle Logout
  const handleLogout = useCallback(async () => {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
      setIsAuthenticated(false);
      setAuthUser(null);
    } catch (err) {
      console.error("Logout error:", err);
    }
  }, []);

  // Inactivity Auto-Logout (15 Minutes)
  useEffect(() => {
    if (!isAuthenticated) return;

    let lastInteraction = Date.now();
    const INACTIVITY_LIMIT_MS = 15 * 60 * 1000;

    const recordActivity = () => {
      lastInteraction = Date.now();
    };

    const events = ["mousemove", "mousedown", "keydown", "touchstart", "scroll", "wheel", "click"];
    events.forEach((evt) => window.addEventListener(evt, recordActivity, { passive: true }));

    const interval = setInterval(() => {
      const elapsed = Date.now() - lastInteraction;
      if (elapsed >= INACTIVITY_LIMIT_MS) {
        void handleLogout();
        setInactivityNotice("Session ended due to 15 minutes of inactivity.");
      }
    }, 30000);

    return () => {
      events.forEach((evt) => window.removeEventListener(evt, recordActivity));
      clearInterval(interval);
    };
  }, [isAuthenticated, handleLogout]);

  // Central Instant Save Handler
  const saveInstantly = useCallback(
    async (dataToSave?: PortfolioData, successMsg: string = "Saved to Portfolio!") => {
      const payload = dataToSave || portfolioRef.current;
      setIsSaving(true);
      setSaveError("");
      try {
        const result = await updateData(payload);
        if (result.success) {
          isDirtyRef.current = false;
          setIsDirty(false);
          if (result.data) {
            setPortfolioState(result.data);
            portfolioRef.current = result.data;
          }
          const displayMsg =
            successMsg.includes("Supabase") || successMsg.includes("cloud")
              ? successMsg
              : `✦ ${successMsg}`;
          setToastMessage(displayMsg);
          setTimeout(() => setToastMessage(null), 3500);
        } else {
          const errorMsg = result.error || "Failed to save. Check admin session.";
          setSaveError(errorMsg);
          setTimeout(() => setSaveError(""), 5000);
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Error saving data.";
        setSaveError(msg);
        setTimeout(() => setSaveError(""), 5000);
      } finally {
        setIsSaving(false);
      }
    },
    [updateData]
  );

  // Keyboard shortcut: Ctrl+S / Cmd+S
  useEffect(() => {
    if (!isAuthenticated) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        void saveInstantly(portfolioRef.current, "Saved via shortcut!");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isAuthenticated, saveInstantly]);

  // ═══════════════════════════════════════════════════════════════════
  // ── AUTH CHECK / LOGIN VIEW (MAIN SITE PAPER/CYBER + LIQUID GLASS) ──
  // ═══════════════════════════════════════════════════════════════════
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-transparent flex items-center justify-center p-4">
        <div className="admin-liquid-card liquid-bento-card flex items-center gap-3 font-mono text-sm font-black text-slate-900 dark:text-white px-6 py-5 rounded-3xl">
          <RefreshCw className="w-5 h-5 animate-spin text-indigo-600 dark:text-cyan-300" />
          <span>Verifying Socius Session...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    const githubUrl = portfolio.socialLinks?.github || "https://github.com/harsharyann";
    const linkedinUrl = portfolio.socialLinks?.linkedin || "https://linkedin.com/in/harsharyann";
    const emailHref = portfolio.personal?.email
      ? portfolio.personal.email.startsWith("mailto:")
        ? portfolio.personal.email
        : `mailto:${portfolio.personal.email}`
      : "mailto:harsharyan@outlook.com";

    return (
      <div className="min-h-screen bg-transparent flex flex-col items-center justify-center p-4 sm:p-6 text-slate-900 dark:text-white font-sans selection:bg-indigo-600 selection:text-white relative overflow-hidden">
        {/* Top Navigation & Theme Toggle Bar */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-4 inset-x-4 sm:top-6 sm:inset-x-8 z-30 flex items-center justify-between pointer-events-none"
        >
          <Link
            href="/"
            className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-white/10 backdrop-blur-xl border-2 border-slate-900 dark:border-white/30 shadow-[2.5px_2.5px_0_#0f172a] dark:shadow-[2.5px_2.5px_0_#6366f1] font-mono text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white hover:-translate-y-0.5 transition-all"
          >
            <span>← Portfolio</span>
          </Link>
          <div className="pointer-events-auto">
            <ThemeToggle />
          </div>
        </motion.div>

        {/* Soft Animated Liquid Aurora Aura Behind Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="relative w-full max-w-[400px]"
        >
          <motion.div
            animate={{ scale: [1, 1.05, 1], opacity: [0.7, 0.95, 0.7] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -inset-6 rounded-[44px] bg-gradient-to-br from-indigo-500/25 via-cyan-400/20 to-violet-500/20 blur-2xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="admin-liquid-card liquid-bento-card w-full rounded-[32px] relative z-20">
            <div
              className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400"
              aria-hidden="true"
            />

            <div className="p-7 sm:p-9 space-y-6 relative">
              {inactivityNotice && (
                <div className="p-3 rounded-2xl bg-indigo-500/10 backdrop-blur-md border border-indigo-500/30 text-slate-900 dark:text-indigo-100 font-mono text-xs flex items-center gap-2">
                  <Clock className="w-4 h-4 shrink-0 text-indigo-600 dark:text-indigo-300" />
                  <span>{inactivityNotice}</span>
                </div>
              )}

              {authError && (
                <div className="p-3 rounded-2xl bg-rose-500/10 backdrop-blur-md border border-rose-500/40 text-rose-900 dark:text-rose-200 font-mono text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 dark:text-rose-400" />
                  <span>{authError}</span>
                </div>
              )}

              {/* Animated Floating Monogram */}
              <div className="flex flex-col items-center justify-center pt-1">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                  className="relative"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-2 rounded-[26px] border-2 border-dashed border-indigo-400/50 dark:border-cyan-400/40 pointer-events-none"
                  />
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 border-2 border-slate-900 dark:border-white/40 shadow-[4px_4px_0_#0f172a] dark:shadow-[0_12px_28px_rgba(99,102,241,0.5)] flex items-center justify-center text-white relative z-10">
                    <span className="font-['Space_Grotesk'] text-2xl font-black tracking-tight">HA</span>
                  </div>
                </motion.div>
              </div>

              {/* Clean Frosted Google Login Dock */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.14, duration: 0.4 }}
                className="p-3.5 rounded-2xl bg-white/75 dark:bg-white/[0.06] backdrop-blur-md border border-slate-900/12 dark:border-white/15 shadow-inner flex flex-col items-center"
              >
                {isLoggingIn ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full py-3 px-4 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-slate-900 dark:text-white font-mono text-xs flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4 animate-spin text-indigo-600 dark:text-cyan-300" />
                    <span className="font-black">Signing in...</span>
                  </motion.div>
                ) : (
                  <div ref={googleBtnRef} className="w-full flex justify-center min-h-[44px]" />
                )}
              </motion.div>

              {/* Social Media Handles */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, duration: 0.4 }}
                className="pt-4 border-t border-dashed border-slate-900/15 dark:border-white/15 flex items-center justify-center gap-3"
              >
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  title="GitHub"
                  className="w-10 h-10 rounded-xl bg-white/80 dark:bg-white/10 backdrop-blur-md border-2 border-slate-900 dark:border-white/25 shadow-[2.5px_2.5px_0_#0f172a] dark:shadow-[2.5px_2.5px_0_#6366f1] flex items-center justify-center text-slate-900 dark:text-white hover:-translate-y-1 hover:bg-indigo-100 dark:hover:bg-indigo-500/25 transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                  className="w-10 h-10 rounded-xl bg-sky-100/85 dark:bg-sky-500/15 backdrop-blur-md border-2 border-slate-900 dark:border-sky-400/40 shadow-[2.5px_2.5px_0_#0f172a] dark:shadow-[2.5px_2.5px_0_#0ea5e9] flex items-center justify-center text-sky-700 dark:text-sky-300 hover:-translate-y-1 hover:bg-sky-200 dark:hover:bg-sky-500/30 transition-all"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={emailHref}
                  aria-label="Email"
                  title="Email"
                  className="w-10 h-10 rounded-xl bg-rose-100/85 dark:bg-rose-500/15 backdrop-blur-md border-2 border-slate-900 dark:border-rose-400/40 shadow-[2.5px_2.5px_0_#0f172a] dark:shadow-[2.5px_2.5px_0_#f43f5e] flex items-center justify-center text-rose-600 dark:text-rose-300 hover:-translate-y-1 hover:bg-rose-200 dark:hover:bg-rose-500/30 transition-all"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════════
  // ── GROUPED NAVIGATION STATIONS ──
  // ═══════════════════════════════════════════════════════════════════
  const navGroups: NavGroup[] = [
    {
      groupLabel: "COVER & STAGE",
      items: [
        {
          id: "desktop-cover",
          label: "Desktop & Laptop Cover",
          shortLabel: "Desktop",
          badge: "PC",
          accentBg: "bg-indigo-600 text-white",
        },
        {
          id: "mobile-cover",
          label: "Mobile Phone Cover",
          shortLabel: "Mobile",
          badge: "Phone",
          accentBg: "bg-rose-500 text-white",
        },
      ],
    },
    {
      groupLabel: "PORTFOLIO CHAPTERS",
      items: [
        {
          id: "about",
          label: "Identity & Bio Plaque",
          shortLabel: "About",
          badge: "Ch. 01",
          accentBg: "bg-violet-600 text-white",
        },
        {
          id: "career",
          label: "Career & Roadmap",
          shortLabel: "Career",
          badge: `${(portfolio.experiences || []).length} Roles`,
          accentBg: "bg-sky-600 text-white",
        },
        {
          id: "projects",
          label: "Projects Lab",
          shortLabel: "Projects",
          badge: `${(portfolio.projects || []).length} Builds`,
          accentBg: "bg-cyan-600 text-white",
        },
        {
          id: "certificates",
          label: "Certificates & Laurels",
          shortLabel: "Certs",
          badge: `${(portfolio.certificates || []).length} Certs`,
          accentBg: "bg-emerald-600 text-white",
        },
        {
          id: "skills",
          label: "Technical Arsenal",
          shortLabel: "Skills",
          badge: `${(portfolio.skills || []).length} Stacks`,
          accentBg: "bg-fuchsia-600 text-white",
        },
      ],
    },
    {
      groupLabel: "COMMS & DISPATCH",
      items: [
        {
          id: "contact",
          label: "Station & Coordinates",
          shortLabel: "Station",
          badge: "Ch. 04",
          accentBg: "bg-pink-600 text-white",
        },
        {
          id: "inquiries",
          label: "Inquiries Mailbox",
          shortLabel: "Inbox",
          badge: "Mailbox",
          accentBg: "bg-teal-600 text-white",
        },
      ],
    },
  ];

  const flatTabs = navGroups.flatMap((g) =>
    g.items.map((item) => ({ ...item, groupLabel: g.groupLabel }))
  );
  const currentTabMeta = flatTabs.find((t) => t.id === activeTab) || flatTabs[0];

  return (
    <div className="admin-studio-shell min-h-screen bg-transparent text-slate-900 dark:text-slate-100 selection:bg-indigo-600 selection:text-white font-sans flex flex-col md:flex-row relative">
      {/* ── FLOATING STATUS TOASTS ── */}
      {isSaving && !toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-indigo-600 text-white font-mono text-xs font-black uppercase tracking-wider shadow-[4px_4px_0_#0f172a] border-2 border-slate-900">
          <RefreshCw className="w-4 h-4 animate-spin text-white shrink-0" />
          <span>Saving &amp; Syncing...</span>
        </div>
      )}

      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-slate-900 text-white font-mono text-xs font-bold shadow-[4px_4px_0_#4f46e5] border-2 border-slate-900">
          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {saveError && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-rose-600 text-white font-mono text-xs font-bold shadow-[4px_4px_0_#0f172a] border-2 border-slate-900">
          <AlertCircle className="w-4 h-4 text-white shrink-0" />
          <span>{saveError}</span>
        </div>
      )}

      {/* ── MOBILE TOP HEADER (Mobile Drawer Trigger Only) ── */}
      <div className="md:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-white/80 dark:bg-[#0b0e17]/85 backdrop-blur-xl border-b-2 border-slate-900 dark:border-white/15">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl bg-white/75 dark:bg-white/10 border-2 border-slate-900 dark:border-white/25 text-slate-900 dark:text-white cursor-pointer shadow-[2px_2px_0_#0f172a]"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
          <div>
            <span className="font-['Space_Grotesk'] text-sm font-black uppercase tracking-tight text-slate-900 dark:text-white block leading-none">
              Socius Studio
            </span>
            <span className="font-mono text-[9px] font-bold text-slate-500 dark:text-slate-400 uppercase">
              {currentTabMeta.label}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="scale-90 origin-right">
            <ThemeToggle />
          </div>
          <button
            type="button"
            onClick={() => void saveInstantly(portfolio, "All edits saved!")}
            disabled={isSaving}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-xs font-black uppercase border-2 border-slate-900 dark:border-indigo-300 shadow-[2.5px_2.5px_0_#0f172a] cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{isSaving ? "..." : "Save"}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-slate-900/45 z-40 backdrop-blur-xs"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ── COLLAPSIBLE LIQUID GLASS SIDEBAR (ALL SAVE & NAV IN SIDEBAR) ── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-white/75 dark:bg-[#0b0e17]/82 backdrop-blur-2xl saturate-150 text-slate-900 dark:text-slate-100 border-r-2 border-slate-900 dark:border-white/15 flex flex-col justify-between transition-all duration-200 ease-in-out md:translate-x-0 shadow-[4px_0_24px_rgba(15,23,42,0.06)] dark:shadow-[4px_0_30px_rgba(0,0,0,0.6)] ${
          isSidebarCollapsed ? "md:w-[84px]" : "md:w-72"
        } w-72 ${
          isMobileMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Header Brand + Collapse Button */}
        <div className="relative p-4 border-b-2 border-slate-900/15 dark:border-white/15 flex items-center justify-between gap-2 bg-white/50 dark:bg-white/[0.03] shrink-0">
          {/* Sleek top Indigo-Violet-Cyan accent bar */}
          <div
            className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 pointer-events-none"
            aria-hidden="true"
          />

          <Link
            href="/"
            className="flex items-center gap-2.5 group cursor-pointer min-w-0"
            title="Return to Live Portfolio"
          >
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white border-2 border-slate-900 dark:border-white/40 shadow-[2.5px_2.5px_0_#0f172a] group-hover:-translate-y-0.5 transition-transform shrink-0 font-['Space_Grotesk'] font-black text-sm">
              HA
            </div>
            {!isSidebarCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-['Space_Grotesk'] text-sm font-black tracking-tight text-slate-900 dark:text-white truncate leading-none">
                  SOCIUS STUDIO
                </span>
                <span className="font-mono text-[9px] text-emerald-700 dark:text-emerald-400 flex items-center gap-1 mt-1 font-black tracking-wider uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{isDirty ? "DRAFT UNSAVED" : "LIVE SYNCED"}</span>
                </span>
              </div>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setIsSidebarCollapsed((prev) => !prev)}
            className="hidden md:inline-flex p-1.5 rounded-xl bg-white/80 dark:bg-white/10 hover:bg-indigo-100 dark:hover:bg-white/20 border-2 border-slate-900 dark:border-white/25 shadow-[2px_2px_0_#0f172a] text-slate-900 dark:text-white cursor-pointer shrink-0 transition-all hover:-translate-y-0.5 active:translate-y-0"
            title={isSidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            aria-label={isSidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {isSidebarCollapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Grouped Colorful Navigation Links */}
        <nav className="p-3 space-y-4 flex-1 overflow-y-auto">
          {navGroups.map((group) => (
            <div key={group.groupLabel} className="space-y-1.5">
              {!isSidebarCollapsed && (
                <div className="px-2 pb-0.5 flex items-center gap-2">
                  <span className="font-mono text-[9px] font-black uppercase tracking-widest text-slate-500">
                    {group.groupLabel}
                  </span>
                  <span className="flex-1 border-b border-dashed border-slate-300" />
                </div>
              )}

              {group.items.map((tab) => {
                const isActive = activeTab === tab.id;
                const theme = SIDEBAR_ITEM_THEMES[tab.id];
                return (
                  <button
                    key={tab.id}
                    type="button"
                    title={tab.label}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center ${
                      isSidebarCollapsed ? "justify-center px-2 py-2" : "justify-between px-2.5 py-2"
                    } rounded-2xl font-mono text-xs border-2 transition-all duration-150 cursor-pointer group hover:-translate-y-0.5 active:translate-y-0 ${
                      isActive
                        ? `${theme.activeBtn} font-black`
                        : `${theme.inactiveBtn} font-bold`
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-xl border-[1.5px] flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                          isActive ? theme.iconBoxActive : theme.iconBoxInactive
                        }`}
                      >
                        <SidebarStationIcon tab={tab.id} />
                      </span>
                      {!isSidebarCollapsed && (
                        <span className="truncate tracking-tight">{tab.label}</span>
                      )}
                    </div>

                    {!isSidebarCollapsed && (
                      <span
                        className={`text-[9px] px-2 py-0.5 rounded-full font-mono font-black uppercase shrink-0 border ${
                          isActive
                            ? "bg-white text-slate-900 border-slate-900 shadow-2xs"
                            : theme.badgeInactive
                        }`}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Footer: Save All Edits + Sync + Live Website + Theme Switch + Admin User */}
        <div className="shrink-0">
          <div className="p-3 border-t-2 border-slate-900/15 dark:border-white/15 bg-white/45 dark:bg-white/[0.03] space-y-2">
            {isSidebarCollapsed ? (
              <div className="flex flex-col gap-1.5 items-center">
                <button
                  type="button"
                  onClick={() => void saveInstantly(portfolio, "All edits saved!")}
                  disabled={isSaving}
                  className="p-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 border-2 border-slate-900 dark:border-indigo-300 shadow-[2px_2px_0_#0f172a] text-white cursor-pointer transition-transform hover:-translate-y-0.5 disabled:opacity-50"
                  title="Save All Edits (Ctrl+S)"
                >
                  <Save className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await refreshData(true);
                    isDirtyRef.current = false;
                    setIsDirty(false);
                    setToastMessage("✦ Refreshed from cloud!");
                    setTimeout(() => setToastMessage(null), 2500);
                  }}
                  className="p-2 rounded-xl bg-sky-100/80 dark:bg-sky-950/60 hover:bg-sky-200 border-[1.5px] border-slate-900 dark:border-sky-400/50 shadow-[1.5px_1.5px_0_#0f172a] text-slate-900 dark:text-sky-200 cursor-pointer"
                  title="Sync from Cloud"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
                <Link
                  href="/"
                  target="_blank"
                  className="p-2 rounded-xl bg-white/80 dark:bg-white/10 hover:bg-indigo-100 border-[1.5px] border-slate-900 dark:border-white/25 shadow-[1.5px_1.5px_0_#0f172a] text-slate-900 dark:text-white cursor-pointer"
                  title="View Live Website"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => void saveInstantly(portfolio, "All edits saved!")}
                  disabled={isSaving}
                  className={`w-full py-2.5 px-3.5 rounded-full border-2 border-slate-900 dark:border-white/30 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#6366f1] hover:-translate-y-0.5 active:translate-y-0 font-mono text-xs font-black uppercase tracking-wider flex items-center justify-between transition-all cursor-pointer disabled:opacity-50 ${
                    isDirty
                      ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                      : "bg-emerald-500 hover:bg-emerald-600 text-white"
                  }`}
                  title="Save All Edits (Ctrl+S / Cmd+S)"
                >
                  <span className="flex items-center gap-2">
                    <Save className="w-3.5 h-3.5" />
                    <span>{isSaving ? "Saving..." : "Save All Edits"}</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white/20 text-[9px] font-black">
                    {isDirty ? "DRAFT" : "SYNCED"}
                  </span>
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={async () => {
                      await refreshData(true);
                      isDirtyRef.current = false;
                      setIsDirty(false);
                      setToastMessage("✦ Refreshed from cloud!");
                      setTimeout(() => setToastMessage(null), 2500);
                    }}
                    className="flex-1 py-1.5 px-2.5 rounded-full bg-sky-100/80 dark:bg-sky-950/60 hover:bg-sky-200 dark:hover:bg-sky-900/70 border-[1.5px] border-slate-900 dark:border-sky-400/50 shadow-[1.5px_1.5px_0_#0f172a] font-mono text-[10px] font-black text-slate-900 dark:text-sky-200 flex items-center justify-center gap-1 cursor-pointer transition-all hover:-translate-y-0.5"
                    title="Pull latest saved data from cloud"
                  >
                    <RefreshCw className="w-3 h-3 text-sky-700 dark:text-sky-300" />
                    <span>Sync</span>
                  </button>

                  <Link
                    href="/"
                    target="_blank"
                    className="flex-1 py-1.5 px-2.5 rounded-full bg-white/80 dark:bg-white/10 hover:bg-indigo-100 dark:hover:bg-white/20 border-[1.5px] border-slate-900 dark:border-white/25 shadow-[1.5px_1.5px_0_#0f172a] font-mono text-[10px] font-black text-slate-900 dark:text-white flex items-center justify-center gap-1 cursor-pointer transition-all hover:-translate-y-0.5"
                  >
                    <span>Live Site</span>
                    <ExternalLink className="w-3 h-3 text-indigo-700 dark:text-cyan-300" />
                  </Link>

                  <div className="scale-[0.82] origin-right shrink-0">
                    <ThemeToggle />
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Footer User / Logout */}
          <div className="p-3 border-t-2 border-slate-900/15 dark:border-white/15 bg-white/55 dark:bg-white/[0.04] flex items-center justify-between gap-2">
            {!isSidebarCollapsed && (
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-indigo-600 border-2 border-slate-900 dark:border-white/40 shadow-[1.5px_1.5px_0_#0f172a] flex items-center justify-center font-['Space_Grotesk'] text-xs font-black text-white shrink-0">
                  HA
                </div>
                <div className="min-w-0">
                  <span className="block font-mono text-xs font-black text-slate-900 dark:text-white truncate leading-tight">
                    {authUser?.name || portfolio.personal?.name || "Harsh Aryan"}
                  </span>
                  <span className="flex items-center gap-1 font-mono text-[9.5px] font-bold text-emerald-700 dark:text-emerald-400 truncate">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                    <span className="truncate">{authUser?.email || "Super Admin"}</span>
                  </span>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => void handleLogout()}
              className={`p-2 rounded-xl bg-rose-100/90 dark:bg-rose-950/60 hover:bg-rose-300 dark:hover:bg-rose-900 border-[1.5px] border-slate-900 dark:border-rose-400/50 shadow-[1.5px_1.5px_0_#0f172a] text-slate-900 dark:text-rose-200 transition-all hover:-translate-y-0.5 cursor-pointer ${
                isSidebarCollapsed ? "mx-auto" : ""
              }`}
              title="Log Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ── MAIN WORKSPACE (NO TOP BAR — FULL HEIGHT MODERN STUDIO) ── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <div
        className={`flex-1 flex flex-col min-h-screen transition-all duration-200 ${
          isSidebarCollapsed ? "md:ml-[84px]" : "md:ml-72"
        }`}
      >
        {/* Active Station Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full">
          {activeTab === "desktop-cover" && (
            <DesktopCoverStudioTab
              portfolio={portfolio}
              setPortfolio={setPortfolio}
              saveInstantly={saveInstantly}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === "mobile-cover" && (
            <MobileCoverStudioTab
              portfolio={portfolio}
              setPortfolio={setPortfolio}
              saveInstantly={saveInstantly}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === "about" && (
            <AboutTab
              portfolio={portfolio}
              setPortfolio={setPortfolio}
              saveInstantly={saveInstantly}
            />
          )}

          {activeTab === "career" && (
            <CareerTab
              portfolio={portfolio}
              setPortfolio={setPortfolio}
              saveInstantly={saveInstantly}
            />
          )}

          {activeTab === "projects" && (
            <ProjectsTab
              portfolio={portfolio}
              setPortfolio={setPortfolio}
              saveInstantly={saveInstantly}
            />
          )}

          {activeTab === "certificates" && (
            <CertificatesTab
              portfolio={portfolio}
              setPortfolio={setPortfolio}
              saveInstantly={saveInstantly}
            />
          )}

          {activeTab === "skills" && (
            <SkillsTab
              portfolio={portfolio}
              setPortfolio={setPortfolio}
              saveInstantly={saveInstantly}
            />
          )}

          {activeTab === "contact" && (
            <ContactTab
              portfolio={portfolio}
              setPortfolio={setPortfolio}
              saveInstantly={saveInstantly}
            />
          )}

          {activeTab === "inquiries" && (
            <InquiriesTab
              portfolio={portfolio}
              setPortfolio={setPortfolio}
              saveInstantly={saveInstantly}
            />
          )}
        </main>
      </div>
    </div>
  );
}
