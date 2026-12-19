"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ticketPath } from "@/components/ui/engraved-ticket";
import { TicketBarcode } from "@/components/ui/ticket-plate";

/**
 * MatchboxCarousel (All-Visible · Click-to-Open · Ticket × Doodle Edition):
 * - Shows ALL matchboxes simultaneously on both Laptop (horizontal collection
 *   row) AND Mobile (2×2 grid when closed, expanded hero + compact bottom row
 *   when open) — zero outer bento box, zero clipped boxes!
 * - Starts CLOSED by default (`defaultOpen={false}`). The active box playfully
 *   peeks its drawer open a crack to invite clicks.
 * - Clicking a box opens its recessed kraft drawer and dynamically resizes &
 *   repositions the remaining boxes around it so everything stays balanced and
 *   completely visible in-frame.
 * - Inactive boxes carry subtle depth-of-field blur; the closed drawer peeks a
 *   frosted mystery blur that dissolves cleanly into sharp focus on open.
 */
export type MatchboxItem = {
  /** Picture inside the tray (optional when `content` is supplied). */
  src?: string;
  alt?: string;
  /** Printed large on the sleeve ticket label. */
  title: string;
  /** Small top eyebrow printed on the sleeve (defaults to `CAP. 01`). */
  eyebrow?: string;
  /** Small line under the title (e.g., discipline, year, or tool count). */
  detail?: string;
  /** Optional icon rendered inside the sleeve crest seal. */
  icon?: React.ReactNode;
  /** Custom JSX rendered inside the recessed sliding tray. */
  content?: React.ReactNode;
  /** Where the open picture links to. */
  href?: string;
  /** Sleeve colour tint. Ink contrast adapts automatically. */
  tint?: string;
};

export type MatchboxCarouselProps = Omit<React.HTMLAttributes<HTMLDivElement>, "children"> & {
  items: MatchboxItem[];
  variant?: "sketchbook" | "classic";
  view?: "flat" | "angle" | "low";
  table?: string;
  ink?: string;
  autoplay?: boolean;
  interval?: number;
  defaultIndex?: number;
  defaultOpen?: boolean;
  onIndexChange?: (index: number) => void;
  showControls?: boolean;
  showDots?: boolean;
  label?: string;
};

const TINTS = ["#c8553d", "#2f5f8a", "#c98b2c", "#2d7a64", "#8b3d5a", "#4e56a6", "#b85c38"];
const EASE = "cubic-bezier(.22,.85,.25,1)";
const TRANSITION_MS = 520;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const mod = (n: number, m: number) => (m <= 0 ? 0 : ((n % m) + m) % m);
const useIso = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;

export default function MatchboxCarousel({
  items,
  view = "angle",
  table,
  ink,
  autoplay = false,
  interval = 6,
  defaultIndex = 0,
  defaultOpen = false,
  onIndexChange,
  showControls = true,
  showDots = true,
  label = "Items",
  className,
  style,
  onKeyDown,
  ...rest
}: MatchboxCarouselProps) {
  const N = items.length;
  const root = React.useRef<HTMLDivElement>(null);
  const scope = "mbx" + React.useId().replace(/[^a-zA-Z0-9]/g, "");

  const [width, setWidth] = React.useState(1180);
  const [calm, setCalm] = React.useState(false);
  const [isDark, setIsDark] = React.useState(false);
  const [index, setIndex] = React.useState(() => mod(defaultIndex, Math.max(1, N)));
  const [isOpen, setIsOpen] = React.useState(defaultOpen);
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const [held, setHeld] = React.useState(false);
  const [seen, setSeen] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);

  const onIndexChangeRef = React.useRef(onIndexChange);
  React.useEffect(() => {
    onIndexChangeRef.current = onIndexChange;
  }, [onIndexChange]);

  // Safely clamp index if items length changes dynamically (e.g. hydration).
  const safeIndex = N > 0 ? mod(index, N) : 0;

  // Track `html.dark`.
  React.useEffect(() => {
    if (typeof document === "undefined") return;
    const html = document.documentElement;
    const read = () => setIsDark(html.classList.contains("dark"));
    read();
    const mo = new MutationObserver(read);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  // Observe container width cleanly.
  useIso(() => {
    const el = root.current;
    if (!el) return;
    const read = () => {
      const w = Math.round(el.offsetWidth);
      if (w > 0) setWidth((prev) => (prev === w ? prev : w));
    };
    read();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  React.useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setCalm(q.matches);
    read();
    q.addEventListener("change", read);
    return () => q.removeEventListener("change", read);
  }, []);

  const isMobile = width < 768;

  // Snap cleanly without diagonal transition when flipping mobile <-> desktop.
  const [snapLayout, setSnapLayout] = React.useState(false);
  const prevMobileRef = React.useRef(isMobile);
  useIso(() => {
    if (prevMobileRef.current !== isMobile) {
      prevMobileRef.current = isMobile;
      setSnapLayout(true);
      const raf = requestAnimationFrame(() => setSnapLayout(false));
      return () => cancelAnimationFrame(raf);
    }
  }, [isMobile]);

  const selectBox = React.useCallback(
    (targetIdx: number, openAfterSelect = true) => {
      if (N === 0) return;
      const target = mod(targetIdx, N);
      if (target === safeIndex) {
        setIsOpen((prev) => !prev);
      } else {
        setIndex(target);
        setIsOpen(openAfterSelect);
        onIndexChangeRef.current?.(target);
      }
    },
    [N, safeIndex],
  );

  const step = React.useCallback(
    (dir: -1 | 1) => {
      if (N < 2) return;
      const target = mod(safeIndex + dir, N);
      setIndex(target);
      onIndexChangeRef.current?.(target);
      // Keep current open/closed intent when stepping with arrows so browsing feels effortless!
    },
    [N, safeIndex],
  );

  // Optional autoplay
  React.useEffect(() => {
    if (!autoplay) return;
    const el = root.current;
    let io: IntersectionObserver | undefined;
    if (el && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        ([e]) => setSeen(e.isIntersecting && e.intersectionRatio > 0.25),
        { threshold: [0, 0.25, 0.5] },
      );
      io.observe(el);
    } else setSeen(true);
    const vis = () => setHidden(document.visibilityState === "hidden");
    vis();
    document.addEventListener("visibilitychange", vis);
    return () => {
      io?.disconnect();
      document.removeEventListener("visibilitychange", vis);
    };
  }, [autoplay]);

  React.useEffect(() => {
    if (!autoplay || held || !seen || hidden || N < 2 || isOpen) return;
    const t = setTimeout(() => step(1), clamp(interval, 2.5, 20) * 1000);
    return () => clearTimeout(t);
  }, [autoplay, interval, held, seen, hidden, N, isOpen, step]);

  if (N === 0) return null;

  const current = items[safeIndex];
  const activeTint = current?.tint || TINTS[safeIndex % TINTS.length];
  const resolvedInk = ink ?? (isDark ? "#f5f2eb" : "#1c1917");
  const resolvedTable = table ?? "transparent";
  const tilt = view === "flat" ? 0 : view === "low" ? 26 : 16;

  // Compute exact pixel rects for every box so ALL N boxes stay 100% visible!
  const geom = computeLayout({ W: width, N, activeIdx: safeIndex, isOpen, isMobile });
  const trans = calm || snapLayout ? "none" : `all ${TRANSITION_MS}ms ${EASE}`;

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      className={[scope, className].filter(Boolean).join(" ")}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          step(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          step(1);
        } else if (e.key === "Enter" || e.key === " ") {
          const target = e.target as HTMLElement | null;
          if (target?.closest("button, a")) return;
          e.preventDefault();
          setIsOpen((p) => !p);
        }
      }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") {
          setHeld(false);
          setHoveredIdx(null);
        }
      }}
      onFocus={() => setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setHeld(false)}
      style={{
        position: "relative",
        width: "100%",
        background: resolvedTable,
        userSelect: "none",
        fontFamily: "inherit",
        ...style,
      }}
      {...rest}
    >
      <style>{css(scope, isDark, activeTint)}</style>

      {/* Open-air stage (no outer bento box!) */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: geom.stageH,
          transition: trans,
        }}
      >
        {/* Subtle handwritten floating doodle callout right above the active box */}
        {!isMobile && (
          <div
            aria-hidden="true"
            className="pointer-events-none select-none hidden md:flex flex-col items-center mbx-cta-bob"
            style={{
              position: "absolute",
              left: geom.calloutX,
              top: Math.max(2, geom.calloutY),
              transform: "translateX(-50%)",
              zIndex: 20,
              transition: trans,
            }}
          >
            <span
              className="text-sm font-bold tracking-wide -rotate-2 whitespace-nowrap"
              style={{
                fontFamily: "'Patrick Hand', cursive",
                color: isDark ? shade(activeTint, 0.36) : shade(activeTint, -0.36),
              }}
            >
              {isOpen ? "tap sleeve to close" : "click to slide open ✦"}
            </span>
            <svg viewBox="0 0 88 20" className="w-20 h-4 -mt-0.5 overflow-visible" fill="none">
              <path
                d={isOpen ? "M 76 6 Q 44 16 14 8" : "M 10 6 Q 44 16 74 8"}
                stroke={activeTint}
                strokeWidth="2"
                strokeDasharray="3.5 3.5"
                strokeLinecap="round"
                opacity="0.88"
              />
              <path
                d={isOpen ? "M 20 3 L 12 8 L 19 14" : "M 68 3 L 76 8 L 69 14"}
                stroke={activeTint}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.92"
              />
            </svg>
          </div>
        )}

        {/* Mobile tiny cue when closed */}
        {isMobile && !isOpen && (
          <div
            aria-hidden="true"
            className="pointer-events-none select-none flex justify-center mbx-cta-bob"
            style={{
              position: "absolute",
              top: 2,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 20,
            }}
          >
            <span
              className="text-xs font-bold whitespace-nowrap px-2.5 py-0.5 rounded-full backdrop-blur-md"
              style={{
                fontFamily: "'Patrick Hand', cursive",
                color: isDark ? shade(activeTint, 0.36) : shade(activeTint, -0.36),
                backgroundColor: isDark ? "rgba(18,20,30,0.68)" : "rgba(255,253,246,0.86)",
                border: `1px dashed ${hexToRgba(activeTint, 0.6)}`,
              }}
            >
              tap any box to slide open ✦
            </span>
          </div>
        )}

        {/* Render ALL N matchboxes simultaneously! */}
        {items.map((it, i) => {
          const rect = geom.rects[i];
          const active = i === safeIndex;
          const expanded = active && isOpen;
          const hovered = hoveredIdx === i;
          const tint = it.tint || TINTS[i % TINTS.length];
          const shouldTease = active && !isOpen && !calm && !hovered;

          // All boxes stay crisp & sharp (no blur effect).
          const opacity = expanded ? 1 : active ? 1 : hovered ? 1 : isOpen ? 0.88 : 0.96;
          const isMini = rect.w < 170;

          // Striker height scales gracefully with box size
          const strikerH = isMini ? 9 : expanded ? 14 : 12;

          return (
            <div
              key={`${i}-${it.title}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${N}: ${it.title}${expanded ? " (open)" : " (closed)"}`}
              onClick={() => selectBox(i, true)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHoveredIdx(i)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setHoveredIdx((p) => (p === i ? null : p))}
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: rect.sleeveW + (expanded && !isMobile ? rect.drawerW + geom.drawerGap : 0),
                height: rect.sleeveH + (expanded && isMobile ? rect.drawerH + geom.drawerGap : 0),
                transform: `translate3d(${rect.x}px, ${rect.y}px, 0) scale(${hovered && !expanded ? 1.025 : 1})`,
                transition: trans,
                transformOrigin: "center center",
                cursor: "pointer",
                zIndex: expanded ? 15 : active ? 10 : hovered ? 8 : 3,
                opacity,
                willChange: "transform, width, height, opacity",
              }}
            >
              {/* Soft grounded ambient shadow */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: "6px -4px -10px -4px",
                  borderRadius: 12,
                  background: isDark
                    ? `radial-gradient(ellipse at 50% 60%, rgba(0,0,0,0.72) 0%, ${hexToRgba(tint, active ? 0.28 : 0.1)} 56%, transparent 80%)`
                    : "radial-gradient(ellipse at 50% 60%, rgba(28,22,16,0.3) 0%, rgba(28,22,16,0.1) 58%, transparent 82%)",
                  filter: "blur(10px)",
                  pointerEvents: "none",
                }}
              />

              {/* ── SLIDING DRAWER TRAY (peeks behind sleeve when closed, slides wide open on click!) ── */}
              <DrawerTray
                w={rect.drawerW}
                h={rect.drawerH}
                sleeveW={rect.sleeveW}
                sleeveH={rect.sleeveH}
                drawerGap={geom.drawerGap}
                expanded={expanded}
                isMobile={isMobile}
                isMini={isMini}
                tease={shouldTease}
                hoveredClosed={hovered && active && !isOpen}
                it={it}
                tint={tint}
                isDark={isDark}
                trans={trans}
                strikerH={strikerH}
              />

              {/* ── 3D MATCHBOX SLEEVE WITH DIE-CUT TICKET LABEL ── */}
              <MatchboxSleeve
                w={rect.sleeveW}
                h={rect.sleeveH}
                strikerH={strikerH}
                tilt={tilt}
                it={it}
                n={i + 1}
                tint={tint}
                isDark={isDark}
                active={active}
                expanded={expanded}
                hovered={hovered}
                isMini={isMini}
                trans={trans}
              />
            </div>
          );
        })}
      </div>

      {/* Frosted glass open-air control rail */}
      {showControls && N > 1 ? (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            marginTop: 12,
            color: resolvedInk,
          }}
        >
          <button type="button" className="mbx-btn" aria-label="Previous" onClick={() => step(-1)}>
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            className="font-mono"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "6px 14px",
              borderRadius: 999,
              border: isDark ? "1.5px solid rgba(255,255,255,0.28)" : "1.5px solid #141210",
              background: isDark ? "rgba(18,20,30,0.74)" : "rgba(255,253,246,0.86)",
              boxShadow: isDark
                ? `2.5px 2.5px 0 ${hexToRgba(activeTint, 0.65)}`
                : "2.5px 2.5px 0 #141210",
              backdropFilter: "blur(12px)",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                fontSize: 11,
                fontWeight: 900,
                fontVariantNumeric: "tabular-nums",
                letterSpacing: "0.08em",
                whiteSpace: "nowrap",
              }}
            >
              {String(safeIndex + 1).padStart(2, "0")}{" "}
              <span style={{ opacity: 0.4 }}>/ {String(N).padStart(2, "0")}</span>
            </span>

            {showDots && (
              <div className="flex items-center gap-1.5" role="tablist" aria-label={`Choose ${label}`}>
                {items.map((it, i) => {
                  const dotActive = i === safeIndex;
                  const dotTint = it.tint || TINTS[i % TINTS.length];
                  return (
                    <button
                      key={i}
                      type="button"
                      role="tab"
                      aria-selected={dotActive}
                      aria-label={it.title}
                      title={it.title}
                      onClick={() => selectBox(i, isOpen)}
                      className="cursor-pointer transition-all duration-200 rounded-full"
                      style={{
                        width: dotActive ? 22 : 8,
                        height: 8,
                        border: isDark
                          ? dotActive
                            ? "1.5px solid #fff"
                            : "1px solid rgba(255,255,255,0.35)"
                          : dotActive
                            ? "1.5px solid #141210"
                            : "1px solid rgba(20,18,16,0.35)",
                        backgroundColor: dotActive ? dotTint : "transparent",
                      }}
                    />
                  );
                })}
              </div>
            )}

            <button
              type="button"
              onClick={() => setIsOpen((p) => !p)}
              className="cursor-pointer text-[10px] font-black uppercase tracking-[0.12em] pl-2 ml-0.5 border-l transition-opacity hover:opacity-100"
              style={{
                borderColor: isDark ? "rgba(255,255,255,0.22)" : "rgba(20,18,16,0.22)",
                color: isDark ? shade(activeTint, 0.3) : shade(activeTint, -0.36),
              }}
            >
              {isOpen ? "Close" : "Open"}
            </button>
          </div>

          <button type="button" className="mbx-btn" aria-label="Next" onClick={() => step(1)}>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      ) : null}

      <div className="mbx-sr" aria-live="polite">
        {current ? `${current.title}, ${safeIndex + 1} of ${N}, ${isOpen ? "open" : "closed"}` : ""}
      </div>
    </div>
  );
}

type Rect = {
  x: number;
  y: number;
  w: number;
  sleeveW: number;
  sleeveH: number;
  drawerW: number;
  drawerH: number;
};

/**
 * Exact responsive geometry keeping ALL N boxes completely visible inside `W`:
 * - Desktop (`>= 768px`): Single horizontal row. When closed, active box is
 *   larger & sharp while neighbours sit crisply side-by-side. When open, the
 *   active box expands into [sleeve + drawer] and the remaining boxes smoothly
 *   resize to fit beside it with zero overlap or clipping.
 * - Mobile (`< 768px`): 2×2 grid when closed. When open, the active box expands
 *   full-width at the top (sleeve + downward drawer), while all remaining boxes
 *   tuck neatly into a compact row right underneath!
 */
function computeLayout({
  W,
  N,
  activeIdx,
  isOpen,
  isMobile,
}: {
  W: number;
  N: number;
  activeIdx: number;
  isOpen: boolean;
  isMobile: boolean;
}) {
  if (isMobile) {
    const pad = 6;
    const innerW = Math.max(240, W - pad * 2);

    if (!isOpen) {
      const cols = 2;
      const gap = 12;
      const bw = Math.floor((innerW - gap * (cols - 1)) / cols);
      const bh = clamp(Math.round(bw * 0.74), 118, 148);
      const rows = Math.ceil(N / cols);
      const topPad = 36;
      const rects: Rect[] = itemsIndexArray(N).map((i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        return {
          x: pad + col * (bw + gap),
          y: topPad + row * (bh + gap + 8),
          w: bw,
          sleeveW: bw,
          sleeveH: bh,
          drawerW: bw,
          drawerH: bh,
        };
      });
      return {
        rects,
        stageH: topPad + rows * (bh + gap + 8) + 8,
        drawerGap: 8,
        calloutX: W / 2,
        calloutY: 4,
      };
    }

    // Mobile OPEN: Active hero [sleeve + downward drawer] on top, all other boxes tucked cleanly below!
    const topPad = 8;
    const drawerGap = 8;
    const heroW = innerW;
    const heroSleeveH = 126;
    const heroDrawerH = 232;
    const otherCount = Math.max(1, N - 1);
    const miniGap = 8;
    const miniW = Math.floor((innerW - miniGap * (otherCount - 1)) / otherCount);
    const miniH = clamp(Math.round(miniW * 0.76), 78, 102);
    const miniY = topPad + heroSleeveH + drawerGap + heroDrawerH + 22;

    let otherSlot = 0;
    const rects: Rect[] = itemsIndexArray(N).map((i) => {
      if (i === activeIdx) {
        return {
          x: pad,
          y: topPad,
          w: heroW,
          sleeveW: heroW,
          sleeveH: heroSleeveH,
          drawerW: heroW,
          drawerH: heroDrawerH,
        };
      }
      const x = pad + otherSlot * (miniW + miniGap);
      otherSlot += 1;
      return {
        x,
        y: miniY,
        w: miniW,
        sleeveW: miniW,
        sleeveH: miniH,
        drawerW: miniW,
        drawerH: miniH,
      };
    });

    return {
      rects,
      stageH: miniY + miniH + 16,
      drawerGap,
      calloutX: W / 2,
      calloutY: 0,
    };
  }

  // DESKTOP (>= 768px): ALL N boxes in ONE balanced horizontal row!
  const pad = W < 1024 ? 10 : 18;
  const topPad = 56;
  const gap = W < 1024 ? 10 : 16;
  const drawerGap = 10;
  const innerW = Math.max(600, W - pad * 2);

  if (!isOpen) {
    const activeWeight = 1.24;
    const unit = clamp((innerW - gap * (N - 1)) / (activeWeight + (N - 1)), 130, 260);
    const activeW = Math.round(unit * activeWeight);
    const activeH = clamp(Math.round(activeW * 0.72), 160, 218);
    const inactW = Math.round(unit);
    const inactH = clamp(Math.round(inactW * 0.72), 130, 178);
    const totalW = activeW + (N - 1) * inactW + (N - 1) * gap;
    let curX = Math.round((W - totalW) / 2);
    let calloutX = W / 2;
    let calloutY = 8;

    const rects: Rect[] = itemsIndexArray(N).map((i) => {
      const isAct = i === activeIdx;
      const bw = isAct ? activeW : inactW;
      const bh = isAct ? activeH : inactH;
      const y = topPad + Math.round((activeH - bh) / 2);
      const r: Rect = { x: curX, y, w: bw, sleeveW: bw, sleeveH: bh, drawerW: bw, drawerH: bh };
      if (isAct) {
        calloutX = curX + bw / 2;
        calloutY = Math.max(4, y - 48);
      }
      curX += bw + gap;
      return r;
    });

    return {
      rects,
      stageH: topPad + activeH + 28,
      drawerGap,
      calloutX,
      calloutY,
    };
  }

  // Desktop OPEN: Active [sleeve + open drawer] expands smoothly, remaining boxes tuck beside it!
  const openSleeveW = clamp(Math.round(innerW * 0.225), 186, 286);
  const openDrawerW = clamp(Math.round(innerW * 0.245), 210, 316);
  const openPairW = openSleeveW + drawerGap + openDrawerW;
  const openH = clamp(Math.round(openSleeveW * 0.8), 218, 240);
  const otherCount = Math.max(1, N - 1);
  const availOthers = Math.max(200, innerW - openPairW - gap * (N - 1));
  const inactW = clamp(Math.floor(availOthers / otherCount), 108, 200);
  const inactH = clamp(Math.round(inactW * 0.74), 92, 152);
  const totalW = openPairW + otherCount * inactW + (N - 1) * gap;

  let curX = Math.round((W - totalW) / 2);
  let calloutX = W / 2;
  let calloutY = 8;

  const rects: Rect[] = itemsIndexArray(N).map((i) => {
    const isAct = i === activeIdx;
    if (isAct) {
      const y = topPad;
      calloutX = curX + openPairW / 2;
      calloutY = Math.max(4, y - 48);
      const r: Rect = {
        x: curX,
        y,
        w: openPairW,
        sleeveW: openSleeveW,
        sleeveH: openH,
        drawerW: openDrawerW,
        drawerH: openH,
      };
      curX += openPairW + gap;
      return r;
    }
    const y = topPad + Math.round((openH - inactH) / 2);
    const r: Rect = {
      x: curX,
      y,
      w: inactW,
      sleeveW: inactW,
      sleeveH: inactH,
      drawerW: inactW,
      drawerH: inactH,
    };
    curX += inactW + gap;
    return r;
  });

  return {
    rects,
    stageH: topPad + openH + 28,
    drawerGap,
    calloutX,
    calloutY,
  };
}

function itemsIndexArray(n: number) {
  return Array.from({ length: n }, (_, i) => i);
}

/** Tactile 3D Matchbox Sleeve with Die-Cut Engraved Ticket Label + Washi Tape + Striker Strip. */
function MatchboxSleeve({
  w,
  h,
  strikerH,
  it,
  n,
  tint,
  isDark,
  active,
  expanded,
  hovered,
  isMini,
  trans,
}: {
  w: number;
  h: number;
  strikerH: number;
  tilt: number;
  it: MatchboxItem;
  n: number;
  tint: string;
  isDark: boolean;
  active: boolean;
  expanded: boolean;
  hovered: boolean;
  isMini: boolean;
  trans: string;
}) {
  const rim = isMini ? 5 : clamp(Math.round(Math.min(w, h) * 0.058), 7, 11);
  const labelW = Math.max(44, Math.round(w - rim * 2));
  const labelH = Math.max(44, Math.round(h - rim * 2));
  const cornerR = isMini ? 6 : clamp(Math.round(Math.min(w, h) * 0.068), 8, 13);

  const small = isMini ? 7.5 : clamp(Math.min(w, h) * 0.052, 8.5, 10.5);
  const titleSize = isMini
    ? clamp(w * 0.088, 9.5, 12.5)
    : clamp(Math.min(w, h) * (it.title.length > 22 ? 0.105 : it.title.length > 14 ? 0.118 : 0.132), 13, 21);

  const side = shade(tint, -0.26);
  const sideDark = shade(tint, -0.4);
  const labelBg = isDark ? "#131420" : "#fbf7ef";
  const labelInk = isDark ? "#f7f3eb" : "#141210";
  const outerBorder = isDark ? shade(tint, -0.04) : "#141210";
  const frameStroke = isDark ? tint : "#141210";
  const barcodeCode = `CAP-${String(n).padStart(2, "0")}-${it.title}`;

  const outerPath = ticketPath(labelW, labelH, cornerR, 0.75);
  const stitchPath = ticketPath(labelW, labelH, cornerR, isMini ? 3.5 : 5);
  const maskSvg = ticketPath(labelW, labelH, cornerR, 0);
  const maskUrl = `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='${labelW}' height='${labelH}' viewBox='0 0 ${labelW} ${labelH}'><path d='${maskSvg}'/></svg>`,
  )}")`;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: w,
        height: h,
        transition: trans,
        zIndex: 4,
      }}
    >
      {/* Front 3D tactile bevel + sandpaper striker strip */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 1,
          right: 1,
          top: h - 3,
          height: strikerH,
          borderBottomLeftRadius: 5,
          borderBottomRightRadius: 5,
          background: `linear-gradient(180deg, ${side} 0%, ${sideDark} 100%)`,
          boxShadow: `0 0 0 1px ${outerBorder}`,
          transition: trans,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "5%",
            right: "5%",
            top: "24%",
            bottom: "24%",
            borderRadius: 2,
            backgroundColor: "#3a2920",
            backgroundImage:
              "radial-gradient(rgba(255,235,210,0.28) 0.7px, transparent 0.9px), radial-gradient(rgba(0,0,0,0.5) 0.7px, transparent 0.9px)",
            backgroundSize: "3px 3px, 4px 4px",
            boxShadow: "inset 0 1px 1.5px rgba(0,0,0,0.55)",
          }}
        />
      </div>

      {/* Main sleeve face */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          background: `linear-gradient(150deg, ${shade(tint, 0.14)} 0%, ${tint} 48%, ${shade(tint, -0.14)} 100%)`,
          borderRadius: isMini ? 5 : 7,
          padding: rim,
          boxSizing: "border-box",
          boxShadow: `inset 0 1px 0 rgba(255,255,255,0.34), inset 0 -1px 0 rgba(0,0,0,0.18), 0 0 0 1.5px ${outerBorder}`,
          transition: trans,
        }}
      >
        {/* Tilted striped washi tape sticker on the active sleeve */}
        {active && !isMini && (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: -6,
              right: 16,
              width: 48,
              height: 12,
              borderRadius: 2,
              border: isDark ? "1px dashed rgba(255,255,255,0.55)" : "1px dashed rgba(20,18,16,0.55)",
              background: `repeating-linear-gradient(-45deg, ${hexToRgba(tint, 0.76)}, ${hexToRgba(tint, 0.76)} 4px, ${hexToRgba(isDark ? "#ffffff" : "#fffdf6", 0.45)} 4px, ${hexToRgba(isDark ? "#ffffff" : "#fffdf6", 0.45)} 8px)`,
              transform: "rotate(3deg)",
              boxShadow: "1.5px 1.5px 0 rgba(0,0,0,0.22)",
              zIndex: 8,
              pointerEvents: "none",
            }}
          />
        )}

        {/* Die-Cut Concave-Corner Engraved Ticket Label */}
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              backgroundColor: labelBg,
              backgroundImage: isDark
                ? `repeating-linear-gradient(-45deg, ${hexToRgba(tint, 0.055)} 0px, ${hexToRgba(tint, 0.055)} 1px, transparent 1px, transparent 7px)`
                : "repeating-linear-gradient(-45deg, rgba(20,18,16,0.032) 0px, rgba(20,18,16,0.032) 1px, transparent 1px, transparent 7px)",
              color: labelInk,
              WebkitMaskImage: maskUrl,
              maskImage: maskUrl,
              WebkitMaskSize: "100% 100%",
              maskSize: "100% 100%",
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              padding: isMini ? "7px 8px" : "10px 12px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              overflow: "hidden",
            }}
          >
            {/* Top Rail */}
            <div className="font-mono flex items-center justify-between gap-1.5 relative z-10">
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  padding: isMini ? "1px 5px" : "2px 7px",
                  borderRadius: 999,
                  border: `1.5px solid ${isDark ? "rgba(255,255,255,0.58)" : "#141210"}`,
                  backgroundColor: hexToRgba(tint, isDark ? 0.2 : 0.14),
                  color: isDark ? "#ffffff" : "#141210",
                  boxShadow: isMini ? "none" : isDark ? `1.5px 1.5px 0 ${tint}` : "1.5px 1.5px 0 #141210",
                  fontSize: small,
                  fontWeight: 900,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                }}
              >
                <span style={{ width: 5, height: 5, borderRadius: "50%", backgroundColor: tint }} />
                <span>{it.eyebrow || `No.${String(n).padStart(2, "0")}`}</span>
              </span>

              {!isMini && (
                <span
                  style={{
                    width: clamp(Math.min(w, h) * 0.16, 22, 32),
                    height: clamp(Math.min(w, h) * 0.16, 22, 32),
                    borderRadius: 8,
                    border: `1.5px solid ${isDark ? "rgba(255,255,255,0.55)" : "#141210"}`,
                    backgroundColor: hexToRgba(tint, isDark ? 0.22 : 0.14),
                    color: isDark ? shade(tint, 0.45) : shade(tint, -0.3),
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0,
                    transform: "rotate(-3deg)",
                  }}
                >
                  {it.icon ?? it.title.slice(0, 1)}
                </span>
              )}
            </div>

            {/* Bold Title + Squiggly Swoosh */}
            <div className="relative z-10 my-auto py-0.5">
              <div
                style={{
                  fontSize: titleSize,
                  lineHeight: 1.06,
                  letterSpacing: "-0.025em",
                  fontWeight: 900,
                  textTransform: "uppercase",
                  overflow: "hidden",
                  display: "-webkit-box",
                  WebkitLineClamp: isMini ? 2 : 3,
                  WebkitBoxOrient: "vertical",
                }}
              >
                {it.title}
              </div>
              {!isMini && (
                <svg
                  viewBox="0 0 120 9"
                  style={{ width: clamp(w * 0.3, 44, 78), height: 7, marginTop: 3, overflow: "visible" }}
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 2 5 Q 32 1 60 5 Q 92 9 118 3"
                    stroke={tint}
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </div>

            {/* Perforated Footer + Barcode */}
            {!isMini && (
              <div
                className="font-mono flex items-center justify-between gap-2 pt-1.5 relative z-10"
                style={{
                  borderTop: `1.5px dashed ${isDark ? hexToRgba(tint, 0.42) : "rgba(20,18,16,0.25)"}`,
                }}
              >
                <span
                  style={{
                    fontSize: clamp(small * 0.88, 7.5, 9.5),
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    opacity: 0.85,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {active && !expanded ? `${it.detail || ""} · TAP` : it.detail}
                </span>

                <div style={{ width: clamp(w * 0.24, 38, 66), flexShrink: 0, color: labelInk }}>
                  <TicketBarcode
                    code={barcodeCode}
                    width={66}
                    height={9}
                    accent={tint}
                    active={active && (hovered || expanded)}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Crisp Die-Cut SVG Frame */}
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${labelW} ${labelH}`}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none",
              zIndex: 4,
            }}
          >
            <path d={outerPath} fill="none" stroke={frameStroke} strokeWidth={isMini ? 1.2 : 1.5} />
            {!isMini && (
              <path
                d={stitchPath}
                fill="none"
                stroke={isDark ? "#f8fafc" : tint}
                strokeWidth={0.9}
                strokeDasharray="4 4"
                strokeOpacity={isDark ? 0.22 : 0.45}
              />
            )}
          </svg>
        </div>
      </div>
    </div>
  );
}

/** Recessed kraft cardboard drawer that peeks while closed & slides wide open on click! */
function DrawerTray({
  w,
  h,
  sleeveW,
  sleeveH,
  drawerGap,
  expanded,
  isMobile,
  isMini,
  tease,
  hoveredClosed,
  it,
  tint,
  isDark,
  trans,
  strikerH,
}: {
  w: number;
  h: number;
  sleeveW: number;
  sleeveH: number;
  drawerGap: number;
  expanded: boolean;
  isMobile: boolean;
  isMini: boolean;
  tease: boolean;
  hoveredClosed: boolean;
  it: MatchboxItem;
  tint: string;
  isDark: boolean;
  trans: string;
  strikerH: number;
}) {
  const kraft = isDark ? "#2e2824" : "#e7dccb";
  const kraftDark = isDark ? "#1d1917" : "#d3c3aa";
  const inner = isDark ? "#12131d" : "#fffcf6";

  // Position: peeks slightly behind sleeve when closed; glides cleanly beside (desktop) or below (mobile) when open!
  const leftPos = expanded ? (isMobile ? 0 : sleeveW + drawerGap) : isMobile ? 4 : hoveredClosed ? 18 : 6;
  const topPos = expanded ? (isMobile ? sleeveH + drawerGap : 0) : isMobile ? (hoveredClosed ? 14 : 6) : 3;
  const drawerW = expanded ? w : Math.max(40, sleeveW - (isMobile ? 8 : 2));
  const drawerH = expanded ? h : Math.max(40, sleeveH - (isMobile ? 2 : 6));
  const lipColor = isDark ? shade(tint, -0.08) : tint;

  return (
    <div
      className={tease ? (isMobile ? "mbx-peek-y" : "mbx-peek-x") : undefined}
      style={{
        position: "absolute",
        left: leftPos,
        top: topPos,
        width: drawerW,
        height: drawerH,
        borderRadius: 6,
        backgroundColor: inner,
        backgroundImage: isDark
          ? "radial-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)"
          : "radial-gradient(rgba(28,22,16,0.055) 1px, transparent 1px)",
        backgroundSize: "12px 12px",
        border: `2px solid ${kraft}`,
        boxShadow: isDark
          ? `inset 0 0 0 1px ${hexToRgba(tint, 0.36)}, inset 0 6px 14px rgba(0,0,0,0.45), 0 ${strikerH - 2}px 0 ${kraftDark}`
          : `inset 0 0 0 1px rgba(20,18,16,0.14), inset 0 4px 10px rgba(60,42,24,0.12), 0 ${strikerH - 2}px 0 ${kraftDark}`,
        overflow: "hidden",
        boxSizing: "border-box",
        transition: trans,
        zIndex: 2,
        opacity: isMini && !expanded ? 0 : 1,
        ["--mbx-accent-text" as string]: isDark ? shade(tint, 0.25) : shade(tint, -0.36),
      }}
    >
      {/* Accent coloured bottom edge lip */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 3,
          backgroundColor: lipColor,
          zIndex: 5,
        }}
      />

      {/* Ticket corner mount brackets */}
      {expanded && (
        <>
          <span aria-hidden="true" style={{ position: "absolute", top: 5, left: 5, width: 9, height: 9, borderTop: `2px solid ${tint}`, borderLeft: `2px solid ${tint}`, opacity: 0.72, pointerEvents: "none" }} />
          <span aria-hidden="true" style={{ position: "absolute", top: 5, right: 5, width: 9, height: 9, borderTop: `2px solid ${tint}`, borderRight: `2px solid ${tint}`, opacity: 0.72, pointerEvents: "none" }} />
          <span aria-hidden="true" style={{ position: "absolute", bottom: 7, left: 5, width: 9, height: 9, borderBottom: `2px solid ${tint}`, borderLeft: `2px solid ${tint}`, opacity: 0.72, pointerEvents: "none" }} />
          <span aria-hidden="true" style={{ position: "absolute", bottom: 7, right: 5, width: 9, height: 9, borderBottom: `2px solid ${tint}`, borderRight: `2px solid ${tint}`, opacity: 0.72, pointerEvents: "none" }} />
        </>
      )}

      {/* Drawer interior content — crisp & sharp (no blur) */}
      {it.content && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            overflowY: "auto",
            padding: isMobile ? "11px 12px" : "12px 13px",
            boxSizing: "border-box",
            opacity: expanded ? 1 : 0.85,
            transition: "opacity 280ms ease",
          }}
        >
          {it.content}
        </div>
      )}

      {/* Subtle tint veil while peeking closed */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: isDark
            ? `linear-gradient(135deg, ${hexToRgba(tint, 0.08)} 0%, transparent 100%)`
            : `linear-gradient(135deg, ${hexToRgba(tint, 0.06)} 0%, transparent 100%)`,
          opacity: expanded ? 0 : 1,
          transition: "opacity 280ms ease",
        }}
      />
    </div>
  );
}

function shade(hex: string, k: number) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return hex;
  const n = parseInt(m[1], 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) =>
    Math.round(clamp(k >= 0 ? v + (255 - v) * k : v * (1 + k), 0, 255)),
  );
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
}

function hexToRgba(hex: string, alpha: number) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return `rgba(99, 102, 241, ${alpha})`;
  const n = parseInt(m[1], 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const css = (s: string, isDark: boolean, activeTint: string) => `
.${s}{outline:none;-webkit-tap-highlight-color:transparent}
.${s}:focus-visible{box-shadow:0 0 0 2px ${activeTint};border-radius:12px}
.${s} .mbx-btn{
  all:unset;
  box-sizing:border-box;
  width:38px;
  height:38px;
  border-radius:999px;
  border:1.5px solid ${isDark ? "rgba(255,255,255,0.5)" : "#141210"};
  background:${isDark ? "rgba(18,20,30,0.75)" : "rgba(255,253,246,0.9)"};
  backdrop-filter:blur(10px);
  color:currentColor;
  box-shadow:${isDark ? `2.5px 2.5px 0 ${hexToRgba(activeTint, 0.78)}` : "2.5px 2.5px 0 #141210"};
  display:grid;
  place-items:center;
  cursor:pointer;
  transition:transform .16s ease, box-shadow .16s ease, border-color .16s ease;
}
.${s} .mbx-btn:hover{
  transform:translateY(-2px);
  border-color:${activeTint};
  box-shadow:3.5px 3.5px 0 ${activeTint};
}
.${s} .mbx-btn:active{transform:translateY(1px)}
.${s} .mbx-btn:focus-visible{box-shadow:0 0 0 2px ${activeTint}}
.${s} .mbx-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}

/* Playful "trying to slide open" peek animation while closed */
@keyframes mbx-peek-right {
  0%, 100% { transform: translate3d(0px, 0, 0); }
  20% { transform: translate3d(14px, 0, 0); }
  30% { transform: translate3d(8px, 0, 0); }
  42% { transform: translate3d(20px, 0, 0); }
  60% { transform: translate3d(0px, 0, 0); }
  78% { transform: translate3d(7px, 0, 0); }
  88% { transform: translate3d(0px, 0, 0); }
}
@keyframes mbx-peek-down {
  0%, 100% { transform: translate3d(0, 0px, 0); }
  20% { transform: translate3d(0, 10px, 0); }
  30% { transform: translate3d(0, 6px, 0); }
  42% { transform: translate3d(0, 14px, 0); }
  60% { transform: translate3d(0, 0px, 0); }
}
@keyframes mbx-bob {
  0%, 100% { transform: translateX(-50%) translateY(0px); }
  50% { transform: translateX(-50%) translateY(-4px); }
}
.${s} .mbx-peek-x { animation: mbx-peek-right 2.6s cubic-bezier(.34,1.25,.64,1) infinite; }
.${s} .mbx-peek-y { animation: mbx-peek-down 2.6s cubic-bezier(.34,1.25,.64,1) infinite; }
.${s} .mbx-cta-bob { animation: mbx-bob 1.9s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce){
  .${s} .mbx-peek-x, .${s} .mbx-peek-y, .${s} .mbx-cta-bob { animation: none !important; }
  .${s} * { transition-duration: 0s !important; }
}
`;
