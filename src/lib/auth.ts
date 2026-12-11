import { cookies } from "next/headers";
import crypto from "crypto";

export const AUTH_COOKIE = "portfolio_admin_auth";
export const GATE_COOKIE = "portfolio_admin_gate";

// Ephemeral fallback secret per server process if ADMIN_SECRET_KEY is not configured
const EPHEMERAL_SECRET = crypto.randomBytes(32).toString("hex");

function getSecretKey(): string {
  const configured = process.env.ADMIN_SECRET_KEY?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV === "production") {
    console.warn("ADMIN_SECRET_KEY is not configured; using ephemeral runtime secret.");
  }
  return EPHEMERAL_SECRET;
}

/**
 * Timing-safe string comparison to prevent timing attacks
 */
export function safeCompare(a: string, b: string): boolean {
  if (!a || !b) return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) {
    // Constant-time dummy compare to prevent length timing side-channel
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

export interface SessionPayload {
  u: string; // display name / username
  email?: string; // verified Google email
  iat: number; // issued at (ms)
  exp: number; // expires at (ms)
  nonce: string; // unique cryptographic nonce
}

/**
 * Generate a dynamic HMAC-SHA256 signed session token (7-day validity)
 */
export function createSessionToken(username: string, email?: string): string {
  const payload: SessionPayload = {
    u: username.trim(),
    email: email?.trim().toLowerCase(),
    iat: Date.now(),
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
    nonce: crypto.randomBytes(16).toString("hex"),
  };
  const payloadStr = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const hmac = crypto.createHmac("sha256", getSecretKey());
  hmac.update(payloadStr);
  const signature = hmac.digest("base64url");
  return `${payloadStr}.${signature}`;
}

/**
 * Verify HMAC signature and expiration of a dynamic session token
 */
export function verifySessionToken(
  token: string | undefined
): { valid: boolean; username?: string; email?: string } {
  if (!token || typeof token !== "string") return { valid: false };
  const parts = token.split(".");
  if (parts.length !== 2) return { valid: false };

  const [payloadStr, signature] = parts;
  const hmac = crypto.createHmac("sha256", getSecretKey());
  hmac.update(payloadStr);
  const expectedSig = hmac.digest("base64url");

  if (!safeCompare(signature, expectedSig)) {
    return { valid: false };
  }

  try {
    const json = Buffer.from(payloadStr, "base64url").toString("utf-8");
    const payload: SessionPayload = JSON.parse(json);
    if (!payload.exp || Date.now() > payload.exp) {
      return { valid: false };
    }
    return { valid: true, username: payload.u, email: payload.email };
  } catch {
    return { valid: false };
  }
}

/**
 * Return current authenticated admin session details if valid
 */
export async function getAdminSession(): Promise<{
  authenticated: boolean;
  username?: string;
  email?: string;
}> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;
  const verified = verifySessionToken(token);
  if (verified.valid) {
    return {
      authenticated: true,
      username: verified.username,
      email: verified.email,
    };
  }
  return { authenticated: false };
}

/**
 * Check if the current incoming request has a valid signed Google OAuth session cookie
 */
export async function isAuthenticated(): Promise<boolean> {
  const session = await getAdminSession();
  return session.authenticated;
}
