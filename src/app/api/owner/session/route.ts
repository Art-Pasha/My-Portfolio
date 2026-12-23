import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getPublishMode } from "@/lib/githubPublish";
import {
  createSessionToken,
  getAdminPassword,
  isOwnerAuthConfigured,
  isOwnerCookieValid,
  isSameOriginRequest,
  OWNER_COOKIE_NAME,
  verifyOwnerPassword,
} from "@/lib/ownerAuth";
import { getClientIp, ownerLoginLimiter } from "@/lib/rateLimit";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(OWNER_COOKIE_NAME)?.value;
  return NextResponse.json({
    authenticated: isOwnerCookieValid(token),
    configured: isOwnerAuthConfigured(),
    publishMode: getPublishMode(),
  });
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }

  if (!isOwnerAuthConfigured()) {
    return NextResponse.json(
      {
        error:
          "ADMIN_PASSWORD is not configured in environment variables (.env.local / Vercel).",
      },
      { status: 503 }
    );
  }

  const clientIp = getClientIp(request);
  const rateCheck = ownerLoginLimiter.check(clientIp);
  if (!rateCheck.allowed) {
    return NextResponse.json(
      {
        error: `Too many failed attempts. Try again in ${rateCheck.retryAfterSeconds}s.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
      }
    );
  }

  let password = "";
  try {
    const body = (await request.json()) as { password?: unknown };
    if (typeof body.password === "string") {
      password = body.password;
    }
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const expected = getAdminPassword();
  if (!verifyOwnerPassword(password, expected)) {
    ownerLoginLimiter.recordFailure(clientIp);
    return NextResponse.json({ error: "Invalid password." }, { status: 401 });
  }

  ownerLoginLimiter.reset(clientIp);
  const token = createSessionToken(expected);
  const response = NextResponse.json({
    authenticated: true,
    publishMode: getPublishMode(),
  });

  response.cookies.set({
    name: OWNER_COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 7 * 24 * 60 * 60,
  });

  return response;
}

export async function DELETE(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }

  const response = NextResponse.json({ authenticated: false });
  response.cookies.set({
    name: OWNER_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
