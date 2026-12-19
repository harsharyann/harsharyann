"use client"

import React, { useState, useEffect, useCallback, useSyncExternalStore } from "react"
import { usePortfolio } from "@/context/PortfolioContext"
import { resolveDailyThoughtColor, type PortfolioData } from "@/data/portfolioData"

export interface SparkQuote {
  dayIndex: number // 0 = Sun, 1 = Mon, ..., 6 = Sat
  dayName: string
  persona: string
  quote: string
  accentColor: string
  bgLight: string
  borderLight: string
  shadowLight: string
  bgDark: string
  borderDark: string
  shadowDark: string
  doodleKind: "sparkle" | "bolt" | "star" | "lightbulb"
}

export const WEEKLY_SPARKS: SparkQuote[] = [
  {
    dayIndex: 0,
    dayName: "Sunday",
    persona: "The Philosopher",
    quote: "Teach machines to learn. Never stop learning yourself.",
    accentColor: "#8b5cf6", // Purple / Indigo
    bgLight: "#f5f3ff",
    borderLight: "#7c3aed",
    shadowLight: "#6d28d9",
    bgDark: "#2e1065",
    borderDark: "#c4b5fd",
    shadowDark: "#8b5cf6",
    doodleKind: "star",
  },
  {
    dayIndex: 1,
    dayName: "Monday",
    persona: "The Dreamer",
    quote: "Every great invention begins with an unreasonable idea.",
    accentColor: "#a855f7", // Purple / Violet
    bgLight: "#faf5ff",
    borderLight: "#9333ea",
    shadowLight: "#7e22ce",
    bgDark: "#3b0764",
    borderDark: "#d8b4fe",
    shadowDark: "#a855f7",
    doodleKind: "sparkle",
  },
  {
    dayIndex: 2,
    dayName: "Tuesday",
    persona: "The Builder",
    quote: "Dreams don't compile themselves. Start building.",
    accentColor: "#f97316", // Orange
    bgLight: "#fff7ed",
    borderLight: "#ea580c",
    shadowLight: "#c2410c",
    bgDark: "#431407",
    borderDark: "#fdba74",
    shadowDark: "#f97316",
    doodleKind: "bolt",
  },
  {
    dayIndex: 3,
    dayName: "Wednesday",
    persona: "The Thinker",
    quote: "Somewhere between logic and imagination, I build.",
    accentColor: "#06b6d4", // Cyan
    bgLight: "#ecfeff",
    borderLight: "#0891b2",
    shadowLight: "#0e7490",
    bgDark: "#083344",
    borderDark: "#67e8f9",
    shadowDark: "#06b6d4",
    doodleKind: "lightbulb",
  },
  {
    dayIndex: 4,
    dayName: "Thursday",
    persona: "The Explorer",
    quote: "Stay curious. The universe has more bugs than features.",
    accentColor: "#10b981", // Emerald / Green
    bgLight: "#ecfdf5",
    borderLight: "#059669",
    shadowLight: "#047857",
    bgDark: "#064e3b",
    borderDark: "#6ee7b7",
    shadowDark: "#10b981",
    doodleKind: "star",
  },
  {
    dayIndex: 5,
    dayName: "Friday",
    persona: "The Creator",
    quote: "Code is how I turn 'what if' into 'what's next'.",
    accentColor: "#ec4899", // Pink
    bgLight: "#fdf2f8",
    borderLight: "#db2777",
    shadowLight: "#be185d",
    bgDark: "#500724",
    borderDark: "#f472b6",
    shadowDark: "#ec4899",
    doodleKind: "sparkle",
  },
  {
    dayIndex: 6,
    dayName: "Saturday",
    persona: "The Rebel",
    quote: "Why follow the blueprint when you can invent one?",
    accentColor: "#eab308", // Yellow / Gold
    bgLight: "#fefce8",
    borderLight: "#ca8a04",
    shadowLight: "#a16207",
    bgDark: "#422006",
    borderDark: "#fde047",
    shadowDark: "#eab308",
    doodleKind: "bolt",
  },
]

/**
 * Hand-drawn 4-Point Diamond Sparkle SVG
 */
function SparkleIcon({ className = "w-4 h-4", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="-12 -12 24 24" className={className} fill={color} stroke="none" aria-hidden="true">
      <path d="M0 -12 C1 -4 4 -1 12 0 C4 1 1 4 0 12 C-1 4 -4 1 -12 0 C-4 -1 -1 -4 0 -12 Z" />
    </svg>
  )
}

/**
 * Hand-drawn Comic Star SVG
 */
function StarIcon({ className = "w-4 h-4", color = "#facc15" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="-14 -14 28 28" className={className} fill={color} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
      <path d="M0 -12 L3.2 -3.8 L12 -3.5 L5.2 2 L7.2 11 L0 6 L-7.2 11 L-5.2 2 L-12 -3.5 L-3.2 -3.8 Z" />
    </svg>
  )
}

/**
 * Hand-drawn Comic Lightning Bolt SVG
 */
function BoltIcon({ className = "w-4 h-4", color = "#f59e0b" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="-12 -14 24 28" className={className} fill={color} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 -12 L-8 2 L-1 2 L-4 12 L8 -2 L1 -2 Z" />
    </svg>
  )
}

const emptySubscribe = () => () => {}

const subscribeReducedMotion = (callback: () => void) => {
  if (typeof window === "undefined" || !window.matchMedia) return () => {}
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
  mq.addEventListener?.("change", callback)
  return () => mq.removeEventListener?.("change", callback)
}

const getReducedMotionSnapshot = () => {
  if (typeof window === "undefined" || !window.matchMedia) return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function DailySpark({
  isDark = false,
  previewData,
  previewDayIndex,
  isPreview = false,
}: {
  isDark?: boolean
  previewData?: PortfolioData
  previewDayIndex?: number | null
  isPreview?: boolean
}) {
  const { data: contextPortfolio } = usePortfolio()
  const portfolio = previewData ?? contextPortfolio
  const personal = portfolio?.personal

  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false)
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotionSnapshot, () => false)
  const [typedText, setTypedText] = useState<string>("")
  const [isTyping, setIsTyping] = useState<boolean>(false)
  const [copied, setCopied] = useState<boolean>(false)

  // Stable weekday snapshot across SSR and client without cascading useEffect setState
  const currentWeekday = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getDay(),
    () => 1
  )

  const effectiveWeekday =
    previewDayIndex !== undefined && previewDayIndex !== null
      ? previewDayIndex
      : currentWeekday

  const todaySpark = WEEKLY_SPARKS[effectiveWeekday] || WEEKLY_SPARKS[1]

  // Check if thoughts list is present in portfolio
  const thoughtsList = portfolio?.dailyThoughts || []
  const todayCustom = thoughtsList.find((t) => t.dayIndex === effectiveWeekday)

  const activeQuote = todayCustom?.quote || personal?.coverDailyThoughtQuote?.trim() || todaySpark.quote
  const activePersona = todayCustom?.persona || personal?.coverDailyThoughtAuthor?.trim() || todaySpark.persona
  const activeHeader = personal?.coverDailyThoughtHeader?.trim() || "A LITTLE THOUGHT FOR TODAY"
  const activeSignature = (personal?.coverDailyThoughtSignature?.trim() || "Harsh’s Daily Thoughts").replace(/^[—–-]+\s*/, "")

  // Unified active color: Follows the exact color of the active persona (The Thinker / The Creator / etc.)
  const activeColor = resolveDailyThoughtColor(
    effectiveWeekday,
    todayCustom?.personaColor || personal?.coverPersonaColor
  )

  const displayText = isPreview || !mounted || reducedMotion
    ? activeQuote
    : (typedText || activeQuote)

  // Smooth typewriter animation effect for today's thought (disabled in live admin preview for instant typing)
  useEffect(() => {
    if (isPreview || !mounted || reducedMotion) return

    const fullText = activeQuote
    let idx = 0
    let timer: NodeJS.Timeout

    const startTimer = setTimeout(() => {
      setTypedText("")
      setIsTyping(true)
      timer = setInterval(() => {
        idx++
        setTypedText(fullText.slice(0, idx))
        if (idx >= fullText.length) {
          clearInterval(timer)
          setIsTyping(false)
        }
      }, 22)
    }, 0)

    return () => {
      clearTimeout(startTimer)
      clearInterval(timer)
    }
  }, [isPreview, mounted, effectiveWeekday, activeQuote, reducedMotion])

  // Copy quote to clipboard + confetti celebration
  const handleCopyQuote = useCallback(async () => {
    const textToCopy = `"${activeQuote}" ${activeSignature} (${todaySpark.dayName} • ${activePersona})`
    try {
      await navigator.clipboard.writeText(textToCopy)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)

      if (!reducedMotion) {
        try {
          const confetti = (await import("canvas-confetti")).default
          confetti({
            particleCount: 22,
            spread: 46,
            origin: { y: 0.82 },
            colors: [activeColor, "#facc15", "#38bdf8", "#f472b6", "#a855f7"],
            disableForReducedMotion: true,
          })
        } catch {
          // graceful fallback
        }
      }
    } catch {
      // clipboard access error fallback
    }
  }, [activeQuote, activeSignature, activePersona, todaySpark.dayName, activeColor, reducedMotion])

  return (
    <section
      className={`daily-spark-wrapper ${
        isPreview
          ? isDark
            ? "daily-spark-preview-dark"
            : "daily-spark-preview-light"
          : ""
      }`}
      aria-label="The Daily Spark | Today's Developer Thought & Live Chennai Coordinates"
    >

      <div
        className="daily-spark-card liquid-bento-card"
        suppressHydrationWarning
        style={
          {
            "--spark-accent": activeColor,
            "--spark-border": isDark ? `${activeColor}80` : activeColor,
            "--spark-shadow": isDark ? `${activeColor}50` : `${activeColor}80`,
          } as React.CSSProperties
        }
      >
        {/* Washi tape sticker detail pinning this note to the sketchbook cover */}
        <div className="daily-spark-tape" aria-hidden="true" />

        {/* Top bar with quick copy button */}
        <div className="daily-spark-top-bar flex justify-end" suppressHydrationWarning>
          {/* Quick copy pill button */}
          <button
            type="button"
            onClick={handleCopyQuote}
            className={`daily-spark-copy-btn ${copied ? "is-copied" : ""}`}
            title="Copy this quote to clipboard"
            aria-label="Copy quote to clipboard"
          >
            {copied ? (
              <>
                <span className="daily-spark-copy-check">✓</span>
                <span>Copied! ✦</span>
              </>
            ) : (
              <>
                <SparkleIcon className="w-3 h-3" color="currentColor" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Heading & Persona Header Row */}
        <div className="daily-spark-heading-row">
          <div className="daily-spark-heading-group">
            <span className="daily-spark-twinkle-icon" style={{ color: activeColor }} aria-hidden="true">
              ✦
            </span>
            <h3 className="daily-spark-heading">
              {activeHeader}
            </h3>
            <span className="daily-spark-sparkle-mini" aria-hidden="true">
              <SparkleIcon className="w-3.5 h-3.5" color={activeColor} />
            </span>
          </div>

          {/* Persona Tag (Follows exact active persona color with safe light/dark contrast) */}
          {(() => {
            const normHex = activeColor.toLowerCase();
            const isLightYellow = normHex === "#eab308" || normHex === "#facc15" || normHex === "#fde047";
            const personaBg = isDark ? `${activeColor}28` : `${activeColor}1a`
            const personaTextColor = isDark
              ? (normHex === "#000000" ? "#ffffff" : activeColor)
              : (isLightYellow ? "#854D0E" : activeColor)
            const personaBorderColor = activeColor

            return (
              <div
                className="daily-spark-persona-pill"
                style={{
                  backgroundColor: personaBg,
                  color: personaTextColor,
                  borderColor: isDark ? `${activeColor}99` : personaBorderColor,
                  boxShadow: isDark ? `2px 2px 0 ${activeColor}60` : `2px 2px 0 #171717`,
                }}
              >
                <span className="daily-spark-persona-spark" style={{ color: personaTextColor }} aria-hidden="true">✦</span>
                <span className="daily-spark-persona-text">{activePersona}</span>
              </div>
            );
          })()}
        </div>

        {/* Main Quote Typography */}
        <div className="daily-spark-quote-box" aria-live="polite">
          <span className="daily-spark-quote-mark" style={{ color: activeColor }} aria-hidden="true">
            “
          </span>
          <p className="daily-spark-quote-text">
            {displayText}
            {isTyping && (
              <span className="daily-spark-cursor" style={{ color: activeColor }} aria-hidden="true">
                |
              </span>
            )}
            {!isTyping && (
              <span className="daily-spark-quote-endmark" style={{ color: activeColor }} aria-hidden="true">
                ”
              </span>
            )}
          </p>
        </div>

        {/* Handwritten Subtle Signature */}
        <div className="daily-spark-footer-row">
          <div className="daily-spark-accent-doodle" aria-hidden="true">
            {todaySpark.doodleKind === "bolt" && <BoltIcon className="w-4 h-4" color={activeColor} />}
            {todaySpark.doodleKind === "star" && <StarIcon className="w-4 h-4" color={activeColor} />}
            {todaySpark.doodleKind === "sparkle" && <SparkleIcon className="w-4 h-4" color={activeColor} />}
          </div>

          <div className="daily-spark-signature">
            <span>{activeSignature}</span>
            <span className="daily-spark-sig-star" style={{ color: activeColor }} aria-hidden="true">✦</span>
          </div>
        </div>
      </div>
    </section>
  )
}

