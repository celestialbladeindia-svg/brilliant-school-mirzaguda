import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { SESSION_COOKIE, verifySession } from "../../../lib/auth";

const modules = [
  ["Website Content", "Public school identity, contact details and social links.", "/ADMINISTRATIVEHALL/content"],
  ["Media Library", "Organize school photos, portraits, logos and event media.", "/ADMINISTRATIVEHALL/media"],
  ["Events", "Manage dates, locations, featured images and past-event records.", "/ADMINISTRATIVEHALL/events"],
  ["Social Media", "Keep official public profiles in one place.", "/ADMINISTRATIVEHALL/social"],
  ["Honors & Leadership", "Manage recognition, portraits, captaincies and Houses.", "/ADMINISTRATIVEHALL/honors"],
  ["Highest Honor Voting", "Prepare the ballot and finalize the Highest Honor process.", "/ADMINISTRATIVEHALL/voting"],
  ["Administrators", "Manage Administrative Hall accounts and access reviews.", "/ADMINISTRATIVEHALL/admins"],
  ["Academic Years", "Keep yearly leadership and Honors history separated.", "/ADMINISTRATIVEHALL/academic-years"],
  ["Version History", "Review published versions and recovery points.", "/ADMINISTRATIVEHALL/history"],
  ["Audit Log", "Review important administrative and publishing activity.", "/ADMINISTRATIVEHALL/audit"],
  ["Security", "Review sessions, access controls and security settings.", "/ADMINISTRATIVEHALL/security"],
  ["System & Backup", "Operational health, maintenance and recovery controls.", "/ADMINISTRATIVEHALL/system"],
  ["SEO & Accessibility", "Manage metadata, sitemap and accessibility checks.", "/ADMINISTRATIVEHALL/seo"],
  ["Analytics", "View available public-site traffic and performance signals.", "/ADMINISTRATIVEHALL/analytics"],
  ["Preview & Publish", "Review and release approved public changes.", "/ADMINISTRATIVEHALL/publishing"],
];

export default async function ManagementPage() {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/ADMINISTRATIVEHALL");
  return <main className="management"><div className="shell"><header><Link href="/ADMINISTRATIVEHALL/control">← Control Centre</Link><small>ADMINISTRATIVE HALL / MANAGEMENT</small><h1>Manage the <em>whole system.</em></h1><p>Every card below now opens a real Administrative Hall module. Use Admin Assist for instant search and context-sensitive guidance.</p></header><div className="toolbar"><Link href="/ADMINISTRATIVEHALL/control">Control Centre</Link><Link href="/" target="_blank">Preview public site ↗</Link></div><section className="grid">{modules.map(([title,desc,href],i)=><Link className="card" href={href} key={title}><div className="num">{String(i+1).padStart(2,"0")}</div><h2>{title}</h2><p>{desc}</p><span>Open module <b>→</b></span></Link>)}</section><div className="security"><b>SUPER ADMIN CONTROL</b><span>Destructive actions require confirmation and should be recorded in the audit log.</span></div></div><style>{css}</style></main>;
}
const css=`*{box-sizing:border-box}.management{min-height:100vh;background:#f4f7f6;color:#102039;font-family:Arial,sans-serif}.shell{width:min(1200px,calc(100% - 34px));margin:auto;padding:42px 0 70px}header>a{color:#0d67b6;font-weight:800;font-size:12px;text-decoration:none}header small{display:block;color:#b0831d;letter-spacing:.18em;font-weight:800;font-size:9px;margin-top:42px}h1{font-size:clamp(42px,6vw,72px);letter-spacing:-.06em;margin:12px 0}h1 em{color:#0d67b6;font-style:normal}header p{color:#68788b;max-width:700px;line-height:1.7}.toolbar{display:flex;gap:10px;margin:30px 0}.toolbar a{background:#071a35;color:#fff;padding:13px 16px;border-radius:12px;text-decoration:none;font-size:11px;font-weight:800}.toolbar a+ a{background:#0d67b6}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.card{display:block;background:#fff;border:1px solid #dfe6eb;border-radius:18px;padding:22px;min-height:190px;position:relative;text-decoration:none;color:#102039;transition:.18s}.card:hover{transform:translateY(-2px);box-shadow:0 12px 30px #10203912;border-color:#9fb7ca}.num{color:#c0cad4;font-size:10px;font-weight:800}.card h2{font-size:20px;margin:27px 0 8px;letter-spacing:-.03em}.card p{font-size:12px;line-height:1.6;color:#718095}.card span{position:absolute;left:22px;bottom:19px;color:#0d67b6;font-weight:800;font-size:11px}.card span b{margin-left:10px}.security{margin-top:18px;padding:17px 20px;border-radius:15px;background:#071a35;color:#fff}.security b{font-size:10px;letter-spacing:.12em;color:#f2bd3f}.security span{display:block;color:#aebed0;font-size:11px;margin-top:6px}@media(max-width:900px){.grid{grid-template-columns:1fr 1fr}}@media(max-width:650px){.grid{grid-template-columns:1fr}.toolbar{display:grid}.toolbar a{text-align:center}}`;