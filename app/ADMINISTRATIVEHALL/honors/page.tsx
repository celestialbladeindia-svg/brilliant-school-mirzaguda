import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import { SESSION_COOKIE, verifySession } from "../../../lib/auth";
import { getHonors } from "../../../lib/honors";

const REPO = "celestialbladeindia-svg/brilliant-school-mirzaguda";
const DATA_PATH = "data/honors.json";

async function saveHonors(formData: FormData) {
  "use server";
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/ADMINISTRATIVEHALL");

  const token = process.env.GITHUB_TOKEN;
  if (!token) redirect("/ADMINISTRATIVEHALL/honors?error=token");

  const getResponse = await fetch(`https://api.github.com/repos/${REPO}/contents/${DATA_PATH}`, { headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" }, cache: "no-store" });
  if (!getResponse.ok) redirect("/ADMINISTRATIVEHALL/honors?error=read");
  const current = await getResponse.json();

  const json = {
    highestHonor: { winner: String(formData.get("highestWinner") || ""), image: String(formData.get("highestImage") || "") },
    qualifyingHonors: [
      ["Best Student Overall", "overall"], ["Best Student — Academics", "academics"], ["Best Student — Sports", "sports"], ["Best Student — Cultural & Activities", "cultural"], ["Best Captain", "captain"], ["Special Recognition", "special"]
    ].map(([title, key]) => ({ title, winner: String(formData.get(`${key}Winner`) || ""), image: String(formData.get(`${key}Image`) || "") })),
    bestHouse: { winner: String(formData.get("houseWinner") || ""), image: String(formData.get("houseImage") || "") },
    captains: ["School Captain", "School Vice-Captain", "House Captain", "House Vice-Captain", "Sports Captain", "Sports Vice-Captain"].map((role, i) => ({ role, name: String(formData.get(`captain${i}Name`) || ""), image: String(formData.get(`captain${i}Image`) || "") }))
  };

  const encoded = Buffer.from(JSON.stringify(json, null, 2) + "\n", "utf8").toString("base64");
  const putResponse = await fetch(`https://api.github.com/repos/${REPO}/contents/${DATA_PATH}`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "Content-Type": "application/json" },
    body: JSON.stringify({ message: "Update honors content from Administrative Hall", content: encoded, sha: current.sha, branch: "main" })
  });
  if (!putResponse.ok) redirect("/ADMINISTRATIVEHALL/honors?error=write");
  revalidatePath("/honors");
  redirect("/ADMINISTRATIVEHALL/honors?saved=1");
}

function Field({ label, name, value }: { label: string; name: string; value?: string }) {
  return <label className="field"><span>{label}</span><input name={name} defaultValue={value || ""} placeholder="Not published" /></label>;
}

export default async function AdministrativeHonors({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/ADMINISTRATIVEHALL");
  const data = getHonors();
  const item = (title: string) => data.qualifyingHonors.find((x) => x.title === title) || {};
  const qs = await searchParams;

  return <main className="honors-admin"><div className="honors-admin-shell">
    <header className="ha-header"><div><Link href="/ADMINISTRATIVEHALL" className="ha-back">← Administrative Hall</Link><span>CONTENT MANAGEMENT / HONORS</span><h1>Honors & <em>Leadership.</em></h1><p>Publish the real winners and student portraits that appear on the public Honors page.</p></div><Link href="/honors" target="_blank" className="view-live">View live page ↗</Link></header>
    {qs.saved && <div className="notice success">Saved successfully. The public Honors page has been revalidated.</div>}
    {qs.error && <div className="notice error">Could not publish. {qs.error === "token" ? "The content publishing token is not configured yet." : "Check the publishing connection and try again."}</div>}

    <form action={saveHonors}>
      <section className="ha-section featured"><div className="ha-section-title"><span>01</span><div><small>TOP RECOGNITION</small><h2>Highest Honor</h2></div></div><div className="two-fields"><Field label="Winner name" name="highestWinner" value={data.highestHonor.winner}/><Field label="Student photo path" name="highestImage" value={data.highestHonor.image}/></div></section>

      <section className="ha-section"><div className="ha-section-title"><span>02</span><div><small>QUALIFYING AWARDS</small><h2>Six individual honors</h2></div></div><div className="cards-grid">{[["Best Student Overall","overall"],["Best Student — Academics","academics"],["Best Student — Sports","sports"],["Best Student — Cultural & Activities","cultural"],["Best Captain","captain"],["Special Recognition","special"]].map(([title,key], i) => { const x=item(title); return <article className="award-editor" key={key}><div className="award-index">0{i + 2}</div><h3>{title}</h3><Field label="Winner" name={`${key}Winner`} value={x.winner}/><Field label="Photo path" name={`${key}Image`} value={x.image}/></article>})}</div></section>

      <section className="ha-section"><div className="ha-section-title"><span>03</span><div><small>HOUSE RECOGNITION</small><h2>Best House</h2></div></div><div className="two-fields"><Field label="Winning House" name="houseWinner" value={data.bestHouse.winner}/><Field label="House image path" name="houseImage" value={data.bestHouse.image}/></div></section>

      <section className="ha-section"><div className="ha-section-title"><span>04</span><div><small>STUDENT LEADERSHIP</small><h2>Current captains</h2></div></div><div className="cards-grid">{data.captains.map((captain, i) => <article className="award-editor" key={captain.role}><div className="award-index">C{i + 1}</div><h3>{captain.role}</h3><Field label="Current holder" name={`captain${i}Name`} value={captain.name}/><Field label="Student photo path" name={`captain${i}Image`} value={captain.image}/></article>)}</div></section>

      <div className="save-bar"><div><b>Ready to publish?</b><span>Changes update the public Honors page after deployment.</span></div><button type="submit">Save & Publish <b>→</b></button></div>
    </form>
  </div>
  <style>{styles}</style></main>;
}

const styles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap');
*{box-sizing:border-box}.honors-admin{min-height:100vh;background:#f4f7f6;color:#102039;font-family:'DM Sans',sans-serif}.honors-admin-shell{width:min(1120px,calc(100% - 34px));margin:auto;padding:42px 0 90px}.ha-header{display:flex;justify-content:space-between;align-items:end;gap:30px;margin-bottom:32px}.ha-header>div{max-width:760px}.ha-back{display:block;color:#0d67b6;font-weight:800;font-size:12px;margin-bottom:42px}.ha-header>div>span{font-size:9px;letter-spacing:.18em;font-weight:800;color:#b0831d}.ha-header h1{font:800 clamp(40px,6vw,66px)/.95 Manrope;letter-spacing:-.06em;margin:11px 0}.ha-header h1 em{color:#0d67b6;font-style:normal}.ha-header p{color:#66758b;line-height:1.7;margin:0;max-width:650px}.view-live{border:1px solid #d5dfe7;background:#fff;border-radius:999px;padding:12px 16px;font:800 11px Manrope;color:#0d67b6;white-space:nowrap}.notice{padding:13px 16px;border-radius:12px;margin-bottom:14px;font-size:12px;font-weight:600}.notice.success{background:#e7f6eb;color:#267044}.notice.error{background:#fff0f0;color:#9d3434}.ha-section{background:#fff;border:1px solid #dfe6eb;border-radius:20px;padding:27px;margin:14px 0}.ha-section.featured{background:linear-gradient(120deg,#071b35,#0d4f91);color:#fff;border-color:transparent}.ha-section-title{display:flex;gap:14px;align-items:center;margin-bottom:24px}.ha-section-title>span{font:800 10px Manrope;color:#c3942b}.ha-section-title small{display:block;font-size:8px;letter-spacing:.16em;color:#8392a2;font-weight:800}.featured .ha-section-title small{color:#a9c1d8}.ha-section-title h2{font:800 24px Manrope;margin:5px 0 0;letter-spacing:-.03em}.two-fields{display:grid;grid-template-columns:1fr 1fr;gap:15px}.cards-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}.award-editor{border:1px solid #e2e8ed;border-radius:15px;padding:19px;position:relative}.award-index{position:absolute;right:17px;top:18px;color:#c4ced8;font:800 9px Manrope}.award-editor h3{font:800 16px Manrope;margin:0 35px 15px 0}.field{display:block;margin:11px 0}.field span{display:block;font-size:8px;text-transform:uppercase;letter-spacing:.14em;color:#728196;font-weight:800;margin-bottom:6px}.field input{width:100%;padding:12px;border:1px solid #d7e0e7;border-radius:9px;background:#fbfcfd;color:#102039;font:500 12px 'DM Sans';outline:none}.featured .field span{color:#a9c1d8}.featured .field input{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.18);color:#fff}.field input:focus{border-color:#1672c9;box-shadow:0 0 0 3px rgba(22,114,201,.09)}.save-bar{position:sticky;bottom:18px;background:#071a35;color:#fff;border-radius:17px;padding:16px 18px;display:flex;justify-content:space-between;align-items:center;gap:20px;box-shadow:0 20px 50px rgba(7,26,53,.2);margin-top:20px}.save-bar b{font:800 13px Manrope}.save-bar span{display:block;color:#a9bbcd;font-size:10px;margin-top:4px}.save-bar button{border:0;background:#f2bd3f;color:#071a35;border-radius:10px;padding:13px 18px;font:800 11px Manrope;cursor:pointer;white-space:nowrap}.save-bar button b{margin-left:9px;font-size:16px}@media(max-width:700px){.ha-header{display:block}.view-live{display:inline-block;margin-top:18px}.two-fields,.cards-grid{grid-template-columns:1fr}.save-bar{display:block}.save-bar button{width:100%;margin-top:14px}}
`;
