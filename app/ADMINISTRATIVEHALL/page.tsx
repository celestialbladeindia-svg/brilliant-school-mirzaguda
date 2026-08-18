import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { createSession, isAuthConfigured, isAdministrator, SESSION_COOKIE, verifySession } from "../../lib/auth";

async function login(formData: FormData) {
  "use server";
  const username = String(formData.get("username") || "");
  const password = String(formData.get("password") || "");
  if (!isAdministrator(username, password)) redirect("/ADMINISTRATIVEHALL?error=1");
  const jar = await cookies();
  jar.set({ name: SESSION_COOKIE, value: createSession(username), httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 28800 });
  redirect("/ADMINISTRATIVEHALL");
}

async function logout() {
  "use server";
  const jar = await cookies();
  jar.set({ name: SESSION_COOKIE, value: "", httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
  redirect("/ADMINISTRATIVEHALL");
}

const modules = [
  ["01", "Honors & Leadership", "Honors, portraits, captaincies and Houses.", "/ADMINISTRATIVEHALL/honors", "RECOGNITION"],
  ["02", "Highest Honor Result", "Record the final winner of the IRL school vote.", "/ADMINISTRATIVEHALL/voting", "RECOGNITION"],
  ["03", "School Information", "Public school details and visitor-facing content.", "/ADMINISTRATIVEHALL/content", "CONTENT"],
  ["04", "Media Library", "Photography, captions, alt text and reusable media.", "/ADMINISTRATIVEHALL/media", "MEDIA"],
  ["05", "Events", "Upcoming events, locations, images and archives.", "/ADMINISTRATIVEHALL/events", "CONTENT"],
  ["06", "Social Media", "Official public social links and profiles.", "/ADMINISTRATIVEHALL/content", "SOCIAL"],
  ["07", "SEO & Accessibility", "Metadata, previews, sitemap and accessibility.", "/ADMINISTRATIVEHALL/seo", "DISCOVERY"],
  ["08", "Administrators", "Admins, Super Admins and permissions.", "/ADMINISTRATIVEHALL/admins", "ACCESS"],
  ["09", "Academic Years", "Current and archived public school years.", "/ADMINISTRATIVEHALL/academic-years", "ARCHIVE"],
  ["10", "Version History", "Review and recover approved configurations.", "/ADMINISTRATIVEHALL/history", "RECOVERY"],
  ["11", "Audit Log", "Review important administrative actions.", "/ADMINISTRATIVEHALL/audit", "SECURITY"],
  ["12", "Security", "Sessions and security-sensitive settings.", "/ADMINISTRATIVEHALL/security", "SECURITY"],
  ["13", "Analytics", "Visitor and public-site performance signals.", "/ADMINISTRATIVEHALL/analytics", "INSIGHTS"],
  ["14", "System Operations", "Publishing, cache and operational controls.", "/ADMINISTRATIVEHALL/system", "SYSTEM"],
  ["15", "Preview & Publish", "Review public changes before publishing.", "/ADMINISTRATIVEHALL/publishing", "RELEASE"],
];

export default async function AdministrativeHall() {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) return <main className="login"><form action={login}><div className="mark">BS</div><span>ADMINISTRATIVE HALL</span><h1>Control the public school website.</h1><p>Authorized management workspace. No student database is maintained here.</p><input name="username" placeholder="Username" autoComplete="username"/><input name="password" placeholder="Password" type="password" autoComplete="current-password"/><button>Enter Administrative Hall →</button></form><style>{loginCss}</style></main>;
  return <main className="page"><div className="shell">
    <header><div><span className="eyebrow">BRILLIANT SCHOOL · ADMINISTRATIVE HALL</span><h1>Control <em>Centre.</em></h1><p>Manage the public website, recognition, leadership, content and operations from one place.</p></div><form action={logout}><button className="logout">Sign out</button></form></header>
    <section className="admin-notice" aria-label="Publishing and hosting notice">
      <div><span className="notice-kicker">ADMINISTRATOR NOTICE · REQUIRED READING</span><h2>Before you publish</h2><p>This website is currently running on Vercel's Free plan. Publishing is intentionally limited to <b>15 publishes per administrator per day</b> while the school decides how many administrators it wants to maintain.</p><p>The Free plan also means limited resources and performance. At busy times the website may feel slower and some advanced capabilities are unavailable.</p><div className="notice-options"><div><b>Stay on Free</b><span>Keep the current setup, with its publishing and performance limits.</span></div><div><b>Fund the website</b><span>Upgrade hosting for better performance, more capacity and a custom school domain.</span></div></div><p className="notice-foot">Funding is a school decision. No payment is required to use the current system.</p></div>
    </section>
    <div className="identity"><span>SESSION</span><b>{session.sub}</b><i>{session.role === 'superuser' ? 'SUPER ADMIN' : 'ADMIN'}</i></div>
    <section className="grid">{modules.map(([n,title,desc,href,tag]) => <Link className="card" href={href} key={`${n}-${title}`}><small>{n} · {tag}</small><h2>{title}</h2><p>{desc}</p><span>Open module ↗</span></Link>)}</section>
    <Link className="public" href="/">← Return to public website</Link>
  </div><style>{css}</style></main>;
}

const loginCss = `*{box-sizing:border-box}.login{min-height:100vh;background:#071a35;display:grid;place-items:center;padding:24px;font-family:Arial,sans-serif;color:#fff}.login form{width:min(430px,100%);background:#102844;border:1px solid #29405d;border-radius:24px;padding:32px;box-shadow:0 25px 80px #0005}.mark{width:52px;height:52px;border-radius:14px;background:#f2bd3f;color:#071a35;display:grid;place-items:center;font-weight:1000;margin-bottom:22px}.login span{font-size:9px;letter-spacing:.18em;color:#f2bd3f;font-weight:900}.login h1{font-size:35px;line-height:1.02;letter-spacing:-.05em;margin:12px 0}.login p{font-size:11px;line-height:1.6;color:#afbdcc;margin-bottom:22px}.login input{display:block;width:100%;padding:13px 14px;border:1px solid #3b526b;border-radius:10px;background:#071a35;color:#fff;margin:8px 0}.login button{width:100%;margin-top:8px;padding:13px;border:0;border-radius:10px;background:#f2bd3f;color:#071a35;font-weight:900}`;
const css = `*{box-sizing:border-box}.page{min-height:100vh;background:#f4f7f6;color:#102039;font-family:Arial,sans-serif}.shell{width:min(1180px,calc(100% - 34px));margin:auto;padding:42px 0 70px}header{display:flex;justify-content:space-between;gap:25px;align-items:end}header h1{font-size:clamp(46px,7vw,82px);letter-spacing:-.07em;margin:8px 0}header h1 em{font-style:normal;color:#0d67b6}header p{color:#68788b;max-width:650px;line-height:1.6}.eyebrow{color:#b0831d;font-size:9px;letter-spacing:.18em;font-weight:900}.logout{border:1px solid #d5dee5;background:#fff;border-radius:9px;padding:11px 14px;font-weight:900;color:#102039}.admin-notice{margin:28px 0 14px;background:#fff;border:1px solid #dfe6eb;border-radius:20px;padding:26px;box-shadow:0 10px 30px #1020390b}.notice-kicker{color:#b0831d;font-size:8px;letter-spacing:.16em;font-weight:900}.admin-notice h2{font-size:26px;letter-spacing:-.04em;margin:9px 0}.admin-notice p{color:#637388;font-size:12px;line-height:1.7;max-width:850px}.admin-notice b{color:#102039}.notice-options{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}.notice-options div{background:#f5f8f9;border:1px solid #e1e8ed;border-radius:14px;padding:15px}.notice-options b,.notice-options span{display:block}.notice-options b{font-size:12px;margin-bottom:5px}.notice-options span{font-size:11px;line-height:1.55;color:#718095}.notice-foot{font-size:10px!important;color:#8896a6!important;margin-bottom:0}.identity{margin:14px 0;background:#071a35;color:#fff;border-radius:14px;padding:14px 16px;display:flex;gap:13px;align-items:center}.identity span{font-size:8px;letter-spacing:.15em;color:#f2bd3f}.identity b{font-size:11px}.identity i{font-style:normal;font-size:8px;border:1px solid #3d5770;border-radius:99px;padding:5px 8px;color:#afbdcc}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.card{background:#fff;border:1px solid #dfe6eb;border-radius:17px;padding:20px;text-decoration:none;color:#102039;min-height:180px;transition:.2s}.card:hover{transform:translateY(-2px);box-shadow:0 12px 30px #10203912;border-color:#aebdcb}.card small{color:#b0831d;font-size:8px;letter-spacing:.12em;font-weight:900}.card h2{font-size:20px;letter-spacing:-.03em;margin:24px 0 8px}.card p{font-size:11px;color:#718095;line-height:1.55;min-height:34px}.card span{font-size:9px;color:#0d67b6;font-weight:900}.public{display:inline-block;margin-top:20px;color:#0d67b6;font-size:11px;font-weight:900;text-decoration:none}@media(max-width:850px){.grid{grid-template-columns:repeat(2,1fr)}}@media(max-width:600px){header{display:block}.logout{margin-top:12px}.grid,.notice-options{grid-template-columns:1fr}}`;
