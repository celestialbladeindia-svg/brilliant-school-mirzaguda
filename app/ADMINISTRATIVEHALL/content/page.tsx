import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { SESSION_COOKIE, verifySession } from "../../../lib/auth";

const items = [
  ["Homepage", "/ADMINISTRATIVEHALL/content", "Hero text and school content registry."],
  ["School Information", "/ADMINISTRATIVEHALL/content", "Name, address and contact details."],
  ["Social Media", "/ADMINISTRATIVEHALL/content", "Public Instagram, Facebook and YouTube links."],
  ["Events", "/ADMINISTRATIVEHALL/events", "Create, edit and publish public events."],
  ["Houses", "/ADMINISTRATIVEHALL/houses", "House names and leadership."],
  ["Honors & Leadership", "/ADMINISTRATIVEHALL/honors", "Recipients, portraits, honors and captaincies."],
  ["Media", "/ADMINISTRATIVEHALL/media", "Public gallery and reusable school imagery."],
  ["SEO & Accessibility", "/ADMINISTRATIVEHALL/seo", "Page metadata and accessibility checks."],
  ["Preview & Publish", "/ADMINISTRATIVEHALL/publishing", "Review and publish public-site changes."],
] as const;

export default async function ContentManagement() {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/ADMINISTRATIVEHALL");
  return <main className="page"><div className="shell"><Link className="back" href="/ADMINISTRATIVEHALL">← Administrative Hall</Link><span className="eyebrow">PUBLIC WEBSITE</span><h1>Content <em>control.</em></h1><p className="intro">One place to reach every public-site editor. No student database is stored here.</p><section className="grid">{items.map(([title,href,desc],i)=><article key={title}><span>{String(i+1).padStart(2,"0")}</span><h2>{title}</h2><p>{desc}</p><Link className="open" href={href}>Open editor <b>→</b></Link></article>)}</section><aside><strong>PUBLIC-SITE RULE</strong><p>Only information intentionally published on the school website belongs here. General student records are not stored in Administrative Hall.</p></aside></div><style>{css}</style></main>;
}
const css=`*{box-sizing:border-box}.page{min-height:100vh;background:#f4f7f6;color:#102039;font-family:Arial,sans-serif}.shell{width:min(1120px,calc(100% - 34px));margin:auto;padding:42px 0 70px}.back{color:#0d67b6;text-decoration:none;font-size:12px;font-weight:800}.eyebrow{display:block;margin-top:44px;color:#b0831d;font-size:9px;letter-spacing:.18em;font-weight:800}h1{font-size:clamp(46px,7vw,78px);letter-spacing:-.065em;margin:10px 0}h1 em{font-style:normal;color:#0d67b6}.intro{color:#68788b;line-height:1.7;max-width:650px;margin-bottom:34px}.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}.grid article{background:#fff;border:1px solid #dfe6eb;border-radius:18px;padding:22px;min-height:190px}.grid article>span{font-size:9px;font-weight:800;color:#b8c2cc}.grid h2{font-size:22px;letter-spacing:-.035em;margin:28px 0 8px}.grid p{font-size:12px;color:#718095;line-height:1.6;margin:0 0 28px}.open{color:#0d67b6;padding:0;font-weight:800;font-size:11px;text-decoration:none}.open b{margin-left:8px}aside{margin-top:16px;background:#071a35;color:#fff;border-radius:17px;padding:20px}aside strong{color:#f2bd3f;font-size:10px;letter-spacing:.12em}aside p{color:#afbdcc;font-size:11px;line-height:1.6;margin-bottom:0}@media(max-width:650px){.grid{grid-template-columns:1fr}}`;
