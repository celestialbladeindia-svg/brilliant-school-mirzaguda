import { NextResponse, type NextRequest } from "next/server";

const SESSION_COOKIE = "brilliant_admin_session";
const SESSION_SECRET = process.env.SESSION_SECRET || process.env.AUTH_SECRET || "";

const permissionForPath = (pathname: string) => {
  if (pathname === "/ADMINISTRATIVEHALL" || pathname === "/ADMINISTRATIVEHALL/") return null;
  if (pathname.startsWith("/ADMINISTRATIVEHALL/admins")) return "__superuser__";
  if (pathname.startsWith("/ADMINISTRATIVEHALL/management")) return "__superuser__";
  if (pathname.startsWith("/ADMINISTRATIVEHALL/analytics")) return "__superuser__";
  if (pathname.startsWith("/ADMINISTRATIVEHALL/history")) return "__superuser__";
  if (pathname.startsWith("/ADMINISTRATIVEHALL/security")) return "security";
  if (pathname.startsWith("/ADMINISTRATIVEHALL/audit")) return "security";
  if (pathname.startsWith("/ADMINISTRATIVEHALL/system")) return "system";
  if (pathname.startsWith("/ADMINISTRATIVEHALL/publishing")) return "publish";
  if (pathname.startsWith("/ADMINISTRATIVEHALL/honors")) return "honors";
  if (pathname.startsWith("/ADMINISTRATIVEHALL/voting")) return "honors:write";
  if (pathname.startsWith("/ADMINISTRATIVEHALL/houses")) return "houses";
  if (pathname.startsWith("/ADMINISTRATIVEHALL/media")) return "media";
  if (pathname.startsWith("/ADMINISTRATIVEHALL/events")) return "events";
  if (pathname.startsWith("/ADMINISTRATIVEHALL/academic-years")) return "content";
  if (pathname.startsWith("/ADMINISTRATIVEHALL/content")) return "content";
  if (pathname.startsWith("/ADMINISTRATIVEHALL/school-info")) return "content";
  if (pathname.startsWith("/ADMINISTRATIVEHALL/social")) return "content";
  if (pathname.startsWith("/ADMINISTRATIVEHALL/seo")) return "content";
  if (pathname.startsWith("/ADMINISTRATIVEHALL/control")) return null;
  return null;
};

function base64UrlDecode(value: string) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - normalized.length % 4) % 4);
  return atob(padded);
}

async function verifySession(token: string | undefined) {
  if (!token || !SESSION_SECRET) return null;
  const [encoded, signature] = token.split(".");
  if (!encoded || !signature) return null;
  try {
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(SESSION_SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
    const sigBytes = Uint8Array.from(base64UrlDecode(signature), c => c.charCodeAt(0));
    const valid = await crypto.subtle.verify("HMAC", key, sigBytes, new TextEncoder().encode(encoded));
    if (!valid) return null;
    return JSON.parse(base64UrlDecode(encoded)) as { sub: string; role: "admin" | "superuser"; permissions: string[]; exp: number };
  } catch {
    return null;
  }
}

function allowed(session: { role: "admin" | "superuser"; permissions: string[] } | null, required: string | null) {
  if (!required) return Boolean(session);
  if (!session) return false;
  if (session.role === "superuser" || session.permissions.includes("all")) return true;
  if (required === "__superuser__") return false;
  return session.permissions.includes(required);
}

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const response = NextResponse.next();
  const headers = response.headers;

  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("X-Frame-Options", "DENY");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Cross-Origin-Resource-Policy", "same-origin");
  headers.set("X-Permitted-Cross-Domain-Policies", "none");
  headers.set("X-DNS-Prefetch-Control", "off");
  headers.set("Origin-Agent-Cluster", "?1");
  headers.set("X-Powered-By", "");
  headers.set("Content-Security-Policy", "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self' 'unsafe-inline'; frame-src https://www.google.com https://www.google.com/maps/; connect-src 'self' https://api.github.com; upgrade-insecure-requests");

  if (request.nextUrl.protocol === "https:") headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");

  const isAdminRoute = pathname.startsWith("/ADMINISTRATIVEHALL");
  const required = permissionForPath(pathname);
  if (isAdminRoute) {
    const session = await verifySession(request.cookies.get(SESSION_COOKIE)?.value);
    if (!allowed(session, required)) {
      if (pathname === "/ADMINISTRATIVEHALL" || pathname === "/ADMINISTRATIVEHALL/") return response;
      const url = request.nextUrl.clone();
      url.pathname = "/ADMINISTRATIVEHALL";
      url.searchParams.set("error", "forbidden");
      return NextResponse.redirect(url);
    }
  }

  if (pathname === "/api/admin/publish") {
    const session = await verifySession(request.cookies.get(SESSION_COOKIE)?.value);
    if (!allowed(session, "publish")) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (pathname === "/api/highest-honor/manage") {
    const session = await verifySession(request.cookies.get(SESSION_COOKIE)?.value);
    if (!allowed(session, "honors:write")) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  return response;
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
