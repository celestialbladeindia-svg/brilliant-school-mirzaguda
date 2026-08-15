import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { SESSION_COOKIE, verifySession } from "../../../lib/auth";

const sections = [
  ["01", "Website", "Homepage, navigation, school information, social links, SEO and public-site settings.", "Content"],
  ["02", "Honors & Leadership", "Eight honors, student portraits, captains, vice-captains and Houses.", "Live"],
  ["03", "Students", "Central student records are intentionally excluded from this public-site administration system.", "Excluded"],
  ["04", "Media Library", "Upload, replace, organize and reuse school images with captions and alt text.", "Live"],
  ["05", "Events", "Manage upcoming events, locations, dates, images and past-event archives.", "Live"],
  ["06", "Social Media", "Manage Instagram, Facebook, YouTube, X and other public social links.", "Live"],
  ["07", "Voting", "Create Highest Honor ballots, control eligibility, open and close voting, and finalize results.", "Planned"],
  ["08", "Administrators", "Create admins and Super Admins, assign permissions, disable accounts and manage access.", "Live"],
  ["09", "Academic Years", "Keep each year's honors, captains, Houses and leadership history without overwriting old records.", "Live"],
  ["10", "Version History", "Preview drafts, publish changes and restore a previous published configuration.", "Live"],
  ["11", "Audit Log", "Track important administrative actions and publishing activity.", "Live"],
  ["12", "Security", "Sessions, logout, credential rotation and administrator access controls.", "Live"],
  ["13", "Analytics", "Privacy-conscious visitor and public-page analytics.", "Live"],
  ["14", "System", "Maintenance, backups, exports, imports, cache controls and site health.", "Live"],
  ["15", "SEO & Accessibility", "Public metadata, social previews, sitemap and accessibility checks.", "Live"],
];

const routes: Record<string, string> = {
  "Honors & Leadership": "/ADMINISTRATIVEHALL/honors",
  "Media Library": "/ADMINISTRATIVEHALL/media",
  "Events": "/ADMINISTRATIVEHALL/events",
  "Social Media": "/ADMINISTRATIVEHALL/social",
  "Administrators": "/ADMINISTRATIVEHALL/admins",
  "Academic Years": "/ADMINISTRATIVEHALL/academic-years",
  "Version History": "/ADMINISTRATIVEHALL/history",
  "Audit Log": "/ADMINISTRATIVEHALL/audit",
  "Security": "/ADMINISTRATIVEHALL/security",
  "Analytics": "/ADMINISTRATIVEHALL/analytics",
  "System": "/ADMINISTRATIVEHALL/system",
  "SEO & Accessibility": "/ADMINISTRATIVEHALL/seo",
};

export default async function AdministrativeControl() {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/ADMINISTRATIVEHALL");

  return (
    <main className="control-page">
      <div className="control-shell">
        <header className="control-header">
          <div>
            <Link href="/ADMINISTRATIVEHALL" className="back">← Administrative Hall</Link>
            <span className="eyebrow">CONTROL CENTRE</span>
            <h1>Everything in <em>one place.</em></h1>
            <p>The public-school website management centre. Private student-database functionality is deliberately not included.</p>
          </div>
          <Link href="/" target="_blank" className="preview">Preview public site ↗</Link>
        </header>

        <section className="notice">
          <b>Administrative scope</b>
          <span>Public content, recognition, leadership, media and website operations only. No student database.</span>
        </section>

        <section className="grid">
          {sections.map(([n, title, text, status]) => {
            const route = routes[title];
            return (
              <article className={`card ${status === "Live" ? "live" : ""}`} key={n}>
                <div className="top"><span>{n}</span><i>{status}</i></div>
                <h2>{title}</h2>
                <p>{text}</p>
                {route ? <Link href={route}>Open module →</Link> : <button type="button" disabled>{status === "Excluded" ? "Not part of public site" : "Module pending"}</button>}
              </article>
            );
          })}
        </section>

        <footer><span>Signed in as <b>{session.sub}</b></span><span>Protected Administrative Hall</span></footer>
      </div>
      <style>{styles}</style>
    </main>
  );
}

const styles = `
*{box-sizing:border-box}
.control-page{min-height:100vh;background:#f4f7f6;color:#102039;font-family:Arial,sans-serif}
.control-shell{width:min(1180px,calc(100% - 34px));margin:auto;padding:42px 0 60px}
.back{display:block;color:#0d67b6;font-weight:800;font-size:12px;margin-bottom:40px;text-decoration:none}
.eyebrow{font-size:9px;letter-spacing:.18em;color:#b0831d;font-weight:800}
.control-header{display:flex;justify-content:space-between;align-items:end;gap:30px;margin-bottom:30px}
.control-header h1{font-size:clamp(42px,6vw,72px);line-height:.94;letter-spacing:-.06em;margin:12px 0;font-weight:800}
.control-header h1 em{font-style:normal;color:#0d67b6}
.control-header p{max-width:650px;color:#66758b;line-height:1.7;margin:0}
.preview{background:#071a35;color:#fff;border-radius:999px;padding:13px 18px;text-decoration:none;font-size:11px;font-weight:800;white-space:nowrap}
.notice{display:flex;gap:16px;align-items:center;background:#fff;border:1px solid #dfe6eb;border-radius:16px;padding:17px 20px;margin-bottom:18px}
.notice b{color:#267044;font-size:10px;text-transform:uppercase;letter-spacing:.12em}
.notice span{color:#66758b;font-size:12px;line-height:1.5}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.card{background:#fff;border:1px solid #dfe6eb;border-radius:18px;padding:22px;min-height:210px;position:relative}
.card.live{border-color:#b7d8c1}
.top{display:flex;justify-content:space-between}
.top span{color:#c1cbd5;font-size:9px;font-weight:800}
.top i{font-style:normal;font-size:8px;letter-spacing:.13em;color:#8290a0;font-weight:800}
.live .top i{color:#267044}
.card h2{font-size:22px;letter-spacing:-.04em;margin:30px 0 8px}
.card p{color:#6d7c8e;font-size:12px;line-height:1.65;margin:0}
.card a,.card button{position:absolute;left:22px;bottom:20px;border:0;background:none;color:#0d67b6;font-size:11px;font-weight:800;text-decoration:none;padding:0}
.card button:disabled{color:#a1acb8;cursor:not-allowed}
footer{display:flex;justify-content:space-between;border-top:1px solid #dce3e8;margin-top:35px;padding-top:18px;color:#8492a1;font-size:10px}
footer b{color:#102039}
@media(max-width:900px){.grid{grid-template-columns:1fr 1fr}}
@media(max-width:650px){.control-header{display:block}.preview{display:inline-block;margin-top:18px}.grid{grid-template-columns:1fr}.notice{display:block}.notice span{display:block;margin-top:7px}footer{display:block}footer span{display:block;margin-top:7px}}
`;
