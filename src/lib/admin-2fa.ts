import "server-only";
import { createHmac, randomInt, randomUUID, timingSafeEqual } from "crypto";
import { SignJWT, jwtVerify } from "jose";
import { authSecretBytes } from "./env";

/**
 * Second step of the admin sign-in: a 6-digit code emailed to the account.
 *
 * A password alone used to open the dashboard, so one reused or phished
 * password was enough to reprice the whole catalogue. Now the password only
 * earns a code sent to the admin's inbox.
 *
 * Nothing is stored in the database. The pending sign-in lives in a short
 * signed cookie that names the account and carries a keyed hash of the code.
 * The hash is an HMAC under AUTH_SECRET on purpose: the cookie sits in the
 * browser of whoever typed the password, and a plain SHA-256 of a 6-digit code
 * can be reversed by trying all million values in under a second.
 */

export const CHALLENGE_COOKIE = "velvea_admin_2fa";
export const CHALLENGE_TTL_SECONDS = 10 * 60;

export type Challenge = { sub: string; next: string; jti: string; mac: string };

/**
 * Off only when ADMIN_LOGIN_CODE=off. That switch exists for one case: the
 * email provider is down and nobody can receive a code. It is set in Vercel,
 * which already takes more access than the dashboard gives.
 */
export function loginCodeEnabled(): boolean {
  return (process.env.ADMIN_LOGIN_CODE || "").trim().toLowerCase() !== "off";
}

export function newLoginCode(): string {
  // randomInt is uniform and from the CSPRNG; Math.random is neither.
  return String(randomInt(0, 1_000_000)).padStart(6, "0");
}

function codeMac(jti: string, code: string): string {
  return createHmac("sha256", authSecretBytes()).update(`${jti}:${code}`).digest("hex");
}

export async function signChallenge(userId: string, code: string, next: string): Promise<string> {
  const jti = randomUUID();
  return new SignJWT({ scope: "admin-2fa", next, mac: codeMac(jti, code) })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setJti(jti)
    .setIssuedAt()
    .setExpirationTime(`${CHALLENGE_TTL_SECONDS}s`)
    .sign(authSecretBytes());
}

/** Null when missing, expired, tampered with, or not a sign-in challenge at all. */
export async function readChallenge(token: string | undefined): Promise<Challenge | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, authSecretBytes());
    // The scope check matters: session and order tokens are signed with the
    // same secret and must not pass for a challenge.
    if (payload.scope !== "admin-2fa") return null;
    if (!payload.sub || !payload.jti || typeof payload.mac !== "string") return null;
    return {
      sub: payload.sub,
      jti: payload.jti,
      mac: payload.mac,
      next: typeof payload.next === "string" ? payload.next : "/admin",
    };
  } catch {
    return null;
  }
}

export function codeMatches(challenge: Challenge, code: string): boolean {
  if (!/^\d{6}$/.test(code)) return false;
  const expected = Buffer.from(challenge.mac, "hex");
  const given = Buffer.from(codeMac(challenge.jti, code), "hex");
  return expected.length === given.length && timingSafeEqual(expected, given);
}
