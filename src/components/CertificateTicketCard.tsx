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
      style={{
        backgroundColor: isCrimson ? "rgba(14,15,21,0.72)" : "rgba(246,242,234,0.78)",
      }}
    >
      <div
        className="w-24 h-24 rounded-full flex items-center justify-center relative"
        style={{
          border: `1.5px solid ${accent}`,
          boxShadow: `inset 0 0 0 5px ${isCrimson ? "#0e0f15" : "#f6f2ea"}, inset 0 0 0 6px ${accent}`,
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
            isCrimson ? "text-[#f4f0e8]/70" : "text-[#151413]/70"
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

  const textPrimary = isCrimson ? "text-[#f4f0e8]" : "text-[#151413]"
  const textMuted = isCrimson ? "text-[#f4f0e8]/72" : "text-[#151413]/72"
  const textFaint = isCrimson ? "text-[#f4f0e8]/52" : "text-[#151413]/52"
  const ruleStyle: React.CSSProperties = {
    borderColor: isCrimson ? hexToRgba(accent, 0.32) : "rgba(21,20,19,0.2)",
  }

  const skills = certificate.skillsLearned || []

  if (layout === "featured") {
    return (
      <TicketFrameCard
        id={certificate.id}
        variant={variant}
        seedKey={`cert-${certificate.id}-${certificate.title}`}
        accent={accent}
        cornerRadius={28}
        plateMask="left"
        plateOpacity={isCrimson ? 0.56 : 0.42}
        splats={showSplats ? (isCrimson ? 1 : 2) : 0}
        tilt={tilt}
        onHoverChange={setHovered}
        className={`w-full ${className}`}
        contentClassName="flex flex-col lg:flex-row min-h-[340px]"
      >
        {/* LEFT PLATE ZONE */}
        <div
          className="relative lg:w-[44%] shrink-0 p-5 sm:p-7 flex flex-col justify-between gap-4 border-b lg:border-b-0 lg:border-r border-dashed"
          style={ruleStyle}
        >
          <span
            aria-hidden="true"
            className="hidden lg:block absolute top-0 -right-[5px] w-[9px] h-[2px] pointer-events-none"
            style={{ backgroundColor: accent }}
          />
          <span
            aria-hidden="true"
            className="hidden lg:block absolute bottom-0 -right-[5px] w-[9px] h-[2px] pointer-events-none"
            style={{ backgroundColor: accent }}
          />

          <button
            type="button"
            onClick={() => onInspect(certificate, index)}
            className="group/preview relative w-full aspect-[16/10] overflow-hidden cursor-pointer border text-left transition-transform duration-300 hover:scale-[1.01]"
            style={{
              borderColor: isCrimson ? "rgba(244,240,232,0.22)" : "rgba(21,20,19,0.24)",
              boxShadow: isCrimson
                ? "0 8px 20px rgba(0,0,0,0.45)"
                : "4px 4px 0 rgba(21,20,19,0.12)",
            }}
            aria-label={`Inspect certificate: ${certificate.title}`}
          >
            {src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={src}
                alt={certificate.title}
                onError={onError}
                className="w-full h-full object-cover transition-transform duration-500 group-hover/preview:scale-105"
              />
            ) : (
              <EngravedSealPreview cert={certificate} index={index} accent={accent} isCrimson={isCrimson} />
            )}

            <div className="absolute inset-0 bg-black/55 opacity-0 group-hover/preview:opacity-100 transition-opacity duration-200 flex items-center justify-center">
              <span className="px-3.5 py-1.5 bg-[#f6f2ea] text-[#151413] font-mono text-[10.5px] font-black uppercase tracking-[0.16em] inline-flex items-center gap-1.5">
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Inspect Print</span>
              </span>
            </div>
          </button>

          <div className={`flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${textMuted}`}>
            <span className="inline-flex items-center gap-1.5 truncate">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} />
              <span className="truncate">{formatVerificationText(certificate)}</span>
            </span>
            <span className={`shrink-0 ${textFaint}`}>{certificate.issueDate}</span>
          </div>
        </div>

        {/* RIGHT TYPE BLOCK */}
        <div className="flex-1 p-5 sm:p-7 flex flex-col justify-between gap-5">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-3.5 border-b" style={ruleStyle}>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className="px-2 py-0.5 font-mono text-[10px] font-black uppercase tracking-[0.16em]"
                  style={{ backgroundColor: accent, color: badgeFg }}
                >
                  CRED · Nº {num}
                </span>
                <span className={`font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${textMuted}`}>
                  {certificate.category}
                </span>
              </div>
              {certificate.credentialId && (
                <div className={`font-mono text-[10px] tracking-[0.06em] ${textFaint}`}>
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
            <h3 className={`text-2xl sm:text-3xl font-black uppercase tracking-[-0.025em] leading-[1.02] ${textPrimary}`}>
              {certificate.title}
            </h3>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em]" style={{ color: accent }}>
              ISSUED BY {certificate.issuer}
            </p>
            {certificate.description && (
              <p className={`text-xs sm:text-[13px] leading-relaxed ${textMuted} line-clamp-3`}>
                {certificate.description}
              </p>
            )}
          </div>

          <div
            className="pt-4 border-t border-dashed flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            style={ruleStyle}
          >
            <div className="flex flex-wrap gap-1.5">
              {skills.slice(0, 4).map((skill) => (
                <span
                  key={skill}
                  className={`px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em] border ${
                    isCrimson
                      ? "border-[#f4f0e8]/20 text-[#f4f0e8]/80"
                      : "border-[#151413]/22 text-[#151413]/80"
                  }`}
                >
                  {skill}
                </span>
              ))}
              {skills.length > 4 && (
                <span className={`px-1 py-0.5 font-mono text-[10px] font-bold ${textFaint}`}>
                  +{skills.length - 4}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onInspect(certificate, index)}
                className={`px-3.5 py-2 font-mono text-[10.5px] font-black uppercase tracking-[0.14em] inline-flex items-center gap-1.5 border transition-all hover:-translate-y-0.5 cursor-pointer ${
                  isCrimson
                    ? "bg-[#f4f0e8] text-[#0e0f15] border-[#f4f0e8] hover:bg-white"
                    : "bg-[#151413] text-[#f6f2ea] border-[#151413] hover:bg-black"
                }`}
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Inspect</span>
              </button>

              {certificate.credentialUrl && (
                <a
                  href={certificate.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 font-mono text-[10.5px] font-black uppercase tracking-[0.14em] inline-flex items-center gap-1 border transition-all hover:-translate-y-0.5"
                  style={{ backgroundColor: accent, borderColor: accent, color: badgeFg }}
                >
                  <span>Verify</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </TicketFrameCard>
    )
  }

  // GRID LAYOUT
  return (
    <TicketFrameCard
      id={certificate.id}
      variant={variant}
      seedKey={`cert-${certificate.id}-${certificate.title}`}
      accent={accent}
      cornerRadius={18}
      plateMask="edges"
      plateOpacity={isCrimson ? 0.48 : 0.34}
      splats={showSplats ? 1 : 0}
      tilt={tilt}
      onHoverChange={setHovered}
      className={`h-full ${className}`}
      contentClassName="p-4 sm:p-5 flex flex-col justify-between gap-4"
    >
      <div className="space-y-3.5">
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b" style={ruleStyle}>
          <span
            className="px-2 py-0.5 font-mono text-[9.5px] font-black uppercase tracking-[0.14em]"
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
          className="group/preview relative w-full aspect-[16/10] overflow-hidden cursor-pointer border block"
          style={{ borderColor: isCrimson ? "rgba(244,240,232,0.2)" : "rgba(21,20,19,0.22)" }}
          aria-label={`Inspect certificate: ${certificate.title}`}
        >
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={certificate.title}
              onError={onError}
              className="w-full h-full object-cover transition-transform duration-500 group-hover/preview:scale-105"
            />
          ) : (
            <EngravedSealPreview cert={certificate} index={index} accent={accent} isCrimson={isCrimson} />
          )}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/preview:opacity-100 transition-opacity flex items-center justify-center">
            <span className="px-2.5 py-1 bg-[#f6f2ea] text-[#151413] font-mono text-[9.5px] font-black uppercase tracking-[0.14em] inline-flex items-center gap-1">
              <ZoomIn className="w-3 h-3" />
              <span>Inspect</span>
            </span>
          </div>
        </button>

        <div className="space-y-1">
          <div className={`font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] ${textFaint}`}>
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

      <div className="pt-3 border-t border-dashed flex items-center justify-between gap-2" style={ruleStyle}>
        <button
          type="button"
          onClick={() => onInspect(certificate, index)}
          className={`font-mono text-[10px] font-black uppercase tracking-[0.14em] inline-flex items-center gap-1 cursor-pointer hover:underline ${textPrimary}`}
        >
          <ZoomIn className="w-3 h-3" style={{ color: accent }} />
          <span>Inspect</span>
        </button>

        {certificate.credentialUrl && (
          <a
            href={certificate.credentialUrl}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-[10px] font-black uppercase tracking-[0.14em] inline-flex items-center gap-1 hover:underline"
            style={{ color: accent }}
          >
            <span>Verify</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        )}
      </div>
    </TicketFrameCard>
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

  const textPrimary = isCrimson ? "text-[#f4f0e8]" : "text-[#151413]"
  const textMuted = isCrimson ? "text-[#f4f0e8]/74" : "text-[#151413]/72"
  const textFaint = isCrimson ? "text-[#f4f0e8]/52" : "text-[#151413]/52"
  const ruleStyle: React.CSSProperties = {
    borderColor: isCrimson ? hexToRgba(accent, 0.32) : "rgba(21,20,19,0.2)",
  }

  return (
    <TicketFrameCard
      variant={variant}
      seedKey={`laurel-${item.id}-${item.title}`}
      accent={accent}
      cornerRadius={18}
      plateMask="corners"
      plateOpacity={isCrimson ? 0.52 : 0.34}
      splats={showSplats ? 1 : 0}
      tilt={tilt}
      onHoverChange={setHovered}
      className={`h-full ${className}`}
      contentClassName="p-5 flex flex-col justify-between gap-4"
    >
      <div className="space-y-3.5">
        <div className="flex items-start justify-between gap-3 pb-3 border-b" style={ruleStyle}>
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className={`font-mono text-[10px] font-black tracking-[0.14em] ${textFaint}`}>
                Nº {num}
              </span>
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 font-mono text-[9.5px] font-black uppercase tracking-[0.12em] border"
                style={{
                  borderColor: accent,
                  color: accent,
                  backgroundColor: hexToRgba(accent, isCrimson ? 0.1 : 0.05),
                }}
              >
                {meta.icon}
                <span>{meta.label}</span>
              </span>
            </div>
            {(item.date || item.badge) && (
              <div className={`font-mono text-[9.5px] font-bold uppercase tracking-[0.1em] flex items-center gap-2 flex-wrap ${textFaint}`}>
                {item.date && <span>{item.date}</span>}
                {item.badge && (
                  <span
                    className={`px-1.5 py-0.5 border ${
                      isCrimson ? "border-[#f4f0e8]/20 text-[#f4f0e8]/80" : "border-[#151413]/22 text-[#151413]/80"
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
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 font-mono text-[10.5px] font-black uppercase tracking-[0.08em]"
              style={{ backgroundColor: accent, color: badgeFg }}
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
                className="font-mono text-[10px] font-black uppercase tracking-[0.12em] underline decoration-dotted underline-offset-4 hover:opacity-75 cursor-pointer"
                style={{ color: accent }}
              >
                {isExpanded ? "Show less ↑" : "Read full note ↓"}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="pt-3 border-t border-dashed space-y-2.5" style={ruleStyle}>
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
            className="w-full py-2 px-3 font-mono text-[10.5px] font-black uppercase tracking-[0.14em] flex items-center justify-center gap-1.5 border transition-all hover:-translate-y-0.5"
            style={{ backgroundColor: accent, borderColor: accent, color: badgeFg }}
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
          plateOpacity={isCrimson ? 0.42 : 0.28}
          splats={0}
          tilt={0}
          contentClassName="p-5 sm:p-8 space-y-5"
        >
          <div
            className="flex items-start justify-between gap-4 pb-4 border-b"
            style={{ borderColor: isCrimson ? hexToRgba(accent, 0.32) : "rgba(21,20,19,0.2)" }}
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 font-mono text-[10px] font-black uppercase tracking-[0.18em]">
                <span style={{ color: accent }}>ARCHIVAL PROOF · Nº {num}</span>
                <span className="opacity-45">|</span>
                <span className="opacity-70">{certificate.category}</span>
              </div>
              <h3 className="text-xl sm:text-3xl font-black uppercase tracking-tight leading-tight">
                {certificate.title}
              </h3>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.06em] opacity-75">
                {certificate.issuer} · {certificate.issueDate}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close inspection modal"
              className={`p-2 border transition-colors cursor-pointer shrink-0 ${
                isCrimson
                  ? "border-[#f4f0e8]/25 text-[#f4f0e8] hover:bg-[#f4f0e8] hover:text-[#0e0f15]"
                  : "border-[#151413]/30 text-[#151413] hover:bg-[#151413] hover:text-[#f6f2ea]"
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            className="w-full max-h-[55vh] overflow-hidden border flex items-center justify-center"
            style={{
              borderColor: isCrimson ? "rgba(244,240,232,0.2)" : "rgba(21,20,19,0.22)",
              backgroundColor: isCrimson ? "#08090d" : "#ebe6dc",
            }}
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
                <p className="text-xs sm:text-sm leading-relaxed opacity-80">{certificate.description}</p>
              )}
              {certificate.skillsLearned && certificate.skillsLearned.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {certificate.skillsLearned.map((s) => (
                    <span
                      key={s}
                      className={`px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em] border ${
                        isCrimson ? "border-[#f4f0e8]/20 opacity-85" : "border-[#151413]/22 opacity-85"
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
                  className={`px-3 py-2 font-mono text-[10.5px] font-black uppercase tracking-[0.12em] inline-flex items-center gap-1.5 border cursor-pointer transition-all ${
                    isCrimson
                      ? "border-[#f4f0e8]/25 hover:border-[#f4f0e8]"
                      : "border-[#151413]/30 hover:border-[#151413]"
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
                  className="px-4 py-2 font-mono text-[10.5px] font-black uppercase tracking-[0.14em] inline-flex items-center gap-1.5 border transition-all hover:-translate-y-0.5"
                  style={{ backgroundColor: accent, borderColor: accent, color: badgeFg }}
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
