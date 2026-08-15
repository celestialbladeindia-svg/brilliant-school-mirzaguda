import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { createSession, isAuthConfigured, isSuperuser, SESSION_COOKIE, verifySession } from "../../lib/auth";

async function login(formData: FormData) {
  "use server";
  const username = String(formData.get("username") || "");
  const password = String(formData.get("password") || "");
  if (!isSuperuser(username, password)) redirect("/ADMINISTRATIVEHALL?error=1");
  const jar = await cookies();
  jar.set({ name: SESSION_COOKIE, value: createSession(username), httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 60 * 60 * 8 });
  redirect("/ADMINISTRATIVEHALL");
}

async function logout() {
  "use server";
  const jar = await cookies();
  jar.set({ name: SESSION_COOKIE, value: "", httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
  redirect("/ADMINISTRATIVEHALL");
}

const modules = [
  { number: "01", title: "Honors & Leadership", text: "Publish winners, student portraits, houses and current captains.", href: "/ADMINISTRATIVEHALL/honors", tag: "LIVE" },
  { number: "02", title: "Admissions", text: "Review and manage admission enquiries from the public website.", href: "/admissions", tag: "PUBLIC" },
  { number: "03", title: "School Gallery", text: "Review the current school photography used across the website.", href: "/#gallery", tag: "MEDIA" },
  { number: "04", title: "Public Website", text: "Open the live-facing school website and check the visitor experience.", href: "/", tag: "LIVE" },
];

export default async function AdministrativeHall({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams;
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);

  if (!session) return (
    <main className="hall-login">
      <div className="login-noise" />
      <div className="login-orb orb-a" /><div className="login-orb orb-b" />
      <div className="login-shell">
        <Link href="/" className="login-back">← Back to public website</Link>
        <div className="login-card">
          <div className="login-brand"><img src="/photo.jpg" alt="Brilliant School" /><div><b>BRILLIANT SCHOOL</b><span>Mirzaguda Branch</span></div></div>
          <div className="login-label"><span>SECURE ADMINISTRATION</span><i>SUPER ADMIN</i></div>
          <h1>Administrative<br /><em>Hall.</em></h1>
          <p className="login-lead">The private control centre for Brilliant School's public website.</p>
          {params.error && <div className="login-error">Access denied. Check the administrator credentials and try again.</div>}
          {isAuthConfigured() && <form action={login} className="login-form">
            <label><span>Username</span><input name="username" type="text" autoComplete="username" placeholder="Administrator username" required /></label>
            <label><span>Password</span><input name="password" type="password" autoComplete="current-password" placeholder="Administrator password" required /></label>
            <button type="submit">Enter Administrative Hall <b>→</b></button>
          </form>}
          <div className="login-foot"><span>AUTHORIZED PERSONNEL ONLY</span><span>SESSION · 8 HOURS</span></div>
        </div>
      </div>
      <style>{hallStyles}</style>
    </main>
  );

  return (
    <main className="hall-app">
      <aside className="hall-sidebar">
        <Link href="/ADMINISTRATIVEHALL" className="side-brand"><img src="/photo.jpg" alt="Brilliant School" /><div><b>BRILLIANT</b><span>ADMINISTRATIVE HALL</span></div></Link>
        <div className="side-status"><span /> SYSTEM ONLINE</div>
        <nav>
          <a className="active" href="#overview"><b>⌂</b>Overview</a>
          <a href="#modules"><b>▦</b>Content</a>
          <Link href="/ADMINISTRATIVEHALL/honors"><b>★</b>Honors & Leadership</Link>
          <a href="/#gallery"><b>▧</b>Media</a>
          <a href="/#contact"><b>◎</b>School details</a>
        </nav>
        <div className="side-bottom"><Link href="/">↗ View public website</Link><form action={logout}><button>⇥ Sign out</button></form></div>
      </aside>

      <section className="hall-main">
        <header className="hall-header" id="overview">
          <div><span className="overline">BRILLIANT SCHOOL · MIRZAGUDA / ADMINISTRATIVE HALL</span><h1>Good morning, <em>Administrator.</em></h1><p>One place to keep the school's public presence accurate, current and polished.</p></div>
          <div className="profile"><span className="profile-dot" /><div><b>{session.sub}</b><small>SUPER ADMIN</small></div></div>
        </header>

        <section className="hero-panel"><div><span className="panel-kicker">CONTROL CENTRE</span><h2>School website<br /><em>at a glance.</em></h2><p>Manage the pieces that visitors actually see. No technical editing required for the sections currently connected.</p></div><div className="hero-panel-side"><span>PUBLIC SITE</span><strong>LIVE</strong><small>brilliant school · mirzaguda</small></div></section>

        <section className="quick-stats"><article><span>01</span><b>5</b><small>School media assets</small></article><article><span>02</span><b>8</b><small>Honors in programme</small></article><article><span>03</span><b>6</b><small>Leadership positions</small></article><article><span>04</span><b>1</b><small>Super administrator</small></article></section>

        <section className="modules" id="modules"><div className="section-title"><div><span>ADMIN MODULES</span><h2>What do you want to manage?</h2></div><p>Choose a module below. The interface is designed around school content rather than developer terminology.</p></div><div className="module-grid">{modules.map((module) => <Link href={module.href} className="module-card" key={module.number}><div className="module-top"><span>{module.number}</span><i>{module.tag}</i></div><h3>{module.title}</h3><p>{module.text}</p><b className="module-arrow">↗</b></Link>)}</div></section>

        <section className="attention"><div><span>RECOMMENDED NEXT STEP</span><h2>Add the real student winners and portraits.</h2><p>The Honors module is ready for the school's actual names and photos.</p></div><Link href="/ADMINISTRATIVEHALL/honors">Open Honors management →</Link></section>

        <footer className="hall-footer"><span>© 2026 Brilliant School — Mirzaguda Branch</span><span>Private administrative interface</span></footer>
      </section>
      <style>{dashboardStyles}</style>
    </main>
  );
}

const hallStyles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap');
*{box-sizing:border-box}.hall-login{min-height:100vh;background:#06152a;color:#fff;font-family:'DM Sans',sans-serif;position:relative;overflow:hidden}.login-noise{position:absolute;inset:0;opacity:.06;background-image:radial-gradient(#fff .7px,transparent .7px);background-size:18px 18px}.login-orb{position:absolute;border-radius:50%;filter:blur(2px);opacity:.18}.orb-a{width:520px;height:520px;background:#1672c9;right:-220px;top:-190px}.orb-b{width:360px;height:360px;background:#f2bd3f;left:-210px;bottom:-180px}.login-shell{position:relative;z-index:2;width:min(1040px,calc(100% - 32px));margin:auto;min-height:100vh;display:grid;place-items:center;padding:42px 0}.login-back{position:absolute;top:30px;left:0;color:#b9c9da;font-size:13px;font-weight:700}.login-card{width:min(520px,100%);padding:42px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.075);backdrop-filter:blur(24px);border-radius:28px;box-shadow:0 35px 100px rgba(0,0,0,.3)}.login-brand{display:flex;gap:12px;align-items:center;margin-bottom:42px}.login-brand img{width:46px;height:46px;object-fit:contain}.login-brand b{display:block;font:800 13px Manrope;letter-spacing:.12em}.login-brand span{display:block;color:#9fb1c5;font-size:10px;letter-spacing:.08em;margin-top:3px}.login-label{display:flex;justify-content:space-between;align-items:center;color:#f2bd3f;font-size:9px;letter-spacing:.18em;font-weight:800}.login-label i{font-style:normal;border:1px solid rgba(242,189,63,.4);border-radius:999px;padding:6px 9px}.login-card h1{font:800 clamp(44px,7vw,70px)/.93 Manrope;letter-spacing:-.06em;margin:18px 0}.login-card h1 em{color:#f2bd3f;font-style:normal}.login-lead{color:#b9c9da;line-height:1.7;margin:0 0 28px}.login-form label{display:block;margin:14px 0}.login-form label>span{display:block;font-size:9px;text-transform:uppercase;letter-spacing:.15em;color:#9fb1c5;font-weight:800;margin-bottom:7px}.login-form input{width:100%;padding:15px 16px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(0,0,0,.18);color:#fff;outline:none;font:500 14px 'DM Sans'}.login-form input:focus{border-color:#f2bd3f;box-shadow:0 0 0 3px rgba(242,189,63,.1)}.login-form button{width:100%;margin-top:10px;border:0;border-radius:12px;padding:16px;background:#f2bd3f;color:#081a31;font:800 13px Manrope;cursor:pointer}.login-form button b{float:right;font-size:18px}.login-error{background:rgba(204,75,75,.16);border:1px solid rgba(255,120,120,.25);color:#ffd0d0;padding:12px 14px;border-radius:10px;font-size:12px;margin:16px 0}.login-foot{display:flex;justify-content:space-between;margin-top:25px;color:#70859d;font-size:8px;letter-spacing:.16em;font-weight:800}@media(max-width:600px){.login-card{padding:28px}.login-back{left:16px}.login-shell{padding:65px 0 30px}}
`;

const dashboardStyles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap');
*{box-sizing:border-box}.hall-app{min-height:100vh;background:#f5f7f6;color:#102039;font-family:'DM Sans',sans-serif;display:flex}.hall-sidebar{position:fixed;left:0;top:0;bottom:0;width:245px;background:#061a34;color:#dbe6f1;padding:26px 18px;display:flex;flex-direction:column;z-index:20}.side-brand{display:flex;align-items:center;gap:11px;padding:5px 7px 28px;border-bottom:1px solid rgba(255,255,255,.1)}.side-brand img{width:42px;height:42px;object-fit:contain}.side-brand b{display:block;font:800 12px Manrope;letter-spacing:.12em;color:#fff}.side-brand span{display:block;font-size:8px;letter-spacing:.1em;color:#7f98b2;margin-top:3px}.side-status{margin:22px 8px;color:#91a7bd;font-size:8px;letter-spacing:.16em;font-weight:800}.side-status span{display:inline-block;width:6px;height:6px;border-radius:50%;background:#64d58a;margin-right:7px}.hall-sidebar nav{display:grid;gap:5px}.hall-sidebar nav a,.side-bottom a,.side-bottom button{display:flex;align-items:center;gap:12px;padding:12px 11px;border-radius:10px;color:#9fb1c5;font-size:12px;font-weight:700;background:none;border:0;text-decoration:none;cursor:pointer;text-align:left}.hall-sidebar nav a:hover,.hall-sidebar nav a.active{background:rgba(255,255,255,.08);color:#fff}.hall-sidebar nav b{width:20px;text-align:center;color:#f2bd3f}.side-bottom{margin-top:auto;border-top:1px solid rgba(255,255,255,.1);padding-top:16px}.side-bottom form{margin:0}.side-bottom button{width:100%}.hall-main{margin-left:245px;width:calc(100% - 245px);padding:46px min(5vw,70px) 35px}.hall-header{display:flex;justify-content:space-between;gap:30px;align-items:flex-start;margin-bottom:35px}.overline,.panel-kicker,.section-title>div>span,.attention span{font-size:9px;letter-spacing:.18em;font-weight:800;color:#b0831d}.hall-header h1{font:800 clamp(34px,4vw,52px)/1 Manrope;letter-spacing:-.055em;margin:11px 0 10px}.hall-header h1 em{font-style:normal;color:#0d67b6}.hall-header p{margin:0;color:#66758b;font-size:14px}.profile{display:flex;gap:10px;align-items:center;background:#fff;border:1px solid #e0e6eb;padding:11px 14px;border-radius:14px;min-width:185px}.profile-dot{width:9px;height:9px;border-radius:50%;background:#55c779;box-shadow:0 0 0 5px #e8f7ec}.profile b{display:block;font:700 12px Manrope}.profile small{display:block;color:#8998a9;font-size:8px;letter-spacing:.13em;margin-top:3px}.hero-panel{background:linear-gradient(125deg,#071b35,#0b4f8f);border-radius:24px;padding:36px 40px;color:#fff;display:flex;justify-content:space-between;gap:30px;min-height:260px;box-shadow:0 25px 60px rgba(7,26,53,.14);position:relative;overflow:hidden}.hero-panel:after{content:'★';position:absolute;right:5%;top:-45px;font:300 240px Georgia;color:rgba(255,255,255,.055)}.hero-panel h2{font:800 clamp(36px,4.5vw,62px)/.96 Manrope;letter-spacing:-.06em;margin:13px 0}.hero-panel h2 em{color:#f2bd3f;font-style:normal}.hero-panel p{color:#c4d5e6;line-height:1.7;max-width:510px;font-size:14px}.hero-panel-side{position:relative;z-index:1;align-self:flex-end;min-width:180px;padding:18px 0 3px;border-top:1px solid rgba(255,255,255,.22)}.hero-panel-side span{display:block;font-size:8px;letter-spacing:.16em;color:#a9bfd5}.hero-panel-side strong{display:block;color:#69db8b;font:800 30px Manrope;margin:3px 0}.hero-panel-side small{color:#91abc3;font-size:10px}.quick-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:14px 0 90px}.quick-stats article{background:#fff;border:1px solid #e0e6eb;border-radius:15px;padding:20px;position:relative}.quick-stats span{color:#c1cbd5;font:800 9px Manrope}.quick-stats b{display:block;font:800 34px Manrope;margin-top:9px}.quick-stats small{color:#718093;font-size:11px}.modules{padding-bottom:60px}.section-title{display:flex;justify-content:space-between;align-items:end;gap:30px;margin-bottom:26px}.section-title h2{font:800 clamp(27px,3vw,42px) Manrope;letter-spacing:-.05em;margin:9px 0 0}.section-title>p{max-width:390px;color:#66758b;font-size:12px;line-height:1.7;margin:0}.module-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}.module-card{background:#fff;border:1px solid #dfe5eb;border-radius:18px;padding:25px;min-height:190px;text-decoration:none;color:inherit;position:relative;transition:.22s}.module-card:hover{transform:translateY(-4px);border-color:#b9cddd;box-shadow:0 18px 40px rgba(7,26,53,.08)}.module-top{display:flex;justify-content:space-between}.module-top span{color:#c1cbd5;font:800 10px Manrope}.module-top i{font-style:normal;font-size:8px;letter-spacing:.13em;color:#0d67b6;font-weight:800}.module-card h3{font:800 22px Manrope;letter-spacing:-.03em;margin:34px 0 8px}.module-card p{color:#6d7c8e;font-size:12px;line-height:1.65;max-width:420px}.module-arrow{position:absolute;right:24px;bottom:22px;color:#0d67b6;font-size:18px}.attention{display:flex;justify-content:space-between;align-items:center;gap:25px;background:#f2bd3f;border-radius:20px;padding:28px 30px;margin-bottom:70px}.attention h2{font:800 25px Manrope;letter-spacing:-.03em;margin:8px 0}.attention p{margin:0;color:#624d22;font-size:12px}.attention a{background:#071a35;color:#fff;padding:13px 17px;border-radius:999px;font:800 11px Manrope;white-space:nowrap}.hall-footer{border-top:1px solid #dce3e8;padding-top:20px;display:flex;justify-content:space-between;color:#8794a4;font-size:10px}@media(max-width:900px){.hall-sidebar{width:190px}.hall-main{margin-left:190px;width:calc(100% - 190px);padding:35px 25px}.quick-stats{grid-template-columns:repeat(2,1fr)}.hero-panel{padding:30px}.module-grid{grid-template-columns:1fr}}@media(max-width:650px){.hall-app{display:block}.hall-sidebar{position:relative;width:100%;height:auto}.hall-sidebar nav{display:flex;overflow:auto}.hall-sidebar nav a{white-space:nowrap}.side-bottom{display:flex;gap:6px}.side-bottom a,.side-bottom button{font-size:10px}.hall-main{margin:0;width:100%;padding:28px 16px}.hall-header{display:block}.profile{margin-top:20px}.hero-panel{display:block}.hero-panel-side{margin-top:30px}.quick-stats{margin-bottom:55px}.attention{display:block}.attention a{display:inline-block;margin-top:18px}.hall-footer{display:block}.hall-footer span{display:block;margin-top:8px}}
`;
