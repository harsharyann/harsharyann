export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: string;
  technologies: string[];
  metrics: string[];
  features: string[];
  githubUrl: string;
  liveUrl?: string;
  imageGradient: string;
  color?: string;
  isVisible?: boolean;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  credentialUrl?: string;
  imageUrl?: string;
  category: string;
  skillsLearned: string[];
  description: string;
  verificationSource?: string;
  color?: string;
  isVisible?: boolean;
}

export interface LaurelItem {
  id: string;
  type: "award" | "paper" | "book" | "patent" | "fellowship" | "talk" | "hackathon" | "article" | string;
  title: string;
  issuerOrPublisher: string;
  date: string;
  roleOrAward?: string;
  rank?: string;
  link?: string;
  description: string;
  badge?: string;
  imageUrl?: string;
  isVisible?: boolean;
  color?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location?: string;
  period: string;
  type?: string;
  description: string;
  highlights?: string[];
  skillsUsed?: string[];
  isCurrent?: boolean;
  sortOrder?: number;
  backCustomNote?: string;
  backCustomHeading?: string;
  backContentModeOverride?: "inherit" | "auto" | "impact" | "overview" | "both" | "skills" | "custom";
  backLayoutOverride?: "inherit" | "editorial" | "cards" | "dossier";
  backThemeOverride?: "inherit" | "obsidian" | "paper" | "emerald" | "glass";
  enableFlipOverride?: boolean;
  showBackHeaderOverride?: boolean;
  showBackSkillsOverride?: boolean;
  showBackFooterOverride?: boolean;
  ribbonColor?: string;
  ribbonInkColor?: string;
}

export interface TimelineMilestone {
  phaseNumber: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
  status?: "completed" | "active" | "next" | "planned" | "research" | string;
  statusLabel?: string;
  statusColor?: string;
}

export interface DailyThought {
  dayIndex: number; // 0 = Sun, 1 = Mon, ..., 6 = Sat
  dayName: string;
  persona: string;
  quote: string;
  personaColor?: string;
}

export interface CustomSectionItem {
  id: string;
  title: string;
  subtitle?: string;
  date?: string;
  badge?: string;
  description?: string;
  tags?: string[];
  link?: string;
  linkLabel?: string;
  isVisible?: boolean;
}

export interface CustomSection {
  id: string;
  chapterTitle: string;
  badgeTag?: string;
  subtitle?: string;
  icon?: string;
  accentColor?: "indigo" | "emerald" | "amber" | "rose" | "cyan" | "violet" | string;
  layout?: "cards" | "timeline";
  isVisible?: boolean;
  showBookmarkRibbon?: boolean;
  bookmarkNumber?: string;
  bookmarkTitle?: string;
  bookmarkColor?: string;
  items: CustomSectionItem[];
}

export const DEFAULT_DAY_PERSONA_COLORS: Record<number, string> = {
  0: "#8b5cf6", // Sunday (Purple • The Philosopher)
  1: "#a855f7", // Monday (Violet • The Dreamer)
  2: "#f97316", // Tuesday (Orange • The Builder)
  3: "#06b6d4", // Wednesday (Cyan • The Thinker)
  4: "#10b981", // Thursday (Emerald • The Explorer)
  5: "#ec4899", // Friday (Pink • The Creator)
  6: "#eab308", // Saturday (Gold • The Rebel)
};

export function resolveDailyThoughtColor(dayIndex: number, customColor?: string): string {
  if (customColor && customColor.trim()) return customColor.trim();
  return DEFAULT_DAY_PERSONA_COLORS[dayIndex] || "#8b5cf6";
}

export const DEFAULT_DAILY_THOUGHTS: DailyThought[] = [
  {
    dayIndex: 0,
    dayName: "Sunday",
    persona: "The Philosopher",
    quote: "Teach machines to learn. Never stop learning yourself.",
    personaColor: "#8b5cf6",
  },
  {
    dayIndex: 1,
    dayName: "Monday",
    persona: "The Dreamer",
    quote: "Every great invention begins with an unreasonable idea.",
    personaColor: "#a855f7",
  },
  {
    dayIndex: 2,
    dayName: "Tuesday",
    persona: "The Builder",
    quote: "Dreams don't compile themselves. Start building.",
    personaColor: "#f97316",
  },
  {
    dayIndex: 3,
    dayName: "Wednesday",
    persona: "The Thinker",
    quote: "Somewhere between logic and imagination, I build.",
    personaColor: "#06b6d4",
  },
  {
    dayIndex: 4,
    dayName: "Thursday",
    persona: "The Explorer",
    quote: "Stay curious. The universe has more bugs than features.",
    personaColor: "#10b981",
  },
  {
    dayIndex: 5,
    dayName: "Friday",
    persona: "The Creator",
    quote: "Code is how I turn 'what if' into 'what's next'.",
    personaColor: "#ec4899",
  },
  {
    dayIndex: 6,
    dayName: "Saturday",
    persona: "The Rebel",
    quote: "Why follow the blueprint when you can invent one?",
    personaColor: "#eab308",
  },
];

export interface CustomSocialLink {
  id: string;
  platform: string;
  label: string;
  url: string;
  isVisible?: boolean;
}

export interface CoverSkillChip {
  id: string;
  label: string;
  color?: string;
  description?: string;
  illustration?: string;
  /** Optional custom uploaded icon (sanitized transparent SVG or PNG data URL) */
  customIconUrl?: string;
  /** "thematic" adapts ink/chalk glow to Light & Dark theme; "original" preserves native colors */
  customIconStyle?: "thematic" | "original";
  /** Auto-detected during upload so dark logos invert cleanly on Dark Mode chalkboard */
  customIconIsDark?: boolean;
}

export interface PortfolioData {
  personal: {
    name: string;
    role: string;
    headline: string;
    bio: string;
    college: string;
    degree: string;
    year: string;
    cgpa?: string;
    location: string;
    availability: string;
    email: string;
    resumeUrl: string;
    aboutPhotoUrl?: string;
    aboutPhotoZoom?: number;
    aboutPhotoPositionX?: number;
    aboutPhotoPositionY?: number;
    coverPhotoUrl?: string;
    coverPhotoZoom?: number;
    coverPhotoPositionX?: number;
    coverPhotoPositionY?: number;
    desktopPhotoUrl?: string;
    desktopPhotoZoom?: number;
    desktopPhotoPositionX?: number;
    desktopPhotoPositionY?: number;
    mobilePhotoUrl?: string;
    mobilePhotoZoom?: number;
    mobilePhotoPositionX?: number;
    mobilePhotoPositionY?: number;
    desktopWordmark?: string;
    desktopRole?: string;
    desktopHeadline?: string;
    desktopTagline?: string;
    desktopPhotoChip?: string;
    desktopPhotoTag?: string;
    desktopPhotoSignature?: string;
    desktopProjectsBtnText?: string;
    desktopAboutBtnText?: string;
    desktopContactBtnText?: string;
    desktopClickHereText?: string;
    desktopCtaTitle?: string;
    desktopCtaSubtitle?: string;
    desktopEyebrow?: string;
    mobileBadge1?: string;
    mobileBadge2?: string;
    mobileTagline?: string;
    mobileScrollText1?: string;
    mobileScrollText2?: string;
    mobileScrollColor1?: string;
    mobileScrollColor2?: string;
    mobileScrollTextColor1?: string;
    mobileScrollTextColor2?: string;
    mobileCtaButtonBg?: string;
    mobileCtaButtonTextColor?: string;
    mobileCtaButtonShadowColor?: string;
    mobileClickHereBadgeBg?: string;
    mobileClickHereBadgeTextColor?: string;
    mobileCoverAutoPhotoColors?: boolean;
    showMobileActivePill?: boolean;
    showDesktopCurrentRole?: boolean;
    showMobileCurrentRole?: boolean;
    showCoverSkills?: boolean;
    coverLabTitle?: string;
    coverSkills?: CoverSkillChip[];
    coverPersonaColor?: string;
    coverRoleTrackColor?: string;
    coverLayout?: "split" | "reversed" | "centered";
    coverNameFont?: "bricolage" | "jakarta" | "grotesk" | "syne" | "brush";
    coverNameAccentStyle?: "underline" | "highlight" | "solid" | "none";
    coverNameAccentColor?: string;
    coverBadgeType?: "study" | "job" | "internship" | "research";
    coverBadgeStyle?: "editorial" | "brutalist" | "inline";
    showCoverDoodles?: boolean;
    locationBadgeColor?: string;
    showAboutRole?: boolean;
    showEducationBadge?: boolean;
    aboutEducationDegree?: string;
    aboutEducationCollege?: string;
    enableAboutPhotoFlip?: boolean;
    showAboutFlipJob?: boolean;
    showAboutFlipEducation?: boolean;
    aboutFlipJobTitle?: string;
    aboutFlipJobOrg?: string;
    aboutFlipJobPeriod?: string;
    aboutFlipJobLocation?: string;
    aboutFlipJobSummary?: string;
    aboutFlipEduDegree?: string;
    aboutFlipEduCollege?: string;
    aboutFlipEduPeriod?: string;
    aboutFlipEduStatus?: string;
    aboutFlipEduSummary?: string;
    showAboutFlipExtra?: boolean;
    aboutFlipExtraLabel?: string;
    aboutFlipExtraBadge?: string;
    aboutFlipExtraTitle?: string;
    aboutFlipExtraSummary?: string;
    aboutFlipExtraTags?: string;
    showAboutFlipSocials?: boolean;
    showDevelopmentTrajectory?: boolean;
    showExperienceSection?: boolean;
    showLaurelsSection?: boolean;
    laurelsTitle?: string;
    laurelsBadgeText?: string;
    laurelsSubtitle?: string;
    aboutPhotoTag?: string;
    aboutCurrentWork?: string;
    aboutWorkPlace?: string;
    aboutRoleType?: string;
    aboutRoleTag?: string;
    aboutRoleStatusText?: string;
    aboutRoleIcon?: string;
    aboutRoleCardStyle?: "paper" | "bordered" | "tinted" | string;
    mobileCardName?: string;
    mobileNameColor?: string;
    mobileNowBadgeText?: string;
    mobileNowBadgeBg?: string;
    mobileNowBadgeTextColor?: string;
    mobileWashiTapeColor?: string;
    mobileWashiTapeStyle?: "striped" | "solid" | "dots" | "none" | string;
    mobileCenterTrackText?: string;
    mobileCenterTrackIcon?: string;
    mobileCenterTrackTextColor?: string;
    mobileCenterTrackBg?: string;
    mobileCenterTrackBorder?: string;
    mobileCenterTrackShadowColor?: string;
    showMobileCenterTrackPill?: boolean;
    mobileRolePillText?: string;
    mobileRolePillIcon?: string;
    mobileRolePillBg?: string;
    mobileRolePillBorder?: string;
    mobileRolePillTextColor?: string;
    mobileWorkplacePillText?: string;
    mobileWorkplacePillIcon?: string;
    mobileWorkplacePillBg?: string;
    mobileWorkplacePillBorder?: string;
    mobileWorkplacePillTextColor?: string;
    mobileCardBg?: string;
    mobileCardBorder?: string;
    mobileCardShadowColor?: string;
    mobileSocialButtonStyle?: "stickers" | "white" | "dark" | string;
    mobileActiveStatusText?: string;
    mobileConnectNote?: string;
    mobileConnectNoteColor?: string;
    mobileClickHereBadgeText?: string;
    mobileCtaButtonText?: string;
    showMobileTopHud?: boolean;
    mobileTopStatusText?: string;
    showMobileSubtitle?: boolean;
    mobileSubtitle?: string;
    showMobileFocusChips?: boolean;
    mobileFocusChips?: string;
    mobileDarkAdaptiveCard?: boolean;
    aboutHighlightedWords?: string;
    aboutHighlightColor?: string;
    aboutPersonaHeading?: string;
    aboutPersonaBadge?: string;
    aboutPersonaColor?: string;
    aboutZoneBadge?: string;
    aboutHeading?: string;
    aboutSubtitle?: string;
    projectsHeading?: string;
    projectsSubtitle?: string;
    projectsViewMode?: "deck" | "grid";
    projectsShowSplats?: boolean;
    projectsShowBarcode?: boolean;
    projectsTilt?: number;
    certificatesHeading?: string;
    certificatesSubtitle?: string;
    certificatesViewMode?: "vault" | "grid";
    certificatesShowSplats?: boolean;
    certificatesShowBarcode?: boolean;
    certificatesTilt?: number;
    skillsBadge?: string;
    skillsHeading?: string;
    skillsSubtitle?: string;
    experienceEyebrow?: string;
    experienceTitle?: string;
    experienceSubtitle?: string;
    showAboutChapterRibbon?: boolean;
    aboutChapterNumber?: string;
    aboutChapterTitle?: string;
    aboutChapterColor?: string;
    showProjectsChapterRibbon?: boolean;
    projectsChapterNumber?: string;
    projectsChapterTitle?: string;
    projectsChapterColor?: string;
    showCertificatesChapterRibbon?: boolean;
    certificatesChapterNumber?: string;
    certificatesChapterTitle?: string;
    certificatesChapterColor?: string;
    showContactChapterRibbon?: boolean;
    contactChapterNumber?: string;
    contactChapterTitle?: string;
    contactChapterColor?: string;
    enableWorkPassFlip?: boolean;
    workPassBackMode?: "auto" | "impact" | "overview" | "both" | "skills" | "custom" | string;
    workPassBackLayout?: "editorial" | "cards" | "dossier" | string;
    workPassBackTheme?: "obsidian" | "paper" | "emerald" | "glass" | string;
    workPassBackCustomHeading?: string;
    workPassBackCustomNote?: string;
    showWorkPassBackHeader?: boolean;
    showWorkPassBackSkills?: boolean;
    showWorkPassBackFooter?: boolean;
    currentCountry?: string;
    currentCity?: string;
    currentWork?: string;
    currentStatusNote?: string;
    currentTimezone?: string;
    currentTimezoneIana?: string;
    contactTitle?: string;
    contactSubtitle?: string;
    contactDoodleNote?: string;
    contactFormTitle?: string;
    contactMailboxNote?: string;
    contactButtonText?: string;
    // Built-in Adaptive Europass Resume / CV settings (persisted in personal JSON)
    resumeCvEnabled?: boolean;
    resumeCvTemplate?: "europass" | "ats";
    resumeCvAccent?: string;
    resumeCvSubtitle?: string;
    resumeCvSummary?: string;
    resumeCvPhone?: string;
    resumeCvAddress?: string;
    resumeCvNationality?: string;
    resumeCvWebsite?: string;
    resumeCvLanguages?: string;
    resumeCvEducation?: {
      id: string;
      degree: string;
      institution: string;
      period: string;
      location?: string;
      score?: string;
      details?: string;
    }[];
    resumeCvShowPhoto?: boolean;
    resumeCvShowSummary?: boolean;
    resumeCvShowEducation?: boolean;
    resumeCvShowExperience?: boolean;
    resumeCvShowProjects?: boolean;
    resumeCvShowSkills?: boolean;
    resumeCvShowCerts?: boolean;
    resumeCvShowLaurels?: boolean;
    resumeCvShowLanguages?: boolean;
    resumeCvMaxProjects?: number;
    resumeCvMaxCerts?: number;
    resumeCvCompact?: boolean;
    contactSuccessMessage?: string;
    contactEmailLabel?: string;
    contactCoordinatesTitle?: string;
    currentStationBadge?: string;
    contactStationRole?: string;
    contactStationOrg?: string;
    showContactStationRole?: boolean;
    contactStampText?: string;
    contactStampCode?: string;
    projectsNavIcon?: "foldercode" | "code" | "folder" | "terminal" | "layers";
    coverDailyThoughtHeader?: string;
    coverDailyThoughtQuote?: string;
    coverDailyThoughtAuthor?: string;
    coverDailyThoughtSignature?: string;
    footerBrandName?: string;
    footerSubtitle?: string;
    footerTagline?: string;
    footerEasterEggText?: string;
  };
  socialLinks: {
    github: string;
    linkedin: string;
    kaggle?: string;
    leetcode?: string;
    twitter?: string;
    instagram?: string;
    website?: string;
    email: string;
    hiddenIds?: string[];
    customLinks?: CustomSocialLink[];
  };
  quickStats: {
    value: string;
    label: string;
    sublabel: string;
    tag?: string;
    icon?: string;
    color?: string;
  }[];
  education: {
    institution: string;
    degree: string;
    duration: string;
    status: string;
    score: string;
    courses: string[];
  };
  schooling: {
    institution: string;
    board: string;
    stream: string;
    year: string;
    percentage: string;
  };
  projectCategories?: string[];
  projects: Project[];
  skills: {
    category: string;
    items: string[];
    icon?: string;
    color?: string;
  }[];
  experiences?: Experience[];
  milestones?: TimelineMilestone[];
  certificateCategories?: string[];
  certificates: Certificate[];
  laurelItems?: LaurelItem[];
  customSections?: CustomSection[];
  dailyThoughts?: DailyThought[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Harsh Aryan",
    role: "AI & Data Science Specialist & Teaching Assistant",
    headline: "Exploring Data Science, Machine Learning Foundations & Scientific Computing.",
    bio: "Hi! I am Harsh Aryan, a curious 1st-year undergraduate student passionate about Artificial Intelligence, Data Science, and Mathematics. I spend my time mastering Python, Linear Algebra, Exploratory Data Analysis, and fundamental Machine Learning algorithms. I am eager to learn, build practical projects, participate in hackathons, and secure early internship opportunities.",
    college: "IIT Madras",
    degree: "Data Science and Applications",
    year: "Undergraduate",
    cgpa: "Active Student",
    location: "India & Open for Remote Opportunities",
    availability: "Seeking Summer 2026 Early Internships & Hackathon Collaborations",
    email: "harsharyan@outlook.com",
    resumeUrl: "/Harsh_Aryan_Resume.pdf",
    aboutPhotoUrl: "https://drive.google.com/file/d/1xLUZJagj-wfrrB2I3KAg-OLb95feTxHA/view?usp=sharing",
    aboutPhotoZoom: 1,
    aboutPhotoPositionX: 50,
    aboutPhotoPositionY: 20,
    coverPhotoUrl: "https://drive.google.com/file/d/1xLUZJagj-wfrrB2I3KAg-OLb95feTxHA/view?usp=sharing",
    coverPhotoZoom: 1,
    coverPhotoPositionX: 50,
    coverPhotoPositionY: 20,
    desktopPhotoUrl: "https://drive.google.com/file/d/1xLUZJagj-wfrrB2I3KAg-OLb95feTxHA/view?usp=sharing",
    desktopPhotoZoom: 1,
    desktopPhotoPositionX: 50,
    desktopPhotoPositionY: 20,
    mobilePhotoUrl: "https://drive.google.com/file/d/1xLUZJagj-wfrrB2I3KAg-OLb95feTxHA/view?usp=sharing",
    mobilePhotoZoom: 1,
    mobilePhotoPositionX: 50,
    mobilePhotoPositionY: 20,
    desktopWordmark: "HARSH ARYAN",
    desktopRole: "Teaching Assistant • IIT Madras",
    desktopHeadline: "Exploring Data Science, Machine Learning Foundations & Scientific Computing.",
    desktopTagline: "DESIGN · CODE · MACHINE LEARNING",
    desktopPhotoSignature: "Harsh Aryan",
    desktopProjectsBtnText: "Explore Projects",
    desktopAboutBtnText: "About & Story",
    desktopContactBtnText: "Contact Desk",
    desktopClickHereText: "CLICK HERE",
    desktopCtaTitle: "ENTER PORTFOLIO",
    desktopCtaSubtitle: "Tap to explore projects & story",
    mobileBadge1: "TA IIT Madras",
    mobileBadge2: "AI & Data Science",
    mobileTagline: "Teaching Machines To Learn • Building Scientific Software",
    mobileCardName: "HARSH ARYAN",
    mobileNameColor: "",
    mobileWashiTapeColor: "#facc15",
    mobileWashiTapeStyle: "striped",
    mobileNowBadgeText: "NOW",
    mobileNowBadgeBg: "#f43f5e",
    mobileNowBadgeTextColor: "#ffffff",
    mobileCenterTrackText: "INTERNSHIP · ACTIVE",
    mobileCenterTrackIcon: "✦",
    mobileCenterTrackTextColor: "#0369a1",
    mobileCenterTrackBg: "#e0f2fe",
    mobileCenterTrackBorder: "#0284c7",
    mobileCenterTrackShadowColor: "#000000",
    showMobileCenterTrackPill: true,
    mobileRolePillText: "Data Science Intern",
    mobileRolePillIcon: "✦",
    mobileRolePillBg: "#fef08a",
    mobileRolePillBorder: "#8b5cf6",
    mobileRolePillTextColor: "#6d28d9",
    mobileWorkplacePillText: "IIT Madras",
    mobileWorkplacePillIcon: "✦",
    mobileWorkplacePillBg: "#bae6fd",
    mobileWorkplacePillBorder: "#8b5cf6",
    mobileWorkplacePillTextColor: "#0369a1",
    mobileSocialButtonStyle: "stickers",
    mobileConnectNote: "LET'S CONNECT",
    mobileConnectNoteColor: "#000000",
    mobileCardBg: "#ffffff",
    mobileCardBorder: "#000000",
    mobileCardShadowColor: "#000000",
    showMobileTopHud: true,
    mobileTopStatusText: "📍 Chennai · Open to AI/ML",
    showMobileSubtitle: true,
    mobileSubtitle: "Exploring Data Science, ML & Scientific Computing",
    showMobileFocusChips: true,
    mobileFocusChips: "Python, PyTorch, Data Science, ML",
    mobileDarkAdaptiveCard: true,
    showDesktopCurrentRole: true,
    showMobileCurrentRole: true,
    showCoverSkills: true,
    coverLabTitle: "The Curious Lab",
    coverSkills: [
      { id: "python", label: "Python", color: "yellow", illustration: "python", description: "A curious snake untangles code." },
      { id: "sql", label: "SQL", color: "cyan", illustration: "sql", description: "Query packets flow into a little database." },
      { id: "machine-learning", label: "Machine Learning", color: "violet", illustration: "ml", description: "Signals travel through a tiny neural network." },
      { id: "data-analytics", label: "Data Analytics", color: "emerald", illustration: "analytics", description: "Discovering stories hidden inside data." },
      { id: "pandas", label: "Pandas", color: "rose", illustration: "pandas", description: "Bubbling frames reshape messy tables." },
      { id: "numpy", label: "NumPy", color: "sky", illustration: "numpy", description: "Matrices crunch numbers in rhythm." },
      { id: "scikit-learn", label: "Scikit-learn", color: "indigo", illustration: "sklearn", description: "Decision branches trace every prediction." },
      { id: "power-bi", label: "Power BI", color: "orange", illustration: "powerbi", description: "Hand-drawn charts bounce insights alive." },
    ],
    coverPersonaColor: "",
    coverRoleTrackColor: "",
    locationBadgeColor: "",
    showAboutRole: true,
    showEducationBadge: true,
    aboutEducationDegree: "Data Science and Applications",
    aboutEducationCollege: "IIT Madras",
    enableAboutPhotoFlip: true,
    showAboutFlipJob: true,
    showAboutFlipEducation: true,
    aboutFlipJobTitle: "",
    aboutFlipJobOrg: "",
    aboutFlipJobPeriod: "Current",
    aboutFlipJobLocation: "",
    aboutFlipJobSummary: "Mentoring cohorts in algorithms, computational logic, and Python programming.",
    aboutFlipEduDegree: "",
    aboutFlipEduCollege: "",
    aboutFlipEduPeriod: "2024 - 2028",
    aboutFlipEduStatus: "Undergraduate",
    aboutFlipEduSummary: "Foundational mathematics, machine learning, and scientific computing.",
    showAboutFlipSocials: true,
    showDevelopmentTrajectory: true,
    showExperienceSection: true,
    showLaurelsSection: true,
    laurelsTitle: "LAURELS",
    laurelsSubtitle: "Academic accolades, hackathon triumphs, research publications & technical literature.",
    aboutPhotoTag: "✦ TA @ IIT MADRAS",
    aboutCurrentWork: "Teaching Assistant",
    aboutWorkPlace: "IIT Madras",
    aboutRoleType: "auto",
    aboutRoleTag: "",
    aboutHighlightedWords: "Harsh Aryan, IIT Madras, Artificial Intelligence, Data Science, Machine Learning",
    aboutHighlightColor: "#f59e0b",
    aboutZoneBadge: "✦ THE MIND BEHIND THE ARCHITECTURE",
    aboutHeading: "Behind the Terminal",
    aboutSubtitle: "Curious mind blending machine learning fundamentals with expressive software architecture. Here is who I am, how I build, and where I am headed.",
    projectsHeading: "Projects and Builds",
    projectsSubtitle: "End-to-end exploratory data analysis, foundational machine learning algorithms, and scientific Python tools engineered with clean code and mathematical rigor.",
    certificatesHeading: "Certifications and Laurels",
    certificatesSubtitle: "Verified academic achievements, hackathon laurels, and institutional recognitions presented in compact widescreen landscape prints.",
    experienceTitle: "WORK & LEADERSHIP",
    experienceSubtitle: "A chronological flight track of engineering leadership, academic mentorship, and industry contributions.",
    currentCountry: "India",
    currentCity: "Chennai, India",
    currentWork: "Teaching Assistant @ IIT Madras",
    currentStatusNote: "Active & Open for Opportunities",
    currentTimezone: "Asia/Kolkata (UTC+5:30 IST)",
    currentTimezoneIana: "Asia/Kolkata",
    contactTitle: "Send a Dispatch",
    contactSubtitle: "Have an interesting machine learning challenge, internship opportunity, or algorithmic project in mind? Drop your inquiry directly into my terminal.",
    contactDoodleNote: "drop a note anytime 💌",
    contactFormTitle: "DIRECT INQUIRY DISPATCH",
    contactMailboxNote: "direct dispatch 📬",
    contactButtonText: "SEND DISPATCH",
    contactSuccessMessage: "Thank you! Your message has been received directly. I will follow up shortly.",
    contactEmailLabel: "ELECTRONIC MAIL",
    contactCoordinatesTitle: "CURRENT COORDINATES",
    currentStationBadge: "LIVE STATION",
    projectsNavIcon: "foldercode",
    coverDailyThoughtHeader: "A LITTLE THOUGHT FOR TODAY",
    coverDailyThoughtQuote: "Every great invention begins with an unreasonable idea.",
    coverDailyThoughtAuthor: "The Dreamer",
    coverDailyThoughtSignature: "Harsh's Daily Thoughts",
    footerBrandName: "HARSH ARYAN",
    footerSubtitle: "Teaching machines to learn • Scientific software",
    footerTagline: "crafting with code & mathematics",
    footerEasterEggText: "socius",
  },

  socialLinks: {
    github: "",
    linkedin: "",
    kaggle: "",
    leetcode: "",
    email: "mailto:harsharyan@outlook.com",
  },

  quickStats: [],

  education: {
    institution: "",
    degree: "",
    duration: "",
    status: "",
    score: "",
    courses: [],
  },

  schooling: {
    institution: "",
    board: "",
    stream: "",
    year: "",
    percentage: "",
  },

  projectCategories: [],

  projects: [],

  skills: [
    {
      category: "Programming & Core Tools",
      items: ["Python (Primary)", "C / C++ (Data Structures)", "SQL (Basic Queries)", "Git & GitHub", "Linux / Bash (Basics)", "VS Code"],
      icon: "code",
      color: "amber",
    },
    {
      category: "Data Science & Analysis",
      items: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Plotly", "Data Cleaning & EDA"],
      icon: "laptop",
      color: "emerald",
    },
    {
      category: "Machine Learning (Foundations)",
      items: ["Scikit-Learn", "Linear & Logistic Regression", "Decision Trees & Random Forests", "PyTorch (Basic Tensors & CNNs)", "Transfer Learning"],
      icon: "brain",
      color: "indigo",
    },
    {
      category: "Web & Deployment Basics",
      items: ["Streamlit (Interactive Apps)", "FastAPI (Basic Endpoints)", "HTML5 & Tailwind CSS", "Kaggle Notebooks", "Google Colab"],
      icon: "git",
      color: "cyan",
    },
    {
      category: "Mathematics for ML",
      items: ["Linear Algebra (Matrices & Vectors)", "Calculus (Derivatives & Gradients)", "Probability & Descriptive Statistics", "Discrete Math"],
      icon: "math",
      color: "rose",
    },
  ],

  experiences: [],

  certificateCategories: [],

  certificates: [],
  milestones: [],
  laurelItems: [],
  customSections: [],
  dailyThoughts: DEFAULT_DAILY_THOUGHTS,
};
