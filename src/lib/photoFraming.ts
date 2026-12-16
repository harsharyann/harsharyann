import type React from "react";
import {
  formatGoogleDriveImageUrl,
  formatGoogleDriveThumbnailUrl,
  isGoogleDriveUrl,
} from "@/lib/googleDrive";

export const DEFAULT_COVER_FALLBACK_PHOTO = "/custom-cover.jpg";

/**
 * Builds an ordered list of image URLs to try for a cover/profile photo,
 * handling empty values, local paths, data URLs, Google Drive links, and proxy fallbacks.
 */
export function buildPhotoFallbackChain(
  primaryUrl?: string | null,
  legacyFallbackUrl?: string | null
): string[] {
  const candidates: string[] = [];
  const pushUnique = (val?: string | null) => {
    if (!val) return;
    const trimmed = val.trim();
    if (!trimmed) return;
    if (!candidates.includes(trimmed)) {
      candidates.push(trimmed);
    }
  };

  const rawList = [primaryUrl, legacyFallbackUrl];
  for (const raw of rawList) {
    if (!raw || !raw.trim()) continue;
    const trimmed = raw.trim();

    if (trimmed.startsWith("data:") || trimmed.startsWith("blob:")) {
      pushUnique(trimmed);
      continue;
    }

    if (isGoogleDriveUrl(trimmed)) {
      const lh3 = formatGoogleDriveImageUrl(trimmed);
      const thumb = formatGoogleDriveThumbnailUrl(trimmed, 1400);
      pushUnique(lh3);
      pushUnique(thumb);
      if (lh3.startsWith("https://")) {
        pushUnique(`/api/proxy-image?url=${encodeURIComponent(lh3)}`);
      }
      continue;
    }

    if (
      !trimmed.startsWith("/") &&
      !trimmed.startsWith("http://") &&
      !trimmed.startsWith("https://")
    ) {
      pushUnique(`/${trimmed}`);
    } else {
      pushUnique(trimmed);
    }
  }

  pushUnique(DEFAULT_COVER_FALLBACK_PHOTO);
  return candidates;
}

/**
 * Computes consistent CSS object-fit, object-position, and zoom transform
 * so framing controls behave identically in Admin previews and live covers.
 * Note: zoom < 1 switches to `contain` so zooming out shows the full uncropped photo
 * instead of shrinking an already-cropped rectangle with empty borders.
 */
export function getPhotoFramingStyle(
  zoom?: number,
  positionX?: number,
  positionY?: number
): React.CSSProperties {
  const safeZoom =
    typeof zoom === "number" && Number.isFinite(zoom) && zoom > 0 ? zoom : 1;
  const safeX =
    typeof positionX === "number" && Number.isFinite(positionX) ? positionX : 50;
  const safeY =
    typeof positionY === "number" && Number.isFinite(positionY) ? positionY : 20;

  if (safeZoom < 1) {
    return {
      objectFit: "contain",
      objectPosition: `${safeX}% ${safeY}%`,
      transform: "scale(1)",
      transformOrigin: `${safeX}% ${safeY}%`,
    };
  }

  return {
    objectFit: "cover",
    objectPosition: `${safeX}% ${safeY}%`,
    transform: `scale(${safeZoom})`,
    transformOrigin: `${safeX}% ${safeY}%`,
  };
}
