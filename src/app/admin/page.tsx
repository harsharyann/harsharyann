"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  RefreshCw,
  CheckCircle,
  AlertCircle,
  Menu,
  X,
  Save,
  Clock,
  Sun,
  Moon,
  Mail,
  MailOpen,
  Check,
  CheckCheck,
  Eye,
  ChevronUp,
  LayoutTemplate,
  User,
  Cpu,
  Briefcase,
  FolderGit2,
  Award,
  Radio,
  Inbox,
  Sparkles,
  PanelLeftClose,
  PanelLeftOpen,
  ArrowUpRight,
  LogOut,
  CloudDownload,
  FileText,
} from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { PortfolioData } from "@/data/portfolioData";
import { useTheme } from "@/components/ThemeProvider";
import { getReadableInkOnHex, usePhotoPalette } from "@/lib/colorExtractor";
import type { ContactMessage } from "./shared";
import { SocialPlatformIcon } from "@/components/SocialIcons";
import { resolveVisibleSocialLinks } from "@/lib/socialLinks";

// Modular Tabs
import { InquiriesTab } from "./tabs/InquiriesTab";
import { DesktopCoverStudioTab } from "./tabs/DesktopCoverStudioTab";
import { AboutTab } from "./tabs/AboutTab";
import { ExperienceTab } from "./tabs/ExperienceTab";
import { ProjectsTab } from "./tabs/ProjectsTab";
import { CertificatesTab } from "./tabs/CertificatesTab";
import { SkillsTab } from "./tabs/SkillsTab";
import { CustomSectionsTab } from "./tabs/CustomSectionsTab";
import { ContactTab } from "./tabs/ContactTab";
import { ResumeTab } from "./tabs/ResumeTab";
import {
  AdminPwaGuideModal,
  cleanupAdminPwa,
  useAdminPwaInstall,
} from "./AdminPwaInstall";

export type AdminTab =
  | "desktop-cover"
  | "mobile-cover"
  | "about"
  | "experience"
  | "projects"
  | "certificates"
  | "skills"
  | "custom-sections"
  | "contact"
  | "inquiries"
  | "resume";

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
  accentHex: string;
  dotBg: string;
  lightIconBg: string;
}

const SIDEBAR_ITEM_THEMES: Record<AdminTab, SidebarTheme> = {
  "desktop-cover": {
    accentHex: "#6366f1",
    dotBg: "bg-[#6366f1]",
    lightIconBg: "bg-[#6366f1]/12 text-[#4f46e5] dark:bg-[#6366f1]/25 dark:text-[#a5b4fc]",
  },
  "mobile-cover": {
    accentHex: "#f472b6",
    dotBg: "bg-[#f472b6]",
    lightIconBg: "bg-[#f472b6]/15 text-[#be185d] dark:bg-[#f472b6]/25 dark:text-[#f9a8d4]",
  },
  about: {
    accentHex: "#8b5cf6",
    dotBg: "bg-violet-500",
    lightIconBg: "bg-violet-500/12 text-violet-700 dark:bg-violet-500/25 dark:text-violet-300",
  },
  skills: {
    accentHex: "#fb923c",
    dotBg: "bg-[#fb923c]",
    lightIconBg: "bg-[#fb923c]/16 text-[#c2410c] dark:bg-[#fb923c]/25 dark:text-[#fdba74]",
  },
  experience: {
    accentHex: "#06b6d4",
    dotBg: "bg-[#06b6d4]",
    lightIconBg: "bg-[#06b6d4]/14 text-[#0e7490] dark:bg-[#06b6d4]/25 dark:text-[#67e8f9]",
  },
  projects: {
    accentHex: "#10b981",
    dotBg: "bg-[#10b981]",
    lightIconBg: "bg-[#10b981]/14 text-[#047857] dark:bg-[#10b981]/25 dark:text-[#6ee7b7]",
  },
  certificates: {
    accentHex: "#fb923c",
    dotBg: "bg-[#fb923c]",
    lightIconBg: "bg-[#fb923c]/14 text-[#c2410c] dark:bg-[#fb923c]/25 dark:text-[#fdba74]",
  },
  contact: {
    accentHex: "#f472b6",
    dotBg: "bg-[#f472b6]",
    lightIconBg: "bg-[#f472b6]/14 text-[#be185d] dark:bg-[#f472b6]/25 dark:text-[#f9a8d4]",
  },
  inquiries: {
    accentHex: "#10b981",
    dotBg: "bg-[#10b981]",
    lightIconBg: "bg-[#10b981]/14 text-[#047857] dark:bg-[#10b981]/25 dark:text-[#6ee7b7]",
  },
  "custom-sections": {
    accentHex: "#fde047",
    dotBg: "bg-[#fde047]",
    lightIconBg: "bg-[#fde047]/30 text-[#854d0e] dark:bg-[#fde047]/20 dark:text-[#fde047]",
  },
  resume: {
    accentHex: "#003399",
    dotBg: "bg-[#003399]",
    lightIconBg: "bg-[#003399]/12 text-[#003399] dark:bg-[#6366f1]/25 dark:text-[#a5b4fc]",
  },
};

function normalizeTabHex(raw: string | undefined, fallback: string): string {
  const v = (raw || "").trim();
  if (/^#[0-9a-fA-F]{6}$/.test(v)) return v;
  if (/^#[0-9a-fA-F]{3}$/.test(v)) {
    const [, r, g, b] = v;
    return `#${r}${r}${g}${g}${b}${b}`;
  }
  return fallback;
}

/** Resolves each Admin tab's accent hex directly from the live main-page chapter/brand colors */
function resolveLiveTabAccent(
  tabId: AdminTab,
  personal: PortfolioData["personal"] | undefined,
  coverPhotoAccent: string
): string {
  switch (tabId) {
    case "desktop-cover":
    case "mobile-cover":
      return normalizeTabHex(
        personal?.coverNameAccentColor || personal?.coverRoleTrackColor || coverPhotoAccent,
        "#f59e0b"
      );
    case "about":
    case "skills":
      return normalizeTabHex(
        personal?.aboutChapterColor || personal?.aboutPersonaColor,
        "#f59e0b"
      );
    case "experience":
      return "#06b6d4";
    case "projects":
      return normalizeTabHex(personal?.projectsChapterColor, "#6366f1");
    case "certificates":
      return normalizeTabHex(personal?.certificatesChapterColor, "#10b981");
    case "contact":
    case "inquiries":
      return normalizeTabHex(personal?.contactChapterColor, "#f43f5e");
    case "resume":
      return normalizeTabHex(personal?.resumeCvAccent, "#003399");
    case "custom-sections":
      return "#fde047";
    default:
      return "#6366f1";
  }
}

function renderSidebarIcon(tabId: AdminTab, className = "w-4 h-4") {
  switch (tabId) {
    case "desktop-cover":
    case "mobile-cover":
      return <LayoutTemplate className={className} />;
    case "about":
      return <User className={className} />;
    case "skills":
      return <Cpu className={className} />;
    case "experience":
      return <Briefcase className={className} />;
    case "projects":
      return <FolderGit2 className={className} />;
    case "certificates":
      return <Award className={className} />;
    case "contact":
      return <Radio className={className} />;
    case "inquiries":
      return <Inbox className={className} />;
    case "custom-sections":
      return <Sparkles className={className} />;
    case "resume":
      return <FileText className={className} />;
  }
}

interface NavGroup {
  chapterNum?: string;
  groupLabel: string;
  items: {
    id: AdminTab;
    label: string;
    shortLabel: string;
    count?: number | string;
    badge: string;
  }[];
}

export default function AdminPage() {
  const { data: initialData, updateData, refreshData } = usePortfolio();
  const { theme, toggleTheme } = useTheme();
  const isLightTheme = theme === "light";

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
  const coverPhotoSrc =
    portfolio.personal?.coverPhotoUrl ||
    portfolio.personal?.desktopPhotoUrl ||
    portfolio.personal?.mobilePhotoUrl ||
    "";
  const coverPhotoPalette = usePhotoPalette(coverPhotoSrc || undefined);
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
  const [inboxMessages, setInboxMessages] = useState<ContactMessage[]>([]);
  const [isMailTrayOpen, setIsMailTrayOpen] = useState(false);
  const [expandedMailId, setExpandedMailId] = useState<string | null>(null);
  const saveInFlightRef = useRef(false);
  const queuedSaveRef = useRef<{ data: PortfolioData; msg: string } | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const errorTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pwa = useAdminPwaInstall(isAuthenticated === true);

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

  // Poll / Sync Inquiries Mailbox summary for Bottom Mail Notification Pill
  const fetchInboxSummary = useCallback(async () => {
    try {
      const res = await fetch("/api/contact", {
        cache: "no-store",
        credentials: "include",
      });
      if (!res.ok) return;
      const json = await res.json();
      if (Array.isArray(json.messages)) {
        setInboxMessages(json.messages);
      }
    } catch {
      // ignore transient network check
    }
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;
    queueMicrotask(() => {
      void refreshData(true);
      void fetchInboxSummary();
    });
    const timer = setInterval(() => {
      void fetchInboxSummary();
    }, 30000);
    const onFocus = () => {
      void fetchInboxSummary();
    };
    window.addEventListener("focus", onFocus);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", onFocus);
    };
  }, [isAuthenticated, fetchInboxSummary, refreshData]);

  const markInboxRead = useCallback(async (id: string, read: boolean) => {
    setInboxMessages((prev) =>
      id === "all"
        ? prev.map((m) => ({ ...m, read }))
        : prev.map((m) => (m.id === id ? { ...m, read } : m))
    );
    try {
      await fetch("/api/contact", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ id, read }),
      });
    } catch {
      // ignore offline update error
    }
  }, []);

  const sortedInbox = React.useMemo(() => {
    return [...inboxMessages].sort((a, b) => {
      const ta = new Date(a.timestamp).getTime() || 0;
      const tb = new Date(b.timestamp).getTime() || 0;
      return tb - ta;
    });
  }, [inboxMessages]);

  const unseenMailCount = React.useMemo(
    () => sortedInbox.filter((m) => !m.read).length,
    [sortedInbox]
  );
  const latestUnseenMail = React.useMemo(
    () => sortedInbox.find((m) => !m.read) || sortedInbox[0] || null,
    [sortedInbox]
  );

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
      await cleanupAdminPwa();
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

  // Central Coalesced Instant Save Handler (prevents concurrent save races & keeps Live Site synced)
  const saveInstantly = useCallback(
    async (dataToSave?: PortfolioData, successMsg: string = "Saved to Portfolio!") => {
      const payload = dataToSave || portfolioRef.current;
      if (saveInFlightRef.current) {
        queuedSaveRef.current = { data: payload, msg: successMsg };
        return;
      }

      saveInFlightRef.current = true;
      setIsSaving(true);
      setSaveError("");

      let nextPayload: PortfolioData | undefined = payload;
      let nextMsg = successMsg;

      try {
        while (nextPayload) {
          const currentPayload = nextPayload;
          const currentMsg = nextMsg;
          queuedSaveRef.current = null;

          isDirtyRef.current = false;
          setIsDirty(false);

          const result = await updateData(currentPayload);
          if (result.success) {
            if (result.data && !isDirtyRef.current) {
              setPortfolioState(result.data);
              portfolioRef.current = result.data;
            }
            const displayMsg =
              currentMsg.includes("Supabase") || currentMsg.includes("cloud")
                ? currentMsg
                : `✦ ${currentMsg}`;
            setToastMessage(displayMsg);
            if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
            toastTimerRef.current = setTimeout(() => setToastMessage(null), 3000);
          } else {
            isDirtyRef.current = true;
            setIsDirty(true);
            const errorMsg = result.error || "Failed to save. Check admin session.";
            setSaveError(errorMsg);
            if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
            errorTimerRef.current = setTimeout(() => setSaveError(""), 5000);
            queuedSaveRef.current = null;
            break;
          }

          const pending = queuedSaveRef.current as { data: PortfolioData; msg: string } | null;
          nextPayload = pending ? pending.data : undefined;
          if (pending) nextMsg = pending.msg;
        }
      } catch (err: unknown) {
        isDirtyRef.current = true;
        setIsDirty(true);
        const msg = err instanceof Error ? err.message : "Error saving data.";
        setSaveError(msg);
        if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
        errorTimerRef.current = setTimeout(() => setSaveError(""), 5000);
      } finally {
        saveInFlightRef.current = false;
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
      <div className="admin-studio-shell min-h-screen flex items-center justify-center p-4">
        <div className="admin-liquid-card flex items-center gap-3 font-mono text-sm font-black text-[var(--foreground)] px-6 py-5 rounded-2xl">
          <RefreshCw className="w-5 h-5 animate-spin text-[var(--brand-indigo)] dark:text-[var(--brand-primary)]" />
          <span>Verifying Socius Session...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    const visibleLoginSocials = resolveVisibleSocialLinks(
      portfolio.socialLinks,
      portfolio.personal?.email
    );

    return (
      <div className="admin-studio-shell min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 text-[var(--foreground)] font-sans selection:bg-[var(--brand-primary)] selection:text-[#171717] relative overflow-hidden">
        {/* Top Navigation & Theme Toggle Bar */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-4 inset-x-4 sm:top-6 sm:inset-x-8 z-30 flex items-center justify-between pointer-events-none"
        >
          <Link
            href="/"
            className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[var(--surface)] border-[1.5px] border-[#171717] dark:border-white/30 shadow-[2.5px_2.5px_0_#171717] dark:shadow-[2.5px_2.5px_0_rgba(253,224,71,0.35)] font-mono text-xs font-black uppercase tracking-wider text-[var(--foreground)] hover:-translate-y-0.5 transition-all"
          >
            <span>← Portfolio</span>
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLightTheme ? "Switch to Dark Mode" : "Switch to Light Mode"}
            className="pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[var(--brand-primary)] border-[1.5px] border-[#171717] shadow-[2.5px_2.5px_0_#171717] font-mono text-xs font-black uppercase text-[#171717] hover:-translate-y-0.5 transition-all cursor-pointer"
            data-keep-ink
          >
            {isLightTheme ? (
              <>
                <Sun className="w-3.5 h-3.5" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5" />
                <span>Dark</span>
              </>
            )}
          </button>
        </motion.div>

        {/* Neo-Brutalist Drafting Studio Sign-In Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="relative w-full max-w-[410px]"
        >
          {/* Decorative Washi Tape Strip */}
          <div
            className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-24 h-5 bg-[#fde047]/90 border-[1.5px] border-[#171717] -rotate-2 z-30 shadow-[1.5px_1.5px_0_rgba(23,23,23,0.2)] rounded-[3px] pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-20 rounded-2xl bg-[var(--surface)] border-2 border-[#171717] dark:border-white/25 shadow-[6px_6px_0_#171717] dark:shadow-[6px_6px_0_rgba(253,224,71,0.28)] overflow-hidden">
            {/* Brand-Kit Accent Spine */}
            <div className="h-1.5 w-full flex" aria-hidden="true">
              <span className="flex-1 bg-[#fde047]" />
              <span className="flex-1 bg-[#6366f1]" />
              <span className="flex-1 bg-[#10b981]" />
              <span className="flex-1 bg-[#06b6d4]" />
              <span className="flex-1 bg-[#f472b6]" />
              <span className="flex-1 bg-[#fb923c]" />
            </div>

            <div className="p-7 sm:p-8 space-y-5 relative">
              {inactivityNotice && (
                <div className="p-3 rounded-xl bg-[#6366f1]/10 border-[1.5px] border-[#6366f1]/35 text-[var(--foreground)] font-mono text-xs flex items-center gap-2">
                  <Clock className="w-4 h-4 shrink-0 text-[#6366f1] dark:text-[#a5b4fc]" />
                  <span>{inactivityNotice}</span>
                </div>
              )}

              {authError && (
                <div className="p-3 rounded-xl bg-rose-500/12 border-[1.5px] border-rose-500/40 text-rose-700 dark:text-rose-200 font-mono text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 dark:text-rose-400" />
                  <span>{authError}</span>
                </div>
              )}

              {/* Monogram + Editorial Studio Title */}
              <div className="flex flex-col items-center text-center pt-1 gap-3">
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                  className="relative"
                >
                  <div className="w-18 h-18 rounded-2xl bg-[var(--background)] border-2 border-[#171717] dark:border-white/30 shadow-[4px_4px_0_#171717] dark:shadow-[4px_4px_0_#6366f1] flex items-center justify-center overflow-hidden p-1.5 relative z-10 -rotate-2">
                    <Image
                      src="/app-logo.png"
                      alt="Harsh Aryan Logo"
                      width={72}
                      height={72}
                      unoptimized
                      className="w-full h-full object-contain rounded-xl select-none"
                    />
                  </div>
                </motion.div>

                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#10b981]/15 border border-[#10b981]/40 font-mono text-[9.5px] font-black uppercase tracking-[0.14em] text-[#047857] dark:text-[#6ee7b7]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
                    Private Control Room
                  </span>
                  <h1
                    className="text-2xl font-extrabold tracking-[-0.03em] text-[var(--foreground)] leading-tight"
                    style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif" }}
                  >
                    Socius Studio
                  </h1>
                  <p className="font-mono text-[11px] text-[var(--muted-foreground)]">
                    harsharyann.me · Admin Access
                  </p>
                </div>
              </div>

              {/* Clean Google Login Dock */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.35 }}
                className="p-3.5 rounded-xl bg-[var(--background)] border-[1.5px] border-[var(--divider)] flex flex-col items-center"
              >
                {isLoggingIn ? (
                  <div className="w-full py-2.5 px-4 rounded-lg bg-[#6366f1]/15 border border-[#6366f1]/30 text-[var(--foreground)] font-mono text-xs flex items-center justify-center gap-2">
                    <RefreshCw className="w-4 h-4 animate-spin text-[#6366f1] dark:text-[#fde047]" />
                    <span className="font-black">Signing in...</span>
                  </div>
                ) : (
                  <div ref={googleBtnRef} className="w-full flex justify-center min-h-[44px]" />
                )}
              </motion.div>

              {/* Social Media Handles */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16, duration: 0.35 }}
                className="pt-4 border-t border-dashed border-[var(--divider)] flex flex-wrap items-center justify-center gap-2"
              >
                {visibleLoginSocials.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.platform === "email" ? undefined : "_blank"}
                    rel={item.platform === "email" ? undefined : "noopener noreferrer"}
                    aria-label={item.label}
                    title={item.label}
                    className="w-9 h-9 rounded-xl bg-[var(--background)] border-[1.5px] border-[#171717] dark:border-white/25 shadow-[2px_2px_0_#171717] dark:shadow-[2px_2px_0_rgba(255,255,255,0.16)] flex items-center justify-center text-[var(--foreground)] hover:bg-[var(--brand-primary)] hover:text-[#171717] hover:-translate-y-0.5 transition-all"
                  >
                    <SocialPlatformIcon platform={item.platform} className="w-4 h-4" />
                  </a>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════════
  // ── CHAPTER-WISE NAVIGATION STATIONS (01 -> 04 + CUSTOM SECTIONS) ──
  // ═══════════════════════════════════════════════════════════════════
  const projectCount = (portfolio.projects || []).length;
  const certCount = (portfolio.certificates || []).length;
  const expCount = (portfolio.experiences || []).length;
  const skillCount = (portfolio.skills || []).length;
  const customCount = (portfolio.customSections || []).length;

  const navGroups: NavGroup[] = [
    {
      chapterNum: "STAGE",
      groupLabel: "COVER",
      items: [
        {
          id: "desktop-cover",
          label: "Cover Studio",
          shortLabel: "Cover",
          badge: "Laptop & Phone",
        },
      ],
    },
    {
      chapterNum: "01",
      groupLabel: "IDENTITY & WORK",
      items: [
        {
          id: "about",
          label: "About & Bio",
          shortLabel: "About",
          badge: "Ch. 01",
        },
        {
          id: "skills",
          label: "Technical Arsenal",
          shortLabel: "Skills",
          count: skillCount,
          badge: `${skillCount} Stacks`,
        },
        {
          id: "experience",
          label: "Work & Journey",
          shortLabel: "Work",
          count: expCount,
          badge: `${expCount} Stops`,
        },
      ],
    },
    {
      chapterNum: "02",
      groupLabel: "BUILDS",
      items: [
        {
          id: "projects",
          label: "Projects Lab",
          shortLabel: "Projects",
          count: projectCount,
          badge: `${projectCount} Builds`,
        },
      ],
    },
    {
      chapterNum: "03",
      groupLabel: "CREDENTIALS",
      items: [
        {
          id: "certificates",
          label: "Certificates & Laurels",
          shortLabel: "Certs",
          count: certCount,
          badge: `${certCount} Certs`,
        },
      ],
    },
    {
      chapterNum: "04",
      groupLabel: "REACH & INBOX",
      items: [
        {
          id: "contact",
          label: "Station & Contact",
          shortLabel: "Contact",
          badge: "Ch. 04",
        },
        {
          id: "inquiries",
          label: "Inquiries Mailbox",
          shortLabel: "Inbox",
          count: unseenMailCount > 0 ? unseenMailCount : undefined,
          badge: unseenMailCount > 0 ? `${unseenMailCount} New` : "Mailbox",
        },
      ],
    },
    {
      chapterNum: "CV",
      groupLabel: "EUROPASS & EXTRAS",
      items: [
        {
          id: "resume",
          label: "Resume / CV Builder",
          shortLabel: "CV",
          badge: "A4 PDF",
        },
        {
          id: "custom-sections",
          label: "Chapters",
          shortLabel: "Chapters",
          count: 4 + customCount,
          badge: `${4 + customCount} Chapters`,
        },
      ],
    },
  ];

  const flatTabs = navGroups.flatMap((g) =>
    g.items.map((item) => ({ ...item, groupLabel: g.groupLabel, chapterNum: g.chapterNum }))
  );
  const currentTabMeta = flatTabs.find((t) => t.id === activeTab) || flatTabs[0];
  const adminAccent = resolveLiveTabAccent(
    currentTabMeta.id,
    portfolio.personal,
    coverPhotoPalette.dominant
  );
  const adminAccentInk = getReadableInkOnHex(adminAccent, "#FFFFFF", "#171717");
  const currentTabTheme = {
    ...SIDEBAR_ITEM_THEMES[currentTabMeta.id],
    accentHex: adminAccent,
  };

  return (
    <div
      className="admin-studio-shell min-h-screen text-[var(--foreground)] selection:bg-[var(--admin-accent)] selection:text-[var(--admin-accent-ink)] font-sans flex flex-col md:flex-row relative"
      style={
        {
          "--admin-accent": adminAccent,
          "--admin-accent-ink": adminAccentInk,
        } as React.CSSProperties
      }
    >
      <AdminPwaGuideModal
        open={pwa.showGuideModal}
        onClose={() => pwa.setShowGuideModal(false)}
        isIos={pwa.isIos}
      />

      {/* ── FLOATING STATUS TOASTS ── */}
      {isSaving && !toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#6366f1] text-white font-mono text-xs font-black uppercase tracking-wider border-[1.5px] border-[#171717] shadow-[3px_3px_0_#171717]">
          <RefreshCw className="w-3.5 h-3.5 animate-spin text-white shrink-0" />
          <span>Saving &amp; Syncing...</span>
        </div>
      )}

      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#171717] dark:bg-[var(--brand-primary)] text-white dark:text-[#171717] font-mono text-xs font-black border-[1.5px] border-[#171717] dark:border-[#171717] shadow-[3px_3px_0_rgba(253,224,71,0.85)] dark:shadow-[3px_3px_0_rgba(255,255,255,0.2)]">
          <CheckCircle className="w-4 h-4 text-[#10b981] dark:text-[#171717] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {saveError && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-rose-600 text-white font-mono text-xs font-black border-[1.5px] border-[#171717] shadow-[3px_3px_0_#171717]">
          <AlertCircle className="w-4 h-4 text-white shrink-0" />
          <span>{saveError}</span>
        </div>
      )}

      {/* ── MOBILE TOP HEADER ── */}
      <div className="md:hidden sticky top-0 z-40 flex items-center justify-between px-3.5 py-2.5 bg-[var(--surface)]/95 backdrop-blur-md border-b-[1.5px] border-[var(--border)]/20 dark:border-[var(--divider)]">
        <div className="flex items-center gap-2.5 min-w-0 pr-2">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-9 h-9 rounded-xl bg-[var(--background)] border-[1.5px] border-[#171717] dark:border-[var(--divider)] shadow-[2px_2px_0_#171717] dark:shadow-none text-[var(--foreground)] flex items-center justify-center cursor-pointer shrink-0"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
          <div className="min-w-0">
            <span
              className="text-sm font-extrabold tracking-[-0.02em] text-[var(--foreground)] block leading-none truncate"
              style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif" }}
            >
              Socius Studio
            </span>
            <div className="mt-1 flex items-center gap-1.5 min-w-0">
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: currentTabTheme.accentHex }}
              />
              <span className="font-mono text-[9.5px] font-bold text-[var(--muted-foreground)] uppercase truncate">
                {currentTabMeta.label}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLightTheme ? "Switch to Dark Mode" : "Switch to Light Mode"}
            title={isLightTheme ? "Switch to Dark Mode" : "Switch to Light Mode"}
            className="w-8.5 h-8.5 rounded-xl bg-[var(--background)] border-[1.5px] border-[var(--border)]/25 dark:border-[var(--divider)] text-[var(--foreground)] inline-flex items-center justify-center cursor-pointer"
          >
            {isLightTheme ? <Sun className="w-3.5 h-3.5 text-amber-500" /> : <Moon className="w-3.5 h-3.5 text-[var(--brand-primary)]" />}
          </button>
          <button
            type="button"
            onClick={() => void saveInstantly(portfolio, "All edits saved!")}
            disabled={isSaving}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--brand-primary)] border-[1.5px] border-[#171717] shadow-[2px_2px_0_#171717] text-[#171717] font-mono text-[11px] font-black uppercase cursor-pointer"
            data-keep-ink
          >
            <Save className="w-3.5 h-3.5" />
            <span>{isSaving ? "..." : "Save"}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-[#0d0e15]/50 z-40 backdrop-blur-[2px]"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ── LEFT LIQUID-GLASS SIDEBAR RAIL (Matches Mobile Bottom Dock) ── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <aside
        className={`fixed z-50 top-2.5 bottom-2.5 left-2.5 rounded-3xl md:top-3 md:bottom-3 md:left-3 overflow-hidden backdrop-blur-2xl text-[var(--foreground)] border-2 flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isSidebarCollapsed ? "md:w-[76px]" : "md:w-[268px]"
        } w-[278px] ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-[calc(100%+20px)] md:translate-x-0"
        }`}
        style={{
          backgroundImage:
            theme === "dark"
              ? `linear-gradient(155deg, ${currentTabTheme.accentHex}24 0%, rgba(25, 27, 38, 0.80) 42%, rgba(13, 14, 21, 0.88) 100%)`
              : `linear-gradient(155deg, ${currentTabTheme.accentHex}1c 0%, rgba(255, 253, 250, 0.78) 44%, rgba(250, 248, 243, 0.86) 100%)`,
          borderColor: currentTabTheme.accentHex,
          boxShadow:
            theme === "dark"
              ? `0 14px 36px rgba(0,0,0,0.55), 3.5px 3.5px 0 ${currentTabTheme.accentHex}, inset 0 1.5px 1.5px 0 rgba(255,255,255,0.18)`
              : `0 12px 30px ${currentTabTheme.accentHex}2b, 3.5px 3.5px 0 ${currentTabTheme.accentHex}, inset 0 1.5px 1.5px 0 rgba(255,255,255,0.85)`,
        }}
      >
        {/* Top Adaptive Glass Accent Sheen */}
        <div
          className="h-1 w-full shrink-0 transition-colors duration-300"
          style={{
            background: `linear-gradient(90deg, ${currentTabTheme.accentHex}, ${currentTabTheme.accentHex}88, transparent)`,
          }}
          aria-hidden="true"
        />

        {/* Studio Masthead Header */}
        <div
          className={`px-3 pt-3 pb-2.5 border-b border-black/10 dark:border-white/10 shrink-0 flex items-center gap-2 ${
            isSidebarCollapsed ? "flex-col justify-center" : "justify-between"
          }`}
        >
          <div className={`flex items-center gap-2.5 min-w-0 ${isSidebarCollapsed ? "justify-center" : ""}`}>
            <div
              className="w-9 h-9 rounded-xl bg-white/80 dark:bg-white/10 backdrop-blur-md border-[1.5px] overflow-hidden p-0.5 shrink-0 transition-all duration-300"
              style={{
                borderColor: `${currentTabTheme.accentHex}90`,
                boxShadow: `2px 2px 0 ${currentTabTheme.accentHex}66`,
              }}
            >
              <Image
                src="/app-logo.png"
                alt="Socius"
                width={36}
                height={36}
                unoptimized
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            {!isSidebarCollapsed && (
              <div className="min-w-0">
                <div
                  className="text-[15px] font-extrabold tracking-[-0.03em] text-[var(--foreground)] leading-none truncate"
                  style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif" }}
                >
                  Socius Studio
                </div>
                <div className="mt-1 flex items-center gap-1.5 font-mono text-[9.5px] font-bold text-[var(--muted-foreground)] truncate">
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0 transition-colors duration-300"
                    style={{
                      backgroundColor: currentTabTheme.accentHex,
                      boxShadow: `0 0 6px ${currentTabTheme.accentHex}aa`,
                    }}
                  />
                  <span className="truncate">harsharyann.me</span>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsSidebarCollapsed((prev) => !prev)}
            className="hidden md:inline-flex items-center justify-center w-7 h-7 rounded-lg bg-white/60 dark:bg-white/[0.08] hover:bg-white dark:hover:bg-white/15 backdrop-blur-md border border-black/10 dark:border-white/15 text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer shrink-0 transition-all"
            title={isSidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            aria-label={isSidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {isSidebarCollapsed ? <PanelLeftOpen className="w-3.5 h-3.5" /> : <PanelLeftClose className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            className="md:hidden inline-flex items-center justify-center w-7 h-7 rounded-lg bg-white/65 dark:bg-white/10 backdrop-blur-md border border-black/10 dark:border-white/15 text-[var(--foreground)] cursor-pointer shrink-0"
            aria-label="Close navigation menu"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mini Live Portfolio Pulse Counters */}
        {!isSidebarCollapsed && (
          <div className="px-3 pt-2.5 pb-1 shrink-0">
            <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-white/45 dark:bg-white/[0.04] backdrop-blur-md border border-black/10 dark:border-white/10">
              <div className="text-center py-1 rounded-xl bg-white/70 dark:bg-white/[0.06] border border-white/60 dark:border-white/10">
                <div
                  className="text-xs font-extrabold leading-none text-[var(--foreground)]"
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                >
                  {projectCount}
                </div>
                <div className="mt-0.5 font-mono text-[8px] font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                  Builds
                </div>
              </div>
              <div className="text-center py-1 rounded-xl bg-white/70 dark:bg-white/[0.06] border border-white/60 dark:border-white/10">
                <div
                  className="text-xs font-extrabold leading-none text-[var(--foreground)]"
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                >
                  {certCount}
                </div>
                <div className="mt-0.5 font-mono text-[8px] font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                  Certs
                </div>
              </div>
              <div className="text-center py-1 rounded-xl bg-white/70 dark:bg-white/[0.06] border border-white/60 dark:border-white/10">
                <div
                  className="text-xs font-extrabold leading-none text-[var(--foreground)]"
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                >
                  {expCount}
                </div>
                <div className="mt-0.5 font-mono text-[8px] font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                  Stops
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Chapter-Wise Navigation */}
        <nav className="admin-sidebar-nav px-2.5 py-2 space-y-2.5 flex-1 overflow-y-auto">
          {navGroups.map((group, groupIdx) => (
            <div key={group.groupLabel} className="space-y-1">
              {isSidebarCollapsed ? (
                groupIdx > 0 && (
                  <div className="mx-auto my-1.5 w-8 h-px bg-black/10 dark:bg-white/10" aria-hidden="true" />
                )
              ) : (
                <div className="px-1.5 pt-0.5 pb-0.5 flex items-center gap-1.5">
                  {group.chapterNum && (
                    <span className="font-mono text-[8.5px] font-black tracking-wider text-[var(--muted-foreground)] shrink-0">
                      {group.chapterNum}
                    </span>
                  )}
                  <span className="font-mono text-[8.5px] font-black uppercase tracking-[0.16em] text-[var(--muted-foreground)]/80 truncate">
                    {group.groupLabel}
                  </span>
                  <span className="h-px flex-1 bg-black/10 dark:bg-white/10" aria-hidden="true" />
                </div>
              )}

              {group.items.map((tab) => {
                const isActive = activeTab === tab.id;
                const liveHex = resolveLiveTabAccent(
                  tab.id,
                  portfolio.personal,
                  coverPhotoPalette.dominant
                );
                const liveInk = getReadableInkOnHex(liveHex, "#FFFFFF", "#171717");
                const isInboxWithNew = tab.id === "inquiries" && unseenMailCount > 0;
                const isLightDock = theme !== "dark";
                return (
                  <button
                    key={tab.id}
                    type="button"
                    title={tab.label}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`relative w-full flex items-center ${
                      isSidebarCollapsed ? "justify-center p-1.5" : "justify-between px-2 py-1.5"
                    } rounded-2xl text-[12px] border transition-all duration-200 cursor-pointer group ${
                      isActive
                        ? "border-transparent font-extrabold text-[var(--foreground)]"
                        : "border-transparent hover:bg-black/[0.04] dark:hover:bg-white/[0.07] text-[var(--foreground)]/75 hover:text-[var(--foreground)] font-semibold"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="adminSidebarActivePill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-2xl backdrop-blur-xl border pointer-events-none overflow-hidden"
                        style={{
                          backgroundColor: isLightDock
                            ? "rgba(255, 255, 255, 0.86)"
                            : "rgba(255, 255, 255, 0.10)",
                          backgroundImage: `linear-gradient(135deg, ${liveHex}${isLightDock ? "2e" : "36"}, transparent 72%)`,
                          borderColor: `${liveHex}99`,
                          boxShadow: isLightDock
                            ? `inset 0 1.5px 1.5px 0 rgba(255,255,255,0.88), 0 3px 12px ${liveHex}30`
                            : `inset 0 1.5px 1.5px 0 rgba(255,255,255,0.20), 0 3px 14px ${liveHex}40`,
                        }}
                      />
                    )}

                    <div className={`relative z-10 flex items-center ${isSidebarCollapsed ? "justify-center" : "gap-2.5 min-w-0 flex-1"}`}>
                      <span
                        className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 ${
                          isActive ? "scale-105" : ""
                        }`}
                        style={
                          isActive
                            ? {
                                backgroundColor: liveHex,
                                color: liveInk,
                                boxShadow: `0 0 10px ${liveHex}66`,
                              }
                            : {
                                backgroundColor: `${liveHex}${isLightDock ? "1F" : "2E"}`,
                                color: isLightDock ? liveHex : liveHex,
                              }
                        }
                      >
                        {renderSidebarIcon(tab.id, "w-3.5 h-3.5")}
                      </span>

                      {!isSidebarCollapsed && (
                        <span
                          className={`truncate tracking-[-0.01em] text-[12.5px] transition-colors ${
                            isActive
                              ? isLightDock
                                ? "text-[#171717]"
                                : "text-[#F5F5F4]"
                              : ""
                          }`}
                        >
                          {tab.label}
                        </span>
                      )}
                    </div>

                    {isSidebarCollapsed ? (
                      isInboxWithNew ? (
                        <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-[var(--surface)]" />
                      ) : isActive ? (
                        <span
                          className="absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full"
                          style={{
                            backgroundColor: liveHex,
                            boxShadow: `0 0 6px ${liveHex}`,
                          }}
                        />
                      ) : null
                    ) : isInboxWithNew ? (
                      <span
                        className="relative z-10 px-1.5 py-0.5 rounded-full bg-rose-500 border border-[#171717] text-white font-mono text-[9px] font-black leading-none shrink-0"
                        data-keep-ink
                      >
                        {unseenMailCount}
                      </span>
                    ) : tab.count !== undefined ? (
                      <span
                        className="relative z-10 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full font-mono text-[9.5px] font-bold leading-none shrink-0 border"
                        style={
                          isActive
                            ? {
                                backgroundColor: `${liveHex}24`,
                                borderColor: `${liveHex}70`,
                                color: isLightDock ? "#171717" : "#F5F5F4",
                              }
                            : {
                                backgroundColor: isLightDock
                                  ? "rgba(255,255,255,0.55)"
                                  : "rgba(255,255,255,0.06)",
                                borderColor: isLightDock
                                  ? "rgba(23,23,23,0.12)"
                                  : "rgba(255,255,255,0.12)",
                              }
                        }
                      >
                        {isActive && (
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{
                              backgroundColor: liveHex,
                              boxShadow: `0 0 5px ${liveHex}`,
                            }}
                          />
                        )}
                        <span>{tab.count}</span>
                      </span>
                    ) : isActive ? (
                      <span
                        className="relative z-10 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{
                          backgroundColor: liveHex,
                          boxShadow: `0 0 6px ${liveHex}`,
                        }}
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Bottom Studio Action Dock & Account Bar */}
        <div className="shrink-0 border-t border-black/10 dark:border-white/10 bg-white/35 dark:bg-black/20 backdrop-blur-md">
          <div className="p-2.5 space-y-1.5">
            {isSidebarCollapsed ? (
              <div className="flex flex-col gap-1.5 items-center">
                <button
                  type="button"
                  onClick={() => void saveInstantly(portfolio, "All edits saved!")}
                  disabled={isSaving}
                  className={`w-full h-8 rounded-lg border-[1.5px] border-[#171717] font-mono text-[9.5px] font-black uppercase cursor-pointer transition-all flex items-center justify-center disabled:opacity-50 ${
                    isDirty
                      ? "bg-[#fb923c] text-[#171717] shadow-[2px_2px_0_#171717]"
                      : "bg-[#10b981]/20 border-[#10b981]/50 text-[#047857] dark:text-[#6ee7b7]"
                  }`}
                  title="Save All Edits (Ctrl+S)"
                >
                  <Save className="w-3.5 h-3.5" />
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
                  className="w-full h-8 rounded-lg bg-[var(--surface)] border border-[var(--divider)] text-[var(--foreground)] flex items-center justify-center cursor-pointer hover:border-[var(--brand-indigo)]"
                  title="Sync from Cloud"
                >
                  <CloudDownload className="w-3.5 h-3.5" />
                </button>
                <Link
                  href="/"
                  target="_blank"
                  className="w-full h-8 rounded-lg bg-[var(--surface)] border border-[var(--divider)] text-[var(--foreground)] flex items-center justify-center cursor-pointer hover:border-[var(--brand-indigo)]"
                  title="View Live Website"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="w-full h-8 rounded-lg bg-[var(--surface)] border border-[var(--divider)] text-[var(--foreground)] flex items-center justify-center cursor-pointer hover:border-[var(--brand-primary)]"
                  title={isLightTheme ? "Switch to Dark Mode" : "Switch to Light Mode"}
                >
                  {isLightTheme ? <Sun className="w-3.5 h-3.5 text-amber-500" /> : <Moon className="w-3.5 h-3.5 text-[var(--brand-primary)]" />}
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => void saveInstantly(portfolio, "All edits saved!")}
                  disabled={isSaving}
                  className={`w-full py-2 px-3 rounded-xl border-[1.5px] font-mono text-[10.5px] font-black uppercase tracking-wider flex items-center justify-between transition-all cursor-pointer disabled:opacity-50 ${
                    isDirty
                      ? "bg-[#fb923c] border-[#171717] text-[#171717] shadow-[2.5px_2.5px_0_#171717] hover:-translate-y-0.5"
                      : "bg-[#10b981]/14 border-[#10b981]/45 text-[#047857] dark:text-[#6ee7b7] hover:bg-[#10b981]/20"
                  }`}
                  data-keep-ink={isDirty ? true : undefined}
                  title="Save All Edits (Ctrl+S / Cmd+S)"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Save className="w-3.5 h-3.5" />
                    <span>{isSaving ? "Saving..." : isDirty ? "Save Changes" : "All Synced"}</span>
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[8.5px] font-black leading-none ${
                      isDirty
                        ? "bg-[#171717] text-[#fde047]"
                        : "bg-[#10b981]/20 text-[#047857] dark:text-[#a7f3d0]"
                    }`}
                  >
                    {isDirty ? "DRAFT" : "⌘S"}
                  </span>
                </button>

                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={async () => {
                      await refreshData(true);
                      isDirtyRef.current = false;
                      setIsDirty(false);
                      setToastMessage("✦ Refreshed from cloud!");
                      setTimeout(() => setToastMessage(null), 2500);
                    }}
                    className="py-1.5 px-2 rounded-lg bg-[var(--surface)] hover:bg-[var(--background)] border border-[var(--divider)] font-mono text-[10px] font-bold text-[var(--foreground)] inline-flex items-center justify-center gap-1 cursor-pointer transition-all"
                    title="Pull latest saved data from cloud"
                  >
                    <CloudDownload className="w-3 h-3" />
                    <span>Sync</span>
                  </button>

                  <Link
                    href="/"
                    target="_blank"
                    className="py-1.5 px-2 rounded-lg bg-[var(--surface)] hover:bg-[var(--background)] border border-[var(--divider)] font-mono text-[10px] font-bold text-[var(--foreground)] inline-flex items-center justify-center gap-0.5 cursor-pointer transition-all"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>

                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={isLightTheme ? "Switch to Dark Mode" : "Switch to Light Mode"}
                    title={isLightTheme ? "Switch to Dark Mode" : "Switch to Light Mode"}
                    className="py-1.5 px-2 rounded-lg bg-[var(--surface)] hover:bg-[var(--background)] border border-[var(--divider)] font-mono text-[10px] font-bold text-[var(--foreground)] inline-flex items-center justify-center gap-1 cursor-pointer transition-all"
                  >
                    {isLightTheme ? (
                      <>
                        <Sun className="w-3 h-3 text-amber-500" />
                        <span>Light</span>
                      </>
                    ) : (
                      <>
                        <Moon className="w-3 h-3 text-[var(--brand-primary)]" />
                        <span>Dark</span>
                      </>
                    )}
                  </button>
                </div>

                {pwa.canShowInstall && (
                  <button
                    type="button"
                    onClick={() => void pwa.triggerInstall()}
                    className="w-full py-1.5 px-3 rounded-lg bg-[#6366f1]/12 hover:bg-[#6366f1]/20 border border-[#6366f1]/35 font-mono text-[9.5px] font-black uppercase tracking-wider text-[#4f46e5] dark:text-[#a5b4fc] text-center cursor-pointer transition-all"
                  >
                    Install Admin App ↗
                  </button>
                )}
              </>
            )}
          </div>

          {/* Account & Sign Out Row */}
          <div className="px-3 py-2 border-t border-[var(--divider)] flex items-center justify-between gap-2">
            {!isSidebarCollapsed && (
              <div className="min-w-0">
                <span className="block text-[11.5px] font-bold text-[var(--foreground)] truncate leading-tight">
                  {authUser?.name || portfolio.personal?.name || "Harsh Aryan"}
                </span>
                <span className="flex items-center gap-1 font-mono text-[9px] font-semibold text-[#047857] dark:text-[#6ee7b7] truncate mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] shrink-0" />
                  <span className="truncate">{authUser?.email || "Super Admin"}</span>
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={() => void handleLogout()}
              className={`inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-500/12 hover:bg-rose-500 hover:text-white border border-rose-500/30 font-mono text-[9.5px] font-black uppercase tracking-wider text-rose-600 dark:text-rose-300 transition-all cursor-pointer shrink-0 ${
                isSidebarCollapsed ? "mx-auto w-full" : ""
              }`}
              title="Log Out"
            >
              <LogOut className="w-3 h-3" />
              {!isSidebarCollapsed && <span>Exit</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ── MAIN WORKSPACE (OFFSET FOR LEFT STUDIO SIDEBAR) ── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <div
        className={`flex-1 flex flex-col min-h-screen transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isSidebarCollapsed ? "md:ml-[96px]" : "md:ml-[288px]"
        }`}
      >
        {/* Sticky Desktop Command Bar */}
        <header
          className="hidden md:flex sticky top-0 z-30 items-center justify-between gap-4 px-6 py-2.5 bg-[var(--background)]/82 backdrop-blur-xl border-b transition-colors duration-300"
          style={{
            borderBottomColor: `color-mix(in srgb, ${adminAccent} 38%, var(--divider))`,
          }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="px-2 py-0.5 rounded-md border-[1.5px] border-[#171717] dark:border-white/25 font-mono text-[9px] font-black uppercase tracking-[0.14em] leading-none shrink-0"
              style={{
                backgroundColor: currentTabTheme.accentHex,
                color: currentTabTheme.accentHex === "#fde047" ? "#171717" : "#FFFFFF",
              }}
              data-keep-ink
            >
              {currentTabMeta.chapterNum || "STUDIO"}
            </span>
            <span
              className="text-sm font-extrabold tracking-[-0.02em] text-[var(--foreground)] truncate"
              style={{ fontFamily: "'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif" }}
            >
              {currentTabMeta.label}
            </span>
            <span className="h-3.5 w-px bg-[var(--divider)] shrink-0" aria-hidden="true" />
            <span
              className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-bold shrink-0 ${
                isDirty
                  ? "text-[#c2410c] dark:text-[#fdba74]"
                  : "text-[#047857] dark:text-[#6ee7b7]"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isDirty ? "bg-[#fb923c] animate-pulse" : "bg-[#10b981]"
                }`}
              />
              {isDirty ? "Unsaved edits" : "All changes synced"}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isLightTheme ? "Switch to Dark Mode" : "Switch to Light Mode"}
              className="h-8 px-2.5 rounded-lg bg-[var(--surface)] border border-[var(--divider)] hover:border-[var(--border)]/40 text-[var(--foreground)] font-mono text-[10px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition-all"
            >
              {isLightTheme ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[var(--brand-primary)]" />
                  <span>Dark</span>
                </>
              )}
            </button>
            <Link
              href="/"
              target="_blank"
              className="h-8 px-3 rounded-lg bg-[var(--surface)] border border-[var(--divider)] hover:border-[var(--border)]/40 text-[var(--foreground)] font-mono text-[10px] font-bold inline-flex items-center gap-1 transition-all"
            >
              <span>View Site</span>
              <ArrowUpRight className="w-3 h-3" />
            </Link>
            <button
              type="button"
              onClick={() => void saveInstantly(portfolio, "All edits saved!")}
              disabled={isSaving}
              className="h-8 px-3.5 rounded-lg bg-[var(--brand-primary)] border-[1.5px] border-[#171717] shadow-[2px_2px_0_#171717] hover:-translate-y-0.5 active:translate-y-0 text-[#171717] font-mono text-[10.5px] font-black uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition-all disabled:opacity-50"
              data-keep-ink
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSaving ? "Saving..." : "Save"}</span>
            </button>
          </div>
        </header>

        {/* Active Station Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-7 pb-24 max-w-[1440px] w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeTab === "desktop-cover" && (
                <DesktopCoverStudioTab
                  portfolio={portfolio}
                  setPortfolio={setPortfolio}
                  saveInstantly={saveInstantly}
                  onNavigateTab={(tab) => setActiveTab(tab)}
                />
              )}

              {activeTab === "mobile-cover" && (
                <DesktopCoverStudioTab
                  portfolio={portfolio}
                  setPortfolio={setPortfolio}
                  saveInstantly={saveInstantly}
                  onNavigateTab={(tab) => setActiveTab(tab)}
                  defaultDevice="mobile"
                />
              )}

              {activeTab === "about" && (
                <AboutTab
                  portfolio={portfolio}
                  setPortfolio={setPortfolio}
                  saveInstantly={saveInstantly}
                  onNavigateTab={(tab) => setActiveTab(tab)}
                />
              )}

              {activeTab === "experience" && (
                <ExperienceTab
                  portfolio={portfolio}
                  setPortfolio={setPortfolio}
                  saveInstantly={saveInstantly}
                  onNavigateTab={(tab) => setActiveTab(tab)}
                />
              )}

              {activeTab === "projects" && (
                <ProjectsTab
                  portfolio={portfolio}
                  setPortfolio={setPortfolio}
                  saveInstantly={saveInstantly}
                  onNavigateTab={(tab) => setActiveTab(tab)}
                />
              )}

              {activeTab === "certificates" && (
                <CertificatesTab
                  portfolio={portfolio}
                  setPortfolio={setPortfolio}
                  saveInstantly={saveInstantly}
                  onNavigateTab={(tab) => setActiveTab(tab)}
                />
              )}

              {activeTab === "skills" && (
                <SkillsTab
                  portfolio={portfolio}
                  setPortfolio={setPortfolio}
                  saveInstantly={saveInstantly}
                  onNavigateTab={(tab) => setActiveTab(tab)}
                />
              )}

              {activeTab === "custom-sections" && (
                <CustomSectionsTab
                  portfolio={portfolio}
                  setPortfolio={setPortfolio}
                  saveInstantly={saveInstantly}
                  onNavigateTab={(tab) => setActiveTab(tab)}
                />
              )}

              {activeTab === "contact" && (
                <ContactTab
                  portfolio={portfolio}
                  setPortfolio={setPortfolio}
                  saveInstantly={saveInstantly}
                  onNavigateTab={(tab) => setActiveTab(tab)}
                />
              )}

              {activeTab === "inquiries" && (
                <InquiriesTab
                  portfolio={portfolio}
                  setPortfolio={setPortfolio}
                  saveInstantly={saveInstantly}
                  onNavigateTab={(tab) => setActiveTab(tab)}
                  onMessagesSync={setInboxMessages}
                />
              )}

              {activeTab === "resume" && (
                <ResumeTab
                  portfolio={portfolio}
                  setPortfolio={setPortfolio}
                  saveInstantly={saveInstantly}
                  onNavigateTab={(tab) => setActiveTab(tab)}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ── BOTTOM FLOATING MAIL NOTIFICATION PILL & SEEN/UNSEEN DRAWER ── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {(unseenMailCount > 0 || isMailTrayOpen) && (
          <motion.div
            key="mail-notification-dock"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5 max-w-[calc(100vw-2rem)]"
          >
            <AnimatePresence>
              {isMailTrayOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              className="w-[calc(100vw-2rem)] sm:w-[390px] max-h-[62vh] rounded-2xl bg-[var(--surface)] border-[1.5px] border-[#171717] dark:border-[var(--divider)] shadow-[4px_4px_0_#171717] dark:shadow-[4px_4px_0_rgba(0,0,0,0.65)] overflow-hidden flex flex-col"
            >
              {/* Tray Header */}
              <div className="px-4 py-3 border-b border-slate-900/10 dark:border-white/10 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2 min-w-0">
                  <Mail className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                  <span className="font-['Space_Grotesk'] text-sm font-black uppercase tracking-tight text-slate-900 dark:text-white truncate">
                    Mail Notifications
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full font-mono text-[9px] font-black uppercase shrink-0 ${
                      unseenMailCount > 0
                        ? "bg-rose-500 text-white"
                        : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                    }`}
                  >
                    {unseenMailCount > 0 ? `${unseenMailCount} Unseen` : "All Seen"}
                  </span>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {unseenMailCount > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        void markInboxRead("all", true);
                        setIsMailTrayOpen(false);
                      }}
                      className="px-2 py-1 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-800 dark:text-emerald-200 font-mono text-[9px] font-black uppercase inline-flex items-center gap-1 cursor-pointer transition-colors"
                      title="Mark all as seen"
                    >
                      <CheckCheck className="w-3 h-3" />
                      <span>All Seen</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("inquiries");
                      setIsMailTrayOpen(false);
                    }}
                    className="px-2.5 py-1 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-950 font-mono text-[9px] font-black uppercase cursor-pointer hover:opacity-90 transition-opacity"
                  >
                    Inbox ↗
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMailTrayOpen(false)}
                    className="w-6 h-6 rounded-full bg-slate-900/5 dark:bg-white/10 text-slate-700 dark:text-slate-200 inline-flex items-center justify-center cursor-pointer hover:bg-slate-900/10"
                    aria-label="Close mail notifications"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Scrollable Mail Notification Items */}
              <div className="p-2.5 space-y-2 overflow-y-auto admin-sidebar-nav flex-1">
                {sortedInbox.length === 0 ? (
                  <div className="p-6 text-center font-mono text-xs text-slate-500 dark:text-slate-400">
                    No inquiry mails yet. New submissions will appear here with Unseen status.
                  </div>
                ) : (
                  sortedInbox.map((msg) => {
                    const isUnseen = !msg.read;
                    const isExpanded = expandedMailId === msg.id;
                    const dateLabel = new Date(msg.timestamp).toLocaleString(undefined, {
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    });

                    return (
                      <div
                        key={msg.id}
                        className={`rounded-2xl border transition-all overflow-hidden ${
                          isUnseen
                            ? "bg-rose-500/[0.06] dark:bg-rose-500/[0.1] border-rose-500/35"
                            : "bg-slate-900/[0.02] dark:bg-white/[0.03] border-slate-900/10 dark:border-white/10 opacity-85"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setExpandedMailId((prev) => (prev === msg.id ? null : msg.id));
                            if (isUnseen) {
                              void markInboxRead(msg.id, true);
                            }
                          }}
                          className="w-full p-3 text-left flex items-start justify-between gap-2.5 cursor-pointer"
                        >
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span
                                className={`w-2 h-2 rounded-full shrink-0 ${
                                  isUnseen ? "bg-rose-500 animate-pulse" : "bg-emerald-500"
                                }`}
                              />
                              <span className="font-['Space_Grotesk'] text-xs font-black text-slate-900 dark:text-white truncate">
                                {msg.name || "Anonymous"}
                              </span>
                              <span
                                className={`px-1.5 py-0.2 rounded-full font-mono text-[8px] font-black uppercase ${
                                  isUnseen
                                    ? "bg-rose-500 text-white"
                                    : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                }`}
                              >
                                {isUnseen ? "Unseen" : "Seen"}
                              </span>
                            </div>
                            <p className="font-mono text-[10px] font-bold text-indigo-700 dark:text-cyan-300 truncate">
                              {msg.category || "General Inquiry"}
                            </p>
                            {!isExpanded && (
                              <p className="font-mono text-[10px] text-slate-600 dark:text-slate-400 line-clamp-1">
                                {msg.message}
                              </p>
                            )}
                          </div>
                          <span className="font-mono text-[9px] text-slate-500 dark:text-slate-400 shrink-0">
                            {dateLabel}
                          </span>
                        </button>

                        {isExpanded && (
                          <div className="px-3 pb-3 pt-1 border-t border-slate-900/10 dark:border-white/10 space-y-2.5">
                            <p className="font-mono text-[11px] text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
                              {msg.message}
                            </p>
                            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px]">
                              <span className="text-slate-500 dark:text-slate-400 truncate">
                                {msg.email}
                              </span>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => void markInboxRead(msg.id, isUnseen)}
                                  className="px-2 py-1 rounded-lg bg-slate-900/5 dark:bg-white/10 hover:bg-slate-900/10 text-slate-700 dark:text-slate-200 font-bold inline-flex items-center gap-1 cursor-pointer"
                                >
                                  {isUnseen ? (
                                    <>
                                      <Eye className="w-2.5 h-2.5" />
                                      <span>Seen</span>
                                    </>
                                  ) : (
                                    <>
                                      <MailOpen className="w-2.5 h-2.5" />
                                      <span>Unseen</span>
                                    </>
                                  )}
                                </button>
                                <a
                                  href={`mailto:${msg.email}?subject=${encodeURIComponent(
                                    `Re: ${msg.category || "Inquiry"}`
                                  )}`}
                                  className="px-2.5 py-1 rounded-lg bg-teal-600 text-white font-black inline-flex items-center gap-1 hover:bg-teal-700"
                                >
                                  <span>Reply ↗</span>
                                </a>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Notification Trigger Pill */}
        <button
          type="button"
          onClick={() => setIsMailTrayOpen((prev) => !prev)}
          className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl border-[1.5px] transition-all cursor-pointer shadow-[3px_3px_0_#171717] dark:shadow-[3px_3px_0_rgba(0,0,0,0.55)] font-mono text-[11px] ${
            unseenMailCount > 0
              ? "bg-[var(--surface)] border-[#171717] dark:border-rose-400/60 text-[var(--foreground)] hover:-translate-y-0.5"
              : "bg-[var(--surface)] border-[#171717]/30 dark:border-[var(--divider)] text-[var(--foreground)] hover:-translate-y-0.5"
          }`}
          title="Open Mail Notifications"
        >
          <span className="relative inline-flex items-center justify-center">
            {unseenMailCount > 0 ? (
              <Mail className="w-4 h-4 text-rose-500" />
            ) : (
              <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            )}
            {unseenMailCount > 0 && (
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            )}
          </span>

          <span
            className={`px-2 py-0.5 rounded-full text-[9.5px] font-black uppercase ${
              unseenMailCount > 0
                ? "bg-rose-500 text-white"
                : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
            }`}
          >
            {unseenMailCount > 0 ? `${unseenMailCount} Unseen` : "All Seen"}
          </span>

          {latestUnseenMail && (
            <span className="hidden sm:inline max-w-[170px] truncate text-[10.5px] font-semibold text-slate-600 dark:text-slate-300">
              {unseenMailCount > 0
                ? `${latestUnseenMail.name} · ${latestUnseenMail.category || "Mail"}`
                : `${inboxMessages.length} total`}
            </span>
          )}

          <ChevronUp
            className={`w-3.5 h-3.5 text-slate-500 transition-transform ${
              isMailTrayOpen ? "rotate-180" : ""
            }`}
          />
        </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
