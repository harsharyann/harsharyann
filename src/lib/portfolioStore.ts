import fs from "fs";
import path from "path";
import os from "os";
import { cacheTag, cacheLife } from "next/cache";
import { portfolioData, PortfolioData } from "@/data/portfolioData";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { sanitizePortfolioForPublic } from "@/lib/seo";

export const PORTFOLIO_CACHE_TAG = "portfolio-data";

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  category: string;
  message: string;
  timestamp: string;
  read: boolean;
}

const DATA_DIR = path.join(process.cwd(), "src", "data");
const STORE_PATH = path.join(DATA_DIR, "portfolio-store.json");
const MESSAGES_PATH = path.join(DATA_DIR, "messages-store.json");

const TMP_STORE_PATH = path.join(os.tmpdir(), "portfolio-store.json");
const TMP_MESSAGES_PATH = path.join(os.tmpdir(), "messages-store.json");

let memoryPortfolioCache: PortfolioData | null = null;
let memoryMessagesCache: ContactMessage[] | null = null;

export function getVerifiedLocalResumeUrl(rawUrl?: string | null): string | null {
  const trimmed = (rawUrl || "").trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) return null;
  const withoutQuery = trimmed.split(/[?#]/)[0];
  if (!withoutQuery || withoutQuery.includes("..")) return null;
  try {
    const publicDir = path.resolve(process.cwd(), "public");
    const targetPath = path.resolve(publicDir, withoutQuery.replace(/^\/+/, ""));
    if (!targetPath.startsWith(publicDir + path.sep)) return null;
    if (fs.existsSync(targetPath) && fs.statSync(targetPath).isFile()) {
      return trimmed;
    }
  } catch {
    return null;
  }
  return null;
}

export async function fetchAuthoritativePortfolio(): Promise<{
  data: PortfolioData;
  source: "supabase" | "local";
}> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("portfolio_data")
        .select("data")
        .eq("id", "main")
        .maybeSingle();

      if (!error && data?.data && data.data.personal) {
        const mergedData: PortfolioData = {
          ...data.data,
          personal: {
            ...portfolioData.personal,
            ...data.data.personal,
          },
        };
        memoryPortfolioCache = mergedData;
        return { data: mergedData, source: "supabase" };
      }
      if (error) {
        console.warn("Supabase fetch error, falling back to local store:", error.message);
      }
    } catch (sbErr) {
      console.warn("Supabase SSR fetch notice, falling back:", sbErr);
    }
  }

  return { data: getStoredPortfolioData(), source: "local" };
}

export async function getFreshPortfolioData(): Promise<PortfolioData> {
  const result = await fetchAuthoritativePortfolio();
  return result.data;
}

/**
 * Tagged, server-cached authoritative public portfolio snapshot for SSR,
 * `generateMetadata()`, and JSON-LD.
 * - Instantly invalidated on every Admin save/reset via `revalidateTag(PORTFOLIO_CACHE_TAG, { expire: 0 })`.
 * - Shortens cache lifetime automatically if Supabase had a transient error so it self-heals fast.
 */
export async function getCachedPublicPortfolio(): Promise<PortfolioData> {
  "use cache";
  cacheTag(PORTFOLIO_CACHE_TAG);
  const { data, source } = await fetchAuthoritativePortfolio();
  if (source === "supabase") {
    cacheLife({
      stale: 300,
      revalidate: 300,
      expire: 3600,
    });
  } else {
    // Keep stale >= 300 and expire >= 300 so Next.js 16 App Shell prerender
    // never treats the cache as runtime/blocking data; short revalidate still
    // retries Supabase quickly in the background.
    cacheLife({
      stale: 300,
      revalidate: 60,
      expire: 3600,
    });
  }
  return sanitizePortfolioForPublic(data);
}

export function getStoredPortfolioData(): PortfolioData {
  let tmpData: PortfolioData | null = null;
  try {
    if (fs.existsSync(TMP_STORE_PATH)) {
      const raw = fs.readFileSync(TMP_STORE_PATH, "utf8");
      const parsed = JSON.parse(raw);
      if (parsed && parsed.personal) {
        tmpData = parsed;
      }
    }
  } catch {}

  let diskData: PortfolioData | null = null;
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, "utf8");
      const parsed = JSON.parse(raw);
      if (parsed && parsed.personal) {
        diskData = parsed;
      }
    }
  } catch (err) {
    console.error("Error reading portfolio-store.json:", err);
  }

  const tmpTime = (tmpData as (PortfolioData & { _lastSavedAt?: number }) | null)?._lastSavedAt || 0;
  const diskTime = (diskData as (PortfolioData & { _lastSavedAt?: number }) | null)?._lastSavedAt || 0;
  const memTime = (memoryPortfolioCache as (PortfolioData & { _lastSavedAt?: number }) | null)?._lastSavedAt || 0;

  let selected: PortfolioData | null = null;
  if (memoryPortfolioCache && memTime >= tmpTime && memTime >= diskTime) {
    selected = memoryPortfolioCache;
  } else if (tmpData && diskData) {
    selected = tmpTime >= diskTime ? tmpData : diskData;
  } else if (tmpData) {
    selected = tmpData;
  } else if (diskData) {
    selected = diskData;
  } else if (memoryPortfolioCache) {
    selected = memoryPortfolioCache;
  }

  if (selected && selected.personal) {
    const merged: PortfolioData = {
      ...selected,
      personal: {
        ...portfolioData.personal,
        ...selected.personal,
      },
    };
    memoryPortfolioCache = merged;
    return merged;
  }

  // Fallback to default portfolioData
  memoryPortfolioCache = portfolioData;
  return portfolioData;
}

export function saveStoredPortfolioData(newData: PortfolioData): boolean {
  memoryPortfolioCache = newData;
  const serialized = JSON.stringify(newData);

  // 1. Always write to serverless /tmp (guaranteed writable on Vercel / Lambda)
  try {
    fs.writeFileSync(TMP_STORE_PATH, serialized, "utf8");
  } catch (tmpErr) {
    console.warn("Could not write to tmp:", tmpErr);
  }

  // 2. Also write to project data folder if filesystem is writable (local dev)
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, serialized, "utf8");
  } catch {
    // Normal on serverless (read-only filesystem)
  }

  return true;
}

export function resetStoredPortfolioData(): boolean {
  memoryPortfolioCache = portfolioData;
  try {
    fs.writeFileSync(TMP_STORE_PATH, JSON.stringify(portfolioData, null, 2), "utf8");
  } catch {}
  try {
    fs.writeFileSync(STORE_PATH, JSON.stringify(portfolioData, null, 2), "utf8");
  } catch {}
  return true;
}

export function getStoredMessages(): ContactMessage[] {
  if (memoryMessagesCache) {
    return memoryMessagesCache;
  }

  // 1. Try /tmp
  try {
    if (fs.existsSync(TMP_MESSAGES_PATH)) {
      const raw = fs.readFileSync(TMP_MESSAGES_PATH, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        memoryMessagesCache = parsed;
        return parsed;
      }
    }
  } catch {}

  // 2. Try disk
  try {
    if (fs.existsSync(MESSAGES_PATH)) {
      const raw = fs.readFileSync(MESSAGES_PATH, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        memoryMessagesCache = parsed;
        return parsed;
      }
    }
  } catch {}

  memoryMessagesCache = [];
  return [];
}

export function saveStoredMessage(msg: Omit<ContactMessage, "id" | "timestamp" | "read">): ContactMessage {
  const current = getStoredMessages();
  const newMsg: ContactMessage = {
    ...msg,
    id: "msg_" + Date.now() + "_" + Math.random().toString(36).substring(2, 7),
    timestamp: new Date().toISOString(),
    read: false,
  };

  const updated = [newMsg, ...current];
  memoryMessagesCache = updated;

  try {
    fs.writeFileSync(TMP_MESSAGES_PATH, JSON.stringify(updated, null, 2), "utf8");
  } catch {}
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(MESSAGES_PATH, JSON.stringify(updated, null, 2), "utf8");
  } catch {}

  return newMsg;
}

export function markStoredMessageRead(id: string, read: boolean): boolean {
  const current = getStoredMessages();
  const updated =
    id === "all"
      ? current.map((m) => ({ ...m, read }))
      : current.map((m) => (m.id === id ? { ...m, read } : m));
  memoryMessagesCache = updated;

  const serialized = JSON.stringify(updated);
  try {
    fs.writeFileSync(TMP_MESSAGES_PATH, serialized, "utf8");
  } catch {}
  try {
    fs.writeFileSync(MESSAGES_PATH, serialized, "utf8");
  } catch {}

  return true;
}

export function deleteStoredMessage(id: string): boolean {
  const current = getStoredMessages();
  const updated = current.filter((m) => m.id !== id);
  memoryMessagesCache = updated;

  try {
    fs.writeFileSync(TMP_MESSAGES_PATH, JSON.stringify(updated, null, 2), "utf8");
  } catch {}
  try {
    fs.writeFileSync(MESSAGES_PATH, JSON.stringify(updated, null, 2), "utf8");
  } catch {}

  return true;
}

export function clearAllStoredMessages(): boolean {
  memoryMessagesCache = [];

  try {
    fs.writeFileSync(TMP_MESSAGES_PATH, JSON.stringify([], null, 2), "utf8");
  } catch {}
  try {
    fs.writeFileSync(MESSAGES_PATH, JSON.stringify([], null, 2), "utf8");
  } catch {}

  return true;
}
