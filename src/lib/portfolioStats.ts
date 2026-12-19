import type { PortfolioData } from "@/data/portfolioData";

export interface PortfolioCountsSummary {
  projectsPublished: number;
  projectsTotal: number;
  certificatesPublished: number;
  certificatesTotal: number;
  achievementsPublished: number;
  achievementsTotal: number;
  experiencesCount: number;
  skillsCategoriesCount: number;
}

/**
 * Computes authoritative, real-time portfolio counts directly from the
 * underlying data arrays, explicitly distinguishing publicly displayed
 * (visible) items from total records.
 */
export function getPortfolioCountsSummary(
  portfolio: PortfolioData | null | undefined
): PortfolioCountsSummary {
  const projects = portfolio?.projects || [];
  const certificates = portfolio?.certificates || [];
  const laurels = portfolio?.laurelItems || [];
  const experiences = portfolio?.experiences || [];
  const skills = portfolio?.skills || [];

  return {
    projectsPublished: projects.filter((p) => p && p.isVisible !== false).length,
    projectsTotal: projects.length,
    certificatesPublished: certificates.filter((c) => c && c.isVisible !== false).length,
    certificatesTotal: certificates.length,
    achievementsPublished: laurels.filter((l) => l && l.isVisible !== false).length,
    achievementsTotal: laurels.length,
    experiencesCount: experiences.length,
    skillsCategoriesCount: skills.length,
  };
}

/**
 * Synchronizes count-based benchmark cards in `quickStats` with the real
 * authoritative counts from projects, certificates, achievements, and experiences.
 * Custom non-count benchmarks (e.g. "AI & DS Specialization", "550+ Coding Problems",
 * "2+ Web-Dev") are preserved verbatim from the database.
 */
export function resolveSyncedQuickStats(
  portfolio: PortfolioData | null | undefined
): NonNullable<PortfolioData["quickStats"]> {
  const rawStats = portfolio?.quickStats || [];
  const counts = getPortfolioCountsSummary(portfolio);

  return rawStats.map((stat) => {
    const label = (stat.label || "").toLowerCase();
    const tag = (stat.tag || "").toLowerCase();
    const combined = `${label} ${tag}`;

    // Skip custom coding problem counts or non-numeric labels (e.g. "AI & DS")
    const isNumericLike = /^\d+\+?$/.test((stat.value || "").trim());
    if (!isNumericLike) {
      return stat;
    }

    if (/\b(certifications?|certificates?)\b/.test(combined)) {
      return {
        ...stat,
        value: String(counts.certificatesPublished),
      };
    }

    if (/\b(projects?|builds?)\b/.test(combined)) {
      return {
        ...stat,
        value: String(counts.projectsPublished),
      };
    }

    if (/\b(laurels?|achievements?|honors?|awards?)\b/.test(combined)) {
      return {
        ...stat,
        value: String(counts.achievementsPublished),
      };
    }

    if (/\b(experiences?|roles?)\b/.test(combined)) {
      return {
        ...stat,
        value: String(counts.experiencesCount),
      };
    }

    return stat;
  });
}
