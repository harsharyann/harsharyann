"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from "react";
import { portfolioData as initialDefaultData, PortfolioData } from "@/data/portfolioData";
import { supabase } from "@/lib/supabase";

type VersionedPortfolioData = PortfolioData & { _lastSavedAt?: number };

export interface SaveResult {
  success: boolean;
  error?: string;
  data?: PortfolioData;
}

interface PortfolioContextType {
  data: PortfolioData;
  isLoading: boolean;
  isSaving: boolean;
  lastSaveError: string | null;
  updateData: (newData: PortfolioData) => Promise<SaveResult>;
  resetData: () => Promise<boolean>;
  refreshData: (force?: boolean) => Promise<void>;
  syncServerSnapshot: (serverData: PortfolioData, verifiedLocalResume?: string | null) => void;
  verifiedLocalResumeUrl: string | null;
  isCoverOpen: boolean;
  instantCoverDismiss: boolean;
  openCover: () => void;
  closeCover: () => void;
}

const PortfolioContext = createContext<PortfolioContextType>({
  data: initialDefaultData,
  isLoading: false,
  isSaving: false,
  lastSaveError: null,
  updateData: async () => ({ success: false, error: "Not initialized" }),
  resetData: async () => false,
  refreshData: async () => {},
  syncServerSnapshot: () => {},
  verifiedLocalResumeUrl: null,
  isCoverOpen: true,
  instantCoverDismiss: false,
  openCover: () => {},
  closeCover: () => {},
});

const LOCAL_STORAGE_KEY = "harsh_portfolio_data_v3";
const BROADCAST_CHANNEL_NAME = "socius_portfolio_sync";
const COVER_SESSION_KEY = "socius_cover_dismissed";
const LAST_SECTION_KEY = "socius_last_section";
const LAST_SCROLL_KEY = "socius_last_scroll_y";

function getElementDocumentTop(el: HTMLElement): number {
  let top = 0;
  let curr: HTMLElement | null = el;
  while (curr) {
    top += curr.offsetTop;
    curr = curr.offsetParent as HTMLElement | null;
  }
  return top;
}

export function PortfolioProvider({
  children,
  initialData,
  initialVerifiedLocalResumeUrl = null,
}: {
  children: React.ReactNode;
  initialData?: PortfolioData;
  initialVerifiedLocalResumeUrl?: string | null;
}) {
  const [data, setData] = useState<PortfolioData>(initialData || initialDefaultData);
  const [verifiedLocalResumeUrl, setVerifiedLocalResumeUrl] = useState<string | null>(
    initialVerifiedLocalResumeUrl
  );
  const [isLoading, setIsLoading] = useState<boolean>(!initialData);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [lastSaveError, setLastSaveError] = useState<string | null>(null);
  const [isCoverOpen, setIsCoverOpen] = useState<boolean>(true);
  const [instantCoverDismiss, setInstantCoverDismiss] = useState<boolean>(false);

  const isSavingRef = useRef(false);
  const lastRefreshTimeRef = useRef(0);
  const lastServerHydrateRef = useRef(0);
  const dataRef = useRef<PortfolioData>(initialData || initialDefaultData);
  const broadcastChannelRef = useRef<BroadcastChannel | null>(null);

  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  const normalizeWithDefaults = useCallback((raw: PortfolioData): VersionedPortfolioData => {
    return {
      ...raw,
      personal: {
        ...initialDefaultData.personal,
        ...raw.personal,
      },
    };
  }, []);

  const broadcastSync = useCallback((payload: PortfolioData) => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      try {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
      } catch {}
    }
    try {
      window.dispatchEvent(new CustomEvent("portfolio-data-synced", { detail: payload }));
      if (broadcastChannelRef.current) {
        broadcastChannelRef.current.postMessage({ type: "LATEST_DATA", payload });
      } else if (typeof BroadcastChannel !== "undefined") {
        const bc = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
        bc.postMessage({ type: "LATEST_DATA", payload });
        bc.close();
      }
    } catch {}
  }, []);

  const applyDataIfNewer = useCallback(
    (incoming: PortfolioData, allowEqual = false) => {
      if (!incoming || !incoming.personal || isSavingRef.current) return false;
      const normalized = normalizeWithDefaults(incoming);
      const currentTs = (dataRef.current as VersionedPortfolioData)?._lastSavedAt || 0;
      const incomingTs = normalized._lastSavedAt || 0;
      if (incomingTs > 0 && currentTs > 0) {
        if (allowEqual ? incomingTs < currentTs : incomingTs <= currentTs) {
          return false;
        }
      }
      dataRef.current = normalized;
      setData(normalized);
      return true;
    },
    [normalizeWithDefaults]
  );

  // Clear legacy poisoned localStorage cache (e.g. from previous dummy projects)
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      localStorage.removeItem("socius_portfolio_data");
    } catch {}
  }, []);

  // Sync Cover State & exact scroll position on initial load / refresh so user STAYS on the page they were on
  useEffect(() => {
    if (typeof window === "undefined") return;
    let cancelled = false;
    const timers: number[] = [];
    let rafId = 0;

    const cancelAutoScroll = () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
      if (rafId) window.cancelAnimationFrame(rafId);
    };

    try {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }

      const rawHash = window.location.hash;
      const cleanHash = rawHash.replace(/^#/, "").trim();
      const isExplicitCoverHash = cleanHash === "cover";
      const hasSpecificSectionHash = Boolean(cleanHash && cleanHash !== "cover");
      const isNotHomeRoot = window.location.pathname !== "/";
      const storedLastSec = sessionStorage.getItem(LAST_SECTION_KEY);
      const isDismissed = sessionStorage.getItem(COVER_SESSION_KEY) === "true";

      if (isExplicitCoverHash) {
        sessionStorage.removeItem(COVER_SESSION_KEY);
        sessionStorage.removeItem(LAST_SECTION_KEY);
        sessionStorage.removeItem(LAST_SCROLL_KEY);
        document.documentElement.removeAttribute("data-cover-dismissed");
        return;
      }

      // If on a non-home route (e.g. /admin, /resume), simply keep cover closed without touching scroll
      if (isNotHomeRoot) {
        document.documentElement.setAttribute("data-cover-dismissed", "1");
        queueMicrotask(() => {
          setInstantCoverDismiss(true);
          setIsCoverOpen(false);
        });
        return;
      }

      const targetId = hasSpecificSectionHash
        ? cleanHash
        : isDismissed || (storedLastSec && storedLastSec !== "cover")
          ? storedLastSec && storedLastSec !== "cover"
            ? storedLastSec
            : "about"
          : null;

      if (!targetId) {
        document.documentElement.removeAttribute("data-cover-dismissed");
        return;
      }

      // Read saved pixel scroll BEFORE any scroll events overwrite it
      let savedScroll: { section?: string; y?: number; isMobile?: boolean } | null = null;
      try {
        const rawSaved = sessionStorage.getItem(LAST_SCROLL_KEY);
        if (rawSaved) savedScroll = JSON.parse(rawSaved);
      } catch {}

      document.documentElement.setAttribute("data-cover-dismissed", "1");
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      sessionStorage.setItem(COVER_SESSION_KEY, "true");
      sessionStorage.setItem(LAST_SECTION_KEY, targetId);
      if (window.location.hash !== `#${targetId}`) {
        window.history.replaceState(null, "", `/#${targetId}`);
      }

      queueMicrotask(() => {
        setInstantCoverDismiss(true);
        setIsCoverOpen(false);
      });

      const isMobileNow = window.matchMedia("(max-width: 767px)").matches;
      const scrollToTarget = () => {
        if (cancelled) return;
        const targetEl = document.getElementById(targetId);
        if (!targetEl) return;

        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";

        const elTop = getElementDocumentTop(targetEl);
        const elHeight = targetEl.offsetHeight || 0;
        if (
          savedScroll &&
          savedScroll.section === targetId &&
          savedScroll.isMobile === isMobileNow &&
          typeof savedScroll.y === "number" &&
          savedScroll.y >= Math.max(0, elTop - 16) &&
          savedScroll.y <= elTop + Math.max(0, elHeight - 80)
        ) {
          window.scrollTo({ top: savedScroll.y, behavior: "instant" });
        } else {
          window.scrollTo({ top: elTop, behavior: "instant" });
        }
      };

      // Cancel auto-realign the instant the user starts interacting
      window.addEventListener("wheel", cancelAutoScroll, { passive: true, once: true });
      window.addEventListener("touchstart", cancelAutoScroll, { passive: true, once: true });
      window.addEventListener("keydown", cancelAutoScroll, { once: true });

      rafId = window.requestAnimationFrame(() => {
        scrollToTarget();
        timers.push(window.setTimeout(scrollToTarget, 60));
        timers.push(window.setTimeout(scrollToTarget, 200));
        timers.push(window.setTimeout(scrollToTarget, 450));
      });

      return () => {
        cancelAutoScroll();
        window.removeEventListener("wheel", cancelAutoScroll);
        window.removeEventListener("touchstart", cancelAutoScroll);
        window.removeEventListener("keydown", cancelAutoScroll);
      };
    } catch {
      // Safe fallback
    }
  }, []);

  const openCover = useCallback(() => {
    setInstantCoverDismiss(false);
    setIsCoverOpen(true);
    if (typeof window !== "undefined") {
      try {
        sessionStorage.removeItem(COVER_SESSION_KEY);
        sessionStorage.removeItem(LAST_SECTION_KEY);
        sessionStorage.removeItem(LAST_SCROLL_KEY);
        document.documentElement.removeAttribute("data-cover-dismissed");
      } catch {}
      window.scrollTo({ top: 0, behavior: "instant" });
      if (window.history && window.location.hash) {
        window.history.pushState(null, "", "/");
      }
    }
  }, []);

  const closeCover = useCallback(() => {
    setInstantCoverDismiss(false);
    setIsCoverOpen(false);
    if (typeof window !== "undefined") {
      try {
        sessionStorage.setItem(COVER_SESSION_KEY, "true");
        sessionStorage.setItem(LAST_SECTION_KEY, "about");
        sessionStorage.removeItem(LAST_SCROLL_KEY);
        document.documentElement.setAttribute("data-cover-dismissed", "1");
        if (window.location.pathname === "/" && window.location.hash !== "#about") {
          window.history.replaceState(null, "", "/#about");
        }
      } catch {}
    }
  }, []);

  const refreshData = useCallback(
    async (force = false) => {
      // Prevent refetching while a save is currently in progress
      if (isSavingRef.current) return;

      const now = Date.now();
      // Skip redundant fetch if fresh server snapshot just hydrated or refreshed recently
      if (!force && (now - lastRefreshTimeRef.current < 4000 || now - lastServerHydrateRef.current < 2500)) {
        return;
      }
      lastRefreshTimeRef.current = now;

      // 1. Direct Supabase Cloud Read with 4s timeout fallback so slow networks never hang
      if (supabase) {
        try {
          const client = supabase;
          const queryPromise = client
            .from("portfolio_data")
            .select("data")
            .eq("id", "main")
            .maybeSingle();

          const timeoutPromise = new Promise<null>((resolve) =>
            setTimeout(() => resolve(null), 4000)
          );

          const sbResult = await Promise.race([queryPromise, timeoutPromise]);
          if (
            sbResult &&
            !sbResult.error &&
            sbResult.data?.data &&
            sbResult.data.data.personal &&
            !isSavingRef.current
          ) {
            const cloudData = normalizeWithDefaults(sbResult.data.data as VersionedPortfolioData);
            if (applyDataIfNewer(cloudData, true) && typeof window !== "undefined") {
              try {
                localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cloudData));
              } catch {
                try {
                  localStorage.removeItem(LOCAL_STORAGE_KEY);
                } catch {}
              }
            }
            setIsLoading(false);
            return;
          }
        } catch (sbErr) {
          console.warn("Direct Supabase fetch fallback to API route:", sbErr);
        }
      }

      // 2. Fallback to API route /api/portfolio with abort timeout
      try {
        const controller = new AbortController();
        const apiTimer = setTimeout(() => controller.abort(), 6000);
        const res = await fetch(`/api/portfolio?_t=${Date.now()}`, {
          cache: "no-store",
          headers: { "Cache-Control": "no-cache" },
          signal: controller.signal,
        });
        clearTimeout(apiTimer);
        if (res.ok) {
          const json = await res.json();
          if (json && json.personal && !isSavingRef.current) {
            const normalized = normalizeWithDefaults(json);
            if (applyDataIfNewer(normalized, true) && typeof window !== "undefined") {
              try {
                localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(normalized));
              } catch (quotaErr) {
                console.warn("localStorage quota warning:", quotaErr);
              }
            }
            return;
          }
        }
      } catch (err) {
        console.warn("Could not fetch remote portfolio data, falling back to local:", err);
      } finally {
        setIsLoading(false);
      }

      // 3. Offline fallback to localStorage only if cloud is unreachable
      if (typeof window !== "undefined") {
        try {
          const local = localStorage.getItem(LOCAL_STORAGE_KEY);
          if (local) {
            const parsed = JSON.parse(local);
            if (parsed && parsed.personal && !isSavingRef.current) {
              applyDataIfNewer(parsed, false);
            }
          }
        } catch {}
      }
    },
    [applyDataIfNewer, normalizeWithDefaults]
  );

  // Hydrate from localStorage immediately on mount, skip duplicate fetch if SSR already hydrated freshly
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const local = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (local) {
          const parsed = JSON.parse(local) as VersionedPortfolioData;
          if (parsed && parsed.personal) {
            queueMicrotask(() => {
              applyDataIfNewer(parsed, false);
            });
          }
        }
      } catch {}
    }
    const timer = setTimeout(() => {
      if (Date.now() - lastServerHydrateRef.current >= 1500) {
        void refreshData(true);
      }
    }, 60);
    return () => clearTimeout(timer);
  }, [applyDataIfNewer, refreshData]);

  // ── Supabase Realtime Subscription (Instantly propagates to open phone / laptop) ──
  useEffect(() => {
    const client = supabase;
    if (!client) return;
    let activeChannel: ReturnType<typeof client.channel> | null = null;
    try {
      activeChannel = client
        .channel("portfolio_data_realtime")
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "portfolio_data",
            filter: "id=eq.main",
          },
          (payload) => {
            if (isSavingRef.current) return;
            const newRecord = payload.new as { data?: PortfolioData } | null;
            if (newRecord?.data?.personal) {
              const cloudData = newRecord.data;
              if (applyDataIfNewer(cloudData, false) && typeof window !== "undefined") {
                try {
                  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cloudData));
                  window.dispatchEvent(
                    new CustomEvent("portfolio-data-synced", { detail: cloudData })
                  );
                } catch {}
              }
            }
          }
        )
        .subscribe();
    } catch (subErr) {
      console.warn("Supabase Realtime subscription notice:", subErr);
    }

    return () => {
      if (activeChannel) {
        try {
          client.removeChannel(activeChannel);
        } catch {}
      }
    };
  }, [applyDataIfNewer]);

  // ── Instant Cross-Tab & In-Tab Sync Listener (Zero-lag Handshake) ──
  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1. Cross-tab storage listener: fires when another tab (e.g. /admin) writes to localStorage
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === LOCAL_STORAGE_KEY && e.newValue && !isSavingRef.current) {
        try {
          const parsed = JSON.parse(e.newValue);
          if (parsed && parsed.personal) {
            applyDataIfNewer(parsed, false);
          }
        } catch {}
      }
    };

    // 2. In-tab custom sync event
    const handleCustomSync = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail && customEvent.detail.personal) {
        applyDataIfNewer(customEvent.detail, true);
      }
    };

    // 3. Tab visibility / focus refetch (instant pull from Supabase whenever user opens tab on phone or laptop)
    const handleVisibility = () => {
      if (document.visibilityState === "visible" && !isSavingRef.current) {
        void refreshData(false);
      }
    };

    // 4. Persistent BroadcastChannel + Handshake for newly opened Live Site tabs (works even when base64 exceeds localStorage quota)
    let bc: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== "undefined") {
      try {
        bc = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
        broadcastChannelRef.current = bc;
        bc.onmessage = (ev) => {
          const msg = ev?.data;
          if (!msg) return;
          if (msg.type === "REQUEST_LATEST") {
            const currentTs = (dataRef.current as VersionedPortfolioData)?._lastSavedAt || 0;
            const reqSince = typeof msg.since === "number" ? msg.since : 0;
            if (currentTs > reqSince && dataRef.current?.personal) {
              bc?.postMessage({ type: "LATEST_DATA", payload: dataRef.current });
            }
            return;
          }
          const incoming = (msg.type === "LATEST_DATA" ? msg.payload : msg) as PortfolioData | undefined;
          if (incoming && incoming.personal && !isSavingRef.current) {
            applyDataIfNewer(incoming, false);
          }
        };
        const currentTs = (dataRef.current as VersionedPortfolioData)?._lastSavedAt || 0;
        bc.postMessage({ type: "REQUEST_LATEST", since: currentTs });
      } catch {}
    }

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("portfolio-data-synced", handleCustomSync);
    window.addEventListener("focus", handleVisibility);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("portfolio-data-synced", handleCustomSync);
      window.removeEventListener("focus", handleVisibility);
      document.removeEventListener("visibilitychange", handleVisibility);
      if (bc) {
        try {
          bc.close();
        } catch {}
      }
      broadcastChannelRef.current = null;
    };
  }, [applyDataIfNewer, refreshData]);

  const syncServerSnapshot = useCallback(
    (serverData: PortfolioData, verifiedLocalResume?: string | null) => {
      if (verifiedLocalResume !== undefined) {
        setVerifiedLocalResumeUrl(verifiedLocalResume);
      }
      if (!serverData || !serverData.personal || isSavingRef.current) return;
      lastServerHydrateRef.current = Date.now();
      setIsLoading(false);
      applyDataIfNewer(serverData, false);
    },
    [applyDataIfNewer]
  );

  const updateData = async (newData: PortfolioData): Promise<SaveResult> => {
    isSavingRef.current = true;
    setIsSaving(true);
    setLastSaveError(null);

    const dataWithTimestamp: VersionedPortfolioData = {
      ...newData,
      _lastSavedAt: Date.now(),
    };

    // Update current React state & broadcast immediately for zero-lag Live Site sync
    dataRef.current = dataWithTimestamp;
    setData(dataWithTimestamp);
    broadcastSync(dataWithTimestamp);

    // Persist exclusively through authenticated server API (handles Supabase, local store, and cache revalidation)
    try {
      const controller = new AbortController();
      const timeoutTimer = setTimeout(() => controller.abort(), 15000);

      const res = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(dataWithTimestamp),
        signal: controller.signal,
      });

      clearTimeout(timeoutTimer);

      if (res.ok) {
        const result = await res.json();
        const savedData: VersionedPortfolioData = result?.data
          ? (result.data as VersionedPortfolioData)
          : { ...dataWithTimestamp, _lastSavedAt: result?._lastSavedAt || dataWithTimestamp._lastSavedAt };

        dataRef.current = savedData;
        setData(savedData);
        broadcastSync(savedData);
        return { success: true, data: savedData };
      }

      if (res.status === 401) {
        const errorMsg = "Admin session expired or unauthorized. Please re-login with Google.";
        setLastSaveError(errorMsg);
        return { success: false, error: errorMsg };
      }

      const errBody = await res.json().catch(() => ({}));
      const errorMsg = errBody?.error || `Save failed with status ${res.status}`;
      setLastSaveError(errorMsg);
      return { success: false, error: errorMsg };
    } catch (err: unknown) {
      const errorMsg =
        err instanceof Error ? err.message : "Network sync error: Could not reach server";
      setLastSaveError(errorMsg);
      return { success: false, error: errorMsg, data: dataWithTimestamp };
    } finally {
      isSavingRef.current = false;
      setIsSaving(false);
    }
  };

  const resetData = async (): Promise<boolean> => {
    try {
      const res = await fetch("/api/portfolio", {
        method: "PUT",
        credentials: "include",
      });
      if (!res.ok) return false;
      if (typeof window !== "undefined") {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
      }
      setData(initialDefaultData);
      return true;
    } catch (err) {
      console.error("Failed to reset portfolio data:", err);
      return false;
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
        data,
        isLoading,
        isSaving,
        lastSaveError,
        updateData,
        resetData,
        refreshData,
        syncServerSnapshot,
        verifiedLocalResumeUrl,
        isCoverOpen,
        instantCoverDismiss,
        openCover,
        closeCover,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  return useContext(PortfolioContext);
}
