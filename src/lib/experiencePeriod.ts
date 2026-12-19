export const EXPERIENCE_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const

const MONTH_MAP = new Map<string, string>(
  EXPERIENCE_MONTHS.map((m) => [m.toLowerCase(), m])
)

const FULL_MONTH_ALIASES: Record<string, string> = {
  january: "Jan",
  february: "Feb",
  march: "Mar",
  april: "Apr",
  may: "May",
  june: "Jun",
  july: "Jul",
  august: "Aug",
  september: "Sep",
  sept: "Sep",
  october: "Oct",
  november: "Nov",
  december: "Dec",
}

function normalizeMonth(raw?: string): string {
  if (!raw) return ""
  const key = raw.trim().toLowerCase()
  return MONTH_MAP.get(key) || FULL_MONTH_ALIASES[key] || ""
}

export function isIncompletePeriod(period?: string): boolean {
  const trimmed = (period || "").trim()
  if (!trimmed) return true
  return /[-–—]\s*$/.test(trimmed)
}

/**
 * Formats an employment period cleanly for display without inventing dates.
 * - Cleans incomplete trailing dashes like "2026-" -> "2026 – Present" (when current) or "2026 – Ongoing".
 * - Standardizes range hyphens to clean en-dashes ("Jan 2026 - Jun 2026" -> "Jan 2026 – Jun 2026").
 */
export function formatExperiencePeriod(period?: string, isCurrent?: boolean): string {
  const raw = (period || "").trim()
  if (!raw) {
    return isCurrent ? "Present" : "Dates TBA"
  }

  // Handle dangling dash like "2026-" or "Mar 2026 –"
  if (/[-–—]\s*$/.test(raw)) {
    const startPart = raw.replace(/\s*[-–—]+\s*$/, "").trim()
    if (!startPart) return isCurrent ? "Present" : "Dates TBA"
    return isCurrent ? `${startPart} – Present` : `${startPart} – Ongoing`
  }

  // Normalize single hyphen/dash separators with consistent spacing
  const rangeMatch = raw.match(/^(.+?)\s*[-–—]\s*(.+)$/)
  if (rangeMatch) {
    const left = rangeMatch[1].trim()
    const right = rangeMatch[2].trim()
    if (!right) return isCurrent ? `${left} – Present` : `${left} – Ongoing`
    return `${left} – ${right}`
  }

  return raw
}

export interface ParsedPeriodParts {
  startMonth: string
  startYear: string
  endMonth: string
  endYear: string
  isCurrent: boolean
}

function parseSingleDate(part: string): { month: string; year: string } {
  const cleaned = part.trim()
  const yearMatch = cleaned.match(/\b(19|20)\d{2}\b/)
  const monthMatch = cleaned.match(
    /\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\b/i
  )
  return {
    month: normalizeMonth(monthMatch?.[1]),
    year: yearMatch?.[0] || "",
  }
}

export function parseExperiencePeriod(period?: string, isCurrentFlag?: boolean): ParsedPeriodParts {
  const raw = (period || "").trim()
  if (!raw) {
    return {
      startMonth: "",
      startYear: "",
      endMonth: "",
      endYear: "",
      isCurrent: Boolean(isCurrentFlag),
    }
  }

  const parts = raw.split(/\s*[-–—]\s*/)
  const start = parseSingleDate(parts[0] || "")
  const rightRaw = (parts.slice(1).join(" ") || "").trim()
  const rightIndicatesCurrent = /present|current|ongoing|now|active/i.test(rightRaw)
  const end = rightIndicatesCurrent ? { month: "", year: "" } : parseSingleDate(rightRaw)

  return {
    startMonth: start.month,
    startYear: start.year,
    endMonth: end.month,
    endYear: end.year,
    isCurrent: Boolean(isCurrentFlag || rightIndicatesCurrent),
  }
}

export function buildExperiencePeriod(parts: ParsedPeriodParts): string {
  const startLabel = [parts.startMonth, parts.startYear].filter(Boolean).join(" ").trim()
  if (!startLabel) {
    return parts.isCurrent ? "Present" : ""
  }
  if (parts.isCurrent) {
    return `${startLabel} – Present`
  }
  const endLabel = [parts.endMonth, parts.endYear].filter(Boolean).join(" ").trim()
  if (!endLabel) {
    return startLabel
  }
  return `${startLabel} – ${endLabel}`
}
