"use client";

import { useEffect } from "react";
import { PortfolioData } from "@/data/portfolioData";
import { usePortfolio } from "@/context/PortfolioContext";

export function PortfolioHydrateBridge({
  data,
  verifiedLocalResumeUrl,
}: {
  data: PortfolioData;
  verifiedLocalResumeUrl?: string | null;
}) {
  const { syncServerSnapshot } = usePortfolio();

  useEffect(() => {
    syncServerSnapshot(data, verifiedLocalResumeUrl);
  }, [data, verifiedLocalResumeUrl, syncServerSnapshot]);

  return null;
}
