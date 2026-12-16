"use client";

import { useEffect } from "react";
import { PortfolioData } from "@/data/portfolioData";
import { usePortfolio } from "@/context/PortfolioContext";

export function PortfolioHydrateBridge({ data }: { data: PortfolioData }) {
  const { syncServerSnapshot } = usePortfolio();

  useEffect(() => {
    syncServerSnapshot(data);
  }, [data, syncServerSnapshot]);

  return null;
}
