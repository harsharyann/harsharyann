import { connection } from "next/server";
import { getFreshPortfolioData, getVerifiedLocalResumeUrl } from "@/lib/portfolioStore";
import { isAuthenticated } from "@/lib/auth";
import { sanitizePortfolioForPublic } from "@/lib/seo";
import { PortfolioHydrateBridge } from "./PortfolioHydrateBridge";

export async function ServerPortfolioHydrator() {
  await connection();
  const [freshData, authed] = await Promise.all([
    getFreshPortfolioData(),
    isAuthenticated(),
  ]);
  const payload = authed ? freshData : sanitizePortfolioForPublic(freshData);
  const verifiedLocalResumeUrl = getVerifiedLocalResumeUrl(freshData?.personal?.resumeUrl);
  return (
    <PortfolioHydrateBridge
      data={payload}
      verifiedLocalResumeUrl={verifiedLocalResumeUrl}
    />
  );
}
