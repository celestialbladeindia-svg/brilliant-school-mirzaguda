import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { SESSION_COOKIE, verifySession, can } from "../../../../lib/auth";

export async function POST() {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  if (!can(session, "publish")) {
    return NextResponse.json({ ok: false, error: "Publishing permission required" }, { status: 403 });
  }

  revalidatePath("/", "layout");
  revalidatePath("/honors");
  revalidatePath("/events");
  revalidatePath("/ADMINISTRATIVEHALL", "layout");

  return NextResponse.json({
    ok: true,
    publishedAt: new Date().toISOString(),
    publishedBy: session.sub,
    message: "Public-site changes published and caches revalidated.",
  });
}
