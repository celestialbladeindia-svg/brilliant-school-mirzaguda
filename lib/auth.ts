import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE = "brilliant_admin_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 8;

// TEMPORARY DEVELOPMENT CREDENTIALS.
// Username is intentionally readable; replace it when the school is ready for production credentials.
export const SUPER_ADMIN_USERNAME = "MaximumAuthority";
// SHA-256/HMAC session signing and a scrypt password hash keep the password out of plaintext source.
// Current development password: admin. Replace SUPER_ADMIN_PASSWORD_HASH when changing it.
const SUPER_ADMIN_PASSWORD_SALT = "brilliant-school-dev";
const SUPER_ADMIN_PASSWORD_HASH = "mFr_kvQOXk9KhYthCpirSWVbnKfNPp2imlVF24uUwCD9F7z008UEL2rYEqN4K69AT2Jkhs4QJ_Qghqcg6sn9WQ";
const SESSION_SECRET = "brilliant-school-mirzaguda-super-admin-change-me-2026";

type Session = { sub: string; role: "superuser"; exp: number };

function b64(value: string | Buffer): string { return Buffer.from(value).toString("base64url"); }
function sign(payload: string): string { return createHmac("sha256", SESSION_SECRET).update(payload).digest("base64url"); }
function signed<T>(payload: T): string { const encoded = b64(JSON.stringify(payload)); return `${encoded}.${sign(encoded)}`; }

function verifySigned<T>(token: string | undefined): T | null {
  if (!token) return null;
  const [encoded, signature] = token.split(".");
  if (!encoded || !signature) return null;
  try {
    const expected = Buffer.from(sign(encoded));
    const actual = Buffer.from(signature);
    if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null;
    return JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as T;
  } catch { return null; }
}

export function isAuthConfigured(): boolean { return true; }

export function createSession(username: string): string {
  return signed({ sub: username, role: "superuser", exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS } satisfies Session);
}

export function verifySession(token?: string): Session | null {
  const session = verifySigned<Session>(token);
  if (!session || session.role !== "superuser" || session.exp < Math.floor(Date.now() / 1000)) return null;
  return session;
}

export function isSuperuser(username: string, password: string): boolean {
  if (username.trim() !== SUPER_ADMIN_USERNAME) return false;
  const expected = Buffer.from(SUPER_ADMIN_PASSWORD_HASH, "base64url");
  const actual = scryptSync(password, SUPER_ADMIN_PASSWORD_SALT, expected.length);
  return timingSafeEqual(actual, expected);
}
