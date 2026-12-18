import type { CustomSocialLink, PortfolioData } from "@/data/portfolioData"
import {
  BUILTIN_SOCIAL_KEYS,
  detectSocialPlatform,
  getSocialPlatformMeta,
  type SocialPlatformKey,
} from "@/components/SocialIcons"

export interface ResolvedSocialLink {
  id: string
  platform: SocialPlatformKey
  label: string
  rawValue: string
  href: string
  isCustom?: boolean
  isVisible: boolean
  hoverClass: string
}

export function normalizeSocialHref(platform: string, rawValue: string): string {
  const val = (rawValue || "").trim()
  if (!val) return ""
  if (platform === "email" || (!val.includes("/") && val.includes("@") && !/^https?:\/\//i.test(val))) {
    return val.startsWith("mailto:") ? val : `mailto:${val}`
  }
  if (/^(https?:\/\/|mailto:|tel:)/i.test(val)) return val
  return `https://${val}`
}

export function resolveSocialLinksList(
  socialLinks?: PortfolioData["socialLinks"],
  fallbackEmail?: string,
): ResolvedSocialLink[] {
  const hiddenSet = new Set(socialLinks?.hiddenIds || [])
  const items: ResolvedSocialLink[] = []

  const builtinValues: Record<string, string> = {
    github: (socialLinks?.github || "").trim(),
    linkedin: (socialLinks?.linkedin || "").trim(),
    leetcode: (socialLinks?.leetcode || "").trim(),
    kaggle: (socialLinks?.kaggle || "").trim(),
    twitter: (socialLinks?.twitter || "").trim(),
    instagram: (socialLinks?.instagram || "").trim(),
    website: (socialLinks?.website || "").trim(),
    email: (socialLinks?.email || fallbackEmail || "").trim(),
  }

  for (const key of BUILTIN_SOCIAL_KEYS) {
    const rawValue = builtinValues[key] || ""
    const meta = getSocialPlatformMeta(key)
    const isVisible = Boolean(rawValue) && !hiddenSet.has(key)
    items.push({
      id: key,
      platform: key,
      label: meta.label,
      rawValue,
      href: normalizeSocialHref(key, rawValue),
      isCustom: false,
      isVisible,
      hoverClass: meta.hoverClass,
    })
  }

  const customLinks: CustomSocialLink[] = socialLinks?.customLinks || []
  for (const custom of customLinks) {
    if (!custom) continue
    const rawValue = (custom.url || "").trim()
    const platform = (custom.platform && custom.platform !== "auto"
      ? custom.platform
      : detectSocialPlatform(rawValue || custom.label)) as SocialPlatformKey
    const meta = getSocialPlatformMeta(platform)
    const isVisible = Boolean(rawValue) && custom.isVisible !== false && !hiddenSet.has(custom.id)
    items.push({
      id: custom.id,
      platform,
      label: (custom.label || "").trim() || meta.label,
      rawValue,
      href: normalizeSocialHref(platform, rawValue),
      isCustom: true,
      isVisible,
      hoverClass: meta.hoverClass,
    })
  }

  return items
}

export function resolveVisibleSocialLinks(
  socialLinks?: PortfolioData["socialLinks"],
  fallbackEmail?: string,
): ResolvedSocialLink[] {
  return resolveSocialLinksList(socialLinks, fallbackEmail).filter((item) => item.isVisible)
}
