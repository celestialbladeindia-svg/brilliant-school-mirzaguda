import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { SESSION_COOKIE, verifySession } from "../../../lib/auth";

export default async function AdministrativeSystem() {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/ADMINISTRATIVEHALL");

  return <main className="sys"><div className="shell">
    <Link href="/ADMINISTRATIVEHALL/control" className="back">← Control Centre</Link>
    <p className="eyebrow">SYSTEM MANAGEMENT</p><h1>School <em>Control.</em></h1>
    <p className="intro">The foundation for site-wide configuration, publishing safety and the school's long-term digital archive.</p>
    <div className="grid">
      <article><span>01</span><h2>Draft → Preview → Publish</h2><p>Changes should be prepared privately, previewed as a visitor, then explicitly published.</p><b>Workflow foundation ready</b></article>
      <article><span>02</span><h2>Version History</h2><p>Published configuration snapshots can be recorded and restored rather than overwritten blindly.</p><b>Version store enabled</b></article>
      <article><span>03</span><h2>Academic Years</h2><p>Keep current leadership and honors separate from previous years so school history is preserved.</p><b>Archive store enabled</b></article>
      <article><span>04</span><h2>Audit Log</h2><p>Record administrative actions with the actor, target, action and timestamp.</p><b>Audit store enabled</b></article>
      <article><span>05</span><h2>Site Configuration</h2><p>Central configuration now exists for maintenance mode, announcements, social links, SEO and contact details.</p><b>Configuration store enabled</b></article>
      <article><span>06</span><h2>Safety Controls</h2><p>Keep destructive actions behind confirmation and never allow the final Super Admin to be removed.</p><b>Policy defined</b></article>
    </div>
    <div className="callout"><strong>Next layer</strong><span>These stores are ready to be connected to the editable management screens and server-side publishing actions. No public-site data is exposed by this page.</span></div>
  </div><style>{styles}</style></main>;
}
const styles=`*{box-sizing:border-box}.sys{min-height:100vh;background:#f4f7f6;color:#102039;font-family:Arial,sans-serif}.shell{width:min(1050px,calc(100% - 34px));margin:auto;padding:48px 0 70px}.back{color:#0d67b6;font-weight:800;text-decoration:none;font-size:12px}.eyebrow{margin:46px 0 8px;color:#b0831d;font-size:9px;letter-spacing:.18em;font-weight:800}.shell h1{font-size:clamp(42px,7vw,70px);letter-spacing:-.06em;margin:0;font-weight:800}.shell h1 em{color:#0d67b6;font-style:normal}.intro{max-width:650px;color:#66758b;line-height:1.7;margin:14px 0 32px}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.grid article{background:#fff;border:1px solid #dfe6eb;border-radius:18px;padding:23px;min-height:205px}.grid span{color:#b0831d;font-size:10px;font-weight:800}.grid h2{font-size:20px;letter-spacing:-.03em;margin:28px 0 9px}.grid p{font-size:12px;line-height:1.65;color:#6b7a8d;min-height:58px}.grid b{font-size:9px;letter-spacing:.1em;text-transform:uppercase;color:#267044}.callout{margin-top:20px;background:#071a35;color:#fff;border-radius:18px;padding:20px;display:flex;gap:18px}.callout strong{color:#f2bd3f;font-size:11px;white-space:nowrap}.callout span{color:#b6c5d4;font-size:11px;line-height:1.6}@media(max-width:800px){.grid{grid-template-columns:1fr 1fr}}@media(max-width:550px){.grid{grid-template-columns:1fr}.callout{display:block}.callout span{display:block;margin-top:8px}}`;
