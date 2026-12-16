import { NextResponse } from "next/server";
import { createSessionToken, AUTH_COOKIE } from "@/lib/auth";

function getAllowedEmails(): string[] {
  const raw = process.env.ADMIN_ALLOWED_GOOGLE_EMAIL || "harsharyan.work@gmail.com";
  return raw
    .split(",")
    .map((e) => e.toLowerCase().trim())
    .filter(Boolean);
}

function isSecureCookie(req: Request): boolean {
  if (process.env.NODE_ENV !== "production") return false;
  const proto = req.headers.get("x-forwarded-proto");
  if (proto && proto.includes("https")) return true;
  const url = req.url || "";
  if (url.startsWith("https://")) return true;
  return false;
}

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let credential = "";
    const isFormPost =
      contentType.includes("application/x-www-form-urlencoded") ||
      contentType.includes("multipart/form-data");

    if (isFormPost) {
      const formData = await req.formData();
      credential = (formData.get("credential") as string) || "";
    } else {
      const body = await req.json().catch(() => ({}));
      credential = body.credential || "";
    }

    if (!credential) {
      if (isFormPost) {
        return NextResponse.redirect(new URL("/admin?error=missing_token", req.url));
      }
      return NextResponse.json({ error: "Missing Google ID token" }, { status: 400 });
    }

    // Verify token with Google's official OAuth tokeninfo API
    const googleRes = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`,
      { cache: "no-store" }
    );

    if (!googleRes.ok) {
      if (isFormPost) {
        return NextResponse.redirect(new URL("/admin?error=invalid_token", req.url));
      }
      return NextResponse.json(
        { error: "Invalid or expired Google authentication token" },
        { status: 401 }
      );
    }

    const payload = await googleRes.json();

    // Verify OAuth audience matches our configured Google Client ID
    const expectedClientId = (
      process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
      process.env.GOOGLE_CLIENT_ID ||
      ""
    ).trim();
    if (expectedClientId && payload.aud !== expectedClientId) {
      if (isFormPost) {
        return NextResponse.redirect(new URL("/admin?error=invalid_audience", req.url));
      }
      return NextResponse.json(
        { error: "Invalid token audience for this application." },
        { status: 401 }
      );
    }

    const email = (payload.email || "").toLowerCase().trim();
    const emailVerified = payload.email_verified === "true" || payload.email_verified === true;

    if (!emailVerified || !email) {
      if (isFormPost) {
        return NextResponse.redirect(new URL("/admin?error=unverified_email", req.url));
      }
      return NextResponse.json(
        { error: "Unverified Google account. Please verify your email with Google first." },
        { status: 403 }
      );
    }

    const allowedEmails = getAllowedEmails();
    const isAuthorized = allowedEmails.some((allowed) => allowed === email);

    if (!isAuthorized) {
      console.warn(`Unauthorized login attempt from Google account: ${email}`);
      if (isFormPost) {
        return NextResponse.redirect(new URL("/admin?error=unauthorized", req.url));
      }
      return NextResponse.json(
        {
          error: `Access Denied: '${email}' is not authorized to access this Admin Console.`,
        },
        { status: 403 }
      );
    }

    const username = payload.name || email.split("@")[0] || "Harsh Aryan";
    const sessionToken = createSessionToken(username, email);

    const response = isFormPost
      ? NextResponse.redirect(new URL("/admin", req.url))
      : NextResponse.json({
          success: true,
          message: `Welcome, ${payload.name || "Harsh"}!`,
          user: {
            name: payload.name,
            email: payload.email,
            picture: payload.picture,
          },
        });

    response.cookies.set({
      name: AUTH_COOKIE,
      value: sessionToken,
      httpOnly: true,
      secure: isSecureCookie(req),
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (err) {
    console.error("Google Auth Error:", err);
    return NextResponse.json(
      { error: "Server error during Google authentication" },
      { status: 500 }
    );
  }
}
