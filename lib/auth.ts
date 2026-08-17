import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const SESSION_COOKIE = "brilliant_admin_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 8;
const LEGACY_PASSWORD_SALT = "brilliant-school-dev";
const SESSION_SECRET = process.env.SESSION_SECRET || process.env.AUTH_SECRET || "";

type AdminRecord = { id: string; username: string; passwordHash: string; role: "admin" | "superuser"; enabled: boolean; permissions: string[] };
export type Session = { sub: string; role: "admin" | "superuser"; permissions: string[]; exp: number };

function readAdmins(): AdminRecord[] {
  try {
    const parsed = JSON.parse(readFileSync(join(process.cwd(), "data", "admins.json"), "utf8"));
    return Array.isArray(parsed.admins) ? parsed.admins : [];
  } catch {
    return [];
  }
}

function b64(value: string | Buffer) { return Buffer.from(value).toString("base64url"); }
function sign(payload: string) {
  if (!SESSION_SECRET) throw new Error("Administrative session signing secret is not configured");
  return createHmac("sha256", SESSION_SECRET).update(payload).digest("base64url");
}
function signed<T>(payload: T) {
  const encoded = b64(JSON.stringify(payload));
  return `${encoded}.${sign(encoded)}`;
}
function verifySigned<T>(token?: string): T | null {
  if (!token || !SESSION_SECRET) return null;
  const [encoded, signature] = token.split(".");
  if (!encoded || !signature) return null;
  try {
    const expected = Buffer.from(sign(encoded));
    const actual = Buffer.from(signature);
    if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null;
    return JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as T;
  } catch {
    return null;
  }
}

export function passwordHashForStorage(password: string) {
  if (password.length > 256) throw new Error("Password is too long");
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${b64(scryptSync(password, salt, 64))}`;
}
export function getAdminRecords() { return readAdmins(); }
export function isAuthConfigured() { return Boolean(SESSION_SECRET) && readAdmins().some(a => a.enabled); }

function verifyPassword(password: string, stored: string) {
  if (password.length > 256 || stored.length > 512) return false;
  try {
    const separator = stored.indexOf(":");
    const salt = separator > 0 ? stored.slice(0, separator) : LEGACY_PASSWORD_SALT;
    const encodedHash = separator > 0 ? stored.slice(separator + 1) : stored;
    const expected = Buffer.from(encodedHash, "base64url");
    const actual = scryptSync(password, salt, expected.length);
    return expected.length > 0 && expected.length === actual.length && timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}

export function findAdmin(username: string, password: string): AdminRecord | null {
  if (username.length > 128 || password.length > 256) return null;
  const admin = readAdmins().find(a => a.enabled && a.username === username.trim());
  if (!admin || !verifyPassword(password, admin.passwordHash)) return null;
  return admin;
}
export function isSuperuser(username: string, password: string) { return findAdmin(username, password)?.role === "superuser"; }
export function isAdministrator(username: string, password: string) { return Boolean(findAdmin(username, password)); }

export function createSession(username: string) {
  if (!SESSION_SECRET) throw new Error("Administrative session signing secret is not configured");
  const admin = readAdmins().find(a => a.enabled && a.username === username.trim());
  if (!admin) throw new Error("Administrator account is not enabled");
  return signed({ sub: admin.username, role: admin.role, permissions: admin.permissions, exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS } satisfies Session);
}

export function verifySession(token?: string) {
  const session = verifySigned<Session>(token);
  if (!session || session.exp < Math.floor(Date.now() / 1000)) return null;
  const current = readAdmins().find(a => a.username === session.sub && a.enabled);
  if (!current) return null;
  return { sub: current.username, role: current.role, permissions: current.permissions, exp: session.exp } satisfies Session;
}
export function can(session: Session | null, permission: string) {
  return Boolean(session && (session.role === "superuser" || session.permissions.includes("all") || session.permissions.includes(permission)));
}
