import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { SESSION_COOKIE, verifySession } from "../../../lib/auth";

export default async function AdministratorsPage() {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/ADMINISTRATIVEHALL");

  return (
    <main className="page">
      <div className="shell">
        <Link className="back" href="/ADMINISTRATIVEHALL/management">← Management</Link>
        <span className="eyebrow">ACCESS CONTROL</span>
        <h1>Administrators <em>Hall.</em></h1>
        <p className="intro">Manage who can access the Administrative Hall. Super Admin controls should stay server-side and never rely on hidden frontend buttons.</p>
        <section className="hero">
          <div><span className="badge">SUPER ADMIN</span><h2>MaximumAuthority</h2><p>Primary administrative account. Full control over public-site management and administrator permissions.</p></div>
          <div className="status">ACTIVE</div>
        </section>
        <section className="grid">
          <article><b>01</b><h2>Administrators</h2><p>Create, disable, edit and remove authorized website administrators.</p><button type="button">Management interface →</button></article>
          <article><b>02</b><h2>Super Admins</h2><p>Super Admins can create or remove other Super Admins, subject to server-side authorization.</p><button type="button">Manage elevated access →</button></article>
          <article><b>03</b><h2>Permissions</h2><p>Prepare granular permissions for website, Honors, Houses, Media, Events and publishing.</p><button type="button">Permission matrix →</button></article>
          <article><b>04</b><h2>Security</h2><p>Review sessions, sign out accounts and protect the last remaining Super Admin.</p><button type="button">Security controls →</button></article>
        </section>
      </div>
      <style>{css}</style>
    </main>
  );
}
const css=`*{box-sizing:border-box}.page{min-height:100vh;background:#f4f7f6;color:#102039;font-family:Arial,sans-serif}.shell{width:min(1100px,calc(100% - 34px));margin:auto;padding:42px 0 70px}.back{color:#0d67b6;text-decoration:none;font-size:12px;font-weight:800}.eyebrow{display:block;margin-top:44px;color:#b0831d;font-size:9px;letter-spacing:.18em;font-weight:800}h1{font-size:clamp(44px,7vw,76px);letter-spacing:-.065em;margin:10px 0}h1 em{font-style:normal;color:#0d67b6}.intro{max-width:680px;color:#68788b;line-height:1.7;margin-bottom:30px}.hero{background:#071a35;color:#fff;border-radius:22px;padding:28px;display:flex;justify-content:space-between;gap:20px;align-items:center;margin-bottom:15px}.badge{display:inline-block;color:#f2bd3f;font-size:9px;font-weight:900;letter-spacing:.16em}.hero h2{font-size:28px;margin:12px 0 6px}.hero p{color:#afbdcc;font-size:12px;max-width:650px;line-height:1.6;margin:0}.status{border:1px solid #315170;border-radius:999px;padding:9px 13px;font-size:9px;font-weight:900;letter-spacing:.12em;color:#79d7a3}.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}.grid article{background:#fff;border:1px solid #dfe6eb;border-radius:18px;padding:23px;min-height:205px}.grid article>b{font-size:9px;color:#b8c2cc}.grid h2{font-size:22px;margin:28px 0 8px}.grid p{color:#718095;font-size:12px;line-height:1.6;min-height:48px}.grid button{border:0;background:none;padding:0;color:#0d67b6;font-size:11px;font-weight:900;cursor:pointer}@media(max-width:650px){.hero{align-items:flex-start;flex-direction:column}.grid{grid-template-columns:1fr}}`;
