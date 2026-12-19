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
