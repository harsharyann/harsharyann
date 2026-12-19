import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { cacheTag, cacheLife } from "next/cache";
import "./globals.css";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { MagazineNav } from "@/components/MagazineNav";
import { ThemeProvider } from "@/components/ThemeProvider";
import { PortfolioProvider } from "@/context/PortfolioContext";
import { ServerPortfolioHydrator } from "@/components/ServerPortfolioHydrator";
import { FluidBackground } from "@/components/FluidBackground";
import {
  PORTFOLIO_CACHE_TAG,
  getCachedPublicPortfolio,
  getVerifiedLocalResumeUrl,
} from "@/lib/portfolioStore";
import { PortfolioData, Project } from "@/data/portfolioData";
import {
  extractTwitterHandle,
  getSiteUrl,
  isPlaceholderProfileUrl,
  resolveSeoImageUrl,
  safeJsonLdStringify,
} from "@/lib/seo";

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0a09" },
  ],
};

/**
 * Dynamic Pro SEO Metadata Generator
 * Automatically updates whenever user modifies personal info, projects, skills or headline in Admin!
 */
export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  cacheTag(PORTFOLIO_CACHE_TAG);
  cacheLife({ stale: 300, revalidate: 300, expire: 3600 });
  const data: PortfolioData = await getCachedPublicPortfolio();
  const personal = data.personal || {};
  const name = personal.name?.trim() || "Harsh Aryan";
  const role = (personal.aboutCurrentWork || personal.role || personal.currentWork || "Data Science & AI").trim();
  const college = (personal.aboutWorkPlace || personal.college || "IIT Madras").trim();
  const headline = (
    personal.desktopHeadline ||
    personal.headline ||
    personal.bio ||
    ""
  )
    .slice(0, 160)
    .trim();
  const rawOgPhoto =
    personal.coverPhotoUrl ||
    personal.desktopPhotoUrl ||
    personal.mobilePhotoUrl ||
    personal.aboutPhotoUrl ||
    "/app-logo.png";
  const seoTitle = role ? `${name} | ${role}${college && !role.toLowerCase().includes(college.toLowerCase()) ? ` @ ${college}` : ""}` : name;

  // Dynamic SEO keywords extracted from user's current projects, skills & technologies
  const skillNames = (data.skills || []).flatMap((g) => g.items || []);
  const projectTitles = (data.projects || []).map((p: Project) => p.title);
  const projectTechs = (data.projects || []).flatMap((p: Project) => p.technologies || []);
  const customKeywords = Array.from(
    new Set([
      name,
      `${name} ${college}`,
      `${name} Portfolio`,
      role,
      `${role} ${college}`,
      college,
      "AI Developer",
      "Data Science",
      "Machine Learning Engineer",
      "Python Developer",
      "IIT Madras Data Science",
      "Scientific Computing",
      "Deep Learning",
      "Creative Developer Portfolio",
      ...skillNames.slice(0, 10),
      ...projectTitles.slice(0, 6),
      ...projectTechs.slice(0, 6),
    ])
  );

  const absolutePhotoUrl = resolveSeoImageUrl(rawOgPhoto, siteUrl);
  const authorUrl =
    data.socialLinks?.github && !isPlaceholderProfileUrl(data.socialLinks.github)
      ? data.socialLinks.github
      : siteUrl;
  const twitterHandle = extractTwitterHandle(data.socialLinks?.twitter);

  return {
    title: {
      default: seoTitle,
      template: `%s | ${name}`,
    },
    description: headline,
    keywords: customKeywords,
    authors: [
      {
        name,
        url: authorUrl,
      },
    ],
    creator: name,
    publisher: name,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    alternates: {
      canonical: siteUrl,
    },
    openGraph: {
      title: seoTitle,
      description: headline,
      url: siteUrl,
      siteName: name,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: absolutePhotoUrl,
          width: 1200,
          height: 630,
          alt: seoTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: headline,
      ...(twitterHandle ? { creator: twitterHandle } : {}),
      images: [absolutePhotoUrl],
    },
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: [
        { url: "/favicon.png", type: "image/png", sizes: "192x192" },
        { url: "/favicon.ico", sizes: "any" },
      ],
      shortcut: "/favicon.ico",
      apple: "/apple-touch-icon.png",
    },
    category: "technology",
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialPortfolioData: PortfolioData = await getCachedPublicPortfolio();
  const initialVerifiedLocalResumeUrl = getVerifiedLocalResumeUrl(
    initialPortfolioData?.personal?.resumeUrl
  );
  const personal = initialPortfolioData.personal || {};
  const name = personal.name?.trim() || "Harsh Aryan";
  const role = (personal.aboutCurrentWork || personal.role || personal.currentWork || "").trim();
  const college = (personal.aboutWorkPlace || personal.college || "").trim();
  const bio = personal.bio || personal.headline || "";
  const headline = (personal.desktopHeadline || personal.headline || bio).trim();
  const photoUrl = resolveSeoImageUrl(
    personal.coverPhotoUrl || personal.desktopPhotoUrl || personal.mobilePhotoUrl || personal.aboutPhotoUrl,
    siteUrl
  );

  const allSkills = Array.from(
    new Set((initialPortfolioData.skills || []).flatMap((g) => g.items || []).filter(Boolean))
  );
  const sameAsList = Array.from(
    new Set([
      ...Object.entries(initialPortfolioData.socialLinks || {})
        .filter(
          ([key, val]) =>
            key !== "customLinks" &&
            typeof val === "string" &&
            val.startsWith("http") &&
            !isPlaceholderProfileUrl(val)
        )
        .map(([, val]) => val as string),
      ...(initialPortfolioData.socialLinks?.customLinks || [])
        .filter(
          (item) =>
            item?.isVisible !== false &&
            typeof item?.url === "string" &&
            item.url.startsWith("http") &&
            !isPlaceholderProfileUrl(item.url)
        )
        .map((item) => item.url),
    ])
  );
  const currentExp = (initialPortfolioData.experiences || []).find(
    (exp) => exp?.isCurrent || /present|current/i.test(exp?.period || "")
  );
  const knowsLanguageList = (personal.resumeCvLanguages || "")
    .split(",")
    .map((l) => l.trim())
    .filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name,
        ...(role ? { jobTitle: role } : {}),
        ...(college
          ? {
              affiliation: {
                "@type": "CollegeOrUniversity",
                name: college,
              },
            }
          : {}),
        ...(currentExp?.company
          ? {
              worksFor: {
                "@type": "Organization",
                name: currentExp.company,
                ...(currentExp.companyUrl ? { url: currentExp.companyUrl } : {}),
              },
            }
          : {}),
        description: bio,
        image: photoUrl,
        ...(personal.email ? { email: `mailto:${personal.email}` } : {}),
        url: siteUrl,
        mainEntityOfPage: {
          "@id": `${siteUrl}/#profilepage`,
        },
        sameAs: sameAsList,
        ...(knowsLanguageList.length > 0 ? { knowsLanguage: knowsLanguageList } : {}),
        knowsAbout: allSkills.length > 0 ? allSkills : [
          "Artificial Intelligence",
          "Machine Learning",
          "Data Science",
          "Python",
          "Deep Learning",
          "Scientific Computing",
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: personal.currentCity || "Chennai",
          addressCountry: personal.currentCountry || "India",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name,
        url: siteUrl,
        description: headline,
        publisher: {
          "@id": `${siteUrl}/#person`,
        },
        inLanguage: "en-US",
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: siteUrl,
        name,
        isPartOf: {
          "@id": `${siteUrl}/#website`,
        },
        mainEntity: {
          "@id": `${siteUrl}/#person`,
        },
      },
      // Dynamic CreativeWork / SoftwareSourceCode for all live projects
      ...((initialPortfolioData.projects && initialPortfolioData.projects.length > 0)
        ? [
            {
              "@type": "ItemList",
              name: "Featured Engineering & AI Projects",
              itemListElement: initialPortfolioData.projects.map((p, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                item: {
                  "@type": "SoftwareSourceCode",
                  name: p.title,
                  description: p.description,
                  programmingLanguage: p.technologies?.join(", "),
                  codeRepository: p.githubUrl || undefined,
                  url: p.liveUrl || p.githubUrl || `${siteUrl}/#projects`,
                },
              })),
            },
          ]
        : []),
      // Dynamic Laurels / Certificates Credentials
      ...((initialPortfolioData.certificates && initialPortfolioData.certificates.length > 0)
        ? [
            {
              "@type": "ItemList",
              name: "Academic Honors & Professional Certifications",
              itemListElement: initialPortfolioData.certificates.map((c, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                item: {
                  "@type": "EducationalOccupationalCredential",
                  name: c.title,
                  credentialCategory: c.issuer,
                  url: c.credentialUrl || `${siteUrl}/#certificates`,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <html lang="en" className="bg-transparent text-[var(--foreground)]" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/png" sizes="192x192" href="/favicon.png" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Bungee&family=Caveat:wght@600;700&family=Dela+Gothic+One&family=Patrick+Hand&family=Permanent+Marker&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Reenie+Beanie&family=Space+Grotesk:wght@500;600;700;900&family=Syne:wght@700;800;900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLdStringify(jsonLd),
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var isMobileViewport = window.matchMedia('(max-width: 767px)').matches;
                  var saved = localStorage.getItem('portfolio-theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var hash = window.location.hash;
                  var hasHash = Boolean(hash && hash !== '#cover' && hash !== '#');
                  var lastSec = sessionStorage.getItem('socius_last_section');
                  var coverDismissed = hash !== '#cover' && (sessionStorage.getItem('socius_cover_dismissed') === 'true' || hasHash || Boolean(lastSec && lastSec !== 'cover'));
                  if (coverDismissed) {
                    document.documentElement.setAttribute('data-cover-dismissed', '1');
                  } else {
                    document.documentElement.removeAttribute('data-cover-dismissed');
                  }
                  if ('scrollRestoration' in window.history) {
                    window.history.scrollRestoration = 'manual';
                  }
                  var useDark = (isMobileViewport && !coverDismissed)
                    ? prefersDark
                    : (saved === 'dark' || (!saved && prefersDark));
                  if (useDark) {
                    document.documentElement.classList.add('dark');
                    document.documentElement.classList.remove('light');
                    document.documentElement.setAttribute('data-theme', 'dark');
                  } else {
                    document.documentElement.classList.add('light');
                    document.documentElement.classList.remove('dark');
                    document.documentElement.setAttribute('data-theme', 'light');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-news-texture flex flex-col antialiased selection:bg-indigo-600 selection:text-white dark:selection:bg-white dark:selection:text-black transition-colors duration-200">
        <ThemeProvider>
          <PortfolioProvider
            initialData={initialPortfolioData}
            initialVerifiedLocalResumeUrl={initialVerifiedLocalResumeUrl}
          >
            <Suspense fallback={null}>
              <ServerPortfolioHydrator />
            </Suspense>
            <FluidBackground />
            <ScrollProgressBar />
            <MagazineNav />
            <div className="relative z-10 flex-1 flex flex-col">{children}</div>
          </PortfolioProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
