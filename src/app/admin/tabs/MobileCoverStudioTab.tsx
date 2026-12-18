"use client";

import React from "react";
import { BaseTabProps } from "../shared";
import { DesktopCoverStudioTab } from "./DesktopCoverStudioTab";

/**
 * Unified Cover Studio wrapper defaulting to the Mobile Phone preview.
 * Keeps legacy `mobile-cover` tab compatibility while using a single shared
 * Cover Photo & Cover Identity across both Laptop and Phone.
 */
export function MobileCoverStudioTab(props: BaseTabProps) {
  return <DesktopCoverStudioTab {...props} defaultDevice="mobile" />;
}
