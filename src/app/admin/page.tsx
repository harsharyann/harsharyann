"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import {
  Inbox,
  Monitor,
  Phone,
  User,
  Briefcase,
  FolderGit2,
  Award,
  Code2,
  Send,
  LogOut,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  Menu,
  X,
  ExternalLink,
  Save,
  Clock,
  Download,
  Upload,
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
    activeBtn: "bg-amber-300 text-black border-black shadow-[3px_3px_0_#000]",
    inactiveBtn: "bg-amber-50/75 text-stone-900 border-amber-300/70 hover:border-black hover:bg-amber-200/70 hover:shadow-[2.5px_2.5px_0_#000]",
    iconBoxActive: "bg-black text-amber-300 border-black",
    iconBoxInactive: "bg-amber-200/90 text-amber-900 border-amber-400",
    badgeInactive: "bg-amber-100 text-amber-900 border-amber-300",
    dotBg: "bg-amber-500",
  },
  "mobile-cover": {
    activeBtn: "bg-rose-300 text-black border-black shadow-[3px_3px_0_#000]",
    inactiveBtn: "bg-rose-50/75 text-stone-900 border-rose-300/70 hover:border-black hover:bg-rose-200/70 hover:shadow-[2.5px_2.5px_0_#000]",
    iconBoxActive: "bg-black text-rose-300 border-black",
    iconBoxInactive: "bg-rose-200/90 text-rose-900 border-rose-400",
    badgeInactive: "bg-rose-100 text-rose-900 border-rose-300",
    dotBg: "bg-rose-500",
  },
  about: {
    activeBtn: "bg-orange-300 text-black border-black shadow-[3px_3px_0_#000]",
    inactiveBtn: "bg-orange-50/75 text-stone-900 border-orange-300/70 hover:border-black hover:bg-orange-200/70 hover:shadow-[2.5px_2.5px_0_#000]",
    iconBoxActive: "bg-black text-orange-300 border-black",
    iconBoxInactive: "bg-orange-200/90 text-orange-900 border-orange-400",
    badgeInactive: "bg-orange-100 text-orange-900 border-orange-300",
    dotBg: "bg-orange-500",
  },
  career: {
    activeBtn: "bg-sky-300 text-black border-black shadow-[3px_3px_0_#000]",
    inactiveBtn: "bg-sky-50/75 text-stone-900 border-sky-300/70 hover:border-black hover:bg-sky-200/70 hover:shadow-[2.5px_2.5px_0_#000]",
    iconBoxActive: "bg-black text-sky-300 border-black",
    iconBoxInactive: "bg-sky-200/90 text-sky-900 border-sky-400",
    badgeInactive: "bg-sky-100 text-sky-900 border-sky-300",
    dotBg: "bg-sky-500",
  },
  projects: {
    activeBtn: "bg-indigo-300 text-black border-black shadow-[3px_3px_0_#000]",
    inactiveBtn: "bg-indigo-50/75 text-stone-900 border-indigo-300/70 hover:border-black hover:bg-indigo-200/70 hover:shadow-[2.5px_2.5px_0_#000]",
    iconBoxActive: "bg-black text-indigo-300 border-black",
    iconBoxInactive: "bg-indigo-200/90 text-indigo-900 border-indigo-400",
    badgeInactive: "bg-indigo-100 text-indigo-900 border-indigo-300",
    dotBg: "bg-indigo-500",
  },
  certificates: {
    activeBtn: "bg-emerald-300 text-black border-black shadow-[3px_3px_0_#000]",
    inactiveBtn: "bg-emerald-50/75 text-stone-900 border-emerald-300/70 hover:border-black hover:bg-emerald-200/70 hover:shadow-[2.5px_2.5px_0_#000]",
    iconBoxActive: "bg-black text-emerald-300 border-black",
    iconBoxInactive: "bg-emerald-200/90 text-emerald-900 border-emerald-400",
    badgeInactive: "bg-emerald-100 text-emerald-900 border-emerald-300",
    dotBg: "bg-emerald-500",
  },
  skills: {
    activeBtn: "bg-violet-300 text-black border-black shadow-[3px_3px_0_#000]",
    inactiveBtn: "bg-violet-50/75 text-stone-900 border-violet-300/70 hover:border-black hover:bg-violet-200/70 hover:shadow-[2.5px_2.5px_0_#000]",
    iconBoxActive: "bg-black text-violet-300 border-black",
    iconBoxInactive: "bg-violet-200/90 text-violet-900 border-violet-400",
    badgeInactive: "bg-violet-100 text-violet-900 border-violet-300",
    dotBg: "bg-violet-500",
  },
  contact: {
    activeBtn: "bg-pink-300 text-black border-black shadow-[3px_3px_0_#000]",
    inactiveBtn: "bg-pink-50/75 text-stone-900 border-pink-300/70 hover:border-black hover:bg-pink-200/70 hover:shadow-[2.5px_2.5px_0_#000]",
    iconBoxActive: "bg-black text-pink-300 border-black",
    iconBoxInactive: "bg-pink-200/90 text-pink-900 border-pink-400",
    badgeInactive: "bg-pink-100 text-pink-900 border-pink-300",
    dotBg: "bg-pink-500",
  },
  inquiries: {
    activeBtn: "bg-teal-300 text-black border-black shadow-[3px_3px_0_#000]",
    inactiveBtn: "bg-teal-50/75 text-stone-900 border-teal-300/70 hover:border-black hover:bg-teal-200/70 hover:shadow-[2.5px_2.5px_0_#000]",
    iconBoxActive: "bg-black text-teal-300 border-black",
    iconBoxInactive: "bg-teal-200/90 text-teal-900 border-teal-400",
    badgeInactive: "bg-teal-100 text-teal-900 border-teal-300",
    dotBg: "bg-teal-500",
  },
};

interface NavGroup {
  groupLabel: string;
  items: {
    id: AdminTab;
    label: string;
    shortLabel: string;
    icon: React.ComponentType<{ className?: string }>;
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

  // Export Store Backup JSON
  const handleExportStore = () => {
    try {
      const current = portfolioRef.current;
      const jsonStr = JSON.stringify(current, null, 2);
      const blob = new Blob([jsonStr], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "portfolio-store.json";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setToastMessage("✦ Portfolio store JSON exported!");
      setTimeout(() => setToastMessage(null), 3000);
    } catch {
      alert("Failed to export JSON store.");
    }
  };

  // Import Store Backup JSON
  const handleImportStore = (file: File) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const parsed = JSON.parse(e.target?.result as string) as PortfolioData;
        if (!parsed || !parsed.personal) {
          alert("Invalid portfolio store JSON: missing personal data.");
          return;
        }
        setPortfolio(parsed);
        portfolioRef.current = parsed;
        await saveInstantly(parsed, "Backup store imported & saved!");
      } catch {
        alert("Failed to parse JSON file.");
      }
    };
    reader.readAsText(file);
  };

  // ═══════════════════════════════════════════════════════════════════
  // ── AUTH CHECK / LOGIN VIEW (CRISP NEO-BRUTALIST INK & PAPER) ──
  // ═══════════════════════════════════════════════════════════════════
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-[#f6f1e7] flex items-center justify-center p-4">
        <div className="flex items-center gap-3 font-mono text-sm font-black text-stone-900 bg-[#fffdf8] p-6 rounded-2xl border-2 border-black shadow-[5px_5px_0_#000]">
          <RefreshCw className="w-5 h-5 animate-spin text-amber-600" />
          <span>Verifying Socius Session...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div
        className="min-h-screen bg-[#f6f1e7] flex flex-col items-center justify-center p-4 sm:p-6 text-stone-900 font-sans selection:bg-amber-300 selection:text-black relative overflow-hidden"
        style={{
          backgroundImage: "radial-gradient(rgba(0,0,0,0.12) 1.1px, transparent 1.1px)",
          backgroundSize: "18px 18px",
        }}
      >
        <div className="relative w-full max-w-md">
          <div className="w-full p-7 sm:p-8 rounded-3xl bg-[#fffdf8] border-[2.5px] border-black shadow-[8px_8px_0_#000] space-y-6 relative z-20">
            <div className="flex items-center justify-between border-b-2 border-black/10 pb-3">
              <span className="font-mono text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full bg-amber-200 border border-black text-black">
                Socius CMS • v2
              </span>
              <span className="font-mono text-[10px] font-bold text-emerald-700 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>OAuth Verified</span>
              </span>
            </div>

            {inactivityNotice && (
              <div className="p-3.5 rounded-xl bg-amber-100 border-2 border-black text-stone-900 font-mono text-xs flex items-center gap-2 shadow-[2px_2px_0_#000]">
                <Clock className="w-4 h-4 shrink-0 text-amber-700" />
                <span>{inactivityNotice}</span>
              </div>
            )}

            {authError && (
              <div className="p-3.5 rounded-xl bg-rose-100 border-2 border-black text-rose-900 font-mono text-xs flex items-center gap-2 shadow-[2px_2px_0_#000]">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{authError}</span>
              </div>
            )}

            <div className="flex flex-col items-center text-center space-y-2 pt-1">
              <div className="w-14 h-14 rounded-2xl bg-amber-300 border-2 border-black shadow-[3px_3px_0_#000] flex items-center justify-center mb-1">
                <span className="font-['Space_Grotesk'] text-2xl font-black">HA</span>
              </div>
              <h1 className="font-['Space_Grotesk'] text-2xl font-black uppercase tracking-tight text-stone-900">
                Socius Admin Console
              </h1>
              <p className="font-mono text-xs text-stone-600">
                Sign in with your authorized Google account to edit desktop, mobile, and portfolio chapters.
              </p>
            </div>

            <div className="py-2 flex flex-col items-center">
              {isLoggingIn ? (
                <div className="w-full py-3.5 px-4 rounded-xl bg-amber-200 border-2 border-black text-black font-mono text-xs flex items-center justify-center gap-2 shadow-[2px_2px_0_#000]">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span className="font-black">Verifying Google Session...</span>
                </div>
              ) : (
                <div ref={googleBtnRef} className="w-full flex justify-center min-h-[44px]" />
              )}
            </div>

            <div className="pt-4 border-t-2 border-black/10 text-center">
              <Link
                href="/"
                className="font-mono text-xs font-bold text-stone-600 hover:text-black transition-colors inline-flex items-center gap-1.5"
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
  // ── GROUPED NAVIGATION STATIONS (SEPARATE DESKTOP & MOBILE COVERS) ──
  // ═══════════════════════════════════════════════════════════════════
  const navGroups: NavGroup[] = [
    {
      groupLabel: "COVER & STAGE",
      items: [
        {
          id: "desktop-cover",
          label: "Desktop & Laptop Cover",
          shortLabel: "Desktop",
          icon: Monitor,
          badge: "PC / Laptop",
          accentBg: "bg-amber-300",
        },
        {
          id: "mobile-cover",
          label: "Mobile Phone Cover",
          shortLabel: "Mobile",
          icon: Phone,
          badge: "Phone Bento",
          accentBg: "bg-rose-300",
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
          icon: User,
          badge: "Ch. 01",
          accentBg: "bg-orange-300",
        },
        {
          id: "career",
          label: "Career & Roadmap",
          shortLabel: "Career",
          icon: Briefcase,
          badge: `${(portfolio.experiences || []).length} Roles`,
          accentBg: "bg-sky-300",
        },
        {
          id: "projects",
          label: "Projects Lab",
          shortLabel: "Projects",
          icon: FolderGit2,
          badge: `${(portfolio.projects || []).length} Builds`,
          accentBg: "bg-indigo-300",
        },
        {
          id: "certificates",
          label: "Certificates & Laurels",
          shortLabel: "Certs",
          icon: Award,
          badge: `${(portfolio.certificates || []).length} Certs`,
          accentBg: "bg-emerald-300",
        },
        {
          id: "skills",
          label: "Technical Arsenal",
          shortLabel: "Skills",
          icon: Code2,
          badge: `${(portfolio.skills || []).length} Stacks`,
          accentBg: "bg-violet-300",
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
          icon: Send,
          badge: "Ch. 04",
          accentBg: "bg-pink-300",
        },
        {
          id: "inquiries",
          label: "Inquiries Mailbox",
          shortLabel: "Inbox",
          icon: Inbox,
          badge: "Mailbox",
          accentBg: "bg-teal-300",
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
      className="min-h-screen bg-[#f6f1e7] text-stone-900 selection:bg-amber-300 selection:text-black font-sans flex flex-col md:flex-row relative"
      style={{
        backgroundImage: "radial-gradient(rgba(0,0,0,0.065) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      {/* ── FLOATING STATUS TOASTS ── */}
      {isSaving && !toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-amber-300 text-black font-mono text-xs font-black uppercase tracking-wider shadow-[4px_4px_0_#000] border-2 border-black">
          <RefreshCw className="w-4 h-4 animate-spin text-black shrink-0" />
          <span>Saving &amp; Syncing...</span>
        </div>
      )}

      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-black text-white font-mono text-xs font-bold shadow-[4px_4px_0_#f59e0b] border-2 border-black">
          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {saveError && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-rose-600 text-white font-mono text-xs font-bold shadow-[4px_4px_0_#000] border-2 border-black">
          <AlertCircle className="w-4 h-4 text-white shrink-0" />
          <span>{saveError}</span>
        </div>
      )}

      {/* ── MOBILE TOP HEADER ── */}
      <div className="md:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-[#fffdf8] border-b-2 border-black">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl bg-[#faf7f0] border-2 border-black text-black cursor-pointer shadow-[2px_2px_0_#000]"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
          <div>
            <span className="font-['Space_Grotesk'] text-sm font-black uppercase tracking-tight text-stone-900 block leading-none">
              Socius Studio
            </span>
            <span className="font-mono text-[9px] font-bold text-stone-500 uppercase">
              {currentTabMeta.label}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void saveInstantly(portfolio, "All changes saved!")}
          disabled={isSaving}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-300 hover:bg-amber-400 text-black font-mono text-xs font-black uppercase border-2 border-black shadow-[2.5px_2.5px_0_#000] cursor-pointer"
        >
          <Save className="w-3.5 h-3.5" />
          <span>{isSaving ? "..." : "Save"}</span>
        </button>
      </div>

      {/* Mobile Menu Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/40 z-40 backdrop-blur-xs"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ── COLLAPSIBLE COLORFUL NEO-BRUTALIST SIDEBAR ── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-[#fffdf8] text-stone-900 border-r-2 border-black flex flex-col justify-between transition-all duration-200 ease-in-out md:translate-x-0 ${
          isSidebarCollapsed ? "md:w-[84px]" : "md:w-72"
        } w-72 ${
          isMobileMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Header Brand + Collapse Button */}
        <div className="relative p-4 border-b-2 border-black flex items-center justify-between gap-2 bg-[#faf7f0] shrink-0">
          {/* Playful top washi tape strip matching MagazineNav */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1.5 bg-amber-400 border-x border-b border-black/40 rounded-b-xs pointer-events-none"
            aria-hidden="true"
          />

          <Link
            href="/"
            className="flex items-center gap-2.5 group cursor-pointer min-w-0"
            title="Return to Live Portfolio"
          >
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-amber-300 text-black border-2 border-black shadow-[2.5px_2.5px_0_#000] group-hover:-translate-y-0.5 transition-transform shrink-0 font-['Space_Grotesk'] font-black text-sm">
              HA
            </div>
            {!isSidebarCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-['Space_Grotesk'] text-sm font-black tracking-tight text-stone-900 truncate leading-none">
                  SOCIUS STUDIO
                </span>
                <span className="font-mono text-[9px] text-emerald-700 flex items-center gap-1 mt-1 font-black tracking-wider uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>LIVE SYNCED</span>
                </span>
              </div>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setIsSidebarCollapsed((prev) => !prev)}
            className="hidden md:inline-flex p-1.5 rounded-xl bg-white hover:bg-amber-300 border-2 border-black shadow-[2px_2px_0_#000] text-black cursor-pointer shrink-0 transition-all hover:-translate-y-0.5 active:translate-y-0"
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
                  <span className="font-mono text-[9px] font-black uppercase tracking-widest text-stone-500">
                    {group.groupLabel}
                  </span>
                  <span className="flex-1 border-b border-dashed border-black/15" />
                </div>
              )}

              {group.items.map((tab) => {
                const Icon = tab.icon;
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
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      {!isSidebarCollapsed && (
                        <span className="truncate tracking-tight">{tab.label}</span>
                      )}
                    </div>

                    {!isSidebarCollapsed && (
                      <span
                        className={`text-[9px] px-2 py-0.5 rounded-full font-mono font-black uppercase shrink-0 border ${
                          isActive
                            ? "bg-white text-black border-black shadow-2xs"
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

        {/* Footer: View Live Site Pill, Backup Export/Import & Super Admin */}
        <div className="shrink-0">
          {/* Live Site + Backup Controls */}
          <div className="p-3 border-t-2 border-black/15 bg-[#faf7f0] space-y-2">
            {isSidebarCollapsed ? (
              <div className="flex flex-col gap-1.5 items-center">
                <Link
                  href="/"
                  target="_blank"
                  className="p-2 rounded-full bg-amber-300 hover:bg-amber-400 border-2 border-black shadow-[2px_2px_0_#000] text-black cursor-pointer transition-transform hover:-translate-y-0.5"
                  title="View Live Website"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={handleExportStore}
                  className="p-2 rounded-xl bg-sky-100 hover:bg-sky-200 border-[1.5px] border-black shadow-[1.5px_1.5px_0_#000] text-black cursor-pointer"
                  title="Export JSON Backup"
                >
                  <Download className="w-3.5 h-3.5" />
                </button>
                <label
                  className="p-2 rounded-xl bg-emerald-100 hover:bg-emerald-200 border-[1.5px] border-black shadow-[1.5px_1.5px_0_#000] text-black cursor-pointer"
                  title="Import JSON Backup"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <input
                    type="file"
                    accept="application/json"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleImportStore(f);
                      e.target.value = "";
                    }}
                    className="hidden"
                  />
                </label>
              </div>
            ) : (
              <>
                <Link
                  href="/"
                  target="_blank"
                  className="w-full py-2 px-3 rounded-full bg-white hover:bg-amber-300 border-2 border-black shadow-[2.5px_2.5px_0_#000] hover:-translate-y-0.5 active:translate-y-0 font-mono text-[11px] font-black uppercase tracking-wide text-black flex items-center justify-between transition-all cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>View Live Website</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleExportStore}
                    className="flex-1 py-1.5 px-2 rounded-xl bg-sky-100/90 hover:bg-sky-200 border-[1.5px] border-black shadow-[1.5px_1.5px_0_#000] font-mono text-[10px] font-black text-stone-900 flex items-center justify-center gap-1 cursor-pointer transition-all hover:-translate-y-0.5"
                  >
                    <Download className="w-3 h-3 text-sky-800" />
                    <span>Export</span>
                  </button>
                  <label className="flex-1 py-1.5 px-2 rounded-xl bg-emerald-100/90 hover:bg-emerald-200 border-[1.5px] border-black shadow-[1.5px_1.5px_0_#000] font-mono text-[10px] font-black text-stone-900 flex items-center justify-center gap-1 cursor-pointer transition-all hover:-translate-y-0.5">
                    <Upload className="w-3 h-3 text-emerald-800" />
                    <span>Import</span>
                    <input
                      type="file"
                      accept="application/json"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleImportStore(f);
                        e.target.value = "";
                      }}
                      className="hidden"
                    />
                  </label>
                </div>
              </>
            )}
          </div>

          {/* Footer User / Logout */}
          <div className="p-3 border-t-2 border-black bg-white flex items-center justify-between gap-2">
            {!isSidebarCollapsed && (
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-amber-300 border-2 border-black shadow-[1.5px_1.5px_0_#000] flex items-center justify-center font-['Space_Grotesk'] text-xs font-black text-black shrink-0">
                  HA
                </div>
                <div className="min-w-0">
                  <span className="block font-mono text-xs font-black text-stone-900 truncate leading-tight">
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
              className={`p-2 rounded-xl bg-rose-100 hover:bg-rose-300 border-[1.5px] border-black shadow-[1.5px_1.5px_0_#000] text-black transition-all hover:-translate-y-0.5 cursor-pointer ${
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
      {/* ── MAIN WORKSPACE WITH STICKY GLOBAL COMMAND BAR ── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <div
        className={`flex-1 flex flex-col min-h-screen transition-all duration-200 ${
          isSidebarCollapsed ? "md:ml-[84px]" : "md:ml-72"
        }`}
      >
        {/* Sticky Desktop Command Bar */}
        <header className="hidden md:flex sticky top-0 z-30 items-center justify-between gap-4 px-6 lg:px-8 py-3 bg-[#fffdf8]/95 backdrop-blur-md border-b-2 border-black">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={`px-3 py-1 rounded-full border-2 border-black shadow-[2px_2px_0_#000] font-mono text-[10px] font-black uppercase ${currentTabMeta.accentBg}`}
            >
              {currentTabMeta.groupLabel}
            </span>
            <h1 className="font-['Space_Grotesk'] text-base font-black uppercase tracking-tight text-stone-900 truncate">
              {currentTabMeta.label}
            </h1>
            {isDirty ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-200 border-[1.5px] border-black font-mono text-[10px] font-black text-black shadow-[1.5px_1.5px_0_#000]">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-600 animate-ping" />
                <span>Unsaved Draft</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 border-[1.5px] border-emerald-700/40 font-mono text-[10px] font-black text-emerald-800">
                ✓ Synced
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={async () => {
                await refreshData(true);
                isDirtyRef.current = false;
                setIsDirty(false);
                setToastMessage("✦ Refreshed from cloud!");
                setTimeout(() => setToastMessage(null), 2500);
              }}
              className="px-3 py-1.5 rounded-full bg-sky-100 hover:bg-sky-200 border-2 border-black font-mono text-xs font-black text-stone-900 inline-flex items-center gap-1.5 shadow-[2px_2px_0_#000] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
              title="Pull latest saved data from cloud/store"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Sync</span>
            </button>

            <Link
              href="/"
              target="_blank"
              className="px-3.5 py-1.5 rounded-full bg-white hover:bg-violet-200 border-2 border-black font-mono text-xs font-black text-stone-900 inline-flex items-center gap-1.5 shadow-[2px_2px_0_#000] hover:-translate-y-0.5 active:translate-y-0 transition-all"
            >
              <span>Live Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => void saveInstantly(portfolio, "All changes saved!")}
              disabled={isSaving}
              className="px-4 py-1.5 rounded-full bg-amber-300 hover:bg-amber-400 text-black font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[2.5px_2.5px_0_#000] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer inline-flex items-center gap-1.5 disabled:opacity-50"
              title="Save Changes (Ctrl+S / Cmd+S)"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSaving ? "Saving..." : "Save Changes"}</span>
            </button>
          </div>
        </header>

        {/* Active Station Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full">
          {activeTab === "desktop-cover" && (
            <DesktopCoverStudioTab
              portfolio={portfolio}
              setPortfolio={setPortfolio}
              saveInstantly={saveInstantly}
            />
          )}

          {activeTab === "mobile-cover" && (
            <MobileCoverStudioTab
              portfolio={portfolio}
              setPortfolio={setPortfolio}
              saveInstantly={saveInstantly}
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
