import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { SESSION_COOKIE, verifySession } from "../../../lib/auth";

const fields = [
  ["School name", "Official public name"],
  ["Address", "Public campus address"],
  ["Phone", "Official contact number"],
  ["Email", "Official school email"],
  ["School timings", "Public operating/class timings"],
  ["Google Maps", "Official school location link"],
  ["About the school", "Short public description"],
  ["Contact page", "Public contact information and directions"],
];

export default async function SchoolInfoPage() {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/ADMINISTRATIVEHALL");
  return <main className="page"><div className="shell"><Link className="back" href="/ADMINISTRATIVEHALL/management">← Management</Link><span className="eyebrow">PUBLIC SCHOOL DETAILS</span><h1>School <em>Information.</em></h1><p className="intro">These cards now lead directly to the persistent public-content editor instead of dead controls. Edit the values there and save them to the site's content registry.</p><section className="grid">{fields.map(([title,desc],i)=><article key={title}><span>{String(i+1).padStart(2,"0")}</span><h2>{title}</h2><p>{desc}</p><Link href="/ADMINISTRATIVEHALL/content">Edit in content editor →</Link></article>)}</section><aside><strong>GOOGLE MAPS</strong><p>The current public content editor is the source of truth for school identity and contact data. A dedicated Maps field can be added there without leaving a non-functional button behind.</p></aside></div><style>{css}</style></main>;
}
const css=`*{box-sizing:border-box}.page{min-height:100vh;background:#f4f7f6;color:#102039;font-family:Arial,sans-serif}.shell{width:min(1100px,calc(100% - 34px));margin:auto;padding:42px 0 70px}.back{color:#0d67b6;text-decoration:none;font-size:12px;font-weight:800}.eyebrow{display:block;margin-top:44px;color:#b0831d;font-size:9px;letter-spacing:.18em;font-weight:800}h1{font-size:clamp(44px,7vw,76px);letter-spacing:-.065em;margin:10px 0}h1 em{font-style:normal;color:#0d67b6}.intro{color:#68788b;line-height:1.7;max-width:700px;margin-bottom:30px}.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}.grid article{background:#fff;border:1px solid #dfe6eb;border-radius:18px;padding:23px;min-height:175px}.grid span{font-size:9px;font-weight:900;color:#b8c2cc}.grid h2{font-size:21px;margin:28px 0 8px}.grid p{font-size:12px;color:#718095;line-height:1.6;min-height:40px}.grid a{color:#0d67b6;font-size:11px;font-weight:900;text-decoration:none}.grid a:hover{text-decoration:underline}aside{margin-top:14px;background:#071a35;color:#fff;border-radius:18px;padding:20px}aside strong{font-size:9px;letter-spacing:.14em;color:#f2bd3f}aside p{font-size:11px;color:#afbdcc;line-height:1.7;margin-bottom:0}@media(max-width:650px){.grid{grid-template-columns:1fr}}`;
