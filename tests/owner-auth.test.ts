import { describe, expect, it } from "vitest";
import {
  createSessionToken,
  verifyOwnerPassword,
  verifySessionToken,
} from "@/lib/ownerAuth";

describe("owner authentication & HMAC session tokens", () => {
  it("verifies matching and non-matching passwords safely", () => {
    expect(verifyOwnerPassword("secret-123", "secret-123")).toBe(true);
    expect(verifyOwnerPassword("wrong", "secret-123")).toBe(false);
    expect(verifyOwnerPassword("", "secret-123")).toBe(false);
    expect(verifyOwnerPassword("secret-123", "")).toBe(false);
  });

  it("signs and verifies valid session tokens", () => {
    const now = 1_700_000_000_000;
    const token = createSessionToken("my-secret", 60_000, now);

    expect(verifySessionToken(token, "my-secret", now + 10_000)).toBe(true);
    expect(verifySessionToken(token, "other-secret", now + 10_000)).toBe(false);
  });

  it("rejects expired or tampered session tokens", () => {
    const now = 1_700_000_000_000;
    const token = createSessionToken("my-secret", 5_000, now);

    expect(verifySessionToken(token, "my-secret", now + 6_000)).toBe(false);
    expect(verifySessionToken(`${token}x`, "my-secret", now + 1_000)).toBe(false);
    expect(verifySessionToken("invalid-format", "my-secret", now)).toBe(false);
  });
});
