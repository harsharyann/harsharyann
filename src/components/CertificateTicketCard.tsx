"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { Certificate, LaurelItem } from "@/data/portfolioData"
import {
  ArrowUpRight,
  Award,
  Bookmark,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Lightbulb,
  Mic,
  Newspaper,
  Rocket,
  ShieldCheck,
  Sparkles,
  Trophy,
  X,
  ZoomIn,
} from "lucide-react"
import {
  formatGoogleDriveImageUrl,
  formatGoogleDriveThumbnailUrl,
  isGoogleDriveUrl,
} from "@/lib/googleDrive"
import { TicketVariant } from "@/components/ui/engraved-ticket"
import {
  contrastInk,
  hexToRgba,
  resolveTicketAccent,
  TicketBarcode,
  TicketFrameCard,
} from "@/components/ui/ticket-plate"

export function formatVerificationText(cert: Certificate): string {
  if (cert.verificationSource && cert.verificationSource.trim()) {
    const s = cert.verificationSource.trim()
    return s.toLowerCase().startsWith("verified by") ? s : `Verified by ${s}`
  }
  if (cert.issuer && cert.issuer.trim()) {
    return `Verified by ${cert.issuer.trim()}`
  }
  return "Verified Credential"
}

export function getLaurelTypeMeta(type: string) {
  const norm = (type || "").toLowerCase().trim()
  switch (norm) {
    case "award":
      return { label: "Award & Laurel", tabLabel: "AWARDS", icon: <Trophy className="w-3.5 h-3.5 shrink-0" /> }
    case "paper":
      return { label: "Research Paper", tabLabel: "RESEARCH PAPERS", icon: <FileText className="w-3.5 h-3.5 shrink-0" /> }
    case "book":
      return { label: "Published Book", tabLabel: "BOOKS & CHAPTERS", icon: <BookOpen className="w-3.5 h-3.5 shrink-0" /> }
    case "patent":
      return { label: "Patent & IP", tabLabel: "PATENTS", icon: <Lightbulb className="w-3.5 h-3.5 shrink-0" /> }
    case "fellowship":
      return { label: "Fellowship / Grant", tabLabel: "FELLOWSHIPS", icon: <Award className="w-3.5 h-3.5 shrink-0" /> }
    case "talk":
      return { label: "Keynote / Talk", tabLabel: "TALKS", icon: <Mic className="w-3.5 h-3.5 shrink-0" /> }
    case "hackathon":
      return { label: "Hackathon / Win", tabLabel: "HACKATHONS", icon: <Rocket className="w-3.5 h-3.5 shrink-0" /> }
    case "article":
      return { label: "Article & Press", tabLabel: "ARTICLES", icon: <Newspaper className="w-3.5 h-3.5 shrink-0" /> }
    default:
      return {
        label: type ? type.charAt(0).toUpperCase() + type.slice(1) : "Recognition",
        tabLabel: (type || "ENTRY").toUpperCase(),
        icon: <Sparkles className="w-3.5 h-3.5 shrink-0" />,
      }
  }
}

function useCertificateImage(rawUrl: string | undefined) {
  const candidates = React.useMemo(() => {
    const trimmed = (rawUrl || "").trim()
    if (!trimmed) return []
    if (isGoogleDriveUrl(trimmed)) {
      const thumb = formatGoogleDriveThumbnailUrl(trimmed, 1200)
      const direct = formatGoogleDriveImageUrl(trimmed)
      return [direct, thumb, `/api/proxy-image?url=${encodeURIComponent(direct)}`].filter(Boolean)
    }
    return [trimmed]
  }, [rawUrl])

  const [state, setState] = React.useState<{ url: string; attempt: number }>({
    url: rawUrl || "",
    attempt: 0,
  })
  const attempt = state.url === (rawUrl || "") ? state.attempt : 0

  const src = attempt < candidates.length ? candidates[attempt] : null
  const onError = () =>
    setState((prev) => ({
      url: rawUrl || "",
      attempt: prev.url === (rawUrl || "") ? prev.attempt + 1 : 1,
    }))

  return { src, onError, hasAny: candidates.length > 0 }
}

function EngravedSealPreview({
  cert,
  index,
  accent,
  isCrimson,
}: {
  cert: Certificate
  index: number
  accent: string
  isCrimson: boolean
}) {
  const num = String(index + 1).padStart(2, "0")
  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center p-5 text-center select-none overflow-hidden"
      style={{ backgroundColor: isCrimson ? "#151624" : "#f8fafc" }}
    >
      <div
        className="w-24 h-24 rounded-full flex items-center justify-center relative"
        style={{
          border: `2px solid ${accent}`,
          boxShadow: `inset 0 0 0 5px ${isCrimson ? "#151624" : "#f8fafc"}, inset 0 0 0 6px ${accent}`,
        }}
      >
        <Award className="w-9 h-9" style={{ color: accent }} />
      </div>
      <div className="mt-3 space-y-0.5">
        <div className="font-mono text-[9.5px] font-black uppercase tracking-[0.2em]" style={{ color: accent }}>
          OFFICIAL SEAL · Nº {num}
        </div>
        <div
          className={`font-mono text-[10px] font-bold uppercase tracking-[0.08em] line-clamp-1 ${
            isCrimson ? "text-stone-300" : "text-stone-700"
          }`}
        >
          {cert.issuer}
        </div>
      </div>
    </div>
  )
}

export interface CertificateTicketCardProps {
  certificate: Certificate
  index: number
  total?: number
  variant: TicketVariant
  layout?: "featured" | "grid"
  sectionAccent?: string
  showBarcode?: boolean
  showSplats?: boolean
  tilt?: number
  onInspect: (cert: Certificate, index: number) => void
  className?: string
}

export function CertificateTicketCard({
  certificate,
  index,
  total,
  variant,
  layout = "featured",
  sectionAccent,
  showBarcode = true,
  showSplats = false,
  tilt = 3.5,
  onInspect,
  className = "",
}: CertificateTicketCardProps) {
  const [hovered, setHovered] = React.useState(false)
  const { src, onError } = useCertificateImage(certificate.imageUrl)

  const isCrimson = variant === "crimson"
  const accent = resolveTicketAccent(certificate.category, certificate.color, variant, index, sectionAccent)
  const badgeFg = contrastInk(accent)
  const num = String(index + 1).padStart(2, "0")
  const totalStr = total ? String(total).padStart(2, "0") : ""
  const barcodeText = certificate.credentialId || `${certificate.id}-${num}`

  const textPrimary = isCrimson ? "text-white" : "text-black"
  const textMuted = isCrimson ? "text-stone-300" : "text-stone-700"
  const textFaint = isCrimson ? "text-stone-400" : "text-stone-500"
  const borderInk = isCrimson ? "border-white/80" : "border-black"
  const ruleStyle: React.CSSProperties = {
    borderColor: isCrimson ? hexToRgba(accent, 0.4) : "rgba(0,0,0,0.22)",
  }

  const skills = certificate.skillsLearned || []

  if (layout === "featured") {
    return (
      <div className="relative pt-2">
        {/* Tilted washi tape sticker */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-0.5 left-12 z-30 w-20 h-4.5 rounded-[2px] border border-dashed border-black/45 dark:border-white/45 -rotate-[2deg] shadow-[1.5px_1.5px_0_rgba(0,0,0,0.18)]"
          style={{
            background: `repeating-linear-gradient(-45deg, ${hexToRgba(accent, 0.48)}, ${hexToRgba(accent, 0.48)} 5px, ${hexToRgba(accent, 0.25)} 5px, ${hexToRgba(accent, 0.25)} 10px)`,
          }}
        />

        <TicketFrameCard
          id={certificate.id}
          variant={variant}
          seedKey={`cert-${certificate.id}-${certificate.title}`}
          accent={accent}
          cornerRadius={28}
          plateMask="left"
          plateOpacity={isCrimson ? 0.34 : 0.22}
          splats={showSplats ? (isCrimson ? 1 : 2) : 0}
          tilt={tilt}
          onHoverChange={setHovered}
          className={`w-full ${className}`}
          contentClassName="flex flex-col lg:flex-row min-h-[340px]"
        >
          {/* LEFT PREVIEW ZONE — pinned polaroid/sketchbook framed certificate */}
          <div
            className="relative lg:w-[44%] shrink-0 p-5 sm:p-7 flex flex-col justify-between gap-4 border-b-2 lg:border-b-0 lg:border-r-2 border-dashed"
            style={ruleStyle}
          >
            <span
              aria-hidden="true"
              className="hidden lg:block absolute top-3 -right-[5px] w-2 h-2 rounded-full pointer-events-none border border-black"
              style={{ backgroundColor: accent }}
            />
            <span
              aria-hidden="true"
              className="hidden lg:block absolute bottom-3 -right-[5px] w-2 h-2 rounded-full pointer-events-none border border-black"
              style={{ backgroundColor: accent }}
            />

            <button
              type="button"
              onClick={() => onInspect(certificate, index)}
              className={`group/preview relative w-full aspect-[16/10] p-2 rounded-2xl border-2 ${borderInk} cursor-pointer text-left transition-all duration-300 ease-out hover:-translate-y-1 hover:-rotate-[0.6deg] ${
                isCrimson ? "bg-[#181a28]" : "bg-white"
              }`}
              style={{
                boxShadow: isCrimson ? `5px 5px 0 ${accent}` : "5px 5px 0 #000000",
              }}
              aria-label={`Inspect certificate: ${certificate.title}`}
            >
              {/* Vintage photo-album corner mount brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1 left-1 w-3.5 h-3.5 border-t-[2.5px] border-l-[2.5px] rounded-tl-md z-20 transition-all duration-300 group-hover/preview:w-4.5 group-hover/preview:h-4.5"
                style={{ borderColor: accent }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1 right-1 w-3.5 h-3.5 border-t-[2.5px] border-r-[2.5px] rounded-tr-md z-20 transition-all duration-300 group-hover/preview:w-4.5 group-hover/preview:h-4.5"
                style={{ borderColor: accent }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 left-1 w-3.5 h-3.5 border-b-[2.5px] border-l-[2.5px] rounded-bl-md z-20 transition-all duration-300 group-hover/preview:w-4.5 group-hover/preview:h-4.5"
                style={{ borderColor: accent }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 right-1 w-3.5 h-3.5 border-b-[2.5px] border-r-[2.5px] rounded-br-md z-20 transition-all duration-300 group-hover/preview:w-4.5 group-hover/preview:h-4.5"
                style={{ borderColor: accent }}
              />

              <div className="relative w-full h-full overflow-hidden rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#0e0f15]">
                {src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={src}
                    alt={certificate.title}
                    onError={onError}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover/preview:scale-[1.04]"
                  />
                ) : (
                  <EngravedSealPreview cert={certificate} index={index} accent={accent} isCrimson={isCrimson} />
                )}

                {/* Glossy diagonal lamination sheen sweep on hover (never dims the certificate!) */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover/preview:translate-x-full transition-transform duration-700 ease-out"
                  style={{
                    background:
                      "linear-gradient(115deg, rgba(255,255,255,0) 25%, rgba(255,255,255,0.34) 50%, rgba(255,255,255,0) 75%)",
                  }}
                />

                {/* Sleek bottom-right floating loupe pill (keeps center & name 100% unobstructed!) */}
                <span
                  className={`absolute bottom-2.5 right-2.5 z-10 px-3 py-1 rounded-full border-2 ${borderInk} font-mono text-[9.5px] font-black uppercase tracking-[0.1em] inline-flex items-center gap-1.5 transition-all duration-200 translate-y-1 opacity-90 group-hover/preview:translate-y-0 group-hover/preview:opacity-100 group-hover/preview:scale-105`}
                  style={{
                    backgroundColor: isCrimson ? "#11121c" : "#ffffff",
                    color: isCrimson ? "#f8fafc" : "#000000",
                    boxShadow: isCrimson ? `2px 2px 0 ${accent}` : "2px 2px 0 #000000",
                  }}
                >
                  <ZoomIn className="w-3 h-3" style={{ color: accent }} />
                  <span>Zoom</span>
                </span>
              </div>
            </button>

            <div className={`flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em] ${textMuted}`}>
              <span className="inline-flex items-center gap-1.5 truncate">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} />
                <span className="truncate">{formatVerificationText(certificate)}</span>
              </span>
              <span className={`shrink-0 ${textFaint}`}>{certificate.issueDate}</span>
            </div>
          </div>

          {/* RIGHT BLOCK */}
          <div className="flex-1 p-5 sm:p-7 flex flex-col justify-between gap-5">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-3.5 border-b-2 border-dashed" style={ruleStyle}>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`px-2.5 py-0.5 rounded-full border-2 ${borderInk} font-mono text-[10px] font-black uppercase tracking-[0.1em]`}
                    style={{
                      backgroundColor: accent,
                      color: badgeFg,
                      boxShadow: isCrimson ? "2px 2px 0 #fff" : "2px 2px 0 #000",
                    }}
                  >
                    CRED · Nº {num}
                  </span>
                  <span className={`font-mono text-[10px] font-bold uppercase tracking-[0.1em] ${textMuted}`}>
                    {certificate.category}
                  </span>
                </div>
                {certificate.credentialId && (
                  <div className={`font-mono text-[10px] tracking-[0.04em] ${textFaint}`}>
                    ID: {certificate.credentialId}
                  </div>
                )}
              </div>

              {showBarcode && (
                <div className="w-[132px] shrink-0">
                  <div className={textPrimary}>
                    <TicketBarcode code={barcodeText} width={132} height={13} accent={accent} active={hovered} />
                  </div>
                  <div className={`mt-1 flex justify-between font-mono text-[8.5px] font-black uppercase tracking-[0.12em] ${textFaint}`}>
                    <span>{hovered ? "VERIFIED" : "ISSUED"}</span>
                    <span>{totalStr ? `${num}/${totalStr}` : `Nº ${num}`}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-2.5">
              <h3 className={`text-2xl sm:text-3xl font-black uppercase tracking-[-0.02em] leading-[1.04] ${textPrimary}`}>
                {certificate.title}
              </h3>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.06em]" style={{ color: accent }}>
                ISSUED BY {certificate.issuer}
              </p>
              {certificate.description && (
                <p className={`text-xs sm:text-[13px] leading-relaxed ${textMuted} line-clamp-3`}>
                  {certificate.description}
                </p>
              )}
            </div>

            <div
              className="pt-4 border-t-2 border-dashed flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              style={ruleStyle}
            >
              <div className="flex flex-wrap gap-1.5">
                {skills.slice(0, 4).map((skill) => (
                  <span
                    key={skill}
                    className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold uppercase border-[1.5px] ${
                      isCrimson
                        ? "border-white/30 text-stone-200 bg-white/[0.06]"
                        : "border-black/80 text-black bg-white shadow-[1.5px_1.5px_0_rgba(0,0,0,0.85)]"
                    }`}
                  >
                    {skill}
                  </span>
                ))}
                {skills.length > 4 && (
                  <span className={`px-1 py-0.5 font-mono text-[10px] font-black ${textFaint}`}>
                    +{skills.length - 4}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onInspect(certificate, index)}
                  className={`px-3.5 py-2 rounded-xl font-mono text-[10.5px] font-black uppercase tracking-[0.08em] inline-flex items-center gap-1.5 border-2 transition-all hover:-translate-y-0.5 cursor-pointer ${
                    isCrimson
                      ? "bg-white text-black border-white shadow-[3px_3px_0_rgba(255,255,255,0.4)]"
                      : "bg-black text-white border-black"
                  }`}
                  style={!isCrimson ? { boxShadow: `3px 3px 0 ${accent}` } : undefined}
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>Inspect</span>
                </button>

                {certificate.credentialUrl && (
                  <a
                    href={certificate.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`px-3.5 py-2 rounded-xl font-mono text-[10.5px] font-black uppercase tracking-[0.08em] inline-flex items-center gap-1 border-2 ${borderInk} transition-all hover:-translate-y-0.5`}
                    style={{
                      backgroundColor: accent,
                      color: badgeFg,
                      boxShadow: isCrimson ? "3px 3px 0 #fff" : "3px 3px 0 #000",
                    }}
                  >
                    <span>Verify</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </TicketFrameCard>
      </div>
    )
  }

  // GRID LAYOUT
  return (
    <div className="relative pt-2 h-full">
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-0.5 right-7 z-30 w-14 h-3.5 rounded-[2px] border border-dashed border-black/45 dark:border-white/45 rotate-[2.5deg]"
        style={{
          background: `repeating-linear-gradient(-45deg, ${hexToRgba(accent, 0.45)}, ${hexToRgba(accent, 0.45)} 4px, ${hexToRgba(accent, 0.2)} 4px, ${hexToRgba(accent, 0.2)} 8px)`,
        }}
      />

      <TicketFrameCard
        id={certificate.id}
        variant={variant}
        seedKey={`cert-${certificate.id}-${certificate.title}`}
        accent={accent}
        cornerRadius={18}
        plateMask="edges"
        plateOpacity={isCrimson ? 0.3 : 0.2}
        splats={showSplats ? 1 : 0}
        tilt={tilt}
        onHoverChange={setHovered}
        className={`h-full ${className}`}
        contentClassName="p-4 sm:p-5 flex flex-col justify-between gap-4"
      >
        <div className="space-y-3.5">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b-2 border-dashed" style={ruleStyle}>
            <span
              className={`px-2 py-0.5 rounded-full border-2 ${borderInk} font-mono text-[9.5px] font-black uppercase tracking-[0.1em]`}
              style={{ backgroundColor: accent, color: badgeFg }}
            >
              Nº {num}
            </span>
            {showBarcode && (
              <div className="w-[82px]">
                <div className={textPrimary}>
                  <TicketBarcode code={barcodeText} width={82} height={10} accent={accent} active={hovered} />
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onInspect(certificate, index)}
            className={`group/preview relative w-full aspect-[16/10] p-1.5 cursor-pointer rounded-xl border-2 ${borderInk} block transition-all duration-300 hover:-translate-y-0.5 hover:-rotate-[0.5deg] ${
              isCrimson ? "bg-[#181a28]" : "bg-white"
            }`}
            style={{ boxShadow: isCrimson ? `3px 3px 0 ${accent}` : "3px 3px 0 #000" }}
            aria-label={`Inspect certificate: ${certificate.title}`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0.5 left-0.5 w-2.5 h-2.5 border-t-2 border-l-2 rounded-tl-sm z-20"
              style={{ borderColor: accent }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0.5 right-0.5 w-2.5 h-2.5 border-t-2 border-r-2 rounded-tr-sm z-20"
              style={{ borderColor: accent }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0.5 left-0.5 w-2.5 h-2.5 border-b-2 border-l-2 rounded-bl-sm z-20"
              style={{ borderColor: accent }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0.5 right-0.5 w-2.5 h-2.5 border-b-2 border-r-2 rounded-br-sm z-20"
              style={{ borderColor: accent }}
            />
            <div className="relative w-full h-full overflow-hidden rounded-lg border border-black/15 dark:border-white/15 bg-white dark:bg-[#0e0f15]">
              {src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={src}
                  alt={certificate.title}
                  onError={onError}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover/preview:scale-[1.04]"
                />
              ) : (
                <EngravedSealPreview cert={certificate} index={index} accent={accent} isCrimson={isCrimson} />
              )}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full group-hover/preview:translate-x-full transition-transform duration-700 ease-out"
                style={{
                  background:
                    "linear-gradient(115deg, rgba(255,255,255,0) 25%, rgba(255,255,255,0.34) 50%, rgba(255,255,255,0) 75%)",
                }}
              />
              <span
                className={`absolute bottom-2 right-2 z-10 px-2 py-0.5 rounded-full border-[1.5px] ${borderInk} font-mono text-[8.5px] font-black uppercase inline-flex items-center gap-1 transition-all duration-200 group-hover/preview:scale-105`}
                style={{
                  backgroundColor: isCrimson ? "#11121c" : "#ffffff",
                  color: isCrimson ? "#f8fafc" : "#000000",
                }}
              >
                <ZoomIn className="w-2.5 h-2.5" style={{ color: accent }} />
                <span>Zoom</span>
              </span>
            </div>
          </button>

          <div className="space-y-1">
            <div className={`font-mono text-[9.5px] font-bold uppercase tracking-[0.08em] ${textFaint}`}>
              {certificate.category} · {certificate.issueDate}
            </div>
            <h4 className={`text-base sm:text-lg font-black uppercase tracking-[-0.02em] leading-snug line-clamp-2 ${textPrimary}`}>
              {certificate.title}
            </h4>
            <div className="font-mono text-[10.5px] font-bold truncate" style={{ color: accent }}>
              {certificate.issuer}
            </div>
          </div>
        </div>

        <div className="pt-3 border-t-2 border-dashed flex items-center justify-between gap-2" style={ruleStyle}>
          <button
            type="button"
            onClick={() => onInspect(certificate, index)}
            className={`font-mono text-[10px] font-black uppercase tracking-[0.08em] inline-flex items-center gap-1 cursor-pointer hover:underline ${textPrimary}`}
          >
            <ZoomIn className="w-3 h-3" style={{ color: accent }} />
            <span>Inspect</span>
          </button>

          {certificate.credentialUrl && (
            <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[10px] font-black uppercase tracking-[0.08em] inline-flex items-center gap-1 hover:underline"
              style={{ color: accent }}
            >
              <span>Verify</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          )}
        </div>
      </TicketFrameCard>
    </div>
  )
}

export function LaurelTicketCard({
  item,
  index,
  variant,
  isExpanded,
  onToggleExpand,
  sectionAccent,
  showBarcode = true,
  showSplats = false,
  tilt = 3.5,
  className = "",
}: {
  item: LaurelItem
  index: number
  variant: TicketVariant
  isExpanded: boolean
  onToggleExpand: () => void
  sectionAccent?: string
  showBarcode?: boolean
  showSplats?: boolean
  tilt?: number
  className?: string
}) {
  const [hovered, setHovered] = React.useState(false)
  const meta = getLaurelTypeMeta(item.type || "award")
  const isCrimson = variant === "crimson"
  const accent = resolveTicketAccent(item.type, item.color, variant, index, sectionAccent)
  const badgeFg = contrastInk(accent)
  const num = String(index + 1).padStart(2, "0")
  const barcodeText = `${item.id}-${item.date || num}`
  const hasLongDesc = Boolean(item.description && item.description.length > 130)

  const textPrimary = isCrimson ? "text-white" : "text-black"
  const textMuted = isCrimson ? "text-stone-300" : "text-stone-700"
  const textFaint = isCrimson ? "text-stone-400" : "text-stone-500"
  const borderInk = isCrimson ? "border-white/80" : "border-black"
  const ruleStyle: React.CSSProperties = {
    borderColor: isCrimson ? hexToRgba(accent, 0.4) : "rgba(0,0,0,0.22)",
  }

  return (
    <div className="relative pt-2 h-full">
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-0.5 right-6 z-30 w-14 h-3.5 rounded-[2px] border border-dashed border-black/45 dark:border-white/45 rotate-[2deg]"
        style={{
          background: `repeating-linear-gradient(-45deg, ${hexToRgba(accent, 0.45)}, ${hexToRgba(accent, 0.45)} 4px, ${hexToRgba(accent, 0.2)} 4px, ${hexToRgba(accent, 0.2)} 8px)`,
        }}
      />

      <TicketFrameCard
        variant={variant}
        seedKey={`laurel-${item.id}-${item.title}`}
        accent={accent}
        cornerRadius={18}
        plateMask="corners"
        plateOpacity={isCrimson ? 0.34 : 0.22}
        splats={showSplats ? 1 : 0}
        tilt={tilt}
        onHoverChange={setHovered}
        className={`h-full ${className}`}
        contentClassName="p-5 flex flex-col justify-between gap-4"
      >
        <div className="space-y-3.5">
          <div className="flex items-start justify-between gap-3 pb-3 border-b-2 border-dashed" style={ruleStyle}>
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className={`font-mono text-[10px] font-black ${textFaint}`}>#{num}</span>
                <span
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono text-[9.5px] font-black uppercase border-[1.5px]"
                  style={{
                    borderColor: accent,
                    color: accent,
                    backgroundColor: hexToRgba(accent, isCrimson ? 0.14 : 0.08),
                  }}
                >
                  {meta.icon}
                  <span>{meta.label}</span>
                </span>
              </div>
              {(item.date || item.badge) && (
                <div className={`font-mono text-[9.5px] font-bold uppercase flex items-center gap-2 flex-wrap ${textFaint}`}>
                  {item.date && <span>{item.date}</span>}
                  {item.badge && (
                    <span
                      className={`px-2 py-0.5 rounded-full border ${
                        isCrimson ? "border-white/25 text-stone-200" : "border-black/25 text-stone-800"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
              )}
            </div>

            {showBarcode && (
              <div className="w-[70px] shrink-0 pt-0.5">
                <div className={textPrimary}>
                  <TicketBarcode code={barcodeText} width={70} height={11} accent={accent} active={hovered} />
                </div>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <h4 className={`text-base sm:text-[18px] font-black uppercase tracking-[-0.02em] leading-snug ${textPrimary}`}>
              {item.title}
            </h4>

            {item.roleOrAward && (
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg border-2 ${borderInk} font-mono text-[10.5px] font-black uppercase`}
                style={{
                  backgroundColor: accent,
                  color: badgeFg,
                  boxShadow: isCrimson ? "1.5px 1.5px 0 #fff" : "1.5px 1.5px 0 #000",
                }}
              >
                <span>✦</span>
                <span>{item.roleOrAward}</span>
              </span>
            )}
          </div>

          {item.description && (
            <div className="space-y-1.5">
              <p className={`font-mono text-xs leading-relaxed ${textMuted} ${isExpanded ? "" : "line-clamp-3"}`}>
                {item.description}
              </p>
              {hasLongDesc && (
                <button
                  type="button"
                  onClick={onToggleExpand}
                  className="font-mono text-[10px] font-black uppercase underline decoration-dotted underline-offset-4 hover:opacity-75 cursor-pointer"
                  style={{ color: accent }}
                >
                  {isExpanded ? "Show less ↑" : "Read full note ↓"}
                </button>
              )}
            </div>
          )}
        </div>

        <div className="pt-3 border-t-2 border-dashed space-y-2.5" style={ruleStyle}>
          {item.issuerOrPublisher && (
            <div className={`flex items-center gap-1.5 font-mono text-[10.5px] font-bold ${textMuted}`}>
              <Bookmark className="w-3 h-3 shrink-0" style={{ color: accent }} />
              <span className="truncate">{item.issuerOrPublisher}</span>
            </div>
          )}

          {item.link && (
            <a
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className={`w-full py-2 px-3 rounded-xl font-mono text-[10.5px] font-black uppercase tracking-[0.08em] flex items-center justify-center gap-1.5 border-2 ${borderInk} transition-all hover:-translate-y-0.5`}
              style={{
                backgroundColor: accent,
                color: badgeFg,
                boxShadow: isCrimson ? "2.5px 2.5px 0 #fff" : "2.5px 2.5px 0 #000",
              }}
            >
              <span>
                {item.type === "award"
                  ? "View Award Credential"
                  : item.type === "paper"
                    ? "Read Research Paper"
                    : item.type === "book"
                      ? "View Publication / Book"
                      : `Explore ${meta.label}`}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </TicketFrameCard>
    </div>
  )
}

export function CertificateLightboxModal({
  certificate,
  index,
  variant,
  sectionAccent,
  onClose,
}: {
  certificate: Certificate | null
  index: number
  variant: TicketVariant
  sectionAccent?: string
  onClose: () => void
}) {
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )
  const [copied, setCopied] = React.useState(false)
  const { src, onError } = useCertificateImage(certificate?.imageUrl)

  React.useEffect(() => {
    if (!certificate) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [certificate, onClose])

  if (!mounted || !certificate) return null

  const isCrimson = variant === "crimson"
  const accent = resolveTicketAccent(certificate.category, certificate.color, variant, index, sectionAccent)
  const badgeFg = contrastInk(accent)
  const num = String(index + 1).padStart(2, "0")
  const borderInk = isCrimson ? "border-white/80" : "border-black"

  const handleCopyId = async () => {
    if (!certificate.credentialId) return
    try {
      await navigator.clipboard.writeText(certificate.credentialId)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard unavailable in some environments
    }
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Certificate inspection: ${certificate.title}`}
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <TicketFrameCard
          variant={variant}
          seedKey={`modal-${certificate.id}`}
          accent={accent}
          cornerRadius={24}
          plateMask="edges"
          plateOpacity={isCrimson ? 0.28 : 0.18}
          splats={0}
          tilt={0}
          contentClassName="p-5 sm:p-8 space-y-5"
        >
          <div
            className="flex items-start justify-between gap-4 pb-4 border-b-2 border-dashed"
            style={{ borderColor: isCrimson ? hexToRgba(accent, 0.4) : "rgba(0,0,0,0.22)" }}
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 font-mono text-[10px] font-black uppercase tracking-[0.14em]">
                <span style={{ color: accent }}>CREDENTIAL · Nº {num}</span>
                <span className="opacity-45">|</span>
                <span className="opacity-70">{certificate.category}</span>
              </div>
              <h3 className="text-xl sm:text-3xl font-black uppercase tracking-tight leading-tight">
                {certificate.title}
              </h3>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.04em] opacity-75">
                {certificate.issuer} · {certificate.issueDate}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close inspection modal"
              className={`p-2 rounded-xl border-2 transition-colors cursor-pointer shrink-0 ${
                isCrimson
                  ? "border-white/50 text-white hover:bg-white hover:text-black"
                  : "border-black text-black hover:bg-black hover:text-white"
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            className={`w-full max-h-[55vh] overflow-hidden rounded-xl border-2 ${borderInk} flex items-center justify-center`}
            style={{ backgroundColor: isCrimson ? "#090a10" : "#f1f5f9" }}
          >
            {src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={src}
                alt={certificate.title}
                onError={onError}
                className="w-full max-h-[55vh] object-contain"
              />
            ) : (
              <div className="w-full aspect-[16/9]">
                <EngravedSealPreview cert={certificate} index={index} accent={accent} isCrimson={isCrimson} />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-5 items-end">
            <div className="space-y-2.5">
              {certificate.description && (
                <p className="text-xs sm:text-sm leading-relaxed opacity-85">{certificate.description}</p>
              )}
              {certificate.skillsLearned && certificate.skillsLearned.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {certificate.skillsLearned.map((s) => (
                    <span
                      key={s}
                      className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold uppercase border-[1.5px] ${
                        isCrimson ? "border-white/30" : "border-black/80 bg-white shadow-[1px_1px_0_#000]"
                      }`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {certificate.credentialId && (
                <button
                  type="button"
                  onClick={handleCopyId}
                  className={`px-3 py-2 rounded-xl font-mono text-[10.5px] font-black uppercase inline-flex items-center gap-1.5 border-2 cursor-pointer transition-all ${
                    isCrimson ? "border-white/40 hover:border-white" : "border-black hover:bg-stone-100"
                  }`}
                >
                  {copied ? <Check className="w-3.5 h-3.5" style={{ color: accent }} /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? "Copied ID" : certificate.credentialId}</span>
                </button>
              )}
              {certificate.credentialUrl && (
                <a
                  href={certificate.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`px-4 py-2 rounded-xl font-mono text-[10.5px] font-black uppercase tracking-[0.08em] inline-flex items-center gap-1.5 border-2 ${borderInk} transition-all hover:-translate-y-0.5`}
                  style={{
                    backgroundColor: accent,
                    color: badgeFg,
                    boxShadow: isCrimson ? "3px 3px 0 #fff" : "3px 3px 0 #000",
                  }}
                >
                  <span>Open Verification</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </TicketFrameCard>
      </div>
    </div>,
    document.body,
  )
}
