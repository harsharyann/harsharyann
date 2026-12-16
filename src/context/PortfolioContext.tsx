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
  syncServerSnapshot: (serverData: PortfolioData) => void;
  isCoverOpen: boolean;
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
  isCoverOpen: true,
  openCover: () => {},
  closeCover: () => {},
});

const LOCAL_STORAGE_KEY = "harsh_portfolio_data_v3";
const BROADCAST_CHANNEL_NAME = "socius_portfolio_sync";
const COVER_SESSION_KEY = "socius_cover_dismissed";
const LAST_SECTION_KEY = "socius_last_section";

export function PortfolioProvider({
  children,
  initialData,
}: {
  children: React.ReactNode;
  initialData?: PortfolioData;
}) {
  const [data, setData] = useState<PortfolioData>(initialData || initialDefaultData);
  const [isLoading, setIsLoading] = useState<boolean>(!initialData);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [lastSaveError, setLastSaveError] = useState<string | null>(null);
  const [isCoverOpen, setIsCoverOpen] = useState<boolean>(true);

  const isSavingRef = useRef(false);
  const lastRefreshTimeRef = useRef(0);

  // Clear legacy poisoned localStorage cache (e.g. from previous dummy projects)
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      localStorage.removeItem("socius_portfolio_data");
    } catch {}
  }, []);

  // Sync Cover State on initial load / refresh so user STAYS on the page they were on
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const isDismissed = sessionStorage.getItem(COVER_SESSION_KEY) === "true";
      const hash = window.location.hash;
      const hasSpecificSectionHash = Boolean(hash && hash !== "#cover" && hash !== "#");
      const isNotHomeRoot = window.location.pathname !== "/";

      // If already dismissed in this session, or user has section hash, or is on another route:
      if (isDismissed || hasSpecificSectionHash || isNotHomeRoot) {
        queueMicrotask(() => setIsCoverOpen(false));

        // If there is a section hash (e.g. #projects, #about, #contact, #certificates), scroll right to it!
        if (hasSpecificSectionHash) {
          const targetId = hash.replace("#", "");
          setTimeout(() => {
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
              targetEl.scrollIntoView({ behavior: "instant" });
            }
          }, 80);
        } else {
          // If no hash in URL, check if there was a recorded last section
          const lastSec = sessionStorage.getItem(LAST_SECTION_KEY);
          if (lastSec && lastSec !== "cover") {
            setTimeout(() => {
              const targetEl = document.getElementById(lastSec);
              if (targetEl) {
                targetEl.scrollIntoView({ behavior: "instant" });
              }
            }, 80);
          }
        }
      }
    } catch {
      // Safe fallback
    }
  }, []);

  const openCover = useCallback(() => {
    setIsCoverOpen(true);
    if (typeof window !== "undefined") {
      try {
        sessionStorage.removeItem(COVER_SESSION_KEY);
        sessionStorage.removeItem(LAST_SECTION_KEY);
      } catch {}
      window.scrollTo({ top: 0, behavior: "instant" });
      if (window.history && window.location.hash) {
        window.history.pushState(null, "", "/");
      }
    }
  }, []);

  const closeCover = useCallback(() => {
    setIsCoverOpen(false);
    if (typeof window !== "undefined") {
      try {
        sessionStorage.setItem(COVER_SESSION_KEY, "true");
      } catch {}
    }
  }, []);

  const refreshData = useCallback(async (force = false) => {
    // Prevent refetching while a save is currently in progress
    if (isSavingRef.current && !force) return;

    const now = Date.now();
    // Allow refreshing if forced or at least 2 seconds have elapsed
    if (!force && now - lastRefreshTimeRef.current < 2000) return;
    lastRefreshTimeRef.current = now;

    // 1. Direct Supabase Cloud Read (Fastest, zero edge-cache stale window)
    if (supabase) {
      try {
        const { data: sbRecord, error: sbError } = await supabase
          .from("portfolio_data")
          .select("data")
          .eq("id", "main")
          .maybeSingle();

        if (!sbError && sbRecord?.data && sbRecord.data.personal && !isSavingRef.current) {
          const rawCloud = sbRecord.data as VersionedPortfolioData;
          const cloudData: VersionedPortfolioData = {
            ...rawCloud,
            personal: {
              ...initialDefaultData.personal,
              ...rawCloud.personal,
            },
          };

          setData(cloudData);
          if (typeof window !== "undefined") {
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

    // 2. Fallback to API route /api/portfolio
    try {
      const res = await fetch(`/api/portfolio?_t=${Date.now()}`, {
        cache: "no-store",
        headers: { "Cache-Control": "no-cache" },
      });
      if (res.ok) {
        const json = await res.json();
        if (json && json.personal && !isSavingRef.current) {
          setData(json);
          if (typeof window !== "undefined") {
            try {
              localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(json));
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
            setData(parsed);
          }
        }
      } catch {}
    }
  }, []);

  // Hydrate from localStorage immediately on mount for zero-lag initial render
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const local = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (local) {
          const parsed = JSON.parse(local) as PortfolioData;
          if (parsed && parsed.personal) {
            queueMicrotask(() => setData(parsed));
          }
        }
      } catch {}
    }
    queueMicrotask(() => {
      void refreshData(true);
    });
  }, [refreshData]);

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
              setData(cloudData);
              if (typeof window !== "undefined") {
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
  }, []);

  // ── Instant Cross-Tab & In-Tab Sync Listener ──
  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1. Cross-tab storage listener: fires when another tab (e.g. /admin) writes to localStorage
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === LOCAL_STORAGE_KEY && e.newValue && !isSavingRef.current) {
        try {
          const parsed = JSON.parse(e.newValue);
          if (parsed && parsed.personal) {
            setData(parsed);
          }
        } catch {}
      }
    };

    // 2. In-tab custom sync event
    const handleCustomSync = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail && customEvent.detail.personal) {
        setData(customEvent.detail);
      }
    };

    // 3. Tab visibility / focus refetch (instant pull from Supabase whenever user opens tab on phone or laptop)
    const handleVisibility = () => {
      if (document.visibilityState === "visible" && !isSavingRef.current) {
        refreshData(false);
      }
    };

    // 4. BroadcastChannel listener (handles large payloads with base64 photos that exceed localStorage 5MB quota)
    let bc: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== "undefined") {
      try {
        bc = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
        bc.onmessage = (ev) => {
          const incoming = ev?.data as PortfolioData | undefined;
          if (incoming && incoming.personal && !isSavingRef.current) {
            setData(incoming);
          }
        };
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
    };
  }, [refreshData]);

  const syncServerSnapshot = useCallback((serverData: PortfolioData) => {
    if (!serverData || !serverData.personal || isSavingRef.current) return;
    setData((current) => {
      const currentTs = (current as VersionedPortfolioData)?._lastSavedAt || 0;
      const serverTs = (serverData as VersionedPortfolioData)?._lastSavedAt || 0;
      if (serverTs > 0 && currentTs > serverTs) {
        return current;
      }
      return {
        ...serverData,
        personal: {
          ...initialDefaultData.personal,
          ...serverData.personal,
        },
      };
    });
  }, []);

  const updateData = async (newData: PortfolioData): Promise<SaveResult> => {
    isSavingRef.current = true;
    setIsSaving(true);
    setLastSaveError(null);

    const dataWithTimestamp: VersionedPortfolioData = {
      ...newData,
      _lastSavedAt: Date.now(),
    };

    // Update current React state immediately for crisp UX; do NOT commit to localStorage until server confirms
    setData({ ...dataWithTimestamp });

    // Persist exclusively through authenticated server API (handles Supabase, local store, and cache revalidation)
    try {
      const controller = new AbortController();
      const timeoutTimer = setTimeout(() => controller.abort(), 25000);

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
        const savedData = (result.data || dataWithTimestamp) as VersionedPortfolioData;
        setData({ ...savedData });
        if (typeof window !== "undefined") {
          try {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(savedData));
          } catch (e) {
            console.warn("localStorage write warning:", e);
            try {
              localStorage.removeItem(LOCAL_STORAGE_KEY);
            } catch {}
          }
          try {
            window.dispatchEvent(new CustomEvent("portfolio-data-synced", { detail: savedData }));
            if (typeof BroadcastChannel !== "undefined") {
              const bc = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
              bc.postMessage(savedData);
              bc.close();
            }
          } catch {}
        }
        isSavingRef.current = false;
        setIsSaving(false);
        return { success: true, data: savedData };
      }

      if (res.status === 401) {
        const errorMsg = "Admin session expired or unauthorized. Please re-login with Google.";
        setLastSaveError(errorMsg);
        isSavingRef.current = false;
        setIsSaving(false);
        return { success: false, error: errorMsg };
      }

      const errBody = await res.json().catch(() => ({}));
      const errorMsg = errBody?.error || `Save failed with status ${res.status}`;
      setLastSaveError(errorMsg);
      isSavingRef.current = false;
      setIsSaving(false);
      return { success: false, error: errorMsg };
    } catch (err: unknown) {
      const errorMsg =
        err instanceof Error ? err.message : "Network sync error: Could not reach server";
      setLastSaveError(errorMsg);
      isSavingRef.current = false;
      setIsSaving(false);
      return { success: false, error: errorMsg, data: dataWithTimestamp };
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
        isCoverOpen,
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
