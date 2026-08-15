import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE = "brilliant_admin_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 8;

type Session = {
  sub: string;
  role: "superuser";
  exp: number;
};

function env(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

function b64(value: string | Buffer): string {
  return Buffer.from(value).toString("base64url");
}

function sign(payload: string): string {
  return createHmac("sha256", env("AUTH_SECRET")).update(payload).digest("base64url");
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, encodedHash] = stored.split(":");
  if (!salt || !encodedHash) return false;
  const expected = Buffer.from(encodedHash, "base64url");
  const actual = scryptSync(password, salt, expected.length || 64);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export function createPasswordHash(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64);
  return `${salt}:${b64(hash)}`;
}

export function createSession(email: string): string {
  const payload: Session = {
    sub: email,
    role: "superuser",
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encoded = b64(JSON.stringify(payload));
  return `${encoded}.${sign(encoded)}`;
}

export function verifySession(token?: string): Session | null {
  if (!token) return null;
  const [encoded, signature] = token.split(".");
  if (!encoded || !signature) return null;
  const expected = Buffer.from(sign(encoded));
  const actual = Buffer.from(signature);
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null;
  try {
    const session = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as Session;
    if (session.role !== "superuser" || session.exp < Math.floor(Date.now() / 1000)) return null;
    return session;
  } catch {
    return null;
  }
}

export function isSuperuser(email: string, password: string): boolean {
  const configuredEmail = env("SUPERUSER_EMAIL").trim().toLowerCase();
  const configuredHash = env("SUPERUSER_PASSWORD_HASH");
  return email.trim().toLowerCase() === configuredEmail && verifyPassword(password, configuredHash);
}
