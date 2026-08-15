import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createPendingSession, createSession, isAuthConfigured, isSuperuser, PENDING_COOKIE, SESSION_COOKIE, verifyExtendedAccess, verifyPending, verifySession } from "../../lib/auth";

async function primaryLogin(formData: FormData) {
  "use server";
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");
  if (!isSuperuser(email, password)) redirect("/admin?error=1");
  (await cookies()).set({ name: PENDING_COOKIE, value: createPendingSession(email), httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 60 * 10 });
  redirect("/admin?step=extended");
}

async function extendedLogin(formData: FormData) {
  "use server";
  const pending = verifyPending((await cookies()).get(PENDING_COOKIE)?.value);
  if (!pending) redirect("/admin?error=expired");
  const values = [1, 2, 3, 4, 5].map((n) => String(formData.get(`p${n}`) || ""));
  if (!verifyExtendedAccess(values)) redirect("/admin?step=extended&error=extended");
  const jar = await cookies();
  jar.set({ name: SESSION_COOKIE, value: createSession(pending.sub), httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 60 * 60 * 8 });
  jar.set({ name: PENDING_COOKIE, value: "", httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
  redirect("/admin");
}

async function logout() {
  "use server";
  const jar = await cookies();
  jar.set({ name: SESSION_COOKIE, value: "", httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
  jar.set({ name: PENDING_COOKIE, value: "", httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
  redirect("/admin");
}

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ error?: string; step?: string }> }) {
  const params = await searchParams;
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  const pending = verifyPending((await cookies()).get(PENDING_COOKIE)?.value);

  if (!session) {
    if (!isAuthConfigured()) {
      return (
        <main className="admin-shell"><div className="admin-wrap" style={{ maxWidth: 620 }}>
          <a href="/" style={{ color: "#0d4f91", fontWeight: 800, fontSize: 13 }}>← Public website</a>
          <div className="admin-card" style={{ marginTop: 35 }}>
            <p className="section-kicker">BRILLIANT SCHOOL · ADMIN</p>
            <h1 style={{ font: "800 38px/1.05 Manrope", margin: "12px 0" }}>Admin setup required.</h1>
            <p className="admin-muted">The public website is online, but the private superuser environment has not been configured in Vercel yet.</p>
            <div className="admin-error" style={{ marginTop: 20 }}>Authentication is intentionally locked until all server-side secrets are present.</div>
            <p className="admin-muted" style={{ marginTop: 15, fontSize: 12 }}>Required: AUTH_SECRET, SUPERUSER_EMAIL, SUPERUSER_PASSWORD_HASH and EXTENDED_P1_HASH through EXTENDED_P5_HASH.</p>
          </div>
        </div></main>
      );
    }

    if (params.step === "extended" && pending) {
      return (
        <main className="admin-shell"><div className="admin-wrap" style={{ maxWidth: 620 }}>
          <a href="/" style={{ color: "#0d4f91", fontWeight: 800, fontSize: 13 }}>← Public website</a>
          <div className="admin-card" style={{ marginTop: 35 }}>
            <p className="section-kicker">BRILLIANT SCHOOL · EXTENDED SECURITY</p>
            <h1 style={{ font: "800 38px/1.05 Manrope", margin: "12px 0" }}>Second gate.</h1>
            <p className="admin-muted">Primary credentials accepted. Complete all five private access phrases to create the superuser session.</p>
            {params.error === "extended" && <p className="admin-error">One or more access phrases were incorrect.</p>}
            <form className="admin-form" action={extendedLogin} style={{ marginTop: 22 }}>
              {[1,2,3,4,5].map((n) => <label key={n}>P{n} access phrase<input name={`p${n}`} type="password" required autoComplete="off" placeholder={`Extended login P${n}`} /></label>)}
              <button type="submit">Complete secure sign-in →</button>
            </form>
          </div>
        </div></main>
      );
    }

    return (
      <main className="admin-shell"><div className="admin-wrap" style={{ maxWidth: 520 }}>
        <a href="/" style={{ color: "#0d4f91", fontWeight: 800, fontSize: 13 }}>← Public website</a>
        <div className="admin-card" style={{ marginTop: 35 }}>
          <p className="section-kicker">BRILLIANT SCHOOL · ADMIN</p>
          <h1 style={{ font: "800 38px/1.05 Manrope", margin: "12px 0" }}>Website control room.</h1>
          <p className="admin-muted">Superuser access is protected by two sequential security gates.</p>
          {params.error && <p className="admin-error">Invalid credentials. If you are the administrator, try again.</p>}
          <form className="admin-form" action={primaryLogin} style={{ marginTop: 22 }}>
            <label>Username / email<input name="email" type="text" required autoComplete="username" placeholder="Superuser username" /></label>
            <label>Password<input name="password" type="password" required autoComplete="current-password" placeholder="Superuser password" /></label>
            <button type="submit">Continue →</button>
          </form>
        </div>
      </div></main>
    );
  }

  const items = [["Events", "0", "Add and edit school events"], ["Gallery", "0", "Manage campus and event photos"], ["Achievements", "0", "Publish student achievements"], ["Enquiries", "0", "Admissions submissions"]];
  return (
    <main className="admin-shell"><div className="admin-wrap">
      <div style={{ display: "flex", justifyContent: "space-between", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
        <div><p className="section-kicker">BRILLIANT SCHOOL · SUPERUSER</p><h1 style={{ font: "800 42px/1.05 Manrope", margin: "10px 0" }}>Good morning.</h1><p className="admin-muted">Secure website control room.</p></div>
        <form action={logout}><button className="admin-nav" style={{ border: 0, cursor: "pointer" }}>Sign out</button></form>
      </div>
      <nav className="admin-nav"><a href="/admin">Dashboard</a><a href="/admissions">Preview admissions</a><a href="/">View public site</a></nav>
      <div className="admin-grid" style={{ marginTop: 20 }}>{items.map(([title, count, description]) => <div className="admin-stat" key={title}><b>{count}</b><span>{title}</span><p className="admin-muted">{description}</p></div>)}</div>
      <div className="admin-card" style={{ marginTop: 20 }}><p className="section-kicker">CONTENT MANAGEMENT</p><h2 style={{ font: "800 28px Manrope", margin: "10px 0" }}>Your editing workspace</h2><p className="admin-muted">The superuser gate is live. The next backend pass will connect these controls to persistent content storage.</p><div className="admin-nav"><a href="#">Events</a><a href="#">Gallery</a><a href="#">Achievements</a><a href="#">Activities</a><a href="#">Facilities</a><a href="#">Announcements</a><a href="#">Admissions</a></div></div>
    </div></main>
  );
}
