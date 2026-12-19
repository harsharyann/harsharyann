import type { PortfolioData } from "@/data/portfolioData";
import { formatGoogleDriveImageUrl } from "@/lib/googleDrive";

const DEFAULT_SITE_URL = "https://harsharyann.me";

const PLACEHOLDER_SOCIAL_HOSTS = new Set([
  "github.com",
  "www.github.com",
  "linkedin.com",
  "www.linkedin.com",
  "kaggle.com",
  "www.kaggle.com",
  "leetcode.com",
  "www.leetcode.com",
  "twitter.com",
  "www.twitter.com",
  "x.com",
  "www.x.com",
  "instagram.com",
  "www.instagram.com",
]);

/**
 * Returns true if a URL is merely a generic root homepage placeholder
 * (e.g. "https://github.com" or "https://linkedin.com/") without an actual profile path.
 */
export function isPlaceholderProfileUrl(rawUrl?: string | null): boolean {
  const trimmed = (rawUrl || "").trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    const cleanPath = parsed.pathname.replace(/\/+$/, "");
    if (PLACEHOLDER_SOCIAL_HOSTS.has(host) && !cleanPath) {
      return true;
    }
    return false;
  } catch {
    return true;
  }
}

export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, "");
}

/**
 * Resolves a safe, absolute HTTPS/relative image URL for OpenGraph, Twitter, and JSON-LD.
 * Never allows `data:` base64 URIs to bloat or leak inside `<head>` metadata.
 */
export function resolveSeoImageUrl(
  rawUrl: string | undefined | null,
  siteUrl: string = getSiteUrl()
): string {
  const trimmed = (rawUrl || "").trim();
  if (!trimmed || trimmed.startsWith("data:")) {
    return `${siteUrl}/app-logo.png`;
  }
  const formatted = formatGoogleDriveImageUrl(trimmed) || trimmed;
  if (formatted.startsWith("data:")) {
    return `${siteUrl}/app-logo.png`;
  }
  if (/^https?:\/\//i.test(formatted)) {
    return formatted;
  }
  return `${siteUrl}${formatted.startsWith("/") ? "" : "/"}${formatted}`;
}

/**
 * Sanitizes portfolio data before exposing it to unauthenticated public visitors
 * (RSC stream, JSON-LD, public API fallback).
 * - Filters out hidden projects, certificates, laurels, custom sections/items
 * - Filters out hidden social links & strips `hiddenIds`
 * - Strips internal `_lastSavedAt` bookkeeping metadata
 */
export function sanitizePortfolioForPublic(raw: PortfolioData): PortfolioData {
  const hiddenSocialIds = new Set(raw.socialLinks?.hiddenIds || []);

  const publicSocialLinks: PortfolioData["socialLinks"] = {
    github: hiddenSocialIds.has("github") ? "" : raw.socialLinks?.github || "",
    linkedin: hiddenSocialIds.has("linkedin") ? "" : raw.socialLinks?.linkedin || "",
    email: hiddenSocialIds.has("email") ? "" : raw.socialLinks?.email || "",
    ...(raw.socialLinks?.kaggle && !hiddenSocialIds.has("kaggle")
      ? { kaggle: raw.socialLinks.kaggle }
      : {}),
    ...(raw.socialLinks?.leetcode && !hiddenSocialIds.has("leetcode")
      ? { leetcode: raw.socialLinks.leetcode }
      : {}),
    ...(raw.socialLinks?.twitter && !hiddenSocialIds.has("twitter")
      ? { twitter: raw.socialLinks.twitter }
      : {}),
    ...(raw.socialLinks?.instagram && !hiddenSocialIds.has("instagram")
      ? { instagram: raw.socialLinks.instagram }
      : {}),
    ...(raw.socialLinks?.website && !hiddenSocialIds.has("website")
      ? { website: raw.socialLinks.website }
      : {}),
    ...(raw.socialLinks?.customLinks
      ? {
          customLinks: raw.socialLinks.customLinks.filter(
            (item) => item && item.isVisible !== false && !hiddenSocialIds.has(item.id)
          ),
        }
      : {}),
  };

  // Strip any internal underscore keys like _lastSavedAt without mutating input
  const cleaned = { ...raw } as PortfolioData & Record<string, unknown>;
  delete cleaned._lastSavedAt;

  return {
    ...cleaned,
    socialLinks: publicSocialLinks,
    projects: (raw.projects || []).filter((p) => p && p.isVisible !== false),
    certificates: (raw.certificates || []).filter((c) => c && c.isVisible !== false),
    laurelItems: (raw.laurelItems || []).filter((l) => l && l.isVisible !== false),
    customSections: (raw.customSections || [])
      .filter((s) => s && s.isVisible !== false)
      .map((s) => ({
        ...s,
        items: (s.items || []).filter((it) => it && it.isVisible !== false),
      })),
  };
}

/**
 * Extracts a normalized `@handle` from a verified Twitter/X profile URL,
 * or returns `undefined` if unset or a placeholder root URL.
 */
export function extractTwitterHandle(rawUrl?: string | null): string | undefined {
  if (!rawUrl || isPlaceholderProfileUrl(rawUrl)) return undefined;
  try {
    const parsed = new URL(rawUrl.trim());
    const host = parsed.hostname.toLowerCase();
    if (!host.includes("twitter.com") && !host.includes("x.com")) return undefined;
    const handle = parsed.pathname.split("/").filter(Boolean)[0]?.replace(/^@/, "");
    if (!handle || !/^[a-zA-Z0-9_]{1,15}$/.test(handle)) return undefined;
    return `@${handle}`;
  } catch {
    return undefined;
  }
}

/**
 * Safely serializes JSON-LD so `<` can never break out of the `<script>` tag.
 */
export function safeJsonLdStringify(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
