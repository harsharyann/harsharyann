import type { CoverSkillChip } from "@/data/portfolioData";

export type CoverSkillColorId =
  | "yellow"
  | "cyan"
  | "violet"
  | "emerald"
  | "rose"
  | "sky"
  | "indigo"
  | "orange"
  | "amber"
  | "teal";

export type LabIllustrationKind =
  | "python"
  | "sql"
  | "ml"
  | "analytics"
  | "pandas"
  | "numpy"
  | "sklearn"
  | "powerbi"
  | "atom";

export interface CoverSkillColorToken {
  id: CoverSkillColorId;
  name: string;
  swatch: string;
  /** Stronger readable ink accent for Light Mode handwritten notebook */
  inkLight: string;
  /** Luminous pastel stroke for Dark Mode scientific chalkboard */
  inkDark: string;
  /** Legacy class tokens kept for Admin UI chip swatches */
  chipClass: string;
  dotClass: string;
}

export const COVER_SKILL_COLORS: CoverSkillColorToken[] = [
  {
    id: "yellow",
    name: "Yellow",
    swatch: "#FDE047",
    inkLight: "#A16207",
    inkDark: "#FDE047",
    chipClass:
      "bg-[#FDE047]/20 text-[#713F12] border-[#171717] shadow-[2px_2px_0_#CA8A04] dark:bg-[#FDE047]/15 dark:text-[#FEF08A] dark:border-[#FDE047]/70 dark:shadow-[2px_2px_0_rgba(253,224,71,0.45)]",
    dotClass: "bg-[#EAB308] dark:bg-[#FDE047]",
  },
  {
    id: "cyan",
    name: "Cyan",
    swatch: "#67E8F9",
    inkLight: "#0E7490",
    inkDark: "#67E8F9",
    chipClass:
      "bg-[#67E8F9]/20 text-[#164E63] border-[#171717] shadow-[2px_2px_0_#0891B2] dark:bg-[#67E8F9]/15 dark:text-[#CFFAFE] dark:border-[#67E8F9]/70 dark:shadow-[2px_2px_0_rgba(103,232,249,0.45)]",
    dotClass: "bg-[#06B6D4] dark:bg-[#67E8F9]",
  },
  {
    id: "violet",
    name: "Violet",
    swatch: "#A78BFA",
    inkLight: "#6D28D9",
    inkDark: "#A78BFA",
    chipClass:
      "bg-[#A78BFA]/20 text-[#4C1D95] border-[#171717] shadow-[2px_2px_0_#7C3AED] dark:bg-[#A78BFA]/15 dark:text-[#EDE9FE] dark:border-[#A78BFA]/70 dark:shadow-[2px_2px_0_rgba(167,139,250,0.45)]",
    dotClass: "bg-[#7C3AED] dark:bg-[#A78BFA]",
  },
  {
    id: "emerald",
    name: "Emerald",
    swatch: "#6EE7B7",
    inkLight: "#047857",
    inkDark: "#6EE7B7",
    chipClass:
      "bg-[#6EE7B7]/20 text-[#064E3B] border-[#171717] shadow-[2px_2px_0_#059669] dark:bg-[#6EE7B7]/15 dark:text-[#D1FAE5] dark:border-[#6EE7B7]/70 dark:shadow-[2px_2px_0_rgba(110,231,183,0.45)]",
    dotClass: "bg-[#10B981] dark:bg-[#6EE7B7]",
  },
  {
    id: "rose",
    name: "Rose",
    swatch: "#F472B6",
    inkLight: "#BE185D",
    inkDark: "#F472B6",
    chipClass:
      "bg-[#F472B6]/20 text-[#831843] border-[#171717] shadow-[2px_2px_0_#DB2777] dark:bg-[#F472B6]/15 dark:text-[#FCE7F3] dark:border-[#F472B6]/70 dark:shadow-[2px_2px_0_rgba(244,114,182,0.45)]",
    dotClass: "bg-[#EC4899] dark:bg-[#F472B6]",
  },
  {
    id: "sky",
    name: "Sky",
    swatch: "#38BDF8",
    inkLight: "#0369A1",
    inkDark: "#38BDF8",
    chipClass:
      "bg-[#38BDF8]/20 text-[#0C4A6E] border-[#171717] shadow-[2px_2px_0_#0284C7] dark:bg-[#38BDF8]/15 dark:text-[#E0F2FE] dark:border-[#38BDF8]/70 dark:shadow-[2px_2px_0_rgba(56,189,248,0.45)]",
    dotClass: "bg-[#0284C7] dark:bg-[#38BDF8]",
  },
  {
    id: "indigo",
    name: "Indigo",
    swatch: "#818CF8",
    inkLight: "#4338CA",
    inkDark: "#818CF8",
    chipClass:
      "bg-[#818CF8]/20 text-[#312E81] border-[#171717] shadow-[2px_2px_0_#4F46E5] dark:bg-[#818CF8]/15 dark:text-[#E0E7FF] dark:border-[#818CF8]/70 dark:shadow-[2px_2px_0_rgba(129,140,248,0.45)]",
    dotClass: "bg-[#6366F1] dark:bg-[#818CF8]",
  },
  {
    id: "orange",
    name: "Orange",
    swatch: "#FB923C",
    inkLight: "#C2410C",
    inkDark: "#FB923C",
    chipClass:
      "bg-[#FB923C]/20 text-[#7C2D12] border-[#171717] shadow-[2px_2px_0_#EA580C] dark:bg-[#FB923C]/15 dark:text-[#FFEDD5] dark:border-[#FB923C]/70 dark:shadow-[2px_2px_0_rgba(251,146,60,0.45)]",
    dotClass: "bg-[#F97316] dark:bg-[#FB923C]",
  },
];

export const LAB_ILLUSTRATION_OPTIONS: { id: LabIllustrationKind; label: string }[] = [
  { id: "python", label: "Python Snake" },
  { id: "sql", label: "SQL Database" },
  { id: "ml", label: "Neural Network" },
  { id: "analytics", label: "Magnifier Graph" },
  { id: "pandas", label: "Lab Flask" },
  { id: "numpy", label: "Floating Matrices" },
  { id: "sklearn", label: "Decision Tree" },
  { id: "powerbi", label: "Bouncing Bars" },
  { id: "atom", label: "Orbital Atom" },
];

export const MIN_COVER_SKILLS = 8;

export const DEFAULT_COVER_SKILLS: CoverSkillChip[] = [
  {
    id: "python",
    label: "Python",
    color: "yellow",
    illustration: "python",
    description: "A curious snake untangles code.",
  },
  {
    id: "sql",
    label: "SQL",
    color: "cyan",
    illustration: "sql",
    description: "Query packets flow into a little database.",
  },
  {
    id: "machine-learning",
    label: "Machine Learning",
    color: "violet",
    illustration: "ml",
    description: "Signals travel through a tiny neural network.",
  },
  {
    id: "data-analytics",
    label: "Data Analytics",
    color: "emerald",
    illustration: "analytics",
    description: "Discovering stories hidden inside data.",
  },
  {
    id: "pandas",
    label: "Pandas",
    color: "rose",
    illustration: "pandas",
    description: "Bubbling frames reshape messy tables.",
  },
  {
    id: "numpy",
    label: "NumPy",
    color: "sky",
    illustration: "numpy",
    description: "Matrices crunch numbers in rhythm.",
  },
  {
    id: "scikit-learn",
    label: "Scikit-learn",
    color: "indigo",
    illustration: "sklearn",
    description: "Decision branches trace every prediction.",
  },
  {
    id: "power-bi",
    label: "Power BI",
    color: "orange",
    illustration: "powerbi",
    description: "Hand-drawn charts bounce insights alive.",
  },
];

const DEFAULT_COLOR_BY_LABEL: Record<string, CoverSkillColorId> = {
  python: "yellow",
  sql: "cyan",
  "machine learning": "violet",
  ml: "violet",
  "data analytics": "emerald",
  analytics: "emerald",
  pandas: "rose",
  numpy: "sky",
  "scikit-learn": "indigo",
  "scikit learn": "indigo",
  sklearn: "indigo",
  "power bi": "orange",
  powerbi: "orange",
};

const DEFAULT_DESCRIPTION_BY_KIND: Record<LabIllustrationKind, string> = {
  python: "A curious snake untangles code.",
  sql: "Query packets flow into a little database.",
  ml: "Signals travel through a tiny neural network.",
  analytics: "Discovering stories hidden inside data.",
  pandas: "Bubbling frames reshape messy tables.",
  numpy: "Matrices crunch numbers in rhythm.",
  sklearn: "Decision branches trace every prediction.",
  powerbi: "Hand-drawn charts bounce insights alive.",
  atom: "Another curious tool in the lab notebook.",
};

export function inferLabIllustration(
  label: string,
  explicit?: string
): LabIllustrationKind {
  const cleanExplicit = (explicit || "").trim().toLowerCase();
  if (
    cleanExplicit &&
    cleanExplicit !== "auto" &&
    LAB_ILLUSTRATION_OPTIONS.some((o) => o.id === cleanExplicit)
  ) {
    return cleanExplicit as LabIllustrationKind;
  }

  const key = label.trim().toLowerCase();
  if (key.includes("python") || key.includes("py ")) return "python";
  if (key.includes("sql") || key.includes("postgres") || key.includes("mysql") || key.includes("database")) return "sql";
  if (key.includes("machine learning") || key.includes("deep learning") || key.includes("neural") || key.includes("pytorch") || key.includes("tensorflow") || key === "ml" || key === "ai") return "ml";
  if (key.includes("analytic") || key.includes("eda") || key.includes("statistics") || key.includes("insight")) return "analytics";
  if (key.includes("panda") || key.includes("dataframe") || key.includes("wrangl")) return "pandas";
  if (key.includes("numpy") || key.includes("matrix") || key.includes("linear algebra") || key.includes("math")) return "numpy";
  if (key.includes("scikit") || key.includes("sklearn") || key.includes("tree") || key.includes("xgboost")) return "sklearn";
  if (key.includes("power bi") || key.includes("powerbi") || key.includes("tableau") || key.includes("dashboard") || key.includes("chart") || key.includes("visual")) return "powerbi";
  return "atom";
}

export function resolveLabDescription(
  chip: CoverSkillChip,
  kind: LabIllustrationKind
): string {
  const custom = (chip.description || "").trim();
  if (custom) return custom;
  return DEFAULT_DESCRIPTION_BY_KIND[kind] || DEFAULT_DESCRIPTION_BY_KIND.atom;
}

export function resolveCoverSkillColor(
  colorId?: string,
  index = 0,
  label = ""
): CoverSkillColorToken {
  const normalizedId = (colorId || "").trim().toLowerCase();
  const aliasMap: Record<string, CoverSkillColorId> = {
    amber: "yellow",
    teal: "emerald",
  };
  const mappedId = aliasMap[normalizedId] || normalizedId;
  if (mappedId) {
    const match = COVER_SKILL_COLORS.find((c) => c.id === mappedId);
    if (match) return match;
  }
  const byLabel = DEFAULT_COLOR_BY_LABEL[label.trim().toLowerCase()];
  if (byLabel) {
    const match = COVER_SKILL_COLORS.find((c) => c.id === byLabel);
    if (match) return match;
  }
  return COVER_SKILL_COLORS[index % COVER_SKILL_COLORS.length];
}

/**
 * Resolves cover skill specimens ensuring at least `MIN_COVER_SKILLS` (8) items
 * are always present, with NO upper limit on how many items can be added.
 */
export function resolveCoverSkillChips(
  coverSkills?: CoverSkillChip[] | null
): CoverSkillChip[] {
  const normalized: CoverSkillChip[] = Array.isArray(coverSkills)
    ? coverSkills
        .filter((item) => item && typeof item.label === "string" && item.label.trim().length > 0)
        .map((item, idx) => {
          const label = item.label.trim();
          const kind = inferLabIllustration(label, item.illustration);
          const color = resolveCoverSkillColor(item.color, idx, label).id;
          const customIconUrl =
            typeof item.customIconUrl === "string" &&
            /^((data:image\/(svg\+xml|png|jpeg|jpg|webp)[;,])|(https?:\/\/))/i.test(
              item.customIconUrl.trim()
            )
              ? item.customIconUrl.trim()
              : undefined;
          return {
            id:
              item.id ||
              `cover-skill-${idx}-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
            label,
            color,
            illustration: item.illustration && item.illustration !== "auto" ? item.illustration : kind,
            description: (item.description || "").trim() || DEFAULT_DESCRIPTION_BY_KIND[kind],
            ...(customIconUrl ? { customIconUrl } : {}),
            ...(customIconUrl && item.customIconStyle
              ? { customIconStyle: item.customIconStyle }
              : {}),
            ...(customIconUrl && typeof item.customIconIsDark === "boolean"
              ? { customIconIsDark: item.customIconIsDark }
              : {}),
          };
        })
    : DEFAULT_COVER_SKILLS.map((c) => ({ ...c }));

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
 */
export function resolveValidResumeUrl(
  rawUrl?: string | null,
  verifiedLocalResumeUrl?: string | null
): string | null {
  const trimmed = (rawUrl || "").trim();
  const lower = trimmed.toLowerCase();

  if (lower === "none" || lower === "hidden" || lower === "off") {
    return null;
  }

  // Built-in adaptive Europass CV page route
  if (!trimmed || trimmed === "#" || lower === "/resume") {
    return "/resume";
  }

  if (lower.startsWith("javascript:")) {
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
    // Fall back to the live built-in Europass CV page when a static PDF isn't present
    return "/resume";
  }

  return "/resume";
}
