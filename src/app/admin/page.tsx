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
} from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { PortfolioData } from "@/data/portfolioData";
import { useTheme } from "@/components/ThemeProvider";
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
  activeGrad: string;
  inactiveBtn: string;
  iconBoxActive: string;
  iconBoxInactive: string;
  badgeInactive: string;
  dotBg: string;
}

const SIDEBAR_ITEM_THEMES: Record<AdminTab, SidebarTheme> = {
  "desktop-cover": {
    activeBtn: "text-indigo-950 dark:text-white border-indigo-300/80 dark:border-indigo-400/40",
    activeGrad: "from-indigo-100/95 via-sky-50/90 to-indigo-100/95 dark:from-indigo-500/30 dark:to-sky-500/25 shadow-[0_8px_20px_-6px_rgba(99,102,241,0.28)] border border-indigo-300/75 dark:border-indigo-400/40",
    inactiveBtn: "bg-white/50 dark:bg-white/[0.04] backdrop-blur-md text-slate-700 dark:text-slate-100 border-white/85 dark:border-white/10 hover:bg-white/85 dark:hover:bg-indigo-500/15 hover:border-indigo-200/80 dark:hover:border-indigo-400/40",
    iconBoxActive: "bg-indigo-500 text-white border-indigo-400 shadow-xs",
    iconBoxInactive: "bg-indigo-100/80 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 border-indigo-200/70 dark:border-indigo-400/30",
    badgeInactive: "bg-indigo-50/90 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-200 border-indigo-200/70 dark:border-indigo-400/30",
    dotBg: "bg-indigo-500",
  },
  "mobile-cover": {
    activeBtn: "text-rose-950 dark:text-white border-rose-300/80 dark:border-rose-400/40",
    activeGrad: "from-rose-100/95 via-pink-50/90 to-rose-100/95 dark:from-rose-500/30 dark:to-pink-500/25 shadow-[0_8px_20px_-6px_rgba(244,63,94,0.25)] border border-rose-300/75 dark:border-rose-400/40",
    inactiveBtn: "bg-white/50 dark:bg-white/[0.04] backdrop-blur-md text-slate-700 dark:text-slate-100 border-white/85 dark:border-white/10 hover:bg-white/85 dark:hover:bg-rose-500/15 hover:border-rose-200/80 dark:hover:border-rose-400/40",
    iconBoxActive: "bg-rose-500 text-white border-rose-400 shadow-xs",
    iconBoxInactive: "bg-rose-100/80 dark:bg-rose-500/20 text-rose-600 dark:text-rose-300 border-rose-200/70 dark:border-rose-400/30",
    badgeInactive: "bg-rose-50/90 dark:bg-rose-500/20 text-rose-700 dark:text-rose-200 border-rose-200/70 dark:border-rose-400/30",
    dotBg: "bg-rose-500",
  },
  about: {
    activeBtn: "text-violet-950 dark:text-white border-violet-300/80 dark:border-violet-400/40",
    activeGrad: "from-violet-100/95 via-purple-50/90 to-violet-100/95 dark:from-violet-500/30 dark:to-purple-500/25 shadow-[0_8px_20px_-6px_rgba(139,92,246,0.25)] border border-violet-300/75 dark:border-violet-400/40",
    inactiveBtn: "bg-white/50 dark:bg-white/[0.04] backdrop-blur-md text-slate-700 dark:text-slate-100 border-white/85 dark:border-white/10 hover:bg-white/85 dark:hover:bg-violet-500/15 hover:border-violet-200/80 dark:hover:border-violet-400/40",
    iconBoxActive: "bg-violet-500 text-white border-violet-400 shadow-xs",
    iconBoxInactive: "bg-violet-100/80 dark:bg-violet-500/20 text-violet-600 dark:text-violet-300 border-violet-200/70 dark:border-violet-400/30",
    badgeInactive: "bg-violet-50/90 dark:bg-violet-500/20 text-violet-700 dark:text-violet-200 border-violet-200/70 dark:border-violet-400/30",
    dotBg: "bg-violet-500",
  },
  experience: {
    activeBtn: "text-sky-950 dark:text-white border-sky-300/80 dark:border-sky-400/40",
    activeGrad: "from-sky-100/95 via-cyan-50/90 to-sky-100/95 dark:from-sky-500/30 dark:to-cyan-500/25 shadow-[0_8px_20px_-6px_rgba(14,165,233,0.24)] border border-sky-300/75 dark:border-sky-400/40",
    inactiveBtn: "bg-white/50 dark:bg-white/[0.04] backdrop-blur-md text-slate-700 dark:text-slate-100 border-white/85 dark:border-white/10 hover:bg-white/85 dark:hover:bg-sky-500/15 hover:border-sky-200/80 dark:hover:border-sky-400/40",
    iconBoxActive: "bg-sky-500 text-white border-sky-400 shadow-xs",
    iconBoxInactive: "bg-sky-100/80 dark:bg-sky-500/20 text-sky-600 dark:text-sky-300 border-sky-200/70 dark:border-sky-400/30",
    badgeInactive: "bg-sky-50/90 dark:bg-sky-500/20 text-sky-700 dark:text-sky-200 border-sky-200/70 dark:border-sky-400/30",
    dotBg: "bg-sky-500",
  },
  projects: {
    activeBtn: "text-cyan-950 dark:text-white border-cyan-300/80 dark:border-cyan-400/40",
    activeGrad: "from-cyan-100/95 via-teal-50/90 to-cyan-100/95 dark:from-cyan-500/30 dark:to-teal-500/25 shadow-[0_8px_20px_-6px_rgba(6,182,212,0.24)] border border-cyan-300/75 dark:border-cyan-400/40",
    inactiveBtn: "bg-white/50 dark:bg-white/[0.04] backdrop-blur-md text-slate-700 dark:text-slate-100 border-white/85 dark:border-white/10 hover:bg-white/85 dark:hover:bg-cyan-500/15 hover:border-cyan-200/80 dark:hover:border-cyan-400/40",
    iconBoxActive: "bg-cyan-500 text-white border-cyan-400 shadow-xs",
    iconBoxInactive: "bg-cyan-100/80 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-300 border-cyan-200/70 dark:border-cyan-400/30",
    badgeInactive: "bg-cyan-50/90 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-200 border-cyan-200/70 dark:border-cyan-400/30",
    dotBg: "bg-cyan-500",
  },
  certificates: {
    activeBtn: "text-emerald-950 dark:text-white border-emerald-300/80 dark:border-emerald-400/40",
    activeGrad: "from-emerald-100/95 via-teal-50/90 to-emerald-100/95 dark:from-emerald-500/30 dark:to-teal-500/25 shadow-[0_8px_20px_-6px_rgba(16,185,129,0.24)] border border-emerald-300/75 dark:border-emerald-400/40",
    inactiveBtn: "bg-white/50 dark:bg-white/[0.04] backdrop-blur-md text-slate-700 dark:text-slate-100 border-white/85 dark:border-white/10 hover:bg-white/85 dark:hover:bg-emerald-500/15 hover:border-emerald-200/80 dark:hover:border-emerald-400/40",
    iconBoxActive: "bg-emerald-500 text-white border-emerald-400 shadow-xs",
    iconBoxInactive: "bg-emerald-100/80 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border-emerald-200/70 dark:border-emerald-400/30",
    badgeInactive: "bg-emerald-50/90 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-200 border-emerald-200/70 dark:border-emerald-400/30",
    dotBg: "bg-emerald-500",
  },
  skills: {
    activeBtn: "text-amber-950 dark:text-amber-100 border-amber-300/85 dark:border-amber-400/40",
    activeGrad: "from-amber-100/95 via-yellow-50/90 to-amber-100/95 dark:from-amber-500/25 dark:to-yellow-500/20 shadow-[0_8px_20px_-6px_rgba(245,158,11,0.28)] border border-amber-300/85 dark:border-amber-400/40",
    inactiveBtn: "bg-white/50 dark:bg-white/[0.04] backdrop-blur-md text-slate-700 dark:text-slate-100 border-white/85 dark:border-white/10 hover:bg-white/85 dark:hover:bg-amber-500/15 hover:border-amber-200/80 dark:hover:border-amber-400/40",
    iconBoxActive: "bg-amber-400 text-amber-950 border-amber-300 shadow-xs",
    iconBoxInactive: "bg-amber-100/80 dark:bg-amber-500/20 text-amber-600 dark:text-amber-300 border-amber-200/70 dark:border-amber-400/30",
    badgeInactive: "bg-amber-50/90 dark:bg-amber-500/20 text-amber-700 dark:text-amber-200 border-amber-200/70 dark:border-amber-400/30",
    dotBg: "bg-amber-500",
  },
  "custom-sections": {
    activeBtn: "text-orange-950 dark:text-amber-100 border-orange-300/85 dark:border-orange-400/40",
    activeGrad: "from-yellow-100/95 via-amber-50/90 to-orange-100/95 dark:from-orange-500/25 dark:to-amber-500/20 shadow-[0_8px_20px_-6px_rgba(249,115,22,0.25)] border border-amber-300/85 dark:border-amber-400/40",
    inactiveBtn: "bg-white/50 dark:bg-white/[0.04] backdrop-blur-md text-slate-700 dark:text-slate-100 border-white/85 dark:border-white/10 hover:bg-white/85 dark:hover:bg-amber-500/15 hover:border-amber-200/80 dark:hover:border-amber-400/40",
    iconBoxActive: "bg-amber-500 text-white border-amber-400 shadow-xs",
    iconBoxInactive: "bg-yellow-100/80 dark:bg-amber-500/20 text-amber-600 dark:text-amber-300 border-amber-200/70 dark:border-amber-400/30",
    badgeInactive: "bg-yellow-50/90 dark:bg-amber-500/20 text-amber-700 dark:text-amber-200 border-amber-200/70 dark:border-amber-400/30",
    dotBg: "bg-amber-500",
  },
  contact: {
    activeBtn: "text-pink-950 dark:text-white border-pink-300/80 dark:border-pink-400/40",
    activeGrad: "from-pink-100/95 via-rose-50/90 to-pink-100/95 dark:from-pink-500/30 dark:to-rose-500/25 shadow-[0_8px_20px_-6px_rgba(236,72,153,0.24)] border border-pink-300/75 dark:border-pink-400/40",
    inactiveBtn: "bg-white/50 dark:bg-white/[0.04] backdrop-blur-md text-slate-700 dark:text-slate-100 border-white/85 dark:border-white/10 hover:bg-white/85 dark:hover:bg-pink-500/15 hover:border-pink-200/80 dark:hover:border-pink-400/40",
    iconBoxActive: "bg-pink-500 text-white border-pink-400 shadow-xs",
    iconBoxInactive: "bg-pink-100/80 dark:bg-pink-500/20 text-pink-600 dark:text-pink-300 border-pink-200/70 dark:border-pink-400/30",
    badgeInactive: "bg-pink-50/90 dark:bg-pink-500/20 text-pink-700 dark:text-pink-200 border-pink-200/70 dark:border-pink-400/30",
    dotBg: "bg-pink-500",
  },
  inquiries: {
    activeBtn: "text-teal-950 dark:text-white border-teal-300/80 dark:border-teal-400/40",
    activeGrad: "from-teal-100/95 via-emerald-50/90 to-teal-100/95 dark:from-teal-500/30 dark:to-emerald-500/25 shadow-[0_8px_20px_-6px_rgba(20,184,166,0.24)] border border-teal-300/75 dark:border-teal-400/40",
    inactiveBtn: "bg-white/50 dark:bg-white/[0.04] backdrop-blur-md text-slate-700 dark:text-slate-100 border-white/85 dark:border-white/10 hover:bg-white/85 dark:hover:bg-teal-500/15 hover:border-teal-200/80 dark:hover:border-teal-400/40",
    iconBoxActive: "bg-teal-500 text-white border-teal-400 shadow-xs",
    iconBoxInactive: "bg-teal-100/80 dark:bg-teal-500/20 text-teal-600 dark:text-teal-300 border-teal-200/70 dark:border-teal-400/30",
    badgeInactive: "bg-teal-50/90 dark:bg-teal-500/20 text-teal-700 dark:text-teal-200 border-teal-200/70 dark:border-teal-400/30",
    dotBg: "bg-teal-500",
  },
};

interface NavGroup {
  chapterNum?: string;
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
      <div className="min-h-screen bg-transparent flex items-center justify-center p-4">
        <div className="admin-liquid-card liquid-bento-card flex items-center gap-3 font-mono text-sm font-black text-slate-900 dark:text-white px-6 py-5 rounded-3xl">
          <RefreshCw className="w-5 h-5 animate-spin text-indigo-600 dark:text-cyan-300" />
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
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLightTheme ? "Switch to Dark Mode" : "Switch to Light Mode"}
            className="pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/85 dark:bg-white/10 backdrop-blur-xl border border-slate-900/15 dark:border-white/25 shadow-sm font-mono text-xs font-bold text-slate-800 dark:text-amber-200 hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            {isLightTheme ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-sky-300" />
                <span>Dark</span>
              </>
            )}
          </button>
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

              {/* Animated Floating Monogram Logo */}
              <div className="flex flex-col items-center justify-center pt-1">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                  className="relative"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-2 rounded-full border-2 border-dashed border-indigo-400/50 dark:border-cyan-400/40 pointer-events-none"
                  />
                  <div className="w-20 h-20 rounded-full bg-[#fffdf8] dark:bg-[#131522] border-2 border-slate-900 dark:border-white/40 shadow-[4px_4px_0_#0f172a] dark:shadow-[0_12px_28px_rgba(99,102,241,0.45)] flex items-center justify-center overflow-hidden p-1 relative z-10">
                    <Image
                      src="/app-logo.png"
                      alt="Harsh Aryan Logo"
                      width={80}
                      height={80}
                      unoptimized
                      className="w-full h-full object-contain rounded-full select-none"
                    />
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
                className="pt-4 border-t border-dashed border-slate-900/15 dark:border-white/15 flex flex-wrap items-center justify-center gap-2.5"
              >
                {visibleLoginSocials.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.platform === "email" ? undefined : "_blank"}
                    rel={item.platform === "email" ? undefined : "noopener noreferrer"}
                    aria-label={item.label}
                    title={item.label}
                    className={`w-10 h-10 rounded-xl backdrop-blur-md border-2 border-slate-900 flex items-center justify-center hover:-translate-y-1 transition-all ${
                      item.platform === "linkedin"
                        ? "bg-sky-100/85 dark:bg-sky-500/15 dark:border-sky-400/40 shadow-[2.5px_2.5px_0_#0f172a] dark:shadow-[2.5px_2.5px_0_#0ea5e9] text-sky-700 dark:text-sky-300 hover:bg-sky-200 dark:hover:bg-sky-500/30"
                        : item.platform === "email"
                          ? "bg-rose-100/85 dark:bg-rose-500/15 dark:border-rose-400/40 shadow-[2.5px_2.5px_0_#0f172a] dark:shadow-[2.5px_2.5px_0_#f43f5e] text-rose-600 dark:text-rose-300 hover:bg-rose-200 dark:hover:bg-rose-500/30"
                          : "bg-white/80 dark:bg-white/10 dark:border-white/25 shadow-[2.5px_2.5px_0_#0f172a] dark:shadow-[2.5px_2.5px_0_#6366f1] text-slate-900 dark:text-white hover:bg-indigo-100 dark:hover:bg-indigo-500/25"
                    }`}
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
  // ── CHAPTER-WISE NAVIGATION STATIONS (01 -> 04 + CUSTOM & BOOKMARKS) ──
  // ═══════════════════════════════════════════════════════════════════
  const navGroups: NavGroup[] = [
    {
      chapterNum: "COVER",
      groupLabel: "STAGE",
      items: [
        {
          id: "desktop-cover",
          label: "Cover Studio (Laptop & Phone)",
          shortLabel: "Cover",
          badge: "Synced",
          accentBg: "bg-indigo-600 text-white",
        },
      ],
    },
    {
      chapterNum: "01",
      groupLabel: "ABOUT, SKILLS & WORK",
      items: [
        {
          id: "about",
          label: "Identity & Bio Plaque",
          shortLabel: "About",
          badge: "Ch. 01",
          accentBg: "bg-violet-600 text-white",
        },
        {
          id: "skills",
          label: "Technical Arsenal",
          shortLabel: "Skills",
          badge: `${(portfolio.skills || []).length} Stacks`,
          accentBg: "bg-fuchsia-600 text-white",
        },
        {
          id: "experience",
          label: "Work & Journey",
          shortLabel: "Work",
          badge: `${(portfolio.experiences || []).length} Stops`,
          accentBg: "bg-sky-600 text-white",
        },
      ],
    },
    {
      chapterNum: "02",
      groupLabel: "PROJECTS",
      items: [
        {
          id: "projects",
          label: "Projects Lab",
          shortLabel: "Projects",
          badge: `${(portfolio.projects || []).length} Builds`,
          accentBg: "bg-cyan-600 text-white",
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
          badge: `${(portfolio.certificates || []).length} Certs`,
          accentBg: "bg-emerald-600 text-white",
        },
      ],
    },
    {
      chapterNum: "04",
      groupLabel: "CONTACT & INBOX",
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
    {
      chapterNum: "✦",
      groupLabel: "CUSTOM & BOOKMARKS",
      items: [
        {
          id: "custom-sections",
          label: "Socius",
          shortLabel: "Custom",
          badge: `${(portfolio.customSections || []).length} Custom`,
          accentBg: "bg-amber-500 text-white",
        },
      ],
    },
  ];

  const flatTabs = navGroups.flatMap((g) =>
    g.items.map((item) => ({ ...item, groupLabel: g.groupLabel, chapterNum: g.chapterNum }))
  );
  const currentTabMeta = flatTabs.find((t) => t.id === activeTab) || flatTabs[0];

  return (
    <div className="admin-studio-shell min-h-screen bg-transparent text-slate-900 dark:text-slate-100 selection:bg-indigo-600 selection:text-white font-sans flex flex-col md:flex-row relative">
      <AdminPwaGuideModal
        open={pwa.showGuideModal}
        onClose={() => pwa.setShowGuideModal(false)}
        isIos={pwa.isIos}
      />

      {/* ── FLOATING STATUS TOASTS ── */}
      {isSaving && !toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-full bg-indigo-600/90 backdrop-blur-2xl text-white font-mono text-xs font-black uppercase tracking-wider shadow-[0_14px_34px_-10px_rgba(79,70,229,0.55),inset_0_1px_0_rgba(255,255,255,0.4)] border border-white/30">
          <RefreshCw className="w-4 h-4 animate-spin text-white shrink-0" />
          <span>Saving &amp; Syncing...</span>
        </div>
      )}

      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-full bg-slate-900/88 dark:bg-white/90 backdrop-blur-2xl text-white dark:text-slate-950 font-mono text-xs font-bold shadow-[0_14px_34px_-10px_rgba(15,23,42,0.45),inset_0_1px_0_rgba(255,255,255,0.25)] border border-white/20 dark:border-black/10">
          <CheckCircle className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {saveError && (
        <div className="fixed bottom-6 left-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-full bg-rose-600/90 backdrop-blur-2xl text-white font-mono text-xs font-bold shadow-[0_14px_34px_-10px_rgba(225,29,72,0.5),inset_0_1px_0_rgba(255,255,255,0.35)] border border-white/30">
          <AlertCircle className="w-4 h-4 text-white shrink-0" />
          <span>{saveError}</span>
        </div>
      )}

      {/* ── MOBILE TOP HEADER (Right-side Drawer Trigger) ── */}
      <div className="md:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-white/75 dark:bg-[#0b0e17]/80 backdrop-blur-2xl border-b border-white/80 dark:border-white/15">
        <div className="min-w-0 pr-2">
          <span className="font-['Space_Grotesk'] text-sm font-black uppercase tracking-tight text-slate-900 dark:text-white block leading-none">
            Socius Studio
          </span>
          <div className="mt-1 flex items-center gap-1.5 min-w-0">
            {currentTabMeta.chapterNum && (
              <span className="px-1.5 py-[1px] rounded-full bg-slate-900/[0.07] dark:bg-white/12 font-mono text-[8px] font-black uppercase tracking-wider text-slate-700 dark:text-slate-200 shrink-0">
                {currentTabMeta.chapterNum}
              </span>
            )}
            <span className="font-mono text-[9.5px] font-bold text-slate-500 dark:text-slate-400 uppercase truncate">
              {currentTabMeta.label}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLightTheme ? "Switch to Dark Mode" : "Switch to Light Mode"}
            title={isLightTheme ? "Light Mode (Click for Dark)" : "Dark Mode (Click for Light)"}
            className="w-8 h-8 rounded-full bg-white/80 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 border border-slate-900/12 dark:border-white/20 text-amber-500 dark:text-sky-300 inline-flex items-center justify-center cursor-pointer backdrop-blur-xl shadow-2xs transition-colors"
          >
            {isLightTheme ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
          {pwa.canShowInstall && (
            <button
              type="button"
              onClick={() => void pwa.triggerInstall()}
              className="px-2.5 py-1.5 rounded-full bg-white/80 dark:bg-white/10 border border-white/80 dark:border-white/20 text-slate-900 dark:text-white font-mono text-[10px] font-black uppercase tracking-wider cursor-pointer backdrop-blur-xl shadow-xs"
              title="Install Socius Admin as an App"
            >
              Install
            </button>
          )}
          <button
            type="button"
            onClick={() => void saveInstantly(portfolio, "All edits saved!")}
            disabled={isSaving}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-xs font-black uppercase border border-white/30 shadow-md cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{isSaving ? "..." : "Save"}</span>
          </button>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-full bg-white/75 dark:bg-white/10 border border-white/80 dark:border-white/20 text-slate-900 dark:text-white cursor-pointer backdrop-blur-xl shadow-xs"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-slate-900/35 z-40 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ── RIGHT-SIDE iOS LIQUID GLASS SIDEBAR DOCK (ZERO ICONS / LOGOS) ── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <aside
        className={`fixed z-50 top-2.5 bottom-2.5 right-2.5 rounded-[28px] md:top-3.5 md:bottom-3.5 md:right-3.5 md:rounded-[30px] overflow-hidden bg-white/84 dark:bg-[#0d111e]/88 backdrop-blur-[34px] backdrop-saturate-[185%] text-slate-900 dark:text-slate-100 border border-slate-900/[0.11] dark:border-white/[0.14] flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[-10px_18px_48px_-14px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,1)] dark:shadow-[-12px_24px_60px_-12px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.12)] ${
          isSidebarCollapsed ? "md:w-[82px]" : "md:w-[274px]"
        } w-[286px] ${
          isMobileMenuOpen ? "translate-x-0 shadow-2xl" : "translate-x-[calc(100%+20px)] md:translate-x-0"
        }`}
      >
        {/* Optical Liquid Glass Specular Sheen Overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-75 dark:opacity-35"
          style={{
            background:
              "linear-gradient(155deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.03) 48%, rgba(255,255,255,0.12) 100%)",
          }}
          aria-hidden="true"
        />

        {/* Mobile Floating Drawer Header (Zero Icons / Logos) */}
        <div className="relative z-10 md:hidden flex items-center justify-between px-4 pt-3 pb-2 border-b border-slate-900/[0.08] dark:border-white/[0.1] shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" aria-hidden="true" />
            <span className="font-mono text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 dark:text-slate-300">
              Chapters
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-900/[0.05] dark:bg-white/[0.1] border border-slate-900/10 dark:border-white/20 text-slate-800 dark:text-white cursor-pointer"
            aria-label="Close navigation menu"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Minimal Collapse Toggle Row (Desktop Only — Zero Brand / Status Text) */}
        <div
          className={`relative z-10 hidden md:flex items-center px-3.5 pt-2.5 pb-0.5 shrink-0 ${
            isSidebarCollapsed ? "justify-center" : "justify-end"
          }`}
        >
          <button
            type="button"
            onClick={() => setIsSidebarCollapsed((prev) => !prev)}
            className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white dark:bg-white/[0.1] hover:bg-slate-50 dark:hover:bg-white/[0.2] border border-slate-900/12 dark:border-white/20 backdrop-blur-xl text-slate-700 dark:text-white cursor-pointer shrink-0 transition-all hover:scale-105 active:scale-95 shadow-2xs font-mono text-sm font-black leading-none"
            title={isSidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            aria-label={isSidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {isSidebarCollapsed ? "‹" : "›"}
          </button>
        </div>

        {/* Pure iOS Liquid Glass Chapter-Wise Navigation Pills (Clean Hidden Scrollbar) */}
        <nav className="admin-sidebar-nav relative z-10 px-3 py-1.5 space-y-2 flex-1 overflow-y-auto">
          {navGroups.map((group, groupIdx) => (
            <div key={group.groupLabel} className="space-y-1">
              {isSidebarCollapsed ? (
                groupIdx > 0 && (
                  <div className="mx-auto my-1 w-7 h-px bg-slate-900/[0.1] dark:bg-white/[0.1]" aria-hidden="true" />
                )
              ) : (
                <div className="px-1.5 pt-0.5 flex items-center gap-1.5">
                  {group.chapterNum && (
                    <span className="px-1.5 py-[1px] rounded-full bg-slate-900/[0.07] dark:bg-white/[0.1] font-mono text-[8px] font-black tracking-wider text-slate-700 dark:text-slate-200 shrink-0">
                      {group.chapterNum}
                    </span>
                  )}
                  <span className="font-mono text-[8.5px] font-black uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400 truncate">
                    {group.groupLabel}
                  </span>
                  <span className="h-px flex-1 bg-slate-900/[0.08] dark:bg-white/[0.1]" aria-hidden="true" />
                </div>
              )}

              {group.items.map((tab) => {
                const isActive = activeTab === tab.id;
                const themeStyles = SIDEBAR_ITEM_THEMES[tab.id];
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
                      isSidebarCollapsed ? "justify-center px-1.5 py-1.5" : "justify-between px-3 py-1.5"
                    } rounded-[14px] font-mono text-[11px] border transition-all duration-200 cursor-pointer group ${
                      isActive
                        ? "text-slate-950 dark:text-white font-black border-transparent"
                        : "bg-slate-900/[0.025] dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.09] border-slate-900/[0.07] dark:border-white/[0.08] text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white font-semibold"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="adminSidebarActivePill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-[14px] bg-white dark:bg-white/[0.15] border border-slate-900/12 dark:border-white/25 shadow-[0_6px_16px_-4px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,1)] dark:shadow-[0_6px_20px_-4px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.2)] pointer-events-none"
                      />
                    )}

                    {isSidebarCollapsed ? (
                      <span className="relative z-10 text-[10px] font-black tracking-tight truncate">
                        {tab.shortLabel}
                      </span>
                    ) : (
                      <div className="relative z-10 flex items-center justify-between gap-2 w-full min-w-0">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 transition-transform duration-200 ${
                              isActive ? `${themeStyles.dotBg} scale-125` : "bg-slate-400/70 dark:bg-white/30"
                            }`}
                          />
                          <span className="truncate tracking-tight">{tab.label}</span>
                        </div>
                        {tab.id === "inquiries" && unseenMailCount > 0 && (
                          <span className="px-1.5 py-0.2 rounded-full bg-rose-500 text-white font-mono text-[9px] font-black shrink-0">
                            {unseenMailCount}
                          </span>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Bottom Glass Action Dock & Account Bar (Zero Logos / Icons) */}
        <div className="relative z-10 shrink-0">
          <div className="p-2.5 border-t border-slate-900/[0.08] dark:border-white/[0.1] bg-slate-900/[0.02] dark:bg-white/[0.02] space-y-2">
            {isSidebarCollapsed ? (
              <div className="flex flex-col gap-1.5 items-center">
                <button
                  type="button"
                  onClick={() => void saveInstantly(portfolio, "All edits saved!")}
                  disabled={isSaving}
                  className={`w-full py-1.5 rounded-full border font-mono text-[9.5px] font-black uppercase cursor-pointer transition-transform hover:-translate-y-0.5 disabled:opacity-50 shadow-2xs ${
                    isDirty
                      ? "bg-amber-300/90 text-amber-950 border-amber-400/70"
                      : "bg-emerald-500/15 dark:bg-emerald-500/25 text-emerald-800 dark:text-emerald-200 border-emerald-500/35"
                  }`}
                  title="Save All Edits (Ctrl+S)"
                >
                  {isSaving ? "..." : "Save"}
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
                  className="w-full py-1.5 rounded-full bg-white dark:bg-white/[0.08] hover:bg-slate-50 border border-slate-900/12 dark:border-white/15 font-mono text-[9.5px] font-bold text-slate-700 dark:text-sky-200 cursor-pointer transition-all"
                  title="Sync from Cloud"
                >
                  Sync
                </button>
                <Link
                  href="/"
                  target="_blank"
                  className="w-full py-1.5 rounded-full bg-white dark:bg-white/[0.08] hover:bg-slate-50 border border-slate-900/12 dark:border-white/15 font-mono text-[9.5px] font-bold text-slate-700 dark:text-white text-center cursor-pointer transition-all"
                  title="View Live Website"
                >
                  Live
                </Link>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="w-full py-1.5 rounded-full bg-white dark:bg-white/[0.08] hover:bg-slate-50 border border-slate-900/12 dark:border-white/15 font-mono text-[9.5px] font-bold text-slate-700 dark:text-amber-200 flex items-center justify-center cursor-pointer transition-all"
                  title={isLightTheme ? "Switch to Dark Mode" : "Switch to Light Mode"}
                >
                  {isLightTheme ? <Sun className="w-3 h-3 text-amber-500" /> : <Moon className="w-3 h-3 text-sky-300" />}
                </button>
                {pwa.canShowInstall && (
                  <button
                    type="button"
                    onClick={() => void pwa.triggerInstall()}
                    className="w-full py-1.5 rounded-full bg-indigo-500/15 dark:bg-indigo-400/20 hover:bg-indigo-500/25 border border-indigo-500/30 font-mono text-[9.5px] font-bold text-indigo-800 dark:text-indigo-200 cursor-pointer transition-all"
                    title="Install Admin App"
                  >
                    App
                  </button>
                )}
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => void saveInstantly(portfolio, "All edits saved!")}
                  disabled={isSaving}
                  className={`w-full py-2 px-3.5 rounded-full border backdrop-blur-xl hover:-translate-y-0.5 active:translate-y-0 font-mono text-[10.5px] font-black uppercase tracking-wider flex items-center justify-between transition-all cursor-pointer disabled:opacity-50 shadow-2xs ${
                    isDirty
                      ? "bg-amber-400/25 dark:bg-amber-500/30 text-amber-950 dark:text-amber-100 border-amber-500/45"
                      : "bg-emerald-500/15 dark:bg-emerald-500/22 text-emerald-900 dark:text-emerald-100 border-emerald-500/35"
                  }`}
                  title="Save All Edits (Ctrl+S / Cmd+S)"
                >
                  <span>{isSaving ? "Saving..." : "Save All Edits"}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[8.5px] font-black ${
                      isDirty
                        ? "bg-amber-500/25 text-amber-950 dark:text-amber-100"
                        : "bg-white/90 dark:bg-white/15 text-emerald-800 dark:text-emerald-200"
                    }`}
                  >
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
                    className="flex-1 py-1.5 px-2 rounded-full bg-white dark:bg-white/[0.08] hover:bg-slate-50 dark:hover:bg-white/[0.16] border border-slate-900/12 dark:border-white/15 font-mono text-[10px] font-bold text-slate-800 dark:text-sky-200 text-center whitespace-nowrap cursor-pointer transition-all shadow-2xs"
                    title="Pull latest saved data from cloud"
                  >
                    Sync
                  </button>

                  <Link
                    href="/"
                    target="_blank"
                    className="flex-1 py-1.5 px-2 rounded-full bg-white dark:bg-white/[0.08] hover:bg-slate-50 dark:hover:bg-white/[0.16] border border-slate-900/12 dark:border-white/15 font-mono text-[10px] font-bold text-slate-800 dark:text-white text-center whitespace-nowrap cursor-pointer transition-all shadow-2xs"
                  >
                    Live Site ↗
                  </Link>

                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={isLightTheme ? "Switch to Dark Mode" : "Switch to Light Mode"}
                    title={isLightTheme ? "Switch to Dark Mode" : "Switch to Light Mode"}
                    className="py-1.5 px-2.5 rounded-full bg-white dark:bg-white/[0.08] hover:bg-slate-50 dark:hover:bg-white/[0.16] border border-slate-900/12 dark:border-white/15 font-mono text-[10px] font-bold text-slate-800 dark:text-amber-200 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer transition-all shadow-2xs shrink-0"
                  >
                    {isLightTheme ? (
                      <>
                        <Sun className="w-3 h-3 text-amber-500" />
                        <span>Light</span>
                      </>
                    ) : (
                      <>
                        <Moon className="w-3 h-3 text-sky-300" />
                        <span>Dark</span>
                      </>
                    )}
                  </button>
                </div>

                {pwa.canShowInstall && (
                  <button
                    type="button"
                    onClick={() => void pwa.triggerInstall()}
                    className="w-full py-1.5 px-3 rounded-full bg-indigo-500/10 dark:bg-indigo-400/18 hover:bg-indigo-500/18 dark:hover:bg-indigo-400/28 border border-indigo-500/25 dark:border-indigo-300/30 font-mono text-[10px] font-black uppercase tracking-wider text-indigo-700 dark:text-indigo-200 text-center cursor-pointer transition-all"
                    title="Install Private Admin App"
                  >
                    Install Admin App ↗
                  </button>
                )}
              </>
            )}
          </div>

          {/* Account & Sign Out (Pure Text, Zero Logo / Favicon) */}
          <div className="px-3.5 py-2 border-t border-slate-900/[0.08] dark:border-white/[0.1] bg-slate-900/[0.025] dark:bg-white/[0.03] flex items-center justify-between gap-2">
            {!isSidebarCollapsed && (
              <div className="min-w-0">
                <span className="block font-mono text-[11px] font-black text-slate-900 dark:text-white truncate leading-tight">
                  {authUser?.name || portfolio.personal?.name || "Harsh Aryan"}
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[9px] font-semibold text-emerald-700 dark:text-emerald-400 truncate mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                  <span className="truncate">{authUser?.email || "Super Admin"}</span>
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={() => void handleLogout()}
              className={`px-2.5 py-1.5 rounded-full bg-rose-500/12 dark:bg-rose-500/18 hover:bg-rose-500 hover:text-white border border-rose-500/25 dark:border-rose-400/30 font-mono text-[9.5px] font-black uppercase tracking-wider text-rose-600 dark:text-rose-300 transition-all cursor-pointer shrink-0 ${
                isSidebarCollapsed ? "mx-auto w-full text-center" : ""
              }`}
              title="Log Out"
            >
              {isSidebarCollapsed ? "Exit" : "Log Out"}
            </button>
          </div>
        </div>
      </aside>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ── MAIN WORKSPACE (OFFSET FOR RIGHT-SIDE LIQUID GLASS SIDEBAR) ── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <div
        className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isSidebarCollapsed ? "md:mr-[102px]" : "md:mr-[294px]"
        }`}
      >
        {/* Active Station Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 max-w-[1440px] w-full">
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
                />
              )}

              {activeTab === "experience" && (
                <ExperienceTab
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

              {activeTab === "custom-sections" && (
                <CustomSectionsTab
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
                  onMessagesSync={setInboxMessages}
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
            className="fixed bottom-4 left-4 z-40 flex flex-col items-start gap-2.5 max-w-[calc(100vw-2rem)]"
          >
            <AnimatePresence>
              {isMailTrayOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              className="w-[calc(100vw-2rem)] sm:w-[390px] max-h-[62vh] rounded-[26px] bg-[#ffffffeb] dark:bg-[#0e1320f2] backdrop-blur-2xl border border-slate-900/12 dark:border-white/18 shadow-[0_24px_60px_-14px_rgba(15,23,42,0.28)] dark:shadow-[0_26px_64px_-12px_rgba(0,0,0,0.88)] overflow-hidden flex flex-col"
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
          className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full border backdrop-blur-2xl transition-all cursor-pointer shadow-[0_12px_28px_-8px_rgba(15,23,42,0.2)] dark:shadow-[0_14px_32px_-8px_rgba(0,0,0,0.8)] font-mono text-[11px] ${
            unseenMailCount > 0
              ? "bg-[#fffffff2] dark:bg-[#131828f2] border-rose-500/45 text-slate-900 dark:text-white hover:-translate-y-0.5"
              : "bg-[#ffffffe0] dark:bg-[#0e1320eb] border-slate-900/12 dark:border-white/16 text-slate-800 dark:text-slate-200 hover:-translate-y-0.5"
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
