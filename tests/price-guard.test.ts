import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/env", () => ({
  authSecretBytes: () => new TextEncoder().encode("test-secret-at-least-32-characters-long!!"),
}));

import { diffPrices, hasLargeDrop, isLargeDrop } from "@/lib/price-guard";
import { can } from "@/lib/permissions";
import { codeMatches, newLoginCode, readChallenge, signChallenge } from "@/lib/admin-2fa";
import { SignJWT } from "jose";

const before = {
  priceCents: 12900,
  variants: [
    { id: "v1", priceCents: 12900 },
    { id: "v2", priceCents: 19900 },
  ],
};

describe("price changes", () => {
  it("reports nothing when every price is unchanged", () => {
    expect(
      diffPrices(before, {
        priceCents: 12900,
        variants: [
          { id: "v1", label: "Classic", priceCents: 12900 },
          { id: "v2", label: "Grande", priceCents: 19900 },
        ],
      })
    ).toEqual([]);
  });

  it("reports the base price and each changed size with its old value", () => {
    expect(
      diffPrices(before, {
        priceCents: 9900,
        variants: [
          { id: "v1", label: "Classic", priceCents: 12900 },
          { id: "v2", label: "Grande", priceCents: 100 },
        ],
      })
    ).toEqual([
      { label: null, oldCents: 12900, newCents: 9900 },
      { label: "Grande", oldCents: 19900, newCents: 100 },
    ]);
  });

  it("treats a size with no stored id, or an unknown id, as a new price", () => {
    const points = diffPrices(before, {
      priceCents: 12900,
      variants: [
        { label: "Grande", priceCents: 200 },
        { id: "made-up", label: "Mini", priceCents: 300 },
      ],
    });
    expect(points).toEqual([
      { label: "Grande", oldCents: null, newCents: 200 },
      { label: "Mini", oldCents: null, newCents: 300 },
    ]);
  });

  it("reports every price of a new product", () => {
    expect(
      diffPrices(null, { priceCents: 5000, variants: [{ label: "", priceCents: 7000 }] })
    ).toEqual([
      { label: null, oldCents: null, newCents: 5000 },
      { label: "Size", oldCents: null, newCents: 7000 },
    ]);
  });

  it("flags a cut of more than 30%, and not one of exactly 30%", () => {
    expect(isLargeDrop({ label: null, oldCents: 10000, newCents: 7000 })).toBe(false);
    expect(isLargeDrop({ label: null, oldCents: 10000, newCents: 6999 })).toBe(true);
    expect(isLargeDrop({ label: null, oldCents: 10000, newCents: 0 })).toBe(true);
    // Increases and brand-new prices are never a "drop".
    expect(isLargeDrop({ label: null, oldCents: 10000, newCents: 50000 })).toBe(false);
    expect(isLargeDrop({ label: null, oldCents: null, newCents: 1 })).toBe(false);
    expect(hasLargeDrop([{ label: "Grande", oldCents: 19900, newCents: 100 }])).toBe(true);
  });

  it("keeps price changes away from STAFF", () => {
    expect(can("ADMIN", "products:price")).toBe(true);
    expect(can("STAFF", "products:price")).toBe(false);
    expect(can("STAFF", "products:write")).toBe(true);
    expect(can("CUSTOMER", "products:price")).toBe(false);
  });
});

describe("admin sign-in code", () => {
  it("is always six digits", () => {
    for (let i = 0; i < 200; i++) expect(newLoginCode()).toMatch(/^\d{6}$/);
  });

  it("accepts only the code the challenge was issued for", async () => {
    const challenge = await readChallenge(await signChallenge("user_1", "042917", "/admin/orders"));
    expect(challenge).toMatchObject({ sub: "user_1", next: "/admin/orders" });
    expect(codeMatches(challenge!, "042917")).toBe(true);
    expect(codeMatches(challenge!, "042918")).toBe(false);
    expect(codeMatches(challenge!, "")).toBe(false);
    expect(codeMatches(challenge!, "42917")).toBe(false);
  });

  it("does not put the code, or a plain hash of it, in the cookie", async () => {
    const token = await signChallenge("user_1", "042917", "/admin");
    const payload = JSON.parse(Buffer.from(token.split(".")[1]!, "base64url").toString());
    expect(JSON.stringify(payload)).not.toContain("042917");
    const { createHash } = await import("crypto");
    expect(payload.mac).not.toBe(createHash("sha256").update("042917").digest("hex"));
    expect(payload.mac).not.toBe(
      createHash("sha256").update(`${payload.jti}:042917`).digest("hex")
    );
  });

  it("rejects a session token, a tampered token and a missing one", async () => {
    const secret = new TextEncoder().encode("test-secret-at-least-32-characters-long!!");
    const session = await new SignJWT({ role: "ADMIN", mac: "00" })
      .setProtectedHeader({ alg: "HS256" })
      .setSubject("user_1")
      .setJti("x")
      .setExpirationTime("1h")
      .sign(secret);
    expect(await readChallenge(session)).toBeNull();

    const good = await signChallenge("user_1", "111111", "/admin");
    expect(await readChallenge(good.slice(0, -3) + "abc")).toBeNull();
    expect(await readChallenge(undefined)).toBeNull();
  });

  it("rejects an expired challenge", async () => {
    vi.useFakeTimers();
    const token = await signChallenge("user_1", "111111", "/admin");
    vi.advanceTimersByTime(11 * 60 * 1000);
    expect(await readChallenge(token)).toBeNull();
    vi.useRealTimers();
  });
});
