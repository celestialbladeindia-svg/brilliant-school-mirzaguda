import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const SESSION_COOKIE = "brilliant_admin_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 8;
const PASSWORD_SALT = "brilliant-school-dev";
const SESSION_SECRET = "brilliant-school-mirzaguda-super-admin-change-me-2026";

type AdminRecord = { id: string; username: string; passwordHash: string; role: "admin" | "superuser"; enabled: boolean; permissions: string[] };
export type Session = { sub: string; role: "admin" | "superuser"; permissions: string[]; exp: number };

function readAdmins(): AdminRecord[] {
  try {
    const file = join(process.cwd(), "data", "admins.json");
    const parsed = JSON.parse(readFileSync(file, "utf8"));
    return Array.isArray(parsed.admins) ? parsed.admins : [];
  } catch { return []; }
}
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

export function isAuthConfigured(): boolean { return readAdmins().some((a) => a.enabled); }

export function findAdmin(username: string, password: string): AdminRecord | null {
  const admin = readAdmins().find((a) => a.enabled && a.username === username.trim());
  if (!admin) return null;
  const expected = Buffer.from(admin.passwordHash, "base64url");
  const actual = scryptSync(password, PASSWORD_SALT, expected.length);
  return expected.length === actual.length && timingSafeEqual(actual, expected) ? admin : null;
}

export function isSuperuser(username: string, password: string): boolean { return findAdmin(username, password)?.role === "superuser"; }
export function isAdministrator(username: string, password: string): boolean { return Boolean(findAdmin(username, password)); }

export function createSession(username: string): string {
  const admin = readAdmins().find((a) => a.enabled && a.username === username.trim());
  if (!admin) throw new Error("Administrator account is not enabled");
  return signed({ sub: admin.username, role: admin.role, permissions: admin.permissions, exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS } satisfies Session);
}

export function verifySession(token?: string): Session | null {
  const session = verifySigned<Session>(token);
  if (!session || !["admin", "superuser"].includes(session.role) || session.exp < Math.floor(Date.now() / 1000)) return null;
  return session;
}

export function can(session: Session | null, permission: string): boolean {
  return Boolean(session && (session.role === "superuser" || session.permissions.includes("all") || session.permissions.includes(permission)));
}
