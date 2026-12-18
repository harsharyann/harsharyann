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

/**
 * Resolves candidate image URLs for certificates, handling Google Drive links
 * and thumbnail fallbacks smoothly.
 */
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

/**
 * Engraved seal crest shown when a certificate has no image preview attached
 * or all image candidates fail.
 */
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
        backgroundColor: isCrimson ? "rgba(16,12,12,0.72)" : "rgba(236,233,227,0.78)",
      }}
    >
      {/* Concentric engraved seal rings */}
      <div
        className="w-24 h-24 rounded-full flex items-center justify-center relative"
        style={{
          border: `1.5px solid ${accent}`,
          boxShadow: `inset 0 0 0 5px ${isCrimson ? "#100c0c" : "#ece9e3"}, inset 0 0 0 6px ${accent}`,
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
            isCrimson ? "text-[#f1eee8]/70" : "text-[#161412]/70"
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
  onInspect: (cert: Certificate, index: number) => void
  className?: string
}

export function CertificateTicketCard({
  certificate,
  index,
  total,
  variant,
  layout = "featured",
  onInspect,
  className = "",
}: CertificateTicketCardProps) {
  const [hovered, setHovered] = React.useState(false)
  const { src, onError } = useCertificateImage(certificate.imageUrl)

  const isCrimson = variant === "crimson"
  const accent = resolveTicketAccent(certificate.category, certificate.color, variant, index)
  const num = String(index + 1).padStart(2, "0")
  const totalStr = total ? String(total).padStart(2, "0") : ""
  const barcodeText = certificate.credentialId || `${certificate.id}-${num}`

  const textPrimary = isCrimson ? "text-[#f1eee8]" : "text-[#161412]"
  const textMuted = isCrimson ? "text-[#f1eee8]/70" : "text-[#161412]/70"
  const textFaint = isCrimson ? "text-[#f1eee8]/50" : "text-[#161412]/52"
  const ruleClass = isCrimson ? "border-[#d9241c]/35" : "border-[#161412]/22"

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
        plateOpacity={isCrimson ? 0.62 : 0.48}
        splats={isCrimson ? 0 : 2}
        tilt={3.5}
        onHoverChange={setHovered}
        className={`w-full ${className}`}
        contentClassName="flex flex-col lg:flex-row min-h-[340px]"
      >
        {/* LEFT PLATE ZONE — certificate print preview framed like an archival proof */}
        <div
          className={`relative lg:w-[44%] shrink-0 p-5 sm:p-7 flex flex-col justify-between gap-4 border-b lg:border-b-0 lg:border-r border-dashed ${ruleClass}`}
        >
          {/* Registration tick marks on seam */}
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
              borderColor: isCrimson ? "rgba(241,238,232,0.22)" : "rgba(22,20,18,0.28)",
              boxShadow: isCrimson
                ? "0 8px 20px rgba(0,0,0,0.45)"
                : "4px 4px 0 rgba(22,20,18,0.14)",
            }}
            aria-label={`Inspect certificate: ${certificate.title}`}
          >
            {src ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={certificate.title}
                  onError={onError}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover/preview:scale-105"
                />
              </>
            ) : (
              <EngravedSealPreview
                cert={certificate}
                index={index}
                accent={accent}
                isCrimson={isCrimson}
              />
            )}

            {/* Hover Loupe Overlay */}
            <div className="absolute inset-0 bg-black/55 opacity-0 group-hover/preview:opacity-100 transition-opacity duration-200 flex items-center justify-center">
              <span className="px-3.5 py-1.5 bg-[#ece9e3] text-[#161412] font-mono text-[10.5px] font-black uppercase tracking-[0.16em] inline-flex items-center gap-1.5">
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
          {/* Masthead row */}
          <div className={`flex flex-wrap items-start justify-between gap-4 pb-3.5 border-b ${ruleClass}`}>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className="px-2 py-0.5 font-mono text-[10px] font-black uppercase tracking-[0.16em]"
                  style={{
                    backgroundColor: accent,
                    color: isCrimson && (accent === "#f59e0b" || accent === "#10b981") ? "#110d0d" : "#f5f2ec",
                  }}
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

            <div className="w-[136px] shrink-0">
              <div className={textPrimary}>
                <TicketBarcode code={barcodeText} width={136} height={13} accent={accent} active={hovered} />
              </div>
              <div className={`mt-1 flex justify-between font-mono text-[8.5px] font-black uppercase tracking-[0.12em] ${textFaint}`}>
                <span>{hovered ? "VERIFIED" : "ISSUED"}</span>
                <span>{totalStr ? `${num}/${totalStr}` : `Nº ${num}`}</span>
              </div>
            </div>
          </div>

          {/* Title & narrative */}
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

          {/* Footer: Skills + Actions */}
          <div className={`pt-4 border-t border-dashed ${ruleClass} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
            <div className="flex flex-wrap gap-1.5">
              {skills.slice(0, 4).map((skill) => (
                <span
                  key={skill}
                  className={`px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em] border ${
                    isCrimson
                      ? "border-[#f1eee8]/20 text-[#f1eee8]/80"
                      : "border-[#161412]/25 text-[#161412]/80"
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
                    ? "bg-[#f1eee8] text-[#100c0c] border-[#f1eee8] hover:bg-white"
                    : "bg-[#161412] text-[#ece9e3] border-[#161412] hover:bg-black"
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
                  className="px-3.5 py-2 font-mono text-[10.5px] font-black uppercase tracking-[0.14em] inline-flex items-center gap-1 border transition-all hover:-translate-y-0.5 text-[#f5f2ec]"
                  style={{ backgroundColor: accent, borderColor: accent }}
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

  // GRID LAYOUT — compact credential ticket stub
  return (
    <TicketFrameCard
      id={certificate.id}
      variant={variant}
      seedKey={`cert-${certificate.id}-${certificate.title}`}
      accent={accent}
      cornerRadius={18}
      plateMask="edges"
      plateOpacity={isCrimson ? 0.52 : 0.36}
      splats={isCrimson ? 0 : 1}
      tilt={4}
      onHoverChange={setHovered}
      className={`h-full ${className}`}
      contentClassName="p-4 sm:p-5 flex flex-col justify-between gap-4"
    >
      <div className="space-y-3.5">
        {/* Top stub header */}
        <div className={`flex items-center justify-between gap-2 pb-2.5 border-b ${ruleClass}`}>
          <span
            className="px-2 py-0.5 font-mono text-[9.5px] font-black uppercase tracking-[0.14em]"
            style={{
              backgroundColor: accent,
              color: isCrimson && (accent === "#f59e0b" || accent === "#10b981") ? "#110d0d" : "#f5f2ec",
            }}
          >
            Nº {num}
          </span>
          <div className="w-[84px]">
            <div className={textPrimary}>
              <TicketBarcode code={barcodeText} width={84} height={10} accent={accent} active={hovered} />
            </div>
          </div>
        </div>

        {/* Certificate image thumbnail */}
        <button
          type="button"
          onClick={() => onInspect(certificate, index)}
          className="group/preview relative w-full aspect-[16/10] overflow-hidden cursor-pointer border block"
          style={{ borderColor: isCrimson ? "rgba(241,238,232,0.2)" : "rgba(22,20,18,0.25)" }}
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
            <span className="px-2.5 py-1 bg-[#ece9e3] text-[#161412] font-mono text-[9.5px] font-black uppercase tracking-[0.14em] inline-flex items-center gap-1">
              <ZoomIn className="w-3 h-3" />
              <span>Inspect</span>
            </span>
          </div>
        </button>

        {/* Copy */}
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

      {/* Footer actions */}
      <div className={`pt-3 border-t border-dashed ${ruleClass} flex items-center justify-between gap-2`}>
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

/**
 * Die-cut honor ticket stub for the Laurels subsection.
 */
export function LaurelTicketCard({
  item,
  index,
  variant,
  isExpanded,
  onToggleExpand,
  className = "",
}: {
  item: LaurelItem
  index: number
  variant: TicketVariant
  isExpanded: boolean
  onToggleExpand: () => void
  className?: string
}) {
  const [hovered, setHovered] = React.useState(false)
  const meta = getLaurelTypeMeta(item.type || "award")
  const isCrimson = variant === "crimson"
  const accent = resolveTicketAccent(item.type, item.color, variant, index)
  const num = String(index + 1).padStart(2, "0")
  const barcodeText = `${item.id}-${item.date || num}`
  const hasLongDesc = Boolean(item.description && item.description.length > 130)

  const textPrimary = isCrimson ? "text-[#f1eee8]" : "text-[#161412]"
  const textMuted = isCrimson ? "text-[#f1eee8]/72" : "text-[#161412]/72"
  const textFaint = isCrimson ? "text-[#f1eee8]/50" : "text-[#161412]/52"
  const ruleClass = isCrimson ? "border-[#d9241c]/35" : "border-[#161412]/22"

  return (
    <TicketFrameCard
      variant={variant}
      seedKey={`laurel-${item.id}-${item.title}`}
      accent={accent}
      cornerRadius={18}
      plateMask="corners"
      plateOpacity={isCrimson ? 0.58 : 0.38}
      splats={isCrimson ? 0 : 1}
      tilt={3.5}
      onHoverChange={setHovered}
      className={`h-full ${className}`}
      contentClassName="p-5 flex flex-col justify-between gap-4"
    >
      <div className="space-y-3.5">
        {/* Top Ticket Meta */}
        <div className={`flex items-start justify-between gap-3 pb-3 border-b ${ruleClass}`}>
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
                  backgroundColor: isCrimson ? "rgba(217,36,28,0.08)" : "rgba(22,20,18,0.03)",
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
                      isCrimson ? "border-[#f1eee8]/20 text-[#f1eee8]/80" : "border-[#161412]/22 text-[#161412]/80"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="w-[72px] shrink-0 pt-0.5">
            <div className={textPrimary}>
              <TicketBarcode code={barcodeText} width={72} height={11} accent={accent} active={hovered} />
            </div>
          </div>
        </div>

        {/* Title & Award Stamp */}
        <div className="space-y-2">
          <h4 className={`text-base sm:text-[18px] font-black uppercase tracking-[-0.02em] leading-snug ${textPrimary}`}>
            {item.title}
          </h4>

          {item.roleOrAward && (
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 font-mono text-[10.5px] font-black uppercase tracking-[0.08em]"
              style={{
                backgroundColor: accent,
                color: isCrimson && (accent === "#f59e0b" || accent === "#10b981") ? "#110d0d" : "#f5f2ec",
              }}
            >
              <span>✦</span>
              <span>{item.roleOrAward}</span>
            </span>
          )}
        </div>

        {/* Narrative */}
        {item.description && (
          <div className="space-y-1.5">
            <p
              className={`font-mono text-xs leading-relaxed ${textMuted} ${isExpanded ? "" : "line-clamp-3"}`}
            >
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

      {/* Bottom issuer & link */}
      <div className={`pt-3 border-t border-dashed ${ruleClass} space-y-2.5`}>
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
            className="w-full py-2 px-3 font-mono text-[10.5px] font-black uppercase tracking-[0.14em] flex items-center justify-center gap-1.5 border transition-all hover:-translate-y-0.5 text-[#f5f2ec]"
            style={{ backgroundColor: accent, borderColor: accent }}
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

/**
 * Full-screen certificate inspection lightbox rendered in a portal so it
 * escapes any 3D transform stacking context.
 */
export function CertificateLightboxModal({
  certificate,
  index,
  variant,
  onClose,
}: {
  certificate: Certificate | null
  index: number
  variant: TicketVariant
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
  const accent = resolveTicketAccent(certificate.category, certificate.color, variant, index)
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
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <TicketFrameCard
          variant={variant}
          seedKey={`modal-${certificate.id}`}
          accent={accent}
          cornerRadius={24}
          plateMask="edges"
          plateOpacity={isCrimson ? 0.44 : 0.3}
          splats={0}
          tilt={0}
          contentClassName="p-5 sm:p-8 space-y-5"
        >
          {/* Header */}
          <div
            className={`flex items-start justify-between gap-4 pb-4 border-b ${
              isCrimson ? "border-[#d9241c]/35" : "border-[#161412]/22"
            }`}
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
                  ? "border-[#f1eee8]/25 text-[#f1eee8] hover:bg-[#d9241c] hover:border-[#d9241c]"
                  : "border-[#161412]/35 text-[#161412] hover:bg-[#161412] hover:text-[#ece9e3]"
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Image Area */}
          <div
            className="w-full max-h-[55vh] overflow-hidden border flex items-center justify-center"
            style={{
              borderColor: isCrimson ? "rgba(241,238,232,0.2)" : "rgba(22,20,18,0.25)",
              backgroundColor: isCrimson ? "#090707" : "#dedad2",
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
                <EngravedSealPreview
                  cert={certificate}
                  index={index}
                  accent={accent}
                  isCrimson={isCrimson}
                />
              </div>
            )}
          </div>

          {/* Details + Actions */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-5 items-end">
            <div className="space-y-2.5">
              {certificate.description && (
                <p className="text-xs sm:text-sm leading-relaxed opacity-80">
                  {certificate.description}
                </p>
              )}
              {certificate.skillsLearned && certificate.skillsLearned.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {certificate.skillsLearned.map((s) => (
                    <span
                      key={s}
                      className={`px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em] border ${
                        isCrimson ? "border-[#f1eee8]/20 opacity-85" : "border-[#161412]/25 opacity-85"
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
                      ? "border-[#f1eee8]/25 hover:border-[#d9241c]"
                      : "border-[#161412]/30 hover:border-[#161412]"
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
                  className="px-4 py-2 font-mono text-[10.5px] font-black uppercase tracking-[0.14em] inline-flex items-center gap-1.5 text-[#f5f2ec] border transition-all hover:-translate-y-0.5"
                  style={{ backgroundColor: accent, borderColor: accent }}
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
