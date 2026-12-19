/**
 * Client-side icon processor for The Curious Lab.
 * Supports SVG, PNG, JPEG, and WebP:
 * - Sanitizes SVG markup safely (strips scripts, event handlers, javascript: URIs, foreignObject)
 * - Auto-strips solid full-canvas SVG background <rect> elements for transparency
 * - Auto-removes solid JPEG/PNG/WebP backgrounds via smooth edge flood-fill
 * - Detects whether artwork is dark monochrome so Dark Mode can render glowing chalk art
 */

export interface ProcessedLabIcon {
  dataUrl: string;
  isDarkArt: boolean;
  wasBackgroundRemoved: boolean;
  kind: "svg" | "raster";
}

const MAX_RASTER_PX = 160;
const MAX_FILE_BYTES = 1.5 * 1024 * 1024; // 1.5 MB raw limit

function parseHexOrRgbLuminance(raw: string | null | undefined): number | null {
  if (!raw) return null;
  const v = raw.trim().toLowerCase();
  if (!v || v === "none" || v === "transparent" || v === "currentcolor") return null;
  if (v === "white" || v === "#fff" || v === "#ffffff") return 1;
  if (v === "black" || v === "#000" || v === "#000000") return 0;

  let r = -1;
  let g = -1;
  let b = -1;

  if (v.startsWith("#")) {
    const clean = v.slice(1);
    if (clean.length === 3) {
      r = parseInt(clean[0] + clean[0], 16);
      g = parseInt(clean[1] + clean[1], 16);
      b = parseInt(clean[2] + clean[2], 16);
    } else if (clean.length === 6 || clean.length === 8) {
      r = parseInt(clean.slice(0, 2), 16);
      g = parseInt(clean.slice(2, 4), 16);
      b = parseInt(clean.slice(4, 6), 16);
    }
  } else {
    const m = v.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/);
    if (m) {
      r = Number(m[1]);
      g = Number(m[2]);
      b = Number(m[3]);
    }
  }

  if (Number.isNaN(r) || r < 0 || g < 0 || b < 0) return null;
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

function isOpaqueFullCanvasRect(el: Element, vbWidth: number, vbHeight: number): boolean {
  if (el.tagName.toLowerCase() !== "rect") return false;
  const fill = (el.getAttribute("fill") || "").trim().toLowerCase();
  if (fill === "none" || fill === "transparent") return false;
  const fillOpacity = el.getAttribute("fill-opacity");
  if (fillOpacity !== null && Number(fillOpacity) < 0.85) return false;

  const wAttr = (el.getAttribute("width") || "").trim();
  const hAttr = (el.getAttribute("height") || "").trim();
  const x = parseFloat(el.getAttribute("x") || "0") || 0;
  const y = parseFloat(el.getAttribute("y") || "0") || 0;

  const coversWidth =
    wAttr === "100%" ||
    (vbWidth > 0 && (parseFloat(wAttr) || 0) >= vbWidth * 0.92);
  const coversHeight =
    hAttr === "100%" ||
    (vbHeight > 0 && (parseFloat(hAttr) || 0) >= vbHeight * 0.92);

  return Math.abs(x) <= Math.max(2, vbWidth * 0.05) &&
    Math.abs(y) <= Math.max(2, vbHeight * 0.05) &&
    coversWidth &&
    coversHeight;
}

function sanitizeAndProcessSvg(svgText: string): ProcessedLabIcon {
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgText, "image/svg+xml");
  const parseErr = doc.querySelector("parsererror");
  if (parseErr) {
    throw new Error("Invalid SVG file. Please upload a clean SVG.");
  }

  const svgEl = doc.documentElement;
  if (!svgEl || svgEl.tagName.toLowerCase() !== "svg") {
    throw new Error("No valid <svg> root element found.");
  }

  // Strip dangerous elements
  const forbiddenTags = ["script", "foreignobject", "iframe", "object", "embed", "audio", "video"];
  forbiddenTags.forEach((tag) => {
    doc.querySelectorAll(tag).forEach((node) => node.remove());
  });

  // Strip dangerous attributes & CSS expressions
  const allEls = [svgEl, ...Array.from(svgEl.querySelectorAll("*"))];
  let luminanceSum = 0;
  let luminanceCount = 0;
  let wasBackgroundRemoved = false;

  // Ensure viewBox
  let vbW = 0;
  let vbH = 0;
  const vbAttr = svgEl.getAttribute("viewBox");
  if (vbAttr) {
    const parts = vbAttr.trim().split(/[\s,]+/).map(Number);
    if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
      vbW = parts[2];
      vbH = parts[3];
    }
  } else {
    const rawW = parseFloat(svgEl.getAttribute("width") || "0");
    const rawH = parseFloat(svgEl.getAttribute("height") || "0");
    if (rawW > 0 && rawH > 0) {
      vbW = rawW;
      vbH = rawH;
      svgEl.setAttribute("viewBox", `0 0 ${rawW} ${rawH}`);
    }
  }

  // Strip direct solid full-canvas background rects (keep nested icon shapes intact)
  Array.from(svgEl.children).forEach((child) => {
    if (isOpaqueFullCanvasRect(child, vbW, vbH)) {
      child.remove();
      wasBackgroundRemoved = true;
    }
  });
  // Also check if the very first child inside a single root <g> is a full-canvas background rect
  if (!wasBackgroundRemoved && svgEl.children.length === 1 && svgEl.children[0].tagName.toLowerCase() === "g") {
    const first = svgEl.children[0].children[0];
    if (first && isOpaqueFullCanvasRect(first, vbW, vbH)) {
      first.remove();
      wasBackgroundRemoved = true;
    }
  }

  allEls.forEach((el) => {
    if (!el.isConnected) return;
    // Remove event handlers & javascript URLs
    Array.from(el.attributes).forEach((attr) => {
      const name = attr.name.toLowerCase();
      const val = attr.value.trim().toLowerCase();
      if (
        name.startsWith("on") ||
        ((name === "href" || name === "xlink:href") &&
          (val.startsWith("javascript:") || val.startsWith("data:text/html")))
      ) {
        el.removeAttribute(attr.name);
      }
      if (name === "style" && (val.includes("expression(") || val.includes("@import") || val.includes("javascript:"))) {
        el.removeAttribute(attr.name);
      }
    });

    if (el.tagName.toLowerCase() === "style") {
      const css = (el.textContent || "").toLowerCase();
      if (css.includes("@import") || css.includes("expression(") || css.includes("javascript:")) {
        el.remove();
        return;
      }
    }

    // Estimate dominant ink luminance for Dark Mode auto-inversion
    const fillLum = parseHexOrRgbLuminance(el.getAttribute("fill"));
    const strokeLum = parseHexOrRgbLuminance(el.getAttribute("stroke"));
    if (fillLum !== null) {
      luminanceSum += fillLum;
      luminanceCount += 1;
    }
    if (strokeLum !== null) {
      luminanceSum += strokeLum;
      luminanceCount += 1;
    }
  });

  // Remove inline background styling from root <svg> so it renders transparently
  svgEl.removeAttribute("width");
  svgEl.removeAttribute("height");
  svgEl.setAttribute("preserveAspectRatio", "xMidYMid meet");
  const rootStyle = svgEl.getAttribute("style");
  if (rootStyle && /background/i.test(rootStyle)) {
    const cleanedStyle = rootStyle
      .split(";")
      .filter((decl) => decl.trim() && !/^\s*background/i.test(decl))
      .join(";");
    if (cleanedStyle) svgEl.setAttribute("style", cleanedStyle);
    else svgEl.removeAttribute("style");
    wasBackgroundRemoved = true;
  }

  // If SVG has no explicit fill/stroke anywhere, browsers default to solid black ink (#000)
  const isDarkArt = luminanceCount === 0 ? true : luminanceSum / luminanceCount < 0.44;

  const serializer = new XMLSerializer();
  const serialized = serializer
    .serializeToString(svgEl)
    .replace(/\r?\n/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();

  const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(serialized)}`;
  return {
    dataUrl,
    isDarkArt,
    wasBackgroundRemoved,
    kind: "svg",
  };
}

function colorDist(
  r1: number,
  g1: number,
  b1: number,
  r2: number,
  g2: number,
  b2: number
): number {
  const dr = r1 - r2;
  const dg = g1 - g2;
  const db = b1 - b2;
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

async function processRasterToTransparentPng(file: File): Promise<ProcessedLabIcon> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Could not decode image file."));
      el.src = objectUrl;
    });

    const srcW = img.naturalWidth || img.width || MAX_RASTER_PX;
    const srcH = img.naturalHeight || img.height || MAX_RASTER_PX;
    const scale = Math.min(1, MAX_RASTER_PX / Math.max(srcW, srcH));
    const w = Math.max(16, Math.round(srcW * scale));
    const h = Math.max(16, Math.round(srcH * scale));

    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) throw new Error("Canvas unavailable.");

    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);

    const imageData = ctx.getImageData(0, 0, w, h);
    const data = imageData.data;

    // Sample 4 corners to check if image has a removable solid background
    const corners: [number, number][] = [
      [0, 0],
      [w - 1, 0],
      [0, h - 1],
      [w - 1, h - 1],
    ];
    let opaqueCorners = 0;
    let sumR = 0;
    let sumG = 0;
    let sumB = 0;
    const cornerRgb: [number, number, number][] = [];

    corners.forEach(([cx, cy]) => {
      const idx = (cy * w + cx) * 4;
      const a = data[idx + 3];
      if (a > 215) {
        opaqueCorners += 1;
        sumR += data[idx];
        sumG += data[idx + 1];
        sumB += data[idx + 2];
        cornerRgb.push([data[idx], data[idx + 1], data[idx + 2]]);
      }
    });

    let wasBackgroundRemoved = false;

    if (opaqueCorners >= 3) {
      const bgR = sumR / opaqueCorners;
      const bgG = sumG / opaqueCorners;
      const bgB = sumB / opaqueCorners;
      const maxCornerSpread = Math.max(
        ...cornerRgb.map(([r, g, b]) => colorDist(r, g, b, bgR, bgG, bgB))
      );

      // Only flood-fill when the outer corners share a consistent background color (JPEG white/black/solid box)
      if (maxCornerSpread < 46) {
        const visited = new Uint8Array(w * h);
        const queue = new Int32Array(w * h);
        let head = 0;
        let tail = 0;
        const hardTol = 38;
        const softTol = 68;

        const enqueueIfBorderMatch = (x: number, y: number) => {
          const pos = y * w + x;
          if (visited[pos]) return;
          const idx = pos * 4;
          const d = colorDist(data[idx], data[idx + 1], data[idx + 2], bgR, bgG, bgB);
          if (data[idx + 3] < 20 || d <= softTol) {
            visited[pos] = 1;
            queue[tail++] = pos;
          }
        };

        for (let x = 0; x < w; x++) {
          enqueueIfBorderMatch(x, 0);
          enqueueIfBorderMatch(x, h - 1);
        }
        for (let y = 0; y < h; y++) {
          enqueueIfBorderMatch(0, y);
          enqueueIfBorderMatch(w - 1, y);
        }

        while (head < tail) {
          const pos = queue[head++];
          const x = pos % w;
          const y = (pos - x) / w;
          const idx = pos * 4;
          const d = colorDist(data[idx], data[idx + 1], data[idx + 2], bgR, bgG, bgB);

          if (d <= hardTol) {
            data[idx + 3] = 0;
          } else if (d < softTol) {
            const feather = (d - hardTol) / (softTol - hardTol);
            data[idx + 3] = Math.round(data[idx + 3] * feather * feather);
          }

          if (d <= hardTol + 14) {
            if (x > 0) enqueueIfBorderMatch(x - 1, y);
            if (x < w - 1) enqueueIfBorderMatch(x + 1, y);
            if (y > 0) enqueueIfBorderMatch(x, y - 1);
            if (y < h - 1) enqueueIfBorderMatch(x, y + 1);
          }
        }

        ctx.putImageData(imageData, 0, 0);
        wasBackgroundRemoved = true;
      }
    }

    // Measure average foreground luminance to guide Dark Mode chalkboard tint
    let lumSum = 0;
    let lumCount = 0;
    for (let i = 0; i < data.length; i += 4) {
      const a = data[i + 3];
      if (a > 120) {
        const lum = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
        lumSum += lum;
        lumCount += 1;
      }
    }
    const isDarkArt = lumCount > 0 ? lumSum / lumCount < 0.42 : false;

    const dataUrl = canvas.toDataURL("image/png");
    return {
      dataUrl,
      isDarkArt,
      wasBackgroundRemoved,
      kind: "raster",
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function processLabIconFile(file: File): Promise<ProcessedLabIcon> {
  if (!file) {
    throw new Error("No file selected.");
  }
  if (file.size > MAX_FILE_BYTES) {
    throw new Error("File is too large (max 1.5 MB).");
  }

  const lowerName = (file.name || "").toLowerCase();
  const isSvg = file.type === "image/svg+xml" || lowerName.endsWith(".svg");

  if (isSvg) {
    const text = await file.text();
    return sanitizeAndProcessSvg(text);
  }

  if (
    file.type.startsWith("image/") ||
    /\.(png|jpe?g|webp)$/i.test(lowerName)
  ) {
    return processRasterToTransparentPng(file);
  }

  throw new Error("Unsupported file type. Upload SVG, PNG, JPEG, or WebP.");
}

export function isSafeLabIconUrl(raw?: string | null): boolean {
  const v = (raw || "").trim();
  if (!v) return false;
  if (/^data:image\/(svg\+xml|png|jpeg|jpg|webp)[;,]/i.test(v)) return true;
  if (/^https?:\/\//i.test(v)) return true;
  return false;
}
