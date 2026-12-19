"use client"

import * as React from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { FileText } from "lucide-react"
import { useTheme } from "./ThemeProvider"
import { ThemeToggle } from "./ThemeToggle"
import { usePortfolio } from "@/context/PortfolioContext"
import { SocialPlatformIcon } from "./SocialIcons"
import { resolveVisibleSocialLinks } from "@/lib/socialLinks"
import { DailySpark } from "./DailySpark"
import { buildPhotoFallbackChain, getPhotoFramingStyle } from "@/lib/photoFraming"
import { CoverAffiliationBadge, CoverHeroName } from "./CoverIdentityBlocks"
import { usePhotoPalette } from "@/lib/colorExtractor"
import { CoverSkillPlayground } from "./CoverSkillPlayground"
import { resolveValidResumeUrl } from "@/lib/coverSkills"
import type { PortfolioData } from "@/data/portfolioData"

/**
 * DoodleCrewCover — A high-energy sketchbook cover page for Harsh Aryan.
 * Pure Black & White hand-drawn aesthetic.
 *
 * Features:
 * - Giant dry-brush ink wordmark "HARSH ARYAN" with hand-drawn characters living on the letters
 * - Real-time eye tracking pointer with natural blinking
 * - Clickable characters that hop and speak speech bubbles
 * - Floating black & white ink doodles (stars, bolts, sparkles, flames, paper planes) that scatter from the pointer and pop on click
 * - Interactive hand-drawn line boiling (8 fps hand-drawn animation effect)
 * - Minimalist sketchbook navigation with direct links to portfolio sections (/about, /projects, /certificates, /contact)
 */

// #region pure math helpers
export const hash = (n: number): number => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return s - Math.floor(s)
}

export const clamp = (v: number, lo: number, hi: number): number => (v < lo ? lo : v > hi ? hi : v)

export const layoutWord = (
  advances: number[],
  tracking: number,
  fontSize: number
): { x: number[]; w: number[]; width: number } => {
  const x: number[] = []
  const w: number[] = []
  let at = 0
  const gap = (Number.isFinite(tracking) ? tracking : 0) * fontSize
  for (let i = 0; i < advances.length; i++) {
    const a = Number.isFinite(advances[i]) && advances[i] > 0 ? advances[i] : 0
    x.push(at)
    w.push(a)
    at += a + (i < advances.length - 1 ? gap : 0)
  }
  return { x, w, width: Math.max(0, at) }
}

export type Seat = "front" | "top" | "behind"

export const seatPoint = (
  seat: Seat,
  letterX: number,
  letterW: number,
  cap: number,
  offset: number,
  scale: number
): { x: number; y: number } => {
  const x = letterX + letterW * (0.5 + (Number.isFinite(offset) ? offset : 0))
  if (seat === "top") return { x, y: -cap }
  if (seat === "behind") return { x, y: -cap + 30 * scale }
  return { x, y: 0 }
}

export const lookAt = (
  ex: number,
  ey: number,
  tx: number,
  ty: number,
  max: number,
  reach: number
): { x: number; y: number } => {
  const dx = tx - ex
  const dy = ty - ey
  const d = Math.hypot(dx, dy)
  if (!Number.isFinite(d) || d < 1e-6 || max <= 0) return { x: 0, y: 0 }
  const k = (max * Math.min(1, d / Math.max(1e-6, reach))) / d
  return { x: dx * k, y: dy * k }
}

export type Floater = {
  x: number
  y: number
  vx: number
  vy: number
  rot: number
  vr: number
  fall: number
  phase: number
  pop: number
}

export const stepFloater = (
  f: Floater,
  dt: number,
  t: number,
  w: number,
  h: number,
  px: number,
  py: number,
  radius: number,
  rand: () => number
): Floater => {
  const step = clamp(Number.isFinite(dt) ? dt : 0, 0, 0.05)
  const m = 40
  if (f.pop > 0) {
    f.pop -= step
    if (f.pop <= 0) {
      f.pop = 0
      f.x = rand() * w
      f.y = -m
      f.vx = 0
      f.vy = f.fall
    }
    return f
  }
  const sway = Math.sin(t * 0.7 + f.phase) * 14
  if (Number.isFinite(px) && Number.isFinite(py) && radius > 0) {
    const dx = f.x - px
    const dy = f.y - py
    const d = Math.hypot(dx, dy)
    if (d < radius && d > 0.01) {
      const k = (1 - d / radius) * (1 - d / radius) * 2400
      f.vx += (dx / d) * k * step
      f.vy += (dy / d) * k * step
      f.vr += (dx > 0 ? 1 : -1) * k * 0.004 * step
    }
  }
  const ease = Math.min(1, step * 2.4)
  f.vx += (sway - f.vx) * ease
  f.vy += (f.fall - f.vy) * ease
  f.vr += (Math.sin(f.phase * 3) * 18 - f.vr) * Math.min(1, step * 0.8)
  f.x += f.vx * step
  f.y += f.vy * step
  f.rot = (f.rot + f.vr * step) % 360
  if (f.y > h + m) {
    f.y = -m
    f.x = rand() * w
  } else if (f.y < -m * 3) {
    f.y = h + m
  }
  if (f.x < -m) f.x = w + m
  else if (f.x > w + m) f.x = -m
  return f
}

export const timeline = (letters: number, crew: number, words: number) => {
  const L = Math.max(0, Math.floor(letters) || 0)
  const C = Math.max(0, Math.floor(crew) || 0)
  const letter = (i: number) => 120 + i * 70
  const crewStart = letter(Math.max(0, L - 1)) + 260
  const member = (j: number) => crewStart + j * 100
  const doodles = crewStart + Math.max(0, C - 1) * 100 * 0.5
  const copy = crewStart + 200
  const word = (k: number) => copy + k * 35
  const actionsStart = word(words) + 100
  const action = (k: number) => actionsStart + k * 90
  return { ground: 40, letter, crewStart, member, doodles, word, action }
}
// #endregion

export type CrewKind = "yeti" | "kid" | "bird" | "cat" | "ghost" | "mushroom"
export type DoodleKind = "flame" | "star" | "heart" | "bolt" | "sparkle" | "spiral" | "plane"

export interface CrewMember {
  kind: CrewKind
  letter: number
  seat?: Seat
  offset?: number
  scale?: number
  flip?: boolean
  name?: string
  says?: string
}

// Default crew arranged across "HARSH ARYAN"
// H (0), A (1), R (2), S (3), H (4), ' ' (5), A (6), R (7), Y (8), A (9), N (10)
const HARSH_CREW: CrewMember[] = [
  { kind: "yeti", letter: 0, seat: "front", offset: -0.28, name: "Bruno", says: "Hey! Harsh here builds cool AI models." },
  { kind: "bird", letter: 2, seat: "top", offset: 0.05, name: "Pip", says: "Check out the projects! Seriously." },
  { kind: "mushroom", letter: 4, seat: "front", offset: 0.15, scale: 0.95, name: "Morel", says: "Curious student, big builder." },
  { kind: "kid", letter: 6, seat: "top", offset: -0.05, name: "Juno", says: "Up here! Welcome to Harsh's world." },
  { kind: "ghost", letter: 8, seat: "behind", offset: 0, name: "Boo", says: "Boo! Machine learning in progress." },
  { kind: "cat", letter: 10, seat: "front", offset: 0.35, flip: true, name: "Patch", says: "Clean code & nice cursor." },
]

const DOODLE_SET: DoodleKind[] = [
  "star", "bolt", "sparkle", "flame", "heart", "plane", "spiral", "star", "bolt", "sparkle",
  "star", "heart", "bolt", "sparkle", "flame", "plane", "star", "spiral"
]

// ---- Black & White Crew Drawings ----
type Eye = { x: number; y: number; r: number; pupil: number; max: number }
type Art = {
  k: number
  box: { l: number; r: number; t: number; b: number }
  eyes: Eye[]
  seat: Seat
  body: (hatch: string) => React.ReactNode
  front?: () => React.ReactNode
  idle?: string
}

const ART: { [k: string]: Art } = {
  yeti: {
    k: 1,
    box: { l: -72, r: 60, t: -140, b: 6 },
    seat: "front",
    eyes: [
      { x: -15, y: -86, r: 8, pupil: 3.6, max: 3.6 },
      { x: 13, y: -88, r: 8, pupil: 3.6, max: 3.6 },
    ],
    body: (hatch) => (
      <>
        <ellipse className="dcf-shadow" cx="0" cy="2" rx="54" ry="5" />
        <path d="M-40 -92 C-62 -92 -70 -76 -68 -56 L-66 -30 C-64 -18 -54 -16 -44 -20 Z" />
        <path d="M-40 -92 C-62 -92 -70 -76 -68 -56 L-66 -30 C-64 -18 -54 -16 -44 -20 Z" fill={hatch} stroke="none" />
        <path className="n" d="M-67 -64 C-58 -59 -50 -59 -43 -64" />
        <path d="M-30 -104 C-40 -112 -44 -124 -40 -138 C-32 -129 -22 -122 -13 -114 Z" />
        <path d="M18 -114 C26 -124 36 -130 47 -133 C45 -120 41 -110 32 -101 Z" />
        <path className="n" d="M-38 -124 L-28 -119 M39 -125 L33 -116" />
        <path d="M-44 -2 C-54 -28 -54 -66 -42 -90 C-32 -110 -14 -118 2 -118 C22 -118 40 -108 48 -88 C58 -64 58 -28 48 -2 C30 4 -26 4 -44 -2 Z" />
        <path d="M40 -96 C54 -66 54 -30 46 -4 C40 -2 34 -1 30 0 C40 -30 42 -64 33 -101 Z" fill={hatch} stroke="none" />
        {/* Cute blush cheeks */}
        <circle className="dcf-blush" cx="-24" cy="-78" r="5.5" />
        <circle className="dcf-blush" cx="22" cy="-78" r="5.5" />
        <path className="n" d="M-7 -117 C-5 -126 1 -128 3 -120 C5 -127 11 -126 11 -116" />
        <path className="n thin" d="M-14 -24 l-3 4 M8 -40 l3 4 M14 -46 l3 3 M20 -30 l3 3" />
        <path className="n" d="M-48 -62 C-22 -50 10 -32 49 -26 M-50 -52 C-24 -40 8 -22 49 -16" />
        <rect x="-12" y="-46" width="15" height="13" rx="2.5" transform="rotate(26 -4.5 -39.5)" />
        <path d="M-46 -60 C-62 -50 -63 -29 -51 -19 C-45 -15 -38 -19 -40 -28 C-43 -36 -40 -46 -36 -52" />
        <path d="M46 -58 C61 -46 61 -26 51 -18 C45 -14 38 -18 40 -26 C43 -34 41 -44 37 -50" />
        <path d="M-37 -2 C-41 -14 -23 -19 -16 -7 C-14 0 -26 4 -37 -2 Z" />
        <path d="M37 -2 C41 -14 23 -19 16 -7 C14 0 26 4 37 -2 Z" />
        <path className="n thin" d="M-30 -4 l1 -4 M-24 -3 l1 -4 M30 -4 l-1 -4 M24 -3 l-1 -4" />
        <path className="n" d="M-23 -98 L-9 -96 M6 -98 L20 -100" />
        <path className="n" d="M-12 -70 C-6 -64 6 -64 12 -71" />
        <path d="M3 -66.5 L5.5 -60 L8 -67.5 Z" />
      </>
    ),
  },
  kid: {
    k: 1.28,
    box: { l: -30, r: 30, t: -88, b: 42 },
    seat: "top",
    eyes: [
      { x: -6, y: -58, r: 0, pupil: 2.5, max: 1.8 },
      { x: 6.5, y: -58, r: 0, pupil: 2.5, max: 1.8 },
    ],
    body: (hatch) => (
      <>
        <path d="M-15 -6 L-3 -6 C-3 8 -5 20 -6 30 L-15 30 C-15 18 -16 6 -15 -6 Z" />
        <path d="M3 -6 L15 -6 C17 6 19 16 22 27 L12 30 C10 18 6 6 3 -6 Z" />
        <path d="M3 -6 L15 -6 C17 6 19 16 22 27 L12 30 C10 18 6 6 3 -6 Z" fill={hatch} stroke="none" />
        <path className="k" d="M-17 30 C-20 34 -20 40 -14 41 L-2 41 C2 40 0 34 -5 30 Z" />
        <path className="k" d="M11 29 C8 34 10 40 16 40 L26 38 C29 36 27 30 22 27 Z" />
        <path d="M-20 -4 C-22 -20 -18 -38 -10 -44 L10 -44 C18 -38 22 -20 20 -4 Z" />
        <path className="n thick" d="M-19.5 -14 L19.5 -14 M-18.5 -26 L18.5 -26 M-14 -36 L14 -36" />
        <path className="n" d="M-18 -36 C-28 -28 -30 -14 -26 -5" />
        <circle cx="-26" cy="-3" r="4" />
        <path className="n" d="M18 -36 C27 -30 30 -18 28 -7" />
        <circle cx="28" cy="-4" r="4" />
        <circle cx="-17" cy="-58" r="4" />
        <circle cx="17" cy="-58" r="4" />
        <circle cx="0" cy="-60" r="17" />
        {/* Cute blush cheeks */}
        <circle className="dcf-blush" cx="-10" cy="-54" r="3.2" />
        <circle className="dcf-blush" cx="10" cy="-54" r="3.2" />
        <path className="n thin" d="M-11 -52 l2 -2 M-8 -52 l2 -2 M8 -52 l2 -2 M11 -52 l2 -2" />
        <path className="n" d="M-5 -50 C-2 -47 2 -47 5 -50" />
        <path d="M-15 -70 C-14 -87 14 -87 15 -70 Z" />
        <path d="M-27 -68 C-16 -75 16 -75 27 -68 C18 -63 -18 -63 -27 -68 Z" />
        <path className="n thick" d="M-14.5 -74 C-6 -77 6 -77 14.5 -74" />
        {/* Cute daisy badge on hat */}
        <circle cx="0" cy="-78" r="2.8" fill="#fbbf24" stroke="#000000" strokeWidth="1" />
      </>
    ),
  },
  bird: {
    k: 1.22,
    box: { l: -34, r: 30, t: -62, b: 2 },
    seat: "top",
    eyes: [
      { x: 3, y: -30, r: 4.6, pupil: 2.3, max: 2 },
      { x: 12, y: -31, r: 4.6, pupil: 2.3, max: 2 },
    ],
    idle: "dcf-peck",
    body: (hatch) => (
      <>
        <path className="n" d="M-5 0 L-5 -7 M-9 0 L-1 0 M5 0 L5 -7 M1 0 L9 0" />
        <path d="M-17 -16 C-26 -18 -31 -14 -33 -9 C-26 -10 -20 -8 -15 -10 Z" />
        <path d="M-18 -14 C-20 -30 -10 -40 2 -40 C16 -40 22 -28 20 -16 C18 -6 8 -4 0 -4 C-10 -4 -17 -8 -18 -14 Z" />
        <path d="M-11 -25 C-3 -26 1 -18 -3 -13 C-9 -12 -15 -17 -11 -25 Z" fill={hatch} />
        {/* Cute bird blush cheeks */}
        <circle className="dcf-blush" cx="-3" cy="-24" r="3.2" />
        <circle className="dcf-blush" cx="16" cy="-24" r="3.2" />
        <path className="k" d="M19 -30 L29 -27 L19 -23 Z" />
        <path className="k" d="M-3 -38 L4 -59 L12 -37 Z" />
        <path className="n thin" d="M-1 -44 L10 -46 M1 -51 L8 -52" />
        <circle cx="4" cy="-60" r="3.4" fill="#f43f5e" stroke="#000000" strokeWidth="1.2" />
      </>
    ),
  },
  cat: {
    k: 1.06,
    box: { l: -30, r: 52, t: -110, b: 4 },
    seat: "front",
    eyes: [{ x: 10, y: -76, r: 6, pupil: 2.8, max: 2.6 }],
    body: (hatch) => (
      <>
        <ellipse className="dcf-shadow" cx="4" cy="2" rx="32" ry="4" />
        <g className="dcf-tail">
          <path d="M18 -4 C42 -4 52 -24 46 -44 C44 -51 36 -53 34 -46 C40 -30 34 -16 16 -14 Z" />
          <path className="n thin" d="M40 -16 l5 4 M45 -30 l6 1 M43 -42 l6 -3" />
        </g>
        <path d="M-22 0 C-28 -18 -24 -42 -14 -52 L14 -52 C24 -42 28 -18 22 0 C10 3 -10 3 -22 0 Z" />
        <path d="M14 -46 C24 -36 26 -16 22 0 C18 1 14 2 12 2 C16 -14 16 -32 10 -46 Z" fill={hatch} stroke="none" />
        <path className="n" d="M-8 -30 L-9 -1 M8 -30 L9 -1" />
        <path d="M-16 1 C-16 -5 -3 -5 -3 1 Z M3 1 C3 -5 16 -5 16 1 Z" />
        <path className="k" d="M-18 -55 C-6 -49 6 -49 18 -55 L17 -46 C6 -40 -6 -40 -17 -46 Z" />
        <path className="k" d="M9 -45 L18 -32 L6 -37 Z" />
        <path d="M-22 -86 L-25 -107 L-7 -96 Z" />
        <path d="M8 -96 L23 -108 L22 -86 Z" />
        {/* Pink inner ears */}
        <path d="M-20 -88 L-22 -102 L-10 -94 Z" fill="#f472b6" opacity="0.6" stroke="none" />
        <path d="M10 -94 L20 -102 L18 -88 Z" fill="#f472b6" opacity="0.6" stroke="none" />
        <path className="n thin" d="M-20 -92 L-21 -101 M18 -101 L18 -92" />
        <path d="M-26 -70 C-28 -88 -16 -98 0 -98 C16 -98 28 -88 26 -70 C24 -56 12 -50 0 -50 C-12 -50 -24 -56 -26 -70 Z" />
        {/* Cute blush cheeks */}
        <circle className="dcf-blush" cx="-16" cy="-68" r="3.8" />
        <circle className="dcf-blush" cx="16" cy="-68" r="3.8" />
        <path className="n thin" d="M-4 -97 L-3 -90 M3 -97 L3 -91" />
        <path className="n" d="M-26 -80 C-14 -83 4 -87 25 -93" />
        <ellipse className="k" cx="-10" cy="-76" rx="7.5" ry="6.5" />
        {/* Tiny star on pirate eyepatch */}
        <circle cx="-10" cy="-76" r="2.2" fill="#fbbf24" stroke="none" />
        <path className="k" d="M-2.5 -68 L2.5 -68 L0 -64.5 Z" />
        <path className="n" d="M0 -64.5 C-1 -60.5 -5 -60.5 -6 -62.5 M0 -64.5 C1 -60.5 5 -60.5 6 -62.5" />
        <path className="n thin" d="M-15 -66 L-29 -68 M-15 -63 L-28 -59 M15 -66 L29 -68 M15 -63 L28 -59" />
      </>
    ),
  },
  ghost: {
    k: 1.3,
    box: { l: -26, r: 26, t: -70, b: 0 },
    seat: "behind",
    eyes: [
      { x: -8, y: -44, r: 6.5, pupil: 3.2, max: 3 },
      { x: 9, y: -44, r: 6.5, pupil: 3.2, max: 3 },
    ],
    idle: "dcf-bob",
    body: (hatch) => (
      <>
        <path d="M-23 -14 L-23 -40 C-23 -59 -12 -67 0 -67 C12 -67 23 -59 23 -40 L23 -14 C12 -10 -12 -10 -23 -14 Z" />
        <path d="M13 -61 C21 -54 23 -46 23 -36 L23 -15 L15 -13 L15 -36 C15 -46 15 -54 13 -61 Z" fill={hatch} stroke="none" />
        <path className="n thin" d="M-16 -56 C-12 -61 -6 -63 -2 -63" />
        {/* Cute ghost blush cheeks */}
        <circle className="dcf-blush" cx="-15" cy="-38" r="3.5" />
        <circle className="dcf-blush" cx="15" cy="-38" r="3.5" />
        <path className="k" d="M-5 -33 C-3 -27 4 -27 6 -33 Z" />
        <path className="n thin" d="M-17 -35 l3 -2 M-14 -34 l3 -2 M14 -35 l3 -2 M17 -34 l3 -2" />
      </>
    ),
    front: () => (
      <>
        <path d="M-25 -32 C-27 -38 -21 -42 -17 -38 C-15 -42 -10 -41 -10 -36 L-11 -30 C-15 -28 -22 -28 -25 -32 Z" />
        <path d="M25 -32 C27 -38 21 -42 17 -38 C15 -42 10 -41 10 -36 L11 -30 C15 -28 22 -28 25 -32 Z" />
      </>
    ),
  },
  mushroom: {
    k: 1.12,
    box: { l: -27, r: 27, t: -56, b: 4 },
    seat: "front",
    eyes: [
      { x: -4.5, y: -16, r: 0, pupil: 1.9, max: 1.3 },
      { x: 4.5, y: -16, r: 0, pupil: 1.9, max: 1.3 },
    ],
    idle: "dcf-sway",
    body: (hatch) => (
      <>
        <ellipse className="dcf-shadow" cx="0" cy="2" rx="18" ry="3" />
        <path className="n" d="M-10 -15 L-17 -9 M10 -15 L17 -11" />
        <path d="M-10 0 C-12 -10 -10 -22 -8 -28 L8 -28 C10 -22 12 -10 10 0 C4 2 -4 2 -10 0 Z" />
        <path d="M5 -27 C9 -20 11 -10 10 0 C8 1 6 1.5 4 1.5 C6 -8 6 -18 2 -27 Z" fill={hatch} stroke="none" />
        <path className="k" d="M-25 -28 C-27 -45 -12 -55 0 -55 C12 -55 27 -45 25 -28 C14 -23 -14 -23 -25 -28 Z" />
        <circle cx="-12" cy="-40" r="4.2" fill="#ffffff" />
        <circle cx="6" cy="-46" r="3.4" fill="#ffffff" />
        <circle cx="15" cy="-34" r="3" fill="#ffffff" />
        <circle cx="-2" cy="-33" r="2.4" fill="#ffffff" />
        {/* Cute rosy mushroom blush cheeks */}
        <circle className="dcf-blush" cx="-8" cy="-12" r="2.8" />
        <circle className="dcf-blush" cx="8" cy="-12" r="2.8" />
        <path className="n" d="M-2 -10 C-1 -8 1 -8 2 -10" stroke="#000000" />
      </>
    ),
  },
}

/** Dynamic Doodles: Colourful in Light Mode, Crisp B&W in Dark Mode */
export const DoodleGraphic = ({ kind, isDark = false }: { kind: DoodleKind; isDark?: boolean }) => {
  if (isDark) {
    switch (kind) {
      case "flame":
        return (
          <>
            <path fill="#ffffff" d="M0 14 C-9 14 -12 6 -10 0 C-8 -5 -4 -6 -4 -12 C1 -9 3 -5 2 -1 C4 -3 5 -6 5 -8 C10 -3 11 4 8 9 C6 12 3 14 0 14 Z" />
            <path fill="#0c0c0c" d="M0 11.5 C-4 11.5 -6 8 -5 5 C-4 2 -1 1 -1 -3 C2 -1 4 3 3 6 C4 5 5 4 5 3 C7 6 5 11.5 0 11.5 Z" />
          </>
        )
      case "star":
        return (
          <path
            fill="#ffffff"
            stroke="#ffffff"
            strokeWidth="1.2"
            d="M0 -13 L3.6 -4.4 L13 -4 L5.8 2.2 L8.2 12 L0 6.6 L-8.2 12 L-5.8 2.2 L-13 -4 L-3.6 -4.4 Z"
          />
        )
      case "heart":
        return (
          <path
            fill="#ffffff"
            stroke="#ffffff"
            strokeWidth="1.2"
            d="M0 11 C-6 6 -13 1 -13 -5 C-13 -10 -8 -13 -4 -11 C-2 -10 -1 -8 0 -6 C1 -8 2 -10 4 -11 C8 -13 13 -10 13 -5 C13 1 6 6 0 11 Z"
          />
        )
      case "bolt":
        return (
          <path
            fill="#ffffff"
            stroke="#ffffff"
            strokeWidth="1.2"
            d="M3 -14 L-8 2 L-1 2 L-4 14 L8 -3 L1 -3 Z"
          />
        )
      case "sparkle":
        return (
          <path
            fill="#ffffff"
            stroke="#ffffff"
            strokeWidth="1.2"
            d="M0 -13 C1 -4 4 -1 13 0 C4 1 1 4 0 13 C-1 4 -4 1 -13 0 C-4 -1 -1 -4 0 -13 Z"
          />
        )
      case "spiral":
        return <path fill="none" stroke="#ffffff" strokeWidth="2.2" d="M0 0 C2 -2 4 0 3 3 C1 6 -4 5 -5 1 C-6 -4 -1 -8 4 -7 C9 -5 10 2 7 6" />
      case "plane":
        return (
          <>
            <path fill="#171717" stroke="#ffffff" strokeWidth="2" d="M-13 -1 L13 -10 L4 12 L0 3 Z" />
            <path fill="none" stroke="#ffffff" strokeWidth="1.8" d="M0 3 L13 -10 M0 3 L-2 9 L2 5" />
          </>
        )
    }
  }

  // Light Mode Vibrant Colourful Theme
  switch (kind) {
    case "flame":
      return (
        <>
          <path fill="#f97316" stroke="#000000" strokeWidth="1.2" d="M0 14 C-9 14 -12 6 -10 0 C-8 -5 -4 -6 -4 -12 C1 -9 3 -5 2 -1 C4 -3 5 -6 5 -8 C10 -3 11 4 8 9 C6 12 3 14 0 14 Z" />
          <path fill="#fde047" d="M0 11.5 C-4 11.5 -6 8 -5 5 C-4 2 -1 1 -1 -3 C2 -1 4 3 3 6 C4 5 5 4 5 3 C7 6 5 11.5 0 11.5 Z" />
        </>
      )
    case "star":
      return (
        <path
          fill="#facc15"
          stroke="#000000"
          strokeWidth="1.4"
          d="M0 -13 L3.6 -4.4 L13 -4 L5.8 2.2 L8.2 12 L0 6.6 L-8.2 12 L-5.8 2.2 L-13 -4 L-3.6 -4.4 Z"
        />
      )
    case "heart":
      return (
        <path
          fill="#f43f5e"
          stroke="#000000"
          strokeWidth="1.4"
          d="M0 11 C-6 6 -13 1 -13 -5 C-13 -10 -8 -13 -4 -11 C-2 -10 -1 -8 0 -6 C1 -8 2 -10 4 -11 C8 -13 13 -10 13 -5 C13 1 6 6 0 11 Z"
        />
      )
    case "bolt":
      return (
        <path
          fill="#fbbf24"
          stroke="#000000"
          strokeWidth="1.4"
          d="M3 -14 L-8 2 L-1 2 L-4 14 L8 -3 L1 -3 Z"
        />
      )
    case "sparkle":
      return (
        <path
          fill="#c084fc"
          stroke="#000000"
          strokeWidth="1.4"
          d="M0 -13 C1 -4 4 -1 13 0 C4 1 1 4 0 13 C-1 4 -4 1 -13 0 C-4 -1 -1 -4 0 -13 Z"
        />
      )
    case "spiral":
      return <path fill="none" stroke="#10b981" strokeWidth="2.4" d="M0 0 C2 -2 4 0 3 3 C1 6 -4 5 -5 1 C-6 -4 -1 -8 4 -7 C9 -5 10 2 7 6" />
    case "plane":
      return (
        <>
          <path fill="#38bdf8" stroke="#000000" strokeWidth="2" d="M-13 -1 L13 -10 L4 12 L0 3 Z" />
          <path fill="none" stroke="#0284c7" strokeWidth="1.8" d="M0 3 L13 -10 M0 3 L-2 9 L2 5" />
        </>
      )
  }
}

export const DoodleIcon = ({ kind, size = 18, isDark = false }: { kind: DoodleKind; size?: number; isDark?: boolean }) => (
  <svg viewBox="-16 -16 32 32" width={size} height={size} aria-hidden="true" className="shrink-0">
    <DoodleGraphic kind={kind} isDark={isDark} />
  </svg>
)

type Metrics = { advances: number[]; cap: number }
const FONT_SIZE = 190
const DEFAULT_FONT = "'Amanojaku', 'Dela Gothic One', 'Syne', system-ui, sans-serif"

const estimate = (word: string): Metrics => ({
  advances: Array.from(word).map((c) =>
    (c === " " ? 0.42 : /[IJ1]/.test(c) ? 0.42 : /[MW]/.test(c) ? 0.98 : 0.76) * FONT_SIZE
  ),
  cap: 0.73 * FONT_SIZE,
})

const measure = (word: string, family: string): Metrics | null => {
  if (typeof document === "undefined") return null
  const ctx = document.createElement("canvas").getContext("2d")
  if (!ctx) return null
  ctx.font = "900 " + FONT_SIZE + "px " + family
  const chars = Array.from(word)
  const advances: number[] = []
  let prev = 0
  for (let i = 0; i < chars.length; i++) {
    const wNow = ctx.measureText(chars.slice(0, i + 1).join("")).width
    advances.push(wNow - prev)
    prev = wNow
  }
  const m = ctx.measureText(word.replace(/\s/g, "") || "H")
  const cap = m.actualBoundingBoxAscent > 0 ? m.actualBoundingBoxAscent : 0.73 * FONT_SIZE
  return { advances, cap }
}

const useIso = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect

export interface DoodleCrewCoverProps {
  /** The giant stamped wordmark */
  wordmark?: string
  /** Subtitle line right under the giant wordmark */
  tagline?: string
  /** Short intro bio line */
  statement?: string
  crew?: CrewMember[]
  doodles?: DoodleKind[]
  doodleCount?: number
  interactive?: boolean
  className?: string
  previewData?: PortfolioData
  previewDark?: boolean
  isPreview?: boolean
  previewDayIndex?: number | null
  onTogglePreviewDark?: () => void
}

/**
 * CoverBackgroundLayer — Architectural Sketchbook & Cyber Blueprint Canvas Background
 * Renders authentic drafting paper grid in Light Mode, and Glowing Cyber Nebulae + Crosshair Blueprint in Dark Mode.
 */
export function CoverBackgroundLayer({ isDark }: { isDark: boolean }) {
  return (
    <div
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none"
      style={{ contain: "strict" }}
      aria-hidden="true"
    >
      {/* ── 1. Dark Mode Cyber Ambient Aurora Nebulae ── */}
      {isDark && (
        <>
          {/* Top-Right Violet/Indigo Nebula behind Actions & Typography */}
          <div
            className="absolute -top-32 -right-32 w-[760px] h-[660px] rounded-full pointer-events-none opacity-90 blur-[100px]"
            style={{
              background: "radial-gradient(circle, rgba(99, 102, 241, 0.22) 0%, rgba(168, 85, 247, 0.12) 45%, transparent 70%)",
            }}
          />

          {/* Center-Left Cyber Emerald / Teal Aura framing the Photo Frame */}
          <div
            className="absolute top-[28%] -left-44 w-[720px] h-[620px] rounded-full pointer-events-none opacity-85 blur-[100px]"
            style={{
              background: "radial-gradient(circle, rgba(20, 184, 166, 0.18) 0%, rgba(6, 182, 212, 0.09) 50%, transparent 70%)",
            }}
          />

          {/* Bottom-Right Solar Star Gold Glow */}
          <div
            className="absolute -bottom-40 right-[8%] w-[680px] h-[580px] rounded-full pointer-events-none opacity-80 blur-[95px]"
            style={{
              background: "radial-gradient(circle, rgba(245, 158, 11, 0.15) 0%, rgba(239, 68, 68, 0.07) 50%, transparent 70%)",
            }}
          />
        </>
      )}

      {/* ── 2. Minor Graph Paper Grid (24px x 24px Blueprint Pencil Lines) ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: isDark
            ? "linear-gradient(to right, rgba(37, 39, 51, 0.65) 1px, transparent 1px), linear-gradient(to bottom, rgba(37, 39, 51, 0.65) 1px, transparent 1px)"
            : "linear-gradient(to right, rgba(231, 229, 228, 0.85) 1px, transparent 1px), linear-gradient(to bottom, rgba(231, 229, 228, 0.85) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* ── 3. Major Drafting Grid (120px x 120px Architectural Sections) ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: isDark
            ? "linear-gradient(to right, rgba(99, 102, 241, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(99, 102, 241, 0.14) 1px, transparent 1px)"
            : "linear-gradient(to right, rgba(214, 211, 209, 0.72) 1px, transparent 1px), linear-gradient(to bottom, rgba(214, 211, 209, 0.72) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
        }}
      />

      {/* ── 3b. Dark Mode Crosshair Intersection Grid Nodes (120px Architectural Markers) ── */}
      {isDark && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle at 0px 0px, rgba(56, 189, 248, 0.40) 1.5px, transparent 2.5px)",
            backgroundSize: "120px 120px",
          }}
        />
      )}

      {/* ── 4. Subtle Notebook Margin Guide (Left architectural registration line) ── */}
      <div
        className="hidden md:block absolute top-0 bottom-0 left-[68px] lg:left-[88px] w-[1px] pointer-events-none transition-colors duration-500"
        style={{
          backgroundColor: isDark ? "rgba(244, 63, 94, 0.25)" : "rgba(239, 68, 68, 0.18)",
          boxShadow: isDark ? "0 0 8px rgba(244, 63, 94, 0.4)" : "none",
        }}
      />

      {/* ── 5. Micro Paper Fiber / Stardust Texture ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-25"
        style={{
          backgroundImage: isDark
            ? "radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 0)"
            : "radial-gradient(rgba(0, 0, 0, 0.08) 1px, transparent 0)",
          backgroundSize: isDark ? "20px 20px" : "16px 16px",
        }}
      />

      {/* ── 6. Ambient Studio Vignette ── */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-200"
        style={{
          backgroundImage: isDark
            ? "radial-gradient(ellipse at 50% 15%, rgba(25, 27, 38, 0.28) 0%, rgba(13, 14, 21, 0.5) 65%, rgba(13, 14, 21, 0.76) 100%)"
            : "radial-gradient(ellipse at 50% 15%, rgba(255, 255, 255, 0.75) 0%, rgba(250, 248, 243, 0.3) 60%, rgba(235, 230, 220, 0.45) 100%)",
        }}
      />
    </div>
  )
}

export function DoodleCrewCover({
  wordmark = "HARSH ARYAN",
  tagline = "DESIGN · CODE · MACHINE LEARNING",
  crew = HARSH_CREW,
  doodles = DOODLE_SET,
  doodleCount = 18,
  interactive = true,
  className,
  previewData,
  previewDark,
  isPreview = false,
  previewDayIndex = null,
  onTogglePreviewDark,
}: DoodleCrewCoverProps) {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const { theme } = useTheme()
  const isDark = previewDark !== undefined ? previewDark : theme === "dark"
  const { data: contextPortfolio, closeCover, verifiedLocalResumeUrl } = usePortfolio()
  const portfolio = previewData ?? contextPortfolio
  const validResumeUrl = React.useMemo(
    () => resolveValidResumeUrl(portfolio?.personal?.resumeUrl, verifiedLocalResumeUrl),
    [portfolio?.personal?.resumeUrl, verifiedLocalResumeUrl]
  )
  const word = (portfolio?.personal?.desktopWordmark || portfolio?.personal?.name || wordmark).toUpperCase()
  const chars = React.useMemo(() => Array.from(word), [word])

  // Shared Cover Photo synchronization (Single source of truth across Desktop & Mobile)
  const photoCandidates = React.useMemo(
    () =>
      buildPhotoFallbackChain(
        portfolio?.personal?.coverPhotoUrl || portfolio?.personal?.desktopPhotoUrl,
        portfolio?.personal?.desktopPhotoUrl || portfolio?.personal?.mobilePhotoUrl
      ),
    [
      portfolio?.personal?.coverPhotoUrl,
      portfolio?.personal?.desktopPhotoUrl,
      portfolio?.personal?.mobilePhotoUrl,
    ]
  );
  const [failedUrls, setFailedUrls] = React.useState<string[]>([]);

  const displayPhotoSrc =
    photoCandidates.find((src) => !failedUrls.includes(src)) ||
    photoCandidates[photoCandidates.length - 1];
  const photoPalette = usePhotoPalette(displayPhotoSrc);

  const router = useRouter()

  React.useEffect(() => {
    // In single-page mode, about is an in-page section
  }, [router])

  const hasLeftRef = React.useRef(false);
  const triggerLeave = React.useCallback(() => {
    if (isPreview) return;
    if (hasLeftRef.current) return;
    hasLeftRef.current = true;
    window.scrollTo({ top: 0, behavior: "instant" });
    closeCover();
  }, [closeCover, isPreview])

  // Clean native scroll: no event hijacking or wheel trapping; cover stays open until user enters

  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const svgRef = React.useRef<SVGSVGElement | null>(null)
  const worldRef = React.useRef<HTMLDivElement | null>(null)
  const eyeRefs = React.useRef<{ blink: SVGGElement | null; pupil: SVGGElement | null }[][]>([])
  const doodleRefs = React.useRef<(HTMLDivElement | null)[]>([])

  const [metrics, setMetrics] = React.useState(() => estimate(word))
  const [play] = React.useState(true)
  const [reduced, setReduced] = React.useState(false)


  // Measure font on client
  useIso(() => {
    const run = () => {
      const m = measure(word, DEFAULT_FONT)
      if (m) setMetrics(m)
    }
    run()
    const fonts = typeof document !== "undefined" ? document.fonts : undefined
    if (!fonts) return
    let alive = true
    fonts.ready.then(() => alive && run())
    fonts.addEventListener?.("loadingdone", run)
    return () => {
      alive = false
      fonts.removeEventListener?.("loadingdone", run)
    }
  }, [word])

  const layout = React.useMemo(() => layoutWord(metrics.advances, -0.015, FONT_SIZE), [metrics])
  const cap = metrics.cap

  const placed = React.useMemo(
    () =>
      crew
        .map((m, i) => {
          const art = ART[m.kind]
          if (!art || !chars.length) return null
          const li = clamp(Math.floor(m.letter) || 0, 0, chars.length - 1)
          const scale = (cap / 144) * art.k * (m.scale ?? 1)
          const seat = m.seat || art.seat
          const p = seatPoint(seat, layout.x[li], layout.w[li], cap, m.offset ?? 0, scale)
          return { i, m, art, seat, scale, ...p, flip: m.flip ? -1 : 1 }
        })
        .filter(Boolean) as { i: number; m: CrewMember; art: Art; seat: Seat; scale: number; x: number; y: number; flip: number }[],
    [crew, chars.length, layout, cap]
  )

  const words = (tagline || "").split(/\s+/).filter(Boolean)
  const tl = timeline(chars.length, placed.length, words.length)

  // Doodles state
  const doodleList = React.useMemo(() => {
    const kinds = doodles.length ? doodles : []
    const n = kinds.length ? clamp(Math.floor(doodleCount) || 0, 0, 30) : 0
    return Array.from({ length: n }, (_, k) => ({
      kind: kinds[k % kinds.length],
      size: 22 + hash(k * 4.7) * 14,
      seed: k,
    }))
  }, [doodles, doodleCount])

  const sim = React.useRef({
    floaters: [] as Floater[],
    w: 0,
    h: 0,
    worldLeft: 0,
    worldTop: 0,
    px: NaN,
    py: NaN,
    inside: false,
    visible: true,
    gaze: [] as { x: number; y: number; tx: number; ty: number; next: number; blinkAt: number; blink: number }[],
    seed: 1,
    start: 0,
  })

  const paintDoodles = () => {
    const s = sim.current
    const k = clamp(s.w / 1100, 0.5, 1)
    for (let i = 0; i < s.floaters.length; i++) {
      const el = doodleRefs.current[i]
      const f = s.floaters[i]
      if (!el || !f) continue
      let sc = k
      let op = 1
      if (f.pop > 0) {
        const age = 1.4 - f.pop
        sc = k * (1 + Math.min(1, age / 0.3) * 0.7)
        op = Math.max(0, 1 - age / 0.3)
      }
      el.style.transform =
        "translate3d(" + f.x.toFixed(1) + "px," + f.y.toFixed(1) + "px,0) rotate(" + f.rot.toFixed(1) + "deg) scale(" + sc.toFixed(3) + ")"
      el.style.opacity = String(op)
    }
  }

  useIso(() => {
    const el = rootRef.current
    if (!el) return
    const s = sim.current
    const size = () => {
      const r = el.getBoundingClientRect()
      s.worldLeft = r.left
      s.worldTop = r.top
      const ow = s.w
      const oh = s.h
      s.w = r.width
      s.h = r.height
      const isMobile = r.width < 640
      if (s.floaters.length !== doodleList.length || !ow) {
        s.floaters = doodleList.map((d, k) => ({
          x: (0.04 + 0.92 * ((k + hash(k * 9.1) * 0.8) / Math.max(1, doodleList.length))) * r.width,
          y: (isMobile ? 0.08 + hash(k * 3.3) * 0.82 : 0.02 + hash(k * 3.3) * 0.56) * r.height,
          vx: 0,
          vy: 0,
          rot: (hash(k * 1.7) - 0.5) * 50,
          vr: (hash(k * 6.1) - 0.5) * 30,
          fall: 9 + hash(k * 2.9) * 16,
          phase: hash(k * 8.3) * Math.PI * 2,
          pop: 0,
        }))
      } else if (ow && oh) {
        for (const f of s.floaters) {
          f.x *= r.width / ow
          f.y *= r.height / oh
        }
      }
      paintDoodles()
    }
    size()
    if (typeof ResizeObserver === "undefined") return
    const ro = new ResizeObserver(size)
    ro.observe(el)
    return () => ro.disconnect()
  }, [doodleList])

  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const on = () => setReduced(mq.matches)
    on()
    mq.addEventListener?.("change", on)
    return () => mq.removeEventListener?.("change", on)
  }, [])

  // Auto trigger entrance animation & pause loop when off-screen to save 100% idle CPU
  React.useEffect(() => {
    sim.current.start = performance.now()
    const el = rootRef.current
    if (!el || typeof IntersectionObserver === "undefined") return
    const observer = new IntersectionObserver(
      ([entry]) => {
        sim.current.visible = entry.isIntersecting
      },
      { threshold: 0.02 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Living loop: gaze, blinking, doodles, 8fps line boil
  React.useEffect(() => {
    if (typeof window === "undefined") return
    const s = sim.current
    let raf = 0
    let last = performance.now()
    let cachedInvCtm: DOMMatrix | null = null
    let ctmW = 0
    const rand = () => {
      s.seed = (s.seed * 16807) % 2147483647
      return s.seed / 2147483647
    }
    const svgPoint = (svg: SVGSVGElement, cx: number, cy: number) => {
      if (!cachedInvCtm || ctmW !== s.w) {
        const m = svg.getScreenCTM()
        if (m) {
          cachedInvCtm = m.inverse()
          ctmW = s.w
        }
      }
      if (!cachedInvCtm) return null
      return {
        x: cachedInvCtm.a * cx + cachedInvCtm.c * cy + cachedInvCtm.e,
        y: cachedInvCtm.b * cx + cachedInvCtm.d * cy + cachedInvCtm.f,
      }
    }
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (!s.visible || document.hidden) {
        last = now
        return
      }
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const t = now / 1000
      const svg = svgRef.current
      const world = worldRef.current

      // eyes
      let target = null as null | { x: number; y: number }
      if (svg && s.inside && interactive) target = svgPoint(svg, s.px, s.py)
      for (let c = 0; c < placed.length; c++) {
        const p = placed[c]
        const g = (s.gaze[c] ||= { x: 0, y: 0, tx: 0, ty: 0, next: 0, blinkAt: t + 1 + hash(c * 3.7) * 3, blink: 0 })
        if (!target && t > g.next) {
          const other = placed[(c + 1 + Math.floor(rand() * Math.max(1, placed.length - 1))) % placed.length]
          if (other && rand() < 0.45) {
            g.tx = other.x
            g.ty = other.y - 60 * other.scale
          } else {
            g.tx = p.x + (rand() - 0.5) * 900
            g.ty = p.y - 80 * p.scale + (rand() - 0.5) * 500
          }
          g.next = t + 1.4 + rand() * 2.6
        }
        if (t > g.blinkAt) {
          g.blink = 0.16
          g.blinkAt = t + 2.2 + rand() * 4
        }
        g.blink = Math.max(0, g.blink - dt)
        const lid = g.blink > 0 ? 0.12 + (Math.abs(g.blink - 0.08) / 0.08) * 0.88 : 1
        const eyes = eyeRefs.current[c] || []
        for (let e = 0; e < p.art.eyes.length; e++) {
          const eye = p.art.eyes[e]
          const ex = p.x + eye.x * p.scale * p.flip
          const ey = p.y + eye.y * p.scale
          const tx = target ? target.x : g.tx
          const ty = target ? target.y : g.ty
          const o = lookAt(ex, ey, tx, ty, eye.max, 220)
          const ref = eyes[e]
          if (!ref) continue
          const key = "_o" + e
          const prev = (g as unknown as { [k: string]: { x: number; y: number } })[key] || { x: 0, y: 0 }
          const ease = Math.min(1, dt * (target ? 14 : 6))
          const nx = prev.x + (o.x * p.flip - prev.x) * ease
          const ny = prev.y + (o.y - prev.y) * ease
          ;(g as unknown as { [k: string]: { x: number; y: number } })[key] = { x: nx, y: ny }
          if (ref.pupil) ref.pupil.setAttribute("transform", "translate(" + nx.toFixed(2) + " " + ny.toFixed(2) + ")")
          if (ref.blink)
            ref.blink.setAttribute("transform", "translate(0 " + (eye.y * (1 - lid)).toFixed(2) + ") scale(1 " + lid.toFixed(3) + ")")
        }
      }

      // doodles (zero getBoundingClientRect inside RAF)
      if (world && s.floaters.length) {
        const started = play && s.start ? now - s.start > tl.doodles || reduced : false
        if (started) {
          const px = s.inside && interactive ? s.px - s.worldLeft : NaN
          const py = s.inside && interactive ? s.py - s.worldTop : NaN
          if (!reduced) for (const f of s.floaters) stepFloater(f, dt, t, s.w, s.h, px, py, 110, rand)
          paintDoodles()
        }
      }
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [placed, play, reduced, interactive, uid, tl.doodles])

  const onPointerMove = (e: React.PointerEvent) => {
    const s = sim.current
    s.px = e.clientX
    s.py = e.clientY
    s.inside = true
    if (!s.worldLeft || !s.worldTop) {
      const r = e.currentTarget?.getBoundingClientRect?.()
      if (r) {
        s.worldLeft = r.left
        s.worldTop = r.top
      }
    }
  }
  const onPointerLeave = () => {
    sim.current.inside = false
  }

  const popDoodle = (k: number) => {
    if (!interactive) return
    const f = sim.current.floaters[k]
    if (f && f.pop <= 0) {
      f.pop = 1.4
      paintDoodles()
    }
  }

  return (
    <div
      ref={rootRef}
      className={`dcf-root ${
        isPreview
          ? `${isDark ? "dark dcf-preview-dark" : "dcf-preview-light"} dcf-preview-mode`
          : ""
      } ${className || ""}`}
      data-play={play || reduced ? "1" : "0"}
      data-interactive={interactive ? "1" : "0"}
      onPointerMove={onPointerMove}
      onPointerDown={onPointerMove}
      onPointerLeave={onPointerLeave}
    >

      {/* ── BACKGROUND LAYER: Rich Sketchbook Paper & Cyber Blueprint Canvas ── */}
      <CoverBackgroundLayer isDark={isDark} />

      {/* Full-Height Floating Doodle Rain (spawns above top bar & falls seamlessly behind The Curious Lab) */}
      {portfolio?.personal?.showCoverDoodles !== false && doodleList.length > 0 && (
        <div className="dcf-doodles" aria-hidden="true">
          {doodleList.map((d, k) => (
            <div
              key={k}
              className="dcf-doodle"
              ref={(el) => void (doodleRefs.current[k] = el)}
              style={{ width: d.size, height: d.size, marginLeft: -d.size / 2, marginTop: -d.size / 2 }}
              onPointerDown={() => popDoodle(k)}
            >
              <span className="dcf-doodle-in" style={{ "--d": tl.doodles + k * 65 + "ms" } as React.CSSProperties}>
                <svg viewBox="-16 -16 32 32" width={d.size} height={d.size}>
                  <DoodleGraphic kind={d.kind} isDark={isDark} />
                </svg>
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Top Header Bar with Candy Social Links */}
      <header className="dcf-top-bar">
        <div className="dcf-top-inner">
          <div className="dcf-top-left" />

          {/* Right: Candy Social Links */}
          <div className="dcf-top-actions">
            <div className="dcf-theme-wrap mr-1">
              {isPreview ? (
                <button
                  type="button"
                  onClick={onTogglePreviewDark}
                  className={`inline-flex h-8 w-[76px] items-center justify-center rounded-full border-2 font-mono text-[9px] font-black tracking-wider ${
                    isDark
                      ? "border-white/80 bg-[#0c0d14] text-cyan-300 shadow-[2.5px_2.5px_0_#fff]"
                      : "border-black bg-amber-300 text-stone-950 shadow-[2.5px_2.5px_0_#000]"
                  }`}
                >
                  {isDark ? "☾ DARK" : "☀ LIGHT"}
                </button>
              ) : (
                <ThemeToggle />
              )}
            </div>
            <div className="dcf-social-group flex-wrap">
              {resolveVisibleSocialLinks(portfolio?.socialLinks, portfolio?.personal?.email).map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.platform === "email" ? undefined : "_blank"}
                  rel={item.platform === "email" ? undefined : "noopener noreferrer"}
                  className={`dcf-social-link ${
                    item.platform === "github"
                      ? "is-github"
                      : item.platform === "linkedin"
                        ? "is-linkedin"
                        : item.platform === "email"
                          ? "is-mail"
                          : ""
                  }`}
                  title={item.label}
                  aria-label={item.label}
                >
                  <SocialPlatformIcon platform={item.platform} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Main Cover Canvas */}
      <div className="dcf-main-canvas" ref={worldRef}>

        {/* ── EDITORIAL HERO STAGE (Supports Admin Layout: split / reversed / centered) ── */}
        {(() => {
          const layoutMode = portfolio?.personal?.coverLayout || "split";
          const isCentered = layoutMode === "centered";
          const isReversed = layoutMode === "reversed";

          const polaroidNode = (
            <div
              className={`relative group mx-auto w-full -rotate-[1.8deg] hover:rotate-0 rounded-3xl bg-[var(--surface)] border-2 sm:border-3 border-[var(--border)] shadow-[7px_7px_0_var(--border)] p-3 sm:p-3.5 space-y-2.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[10px_10px_0_var(--border)] motion-reduce:transform-none motion-reduce:transition-none ${
                isCentered
                  ? "max-w-[205px] sm:max-w-[225px]"
                  : "max-w-[265px] sm:max-w-[295px] lg:max-w-[325px]"
              }`}
            >
              {/* Subtle Washi Tape Pin */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-4 bg-[#FDE047]/65 dark:bg-[#A78BFA]/45 border border-dashed border-[#171717]/30 dark:border-white/35 rounded-[2px] rotate-[1.4deg] z-20"
              />
              {/* Photo Inset Frame */}
              <div className={`relative w-full rounded-2xl overflow-hidden border-2 border-black/20 dark:border-white/20 bg-stone-200 dark:bg-stone-900 shadow-inner group ${isCentered ? "aspect-square" : "aspect-[4/5]"}`}>
                {(portfolio?.personal?.coverPhotoZoom ?? portfolio?.personal?.desktopPhotoZoom ?? 1) < 1 && (
                  <Image
                    src={displayPhotoSrc}
                    alt=""
                    fill
                    unoptimized
                    aria-hidden="true"
                    className="object-cover scale-115 blur-xl opacity-45 pointer-events-none select-none"
                  />
                )}
                <Image
                  key={displayPhotoSrc}
                  src={displayPhotoSrc}
                  alt={portfolio?.personal?.name || "Harsh Aryan"}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 295px, 325px"
                  className="transition-transform duration-300 select-none"
                  style={getPhotoFramingStyle(
                    portfolio?.personal?.coverPhotoZoom ?? portfolio?.personal?.desktopPhotoZoom,
                    portfolio?.personal?.coverPhotoPositionX ?? portfolio?.personal?.desktopPhotoPositionX,
                    portfolio?.personal?.coverPhotoPositionY ?? portfolio?.personal?.desktopPhotoPositionY
                  )}
                  onError={() => {
                    setFailedUrls((prev) =>
                      prev.includes(displayPhotoSrc) ? prev : [...prev, displayPhotoSrc]
                    );
                  }}
                />
                <div className="absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t-2 border-r-2 border-white/70 pointer-events-none" />
                <div className="absolute bottom-2.5 left-2.5 w-3.5 h-3.5 border-b-2 border-l-2 border-white/70 pointer-events-none" />
                <div className="absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b-2 border-r-2 border-white/70 pointer-events-none" />
              </div>

              {/* Lower Plaque inside Frame */}
              <div className="pt-1.5 border-t-2 border-dashed border-[var(--divider)] flex items-center justify-between font-mono text-xs font-bold">
                <span className="font-signature text-2xl sm:text-[1.7rem] font-bold tracking-wide italic text-[var(--foreground)] leading-none rotate-[-1deg]">
                  {portfolio?.personal?.desktopPhotoSignature || portfolio?.personal?.name || "Harsh Aryan"}
                </span>
                {Boolean((portfolio?.personal?.desktopPhotoTag || "").trim()) && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#FDE047]/25 dark:bg-[#FDE047]/15 border border-[#854D0E]/30 dark:border-[#FDE047]/40 text-[var(--highlight-text)] font-black uppercase text-[10.5px] animate-doodle-float-reverse transition-transform hover:scale-105">
                    {portfolio?.personal?.desktopPhotoTag?.trim()}
                  </span>
                )}
              </div>
            </div>
          );

          const identityNode = (
            <div
              className={`flex flex-col space-y-3 lg:space-y-3.5 ${
                isCentered ? "items-center text-center max-w-2xl mx-auto" : "items-start text-left"
              }`}
            >
              {/* Sleek Editorial Eyebrow Affiliation Badge */}
              <CoverAffiliationBadge personal={portfolio?.personal} compact={isCentered} />

              {/* Configurable Display Name with Curved Hand-Drawn Underline */}
              <div className="pb-1">
                <CoverHeroName
                  personal={portfolio?.personal}
                  isDark={isDark}
                  align={isCentered ? "center" : "left"}
                  adaptiveColor={photoPalette.dominant}
                  adaptiveSecondaryColor={photoPalette.secondary}
                />
              </div>

              {/* Concise Description / Headline */}
              <p
                className={`text-[14.5px] sm:text-[15.5px] lg:text-[16.5px] font-medium text-[var(--muted-foreground)] leading-relaxed ${
                  isCentered ? "max-w-[560px]" : "max-w-[520px]"
                }`}
                style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
              >
                {portfolio?.personal?.desktopHeadline || portfolio?.personal?.headline || "Exploring Data Science, Machine Learning Foundations & Scientific Computing"}
              </p>

              {/* Navigation Actions */}
              <nav
                aria-label="Cover quick navigation"
                className={`flex flex-wrap items-center gap-1.5 sm:gap-2 pt-1 ${
                  isCentered ? "justify-center" : "justify-start"
                }`}
              >
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    if (isPreview) return;
                    closeCover();
                    setTimeout(() => {
                      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                    }, 380);
                  }}
                  className="dcf-btn is-projects is-solid cursor-pointer"
                >
                  <DoodleIcon kind="bolt" size={14} isDark={isDark} />
                  <span>{portfolio?.personal?.desktopProjectsBtnText || "Explore Projects"}</span>
                  <span className="dcf-btn-arrow" aria-hidden="true">↗</span>
                </a>

                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    if (isPreview) return;
                    closeCover();
                    setTimeout(() => {
                      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                    }, 380);
                  }}
                  className="dcf-btn is-about is-outline cursor-pointer"
                >
                  <DoodleIcon kind="star" size={14} isDark={isDark} />
                  <span>{portfolio?.personal?.desktopAboutBtnText || "About & Story"}</span>
                </a>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    if (isPreview) return;
                    closeCover();
                    setTimeout(() => {
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }, 380);
                  }}
                  className="dcf-btn is-contact is-outline cursor-pointer"
                >
                  <DoodleIcon kind="plane" size={14} isDark={isDark} />
                  <span>{portfolio?.personal?.desktopContactBtnText || "Contact Desk"}</span>
                </a>

                {validResumeUrl && (
                  <a
                    href={validResumeUrl}
                    target={validResumeUrl.startsWith("http") ? "_blank" : undefined}
                    rel={validResumeUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                    onClick={(e) => {
                      if (isPreview) e.preventDefault();
                    }}
                    aria-label="View Résumé"
                    className="dcf-btn is-resume cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>View Résumé</span>
                    <span className="dcf-btn-arrow text-[11px]" aria-hidden="true">↗</span>
                  </a>
                )}
              </nav>

              {/* Daily Spark Quote Box (Hidden in ultra-compact centered mode if screen tight, kept crisp otherwise) */}
              {!isCentered && (
                <div className="w-full max-w-xl pt-0.5">
                  <DailySpark
                    isDark={isDark}
                    previewData={previewData}
                    previewDayIndex={previewDayIndex}
                    isPreview={isPreview}
                  />
                </div>
              )}
            </div>
          );

          return (
            <div className="relative z-20 w-full max-w-5xl xl:max-w-[1140px] mx-auto flex flex-col items-center justify-center my-auto gap-5 lg:gap-6 py-2 sm:py-3 px-4 sm:px-8 pointer-events-none [&>*]:pointer-events-auto">
              {isCentered ? (
                <div className="flex flex-col items-center gap-4">
                  {polaroidNode}
                  {identityNode}
                </div>
              ) : (
                <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-center justify-center">
                  <div className={`md:col-span-5 flex justify-center ${isReversed ? "md:order-2" : "md:order-1"}`}>
                    {polaroidNode}
                  </div>
                  <div className={`md:col-span-7 ${isReversed ? "md:order-1" : "md:order-2"}`}>
                    {identityNode}
                  </div>
                </div>
              )}

              {/* Centered Primary Anchor CTA Above The Curious Lab */}
              <div className="pt-0.5 flex justify-center select-none">
                <button
                  type="button"
                  onClick={triggerLeave}
                  className="dcf-enter-cta-btn group cursor-pointer select-none"
                  aria-label="Enter portfolio"
                >
                  <span className="dcf-enter-cta-label">
                    {portfolio?.personal?.desktopCtaTitle || "ENTER PORTFOLIO"}
                  </span>
                  <span className="dcf-enter-cta-icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 16 16"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M8 2.5 L8 13 M3.5 8.5 L8 13 L12.5 8.5" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          );
        })()}
      </div>

      {/* ── BOTTOM PLAYFUL DOODLE SKILL PLAYGROUND (Anchored at bottom of cover) ── */}
      <CoverSkillPlayground
        personal={portfolio?.personal}
        isDark={isDark}
        isPreview={isPreview}
      />
    </div>
  )
}

