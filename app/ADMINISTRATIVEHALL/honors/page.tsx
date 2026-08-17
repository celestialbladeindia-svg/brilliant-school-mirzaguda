import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import { SESSION_COOKIE, verifySession } from "../../../lib/auth";
import { getHonors } from "../../../lib/honors";

const REPO = "celestialbladeindia-svg/brilliant-school-mirzaguda";
const DATA_PATH = "data/honors.json";
const QUALIFYING = [
  ["Best Student Overall", "overall"],
  ["Best Student — Academics", "academics"],
  ["Best Student — Sports", "sports"],
  ["Best Student — Cultural & Activities", "cultural"],
  ["Best Captain", "captain"],
  ["Special Recognition", "special"],
] as const;

async function saveHonors(formData: FormData) {
  "use server";
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session || (!session.permissions.includes("honors:write") && session.role !== "superuser")) {
    redirect("/ADMINISTRATIVEHALL?error=forbidden");
  }

  const token = process.env.GITHUB_TOKEN || process.env.GITHUB_CONTENT_TOKEN;
  if (!token) redirect("/ADMINISTRATIVEHALL/honors?error=token");

  const value = (name: string, max = 240) => String(formData.get(name) || "").trim().slice(0, max);
  const currentResponse = await fetch(`https://api.github.com/repos/${REPO}/contents/${DATA_PATH}?ref=main`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "User-Agent": "Brilliant-School-Administrative-Hall" },
    cache: "no-store",
  });
  if (!currentResponse.ok) redirect("/ADMINISTRATIVEHALL/honors?error=read");
  const current = await currentResponse.json();
  const old = getHonors();

  const json = {
    highestHonor: { winner: value("highestWinner"), image: value("highestImage"), className: value("highestClass", 40), rollNumber: value("highestRoll", 40) },
    qualifyingHonors: QUALIFYING.map(([title, key]) => ({ title, winner: value(`${key}Winner`), image: value(`${key}Image`), className: value(`${key}Class`, 40), rollNumber: value(`${key}Roll`, 40) })),
    bestHouse: { winner: value("houseWinner", 80), image: value("houseImage") },
    captainRoles: old.captainRoles.map((role, i) => ({ id: role.id, title: value(`role${i}Title`, 100) || role.title, name: value(`role${i}Name`, 100), image: value(`role${i}Image`) })),
    houses: old.houses.map((house, i) => ({ id: house.id, name: value(`house${i}Name`, 80) || house.name, captain: { name: value(`house${i}Captain`, 100), image: value(`house${i}CaptainImage`) }, viceCaptain: { name: value(`house${i}Vice`, 100), image: value(`house${i}ViceImage`) } })),
  };

  if (json.highestHonor.winner && !json.highestHonor.className) redirect("/ADMINISTRATIVEHALL/honors?error=validation");
  const encoded = Buffer.from(JSON.stringify(json, null, 2) + "\n", "utf8").toString("base64");
  const putResponse = await fetch(`https://api.github.com/repos/${REPO}/contents/${DATA_PATH}`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "Content-Type": "application/json", "User-Agent": "Brilliant-School-Administrative-Hall" },
    body: JSON.stringify({ message: "Update leadership and honors from Administrative Hall", content: encoded, sha: current.sha, branch: "main" }),
  });
  if (!putResponse.ok) redirect("/ADMINISTRATIVEHALL/honors?error=write");
  revalidatePath("/honors");
  revalidatePath("/ADMINISTRATIVEHALL/honors");
  redirect("/ADMINISTRATIVEHALL/honors?saved=1");
}

function Field({ label, name, value, placeholder = "Not published" }: { label: string; name: string; value?: string; placeholder?: string }) {
  return <label className="field"><span>{label}</span><input name={name} defaultValue={value || ""} placeholder={placeholder} autoComplete="off" /></label>;
}

function StudentFields({ prefix, person }: { prefix: string; person: { winner?: string; image?: string; className?: string; rollNumber?: string } }) {
  return <><Field label="Winner name" name={`${prefix}Winner`} value={person.winner} placeholder="Enter recipient name"/><div className="student-meta-fields"><Field label="Class" name={`${prefix}Class`} value={person.className} placeholder="e.g. 10-A"/><Field label="Roll number" name={`${prefix}Roll`} value={person.rollNumber} placeholder="e.g. 17"/></div><Field label="Student photo path" name={`${prefix}Image`} value={person.image} placeholder="/honors/student.jpg"/></>;
}

export default async function AdministrativeHonors({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/ADMINISTRATIVEHALL");
  const canWrite = session.role === "superuser" || session.permissions.includes("honors:write");
  if (!canWrite) redirect("/ADMINISTRATIVEHALL?error=forbidden");
  const data = getHonors();
  const item = (title: string) => data.qualifyingHonors.find((x) => x.title === title) || {};
  const qs = await searchParams;
  const messages: Record<string, { type: string; text: string }> = {
    token: { type: "error", text: "Publishing is not configured. Add GITHUB_TOKEN (or GITHUB_CONTENT_TOKEN) to the Vercel Production environment, then redeploy." },
    read: { type: "error", text: "The Honors data could not be read from the publishing repository." },
    write: { type: "error", text: "The repository rejected the update. Check that the publishing token can write to data/honors.json on main." },
    validation: { type: "error", text: "Highest Honor needs a class before it can be published." },
    forbidden: { type: "error", text: "Your administrator account does not have Honors publishing permission." },
  };
  const notice = qs.error ? messages[qs.error] : null;
  return <main className="honors-admin"><div className="honors-admin-shell">
    <header className="ha-header"><div><Link href="/ADMINISTRATIVEHALL" className="ha-back">← Administrative Hall</Link><span>CONTENT MANAGEMENT / HONORS & LEADERSHIP</span><h1>Honors & <em>Leadership.</em></h1><p>Manage award recipients, class, roll number, portraits, captaincies, role names and house leadership from one place.</p></div><Link href="/honors" target="_blank" className="view-live">View live page ↗</Link></header>
    {qs.saved && <div className="notice success">✓ Published successfully. The public Honors page now uses the saved data.</div>}
    {notice && <div className={`notice ${notice.type}`}>{notice.text}</div>}
    <form action={saveHonors}>
      <section className="ha-section featured"><div className="ha-section-title"><span>01</span><div><small>TOP RECOGNITION · IRL SCHOOL RESULT</small><h2>Highest Honor</h2></div></div><p className="section-note featured-note">Enter the winner selected through the school's physical vote. This website records and publishes the final result; it does not conduct the election.</p><StudentFields prefix="highest" person={data.highestHonor}/></section>
      <section className="ha-section"><div className="ha-section-title"><span>02</span><div><small>QUALIFYING AWARDS</small><h2>Six individual honors</h2></div></div><div className="cards-grid">{QUALIFYING.map(([title,key], i) => { const x=item(title); return <article className="award-editor" key={key}><div className="award-index">0{i + 2}</div><h3>{title}</h3><StudentFields prefix={key} person={x}/></article>})}</div></section>
      <section className="ha-section"><div className="ha-section-title"><span>03</span><div><small>HOUSE RECOGNITION</small><h2>Best House</h2></div></div><div className="two-fields"><Field label="Winning House" name="houseWinner" value={data.bestHouse.winner}/><Field label="House image path" name="houseImage" value={data.bestHouse.image}/></div></section>
      <section className="ha-section leadership-admin"><div className="ha-section-title"><span>04</span><div><small>CORE CAPTAINCIES</small><h2>Captaincy roster</h2></div></div><p className="section-note">Each position has one current holder. Rename the position itself whenever the school structure changes.</p><div className="cards-grid">{data.captainRoles.map((role, i) => <article className="award-editor" key={role.id}><div className="award-index">C{i + 1}</div><h3>{role.title}</h3><Field label="Position name" name={`role${i}Title`} value={role.title}/><Field label="Current holder" name={`role${i}Name`} value={role.name}/><Field label="Student photo path" name={`role${i}Image`} value={role.image}/></article>)}</div></section>
      <section className="ha-section"><div className="ha-section-title"><span>05</span><div><small>HOUSE LEADERSHIP</small><h2>House captains & vice-captains</h2></div></div><p className="section-note">House names are editable too. Each house has one Captain and one Vice-Captain.</p><div className="cards-grid">{data.houses.map((house, i) => <article className="award-editor house-editor" key={house.id}><div className="award-index">H{i + 1}</div><h3>{house.name}</h3><Field label="House name" name={`house${i}Name`} value={house.name}/><div className="mini-divider">CAPTAIN</div><Field label="Captain name" name={`house${i}Captain`} value={house.captain.name}/><Field label="Captain photo path" name={`house${i}CaptainImage`} value={house.captain.image}/><div className="mini-divider">VICE-CAPTAIN</div><Field label="Vice-Captain name" name={`house${i}Vice`} value={house.viceCaptain.name}/><Field label="Vice-Captain photo path" name={`house${i}ViceImage`} value={house.viceCaptain.image}/></article>)}</div></section>
      <div className="save-bar"><div><b>Ready to publish?</b><span>Securely commits the Honors data to the school's publishing repository, then refreshes the public page.</span></div><button type="submit">Save & Publish <b>→</b></button></div>
    </form>
  </div><style>{styles}</style></main>;
}

const styles = `@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap');*{box-sizing:border-box}.honors-admin{min-height:100vh;background:radial-gradient(circle at 90% 0%,rgba(22,114,201,.08),transparent 30%),#f4f7f6;color:#102039;font-family:'DM Sans',sans-serif}.honors-admin-shell{width:min(1120px,calc(100% - 34px));margin:auto;padding:42px 0 90px}.ha-header{display:flex;justify-content:space-between;align-items:end;gap:30px;margin-bottom:32px}.ha-header>div{max-width:760px}.ha-back{display:block;color:#0d67b6;font-weight:800;font-size:12px;margin-bottom:42px}.ha-header>div>span{font-size:9px;letter-spacing:.18em;font-weight:800;color:#b0831d}.ha-header h1{font:800 clamp(40px,6vw,66px)/.95 Manrope;letter-spacing:-.06em;margin:11px 0}.ha-header h1 em{color:#0d67b6;font-style:normal}.ha-header p{color:#66758b;line-height:1.7;margin:0;max-width:650px}.view-live{border:1px solid #d5dfe7;background:#fff;border-radius:999px;padding:12px 16px;font:800 11px Manrope;color:#0d67b6;white-space:nowrap;transition:transform .25s ease,box-shadow .25s ease}.view-live:hover{transform:translateY(-2px);box-shadow:0 10px 25px rgba(7,26,53,.1)}.notice{padding:14px 16px;border-radius:13px;margin-bottom:14px;font-size:12px;font-weight:650;border:1px solid transparent}.notice.success{background:#e9f8ee;color:#20663b;border-color:#c6ead1}.notice.error{background:#fff0f0;color:#9d3434;border-color:#ffd1d1}.ha-section{background:rgba(255,255,255,.96);border:1px solid #dfe6eb;border-radius:20px;padding:27px;margin:14px 0;box-shadow:0 10px 35px rgba(7,26,53,.035)}.ha-section.featured{background:linear-gradient(120deg,#071b35,#0d4f91);color:#fff;border-color:transparent;box-shadow:0 22px 55px rgba(7,26,53,.18)}.ha-section-title{display:flex;gap:14px;align-items:center;margin-bottom:24px}.ha-section-title>span{font:800 10px Manrope;color:#c3942b}.ha-section-title small{display:block;font-size:8px;letter-spacing:.16em;color:#8392a2;font-weight:800}.featured .ha-section-title small{color:#a9c1d8}.ha-section-title h2{font:800 24px Manrope;margin:5px 0 0;letter-spacing:-.03em}.section-note{color:#66758b;font-size:12px;line-height:1.6;margin:-8px 0 22px}.featured-note{color:#c3d7ea}.two-fields{display:grid;grid-template-columns:1fr 1fr;gap:15px}.cards-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}.award-editor{border:1px solid #e2e8ed;border-radius:15px;padding:19px;position:relative;transition:transform .3s ease,box-shadow .3s ease,border-color .3s ease}.award-editor:hover{transform:translateY(-3px);box-shadow:0 14px 30px rgba(7,26,53,.07);border-color:#c8d9e7}.award-index{position:absolute;right:17px;top:18px;color:#c4ced8;font:800 9px Manrope}.award-editor h3{font:800 16px Manrope;margin:0 35px 15px 0}.field{display:block;margin:11px 0}.field span{display:block;font-size:8px;text-transform:uppercase;letter-spacing:.14em;color:#728196;font-weight:800;margin-bottom:6px}.field input{width:100%;padding:12px;border:1px solid #d7e0e7;border-radius:9px;background:#fbfcfd;color:#102039;font:500 12px 'DM Sans';outline:none;transition:border-color .2s ease,box-shadow .2s ease,transform .2s ease}.field input:focus{border-color:#1672c9;box-shadow:0 0 0 3px rgba(22,114,201,.09);transform:translateY(-1px)}.student-meta-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px}.featured .field span{color:#a9c1d8}.featured .field input{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.18);color:#fff}.featured .field input::placeholder{color:#abc0d5}.mini-divider{margin:18px 0 6px;padding-top:12px;border-top:1px solid #e5ebef;color:#b0831d;font:800 8px Manrope;letter-spacing:.16em}.save-bar{position:sticky;bottom:18px;background:rgba(7,26,53,.96);backdrop-filter:blur(16px);color:#fff;border-radius:17px;padding:16px 18px;display:flex;justify-content:space-between;align-items:center;gap:20px;box-shadow:0 20px 50px rgba(7,26,53,.2);margin-top:20px;border:1px solid rgba(255,255,255,.08)}.save-bar b{font:800 13px Manrope}.save-bar span{display:block;color:#a9bbcd;font-size:10px;line-height:1.5;margin-top:4px;max-width:640px}.save-bar button{border:0;background:#f2bd3f;color:#071a35;border-radius:10px;padding:13px 18px;font:800 11px Manrope;cursor:pointer;white-space:nowrap;transition:transform .25s ease,box-shadow .25s ease}.save-bar button:hover{transform:translateY(-2px);box-shadow:0 10px 25px rgba(242,189,63,.22)}.save-bar button:active{transform:translateY(0)}@media(max-width:700px){.ha-header{display:block}.view-live{display:inline-block;margin-top:18px}.two-fields,.cards-grid,.student-meta-fields{grid-template-columns:1fr}.save-bar{display:block;bottom:10px}.save-bar button{width:100%;margin-top:14px}.ha-section{padding:21px}.honors-admin-shell{width:min(100% - 20px,1120px);padding-top:24px}.ha-back{margin-bottom:28px}}`;
