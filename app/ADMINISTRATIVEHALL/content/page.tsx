import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { SESSION_COOKIE, verifySession } from "../../../lib/auth";

const items = [
  ["Homepage", "Hero text, featured imagery, sections and navigation."],
  ["School Information", "Name, address, contact details, timings and location."],
  ["Social Media", "Public Instagram, Facebook, YouTube and other links."],
  ["Announcements", "Publish important notices with optional expiry dates."],
  ["Events", "Upcoming events, dates, locations and featured imagery."],
  ["Houses", "House names, descriptions and public leadership information."],
  ["Honors & Leadership", "Recipients, portraits, honors and captaincies."],
  ["Media", "Public gallery, logos, banners and reusable school imagery."],
  ["SEO & Accessibility", "Page metadata, social previews and accessibility checks."],
  ["Preview & Publish", "Review changes before they appear on the public site."],
];

export default async function ContentManagement() {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/ADMINISTRATIVEHALL");
  return <main className="page"><div className="shell"><Link className="back" href="/ADMINISTRATIVEHALL/management">← Management</Link><span className="eyebrow">PUBLIC WEBSITE</span><h1>Content <em>control.</em></h1><p className="intro">Manage what visitors see without turning Administrative Hall into a student database.</p><section className="grid">{items.map(([title,desc],i)=><article key={title}><span>{String(i+1).padStart(2,"0")}</span><h2>{title}</h2><p>{desc}</p><button type="button">Open editor <b>→</b></button></article>)}</section><aside><strong>Public-site rule</strong><p>Only information intentionally published on the school website belongs here. General student records are not stored in Administrative Hall.</p></aside></div><style>{css}</style></main>;
}
const css=`*{box-sizing:border-box}.page{min-height:100vh;background:#f4f7f6;color:#102039;font-family:Arial,sans-serif}.shell{width:min(1120px,calc(100% - 34px));margin:auto;padding:42px 0 70px}.back{color:#0d67b6;text-decoration:none;font-size:12px;font-weight:800}.eyebrow{display:block;margin-top:44px;color:#b0831d;font-size:9px;letter-spacing:.18em;font-weight:800}h1{font-size:clamp(46px,7vw,78px);letter-spacing:-.065em;margin:10px 0}h1 em{font-style:normal;color:#0d67b6}.intro{color:#68788b;line-height:1.7;max-width:650px;margin-bottom:34px}.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}.grid article{background:#fff;border:1px solid #dfe6eb;border-radius:18px;padding:22px;min-height:190px;position:relative}.grid article>span{font-size:9px;font-weight:800;color:#b8c2cc}.grid h2{font-size:22px;letter-spacing:-.035em;margin:28px 0 8px}.grid p{font-size:12px;color:#718095;line-height:1.6;margin:0 0 28px}.grid button{border:0;background:none;color:#0d67b6;padding:0;font-weight:800;font-size:11px;cursor:pointer}.grid button b{margin-left:8px}aside{margin-top:16px;background:#071a35;color:#fff;border-radius:17px;padding:20px}aside strong{color:#f2bd3f;font-size:10px;letter-spacing:.12em}aside p{color:#afbdcc;font-size:11px;line-height:1.6;margin-bottom:0}@media(max-width:650px){.grid{grid-template-columns:1fr}}`;
