import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createSession, isSuperuser, SESSION_COOKIE, verifySession } from "../../lib/auth";

async function login(formData: FormData) {
  "use server";
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  if (!email || !password || !isSuperuser(email, password)) redirect("/admin?error=1");
  (await cookies()).set({ name: SESSION_COOKIE, value: createSession(email), httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 60 * 60 * 8 });
  redirect("/admin");
}

async function logout() {
  "use server";
  (await cookies()).set({ name: SESSION_COOKIE, value: "", httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
  redirect("/admin");
}

const css = `
.admin-shell{min-height:100vh;background:#f5f7f6;color:#102039;padding:34px 20px 80px}.admin-wrap{width:min(1050px,100%);margin:0 auto}.admin-card{background:#fff;border:1px solid #dfe5eb;border-radius:22px;padding:30px;box-shadow:0 20px 50px rgba(7,26,53,.07)}.admin-muted{color:#66758b;line-height:1.7}.admin-error{background:#fff1f1;border:1px solid #f0c4c4;color:#9b2d2d;padding:12px 14px;border-radius:12px;font-size:13px}.admin-form{display:grid;gap:16px}.admin-form label{display:grid;gap:7px;font-size:12px;font-weight:800;letter-spacing:.03em}.admin-form input{border:1px solid #ccd6e0;border-radius:12px;padding:13px 14px;font:500 15px 'DM Sans',sans-serif;outline:none}.admin-form input:focus{border-color:#1672c9;box-shadow:0 0 0 3px rgba(22,114,201,.12)}.admin-form button{border:0;border-radius:999px;padding:14px 18px;background:#071a35;color:#fff;font:800 14px 'DM Sans',sans-serif;cursor:pointer}.admin-form button:hover{background:#0d4f91}.admin-nav{display:flex;gap:9px;flex-wrap:wrap;margin-top:24px}.admin-nav a,.admin-nav button{background:#fff;border:1px solid #dfe5eb;border-radius:999px;padding:9px 13px;color:#30445b;font:700 12px 'DM Sans',sans-serif;text-decoration:none}.admin-nav a:hover,.admin-nav button:hover{border-color:#1672c9;color:#0d4f91}.admin-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.admin-stat{background:#fff;border:1px solid #dfe5eb;border-radius:18px;padding:22px}.admin-stat b{display:block;font:800 32px Manrope}.admin-stat span{display:block;font:800 15px Manrope;margin-top:5px}.admin-stat p{font-size:12px;margin:8px 0 0}@media(max-width:760px){.admin-grid{grid-template-columns:1fr 1fr}}@media(max-width:480px){.admin-grid{grid-template-columns:1fr}.admin-card{padding:22px}}
`;

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams;
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);

  if (!session) {
    return (
      <main className="admin-shell"><style dangerouslySetInnerHTML={{ __html: css }} />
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

  const items = [["Events", "0", "Add and edit school events"], ["Gallery", "0", "Manage campus and event photos"], ["Achievements", "0", "Publish student achievements"], ["Enquiries", "0", "Admissions submissions"]];
  return (
    <main className="admin-shell"><style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="admin-wrap">
        <div style={{ display: "flex", justifyContent: "space-between", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
          <div><p className="section-kicker">BRILLIANT SCHOOL · SUPERUSER</p><h1 style={{ font: "800 42px/1.05 Manrope", margin: "10px 0" }}>Control room.</h1><p className="admin-muted">Signed in as {session.sub}</p></div>
          <form action={logout}><button className="admin-nav" style={{ border: 0, cursor: "pointer" }}>Sign out</button></form>
        </div>
        <nav className="admin-nav"><a href="/admin">Dashboard</a><a href="/admissions">Preview admissions</a><a href="/">View public site</a></nav>
        <div className="admin-grid" style={{ marginTop: 20 }}>{items.map(([title, count, description]) => <div className="admin-stat" key={title}><b>{count}</b><span>{title}</span><p className="admin-muted">{description}</p></div>)}</div>
        <div className="admin-card" style={{ marginTop: 20 }}><p className="section-kicker">CONTENT MANAGEMENT</p><h2 style={{ font: "800 28px Manrope", margin: "10px 0" }}>Your editing workspace</h2><p className="admin-muted">The secure superuser shell is ready. Connect persistent storage next for events, gallery images, achievements, activities, facilities, announcements and admissions enquiries.</p><div className="admin-nav"><a href="#">Events</a><a href="#">Gallery</a><a href="#">Achievements</a><a href="#">Activities</a><a href="#">Facilities</a><a href="#">Announcements</a><a href="#">Admissions</a></div></div>
      </div>
    </main>
  );
}
