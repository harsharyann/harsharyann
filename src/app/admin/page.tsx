"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import {
  Inbox,
  LayoutTemplate,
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
} from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { PortfolioData } from "@/data/portfolioData";
import { supabase } from "@/lib/supabase";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

// Modular Tabs
import { InquiriesTab } from "./tabs/InquiriesTab";
import { CoverStudioTab } from "./tabs/CoverStudioTab";
import { AboutTab } from "./tabs/AboutTab";
import { CareerTab } from "./tabs/CareerTab";
import { ProjectsTab } from "./tabs/ProjectsTab";
import { CertificatesTab } from "./tabs/CertificatesTab";
import { SkillsTab } from "./tabs/SkillsTab";
import { ContactTab } from "./tabs/ContactTab";

export type AdminTab =
  | "inquiries"
  | "cover"
  | "about"
  | "career"
  | "projects"
  | "certificates"
  | "skills"
  | "contact"
  | "sublines"
  | "badges"
  | "experience"
  | "milestones"
  | "highlights";

export default function AdminPage() {
  const { data: initialData, updateData, refreshData } = usePortfolio();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [authError, setAuthError] = useState("");
  const [inactivityNotice, setInactivityNotice] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const googleBtnRef = useRef<HTMLDivElement>(null);

  // Portfolio Form State & Smart Initialization
  const [portfolio, setPortfolioState] = useState<PortfolioData>(initialData);
  const isFormInitializedRef = useRef(false);
  const isDirtyRef = useRef(false);
  const portfolioRef = useRef<PortfolioData>(portfolio);
  portfolioRef.current = portfolio;

  const setPortfolio: React.Dispatch<React.SetStateAction<PortfolioData>> = useCallback((action) => {
    isDirtyRef.current = true;
    setPortfolioState(action);
  }, []);

  // Sync with initialData
  useEffect(() => {
    if (initialData && initialData.personal) {
      if (!isFormInitializedRef.current) {
        setPortfolioState(initialData);
        portfolioRef.current = initialData;
        isFormInitializedRef.current = true;
      } else if (!isDirtyRef.current) {
        const currentSavedTime = (portfolioRef.current as any)?._lastSavedAt || 0;
        const incomingSavedTime = (initialData as any)?._lastSavedAt || 0;
        if (incomingSavedTime > currentSavedTime) {
          setPortfolioState(initialData);
          portfolioRef.current = initialData;
        }
      }
    }
  }, [initialData]);

  // Tab State & UI States
  const [activeTab, setActiveTab] = useState<AdminTab>("cover");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [saveError, setSaveError] = useState("");

  // Check auth status on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/admin/auth");
        const json = await res.json();
        setIsAuthenticated(Boolean(json.authenticated));
      } catch {
        setIsAuthenticated(false);
      }
    };
    checkAuth();
  }, []);

  // Google OAuth Credential Handler
  const handleGoogleCredentialResponse = async (response: any) => {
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
        await refreshData();
      } else {
        setAuthError(data.error || "Google authentication failed.");
      }
    } catch {
      setAuthError("Failed to authenticate with Google. Please check your network connection.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Mount Google GIS Button
  useEffect(() => {
    if (isAuthenticated) return;

    let retryTimer: NodeJS.Timeout | null = null;
    const renderGoogleBtn = () => {
      const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
      if (!clientId) {
        setAuthError("Google Client ID is missing. Check .env configuration.");
        return true;
      }

      const google = (window as any).google;
      if (!google?.accounts?.id || !googleBtnRef.current) return false;

      try {
        google.accounts.id.initialize({
          client_id: clientId,
          callback: handleGoogleCredentialResponse,
        });
        googleBtnRef.current.innerHTML = "";
        google.accounts.id.renderButton(googleBtnRef.current, {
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

    let script = document.querySelector('script[src*="accounts.google.com/gsi/client"]') as HTMLScriptElement;
    if (!script) {
      script = document.createElement("script");
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
    }

    let attempts = 0;
    retryTimer = setInterval(() => {
      attempts++;
      if (renderGoogleBtn() || attempts > 50) {
        if (retryTimer) clearInterval(retryTimer);
      }
    }, 100);

    return () => {
      if (retryTimer) clearInterval(retryTimer);
    };
  }, [isAuthenticated]);

  // Handle Logout
  const handleLogout = useCallback(async () => {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
      setIsAuthenticated(false);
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
        handleLogout();
        setInactivityNotice("Session ended due to 15 minutes of inactivity.");
      }
    }, 30000);

    return () => {
      events.forEach((evt) => window.removeEventListener(evt, recordActivity));
      clearInterval(interval);
    };
  }, [isAuthenticated, handleLogout]);

  // Central Instant Save Handler
  const saveInstantly = async (
    dataToSave?: PortfolioData,
    successMsg: string = "Saved to Portfolio!"
  ) => {
    const payload = dataToSave || portfolioRef.current || portfolio;
    setIsSaving(true);
    setSaveError("");
    try {
      const result = await updateData(payload);
      if (result.success) {
        isDirtyRef.current = false;
        if (result.data) {
          setPortfolioState(result.data);
          portfolioRef.current = result.data;
        }
        const displayMsg =
          successMsg.includes("Supabase") || successMsg.includes("cloud")
            ? successMsg
            : `✦ ${successMsg} (Synced to Supabase!)`;
        setToastMessage(displayMsg);
        setTimeout(() => setToastMessage(null), 3500);
      } else {
        const errorMsg = result.error || "Failed to save. Make sure server is reachable.";
        setSaveError(errorMsg);
        setTimeout(() => setSaveError(""), 5000);
      }
    } catch (err: any) {
      setSaveError(err?.message || "Error saving data.");
      setTimeout(() => setSaveError(""), 5000);
    } finally {
      setIsSaving(false);
    }
  };

  // Export Store Backup JSON
  const handleExportStore = () => {
    try {
      const current = portfolioRef.current || portfolio;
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
        const parsed = JSON.parse(e.target?.result as string);
        if (!parsed || !parsed.personal) {
          alert("Invalid portfolio store JSON: missing personal data.");
          return;
        }
        setPortfolio(parsed);
        portfolioRef.current = parsed;
        await saveInstantly(parsed, "✦ Backup store imported & saved!");
      } catch {
        alert("Failed to parse JSON file.");
      }
    };
    reader.readAsText(file);
  };

  // ═══════════════════════════════════════════════════════════════════
  // ── AUTH CHECK / LOGIN VIEW ──
  // ═══════════════════════════════════════════════════════════════════
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-[#faf7f2] flex items-center justify-center">
        <div className="flex items-center gap-3 font-mono text-sm font-bold text-stone-700 bg-white p-6 rounded-2xl border-2 border-black shadow-[4px_4px_0_#000]">
          <RefreshCw className="w-5 h-5 animate-spin text-amber-500" />
          <span>Verifying Admin Authorization...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#f7f3ea] flex flex-col items-center justify-center p-4 sm:p-6 text-stone-900 font-sans selection:bg-amber-400 selection:text-black relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.08]"
          style={{
            backgroundImage: "radial-gradient(currentColor 1.2px, transparent 1.2px)",
            backgroundSize: "20px 20px",
          }}
        />

        <div className="relative w-full max-w-md">
          <div className="w-full p-6 sm:p-8 rounded-[28px] bg-[#fffef9] border-[2.5px] border-black shadow-[8px_8px_0_#000] space-y-6 relative z-20">
            {inactivityNotice && (
              <div className="p-3.5 rounded-xl bg-amber-50 border-2 border-amber-400 text-amber-900 font-mono text-xs flex items-center gap-2 shadow-[2px_2px_0_#d97706]">
                <Clock className="w-4 h-4 shrink-0 text-amber-600" />
                <span>{inactivityNotice}</span>
              </div>
            )}

            {authError && (
              <div className="p-3.5 rounded-xl bg-red-50 border-2 border-red-400 text-red-700 font-mono text-xs flex items-center gap-2 shadow-[2px_2px_0_#dc2626]">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <div className="flex flex-col items-center text-center space-y-1.5 pt-2 pb-1">
              <div className="w-12 h-12 rounded-2xl bg-amber-400 border-2 border-black shadow-[3px_3px_0_#000] flex items-center justify-center mb-2">
                <span className="font-['Space_Grotesk'] text-xl font-black">H</span>
              </div>
              <h2 className="font-mono text-base font-black uppercase tracking-wider text-stone-900">
                Admin Console
              </h2>
              <p className="font-mono text-xs text-stone-500">
                Sign in with your Google account to manage portfolio
              </p>
            </div>

            <div className="space-y-3 py-2 flex flex-col items-center">
              {isLoggingIn ? (
                <div className="w-full py-3.5 px-4 rounded-xl bg-amber-50 border-2 border-amber-400 text-amber-900 font-mono text-xs flex items-center justify-center gap-2 shadow-xs">
                  <RefreshCw className="w-4 h-4 animate-spin text-amber-600" />
                  <span className="font-bold">Signing in...</span>
                </div>
              ) : (
                <div ref={googleBtnRef} className="w-full flex justify-center min-h-[44px]" />
              )}
            </div>

            <div className="pt-4 border-t border-stone-200 text-center">
              <Link
                href="/"
                className="font-mono text-xs font-bold text-stone-500 hover:text-black transition-colors inline-flex items-center gap-1.5"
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
  // ── NAVIGATION STATIONS DEFINITION (7 FOCUSED HUBS) ──
  // ═══════════════════════════════════════════════════════════════════
  const navTabs = [
    {
      id: "cover" as AdminTab,
      label: "Hero & Cover Studio",
      icon: LayoutTemplate,
      category: "PRESENTATION",
      badge: "Mobile & Desktop",
    },
    {
      id: "about" as AdminTab,
      label: "Identity & Bio Plaque",
      icon: User,
      category: "FOUNDATION",
      badge: "Photo Mount",
    },
    {
      id: "career" as AdminTab,
      label: "Career & Roadmap",
      icon: Briefcase,
      category: "TRAJECTORY",
      badge: `${(portfolio.experiences || []).length} Roles`,
    },
    {
      id: "projects" as AdminTab,
      label: "Projects Lab",
      icon: FolderGit2,
      category: "CREATIONS",
      badge: `${(portfolio.projects || []).length} Builds`,
    },
    {
      id: "certificates" as AdminTab,
      label: "Certificates & Laurels",
      icon: Award,
      category: "CREDENTIALS",
      badge: `${(portfolio.certificates || []).length} Certs`,
    },
    {
      id: "skills" as AdminTab,
      label: "Technical Arsenal",
      icon: Code2,
      category: "CAPABILITIES",
      badge: `${(portfolio.skills || []).length} Stacks`,
    },
    {
      id: "contact" as AdminTab,
      label: "Station & Coordinates",
      icon: Send,
      category: "COMMUNICATIONS",
      badge: "Coordinates",
    },
    {
      id: "inquiries" as AdminTab,
      label: "Inquiries Dispatch",
      icon: Inbox,
      category: "COMMUNICATIONS",
      badge: "Mailbox",
    },
  ];

  // Map legacy tabs to consolidated stations
  const resolvedActiveTab: AdminTab =
    activeTab === "sublines" || activeTab === "badges"
      ? "cover"
      : activeTab === "experience" || activeTab === "milestones" || activeTab === "highlights"
      ? "career"
      : activeTab;

  return (
    <div className="min-h-screen bg-[#faf7f2] text-stone-900 selection:bg-amber-400 selection:text-black font-sans flex flex-col md:flex-row relative">
      {/* Toast Notification */}
      {isSaving && !toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-amber-400 text-black font-mono text-xs font-black uppercase tracking-wider shadow-[0_10px_30px_rgba(0,0,0,0.3)] border-2 border-black animate-in fade-in slide-in-from-bottom-3 duration-200">
          <RefreshCw className="w-4 h-4 animate-spin text-black shrink-0" />
          <span>Saving changes...</span>
        </div>
      )}

      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-black text-white font-mono text-xs font-bold shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-white/20 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {saveError && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-rose-600 text-white font-mono text-xs font-bold shadow-lg border-2 border-black">
          <AlertCircle className="w-4 h-4 text-white shrink-0" />
          <span>{saveError}</span>
        </div>
      )}

      {/* Mobile Top Header */}
      <div className="md:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-white/95 backdrop-blur-xl border-b border-stone-200 shadow-xs">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <span className="font-['Space_Grotesk'] text-base font-black uppercase tracking-tight text-stone-900">
            Socius Studio
          </span>
        </div>

        <button
          onClick={() => saveInstantly(portfolio, "All changes saved!")}
          disabled={isSaving}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 text-black font-mono text-xs font-black uppercase tracking-wider border border-black shadow-xs cursor-pointer"
        >
          <Save className="w-3.5 h-3.5" />
          <span>{isSaving ? "Saving..." : "Save"}</span>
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
      {/* ── SIDEBAR NAVIGATION ── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-[#FAF8F5] text-stone-900 border-r-2 border-black flex flex-col justify-between transition-transform duration-200 ease-in-out md:translate-x-0 ${
          isMobileMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="flex flex-col flex-1 overflow-y-auto">
          {/* Header Brand */}
          <div className="p-5 border-b-2 border-stone-200 bg-white">
            <Link
              href="/"
              className="flex items-center gap-3 group cursor-pointer"
              title="Return to Live Portfolio"
            >
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-amber-400 text-black border-2 border-black shadow-[2px_2px_0_#000] group-hover:scale-105 transition-transform overflow-hidden font-['Space_Grotesk'] font-black text-sm">
                HA
              </div>
              <div className="flex flex-col">
                <span className="font-['Space_Grotesk'] text-base font-black tracking-tight text-stone-900 group-hover:text-amber-600 transition-colors leading-none">
                  SOCIUS STUDIO
                </span>
                <span className="font-mono text-[9px] text-emerald-700 flex items-center gap-1.5 mt-1 font-bold tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_6px_#10b981]" />
                  <span>SUPABASE SYNCED</span>
                </span>
              </div>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1 flex-1">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = resolvedActiveTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl font-mono text-xs transition-all cursor-pointer group ${
                    isActive
                      ? "bg-amber-400 text-black font-black border-2 border-black shadow-[2.5px_2.5px_0_#000]"
                      : "text-stone-700 hover:bg-white hover:text-black font-bold border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? "text-black" : "text-stone-500 group-hover:text-black"}`} />
                    <span>{tab.label}</span>
                  </div>

                  <span
                    className={`text-[9px] px-2 py-0.5 rounded-full font-mono font-bold ${
                      isActive ? "bg-black text-amber-300" : "bg-stone-200 text-stone-600"
                    }`}
                  >
                    {tab.badge}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Backup / Export / Import Controls */}
          <div className="p-3 border-t border-stone-200 space-y-1.5 bg-stone-50">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleExportStore}
                className="flex-1 py-1.5 px-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 font-mono text-[10px] font-bold text-stone-700 flex items-center justify-center gap-1 cursor-pointer transition-all"
                title="Download backup JSON"
              >
                <Download className="w-3 h-3 text-stone-500" />
                <span>Export JSON</span>
              </button>
              <label
                className="flex-1 py-1.5 px-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 font-mono text-[10px] font-bold text-stone-700 flex items-center justify-center gap-1 cursor-pointer transition-all"
                title="Restore from JSON"
              >
                <Upload className="w-3 h-3 text-stone-500" />
                <span>Import JSON</span>
                <input
                  type="file"
                  accept="application/json"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleImportStore(f);
                  }}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Footer User / Logout */}
          <div className="p-4 border-t-2 border-stone-200 bg-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-mono text-xs font-bold text-stone-700 truncate max-w-[130px]">
                {portfolio.personal?.name || "Harsh Aryan"}
              </span>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="p-2 rounded-xl bg-stone-100 hover:bg-red-50 text-stone-600 hover:text-red-600 transition-colors cursor-pointer"
              title="Log Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* ── MAIN CONTENT AREA ── */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      <main className="flex-1 md:ml-72 min-h-screen p-4 sm:p-6 lg:p-8 max-w-7xl">
        {resolvedActiveTab === "cover" && (
          <CoverStudioTab
            portfolio={portfolio}
            setPortfolio={setPortfolio}
            saveInstantly={saveInstantly}
          />
        )}

        {resolvedActiveTab === "about" && (
          <AboutTab
            portfolio={portfolio}
            setPortfolio={setPortfolio}
            saveInstantly={saveInstantly}
          />
        )}

        {resolvedActiveTab === "career" && (
          <CareerTab
            portfolio={portfolio}
            setPortfolio={setPortfolio}
            saveInstantly={saveInstantly}
          />
        )}

        {resolvedActiveTab === "projects" && (
          <ProjectsTab
            portfolio={portfolio}
            setPortfolio={setPortfolio}
            saveInstantly={saveInstantly}
          />
        )}

        {resolvedActiveTab === "certificates" && (
          <CertificatesTab
            portfolio={portfolio}
            setPortfolio={setPortfolio}
            saveInstantly={saveInstantly}
          />
        )}

        {resolvedActiveTab === "skills" && (
          <SkillsTab
            portfolio={portfolio}
            setPortfolio={setPortfolio}
            saveInstantly={saveInstantly}
          />
        )}

        {resolvedActiveTab === "contact" && (
          <ContactTab
            portfolio={portfolio}
            setPortfolio={setPortfolio}
            saveInstantly={saveInstantly}
          />
        )}

        {resolvedActiveTab === "inquiries" && (
          <InquiriesTab
            portfolio={portfolio}
            setPortfolio={setPortfolio}
            saveInstantly={saveInstantly}
          />
        )}
      </main>
    </div>
  );
}
