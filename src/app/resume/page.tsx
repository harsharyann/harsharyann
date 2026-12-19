import type { Metadata } from "next";
import { cacheTag, cacheLife } from "next/cache";
import { EuropassResumeView } from "@/components/EuropassResumeView";
import {
  PORTFOLIO_CACHE_TAG,
  getCachedPublicPortfolio,
} from "@/lib/portfolioStore";
import {
  extractTwitterHandle,
  getSiteUrl,
  resolveSeoImageUrl,
} from "@/lib/seo";

const siteUrl = getSiteUrl();

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  cacheTag(PORTFOLIO_CACHE_TAG);
  cacheLife({ stale: 300, revalidate: 300, expire: 3600 });

  const data = await getCachedPublicPortfolio();
  const personal = data.personal || {};
  const name = personal.name?.trim() || "Harsh Aryan";
  const role = (
    personal.resumeCvSubtitle ||
    personal.aboutCurrentWork ||
    personal.role ||
    personal.currentWork ||
    "Data Science & AI"
  ).trim();
  const college = (personal.aboutWorkPlace || personal.college || "").trim();
  const title = "Curriculum Vitae / Résumé";
  const fullTitle = `${title} | ${name}`;
  const description = (
    personal.resumeCvSummary ||
    `Live-synced Curriculum Vitae & ATS Résumé of ${name}${role ? `, ${role}` : ""}${college ? ` at ${college}` : ""}.`
  )
    .slice(0, 160)
    .trim();
  const imageUrl = resolveSeoImageUrl(
    personal.coverPhotoUrl ||
      personal.desktopPhotoUrl ||
      personal.aboutPhotoUrl ||
      "/app-logo.png",
    siteUrl
  );
  const twitterHandle = extractTwitterHandle(data.socialLinks?.twitter);

  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/resume`,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: `${siteUrl}/resume`,
      siteName: name,
      locale: "en_US",
      type: "profile",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(twitterHandle ? { creator: twitterHandle } : {}),
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default function ResumePage() {
  return <EuropassResumeView />;
}
