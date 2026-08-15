import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { SESSION_COOKIE, verifySession } from "../../../lib/auth";

const positions = ["House Name", "House Captain", "House Vice-Captain"];

export default async function HousesPage() {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/ADMINISTRATIVEHALL");
  return <main className="page"><div className="shell"><Link className="back" href="/ADMINISTRATIVEHALL/management">← Management</Link><span className="eyebrow">HOUSE LEADERSHIP</span><h1>Houses <em>& captains.</em></h1><p className="intro">Manage the public House names and current House leadership displayed on the school website.</p><section className="grid">{[1,2,3,4].map((n)=><article key={n}><span>HOUSE {String(n).padStart(2,"0")}</span><h2>House {n}</h2><p>House name, Captain and Vice-Captain can be changed when the school updates its leadership.</p><div className="fields">{positions.map(p=><label key={p}>{p}<input placeholder={p}/></label>)}</div><button type="button">Save House →</button></article>)}</section></div><style>{css}</style></main>;
}
const css=`*{box-sizing:border-box}.page{min-height:100vh;background:#f4f7f6;color:#102039;font-family:Arial,sans-serif}.shell{width:min(1100px,calc(100% - 34px));margin:auto;padding:42px 0 70px}.back{color:#0d67b6;text-decoration:none;font-size:12px;font-weight:800}.eyebrow{display:block;margin-top:44px;color:#b0831d;font-size:9px;letter-spacing:.18em;font-weight:800}h1{font-size:clamp(46px,7vw,78px);letter-spacing:-.065em;margin:10px 0}h1 em{font-style:normal;color:#0d67b6}.intro{color:#68788b;line-height:1.7;max-width:650px;margin-bottom:30px}.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}.grid article{background:#fff;border:1px solid #dfe6eb;border-radius:18px;padding:23px}.grid article>span{font-size:9px;font-weight:900;color:#b8c2cc;letter-spacing:.13em}.grid h2{font-size:24px;margin:20px 0 7px}.grid p{font-size:12px;color:#718095;line-height:1.6}.fields{display:grid;gap:10px;margin:18px 0}label{font-size:9px;font-weight:900;color:#516276;text-transform:uppercase;letter-spacing:.06em}input{display:block;width:100%;margin-top:6px;border:1px solid #d8e0e6;border-radius:9px;padding:11px;background:#fafcfd;font-size:12px;outline:none}button{border:0;background:#0d67b6;color:#fff;border-radius:10px;padding:11px 15px;font-size:10px;font-weight:900}@media(max-width:650px){.grid{grid-template-columns:1fr}}`;
