import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { SESSION_COOKIE, verifySession } from "../../../lib/auth";

const groups = [
  ["School imagery", "Campus, buildings, facilities and official school photography."],
  ["Leadership portraits", "Public portraits for Honors and captaincies."],
  ["Gallery", "Reusable event, activity, cultural and sports imagery."],
  ["Brand assets", "School logo, favicon, banners and social preview artwork."],
];

export default async function MediaPage() {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/ADMINISTRATIVEHALL");
  return <main className="page"><div className="shell"><Link className="back" href="/ADMINISTRATIVEHALL/management">← Management</Link><span className="eyebrow">PUBLIC MEDIA</span><h1>Media <em>Library.</em></h1><p className="intro">Keep the school's public imagery organized, reusable and ready for the website.</p><section className="toolbar"><strong>MEDIA WORKSPACE</strong><button type="button">Upload media</button></section><section className="grid">{groups.map(([title,desc],i)=><article key={title}><span>{String(i+1).padStart(2,"0")}</span><h2>{title}</h2><p>{desc}</p><button type="button">Open collection →</button></article>)}</section><aside><strong>PUBLIC MEDIA RULE</strong><p>Only images intended for publication on the school website should be stored here. Student portraits should only be used where the school has chosen to publish them, such as official Honors or leadership.</p></aside></div><style>{css}</style></main>;
}
const css=`*{box-sizing:border-box}.page{min-height:100vh;background:#f4f7f6;color:#102039;font-family:Arial,sans-serif}.shell{width:min(1100px,calc(100% - 34px));margin:auto;padding:42px 0 70px}.back{color:#0d67b6;text-decoration:none;font-size:12px;font-weight:800}.eyebrow{display:block;margin-top:44px;color:#b0831d;font-size:9px;letter-spacing:.18em;font-weight:800}h1{font-size:clamp(46px,7vw,78px);letter-spacing:-.065em;margin:10px 0}h1 em{font-style:normal;color:#0d67b6}.intro{color:#68788b;line-height:1.7;max-width:650px;margin-bottom:30px}.toolbar{background:#071a35;color:#fff;border-radius:18px;padding:18px 20px;display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}.toolbar strong{font-size:9px;letter-spacing:.14em;color:#f2bd3f}.toolbar button{border:0;border-radius:10px;background:#fff;color:#071a35;padding:11px 15px;font-size:10px;font-weight:900}.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}.grid article{background:#fff;border:1px solid #dfe6eb;border-radius:18px;padding:23px;min-height:190px}.grid span{font-size:9px;font-weight:900;color:#b8c2cc}.grid h2{font-size:22px;margin:28px 0 8px}.grid p{font-size:12px;color:#718095;line-height:1.6;min-height:42px}.grid button{border:0;background:none;color:#0d67b6;font-weight:900;font-size:11px;padding:0}aside{margin-top:14px;background:#fff;border:1px solid #dfe6eb;border-radius:18px;padding:20px}aside strong{font-size:9px;letter-spacing:.14em;color:#b0831d}aside p{font-size:11px;line-height:1.7;color:#718095;margin-bottom:0}@media(max-width:650px){.grid{grid-template-columns:1fr}.toolbar{align-items:flex-start;gap:15px;flex-direction:column}}`;
