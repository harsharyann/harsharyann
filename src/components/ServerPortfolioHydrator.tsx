import { connection } from "next/server";
import { getFreshPortfolioData, getVerifiedLocalResumeUrl } from "@/lib/portfolioStore";
import { PortfolioHydrateBridge } from "./PortfolioHydrateBridge";

export async function ServerPortfolioHydrator() {
  await connection();
  const freshData = await getFreshPortfolioData();
  const verifiedLocalResumeUrl = getVerifiedLocalResumeUrl(freshData?.personal?.resumeUrl);
  return (
    <PortfolioHydrateBridge
      data={freshData}
      verifiedLocalResumeUrl={verifiedLocalResumeUrl}
    />
  );
}
