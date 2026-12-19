import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import {
  PORTFOLIO_CACHE_TAG,
  getStoredPortfolioData,
  saveStoredPortfolioData,
  resetStoredPortfolioData,
} from "@/lib/portfolioStore";
import { isAuthenticated } from "@/lib/auth";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { portfolioData, PortfolioData } from "@/data/portfolioData";
import { sanitizePortfolioForPublic } from "@/lib/seo";

export async function GET(req: Request) {
  // Reading url forces dynamic execution
  new URL(req.url);
  const authed = await isAuthenticated();

  // 1. Try Supabase cloud database if configured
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
        return NextResponse.json(
          authed ? mergedData : sanitizePortfolioForPublic(mergedData),
          {
            headers: {
              "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
              Pragma: "no-cache",
              Expires: "0",
            },
          }
        );
      }
    } catch (sbErr) {
      console.warn("Supabase fetch notice, falling back to local store:", sbErr);
    }
  }

  // 2. Fallback to local / memory store
  const data = getStoredPortfolioData();
  return NextResponse.json(authed ? data : sanitizePortfolioForPublic(data), {
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
      Pragma: "no-cache",
      Expires: "0",
    },
  });
}

export async function POST(req: Request) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json(
      { error: "Unauthorized access: Admin session expired or invalid" },
      { status: 401 }
    );
  }

  try {
    const updatedData = await req.json();
    if (!updatedData || !updatedData.personal) {
      return NextResponse.json({ error: "Invalid portfolio data payload" }, { status: 400 });
    }

    const dataToSave = {
      ...updatedData,
      _lastSavedAt: updatedData._lastSavedAt || Date.now(),
    };

    // 1. Always save to local / serverless store
    saveStoredPortfolioData(dataToSave);

    // 2. If Supabase is configured, persist directly to Supabase cloud table!
    if (isSupabaseConfigured && supabase) {
      const { error: sbErr } = await supabase
        .from("portfolio_data")
        .upsert(
          {
            id: "main",
            data: dataToSave,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "id" }
        );

      if (sbErr) {
        console.error("Supabase upsert error:", sbErr);
        return NextResponse.json(
          { error: `Cloud sync failed: ${sbErr.message}` },
          { status: 500 }
        );
      }
    }

    // Optional background sync to GitHub repository if GITHUB_TOKEN is configured in environment
    const ghToken = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
    if (ghToken) {
      (async () => {
        try {
          const owner = "harsharyann";
          const repo = "Portfolio";
          const filePath = "src/data/portfolio-store.json";
          const url = `https://api.github.com/repos/${owner}/${repo}/contents/${filePath}`;
          const getRes = await fetch(url, {
            headers: {
              Authorization: `Bearer ${ghToken}`,
              Accept: "application/vnd.github.v3+json",
            },
            cache: "no-store",
          });
          let sha: string | undefined;
          if (getRes.ok) {
            const getJson = await getRes.json();
            sha = getJson.sha;
          }
          const content = Buffer.from(JSON.stringify(dataToSave, null, 2)).toString("base64");
          await fetch(url, {
            method: "PUT",
            headers: {
              Authorization: `Bearer ${ghToken}`,
              Accept: "application/vnd.github.v3+json",
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              message: "chore: update portfolio store via admin console [skip ci]",
              content,
              sha,
            }),
          });
        } catch (syncErr) {
          console.warn("GitHub background sync notice:", syncErr);
        }
      })();
    }

    // Immediately invalidate tagged SSR cache & public routes so crawlers & visitors see updates instantly
    try {
      revalidateTag(PORTFOLIO_CACHE_TAG, { expire: 0 });
      revalidatePath("/");
      revalidatePath("/resume");
      revalidatePath("/sitemap.xml");
      revalidatePath("/robots.txt");
    } catch {}

    // Return compact ACK (never echo multi-MB base64 payload back on every save)
    return NextResponse.json(
      { success: true, _lastSavedAt: dataToSave._lastSavedAt },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      }
    );
  } catch (err: unknown) {
    console.error("Save portfolio error:", err);
    const message = err instanceof Error ? err.message : "Server error while saving";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT() {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const success = resetStoredPortfolioData();
  if (!success) {
    return NextResponse.json({ error: "Failed to reset portfolio data" }, { status: 500 });
  }

  const data = getStoredPortfolioData();

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase
        .from("portfolio_data")
        .upsert(
          {
            id: "main",
            data,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "id" }
        );
    } catch (sbErr) {
      console.error("Supabase reset exception:", sbErr);
    }
  }

  try {
    revalidateTag(PORTFOLIO_CACHE_TAG, { expire: 0 });
    revalidatePath("/", "layout");
    revalidatePath("/resume");
    revalidatePath("/sitemap.xml");
    revalidatePath("/robots.txt");
    revalidatePath("/admin");
  } catch {}

  return NextResponse.json({ success: true, data });
}
