import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { SESSION_COOKIE, verifySession } from "../../../lib/auth";

const sections = [
  ["01", "Website", "Homepage, navigation, school information, social links, SEO and public-site settings.", "Content"],
  ["02", "Honors & Leadership", "Eight honors, student portraits, captains, vice-captains and Houses.", "Live"],
  ["03", "Students", "Central student records for names, classes, roll numbers and reusable portraits.", "Planned"],
  ["04", "Media Library", "Upload, replace, organize and reuse school images with captions and alt text.", "Planned"],
  ["05", "Announcements", "Create, schedule, pin, expire and archive school announcements.", "Planned"],
  ["06", "Events", "Manage upcoming events, locations, dates, images and past-event archives.", "Planned"],
  ["07", "Social Media", "Manage Instagram, Facebook, YouTube, X and other public social links.", "Planned"],
  ["08", "Voting", "Create Highest Honor ballots, control eligibility, open/close voting and finalize results.", "Planned"],
  ["09", "Administrators", "Create admins and Super Admins, assign permissions, disable accounts and reset access.", "Planned"],
  ["10", "Academic Years", "Keep each year's honors, captains, Houses and leadership history without overwriting old records.", "Planned"],
  ["11", "Version History", "Preview drafts, publish changes and restore a previous published configuration.", "Planned"],
  ["12", "Audit Log", "Track who changed what, when it changed and which administrator published it.", "Planned"],
  ["13", "Security", "Sessions, forced logout, account lockout, password controls and administrator access review.", "Planned"],
  ["14", "Analytics", "Visitor trends, popular pages, devices, traffic sources and downloadable reports.", "Planned"],
  ["15", "System", "Maintenance mode, backups, exports, imports, cache controls and site health.", "Planned"],
  ["16", "Preview", "Open the public website in preview mode before publishing changes.", "Planned"],
] as const;

export default async function AdministrativeControl() {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/ADMINISTRATIVEHALL");

  return <main className="control-page"><div className="control-shell">
    <header className="control-header"><div><Link href="/ADMINISTRATIVEHALL" className="back">← Administrative Hall</Link><span className="eyebrow">CONTROL CENTRE</span><h1>Everything in <em>one place.</em></h1><p>The Administrative Hall is designed to grow into the school's complete website management system.</p></div><Link href="/" target="_blank" className="preview">Preview public site ↗</Link></header>
    <section className="notice"><b>Current state</b><span>Honors & Leadership is live. The remaining modules are mapped here so the system can be expanded without redesigning the Administrative Hall.</span></section>
    <section className="grid">{sections.map(([n,title,text,status]) => <article className={`card ${status === "Live" ? "live" : ""}`} key={n}><div className="top"><span>{n}</span><i>{status}</i></div><h2>{title}</h2><p>{text}</p>{title === "Honors & Leadership" ? <Link href="/ADMINISTRATIVEHALL/honors">Open module →</Link> : <button type="button" disabled>{status === "Planned" ? "Module ready for implementation" : "Manage content"}</button>}</article>)}</section>
    <footer><span>Signed in as <b>{session.sub}</b></span><span>Super Admin access</span></footer>
  </div><style>{styles}</style></main>;
}

const styles=`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap');*{box-sizing:border-box}.control-page{min-height:100vh;background:#f4f7f6;color:#102039;font-family:'DM Sans',sans-serif}.control-shell{width:min(1180px,calc(100% - 34px));margin:auto;padding:42px 0 60px}.back{display:block;color:#0d67b6;font-weight:800;font-size:12px;margin-bottom:40px}.eyebrow{font-size:9px;letter-spacing:.18em;color:#b0831d;font-weight:800}.control-header{display:flex;justify-content:space-between;align-items:end;gap:30px;margin-bottom:30px}.control-header h1{font:800 clamp(42px,6vw,72px)/.94 Manrope;letter-spacing:-.06em;margin:12px 0}.control-header h1 em{font-style:normal;color:#0d67b6}.control-header p{max-width:650px;color:#66758b;line-height:1.7;margin:0}.preview{background:#071a35;color:#fff;border-radius:999px;padding:13px 18px;text-decoration:none;font:800 11px Manrope;white-space:nowrap}.notice{display:flex;gap:16px;align-items:center;background:#fff;border:1px solid #dfe6eb;border-radius:16px;padding:17px 20px;margin-bottom:18px}.notice b{color:#267044;font:800 10px Manrope;text-transform:uppercase;letter-spacing:.12em}.notice span{color:#66758b;font-size:12px;line-height:1.5}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.card{background:#fff;border:1px solid #dfe6eb;border-radius:18px;padding:22px;min-height:210px;position:relative;transition:.2s}.card:hover{transform:translateY(-3px);box-shadow:0 15px 35px rgba(7,26,53,.07)}.card.live{border-color:#b7d8c1}.top{display:flex;justify-content:space-between}.top span{color:#c1cbd5;font:800 9px Manrope}.top i{font-style:normal;font-size:8px;letter-spacing:.13em;color:#8290a0;font-weight:800}.live .top i{color:#267044}.card h2{font:800 22px Manrope;letter-spacing:-.04em;margin:30px 0 8px}.card p{color:#6d7c8e;font-size:12px;line-height:1.65;margin:0}.card a,.card button{position:absolute;left:22px;bottom:20px;border:0;background:none;color:#0d67b6;font:800 11px Manrope;text-decoration:none;padding:0}.card button:disabled{color:#a1acb8;cursor:not-allowed}footer{display:flex;justify-content:space-between;border-top:1px solid #dce3e8;margin-top:35px;padding-top:18px;color:#8492a1;font-size:10px}footer b{color:#102039}@media(max-width:900px){.grid{grid-template-columns:1fr 1fr}}@media(max-width:650px){.control-header{display:block}.preview{display:inline-block;margin-top:18px}.grid{grid-template-columns:1fr}.notice{display:block}.notice span{display:block;margin-top:7px}footer{display:block}footer span{display:block;margin-top:7px}}`;
`