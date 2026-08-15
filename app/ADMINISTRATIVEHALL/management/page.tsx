import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { SESSION_COOKIE, verifySession } from "../../../lib/auth";

const modules = [
  ["Student Directory","Central student records: name, class, roll number, House, portraits, leadership and honors."],
  ["Media Library","Organize school photos, portraits, logos and event albums with captions and alt text."],
  ["Announcements","Draft, schedule, pin, expire and archive public announcements."],
  ["Events","Manage dates, locations, featured images and past-event records."],
  ["Social Media","Keep Instagram, Facebook, YouTube, X and other public profiles in one place."],
  ["Highest Honor Voting","Build the ballot from qualifying honor recipients, set eligibility and finalize results."],
  ["Administrators","Manage admins and Super Admins, permissions, status and access reviews."],
  ["Academic Years","Archive complete yearly leadership and honors records without overwriting history."],
  ["Version History","Keep drafts, previews and published snapshots with restore controls."],
  ["Audit Log","Record who changed what, when it changed and what was published."],
  ["Security","Review sessions, access, lockouts and emergency controls."],
  ["System & Backup","Health checks, maintenance mode, exports, backups and restore points."],
  ["SEO & Accessibility","Manage metadata and review accessibility issues before publishing."],
  ["Analytics","View privacy-conscious traffic and content performance summaries."],
  ["Preview & Approval","Review unpublished changes as a visitor before they reach the public site."],
];

export default async function ManagementPage() {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/ADMINISTRATIVEHALL");
  return <main className="management"><div className="shell"><header><Link href="/ADMINISTRATIVEHALL/control">← Control Centre</Link><small>ADMINISTRATIVE HALL / MANAGEMENT</small><h1>Manage the <em>whole system.</em></h1><p>One workspace for the school's people, content, recognition, publishing and administration.</p></header><div className="toolbar"><input placeholder="Search management modules…"/><Link href="/" target="_blank">Preview public site ↗</Link></div><section className="grid">{modules.map(([title,desc],i)=><article key={title}><div className="num">{String(i+1).padStart(2,"0")}</div><h2>{title}</h2><p>{desc}</p><button type="button">Open module <span>→</span></button></article>)}</section><div className="security"><b>SUPER ADMIN CONTROL</b><span>Destructive actions require confirmation and should be recorded in the audit log.</span></div></div><style>{css}</style></main>;
}
const css=`*{box-sizing:border-box}.management{min-height:100vh;background:#f4f7f6;color:#102039;font-family:Arial,sans-serif}.shell{width:min(1200px,calc(100% - 34px));margin:auto;padding:42px 0 70px}header>a{color:#0d67b6;font-weight:800;font-size:12px;text-decoration:none}header small{display:block;color:#b0831d;letter-spacing:.18em;font-weight:800;font-size:9px;margin-top:42px}h1{font-size:clamp(42px,6vw,72px);letter-spacing:-.06em;margin:12px 0}h1 em{color:#0d67b6;font-style:normal}header p{color:#68788b;max-width:700px;line-height:1.7}.toolbar{display:flex;gap:12px;margin:30px 0}.toolbar input{flex:1;border:1px solid #dce4e9;border-radius:12px;padding:14px 16px;background:#fff;outline:none}.toolbar a{background:#071a35;color:#fff;padding:14px 17px;border-radius:12px;text-decoration:none;font-size:12px;font-weight:700}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.grid article{background:#fff;border:1px solid #dfe6eb;border-radius:18px;padding:22px;min-height:210px;position:relative}.num{color:#c0cad4;font-size:10px;font-weight:800}.grid h2{font-size:20px;margin:27px 0 8px;letter-spacing:-.03em}.grid p{font-size:12px;line-height:1.6;color:#718095}.grid button{position:absolute;bottom:20px;left:22px;border:0;background:none;color:#0d67b6;font-weight:700;font-size:11px;cursor:pointer}.grid button span{margin-left:12px}.security{margin-top:18px;padding:17px 20px;border-radius:15px;background:#071a35;color:#fff}.security b{font-size:10px;letter-spacing:.12em;color:#f2bd3f}.security span{display:block;color:#aebed0;font-size:11px;margin-top:6px}@media(max-width:900px){.grid{grid-template-columns:1fr 1fr}}@media(max-width:650px){.grid{grid-template-columns:1fr}.toolbar{display:block}.toolbar a{display:block;margin-top:8px;text-align:center}}`;
