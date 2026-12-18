"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion"
import { Certificate } from "@/data/portfolioData"
import {
  Award,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ZoomIn,
  RotateCcw,
  RotateCw,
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

function getCertGradientPalette(category: string, color?: string): {
  id: number
  accent: string
  colors: [string, string, string]
  glow: string
} {
  const normColor = (color || "").toLowerCase().trim()
  const cat = (category || "").toLowerCase()

  if (normColor.includes("emerald") || normColor === "#10b981" || cat.includes("data") || cat.includes("analytics")) {
    return {
      id: 1,
      accent: "#059669",
      colors: ["#059669", "#a3e635", "#06b6d4"],
      glow: "rgba(16, 185, 129, 0.28)",
    }
  }
  if (normColor.includes("cyan") || normColor === "#06b6d4" || cat.includes("program") || cat.includes("code") || cat.includes("web") || cat.includes("software")) {
    return {
      id: 2,
      accent: "#1d4ed8",
      colors: ["#1d4ed8", "#8b5cf6", "#2dd4bf"],
      glow: "rgba(59, 130, 246, 0.28)",
    }
  }
  if (
    normColor.includes("rose") ||
    normColor === "#f43f5e" ||
    normColor.includes("red") ||
    cat.includes("extra") ||
    cat.includes("curricul") ||
    cat.includes("hack") ||
    cat.includes("lead")
  ) {
    return {
      id: 3,
      accent: "#be123c",
      colors: ["#be123c", "#f43f5e", "#fb923c"],
      glow: "rgba(225, 29, 72, 0.28)",
    }
  }
  if (
    normColor.includes("indigo") ||
    normColor.includes("purple") ||
    cat.includes("machine learning") ||
    cat.includes("deep learning") ||
    cat.includes("ai")
  ) {
    return {
      id: 4,
      accent: "#6d28d9",
      colors: ["#6d28d9", "#ec4899", "#22d3ee"],
      glow: "rgba(139, 92, 246, 0.3)",
    }
  }
  return {
    id: 0,
    accent: "#ea580c",
    colors: ["#ea580c", "#f43f5e", "#facc15"],
    glow: "rgba(234, 88, 12, 0.28)",
  }
}

const CERT_THEME_CSS = `
.pf-cert-pal-0 { --pf-ct-grad: linear-gradient(100deg, #9a3412, #c2410c 34%, #b45309 64%, #9a3412); --pf-cbar: linear-gradient(90deg, #c2410c, #d97706); }
.pf-cert-pal-1 { --pf-ct-grad: linear-gradient(100deg, #065f46, #047857 34%, #0f766e 64%, #065f46); --pf-cbar: linear-gradient(90deg, #059669, #0d9488); }
.pf-cert-pal-2 { --pf-ct-grad: linear-gradient(100deg, #1e40af, #0369a1 34%, #0f766e 64%, #1e40af); --pf-cbar: linear-gradient(90deg, #2563eb, #0d9488); }
.pf-cert-pal-3 { --pf-ct-grad: linear-gradient(100deg, #9f1239, #be123c 34%, #c2410c 64%, #9f1239); --pf-cbar: linear-gradient(90deg, #e11d48, #ea580c); }
.pf-cert-pal-4 { --pf-ct-grad: linear-gradient(100deg, #3730a3, #6d28d9 34%, #be185d 64%, #3730a3); --pf-cbar: linear-gradient(90deg, #4f46e5, #db2777); }

html.dark .pf-cert-pal-0 { --pf-ct-grad: linear-gradient(100deg, #fb923c, #f43f5e 32%, #facc15 58%, #fb923c); --pf-cbar: linear-gradient(90deg, #f97316, #facc15); }
html.dark .pf-cert-pal-1 { --pf-ct-grad: linear-gradient(100deg, #34d399, #a3e635 32%, #22d3ee 58%, #34d399); --pf-cbar: linear-gradient(90deg, #22c55e, #22d3ee); }
html.dark .pf-cert-pal-2 { --pf-ct-grad: linear-gradient(100deg, #60a5fa, #a78bfa 32%, #2dd4bf 58%, #60a5fa); --pf-cbar: linear-gradient(90deg, #3b82f6, #2dd4bf); }
html.dark .pf-cert-pal-3 { --pf-ct-grad: linear-gradient(100deg, #fb7185, #f43f5e 32%, #fb923c 58%, #fb7185); --pf-cbar: linear-gradient(90deg, #f43f5e, #fb923c); }
html.dark .pf-cert-pal-4 { --pf-ct-grad: linear-gradient(100deg, #a78bfa, #f472b6 32%, #22d3ee 58%, #a78bfa); --pf-cbar: linear-gradient(90deg, #a855f7, #ec4899); }

.pf-cert-grad-title {
  background-image: var(--pf-ct-grad);
  background-size: 240% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
}
.pf-cert-grad-bar {
  background-image: var(--pf-cbar);
}
`

interface CertificateFlipCardProps {
  cert: Certificate
  idx: number
  total: number
  isFlipped: boolean
  prefersReducedMotion: boolean
  onToggleFlip: () => void
  onInspect: () => void
  setCardRef: (el: HTMLDivElement | null) => void
}

function CertificateFlipCard({
  cert,
  idx,
  total,
  isFlipped,
  prefersReducedMotion,
  onToggleFlip,
  onInspect,
  setCardRef,
}: CertificateFlipCardProps) {
  const pal = getCertGradientPalette(cert.category || "", cert.color)
  const skillsList = cert.skillsLearned || []

  // Pointer-tracking 3D tilt + radial glare
  const ptrX = useMotionValue(0)
  const ptrY = useMotionValue(0)
  const hovering = useMotionValue(0)

  const smoothX = useSpring(ptrX, { stiffness: 180, damping: 18, mass: 0.5 })
  const smoothY = useSpring(ptrY, { stiffness: 180, damping: 18, mass: 0.5 })
  const smoothHov = useSpring(hovering, { stiffness: 200, damping: 24 })

  const tiltRx = useTransform(smoothY, [-1, 1], [8, -8])
  const tiltRy = useTransform(smoothX, [-1, 1], [-10, 10])
  const glareX = useTransform(smoothX, [-1, 1], [10, 90])
  const glareY = useTransform(smoothY, [-1, 1], [10, 90])
  const glareAngle = useTransform(smoothX, [-1, 1], [102, 142])
  const titlePosX = useTransform(smoothX, [-1, 1], [0, 100])
  const shadowX = useTransform(smoothX, [-1, 1], [16, -10])
  const shadowY = useTransform(smoothY, [-1, 1], [18, 8])

  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.28), rgba(255,255,255,0) 52%), linear-gradient(${glareAngle}deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.12) 48%, rgba(255,255,255,0) 64%)`
  const titleBgPos = useMotionTemplate`${titlePosX}% 50%`

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || isFlipped) return
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
    ptrX.set(Math.max(-1, Math.min(1, nx)))
    ptrY.set(Math.max(-1, Math.min(1, ny)))
    hovering.set(1)
  }

  const handlePointerLeave = () => {
    ptrX.set(0)
    ptrY.set(0)
    hovering.set(0)
  }

  return (
    <div
      ref={setCardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`pf-cert-pal-${pal.id} relative snap-center shrink-0 w-[84vw] max-w-[344px] md:w-auto md:max-w-none h-full flex flex-col`}
      style={{
        perspective: "1300px",
        zIndex: isFlipped ? 30 : 1,
      }}
    >
      {/* Floating Soft Drop Shadow Layer (Theme-Adaptive) */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{
            x: isFlipped ? 8 : shadowX,
            y: isFlipped ? 18 : shadowY,
          }}
          animate={{
            scale: isFlipped ? 0.96 : 0.94,
            opacity: isFlipped ? 0.36 : 0.2,
          }}
          transition={{ duration: 0.4 }}
          className="pointer-events-none absolute inset-x-4 top-6 bottom-1 rounded-[30px] bg-slate-900/45 dark:bg-black/90 blur-2xl"
        />
      )}

      {/* Outer Pointer-Tracking Tilt Shell */}
      <motion.div
        style={{
          transformStyle: "preserve-3d",
          rotateX: prefersReducedMotion || isFlipped ? 0 : tiltRx,
          rotateY: prefersReducedMotion || isFlipped ? 0 : tiltRy,
        }}
        className="relative w-full h-full flex-1"
      >
        {/* Inner 3D Flip Core — CSS Grid overlap auto-sizes to fit BOTH faces with ZERO scroll */}
        <motion.div
          initial={false}
          animate={{
            rotateY: isFlipped ? 180 : 0,
            scale: prefersReducedMotion ? 1 : isFlipped ? 1.025 : 1,
            y: prefersReducedMotion ? 0 : isFlipped ? -5 : 0,
          }}
          transition={
            prefersReducedMotion
              ? { duration: 0.2 }
              : {
                  rotateY: { type: "spring", stiffness: 195, damping: 21, mass: 0.92 },
                  scale: { type: "spring", stiffness: 260, damping: 24 },
                  y: { type: "spring", stiffness: 260, damping: 24 },
                }
          }
          className="relative grid w-full h-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* ══════════════════════════════════════════════════════
              FRONT FACE — Theme-Adaptive Credential Card
          ══════════════════════════════════════════════════════ */}
          <div
            role="button"
            tabIndex={isFlipped ? -1 : 0}
            aria-hidden={isFlipped}
            aria-label={`Flip to view details for ${cert.title}`}
            onClick={onToggleFlip}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                onToggleFlip()
              }
            }}
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
            className={`group col-start-1 row-start-1 relative rounded-[24px] overflow-hidden bg-[#f7f4ec] dark:bg-[#10141f] text-[#141312] dark:text-[#f4f4f5] border border-black/[0.11] dark:border-white/[0.12] hover:border-black/[0.24] dark:hover:border-white/[0.26] shadow-[0_10px_28px_-14px_rgba(15,23,42,0.14)] dark:shadow-[0_12px_32px_-14px_rgba(0,0,0,0.72)] transition-[border-color,box-shadow] duration-300 cursor-pointer flex flex-col justify-between p-5 ${
              isFlipped ? "pointer-events-none" : "pointer-events-auto"
            }`}
          >
            {/* Subtle Inner Archival Hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-[16px] border border-black/[0.05] dark:border-white/[0.06]"
            />

            {/* Ambient 3-Color Aura Framing the Exhibit Window */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2 w-56 h-40 rounded-full blur-3xl opacity-20 dark:opacity-35 group-hover:opacity-35 dark:group-hover:opacity-55 transition-opacity duration-500"
              style={{
                background: `radial-gradient(circle, ${pal.colors[1]}, ${pal.colors[0]} 50%, ${pal.colors[2]} 85%, transparent 100%)`,
              }}
            />

            {/* Top Row: Category + Date & Circular Action Button */}
            <div className="relative z-10 flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-0.5">
                <div className="font-['Space_Grotesk'] text-[10px] font-bold uppercase tracking-[0.14em] leading-tight text-[#141312] dark:text-[#f4f4f5] truncate">
                  {cert.category}
                </div>
                <div className="font-mono text-[9.5px] font-medium tracking-[0.03em] text-stone-500 dark:text-[#a1a1aa] truncate">
                  {cert.issueDate || "Verified Credential"}
                </div>
              </div>

              <span
                aria-hidden="true"
                className="w-8 h-8 rounded-full border border-black/15 dark:border-white/20 bg-white/75 dark:bg-white/[0.07] group-hover:bg-white dark:group-hover:bg-white/[0.16] group-hover:scale-[1.08] transition-all duration-300 grid place-items-center shrink-0 shadow-[0_2px_8px_rgba(15,23,42,0.06)] dark:shadow-none"
              >
                <RotateCw className="w-3.5 h-3.5 text-[#141312] dark:text-[#f4f4f5] transition-transform duration-500 group-hover:rotate-180" />
              </span>
            </div>

            {/* Center Exhibit Window */}
            <div className="relative z-10 my-3 aspect-[16/10] rounded-2xl overflow-hidden bg-[#14151a] border border-black/10 dark:border-white/10 shadow-[0_12px_26px_-14px_rgba(15,23,42,0.35)] dark:shadow-[0_14px_30px_-14px_rgba(0,0,0,0.85)]">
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
                <div className="w-full h-full flex items-center justify-center">
                  <Award className="w-7 h-7" style={{ color: pal.colors[1] }} />
                </div>
              )}
              <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-sm border border-white/10 font-mono text-[8px] font-bold uppercase tracking-wider text-emerald-300">
                <CheckCircle2 className="w-2.5 h-2.5" />
                <span>Verified</span>
              </span>
            </div>

            {/* Bottom Block: Adaptive Gradient Title + 3px Bar + Issuer */}
            <div className="relative z-10 space-y-2 mt-auto">
              <motion.h4
                style={{
                  backgroundPosition: prefersReducedMotion ? "50% 50%" : titleBgPos,
                }}
                className="pf-cert-grad-title font-['Space_Grotesk'] text-[17px] sm:text-[18px] font-bold tracking-[-0.015em] leading-[1.2]"
              >
                {cert.title}
              </motion.h4>

              {/* Signature Rounded Gradient Bar */}
              <div
                aria-hidden="true"
                className="pf-cert-grad-bar h-[3px] w-7 rounded-full transition-all duration-300 group-hover:w-12"
              />

              <div className="pt-2 border-t border-black/[0.08] dark:border-white/10 flex items-center justify-between gap-2 font-mono text-[9.5px]">
                <span className="truncate text-stone-600 dark:text-[#a1a1aa] font-medium">
                  {cert.issuer}
                </span>
                <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-stone-500 dark:text-[#a1a1aa] group-hover:text-black dark:group-hover:text-white transition-colors shrink-0">
                  Flip ↻
                </span>
              </div>
            </div>

            {/* Interactive Pointer-Tracking Radial Glare */}
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                style={{
                  background: glareBg,
                  opacity: smoothHov,
                }}
                className="pointer-events-none absolute inset-0 rounded-[24px] z-20 mix-blend-soft-light dark:mix-blend-screen"
              />
            )}
          </div>

          {/* ══════════════════════════════════════════════════════
              BACK FACE — Theme-Adaptive No-Scroll Verification Dossier
              (Clicking anywhere non-interactive flips back!)
          ══════════════════════════════════════════════════════ */}
          <div
            role="button"
            tabIndex={isFlipped ? 0 : -1}
            aria-hidden={!isFlipped}
            aria-label={`Flip back to front of ${cert.title}`}
            onClick={onToggleFlip}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                onToggleFlip()
              }
            }}
            style={{
              transform: "rotateY(180deg)",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
            className={`group/back col-start-1 row-start-1 relative rounded-[24px] overflow-hidden bg-[#fffdf8] dark:bg-[#0e121c] text-[#141312] dark:text-[#f4f4f5] border border-black/[0.14] dark:border-white/[0.16] shadow-[0_18px_44px_-18px_rgba(15,23,42,0.22)] dark:shadow-[0_24px_56px_-18px_rgba(0,0,0,0.88)] cursor-pointer flex flex-col justify-between p-4 sm:p-5 ${
              isFlipped ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            {/* Subtle Ambient Corner Tint */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -left-16 w-48 h-48 rounded-full blur-3xl opacity-18 dark:opacity-30"
              style={{
                background: `radial-gradient(circle, ${pal.colors[1]}, ${pal.colors[0]} 55%, transparent 100%)`,
              }}
            />

            {/* Specular Flip-Reveal Sheen Sweep */}
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{
                  x: isFlipped ? "290%" : "-120%",
                  opacity: isFlipped ? [0, 0.45, 0] : 0,
                }}
                transition={{
                  x: { duration: 0.72, delay: isFlipped ? 0.14 : 0, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.72, delay: isFlipped ? 0.14 : 0 },
                }}
                className="pointer-events-none absolute -inset-y-12 left-0 w-1/3 rotate-[20deg] z-20"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent)",
                }}
              />
            )}

            {/* Top Header */}
            <div className="relative z-10 flex items-center justify-between gap-2 pb-2.5 border-b border-black/[0.08] dark:border-white/10">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/12 dark:bg-emerald-500/15 border border-emerald-600/25 dark:border-emerald-400/30 font-mono text-[8.5px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 truncate">
                <CheckCircle2 className="w-2.5 h-2.5 shrink-0" />
                <span className="truncate">{formatVerificationText(cert)}</span>
              </span>

              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/[0.05] dark:bg-white/[0.08] group-hover/back:bg-black/[0.1] dark:group-hover/back:bg-white/[0.16] border border-black/10 dark:border-white/15 font-mono text-[8.5px] font-bold uppercase tracking-wider text-stone-700 dark:text-zinc-100 transition-colors shrink-0">
                <RotateCcw className="w-2.5 h-2.5 transition-transform duration-300 group-hover/back:-rotate-180" />
                <span>Front</span>
              </span>
            </div>

            {/* Complete No-Scroll Dossier Body */}
            <motion.div
              initial={false}
              animate={{
                opacity: isFlipped ? 1 : 0,
                y: prefersReducedMotion ? 0 : isFlipped ? 0 : 8,
              }}
              transition={{
                duration: prefersReducedMotion ? 0.15 : 0.28,
                delay: isFlipped && !prefersReducedMotion ? 0.15 : 0,
              }}
              className="relative z-10 flex-1 py-3 space-y-2.5"
            >
              <div className="space-y-1">
                <div className="font-mono text-[8.5px] font-bold uppercase tracking-[0.16em] text-stone-500 dark:text-[#a1a1aa]">
                  {cert.category}
                </div>
                <h4 className="pf-cert-grad-title font-['Space_Grotesk'] text-[16px] sm:text-[17px] font-bold leading-snug">
                  {cert.title}
                </h4>
                <div aria-hidden="true" className="pf-cert-grad-bar h-[2.5px] w-6 rounded-full" />
                <p className="font-mono text-[10px] text-stone-600 dark:text-[#a1a1aa] flex items-center gap-1.5 pt-0.5">
                  <ShieldCheck className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span className="truncate">
                    <strong className="text-stone-900 dark:text-zinc-200">{cert.issuer}</strong>
                    {cert.issueDate ? ` · ${cert.issueDate}` : ""}
                  </span>
                </p>
              </div>

              {cert.description && (
                <p className="text-[11.5px] leading-[1.48] text-stone-700 dark:text-zinc-300">
                  {cert.description}
                </p>
              )}

              {skillsList.length > 0 && (
                <div className="space-y-1">
                  <div className="font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-stone-400 dark:text-zinc-400">
                    Skills &amp; Knowledge
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {skillsList.map((skill) => (
                      <span
                        key={skill}
                        className="px-1.5 py-0.5 rounded-md bg-black/[0.045] dark:bg-white/[0.07] border border-black/[0.07] dark:border-white/10 font-mono text-[8.5px] font-medium text-stone-700 dark:text-zinc-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-0.5 font-mono text-[9px] text-stone-500 dark:text-[#a1a1aa]">
                ID:{" "}
                <span className="font-bold text-stone-900 dark:text-zinc-100 break-all">
                  {cert.credentialId || "VERIFIED-ON-FILE"}
                </span>
              </div>
            </motion.div>

            {/* Footer Actions */}
            <div className="relative z-10 pt-2.5 border-t border-black/[0.08] dark:border-white/10 flex items-center justify-between gap-2 font-mono">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  tabIndex={isFlipped ? 0 : -1}
                  onClick={(e) => {
                    e.stopPropagation()
                    onInspect()
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141312] text-white dark:bg-white dark:text-[#0b0b0c] text-[10px] font-bold hover:opacity-85 transition-opacity cursor-pointer"
                >
                  <ZoomIn className="w-3 h-3 text-amber-400 dark:text-amber-600" />
                  <span>Inspect Full</span>
                </button>

                {cert.credentialUrl && !isGoogleDriveUrl(cert.credentialUrl) && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={isFlipped ? 0 : -1}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-emerald-600/35 bg-emerald-500/12 text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-400/15 dark:text-emerald-200 text-[10px] font-bold hover:bg-emerald-500/20 dark:hover:bg-emerald-400/25 transition-colors"
                  >
                    <span>Verify</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                )}
              </div>

              <span className="text-[9px] font-semibold text-stone-400 dark:text-zinc-500 tabular-nums shrink-0">
                {pad2(idx + 1)}/{pad2(total)}
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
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
          THEME-ADAPTIVE 3D TILT + GLARE + NO-SCROLL FLIP CREDENTIAL CARDS
      ========================================================================= */}
      <div className="max-w-5xl mx-auto space-y-5">
        <style>{CERT_THEME_CSS}</style>
        <div
          ref={rackRef}
          onScroll={handleRackScroll}
          className={`flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-5 px-5 -mx-4 pb-8 pt-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:overflow-visible md:px-0 md:mx-0 md:pb-4 md:pt-3 md:grid md:gap-7 items-stretch ${
            n === 1
              ? "md:grid-cols-1 md:max-w-sm md:mx-auto"
              : n === 2
                ? "md:grid-cols-2 md:max-w-[740px] md:mx-auto"
                : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {certificates.map((cert, idx) => {
            const cKey = cert.id || `cert-${idx}`
            return (
              <CertificateFlipCard
                key={cKey}
                cert={cert}
                idx={idx}
                total={n}
                isFlipped={idx === safeActive}
                prefersReducedMotion={Boolean(prefersReducedMotion)}
                onToggleFlip={() => selectCredential(idx, true, true)}
                onInspect={() => openZoomModal(idx)}
                setCardRef={(el) => {
                  cardRefs.current[cKey] = el
                }}
              />
            )
          })}
        </div>

        {/* Floating Mini-Card Dock (Mobile) */}
        {n > 1 && (
          <div className="flex md:hidden justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-[24px] bg-[#fffdf8] dark:bg-[#141519] shadow-[0_12px_34px_rgba(0,0,0,0.08),inset_0_0_0_1px_rgba(0,0,0,0.08)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.6),inset_0_0_0_1px_rgba(255,255,255,0.1)]">
              <button
                type="button"
                onClick={() => scrollMobileTo(safeMobileIdx - 1)}
                aria-label="Previous certificate"
                className="w-7 h-7 rounded-full grid place-items-center text-zinc-700 dark:text-zinc-200 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <div className="flex items-center gap-1.5">
                {certificates.map((cert, idx) => {
                  const pal = getCertGradientPalette(cert.category || "", cert.color)
                  const isActive = idx === safeMobileIdx
                  return (
                    <button
                      key={cert.id || idx}
                      type="button"
                      onClick={() => selectCredential(idx, true, false)}
                      aria-label={`Select credential ${cert.title}`}
                      aria-pressed={isActive}
                      className="relative flex flex-col items-center gap-1 p-1 rounded-lg transition-transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                    >
                      <span
                        aria-hidden="true"
                        className={`relative block w-6 h-8 rounded-[5px] overflow-hidden transition-colors duration-300 border ${
                          isActive
                            ? "bg-[#141312] dark:bg-[#0b0b0c] border-black/20 dark:border-white/25 shadow-[0_3px_8px_rgba(0,0,0,0.22)]"
                            : "bg-stone-300 dark:bg-zinc-700 border-black/10 dark:border-white/10"
                        }`}
                      >
                        <span className="absolute left-1 top-1 w-2.5 h-[2px] rounded-full bg-white/75" />
                        <span
                          className="absolute left-1 right-1 top-2.5 h-2.5 rounded-[2px] opacity-90"
                          style={{
                            background: `linear-gradient(135deg, ${pal.colors[1]}, ${pal.colors[0]})`,
                          }}
                        />
                        <span
                          className="absolute left-1 bottom-1.5 w-3.5 h-[2.5px] rounded-full"
                          style={{ backgroundColor: pal.accent, opacity: isActive ? 1 : 0.6 }}
                        />
                      </span>
                      <span
                        className={`block h-[2.5px] rounded-full transition-all duration-300 ${
                          isActive ? "w-3.5 bg-[#141312] dark:bg-white" : "w-1 bg-transparent"
                        }`}
                      />
                    </button>
                  )
                })}
              </div>
              <button
                type="button"
                onClick={() => scrollMobileTo(safeMobileIdx + 1)}
                aria-label="Next certificate"
                className="w-7 h-7 rounded-full grid place-items-center text-zinc-700 dark:text-zinc-200 cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* =========================================================================
          PROTECTED FULLSCREEN INSPECTOR (NO HEADERS — DOODLE CONTROLS ONLY)
      ========================================================================= */}
      {mounted && zoomModalOpen && zoomCert && typeof document !== "undefined" && createPortal(
        <div
          className="fixed inset-0 z-[99999] bg-black/94 backdrop-blur-md flex items-center justify-center text-white select-none cert-zoom-modal overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Certificate High Resolution Inspector"
          onContextMenu={(e) => handleSecurityBlock(e, "Saving & screenshots are restricted.")}
        >
          {/* Floating Doodle Close Button (Top Right) */}
          <button
            type="button"
            onClick={closeZoomModal}
            aria-label="Close Inspector"
            title="Close (Esc)"
            style={{
              borderRadius: "56% 44% 48% 52% / 46% 54% 46% 54%",
            }}
            className="group fixed top-4 right-4 sm:top-6 sm:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 bg-[#fffdf5] hover:bg-[#ffe4e6] text-[#111111] border-[2.5px] border-[#111111] shadow-[4px_4px_0_#111111,0_10px_28px_rgba(0,0,0,0.45)] hover:shadow-[5px_5px_0_#111111,0_14px_32px_rgba(0,0,0,0.5)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_#111111] flex items-center justify-center rotate-[-4deg] hover:rotate-[8deg] hover:scale-105 transition-all duration-200 cursor-pointer"
          >
            <svg
              viewBox="0 0 28 28"
              fill="none"
              className="w-6 h-6 sm:w-7 sm:h-7 transition-transform duration-200 group-hover:scale-110"
              aria-hidden="true"
            >
              <path
                d="M7.2 7.6C10.8 11.4 16.5 16.9 21 20.6"
                stroke="#111111"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M20.4 7.1C16.6 11.2 11.3 16.6 7.4 20.9"
                stroke="#111111"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          {/* Floating Doodle Previous & Next Buttons */}
          {n > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  stepZoomCert(-1)
                }}
                aria-label="Previous certificate"
                title="Previous (←)"
                style={{
                  borderRadius: "48% 52% 55% 45% / 52% 46% 54% 48%",
                }}
                className="group fixed left-3 sm:left-6 bottom-5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-50 w-12 h-12 sm:w-14 sm:h-14 bg-[#fffdf5] hover:bg-[#fef08a] text-[#111111] border-[2.5px] border-[#111111] shadow-[4px_4px_0_#111111,0_10px_28px_rgba(0,0,0,0.45)] hover:shadow-[5px_5px_0_#111111,0_14px_32px_rgba(0,0,0,0.5)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_#111111] flex items-center justify-center rotate-[-3deg] hover:rotate-[-9deg] hover:scale-105 transition-all duration-200 cursor-pointer"
              >
                <svg
                  viewBox="0 0 32 28"
                  fill="none"
                  className="w-6 h-6 sm:w-7 sm:h-7 transition-transform duration-200 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                >
                  <path
                    d="M25.5 14.3C19.6 13.7 12.8 14.5 6.8 14"
                    stroke="#111111"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M13.6 7.4C10.9 10.1 8.4 12.1 6.3 14.1C8.8 16.3 11.4 18.6 13.9 21.1"
                    stroke="#111111"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  stepZoomCert(1)
                }}
                aria-label="Next certificate"
                title="Next (→)"
                style={{
                  borderRadius: "52% 48% 45% 55% / 48% 54% 46% 52%",
                }}
                className="group fixed right-3 sm:right-6 bottom-5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-50 w-12 h-12 sm:w-14 sm:h-14 bg-[#fffdf5] hover:bg-[#fef08a] text-[#111111] border-[2.5px] border-[#111111] shadow-[4px_4px_0_#111111,0_10px_28px_rgba(0,0,0,0.45)] hover:shadow-[5px_5px_0_#111111,0_14px_32px_rgba(0,0,0,0.5)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_#111111] flex items-center justify-center rotate-[3deg] hover:rotate-[9deg] hover:scale-105 transition-all duration-200 cursor-pointer"
              >
                <svg
                  viewBox="0 0 32 28"
                  fill="none"
                  className="w-6 h-6 sm:w-7 sm:h-7 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  <path
                    d="M6.5 14.2C12.6 14.7 19.2 13.7 25.2 14.1"
                    stroke="#111111"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M18.4 7.2C21.1 9.9 23.6 12 25.7 14C23.2 16.2 20.6 18.6 18.1 21"
                    stroke="#111111"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </>
          )}

          {/* Fullscreen Interactive Pan/Zoom Viewport */}
          <div
            className={`relative w-full h-full overflow-hidden flex items-center justify-center p-4 sm:p-10 md:px-24 select-none ${
              zoomLevel > 1 ? (isPanning ? "cursor-grabbing" : "cursor-grab") : "cursor-default"
            }`}
            onPointerDown={handlePanDown}
            onPointerMove={handlePanMove}
            onPointerUp={handlePanUp}
            onPointerCancel={handlePanUp}
            onWheel={handleWheelZoom}
            onClick={(e) => {
              if (zoomLevel <= 1 && e.target === e.currentTarget) {
                closeZoomModal()
              }
            }}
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
              className="relative transition-transform duration-75 ease-out max-w-full max-h-full flex items-center justify-center select-none pointer-events-none"
              style={{
                transform: `translate3d(${panOffset.x}px, ${panOffset.y}px, 0) scale(${zoomLevel})`,
                transformOrigin: "center center",
              }}
            >
              {/* Certificate Image Frame */}
              <div className="relative rounded-xl shadow-[0_24px_70px_rgba(0,0,0,0.85)] overflow-hidden border border-white/15 bg-stone-950 max-w-[92vw] sm:max-w-[82vw] max-h-[88vh] pointer-events-auto">
                <img
                  src={formatGoogleDriveImageUrl(zoomCert.imageUrl)}
                  alt={zoomCert.title}
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                  referrerPolicy="no-referrer"
                  className="w-auto h-auto max-w-[92vw] sm:max-w-[82vw] max-h-[88vh] object-contain select-none pointer-events-none"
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