"use client";

import React, { useEffect, useState, useCallback } from "react";
import { X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

/**
 * Unregisters the admin-scoped service worker and removes injected PWA tags on logout.
 */
export async function cleanupAdminPwa(): Promise<void> {
  if (typeof document !== "undefined") {
    document
      .querySelectorAll('[data-admin-pwa="true"]')
      .forEach((el) => el.remove());
  }
  if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
    try {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(
        regs
          .filter((r) => r.scope.includes("/admin"))
          .map((r) => r.unregister())
      );
    } catch {
      // ignore SW cleanup errors
    }
  }
}

export function useAdminPwaInstall(isAuthenticated: boolean) {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || typeof window === "undefined") return;

    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);

    const ua = window.navigator.userAgent || "";
    const iosDevice =
      /iPhone|iPad|iPod/i.test(ua) ||
      (ua.includes("Mac") && "ontouchend" in document);

    queueMicrotask(() => {
      setIsStandalone(standalone);
      setIsIos(iosDevice);
    });

    // Inject manifest + Apple web-app tags ONLY after verified Admin sign-in
    const head = document.head;
    if (!head.querySelector('link[data-admin-pwa="true"]')) {
      const manifestLink = document.createElement("link");
      manifestLink.rel = "manifest";
      manifestLink.href = "/admin/manifest.webmanifest";
      manifestLink.crossOrigin = "use-credentials";
      manifestLink.setAttribute("data-admin-pwa", "true");
      head.appendChild(manifestLink);

      const appleCapable = document.createElement("meta");
      appleCapable.name = "apple-mobile-web-app-capable";
      appleCapable.content = "yes";
      appleCapable.setAttribute("data-admin-pwa", "true");
      head.appendChild(appleCapable);

      const appleTitle = document.createElement("meta");
      appleTitle.name = "apple-mobile-web-app-title";
      appleTitle.content = "Socius Admin";
      appleTitle.setAttribute("data-admin-pwa", "true");
      head.appendChild(appleTitle);

      const appleStatus = document.createElement("meta");
      appleStatus.name = "apple-mobile-web-app-status-bar-style";
      appleStatus.content = "black-translucent";
      appleStatus.setAttribute("data-admin-pwa", "true");
      head.appendChild(appleStatus);
    }

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/admin/sw.js", { scope: "/admin" })
        .catch(() => {
          // Silently ignore SW registration failure in unsupported contexts
        });
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setIsStandalone(true);
      setShowGuideModal(false);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, [isAuthenticated]);

  const triggerInstall = useCallback(async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setDeferredPrompt(null);
        setIsStandalone(true);
      }
      return;
    }
    setShowGuideModal(true);
  }, [deferredPrompt]);

  return {
    canShowInstall: isAuthenticated && !isStandalone,
    hasNativePrompt: Boolean(deferredPrompt),
    isIos,
    showGuideModal,
    setShowGuideModal,
    triggerInstall,
  };
}

export function AdminPwaGuideModal({
  open,
  onClose,
  isIos,
}: {
  open: boolean;
  onClose: () => void;
  isIos: boolean;
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/45 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-3xl bg-white/90 dark:bg-[#111524]/95 backdrop-blur-2xl border border-white/80 dark:border-white/20 p-5 shadow-2xl space-y-3"
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-['Space_Grotesk'] text-sm font-black uppercase tracking-wide text-slate-900 dark:text-white">
            Install Socius Admin App
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/20 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isIos ? (
          <div className="space-y-2 font-mono text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">
            <p>Install this private Admin Console on your iPhone / iPad:</p>
            <ol className="list-decimal list-inside space-y-1 text-slate-900 dark:text-white font-bold">
              <li>Tap the Safari Share button</li>
              <li>Select &ldquo;Add to Home Screen&rdquo;</li>
              <li>Tap &ldquo;Add&rdquo; — it opens standalone on /admin</li>
            </ol>
          </div>
        ) : (
          <div className="space-y-2 font-mono text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">
            <p>Install via your browser menu:</p>
            <ol className="list-decimal list-inside space-y-1 text-slate-900 dark:text-white font-bold">
              <li>Open browser menu (⋮ or address bar Install icon)</li>
              <li>Click &ldquo;Install Socius Admin&rdquo; / &ldquo;Add to Dock&rdquo;</li>
            </ol>
          </div>
        )}

        <p className="font-mono text-[10px] text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 rounded-xl px-3 py-2">
          Protected by Google OAuth — even when installed, unauthenticated opens always lock behind sign-in.
        </p>
      </div>
    </div>
  );
}
