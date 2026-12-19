import type { CoverSkillChip } from "@/data/portfolioData";

export type CoverSkillColorId =
  | "amber"
  | "sky"
  | "emerald"
  | "indigo"
  | "rose"
  | "violet"
  | "cyan"
  | "teal";

export interface CoverSkillColorToken {
  id: CoverSkillColorId;
  name: string;
  swatch: string;
  /** Light & dark WCAG-safe neo-brutalist chip classes */
  chipClass: string;
  dotClass: string;
}

export const COVER_SKILL_COLORS: CoverSkillColorToken[] = [
  {
    id: "amber",
    name: "Amber",
    swatch: "#f59e0b",
    chipClass:
      "bg-amber-100/90 text-amber-950 border-black shadow-[2px_2px_0_#d97706] dark:bg-amber-500/15 dark:text-amber-100 dark:border-amber-300/80 dark:shadow-[2px_2px_0_rgba(245,158,11,0.55)]",
    dotClass: "bg-amber-500 dark:bg-amber-300",
  },
  {
    id: "sky",
    name: "Sky",
    swatch: "#0ea5e9",
    chipClass:
      "bg-sky-100/90 text-sky-950 border-black shadow-[2px_2px_0_#0284c7] dark:bg-sky-500/15 dark:text-sky-100 dark:border-sky-300/80 dark:shadow-[2px_2px_0_rgba(14,165,233,0.55)]",
    dotClass: "bg-sky-500 dark:bg-sky-300",
  },
  {
    id: "emerald",
    name: "Emerald",
    swatch: "#10b981",
    chipClass:
      "bg-emerald-100/90 text-emerald-950 border-black shadow-[2px_2px_0_#059669] dark:bg-emerald-500/15 dark:text-emerald-100 dark:border-emerald-300/80 dark:shadow-[2px_2px_0_rgba(16,185,129,0.55)]",
    dotClass: "bg-emerald-500 dark:bg-emerald-300",
  },
  {
    id: "indigo",
    name: "Indigo",
    swatch: "#6366f1",
    chipClass:
      "bg-indigo-100/90 text-indigo-950 border-black shadow-[2px_2px_0_#4f46e5] dark:bg-indigo-500/20 dark:text-indigo-100 dark:border-indigo-300/80 dark:shadow-[2px_2px_0_rgba(99,102,241,0.6)]",
    dotClass: "bg-indigo-500 dark:bg-indigo-300",
  },
  {
    id: "rose",
    name: "Rose",
    swatch: "#f43f5e",
    chipClass:
      "bg-rose-100/90 text-rose-950 border-black shadow-[2px_2px_0_#e11d48] dark:bg-rose-500/15 dark:text-rose-100 dark:border-rose-300/80 dark:shadow-[2px_2px_0_rgba(244,63,94,0.55)]",
    dotClass: "bg-rose-500 dark:bg-rose-300",
  },
  {
    id: "violet",
    name: "Violet",
    swatch: "#8b5cf6",
    chipClass:
      "bg-violet-100/90 text-violet-950 border-black shadow-[2px_2px_0_#7c3aed] dark:bg-violet-500/20 dark:text-violet-100 dark:border-violet-300/80 dark:shadow-[2px_2px_0_rgba(139,92,246,0.6)]",
    dotClass: "bg-violet-500 dark:bg-violet-300",
  },
  {
    id: "cyan",
    name: "Cyan",
    swatch: "#06b6d4",
    chipClass:
      "bg-cyan-100/90 text-cyan-950 border-black shadow-[2px_2px_0_#0891b2] dark:bg-cyan-500/15 dark:text-cyan-100 dark:border-cyan-300/80 dark:shadow-[2px_2px_0_rgba(6,182,212,0.55)]",
    dotClass: "bg-cyan-500 dark:bg-cyan-300",
  },
  {
    id: "teal",
    name: "Teal",
    swatch: "#14b8a6",
    chipClass:
      "bg-teal-100/90 text-teal-950 border-black shadow-[2px_2px_0_#0d9488] dark:bg-teal-500/15 dark:text-teal-100 dark:border-teal-300/80 dark:shadow-[2px_2px_0_rgba(20,184,166,0.55)]",
    dotClass: "bg-teal-500 dark:bg-teal-300",
  },
];

export const MIN_COVER_SKILLS = 8;

export const DEFAULT_COVER_SKILLS: CoverSkillChip[] = [
  { id: "python", label: "Python", color: "amber" },
  { id: "sql", label: "SQL", color: "sky" },
  { id: "data-analytics", label: "Data Analytics", color: "emerald" },
  { id: "machine-learning", label: "Machine Learning", color: "indigo" },
  { id: "power-bi", label: "Power BI", color: "rose" },
  { id: "pandas", label: "Pandas", color: "teal" },
  { id: "numpy", label: "NumPy", color: "cyan" },
  { id: "scikit-learn", label: "Scikit-Learn", color: "violet" },
];

export function resolveCoverSkillColor(colorId?: string, index = 0): CoverSkillColorToken {
  if (colorId) {
    const match = COVER_SKILL_COLORS.find((c) => c.id === colorId.toLowerCase());
    if (match) return match;
  }
  return COVER_SKILL_COLORS[index % COVER_SKILL_COLORS.length];
}

/**
 * Resolves cover skill chips ensuring at least `MIN_COVER_SKILLS` (8) chips
 * are always present, with NO upper limit on how many chips can be added.
 */
export function resolveCoverSkillChips(
  coverSkills?: CoverSkillChip[] | null
): CoverSkillChip[] {
  const normalized: CoverSkillChip[] = Array.isArray(coverSkills)
    ? coverSkills
        .filter((item) => item && typeof item.label === "string" && item.label.trim().length > 0)
        .map((item, idx) => ({
          id:
            item.id ||
            `cover-skill-${idx}-${item.label
              .trim()
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")}`,
          label: item.label.trim(),
          color: item.color || COVER_SKILL_COLORS[idx % COVER_SKILL_COLORS.length].id,
        }))
    : DEFAULT_COVER_SKILLS.map((c) => ({ ...c }));

  // Guarantee minimum 8 chips by topping up with non-duplicate verified defaults
  if (normalized.length < MIN_COVER_SKILLS) {
    const existingLabels = new Set(normalized.map((c) => c.label.toLowerCase()));
    const existingIds = new Set(normalized.map((c) => c.id));
    for (const def of DEFAULT_COVER_SKILLS) {
      if (normalized.length >= MIN_COVER_SKILLS) break;
      if (!existingLabels.has(def.label.toLowerCase()) && !existingIds.has(def.id)) {
        normalized.push({ ...def });
        existingLabels.add(def.label.toLowerCase());
        existingIds.add(def.id);
      }
    }
  }

  return normalized;
}

/**
 * Validates whether a résumé URL is safe and reachable before rendering a CTA button.
 * - External `http://` or `https://` URLs are accepted if syntactically valid.
 * - Local relative paths (e.g. `/Harsh_Aryan_Resume.pdf`) are accepted ONLY when
 *   confirmed to exist in `public/` by the server check (`verifiedLocalResumeUrl`).
 */
export function resolveValidResumeUrl(
  rawUrl?: string | null,
  verifiedLocalResumeUrl?: string | null
): string | null {
  const trimmed = (rawUrl || "").trim();
  if (!trimmed || trimmed === "#" || trimmed.toLowerCase().startsWith("javascript:")) {
    return null;
  }

  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.toString();
      }
      return null;
    } catch {
      return null;
    }
  }

  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    if (verifiedLocalResumeUrl && verifiedLocalResumeUrl.trim() === trimmed) {
      return trimmed;
    }
    return null;
  }

  return null;
}
