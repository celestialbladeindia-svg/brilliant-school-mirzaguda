import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { SESSION_COOKIE, verifySession } from "../../../lib/auth";

const platforms = [
  ["Instagram", "Instagram profile URL", "Add or update"],
  ["Facebook", "Facebook page URL", "Add or update"],
  ["YouTube", "YouTube channel URL", "Add or update"],
  ["X", "X profile URL", "Add or update"],
  ["WhatsApp", "Public contact link", "Add or update"],
];

export default async function SocialMediaPage() {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/ADMINISTRATIVEHALL");
  return <main className="page"><div className="shell"><Link className="back" href="/ADMINISTRATIVEHALL/management">← Management</Link><span className="eyebrow">PUBLIC CONNECTIONS</span><h1>Social <em>Media.</em></h1><p className="intro">Manage the official social links shown across the public school website.</p><section className="grid">{platforms.map(([name,desc,action],i)=><article key={name}><span>{String(i+1).padStart(2,"0")}</span><div className="icon">{name.slice(0,1)}</div><h2>{name}</h2><p>{desc}</p><button type="button">{action} →</button></article>)}</section><aside><strong>LINK SAFETY</strong><p>Only official school-controlled profiles should be published. Changes should be reviewed before they appear on the public site.</p></aside></div><style>{css}</style></main>;
}
const css=`*{box-sizing:border-box}.page{min-height:100vh;background:#f4f7f6;color:#102039;font-family:Arial,sans-serif}.shell{width:min(1100px,calc(100% - 34px));margin:auto;padding:42px 0 70px}.back{color:#0d67b6;text-decoration:none;font-size:12px;font-weight:800}.eyebrow{display:block;margin-top:44px;color:#b0831d;font-size:9px;letter-spacing:.18em;font-weight:800}h1{font-size:clamp(46px,7vw,78px);letter-spacing:-.065em;margin:10px 0}h1 em{font-style:normal;color:#0d67b6}.intro{color:#68788b;line-height:1.7;max-width:650px;margin-bottom:30px}.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}.grid article{background:#fff;border:1px solid #dfe6eb;border-radius:18px;padding:23px;min-height:205px}.grid span{font-size:9px;font-weight:900;color:#b8c2cc}.icon{width:38px;height:38px;border-radius:12px;background:#071a35;color:#f2bd3f;display:grid;place-items:center;font-weight:900;margin-top:22px}.grid h2{font-size:22px;margin:13px 0 7px}.grid p{font-size:12px;color:#718095;line-height:1.6}.grid button{border:0;background:none;color:#0d67b6;font-size:11px;font-weight:900;padding:0;cursor:pointer}aside{margin-top:14px;background:#071a35;color:#fff;border-radius:18px;padding:20px}aside strong{font-size:9px;letter-spacing:.14em;color:#f2bd3f}aside p{font-size:11px;color:#afbdcc;line-height:1.7;margin-bottom:0}@media(max-width:650px){.grid{grid-template-columns:1fr}}`;
