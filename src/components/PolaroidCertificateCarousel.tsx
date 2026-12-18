"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { motion, useReducedMotion } from "framer-motion"
import { Certificate } from "@/data/portfolioData"
import {
  Award,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  RotateCw,
  X,
  Lock,
  ExternalLink,
} from "lucide-react"
import {
  formatGoogleDriveImageUrl,
  formatGoogleDriveThumbnailUrl,
  isGoogleDriveUrl,
} from "@/lib/googleDrive"
import { usePortfolio } from "@/context/PortfolioContext"

export function clamp(v: number, a: number, b: number): number {
  return Math.min(b, Math.max(a, v))
}

export function pad2(n: number): string {
  return n < 10 ? "0" + n : String(n)
}

export function getCertTheme(category: string, color?: string) {
  const normColor = (color || "").toLowerCase().trim()
  const cat = (category || "").toLowerCase()

  if (normColor.includes("amber") || normColor === "#f59e0b") {
    return {
      accent: "#b45309",
      pegColor: "#c2884a",
      pegShadow: "#78350f",
      stamp: "bg-amber-600 text-white dark:bg-amber-500 dark:text-black",
      categoryBadge:
        "bg-amber-50 text-amber-950 border-amber-400 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-600",
      crestBorder: "border-amber-600 shadow-[2px_2px_0_#b45309]",
      crestBg: "bg-amber-50 dark:bg-stone-800 text-amber-800 dark:text-amber-300",
      shadow: "shadow-[6px_6px_0_#78350f] dark:shadow-[6px_6px_0_#fbbf24]",
      border: "border-black dark:border-amber-400/80",
      cardBg:
        "bg-gradient-to-br from-amber-50/40 via-white to-stone-50 dark:from-stone-900 dark:via-amber-950/20 dark:to-stone-900",
      accentText: "text-amber-900 dark:text-amber-300",
      skillsPill:
        "border-amber-300 dark:border-amber-700 bg-white dark:bg-stone-800 text-amber-950 dark:text-amber-200 shadow-[1.5px_1.5px_0_#b45309]",
      printShadow: "#78350f",
    }
  }

  if (normColor.includes("emerald") || normColor === "#10b981") {
    return {
      accent: "#047857",
      pegColor: "#c2884a",
      pegShadow: "#78350f",
      stamp: "bg-emerald-800 text-white dark:bg-emerald-700 dark:text-white",
      categoryBadge:
        "bg-emerald-50 text-emerald-950 border-emerald-400 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-600",
      crestBorder: "border-emerald-600 shadow-[2px_2px_0_#047857]",
      crestBg: "bg-emerald-50 dark:bg-stone-800 text-emerald-700 dark:text-emerald-300",
      shadow: "shadow-[6px_6px_0_#064e3b] dark:shadow-[6px_6px_0_#34d399]",
      border: "border-black dark:border-emerald-400/80",
      cardBg:
        "bg-gradient-to-br from-emerald-50/40 via-white to-slate-50 dark:from-stone-900 dark:via-emerald-950/20 dark:to-stone-900",
      accentText: "text-emerald-900 dark:text-emerald-300",
      skillsPill:
        "border-emerald-300 dark:border-emerald-700 bg-white dark:bg-stone-800 text-emerald-950 dark:text-emerald-200 shadow-[1.5px_1.5px_0_#047857]",
      printShadow: "#064e3b",
    }
  }

  if (normColor.includes("cyan") || normColor === "#06b6d4") {
    return {
      accent: "#0369a1",
      pegColor: "#c2884a",
      pegShadow: "#78350f",
      stamp: "bg-sky-800 text-white dark:bg-sky-700 dark:text-white",
      categoryBadge:
        "bg-sky-50 text-sky-950 border-sky-400 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-600",
      crestBorder: "border-sky-600 shadow-[2px_2px_0_#0369a1]",
      crestBg: "bg-sky-50 dark:bg-stone-800 text-sky-700 dark:text-sky-300",
      shadow: "shadow-[6px_6px_0_#082f49] dark:shadow-[6px_6px_0_#38bdf8]",
      border: "border-black dark:border-sky-400/80",
      cardBg:
        "bg-gradient-to-br from-sky-50/40 via-white to-slate-50 dark:from-stone-900 dark:via-sky-950/20 dark:to-stone-900",
      accentText: "text-sky-900 dark:text-sky-300",
      skillsPill:
        "border-sky-300 dark:border-sky-700 bg-white dark:bg-stone-800 text-sky-950 dark:text-sky-200 shadow-[1.5px_1.5px_0_#0369a1]",
      printShadow: "#082f49",
    }
  }

  if (normColor.includes("rose") || normColor === "#f43f5e" || normColor.includes("red")) {
    return {
      accent: "#991b1b",
      pegColor: "#c2884a",
      pegShadow: "#78350f",
      stamp: "bg-rose-800 text-white dark:bg-rose-700 dark:text-white",
      categoryBadge:
        "bg-rose-50 text-rose-950 border-rose-400 dark:bg-rose-950/70 dark:text-rose-200 dark:border-rose-600",
      crestBorder: "border-rose-600 shadow-[2px_2px_0_#991b1b]",
      crestBg: "bg-rose-50 dark:bg-stone-800 text-rose-700 dark:text-rose-300",
      shadow: "shadow-[6px_6px_0_#7f1d1d] dark:shadow-[6px_6px_0_#fb7185]",
      border: "border-black dark:border-rose-400/80",
      cardBg:
        "bg-gradient-to-br from-rose-50/40 via-white to-slate-50 dark:from-stone-900 dark:via-rose-950/20 dark:to-stone-900",
      accentText: "text-rose-900 dark:text-rose-300",
      skillsPill:
        "border-rose-300 dark:border-rose-700 bg-white dark:bg-stone-800 text-rose-950 dark:text-rose-200 shadow-[1.5px_1.5px_0_#991b1b]",
      printShadow: "#7f1d1d",
    }
  }

  // 1. Machine Learning / AI / Deep Learning: Royal Sapphire & Indigo
  if (cat.includes("machine learning") || cat.includes("deep learning") || cat.includes("ai") || normColor.includes("indigo") || normColor.includes("purple")) {
    return {
      accent: "#4338ca",
      pegColor: "#c2884a",
      pegShadow: "#78350f",
      stamp: "bg-indigo-800 text-white dark:bg-indigo-700 dark:text-white",
      categoryBadge:
        "bg-indigo-50 text-indigo-950 border-indigo-400 dark:bg-indigo-950/70 dark:text-indigo-200 dark:border-indigo-600",
      crestBorder: "border-indigo-600 shadow-[2px_2px_0_#4338ca]",
      crestBg: "bg-indigo-50 dark:bg-stone-800 text-indigo-700 dark:text-indigo-300",
      shadow: "shadow-[6px_6px_0_#1e1b4b] dark:shadow-[6px_6px_0_#6366f1]",
      border: "border-black dark:border-indigo-400/80",
      cardBg:
        "bg-gradient-to-br from-indigo-50/40 via-white to-slate-50 dark:from-stone-900 dark:via-indigo-950/20 dark:to-stone-900",
      accentText: "text-indigo-900 dark:text-indigo-300",
      skillsPill:
        "border-indigo-300 dark:border-indigo-700 bg-white dark:bg-stone-800 text-indigo-950 dark:text-indigo-200 shadow-[1.5px_1.5px_0_#4338ca]",
      printShadow: "#1e1b4b",
    }
  }

  // 2. Data Science & Analytics: Academic Emerald / Forest
  if (cat.includes("data") || cat.includes("analytics")) {
    return {
      accent: "#047857",
      pegColor: "#c2884a",
      pegShadow: "#78350f",
      stamp: "bg-emerald-800 text-white dark:bg-emerald-700 dark:text-white",
      categoryBadge:
        "bg-emerald-50 text-emerald-950 border-emerald-400 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-600",
      crestBorder: "border-emerald-600 shadow-[2px_2px_0_#047857]",
      crestBg: "bg-emerald-50 dark:bg-stone-800 text-emerald-700 dark:text-emerald-300",
      shadow: "shadow-[6px_6px_0_#064e3b] dark:shadow-[6px_6px_0_#34d399]",
      border: "border-black dark:border-emerald-400/80",
      cardBg:
        "bg-gradient-to-br from-emerald-50/40 via-white to-slate-50 dark:from-stone-900 dark:via-emerald-950/20 dark:to-stone-900",
      accentText: "text-emerald-900 dark:text-emerald-300",
      skillsPill:
        "border-emerald-300 dark:border-emerald-700 bg-white dark:bg-stone-800 text-emerald-950 dark:text-emerald-200 shadow-[1.5px_1.5px_0_#047857]",
      printShadow: "#064e3b",
    }
  }

  // 3. Programming / Code / Web: Deep Slate / Oceanic Blue
  if (cat.includes("program") || cat.includes("code") || cat.includes("web") || cat.includes("software")) {
    return {
      accent: "#0369a1",
      pegColor: "#c2884a",
      pegShadow: "#78350f",
      stamp: "bg-sky-800 text-white dark:bg-sky-700 dark:text-white",
      categoryBadge:
        "bg-sky-50 text-sky-950 border-sky-400 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-600",
      crestBorder: "border-sky-600 shadow-[2px_2px_0_#0369a1]",
      crestBg: "bg-sky-50 dark:bg-stone-800 text-sky-700 dark:text-sky-300",
      shadow: "shadow-[6px_6px_0_#082f49] dark:shadow-[6px_6px_0_#38bdf8]",
      border: "border-black dark:border-sky-400/80",
      cardBg:
        "bg-gradient-to-br from-sky-50/40 via-white to-slate-50 dark:from-stone-900 dark:via-sky-950/20 dark:to-stone-900",
      accentText: "text-sky-900 dark:text-sky-300",
      skillsPill:
        "border-sky-300 dark:border-sky-700 bg-white dark:bg-stone-800 text-sky-950 dark:text-sky-200 shadow-[1.5px_1.5px_0_#0369a1]",
      printShadow: "#082f49",
    }
  }

  // 4. Extra Curricular / Hackathon / Clubs / Leadership: Prestigious Maroon & Warm Gold
  if (
    cat.includes("extra") ||
    cat.includes("curricul") ||
    cat.includes("activity") ||
    cat.includes("club") ||
    cat.includes("lead") ||
    cat.includes("hack")
  ) {
    return {
      accent: "#991b1b",
      pegColor: "#c2884a",
      pegShadow: "#78350f",
      stamp: "bg-red-900 text-white dark:bg-red-800 dark:text-white",
      categoryBadge:
        "bg-amber-50 text-red-950 border-amber-400 dark:bg-red-950/70 dark:text-amber-200 dark:border-amber-600",
      crestBorder: "border-red-800 shadow-[2px_2px_0_#991b1b]",
      crestBg: "bg-amber-50 dark:bg-stone-800 text-red-800 dark:text-red-300",
      shadow: "shadow-[6px_6px_0_#7f1d1d] dark:shadow-[6px_6px_0_#f87171]",
      border: "border-black dark:border-red-400/80",
      cardBg:
        "bg-gradient-to-br from-amber-50/50 via-white to-stone-50 dark:from-stone-900 dark:via-red-950/20 dark:to-stone-900",
      accentText: "text-red-900 dark:text-red-300",
      skillsPill:
        "border-amber-300 dark:border-red-700 bg-white dark:bg-stone-800 text-red-950 dark:text-red-200 shadow-[1.5px_1.5px_0_#991b1b]",
      printShadow: "#7f1d1d",
    }
  }

  // 5. Default / University Laurels: Warm Gold & Oak Bronze
  return {
    accent: "#b45309",
    pegColor: "#c2884a",
    pegShadow: "#78350f",
    stamp: "bg-amber-600 text-white dark:bg-amber-500 dark:text-black",
    categoryBadge:
      "bg-amber-50 text-amber-950 border-amber-400 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-600",
    crestBorder: "border-amber-600 shadow-[2px_2px_0_#b45309]",
    crestBg: "bg-amber-50 dark:bg-stone-800 text-amber-700 dark:text-amber-300",
    shadow: "shadow-[6px_6px_0_#78350f] dark:shadow-[6px_6px_0_#fbbf24]",
    border: "border-black dark:border-amber-400/80",
    cardBg:
      "bg-gradient-to-br from-amber-50/40 via-white to-orange-50/20 dark:from-stone-900 dark:via-amber-950/20 dark:to-stone-900",
    accentText: "text-amber-800 dark:text-amber-300",
    skillsPill:
      "border-amber-300 dark:border-amber-700 bg-white dark:bg-stone-800 text-amber-950 dark:text-amber-200 shadow-[1.5px_1.5px_0_#b45309]",
    printShadow: "#78350f",
  }
}

export function formatVerificationText(cert: Certificate): string {
  if (cert.verificationSource && cert.verificationSource.trim()) {
    const s = cert.verificationSource.trim()
    return s.toLowerCase().startsWith("verified by") ? s : `Verified by ${s}`
  }
  if (cert.issuer && cert.issuer.trim()) {
    const iss = cert.issuer.trim()
    return iss.toLowerCase().startsWith("verified by") ? iss : `Verified by ${iss}`
  }
  return "Verified by Institution"
}

function SecurityWatermarkOverlay() {
  const { data: portfolio } = usePortfolio();
  const ownerName = portfolio?.personal?.name ? portfolio.personal.name.toUpperCase() : "HARSH ARYAN";
  const watermarkText = `✦ ${ownerName} CREDENTIALS • ${ownerName} CREDENTIALS • ${ownerName} CREDENTIALS • ${ownerName} CREDENTIALS ✦`;

  return (
    <div
      className="absolute inset-0 pointer-events-none select-none overflow-hidden z-25 opacity-15 dark:opacity-25"
      aria-hidden="true"
    >
      <div className="w-full h-full flex flex-col justify-around py-3">
        {[0, 1, 2, 3, 4, 5].map((row) => (
          <div
            key={row}
            className="whitespace-nowrap font-mono text-[11px] sm:text-xs font-black uppercase tracking-widest text-black dark:text-white select-none -rotate-12 translate-x-[-6%]"
          >
            {watermarkText}
          </div>
        ))}
      </div>
    </div>
  )
}

export interface PolaroidCertificateCarouselProps {
  certificates: Certificate[]
  className?: string
  height?: number | string
  cardWidth?: number
  sag?: number
  swing?: number
  autoplay?: number
}

export function PolaroidCertificateCarousel({
  certificates = [],
  className = "",
}: PolaroidCertificateCarouselProps) {
  const n = certificates.length
  const prefersReducedMotion = useReducedMotion()
  const [active, setActive] = React.useState<number | null>(null)
  const [mobileRackIdx, setMobileRackIdx] = React.useState(0)

  // --- Zoom Lightbox & Security State ---
  const [zoomModalOpen, setZoomModalOpen] = React.useState(false)
  const [zoomCertIndex, setZoomCertIndex] = React.useState(0)
  const [zoomLevel, setZoomLevel] = React.useState(1)
  const [panOffset, setPanOffset] = React.useState({ x: 0, y: 0 })
  const [isPanning, setIsPanning] = React.useState(false)
  const [panStart, setPanStart] = React.useState({ x: 0, y: 0 })
  const [isBlurredOnInactive, setIsBlurredOnInactive] = React.useState(false)
  const [securityToast, setSecurityToast] = React.useState<string | null>(null)
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
  const toastTimer = React.useRef<NodeJS.Timeout | null>(null)

  // Lock body scroll while zoom modal is open
  React.useEffect(() => {
    if (zoomModalOpen) {
      const prevOverflow = document.body.style.overflow
      document.body.style.overflow = "hidden"
      return () => {
        document.body.style.overflow = prevOverflow
      }
    }
  }, [zoomModalOpen])

  const triggerSecurityAlert = React.useCallback((message: string) => {
    setSecurityToast(message)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => {
      setSecurityToast(null)
    }, 2600)
  }, [])

  const handleSecurityBlock = React.useCallback(
    (e: React.SyntheticEvent, msg = "Direct saving & right-click are restricted to protect credential authenticity.") => {
      e.preventDefault()
      e.stopPropagation()
      triggerSecurityAlert(msg)
    },
    [triggerSecurityAlert]
  )

  const openZoomModal = React.useCallback((certIndex: number) => {
    setZoomCertIndex(certIndex)
    setZoomLevel(1)
    setPanOffset({ x: 0, y: 0 })
    setIsPanning(false)
    setIsBlurredOnInactive(false)
    setZoomModalOpen(true)
  }, [])

  const closeZoomModal = React.useCallback(() => {
    setZoomModalOpen(false)
    setZoomLevel(1)
    setPanOffset({ x: 0, y: 0 })
    setIsPanning(false)
  }, [])

  const rackRef = React.useRef<HTMLDivElement | null>(null)
  const cardRefs = React.useRef<Record<string, HTMLDivElement | null>>({})

  const selectCredential = React.useCallback(
    (idx: number, scrollIntoView = true, toggleIfSame = false) => {
      if (!n) return
      const nextIdx = ((idx % n) + n) % n
      setMobileRackIdx(nextIdx)
      setActive((prev) => {
        if (toggleIfSame && prev === nextIdx) return null
        return nextIdx
      })
      if (scrollIntoView) {
        const key = certificates[nextIdx]?.id || `cert-${nextIdx}`
        const node = cardRefs.current[key]
        if (node && typeof window !== "undefined" && window.innerWidth < 768) {
          node.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })
        }
      }
    },
    [certificates, n]
  )

  const scrollMobileTo = React.useCallback(
    (idx: number) => {
      if (!n) return
      const nextIdx = ((idx % n) + n) % n
      setMobileRackIdx(nextIdx)
      setActive((prev) => (prev !== null ? nextIdx : null))
      const key = certificates[nextIdx]?.id || `cert-${nextIdx}`
      const node = cardRefs.current[key]
      if (node) {
        node.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })
      }
    },
    [certificates, n]
  )

  const step = React.useCallback(
    (dir: number) => {
      if (n <= 1) return
      setActive((prev) => {
        const base = prev !== null ? prev : mobileRackIdx
        const nextIdx = (base + dir + n) % n
        setMobileRackIdx(nextIdx)
        const key = certificates[nextIdx]?.id || `cert-${nextIdx}`
        const node = cardRefs.current[key]
        if (node && typeof window !== "undefined" && window.innerWidth < 768) {
          node.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })
        }
        return nextIdx
      })
    },
    [certificates, mobileRackIdx, n]
  )

  const handleRackScroll = () => {
    const rack = rackRef.current
    if (!rack || n <= 1 || typeof window === "undefined" || window.innerWidth >= 768) return
    const centerX = rack.scrollLeft + rack.clientWidth / 2
    let closest = mobileRackIdx
    let minDist = Number.POSITIVE_INFINITY
    certificates.forEach((c, idx) => {
      const node = cardRefs.current[c.id || `cert-${idx}`]
      if (!node) return
      const dist = Math.abs(node.offsetLeft + node.offsetWidth / 2 - centerX)
      if (dist < minDist) {
        minDist = dist
        closest = idx
      }
    })
    if (closest !== mobileRackIdx) {
      setMobileRackIdx(closest)
    }
  }

  // --- Zoom Controls ---
  const handleZoomIn = () => {
    setZoomLevel((prev) => clamp(+(prev + 0.35).toFixed(2), 1, 3.5))
  }

  const handleZoomOut = () => {
    setZoomLevel((prev) => {
      const next = clamp(+(prev - 0.35).toFixed(2), 1, 3.5)
      if (next <= 1) setPanOffset({ x: 0, y: 0 })
      return next
    })
  }

  const handleResetZoom = () => {
    setZoomLevel(1)
    setPanOffset({ x: 0, y: 0 })
  }

  const handleWheelZoom = (e: React.WheelEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const delta = e.deltaY > 0 ? -0.2 : 0.2
    setZoomLevel((prev) => {
      const next = clamp(+(prev + delta).toFixed(2), 1, 3.5)
      if (next <= 1) setPanOffset({ x: 0, y: 0 })
      return next
    })
  }

  const handlePanDown = (e: React.PointerEvent) => {
    if (zoomLevel <= 1) return
    setIsPanning(true)
    setPanStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y })
    ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
  }

  const handlePanMove = (e: React.PointerEvent) => {
    if (!isPanning || zoomLevel <= 1) return
    const maxBound = (zoomLevel - 1) * 380
    const nx = clamp(e.clientX - panStart.x, -maxBound, maxBound)
    const ny = clamp(e.clientY - panStart.y, -maxBound, maxBound)
    setPanOffset({ x: nx, y: ny })
  }

  const handlePanUp = () => {
    setIsPanning(false)
  }

  const stepZoomCert = React.useCallback(
    (dir: number) => {
      const nextIdx = (zoomCertIndex + dir + n) % n
      setZoomCertIndex(nextIdx)
      setActive(nextIdx)
      setZoomLevel(1)
      setPanOffset({ x: 0, y: 0 })
    },
    [zoomCertIndex, n]
  )

  // Keyboard navigation & security protection
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 1. Intercept PrintScreen
      if (e.key === "PrintScreen") {
        setIsBlurredOnInactive(true)
        setTimeout(() => setIsBlurredOnInactive(false), 1400)
        triggerSecurityAlert("⚠️ Screenshot restricted: Credential contents are protected.")
      }

      // 2. Intercept Ctrl+P / Cmd+P
      if ((e.ctrlKey || e.metaKey) && (e.key === "p" || e.key === "P")) {
        e.preventDefault()
        e.stopPropagation()
        triggerSecurityAlert("⚠️ Printing or exporting credentials is restricted.")
      }

      // 3. Intercept Ctrl+S / Cmd+S
      if ((e.ctrlKey || e.metaKey) && (e.key === "s" || e.key === "S")) {
        e.preventDefault()
        e.stopPropagation()
        triggerSecurityAlert("⚠️ Direct saving of credential assets is restricted.")
      }

      // Navigation
      if (zoomModalOpen) {
        if (e.key === "Escape") closeZoomModal()
        else if (e.key === "ArrowRight") stepZoomCert(1)
        else if (e.key === "ArrowLeft") stepZoomCert(-1)
        else if (e.key === "+" || e.key === "=") handleZoomIn()
        else if (e.key === "-" || e.key === "_") handleZoomOut()
        else if (e.key === "0") handleResetZoom()
      } else {
        if (e.key === "Escape") setActive(null)
        else if (e.key === "ArrowRight") step(1)
        else if (e.key === "ArrowLeft") step(-1)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [zoomModalOpen, zoomCertIndex, n, triggerSecurityAlert, closeZoomModal, step, stepZoomCert])

  // Window Blur Detection
  React.useEffect(() => {
    if (!zoomModalOpen) return
    const onBlur = () => setIsBlurredOnInactive(true)
    const onFocus = () => setIsBlurredOnInactive(false)
    window.addEventListener("blur", onBlur)
    window.addEventListener("focus", onFocus)
    return () => {
      window.removeEventListener("blur", onBlur)
      window.removeEventListener("focus", onFocus)
    }
  }, [zoomModalOpen])

  if (!certificates.length) {
    return (
      <div className="p-10 sm:p-14 text-center rounded-[24px] bg-white/60 dark:bg-stone-900/40 border-2 border-dashed border-stone-300 dark:border-stone-700 font-mono space-y-3">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-amber-100 dark:bg-amber-950/60 border-2 border-black dark:border-amber-400 flex items-center justify-center shadow-[2px_2px_0_#000] dark:shadow-[2px_2px_0_#fbbf24]">
          <Award className="w-6 h-6 text-amber-700 dark:text-amber-300" />
        </div>
        <div className="space-y-1">
          <h4 className="text-sm font-black uppercase text-stone-900 dark:text-stone-100">
            No Certificates Added Yet
          </h4>
          <p className="text-xs text-stone-500 dark:text-stone-400 max-w-md mx-auto">
            Certificates and credentials added through the Socius Admin Console will appear here automatically.
          </p>
        </div>
      </div>
    )
  }

  const hasActive = active !== null && active >= 0 && active < n
  const safeActive = hasActive ? active : null
  const safeMobileIdx = clamp(mobileRackIdx, 0, n - 1)
  const zoomCert = certificates[zoomCertIndex] || certificates[0]

  return (
    <div
      className={`relative select-none ${className}`}
      onContextMenu={(e) => handleSecurityBlock(e, "Right-click is disabled to protect credentials.")}
    >
      <style>{POLAROID_BENTO_CSS}</style>

      {/* Floating Security Alert Toast */}
      {securityToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100000] px-4 py-2.5 rounded-full bg-black/95 text-white dark:bg-white dark:text-black font-mono text-xs font-bold border-2 border-amber-400 shadow-[0_6px_25px_rgba(0,0,0,0.4)] flex items-center gap-2 animate-pulse">
          <Lock className="w-4 h-4 text-amber-500" />
          <span>{securityToast}</span>
        </div>
      )}

      {/* =========================================================================
          INTERACTIVE 3D FLIP CREDENTIAL CARDS (No Bottom Sheet)
      ========================================================================= */}
      <div className="max-w-5xl mx-auto space-y-4">
        <div
          ref={rackRef}
          onScroll={handleRackScroll}
          className={`flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-4 px-5 -mx-4 pb-6 pt-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:overflow-visible md:px-0 md:mx-0 md:pb-2 md:pt-2 md:grid md:gap-5 items-stretch ${
            n === 1
              ? "md:grid-cols-1 md:max-w-sm md:mx-auto"
              : n === 2
                ? "md:grid-cols-2 md:max-w-2xl md:mx-auto"
                : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {certificates.map((cert, idx) => {
            const cKey = cert.id || `cert-${idx}`
            const isFlipped = idx === safeActive
            const cTheme = getCertTheme(cert.category || "", cert.color)
            const skillsList = cert.skillsLearned || []

            return (
              <div
                key={cKey}
                ref={(el) => {
                  cardRefs.current[cKey] = el
                }}
                className="relative snap-center shrink-0 w-[82vw] max-w-[320px] md:w-auto md:max-w-none h-[318px] sm:h-[336px]"
                style={{
                  perspective: "1400px",
                  zIndex: isFlipped ? 30 : 1,
                }}
              >
                <motion.div
                  initial={false}
                  animate={{
                    rotateY: isFlipped ? 180 : 0,
                    scale: prefersReducedMotion ? 1 : isFlipped ? 1.03 : 1,
                    y: prefersReducedMotion ? 0 : isFlipped ? -6 : 0,
                  }}
                  whileHover={
                    !isFlipped && !prefersReducedMotion
                      ? { y: -4, scale: 1.012 }
                      : undefined
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.2 }
                      : {
                          rotateY: { type: "spring", stiffness: 205, damping: 22, mass: 0.9 },
                          scale: { type: "spring", stiffness: 260, damping: 24 },
                          y: { type: "spring", stiffness: 260, damping: 24 },
                        }
                  }
                  className="relative w-full h-full"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* ══════════════════════════════════════════════════════
                      FRONT FACE — Archival Exhibit Credential Card
                  ══════════════════════════════════════════════════════ */}
                  <div
                    role="button"
                    tabIndex={isFlipped ? -1 : 0}
                    aria-hidden={isFlipped}
                    aria-label={`Flip to view details for ${cert.title}`}
                    onClick={() => selectCredential(idx, true, false)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault()
                        selectCredential(idx, true, false)
                      }
                    }}
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                    }}
                    className={`group absolute inset-0 rounded-2xl overflow-hidden bg-[#f7f4ec] dark:bg-[#10141f] text-[#141312] dark:text-slate-100 border border-black/12 dark:border-white/12 hover:border-black/28 dark:hover:border-white/30 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.16)] hover:shadow-[0_22px_42px_-16px_rgba(15,23,42,0.24)] dark:shadow-[0_12px_32px_-14px_rgba(0,0,0,0.72)] transition-shadow duration-300 cursor-pointer flex flex-col justify-between p-4 pt-5 ${
                      isFlipped ? "pointer-events-none" : "pointer-events-auto"
                    }`}
                  >
                    {/* Hover Specular Sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 overflow-hidden rounded-2xl z-20"
                    >
                      <div
                        className="absolute -inset-y-10 -left-1/2 w-1/2 rotate-[20deg] translate-x-[-40%] group-hover:translate-x-[340%] transition-transform duration-700 ease-out"
                        style={{
                          background:
                            "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
                        }}
                      />
                    </div>

                    {/* Top Ribbon Band */}
                    <div
                      className="absolute top-0 inset-x-0 h-1.5 opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ backgroundColor: cTheme.accent }}
                    />

                    {/* Subtle Inner Corner Glow on Hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                      style={{ backgroundColor: cTheme.accent }}
                    />

                    <div className="relative space-y-3">
                      {/* Crisp Mini Exhibit Window */}
                      <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#0a0d14] border border-black/10 dark:border-white/10">
                        {cert.imageUrl ? (
                          <img
                            src={formatGoogleDriveImageUrl(cert.imageUrl)}
                            alt={cert.title}
                            draggable={false}
                            onDragStart={(e) => e.preventDefault()}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover select-none pointer-events-none transition-transform duration-500 group-hover:scale-[1.04]"
                            onError={(e) => {
                              const target = e.currentTarget
                              if (!target.dataset.triedFallback && isGoogleDriveUrl(cert.imageUrl)) {
                                target.dataset.triedFallback = "true"
                                target.src = formatGoogleDriveThumbnailUrl(cert.imageUrl)
                              }
                            }}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-amber-400">
                            <Award className="w-6 h-6" />
                          </div>
                        )}
                        <span className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-sm font-mono text-[8.5px] font-bold uppercase tracking-wider text-white/90">
                          {cert.issueDate || "Verified"}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div className={`font-mono text-[9px] font-bold uppercase tracking-[0.14em] truncate ${cTheme.accentText}`}>
                          {cert.category}
                        </div>
                        <h4 className="font-['Space_Grotesk'] text-[15px] sm:text-[15.5px] font-bold leading-snug text-[#111318] dark:text-white line-clamp-2">
                          {cert.title}
                        </h4>
                      </div>
                    </div>

                    <div className="relative pt-3 mt-auto border-t border-black/[0.08] dark:border-white/[0.08] flex items-center justify-between gap-2 font-mono text-[9.5px]">
                      <span className="truncate text-stone-600 dark:text-slate-400 font-medium">
                        {cert.issuer}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.12em] shrink-0 ${cTheme.accentText}`}
                      >
                        <span>Details</span>
                        <RotateCw className="w-3 h-3 transition-transform duration-500 group-hover:rotate-180" />
                      </span>
                    </div>
                  </div>

                  {/* ══════════════════════════════════════════════════════
                      BACK FACE — Obsidian Verification Dossier
                  ══════════════════════════════════════════════════════ */}
                  <div
                    aria-hidden={!isFlipped}
                    style={{
                      transform: "rotateY(180deg)",
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                    }}
                    className={`absolute inset-0 rounded-2xl overflow-hidden bg-[#12151f] text-[#f5f2eb] border border-white/15 shadow-[0_26px_58px_-18px_rgba(15,23,42,0.55)] dark:shadow-[0_28px_64px_-16px_rgba(0,0,0,0.92)] flex flex-col p-4 pt-5 ${
                      isFlipped ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                  >
                    {/* Top Full-Strength Accent Ribbon */}
                    <div
                      className="absolute top-0 inset-x-0 h-1.5"
                      style={{ backgroundColor: cTheme.accent }}
                    />

                    {/* Ambient Top Corner Glow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-16 -left-12 w-48 h-48 rounded-full blur-3xl opacity-35"
                      style={{ backgroundColor: cTheme.accent }}
                    />

                    {/* Specular Flip-Reveal Sheen Sweep */}
                    {!prefersReducedMotion && (
                      <motion.div
                        aria-hidden="true"
                        initial={false}
                        animate={{
                          x: isFlipped ? "260%" : "-120%",
                          opacity: isFlipped ? [0, 0.55, 0] : 0,
                        }}
                        transition={{
                          x: { duration: 0.72, delay: isFlipped ? 0.14 : 0, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.72, delay: isFlipped ? 0.14 : 0 },
                        }}
                        className="pointer-events-none absolute -inset-y-10 left-0 w-1/3 rotate-[20deg]"
                        style={{
                          background:
                            "linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)",
                        }}
                      />
                    )}

                    {/* Inner Archival Hairline */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-2 rounded-[13px] border border-white/[0.07]"
                    />

                    {/* Pinned Back Header */}
                    <div className="relative flex items-center justify-between gap-2 pb-2.5 border-b border-white/10 shrink-0">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 font-mono text-[8.5px] font-bold uppercase tracking-wider text-emerald-300 truncate">
                        <CheckCircle2 className="w-2.5 h-2.5 shrink-0" />
                        <span className="truncate">{formatVerificationText(cert)}</span>
                      </span>

                      <button
                        type="button"
                        tabIndex={isFlipped ? 0 : -1}
                        onClick={(e) => {
                          e.stopPropagation()
                          setActive(null)
                        }}
                        aria-label={`Flip back to front of ${cert.title}`}
                        title="Flip back (Esc)"
                        className="group/back inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white/[0.08] hover:bg-white/[0.18] border border-white/15 font-mono text-[8.5px] font-bold uppercase tracking-wider text-stone-200 transition-colors cursor-pointer shrink-0"
                      >
                        <RotateCcw className="w-3 h-3 transition-transform duration-300 group-hover/back:-rotate-180" />
                        <span>Front</span>
                      </button>
                    </div>

                    {/* Scrollable Back Dossier Body */}
                    <motion.div
                      initial={false}
                      animate={{
                        opacity: isFlipped ? 1 : 0,
                        y: prefersReducedMotion ? 0 : isFlipped ? 0 : 8,
                      }}
                      transition={{
                        duration: prefersReducedMotion ? 0.15 : 0.28,
                        delay: isFlipped && !prefersReducedMotion ? 0.16 : 0,
                      }}
                      className="relative flex-1 min-h-0 py-3 space-y-2.5 overflow-y-auto pr-1 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.2)_transparent] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/20 hover:[&::-webkit-scrollbar-thumb]:bg-white/35"
                    >
                      <div className="space-y-1">
                        <div className="font-mono text-[8.5px] font-bold uppercase tracking-[0.16em] text-stone-400">
                          {cert.category}
                        </div>
                        <h4 className="font-['Space_Grotesk'] text-[15px] sm:text-[16px] font-bold leading-snug text-white">
                          {cert.title}
                        </h4>
                        <p className="font-mono text-[10px] text-stone-400 flex items-center gap-1.5">
                          <ShieldCheck className="w-3 h-3 text-emerald-400 shrink-0" />
                          <span className="truncate">
                            <strong className="text-stone-200">{cert.issuer}</strong>
                            {cert.issueDate ? ` · ${cert.issueDate}` : ""}
                          </span>
                        </p>
                      </div>

                      {cert.description && (
                        <p className="text-[11.5px] leading-relaxed text-stone-300">
                          {cert.description}
                        </p>
                      )}

                      {skillsList.length > 0 && (
                        <div className="space-y-1.5">
                          <div className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-stone-400">
                            Skills &amp; Knowledge
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {skillsList.map((skill) => (
                              <span
                                key={skill}
                                className="px-2 py-0.5 rounded-md bg-white/[0.07] border border-white/10 font-mono text-[9.5px] text-stone-200"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="pt-1 font-mono text-[9.5px] text-stone-400">
                        ID:{" "}
                        <span className="font-bold text-stone-100 break-all">
                          {cert.credentialId || "VERIFIED-ON-FILE"}
                        </span>
                      </div>
                    </motion.div>

                    {/* Pinned Back Footer */}
                    <div className="relative pt-2.5 border-t border-white/10 flex items-center justify-between gap-2 shrink-0 font-mono">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          tabIndex={isFlipped ? 0 : -1}
                          onClick={(e) => {
                            e.stopPropagation()
                            openZoomModal(idx)
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#111318] text-[10px] font-bold hover:bg-stone-200 transition-colors cursor-pointer"
                        >
                          <ZoomIn className="w-3 h-3 text-amber-600" />
                          <span>Inspect Full</span>
                        </button>

                        {cert.credentialUrl && !isGoogleDriveUrl(cert.credentialUrl) && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noreferrer"
                            tabIndex={isFlipped ? 0 : -1}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/15 text-emerald-200 text-[10px] font-bold hover:bg-emerald-400/25 transition-colors"
                          >
                            <span>Verify</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )}
                      </div>

                      <span className="text-[9px] font-semibold text-stone-500 tabular-nums shrink-0">
                        {pad2(idx + 1)}/{pad2(n)}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            )
          })}
        </div>

        {/* Mobile Swipe Controls */}
        {n > 1 && (
          <div className="flex md:hidden items-center justify-center gap-3 pt-0.5 font-mono">
            <button
              type="button"
              onClick={() => scrollMobileTo(safeMobileIdx - 1)}
              aria-label="Previous certificate"
              className="p-1.5 rounded-full border border-black/15 dark:border-white/15 text-stone-700 dark:text-stone-300 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <div className="flex items-center gap-1.5">
              {certificates.map((cert, idx) => (
                <button
                  key={cert.id || idx}
                  type="button"
                  onClick={() => selectCredential(idx, true, false)}
                  aria-label={`Select credential ${cert.title}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === safeMobileIdx
                      ? "w-5 bg-black dark:bg-white"
                      : "w-1.5 bg-black/20 dark:bg-white/25"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => scrollMobileTo(safeMobileIdx + 1)}
              aria-label="Next certificate"
              className="p-1.5 rounded-full border border-black/15 dark:border-white/15 text-stone-700 dark:text-stone-300 cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* =========================================================================
          PROTECTED FULLSCREEN ZOOM & PAN INSPECTOR MODAL
      ========================================================================= */}
      {mounted && zoomModalOpen && zoomCert && typeof document !== "undefined" && createPortal(
        <div
          className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-md flex flex-col justify-between text-white select-none cert-zoom-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Certificate High Resolution Inspector"
          onContextMenu={(e) => handleSecurityBlock(e, "Saving & screenshots are restricted.")}
        >
          {/* Top Header Bar */}
          <div className="px-4 py-3 sm:px-6 sm:py-4 bg-black/80 border-b border-stone-800 flex items-center justify-between gap-4 z-30">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2 rounded-xl bg-amber-400 text-black font-black hidden sm:flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-[10px] font-black uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1 shadow-xs">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span>{formatVerificationText(zoomCert)}</span>
                  </span>
                  <span className="font-mono text-[10px] text-stone-400 hidden md:inline">
                    [IN-BROWSER HIGH-RES VIEW]
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-black uppercase truncate mt-0.5 text-stone-100">
                  {zoomCert.title}
                </h3>
                <p className="text-xs text-stone-400 font-mono truncate hidden sm:block">
                  {zoomCert.issuer} • {zoomCert.issueDate} • {zoomCert.category}
                </p>
              </div>
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={closeZoomModal}
              className="p-2.5 sm:p-3 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white border border-stone-700 transition-colors cursor-pointer shrink-0"
              aria-label="Close Inspector"
              title="Close Inspector (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Interactive Pan/Zoom Viewport */}
          <div
            className={`relative flex-1 w-full h-full overflow-hidden flex items-center justify-center p-4 sm:p-8 select-none ${
              zoomLevel > 1 ? (isPanning ? "cursor-grabbing" : "cursor-grab") : "cursor-default"
            }`}
            onPointerDown={handlePanDown}
            onPointerMove={handlePanMove}
            onPointerUp={handlePanUp}
            onPointerCancel={handlePanUp}
            onWheel={handleWheelZoom}
          >
            {/* Blurring Screen Cover if screen-capture / inactive window is detected */}
            {isBlurredOnInactive && (
              <div className="absolute inset-0 z-40 bg-black/85 backdrop-blur-2xl flex flex-col items-center justify-center gap-3 text-center p-6">
                <Lock className="w-12 h-12 text-amber-400 animate-pulse" />
                <h4 className="font-mono text-sm sm:text-base font-black text-white uppercase tracking-wider">
                  Credential Hidden While Inactive
                </h4>
                <p className="font-mono text-xs text-stone-400 max-w-md">
                  Click back into this window to resume high-resolution credential inspection.
                </p>
              </div>
            )}

            {/* Scaled & Panned Certificate Canvas */}
            <div
              className="relative transition-transform duration-75 ease-out max-w-full max-h-full flex items-center justify-center select-none"
              style={{
                transform: `translate3d(${panOffset.x}px, ${panOffset.y}px, 0) scale(${zoomLevel})`,
                transformOrigin: "center center",
              }}
            >
              {/* Certificate Image Frame */}
              <div className="relative rounded-lg shadow-2xl overflow-hidden border-2 border-stone-700 bg-stone-900 max-w-[92vw] max-h-[75vh]">
                <img
                  src={formatGoogleDriveImageUrl(zoomCert.imageUrl)}
                  alt={zoomCert.title}
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                  referrerPolicy="no-referrer"
                  className="w-auto h-auto max-w-[92vw] max-h-[75vh] object-contain select-none pointer-events-none"
                  onError={(e) => {
                    const target = e.currentTarget
                    if (!target.dataset.triedFallback && isGoogleDriveUrl(zoomCert.imageUrl)) {
                      target.dataset.triedFallback = "true"
                      target.src = formatGoogleDriveThumbnailUrl(zoomCert.imageUrl)
                    }
                  }}
                />

                {/* Indelible Security Watermark Overlay */}
                <SecurityWatermarkOverlay />

                {/* Invisible Protective Shield */}
                <div
                  className="absolute inset-0 z-30 select-none pointer-events-auto"
                  onContextMenu={(e) => handleSecurityBlock(e, "Saving certificate images is restricted.")}
                  onDragStart={(e) => e.preventDefault()}
                />
              </div>
            </div>
          </div>

          {/* Bottom Toolbar with Zoom, Pan, Navigation & Security Hint */}
          <div className="px-4 py-3 sm:px-6 sm:py-4 bg-black/80 border-t border-stone-800 flex flex-wrap items-center justify-between gap-3 z-30 font-mono text-xs">
            {/* Zoom Controls */}
            <div className="flex items-center gap-1 sm:gap-2 bg-stone-900/90 p-1 rounded-xl border border-stone-700 shadow-md">
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={zoomLevel <= 1}
                className="p-2 rounded-lg hover:bg-stone-800 disabled:opacity-40 disabled:hover:bg-transparent text-stone-200 transition-colors cursor-pointer"
                title="Zoom Out (-)"
                aria-label="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>

              <span className="px-2 font-black text-amber-400 min-w-[50px] text-center select-none text-xs sm:text-sm">
                {Math.round(zoomLevel * 100)}%
              </span>

              <button
                type="button"
                onClick={handleZoomIn}
                disabled={zoomLevel >= 3.5}
                className="p-2 rounded-lg hover:bg-stone-800 disabled:opacity-40 disabled:hover:bg-transparent text-stone-200 transition-colors cursor-pointer"
                title="Zoom In (+)"
                aria-label="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              <div className="w-[1px] h-4 bg-stone-700 mx-1" />

              <button
                type="button"
                onClick={handleResetZoom}
                className="px-2.5 py-1.5 rounded-lg hover:bg-stone-800 text-stone-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 text-[11px] font-bold"
                title="Reset Zoom to 100%"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {/* Pan & Protection Hint */}
            <div className="hidden lg:flex items-center gap-2 text-stone-400 text-[11px]">
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span>Protected High-Res View • Drag to Pan • Scroll to Zoom • Screen capture restricted</span>
            </div>

            {/* Prev / Next Stepper in Modal */}
            {n > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepZoomCert(-1)}
                  className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 transition-colors flex items-center gap-1.5 cursor-pointer font-bold text-xs"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>
                <span className="text-stone-400 text-xs font-bold px-1">
                  {zoomCertIndex + 1} / {n}
                </span>
                <button
                  type="button"
                  onClick={() => stepZoomCert(1)}
                  className="px-3 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 transition-colors flex items-center gap-1.5 cursor-pointer font-bold text-xs"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>,
        document.body
      )}
    </div>
  )
}

const POLAROID_BENTO_CSS = `
/* Luxury Gallery Polaroid Mount with Satin Finish & Layered Depth */
.pl-cert-print {
  background: linear-gradient(180deg, #ffffff 0%, #fcfaf6 100%);
  padding: 10px 10px 8px;
  border: 2px solid #18181b;
  border-radius: 16px;
  transition: transform 0.3s cubic-bezier(0.2, 0.7, 0.2, 1), box-shadow 0.3s ease;
}

/* Widescreen Landscape Photo Frame (Aspect 1.48) with Deep Museum Matboard */
.pl-cert-shot {
  position: relative;
  aspect-ratio: 1.48;
  overflow: hidden;
  background: #0a0d14;
  border: 1.5px solid #18181b;
  border-radius: 10px;
  display: flex;
  box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.6);
}

.pl-cert-parchment {
  width: 100%;
  height: 100%;
  padding: 10px;
  display: flex;
  background-color: #0a0d14;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.pl-cert-border {
  width: 100%;
  height: 100%;
  border: 1px dashed rgba(255, 255, 255, 0.25);
  border-radius: 8px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  background: #141923;
  color: #ffffff;
}

/* Note typography at bottom chin of polaroid */
.pl-cert-note {
  height: 42px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4px 6px 0;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Handcrafted Realistic Wooden Clothesline Pegs */
.pl-cert-peg {
  position: absolute;
  top: -11px;
  width: 11px;
  height: 25px;
  margin-left: -5.5px;
  border-radius: 2.5px;
  border: 1.8px solid #18181b;
  z-index: 25;
  transition: transform 0.2s ease;
  background: linear-gradient(180deg, #d97706 0%, #b45309 60%, #92400e 100%);
  box-shadow: 1.5px 1.5px 0 #78350f, 0 2px 4px rgba(0, 0, 0, 0.15);
}

.pl-cert-peg-left {
  left: 22%;
}

.pl-cert-peg-right {
  left: 78%;
}

/* Metallic spring coil clip on peg */
.pl-cert-peg::before {
  content: '';
  position: absolute;
  left: -1.5px;
  top: 8px;
  right: -1.5px;
  height: 3.5px;
  background: linear-gradient(90deg, #a1a1aa, #f4f4f5, #71717a);
  border-top: 1px solid #18181b;
  border-bottom: 1px solid #18181b;
  border-radius: 1px;
}

/* Clothespin wood pinch slit */
.pl-cert-peg::after {
  content: '';
  position: absolute;
  left: 3px;
  bottom: 0;
  width: 1.8px;
  height: 7px;
  background: #451a03;
  border-radius: 1px 1px 0 0;
}

/* Dark Mode Support */
html.dark .pl-cert-print {
  background: linear-gradient(180deg, #18181b 0%, #121214 100%);
  border-color: #3f3f46;
  color: #ffffff;
}

html.dark .pl-cert-shot {
  background: #05070c;
  border-color: #3f3f46;
}

html.dark .pl-cert-border {
  background: #0d1117;
  border-color: rgba(255, 255, 255, 0.2);
}

html.dark .pl-cert-note {
  color: #ffffff;
}

/* Print Blocker Protection — Prevents PDF print-export theft */
@media print {
  html, body, .pl-cert-print, .cert-zoom-modal {
    display: none !important;
    visibility: hidden !important;
    opacity: 0 !important;
  }
}
`