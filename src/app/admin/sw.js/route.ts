import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";

const ADMIN_SW_SCRIPT = `
self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Strict network-only pass-through: never cache admin HTML, auth checks, or API payloads offline
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(fetch(event.request));
});
`.trim();

export async function GET() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return new NextResponse("// Unauthorized", {
      status: 401,
      headers: {
        "Content-Type": "application/javascript; charset=utf-8",
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      },
    });
  }

  return new NextResponse(ADMIN_SW_SCRIPT, {
    status: 200,
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Service-Worker-Allowed": "/admin",
      "Cache-Control": "private, no-store, no-cache, must-revalidate, max-age=0",
    },
  });
}
