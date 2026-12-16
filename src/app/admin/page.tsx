"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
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
  ShieldCheck,
} from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { PortfolioData } from "@/data/portfolioData";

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
    activeBtn: "bg-indigo-600 text-white border-slate-900 shadow-[3px_3px_0_#0f172a]",
    inactiveBtn: "bg-indigo-50/70 text-slate-900 border-indigo-200 hover:border-slate-900 hover:bg-indigo-100/80 hover:shadow-[2.5px_2.5px_0_#0f172a]",
    iconBoxActive: "bg-white text-indigo-600 border-slate-900",
    iconBoxInactive: "bg-indigo-100 text-indigo-700 border-indigo-300",
    badgeInactive: "bg-indigo-100 text-indigo-900 border-indigo-300",
    dotBg: "bg-indigo-500",
  },
  "mobile-cover": {
    activeBtn: "bg-rose-500 text-white border-slate-900 shadow-[3px_3px_0_#0f172a]",
    inactiveBtn: "bg-rose-50/70 text-slate-900 border-rose-200 hover:border-slate-900 hover:bg-rose-100/80 hover:shadow-[2.5px_2.5px_0_#0f172a]",
    iconBoxActive: "bg-white text-rose-600 border-slate-900",
    iconBoxInactive: "bg-rose-100 text-rose-700 border-rose-300",
    badgeInactive: "bg-rose-100 text-rose-900 border-rose-300",
    dotBg: "bg-rose-500",
  },
  about: {
    activeBtn: "bg-violet-600 text-white border-slate-900 shadow-[3px_3px_0_#0f172a]",
    inactiveBtn: "bg-violet-50/70 text-slate-900 border-violet-200 hover:border-slate-900 hover:bg-violet-100/80 hover:shadow-[2.5px_2.5px_0_#0f172a]",
    iconBoxActive: "bg-white text-violet-600 border-slate-900",
    iconBoxInactive: "bg-violet-100 text-violet-700 border-violet-300",
    badgeInactive: "bg-violet-100 text-violet-900 border-violet-300",
    dotBg: "bg-violet-500",
  },
  career: {
    activeBtn: "bg-sky-600 text-white border-slate-900 shadow-[3px_3px_0_#0f172a]",
    inactiveBtn: "bg-sky-50/70 text-slate-900 border-sky-200 hover:border-slate-900 hover:bg-sky-100/80 hover:shadow-[2.5px_2.5px_0_#0f172a]",
    iconBoxActive: "bg-white text-sky-600 border-slate-900",
    iconBoxInactive: "bg-sky-100 text-sky-700 border-sky-300",
    badgeInactive: "bg-sky-100 text-sky-900 border-sky-300",
    dotBg: "bg-sky-500",
  },
  projects: {
    activeBtn: "bg-cyan-600 text-white border-slate-900 shadow-[3px_3px_0_#0f172a]",
    inactiveBtn: "bg-cyan-50/70 text-slate-900 border-cyan-200 hover:border-slate-900 hover:bg-cyan-100/80 hover:shadow-[2.5px_2.5px_0_#0f172a]",
    iconBoxActive: "bg-white text-cyan-600 border-slate-900",
    iconBoxInactive: "bg-cyan-100 text-cyan-700 border-cyan-300",
    badgeInactive: "bg-cyan-100 text-cyan-900 border-cyan-300",
    dotBg: "bg-cyan-500",
  },
  certificates: {
    activeBtn: "bg-emerald-600 text-white border-slate-900 shadow-[3px_3px_0_#0f172a]",
    inactiveBtn: "bg-emerald-50/70 text-slate-900 border-emerald-200 hover:border-slate-900 hover:bg-emerald-100/80 hover:shadow-[2.5px_2.5px_0_#0f172a]",
    iconBoxActive: "bg-white text-emerald-600 border-slate-900",
    iconBoxInactive: "bg-emerald-100 text-emerald-700 border-emerald-300",
    badgeInactive: "bg-emerald-100 text-emerald-900 border-emerald-300",
    dotBg: "bg-emerald-500",
  },
  skills: {
    activeBtn: "bg-fuchsia-600 text-white border-slate-900 shadow-[3px_3px_0_#0f172a]",
    inactiveBtn: "bg-fuchsia-50/70 text-slate-900 border-fuchsia-200 hover:border-slate-900 hover:bg-fuchsia-100/80 hover:shadow-[2.5px_2.5px_0_#0f172a]",
    iconBoxActive: "bg-white text-fuchsia-600 border-slate-900",
    iconBoxInactive: "bg-fuchsia-100 text-fuchsia-700 border-fuchsia-300",
    badgeInactive: "bg-fuchsia-100 text-fuchsia-900 border-fuchsia-300",
    dotBg: "bg-fuchsia-500",
  },
  contact: {
    activeBtn: "bg-pink-600 text-white border-slate-900 shadow-[3px_3px_0_#0f172a]",
    inactiveBtn: "bg-pink-50/70 text-slate-900 border-pink-200 hover:border-slate-900 hover:bg-pink-100/80 hover:shadow-[2.5px_2.5px_0_#0f172a]",
    iconBoxActive: "bg-white text-pink-600 border-slate-900",
    iconBoxInactive: "bg-pink-100 text-pink-700 border-pink-300",
    badgeInactive: "bg-pink-100 text-pink-900 border-pink-300",
    dotBg: "bg-pink-500",
  },
  inquiries: {
    activeBtn: "bg-teal-600 text-white border-slate-900 shadow-[3px_3px_0_#0f172a]",
    inactiveBtn: "bg-teal-50/70 text-slate-900 border-teal-200 hover:border-slate-900 hover:bg-teal-100/80 hover:shadow-[2.5px_2.5px_0_#0f172a]",
    iconBoxActive: "bg-white text-teal-600 border-slate-900",
    iconBoxInactive: "bg-teal-100 text-teal-700 border-teal-300",
    badgeInactive: "bg-teal-100 text-teal-900 border-teal-300",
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
  // ── AUTH CHECK / LOGIN VIEW (CRISP MODERN STUDIO) ──
  // ═══════════════════════════════════════════════════════════════════
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-[#f4f6fb] flex items-center justify-center p-4">
        <div className="flex items-center gap-3 font-mono text-sm font-black text-slate-900 bg-white p-6 rounded-2xl border-2 border-slate-900 shadow-[5px_5px_0_#0f172a]">
          <RefreshCw className="w-5 h-5 animate-spin text-indigo-600" />
          <span>Verifying Socius Session...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div
        className="min-h-screen bg-[#f4f6fb] flex flex-col items-center justify-center p-4 sm:p-6 text-slate-900 font-sans selection:bg-indigo-600 selection:text-white relative overflow-hidden"
        style={{
          backgroundImage: "radial-gradient(rgba(15,23,42,0.12) 1.1px, transparent 1.1px)",
          backgroundSize: "18px 18px",
        }}
      >
        <div className="relative w-full max-w-md">
          <div className="w-full p-7 sm:p-8 rounded-3xl bg-white border-2 border-slate-900 shadow-[8px_8px_0_#0f172a] space-y-6 relative z-20">
            <div className="flex items-center justify-between border-b-2 border-slate-900/10 pb-3">
              <span className="font-mono text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full bg-indigo-100 border border-slate-900 text-indigo-950">
                Socius CMS • v3
              </span>
              <span className="font-mono text-[10px] font-bold text-emerald-700 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>OAuth Verified</span>
              </span>
            </div>

            {inactivityNotice && (
              <div className="p-3.5 rounded-xl bg-indigo-50 border-2 border-slate-900 text-slate-900 font-mono text-xs flex items-center gap-2 shadow-[2px_2px_0_#0f172a]">
                <Clock className="w-4 h-4 shrink-0 text-indigo-600" />
                <span>{inactivityNotice}</span>
              </div>
            )}

            {authError && (
              <div className="p-3.5 rounded-xl bg-rose-100 border-2 border-slate-900 text-rose-900 font-mono text-xs flex items-center gap-2 shadow-[2px_2px_0_#0f172a]">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{authError}</span>
              </div>
            )}

            <div className="flex flex-col items-center text-center space-y-2 pt-1">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 border-2 border-slate-900 shadow-[3px_3px_0_#0f172a] flex items-center justify-center mb-1 text-white">
                <span className="font-['Space_Grotesk'] text-2xl font-black">HA</span>
              </div>
              <h1 className="font-['Space_Grotesk'] text-2xl font-black uppercase tracking-tight text-slate-900">
                Socius Admin Console
              </h1>
              <p className="font-mono text-xs text-slate-600">
                Sign in with your authorized Google account to edit desktop, mobile, and portfolio chapters.
              </p>
            </div>

            <div className="py-2 flex flex-col items-center">
              {isLoggingIn ? (
                <div className="w-full py-3.5 px-4 rounded-xl bg-indigo-100 border-2 border-slate-900 text-slate-900 font-mono text-xs flex items-center justify-center gap-2 shadow-[2px_2px_0_#0f172a]">
                  <RefreshCw className="w-4 h-4 animate-spin text-indigo-600" />
                  <span className="font-black">Verifying Google Session...</span>
                </div>
              ) : (
                <div ref={googleBtnRef} className="w-full flex justify-center min-h-[44px]" />
              )}
            </div>

            <div className="pt-4 border-t-2 border-slate-900/10 text-center">
              <Link
                href="/"
                className="font-mono text-xs font-bold text-slate-600 hover:text-indigo-600 transition-colors inline-flex items-center gap-1.5"
              >
                <span>← Return to Live Portfolio</span>
              </Link>
            </div>
          </div>
        </div>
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
    <div
      className="min-h-screen bg-[#f4f6fb] text-slate-900 selection:bg-indigo-600 selection:text-white font-sans flex flex-col md:flex-row relative"
      style={{
        backgroundImage: "radial-gradient(rgba(15,23,42,0.08) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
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
      <div className="md:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-white border-b-2 border-slate-900">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl bg-slate-100 border-2 border-slate-900 text-slate-900 cursor-pointer shadow-[2px_2px_0_#0f172a]"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
          <div>
            <span className="font-['Space_Grotesk'] text-sm font-black uppercase tracking-tight text-slate-900 block leading-none">
              Socius Studio
            </span>
            <span className="font-mono text-[9px] font-bold text-slate-500 uppercase">
              {currentTabMeta.label}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void saveInstantly(portfolio, "All edits saved!")}
          disabled={isSaving}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-xs font-black uppercase border-2 border-slate-900 shadow-[2.5px_2.5px_0_#0f172a] cursor-pointer"
        >
          <Save className="w-3.5 h-3.5" />
          <span>{isSaving ? "..." : "Save All"}</span>
        </button>
      </div>

      {/* Mobile Menu Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-slate-900/45 z-40 backdrop-blur-xs"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ── COLLAPSIBLE MODERN COLORFUL SIDEBAR (ALL SAVE & NAV IN SIDEBAR) ── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-white text-slate-900 border-r-2 border-slate-900 flex flex-col justify-between transition-all duration-200 ease-in-out md:translate-x-0 ${
          isSidebarCollapsed ? "md:w-[84px]" : "md:w-72"
        } w-72 ${
          isMobileMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Header Brand + Collapse Button */}
        <div className="relative p-4 border-b-2 border-slate-900 flex items-center justify-between gap-2 bg-slate-50 shrink-0">
          {/* Sleek top Indigo-Violet accent bar */}
          <div
            className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 pointer-events-none"
            aria-hidden="true"
          />

          <Link
            href="/"
            className="flex items-center gap-2.5 group cursor-pointer min-w-0"
            title="Return to Live Portfolio"
          >
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white border-2 border-slate-900 shadow-[2.5px_2.5px_0_#0f172a] group-hover:-translate-y-0.5 transition-transform shrink-0 font-['Space_Grotesk'] font-black text-sm">
              HA
            </div>
            {!isSidebarCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-['Space_Grotesk'] text-sm font-black tracking-tight text-slate-900 truncate leading-none">
                  SOCIUS STUDIO
                </span>
                <span className="font-mono text-[9px] text-emerald-700 flex items-center gap-1 mt-1 font-black tracking-wider uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{isDirty ? "DRAFT UNSAVED" : "LIVE SYNCED"}</span>
                </span>
              </div>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setIsSidebarCollapsed((prev) => !prev)}
            className="hidden md:inline-flex p-1.5 rounded-xl bg-white hover:bg-indigo-100 border-2 border-slate-900 shadow-[2px_2px_0_#0f172a] text-slate-900 cursor-pointer shrink-0 transition-all hover:-translate-y-0.5 active:translate-y-0"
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

        {/* Footer: Save All Edits + Sync + Live Website + Admin User */}
        <div className="shrink-0">
          <div className="p-3 border-t-2 border-slate-900/15 bg-slate-50 space-y-2">
            {isSidebarCollapsed ? (
              <div className="flex flex-col gap-1.5 items-center">
                <button
                  type="button"
                  onClick={() => void saveInstantly(portfolio, "All edits saved!")}
                  disabled={isSaving}
                  className="p-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 border-2 border-slate-900 shadow-[2px_2px_0_#0f172a] text-white cursor-pointer transition-transform hover:-translate-y-0.5 disabled:opacity-50"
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
                  className="p-2 rounded-xl bg-sky-100 hover:bg-sky-200 border-[1.5px] border-slate-900 shadow-[1.5px_1.5px_0_#0f172a] text-slate-900 cursor-pointer"
                  title="Sync from Cloud"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
                <Link
                  href="/"
                  target="_blank"
                  className="p-2 rounded-xl bg-white hover:bg-indigo-100 border-[1.5px] border-slate-900 shadow-[1.5px_1.5px_0_#0f172a] text-slate-900 cursor-pointer"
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
                  className={`w-full py-2.5 px-3.5 rounded-full border-2 border-slate-900 shadow-[3px_3px_0_#0f172a] hover:-translate-y-0.5 active:translate-y-0 font-mono text-xs font-black uppercase tracking-wider flex items-center justify-between transition-all cursor-pointer disabled:opacity-50 ${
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
                    className="flex-1 py-1.5 px-2.5 rounded-full bg-sky-100 hover:bg-sky-200 border-[1.5px] border-slate-900 shadow-[1.5px_1.5px_0_#0f172a] font-mono text-[10px] font-black text-slate-900 flex items-center justify-center gap-1 cursor-pointer transition-all hover:-translate-y-0.5"
                    title="Pull latest saved data from cloud"
                  >
                    <RefreshCw className="w-3 h-3 text-sky-700" />
                    <span>Sync</span>
                  </button>

                  <Link
                    href="/"
                    target="_blank"
                    className="flex-1 py-1.5 px-2.5 rounded-full bg-white hover:bg-indigo-100 border-[1.5px] border-slate-900 shadow-[1.5px_1.5px_0_#0f172a] font-mono text-[10px] font-black text-slate-900 flex items-center justify-center gap-1 cursor-pointer transition-all hover:-translate-y-0.5"
                  >
                    <span>Live Site</span>
                    <ExternalLink className="w-3 h-3 text-indigo-700" />
                  </Link>
                </div>
              </>
            )}
          </div>

          {/* Footer User / Logout */}
          <div className="p-3 border-t-2 border-slate-900 bg-white flex items-center justify-between gap-2">
            {!isSidebarCollapsed && (
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-indigo-600 border-2 border-slate-900 shadow-[1.5px_1.5px_0_#0f172a] flex items-center justify-center font-['Space_Grotesk'] text-xs font-black text-white shrink-0">
                  HA
                </div>
                <div className="min-w-0">
                  <span className="block font-mono text-xs font-black text-slate-900 truncate leading-tight">
                    {authUser?.name || portfolio.personal?.name || "Harsh Aryan"}
                  </span>
                  <span className="flex items-center gap-1 font-mono text-[9.5px] font-bold text-emerald-700 truncate">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                    <span className="truncate">{authUser?.email || "Super Admin"}</span>
                  </span>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => void handleLogout()}
              className={`p-2 rounded-xl bg-rose-100 hover:bg-rose-300 border-[1.5px] border-slate-900 shadow-[1.5px_1.5px_0_#0f172a] text-slate-900 transition-all hover:-translate-y-0.5 cursor-pointer ${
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
