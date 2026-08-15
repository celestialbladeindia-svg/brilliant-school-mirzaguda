import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createSession, isAuthConfigured, isSuperuser, SESSION_COOKIE, verifySession } from "../../lib/auth";

async function login(formData: FormData) {
  "use server";
  const username = String(formData.get("username") || "");
  const password = String(formData.get("password") || "");
  if (!isSuperuser(username, password)) redirect("/admin?error=1");
  const jar = await cookies();
  jar.set({ name: SESSION_COOKIE, value: createSession(username), httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 60 * 60 * 8 });
  redirect("/admin");
}

async function logout() {
  "use server";
  const jar = await cookies();
  jar.set({ name: SESSION_COOKIE, value: "", httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
  redirect("/admin");
}

const nav = ["Overview", "Content", "Admissions", "Media", "Settings"];
const contentItems = [
  ["Honors", "Manage Highest Honor, student awards, Houses and captain holders", "/admin/honors"],
  ["Events", "Create, edit and publish school events", "#events"],
  ["Gallery", "Organise campus, sports and celebration photos", "#media"],
  ["Achievements", "Publish student achievements and highlights", "#achievements"],
  ["Activities", "Manage sports, Houses and co-curricular activities", "#activities"],
  ["Facilities", "Update the learning environment and facilities", "#facilities"],
  ["Announcements", "Manage notices shown across the public site", "#announcements"],
];

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams;
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);

  if (!session) return (
    <main className="admin-login-page">
      <div className="admin-login-glow" />
      <div className="admin-login-card">
        <a className="admin-back" href="/">← Back to website</a>
        <div className="admin-brand"><img src="/photo.jpg" alt="Brilliant School" /><div><b>BRILLIANT SCHOOL</b><span>Mirzaguda Branch</span></div></div>
        <div className="admin-login-heading"><span>ADMINISTRATION</span><h1>Welcome back.</h1><p>Sign in to manage the school's public website.</p></div>
        {!isAuthConfigured() ? <div className="admin-alert"><b>Administrator setup required</b><p>Add <code>AUTH_SECRET</code>, <code>SUPERUSER_EMAIL</code> and <code>SUPERUSER_PASSWORD_HASH</code> to the deployment environment.</p></div> : (
          <form className="admin-login-form" action={login}>
            {params.error && <div className="admin-error">Incorrect administrator username or password.</div>}
            <label>Administrator username<input name="username" type="text" autoComplete="username" placeholder="Enter username" required /></label>
            <label>Password<input name="password" type="password" autoComplete="current-password" placeholder="Enter password" required /></label>
            <button type="submit">Sign in <span>→</span></button>
          </form>
        )}
        <small className="admin-security">Protected administrator area · Secure session authentication</small>
      </div>
    </main>
  );

  return (
    <main className="admin-dashboard">
      <aside className="admin-sidebar">
        <a className="admin-side-brand" href="/admin"><img src="/photo.jpg" alt="Brilliant School" /><div><b>BRILLIANT</b><span>ADMIN</span></div></a>
        <nav className="admin-side-nav">{nav.map((item, i) => <a className={i === 0 ? "active" : ""} href={`#${item.toLowerCase()}`} key={item}><span>{["⌂", "▦", "▤", "▧", "⚙"][i]}</span>{item}</a>)}</nav>
        <div className="admin-side-bottom"><a href="/">↗ View public website</a><a href="/honors">★ View Honors</a><form action={logout}><button type="submit">⇥ Sign out</button></form></div>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar"><div><span className="admin-overline">BRILLIANT SCHOOL · MIRZAGUDA</span><h1>Good morning.</h1><p>Your website control centre.</p></div><div className="admin-user"><span className="admin-status" /><div><b>Superuser</b><small>Administrator</small></div></div></header>
        <section id="overview" className="admin-section"><div className="admin-section-head"><div><span>OVERVIEW</span><h2>Everything at a glance.</h2></div><div className="admin-date">PUBLIC SITE <b>● LIVE</b></div></div><div className="admin-stats"><article><span>ENQUIRIES</span><strong>0</strong><small>No new enquiries</small></article><article><span>EVENTS</span><strong>0</strong><small>Published events</small></article><article><span>GALLERY</span><strong>5</strong><small>Uploaded school photos</small></article><article><span>HONORS</span><strong>8</strong><small>Recognition categories</small></article></div></section>
        <section id="content" className="admin-section"><div className="admin-section-head"><div><span>CONTENT MANAGEMENT</span><h2>Keep school life fresh.</h2></div><p>Choose a collection to manage.</p></div><div className="admin-content-grid">{contentItems.map(([title, description, href], index) => <article className="admin-content-card" key={title}><div className="admin-content-number">0{index + 1}</div><div><span>CONTENT</span><h3>{title}</h3><p>{description}</p></div><a className="admin-content-open" href={href}>↗</a></article>)}</div></section>
        <section id="admissions" className="admin-section admin-enquiries"><div className="admin-section-head"><div><span>ADMISSIONS</span><h2>Enquiries inbox.</h2></div><p>Submitted public admission enquiries will appear here when the persistent backend is connected.</p></div><div className="admin-empty"><div>↗</div><h3>No enquiries yet</h3><p>The inbox is ready for student, parent, class and contact details.</p></div></section>
        <section id="media" className="admin-section"><div className="admin-section-head"><div><span>MEDIA</span><h2>Your school gallery.</h2></div><p>Current image assets available to the public site.</p></div><div className="admin-media-grid">{["Campus.jpg", "Sports.jpg", "ActivitiesKarate.jpg", "BlueDayCelebration.jpg", "BonaluCultural.jpg"].map((image) => <div className="admin-media-card" key={image}><img src={`/${image}`} alt={image} /><span>{image.replace(".jpg", "")}</span></div>)}</div></section>
        <section id="settings" className="admin-section"><div className="admin-section-head"><div><span>SETTINGS</span><h2>Website essentials.</h2></div></div><div className="admin-settings-grid"><div><span>SCHOOL</span><b>Brilliant School — Mirzaguda Branch</b><small>SSC · English Medium</small></div><div><span>CONTACT</span><b>+91 99483 14499</b><small>brilliantschoolm@gmail.com</small></div><div><span>LOCATION</span><b>Mirzaguda, Telangana</b><small>500075 · RR District</small></div></div></section>
        <footer className="admin-footer">Brilliant School · Administrator Console <span>Secure session · 8 hour expiry</span></footer>
      </section>
    </main>
  );
}
