import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE = "brilliant_admin_session";
export const PENDING_COOKIE = "brilliant_admin_pending";
export const SESSION_TTL_SECONDS = 60 * 60 * 8;
export const PENDING_TTL_SECONDS = 60 * 10;

type Session = { sub: string; role: "superuser"; exp: number };
type Pending = { sub: string; role: "superuser-pending"; exp: number };

function env(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

export function isAuthConfigured(): boolean {
  return [
    "AUTH_SECRET",
    "SUPERUSER_EMAIL",
    "SUPERUSER_PASSWORD_HASH",
    "EXTENDED_P1_HASH",
    "EXTENDED_P2_HASH",
    "EXTENDED_P3_HASH",
    "EXTENDED_P4_HASH",
    "EXTENDED_P5_HASH",
  ].every((name) => Boolean(process.env[name]));
}

function b64(value: string | Buffer): string { return Buffer.from(value).toString("base64url"); }
function sign(payload: string): string { return createHmac("sha256", env("AUTH_SECRET")).update(payload).digest("base64url"); }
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

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, encodedHash] = stored.split(":");
  if (!salt || !encodedHash) return false;
  try {
    const expected = Buffer.from(encodedHash, "base64url");
    const actual = scryptSync(password, salt, expected.length || 64);
    return expected.length === actual.length && timingSafeEqual(expected, actual);
  } catch { return false; }
}

export function createPasswordHash(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64);
  return `${salt}:${b64(hash)}`;
}

export function createPendingSession(email: string): string {
  return signed({ sub: email, role: "superuser-pending", exp: Math.floor(Date.now() / 1000) + PENDING_TTL_SECONDS } satisfies Pending);
}

export function verifyPending(token?: string): Pending | null {
  const pending = verifySigned<Pending>(token);
  if (!pending || pending.role !== "superuser-pending" || pending.exp < Math.floor(Date.now() / 1000)) return null;
  return pending;
}

export function createSession(email: string): string {
  return signed({ sub: email, role: "superuser", exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS } satisfies Session);
}

export function verifySession(token?: string): Session | null {
  const session = verifySigned<Session>(token);
  if (!session || session.role !== "superuser" || session.exp < Math.floor(Date.now() / 1000)) return null;
  return session;
}

export function isSuperuser(email: string, password: string): boolean {
  if (!isAuthConfigured()) return false;
  const configuredEmail = env("SUPERUSER_EMAIL").trim().toLowerCase();
  return email.trim().toLowerCase() === configuredEmail && verifyPassword(password, env("SUPERUSER_PASSWORD_HASH"));
}

export function verifyExtendedAccess(values: string[]): boolean {
  if (!isAuthConfigured() || values.length !== 5) return false;
  return values.every((value, index) => verifyPassword(value, env(`EXTENDED_P${index + 1}_HASH`)));
}
