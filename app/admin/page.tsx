import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createSession, isSuperuser, SESSION_COOKIE, verifySession } from "../../lib/auth";

async function login(formData: FormData) {
  "use server";
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  if (!email || !password || !isSuperuser(email, password)) redirect("/admin?error=1");
  (await cookies()).set({
    name: SESSION_COOKIE,
    value: createSession(email),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  redirect("/admin");
}

async function logout() {
  "use server";
  (await cookies()).set({ name: SESSION_COOKIE, value: "", httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
  redirect("/admin");
}

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams;
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);

  if (!session) {
    return (
      <main className="admin-shell">
        <div className="admin-wrap" style={{ maxWidth: 520 }}>
          <a href="/" style={{ color: "#0d4f91", fontWeight: 800, fontSize: 13 }}>← Public website</a>
          <div className="admin-card" style={{ marginTop: 35 }}>
            <p className="section-kicker">BRILLIANT SCHOOL · SECURE ADMIN</p>
            <h1 style={{ font: "800 38px/1.05 Manrope", margin: "12px 0" }}>Website control room.</h1>
            <p className="admin-muted">Superuser access for managing the public school website.</p>
            {params.error && <p className="admin-error">Invalid email or password.</p>}
            <form className="admin-form" action={login} style={{ marginTop: 22 }}>
              <label>Email<input name="email" type="email" required autoComplete="username" placeholder="Superuser email" /></label>
              <label>Password<input name="password" type="password" required autoComplete="current-password" placeholder="Password" /></label>
              <button type="submit">Sign in securely →</button>
            </form>
            <p className="admin-muted" style={{ marginTop: 18, fontSize: 12 }}>Sessions expire after 8 hours. Credentials are never stored in the repository.</p>
          </div>
        </div>
      </main>
    );
  }

  const items = [
    ["Events", "0", "Add and edit school events"],
    ["Gallery", "0", "Manage campus and event photos"],
    ["Achievements", "0", "Publish student achievements"],
    ["Enquiries", "0", "Admissions submissions"],
  ];

  return (
    <main className="admin-shell">
      <div className="admin-wrap">
        <div style={{ display: "flex", justifyContent: "space-between", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
          <div><p className="section-kicker">BRILLIANT SCHOOL · SUPERUSER</p><h1 style={{ font: "800 42px/1.05 Manrope", margin: "10px 0" }}>Control room.</h1><p className="admin-muted">Signed in as {session.sub}</p></div>
          <form action={logout}><button className="admin-nav" style={{ border: 0, cursor: "pointer" }}>Sign out</button></form>
        </div>
        <nav className="admin-nav"><a href="/admin">Dashboard</a><a href="/admissions">Preview admissions</a><a href="/">View public site</a></nav>
        <div className="admin-grid" style={{ marginTop: 20 }}>{items.map(([title, count, description]) => <div className="admin-stat" key={title}><b>{count}</b><span>{title}</span><p className="admin-muted">{description}</p></div>)}</div>
        <div className="admin-card" style={{ marginTop: 20 }}>
          <p className="section-kicker">CONTENT MANAGEMENT</p>
          <h2 style={{ font: "800 28px Manrope", margin: "10px 0" }}>Your editing workspace</h2>
          <p className="admin-muted">The secure superuser shell is ready. The next backend pass can connect these controls to persistent content storage so management can add events, upload gallery images, publish achievements and review admissions enquiries from here.</p>
          <div className="admin-nav"><a href="#">Events</a><a href="#">Gallery</a><a href="#">Achievements</a><a href="#">Activities</a><a href="#">Facilities</a><a href="#">Announcements</a><a href="#">Admissions</a></div>
        </div>
      </div>
    </main>
  );
}
