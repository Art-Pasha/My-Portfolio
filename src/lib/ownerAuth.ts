import crypto from "node:crypto";

export const OWNER_COOKIE_NAME = "portfolio_owner_session";
const DEFAULT_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function sha256(value: string): Buffer {
  return crypto.createHash("sha256").update(value, "utf8").digest();
}

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD?.trim() ?? "";
}

export function isOwnerAuthConfigured(): boolean {
  return getAdminPassword().length > 0;
}

export function verifyOwnerPassword(input: string, expected: string): boolean {
  if (!input || !expected) return false;
  const a = sha256(input);
  const b = sha256(expected);
  return crypto.timingSafeEqual(a, b);
}

export function createSessionToken(
  secret: string,
  ttlMs: number = DEFAULT_TTL_MS,
  now: number = Date.now()
): string {
  const expiresAt = String(now + ttlMs);
  const signature = crypto
    .createHmac("sha256", sha256(secret))
    .update(`owner:${expiresAt}`, "utf8")
    .digest("hex");
  return `${expiresAt}.${signature}`;
}

export function verifySessionToken(
  token: string | undefined,
  secret: string,
  now: number = Date.now()
): boolean {
  if (!token || !secret) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [expiresStr, providedSig] = parts;
  const expiresAt = Number(expiresStr);
  if (!Number.isFinite(expiresAt) || expiresAt <= now) return false;

  const expectedSig = crypto
    .createHmac("sha256", sha256(secret))
    .update(`owner:${expiresStr}`, "utf8")
    .digest("hex");

  const providedBuf = Buffer.from(providedSig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (providedBuf.length !== expectedBuf.length) return false;

  return crypto.timingSafeEqual(providedBuf, expectedBuf);
}

export function isOwnerCookieValid(cookieValue: string | undefined): boolean {
  const secret = getAdminPassword();
  if (!secret) return false;
  return verifySessionToken(cookieValue, secret);
}

export function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  const host =
    request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!host) return false;

  try {
    const parsedOrigin = new URL(origin);
    return parsedOrigin.host === host;
  } catch {
    return false;
  }
}
