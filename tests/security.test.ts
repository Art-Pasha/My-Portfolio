import { describe, expect, it } from "vitest";
import { isSameOriginRequest } from "@/lib/ownerAuth";
import { parseUploadedImageDataUrl } from "@/lib/ownerMutations";
import { LoginRateLimiter } from "@/lib/rateLimit";

describe("security hardening checks", () => {
  it("enforces login brute-force rate limit and resets after success", () => {
    const limiter = new LoginRateLimiter(3, 60_000);
    const t0 = 1_700_000_000_000;

    expect(limiter.check("1.2.3.4", t0).allowed).toBe(true);
    limiter.recordFailure("1.2.3.4", t0);
    limiter.recordFailure("1.2.3.4", t0 + 1000);
    limiter.recordFailure("1.2.3.4", t0 + 2000);

    const blocked = limiter.check("1.2.3.4", t0 + 3000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);

    // Different IP is unaffected
    expect(limiter.check("5.6.7.8", t0 + 3000).allowed).toBe(true);

    // Resets cleanly after window expires or explicit reset
    expect(limiter.check("1.2.3.4", t0 + 61_000).allowed).toBe(true);
    limiter.recordFailure("1.2.3.4", t0 + 61_000);
    limiter.reset("1.2.3.4");
    expect(limiter.check("1.2.3.4", t0 + 62_000).allowed).toBe(true);
  });

  it("blocks cross-origin state-changing requests (CSRF protection)", () => {
    const sameOrigin = new Request("https://portfolio.vercel.app/api/owner/publish", {
      method: "POST",
      headers: {
        host: "portfolio.vercel.app",
        origin: "https://portfolio.vercel.app",
      },
    });
    expect(isSameOriginRequest(sameOrigin)).toBe(true);

    const evilOrigin = new Request("https://portfolio.vercel.app/api/owner/publish", {
      method: "POST",
      headers: {
        host: "portfolio.vercel.app",
        origin: "https://evil-site.example",
      },
    });
    expect(isSameOriginRequest(evilOrigin)).toBe(false);
  });

  it("blocks SVG uploads (stored XSS prevention) and spoofed image magic bytes", () => {
    const svgBase64 = Buffer.from(
      '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>'
    ).toString("base64");
    expect(() =>
      parseUploadedImageDataUrl(`data:image/svg+xml;base64,${svgBase64}`)
    ).toThrow(/Unsupported image format/);

    const fakePngBase64 = Buffer.from("<html>not a png</html>").toString("base64");
    expect(() =>
      parseUploadedImageDataUrl(`data:image/png;base64,${fakePngBase64}`)
    ).toThrow(/does not match/i);
  });
});
