import { NextResponse } from "next/server";
import {
  getAdminSession,
  AUTH_COOKIE,
  GATE_COOKIE,
} from "@/lib/auth";

export async function GET() {
  const session = await getAdminSession();
  const googleClientId = (
    process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
    process.env.GOOGLE_CLIENT_ID ||
    ""
  ).trim();

  return NextResponse.json(
    {
      authenticated: session.authenticated,
      googleClientId,
      user: session.authenticated
        ? {
            name: session.username,
            email: session.email,
          }
        : null,
    },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      },
    }
  );
}

export async function POST() {
  return NextResponse.json(
    {
      error:
        "Password and static gate key logins are disabled. Sign in with your authorized Google account.",
    },
    { status: 403 }
  );
}

export async function DELETE() {
  const res = NextResponse.json({ success: true, message: "Logged out" });
  res.cookies.set({
    name: AUTH_COOKIE,
    value: "",
    httpOnly: true,
    maxAge: 0,
    path: "/",
  });
  res.cookies.set({
    name: GATE_COOKIE,
    value: "",
    httpOnly: true,
    maxAge: 0,
    path: "/",
  });
  return res;
}
