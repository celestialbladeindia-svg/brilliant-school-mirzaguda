import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { SESSION_COOKIE, verifySession } from "../../../lib/auth";
import { getHonors } from "../../../lib/honors";

const REPO = process.env.GITHUB_REPO || "celestialbladeindia-svg/brilliant-school-mirzaguda";
const DATA_PATH = "data/honors.json";

async function saveHonors(formData: FormData) {
  "use server";
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/admin");
  const token = process.env.GITHUB_TOKEN;
  if (!token) redirect("/admin/honors?error=github");

  const getResponse = await fetch(`https://api.github.com/repos/${REPO}/contents/${DATA_PATH}`, { headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" }, cache: "no-store" });
  if (!getResponse.ok) redirect("/admin/honors?error=read");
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
    body: JSON.stringify({ message: "Update honors content", content: encoded, sha: current.sha, branch: "main" })
  });
  if (!putResponse.ok) redirect("/admin/honors?error=write");
  revalidatePath("/honors");
  redirect("/admin/honors?saved=1");
}

function Field({ label, name, value }: { label: string; name: string; value?: string }) {
  return <label className="honor-admin-field"><span>{label}</span><input name={name} defaultValue={value || ""} placeholder="Not set" /></label>;
}

export default async function AdminHonors({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/admin");
  const data = getHonors();
  const item = (title: string) => data.qualifyingHonors.find((x) => x.title === title) || {};
  const qs = await searchParams;

  return <main className="admin-honors-page">
    <div className="admin-honors-shell">
      <header><a href="/admin">← Administrator dashboard</a><div><span>HONORS MANAGEMENT</span><h1>Honors & leadership.</h1><p>Update names and student photo paths shown on the public Honors page.</p></div></header>
      {qs.saved && <div className="admin-honors-success">Saved. GitHub has the updated honors data; Vercel will deploy the change.</div>}
      {qs.error && <div className="admin-honors-error">Could not save. Make sure <code>GITHUB_TOKEN</code> is configured in Vercel.</div>}
      <form action={saveHonors}>
        <section><div className="admin-honors-section-title"><span>01</span><h2>Highest Honor</h2></div><div className="admin-honors-grid"><Field label="Winner" name="highestWinner" value={data.highestHonor.winner}/><Field label="Photo path" name="highestImage" value={data.highestHonor.image}/></div></section>
        <section><div className="admin-honors-section-title"><span>02</span><h2>Six qualifying honors</h2></div><div className="admin-honors-grid">{[["Best Student Overall","overall"],["Best Student — Academics","academics"],["Best Student — Sports","sports"],["Best Student — Cultural & Activities","cultural"],["Best Captain","captain"],["Special Recognition","special"]].map(([title,key]) => { const x=item(title); return <div className="admin-honors-card" key={key}><b>{title}</b><Field label="Winner" name={`${key}Winner`} value={x.winner}/><Field label="Photo path" name={`${key}Image`} value={x.image}/></div>})}</div></section>
        <section><div className="admin-honors-section-title"><span>03</span><h2>Best House</h2></div><div className="admin-honors-grid"><Field label="Winning House" name="houseWinner" value={data.bestHouse.winner}/><Field label="House image path" name="houseImage" value={data.bestHouse.image}/></div></section>
        <section><div className="admin-honors-section-title"><span>04</span><h2>Current captains</h2></div><div className="admin-honors-grid">{data.captains.map((captain, i) => <div className="admin-honors-card" key={captain.role}><b>{captain.role}</b><Field label="Current holder" name={`captain${i}Name`} value={captain.name}/><Field label="Photo path" name={`captain${i}Image`} value={captain.image}/></div>)}</div></section>
        <button className="admin-honors-save" type="submit">Save Honors <span>→</span></button>
      </form>
    </div>
    <style>{`body{background:#f7f8f4}.admin-honors-page{min-height:100vh;color:#102039;font-family:DM Sans,sans-serif}.admin-honors-shell{width:min(1100px,calc(100% - 32px));margin:auto;padding:42px 0 80px}.admin-honors-shell header>a{color:#0d4f91;font-weight:800;font-size:13px}.admin-honors-shell header>div{margin:55px 0 35px}.admin-honors-shell header span,.admin-honors-section-title span{font-size:10px;letter-spacing:.18em;font-weight:800;color:#d09d21}.admin-honors-shell h1{font:800 52px/1 Manrope;margin:10px 0;letter-spacing:-.055em}.admin-honors-shell header p{color:#66758b}.admin-honors-shell section{background:white;border:1px solid #dfe5eb;border-radius:18px;padding:28px;margin:14px 0}.admin-honors-section-title{display:flex;align-items:center;gap:12px;margin-bottom:22px}.admin-honors-section-title h2{font:800 24px Manrope;margin:0}.admin-honors-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}.admin-honors-card{border:1px solid #e4e9ee;border-radius:14px;padding:17px}.admin-honors-card>b{font:800 15px Manrope;display:block;margin-bottom:15px}.honor-admin-field{display:block;margin:10px 0}.honor-admin-field span{display:block;font-size:9px;text-transform:uppercase;letter-spacing:.13em;color:#66758b;font-weight:800;margin-bottom:6px}.honor-admin-field input{width:100%;padding:12px 13px;border:1px solid #d6dee6;border-radius:10px;background:#fbfcfd;color:#102039;font:500 13px DM Sans;outline:none}.honor-admin-field input:focus{border-color:#1672c9;box-shadow:0 0 0 3px rgba(22,114,201,.1)}.admin-honors-save{border:0;background:#071a35;color:#fff;border-radius:999px;padding:15px 24px;font:800 14px Manrope;cursor:pointer;margin-top:15px}.admin-honors-success,.admin-honors-error{padding:13px 16px;border-radius:12px;margin-bottom:14px;font-size:13px}.admin-honors-success{background:#e8f6ec;color:#1d6b37}.admin-honors-error{background:#fff0f0;color:#a33}.admin-honors-save span{margin-left:10px}@media(max-width:650px){.admin-honors-grid{grid-template-columns:1fr}.admin-honors-shell h1{font-size:40px}}`}</style>
  </main>;
}
