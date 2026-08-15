import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createSession, isAuthConfigured, isSuperuser, SESSION_COOKIE, verifySession } from "../../lib/auth";

async function login(formData: FormData) {
  "use server";
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");
  if (!isSuperuser(email, password)) redirect("/admin?error=1");
  const jar = await cookies();
  jar.set({ name: SESSION_COOKIE, value: createSession(email), httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 60 * 60 * 8 });
  redirect("/admin");
}

async function logout() {
  "use server";
  const jar = await cookies();
  jar.set({ name: SESSION_COOKIE, value: "", httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
  redirect("/admin");
}

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams;
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);

  if (!session) {
    return (
      <main className="admin-shell"><div className="admin-wrap" style={{ maxWidth: 520 }}>
        <a href="/" style={{ color: "#0d4f91", fontWeight: 800, fontSize: 13 }}>← Public website</a>
        <div className="admin-card" style={{ marginTop: 35 }}>
          <p className="section-kicker">BRILLIANT SCHOOL · ADMINISTRATOR</p>
          <h1 style={{ font: "800 38px/1.05 Manrope", margin: "12px 0" }}>Website control room.</h1>
          {!isAuthConfigured() ? (
            <><p className="admin-error">Administrator authentication is not configured yet.</p><p className="admin-muted">Set SUPERUSER_EMAIL, SUPERUSER_PASSWORD_HASH and AUTH_SECRET in Vercel. The account can then be changed later without editing the website.</p></>
          ) : (
            <><p className="admin-muted">Sign in with the administrator account.</p>{params.error && <p className="admin-error">Invalid administrator credentials.</p>}
            <form className="admin-form" action={login} style={{ marginTop: 22 }}>
              <label>Username<input name="email" type="text" required autoComplete="username" placeholder="Administrator username" /></label>
              <label>Password<input name="password" type="password" required autoComplete="current-password" placeholder="Administrator password" /></label>
              <button type="submit">Sign in →</button>
            </form></>
          )}
        </div>
      </div></main>
    );
  }

  const items = [["Events", "0", "Add and edit school events"], ["Gallery", "0", "Manage campus and event photos"], ["Achievements", "0", "Publish student achievements"], ["Enquiries", "0", "Admissions submissions"]];
  return (
    <main className="admin-shell"><div className="admin-wrap">
      <div style={{ display: "flex", justifyContent: "space-between", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
        <div><p className="section-kicker">BRILLIANT SCHOOL · ADMINISTRATOR</p><h1 style={{ font: "800 42px/1.05 Manrope", margin: "10px 0" }}>Good morning.</h1><p className="admin-muted">Secure website control room.</p></div>
        <form action={logout}><button className="admin-nav" style={{ border: 0, cursor: "pointer" }}>Sign out</button></form>
      </div>
      <nav className="admin-nav"><a href="/admin">Dashboard</a><a href="/admissions">Preview admissions</a><a href="/">View public site</a></nav>
      <div className="admin-grid" style={{ marginTop: 20 }}>{items.map(([title, count, description]) => <div className="admin-stat" key={title}><b>{count}</b><span>{title}</span><p className="admin-muted">{description}</p></div>)}</div>
      <div className="admin-card" style={{ marginTop: 20 }}><p className="section-kicker">CONTENT MANAGEMENT</p><h2 style={{ font: "800 28px Manrope", margin: "10px 0" }}>Your editing workspace</h2><p className="admin-muted">Events, gallery, achievements, activities, facilities, announcements and admissions are ready for the next persistent-content backend pass.</p><div className="admin-nav"><a href="#">Events</a><a href="#">Gallery</a><a href="#">Achievements</a><a href="#">Activities</a><a href="#">Facilities</a><a href="#">Announcements</a><a href="#">Admissions</a></div></div>
    </div></main>
  );
}
