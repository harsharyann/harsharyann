import { connection } from "next/server";
import {
  getCachedPublicPortfolio,
  getFreshPortfolioData,
  getVerifiedLocalResumeUrl,
} from "@/lib/portfolioStore";
import { isAuthenticated } from "@/lib/auth";
import { PortfolioHydrateBridge } from "./PortfolioHydrateBridge";

export async function ServerPortfolioHydrator() {
  await connection();
  const authed = await isAuthenticated();
  const payload = authed
    ? await getFreshPortfolioData()
    : await getCachedPublicPortfolio();
  const verifiedLocalResumeUrl = getVerifiedLocalResumeUrl(payload?.personal?.resumeUrl);
  return (
    <PortfolioHydrateBridge
      data={payload}
      verifiedLocalResumeUrl={verifiedLocalResumeUrl}
    />
  );
}
