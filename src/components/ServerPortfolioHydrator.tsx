import { connection } from "next/server";
import { getFreshPortfolioData } from "@/lib/portfolioStore";
import { PortfolioHydrateBridge } from "./PortfolioHydrateBridge";

export async function ServerPortfolioHydrator() {
  await connection();
  const freshData = await getFreshPortfolioData();
  return <PortfolioHydrateBridge data={freshData} />;
}
