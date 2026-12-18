"use client"

import * as React from "react"
import {
  barcode,
  clamp01,
  drawCrimsonPlate,
  drawPaperPlate,
  getPaperGrain,
  hashString,
  makeSplats,
  ticketPath,
  TicketVariant,
  VIEW_H,
  VIEW_W,
} from "@/components/ui/engraved-ticket"

export type StockPreference = "auto" | TicketVariant

/**
 * Print-press accent ink palette — richer, slightly darker vermilion/pigment
 * tones so they read like letterpress ink on archival stock and glow sharply
 * against obsidian-black plates.
 */
export const PRESS_INK = {
  crimson: { accent: "#d9241c", paperAccent: "#c81e15" },
  amber: { accent: "#f59e0b", paperAccent: "#b45309" },
  emerald: { accent: "#10b981", paperAccent: "#047857" },
  indigo: { accent: "#6366f1", paperAccent: "#4338ca" },
  cyan: { accent: "#0ea5e9", paperAccent: "#0369a1" },
  rose: { accent: "#f43f5e", paperAccent: "#be123c" },
  purple: { accent: "#a855f7", paperAccent: "#7e22ce" },
  orange: { accent: "#f97316", paperAccent: "#c2410c" },
  teal: { accent: "#14b8a6", paperAccent: "#0f766e" },
} as const

/**
 * Returns crisp foreground text ink (`#141413` or `#f7f4ee`) with strong
 * contrast against the provided hex background color.
 */
export function contrastInk(hex: string): string {
  const clean = hex.replace("#", "").trim()
  if (clean.length !== 3 && clean.length !== 6) return "#f7f4ee"
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean
  const r = parseInt(full.slice(0, 2), 16)
  const g = parseInt(full.slice(2, 4), 16)
  const b = parseInt(full.slice(4, 6), 16)
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return "#f7f4ee"
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.62 ? "#141413" : "#f7f4ee"
}

export function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "").trim()
  if (clean.length !== 3 && clean.length !== 6) return `rgba(99, 102, 241, ${alpha})`
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean
  const r = parseInt(full.slice(0, 2), 16)
  const g = parseInt(full.slice(2, 4), 16)
  const b = parseInt(full.slice(4, 6), 16)
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return `rgba(99, 102, 241, ${alpha})`
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export function resolveTicketAccent(
  categoryOrType: string | undefined,
  customColor: string | undefined,
  variant: TicketVariant,
  fallbackIndex = 0,
  sectionAccent?: string,
): string {
  const c = (customColor || "").toLowerCase().trim()
  if (c.startsWith("#") && (c.length === 4 || c.length === 7)) return c

  const pick = (key: keyof typeof PRESS_INK) =>
    variant === "crimson" ? PRESS_INK[key].accent : PRESS_INK[key].paperAccent

  if (c.includes("amber") || c.includes("gold") || c.includes("yellow")) return pick("amber")
  if (c.includes("emerald") || c.includes("green")) return pick("emerald")
  if (c.includes("indigo")) return pick("indigo")
  if (c.includes("cyan") || c.includes("sky") || c.includes("blue")) return pick("cyan")
  if (c.includes("rose") || c.includes("red") || c.includes("crimson")) return pick("crimson")
  if (c.includes("purple") || c.includes("violet")) return pick("purple")
  if (c.includes("orange")) return pick("orange")
  if (c.includes("teal")) return pick("teal")

  if (sectionAccent && sectionAccent.trim().startsWith("#")) return sectionAccent.trim()

  const cat = (categoryOrType || "").toLowerCase()
  if (cat.includes("machine learning") || cat.includes("deep learning") || cat.includes("ai")) return pick("indigo")
  if (cat.includes("data") || cat.includes("analytics")) return pick("emerald")
  if (cat.includes("web") || cat.includes("tool") || cat.includes("software")) return pick("cyan")
  if (cat.includes("python") || cat.includes("algo") || cat.includes("math")) return pick("amber")
  if (cat.includes("paper") || cat.includes("research")) return pick("indigo")
  if (cat.includes("book")) return pick("rose")
  if (cat.includes("hack")) return pick("cyan")
  if (cat.includes("award") || cat.includes("laurel")) return pick("amber")

  const order: (keyof typeof PRESS_INK)[] = ["indigo", "emerald", "amber", "cyan", "rose", "crimson"]
  return pick(order[fallbackIndex % order.length])
}

/**
 * Watches `html.dark` so `auto` stock flips cleanly between archival Paper
 * (light mode) and mirrored Crimson Plate (dark mode).
 */
export function useEffectiveStock(
  preference: StockPreference,
  overrideDarkMode?: boolean,
): TicketVariant {
  const [isDark, setIsDark] = React.useState(false)

  React.useEffect(() => {
    if (overrideDarkMode !== undefined || typeof document === "undefined") return
    const root = document.documentElement
    const update = () => setIsDark(root.classList.contains("dark"))
    update()
    const mo = new MutationObserver(update)
    mo.observe(root, { attributes: true, attributeFilter: ["class"] })
    return () => mo.disconnect()
  }, [overrideDarkMode])

  if (preference === "paper" || preference === "crimson") return preference
  const dark = overrideDarkMode !== undefined ? overrideDarkMode : isDark
  return dark ? "crimson" : "paper"
}

export function StockSwitch({
  value,
  onChange,
  className = "",
}: {
  value: StockPreference
  onChange: (next: StockPreference) => void
  className?: string
}) {
  const opts: { id: StockPreference; label: string; dot: string }[] = [
    { id: "auto", label: "AUTO", dot: "bg-gradient-to-tr from-[#161412] from-50% to-[#d9241c] to-50%" },
    { id: "paper", label: "PAPER", dot: "bg-[#ece9e3] border border-[#161412]" },
    { id: "crimson", label: "CRIMSON", dot: "bg-[#110d0d] border border-[#d9241c]" },
  ]

  return (
    <div
      role="group"
      aria-label="Ticket plate stock"
      className={`inline-flex items-center p-0.5 rounded-none border border-[#161412]/30 dark:border-[#d9241c]/45 bg-[#ece9e3]/90 dark:bg-[#140e0e]/90 shadow-[2px_2px_0_rgba(22,20,18,0.18)] dark:shadow-[2px_2px_0_rgba(217,36,28,0.3)] ${className}`}
    >
      {opts.map((opt) => {
        const active = value === opt.id
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            className={`px-2.5 py-1 text-[10px] font-mono font-black uppercase tracking-[0.14em] flex items-center gap-1.5 transition-all cursor-pointer ${
              active
                ? "bg-[#161412] text-[#ece9e3] dark:bg-[#d9241c] dark:text-[#f5f1ea]"
                : "text-[#161412]/70 dark:text-[#f1eee8]/65 hover:text-[#161412] dark:hover:text-[#f1eee8]"
            }`}
          >
            <span className={`w-2 h-2 rounded-full shrink-0 ${opt.dot}`} aria-hidden="true" />
            <span>{opt.label}</span>
          </button>
        )
      })}
    </div>
  )
}

/** Deterministic SVG barcode — bars sweep into accent ink while active. */
export function TicketBarcode({
  code,
  width = 124,
  height = 14,
  accent = "#d9241c",
  active = false,
  className = "",
}: {
  code: string
  width?: number
  height?: number
  accent?: string
  active?: boolean
  className?: string
}) {
  const bars = React.useMemo(() => barcode(code || "STUB-00", width), [code, width])
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={`block ${className}`}
      style={{ width: "100%", height }}
    >
      {bars.map((b, i) => (
        <rect
          key={i}
          x={b.x}
          y={0}
          width={b.w}
          height={height}
          fill={active ? accent : "currentColor"}
          style={{
            transition: `fill 220ms ease ${i * 10}ms`,
            opacity: active ? 1 : 0.88,
          }}
        />
      ))}
    </svg>
  )
}

const SPLAT_CSS =
  "@keyframes tp-splat{0%{transform:scale(.15);opacity:0}40%{opacity:1}100%{transform:scale(1);opacity:1}}" +
  ".tp-splat{transform-box:fill-box;transform-origin:center;animation:tp-splat 520ms cubic-bezier(.2,1.45,.35,1) both}" +
  "@media (prefers-reduced-motion: reduce){.tp-splat{animation:none}}"

export interface TicketFrameCardProps {
  children: React.ReactNode
  variant: TicketVariant
  seedKey: string
  accent?: string
  /** Concave corner punch radius in px. */
  cornerRadius?: number
  /** Show procedural engraving / ornament plate behind content. */
  showPlate?: boolean
  /** Plate visibility strength (0..1). */
  plateOpacity?: number
  /** Number of organic ink spatters rendered on paper (or subtle on crimson). */
  splats?: number
  /** Increment to animate a fresh ink re-spray. */
  sprayKey?: number
  /** Maximum 3D hover tilt in degrees (0 disables tilt). */
  tilt?: number
  /** Soft fade mask direction over the engraved plate so copy stays crisp. */
  plateMask?: "left" | "edges" | "corners" | "subtle"
  className?: string
  contentClassName?: string
  id?: string
  onHoverChange?: (hovered: boolean) => void
  onClick?: () => void
}

/**
 * Die-cut engraved ticket card shell.
 *
 * Uses pixel-measured ResizeObserver dimensions so concave quarter-round
 * corner notches and the double-line printed frame remain perfectly circular
 * and evenly inset at every responsive breakpoint and card height.
 */
export function TicketFrameCard({
  children,
  variant,
  seedKey,
  accent,
  cornerRadius = 18,
  showPlate = true,
  plateOpacity,
  splats,
  sprayKey = 0,
  tilt = 4,
  plateMask = "left",
  className = "",
  contentClassName = "",
  id,
  onHoverChange,
  onClick,
}: TicketFrameCardProps) {
  const outerRef = React.useRef<HTMLDivElement>(null)
  const plateRef = React.useRef<HTMLCanvasElement>(null)
  const glareRef = React.useRef<HTMLDivElement>(null)

  const [size, setSize] = React.useState<{ w: number; h: number }>({ w: 0, h: 0 })
  const [hovered, setHovered] = React.useState(false)

  const uid = React.useId().replace(/:/g, "")
  const seed = React.useMemo(() => Math.max(1, (hashString(seedKey || "ticket") % 99991) + 1), [seedKey])
  const isCrimson = variant === "crimson"
  // Harmonized with the portfolio canvas: warm ivory stock in Light Mode (#faf8f3)
  // and rich obsidian plate in Dark Mode (#07080d).
  const ground = isCrimson ? "#0e0f15" : "#f6f2ea"
  const ink = isCrimson ? "#f4f0e8" : "#151413"
  const resolvedAccent = accent || (isCrimson ? "#818cf8" : "#4f46e5")
  const splatCount = splats ?? 0

  const marks = React.useMemo(
    () => (splatCount > 0 ? makeSplats(seed + sprayKey * 13, splatCount, variant) : []),
    [seed, sprayKey, splatCount, variant],
  )

  // Observe rendered dimensions for exact circular concave corner geometry.
  React.useEffect(() => {
    const el = outerRef.current
    if (!el) return
    const measure = () => {
      const r = el.getBoundingClientRect()
      const nw = Math.round(r.width)
      const nh = Math.round(r.height)
      setSize((prev) => (Math.abs(prev.w - nw) > 1 || Math.abs(prev.h - nh) > 1 ? { w: nw, h: nh } : prev))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Paint the procedural burin engraving or mirrored ornament plate into an offscreen-scaled canvas.
  React.useEffect(() => {
    if (!showPlate) return
    const canvas = plateRef.current
    if (!canvas) return
    let raf = 0
    const paint = () => {
      raf = 0
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (!w || !h) return
      const ctx = canvas.getContext("2d")
      if (!ctx) return
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      // Paint at native aspect without squashing artwork awkwardly
      const scale = Math.max((w * dpr) / VIEW_W, (h * dpr) / VIEW_H)
      const ox = (w * dpr - VIEW_W * scale) / 2
      const oy = (h * dpr - VIEW_H * scale) / 2
      ctx.fillStyle = ground
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.setTransform(scale, 0, 0, scale, ox, oy)
      const pal = {
        accent: resolvedAccent,
        ink: isCrimson ? resolvedAccent : "#161412",
        ground,
        type: ink,
      }
      if (isCrimson) drawCrimsonPlate(ctx, seed, pal)
      else drawPaperPlate(ctx, seed, pal)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const pat = ctx.createPattern(getPaperGrain(), "repeat")
      if (pat) {
        ctx.globalCompositeOperation = isCrimson ? "screen" : "multiply"
        ctx.globalAlpha = isCrimson ? 0.065 : 0.11
        ctx.fillStyle = pat
        ctx.fillRect(0, 0, w, h)
        ctx.globalCompositeOperation = "source-over"
        ctx.globalAlpha = 1
      }
    }
    const ro = new ResizeObserver(() => {
      if (!raf) raf = requestAnimationFrame(paint)
    })
    ro.observe(canvas)
    paint()
    return () => {
      ro.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [showPlate, isCrimson, seed, ground, ink, resolvedAccent])

  // Smooth CSS transform tilt + specular glare without restarting React renders.
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = outerRef.current
    if (!el || tilt <= 0) return
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const r = el.getBoundingClientRect()
    const nx = clamp01((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1
    const ny = clamp01((e.clientY - r.top) / Math.max(1, r.height)) * 2 - 1
    el.style.transform = `perspective(1400px) rotateX(${(-ny * tilt).toFixed(2)}deg) rotateY(${(nx * tilt).toFixed(2)}deg)`
    if (glareRef.current) {
      glareRef.current.style.opacity = "1"
      glareRef.current.style.background = `radial-gradient(circle at ${(50 + nx * 46).toFixed(1)}% ${(50 + ny * 46).toFixed(1)}%, rgba(255,255,255,${isCrimson ? 0.12 : 0.28}), rgba(255,255,255,0) 52%)`
    }
  }

  const handlePointerEnter = () => {
    setHovered(true)
    onHoverChange?.(true)
  }

  const handlePointerLeave = () => {
    setHovered(false)
    onHoverChange?.(false)
    if (outerRef.current) {
      outerRef.current.style.transform = "perspective(1400px) rotateX(0deg) rotateY(0deg)"
    }
    if (glareRef.current) glareRef.current.style.opacity = "0"
  }

  const effectiveR = size.w && size.h ? Math.min(cornerRadius, Math.floor(Math.min(size.w, size.h) * 0.14)) : cornerRadius
  const outlineD = size.w && size.h ? ticketPath(size.w, size.h, effectiveR, 0) : ""
  const maskUrl = outlineD
    ? `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${size.w}' height='${size.h}' viewBox='0 0 ${size.w} ${size.h}'><path d='${outlineD}'/></svg>`)}")`
    : undefined

  // Choose subtle radial/linear veil over the engraving so card copy stays crisp
  const plateVeilStyle: React.CSSProperties = React.useMemo(() => {
    if (plateMask === "left") {
      return isCrimson
        ? {
            background:
              "linear-gradient(105deg, rgba(14,15,21,0.52) 0%, rgba(14,15,21,0.84) 48%, rgba(14,15,21,0.92) 100%)",
          }
        : {
            background:
              "linear-gradient(105deg, rgba(246,242,234,0.34) 0%, rgba(246,242,234,0.86) 44%, rgba(246,242,234,0.95) 100%)",
          }
    }
    if (plateMask === "edges") {
      return isCrimson
        ? {
            background:
              "radial-gradient(ellipse 84% 78% at 50% 50%, rgba(14,15,21,0.92) 0%, rgba(14,15,21,0.74) 62%, rgba(14,15,21,0.36) 100%)",
          }
        : {
            background:
              "radial-gradient(ellipse 86% 80% at 50% 50%, rgba(246,242,234,0.93) 0%, rgba(246,242,234,0.78) 64%, rgba(246,242,234,0.34) 100%)",
          }
    }
    if (plateMask === "corners") {
      return isCrimson
        ? {
            background:
              "radial-gradient(circle at 50% 50%, rgba(14,15,21,0.93) 25%, rgba(14,15,21,0.68) 72%, rgba(14,15,21,0.38) 100%)",
          }
        : {
            background:
              "radial-gradient(circle at 50% 50%, rgba(246,242,234,0.94) 25%, rgba(246,242,234,0.72) 72%, rgba(246,242,234,0.38) 100%)",
          }
    }
    return isCrimson
      ? { background: "rgba(14,15,21,0.8)" }
      : { background: "rgba(246,242,234,0.82)" }
  }, [plateMask, isCrimson])

  const defaultPlateOpacity = isCrimson ? 0.56 : 0.42
  const frameStroke = isCrimson ? resolvedAccent : "#151413"

  return (
    <div
      id={id}
      ref={outerRef}
      onClick={onClick}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative transition-[transform,filter] duration-300 ease-out will-change-transform ${className}`}
      style={{
        filter: hovered
          ? isCrimson
            ? `drop-shadow(0 18px 28px rgba(0,0,0,0.62)) drop-shadow(0 2px 8px ${hexToRgba(resolvedAccent, 0.22)})`
            : "drop-shadow(0 16px 22px rgba(21,20,19,0.18)) drop-shadow(0 2px 4px rgba(21,20,19,0.1))"
          : isCrimson
            ? "drop-shadow(0 12px 20px rgba(0,0,0,0.52))"
            : "drop-shadow(0 10px 18px rgba(21,20,19,0.12))",
      }}
    >
      <style>{SPLAT_CSS}</style>
      <div
        className="relative h-full w-full overflow-hidden"
        style={{
          backgroundColor: ground,
          color: ink,
          WebkitMaskImage: maskUrl,
          maskImage: maskUrl,
          WebkitMaskSize: "100% 100%",
          maskSize: "100% 100%",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          borderRadius: maskUrl ? 0 : `${effectiveR}px`,
        }}
      >
        {/* Procedural Engraved / Mirrored Ornament Plate */}
        {showPlate && (
          <canvas
            ref={plateRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full block"
            style={{
              opacity: plateOpacity ?? defaultPlateOpacity,
              transform: hovered ? "scale(1.03)" : "scale(1)",
              transition: "transform 450ms ease, opacity 350ms ease",
            }}
          />
        )}

        {/* Legibility Veil keeping typography razor-sharp over the engraving */}
        {showPlate && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={plateVeilStyle} />
        )}

        {/* Optional Organic Ink Spatters */}
        {marks.length > 0 && (
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            preserveAspectRatio="xMinYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full"
            style={{
              opacity: isCrimson ? 0.14 : 0.22,
              mixBlendMode: isCrimson ? "screen" : "multiply",
            }}
          >
            <defs>
              <filter id={`tp-r-${uid}`} x="-10%" y="-10%" width="120%" height="120%">
                <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed={seed % 97} />
                <feDisplacementMap in="SourceGraphic" scale="4" />
              </filter>
            </defs>
            <g filter={`url(#tp-r-${uid})`} fill={resolvedAccent}>
              {marks.map((m, i) => (
                <path
                  key={`${seed}-${sprayKey}-${i}`}
                  className="tp-splat"
                  d={m.body}
                  style={{ animationDelay: `${i * 55}ms` }}
                />
              ))}
            </g>
          </svg>
        )}

        {/* Specular pointer glare */}
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: 0,
            mixBlendMode: isCrimson ? "soft-light" : "overlay",
          }}
        />

        {/* Card Content */}
        <div className={`relative z-10 h-full ${contentClassName}`}>{children}</div>
      </div>

      {/* Exact Parallel Double-Line Printed Frame */}
      {size.w > 0 && size.h > 0 && (
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${size.w} ${size.h}`}
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible z-20"
        >
          {isCrimson ? (
            <>
              <path
                d={ticketPath(size.w, size.h, effectiveR, 5)}
                fill="none"
                stroke={frameStroke}
                strokeWidth={2.2}
                strokeOpacity={hovered ? 1 : 0.88}
              />
              <path
                d={ticketPath(size.w, size.h, effectiveR, 10)}
                fill="none"
                stroke={frameStroke}
                strokeWidth={0.75}
                strokeOpacity={hovered ? 0.85 : 0.58}
              />
            </>
          ) : (
            <>
              <path
                d={ticketPath(size.w, size.h, effectiveR, 5)}
                fill="none"
                stroke={frameStroke}
                strokeWidth={1.3}
                strokeOpacity={hovered ? 1 : 0.9}
              />
              <path
                d={ticketPath(size.w, size.h, effectiveR, 9)}
                fill="none"
                stroke={frameStroke}
                strokeWidth={0.55}
                strokeOpacity={hovered ? 0.78 : 0.52}
              />
            </>
          )}
        </svg>
      )}
    </div>
  )
}
