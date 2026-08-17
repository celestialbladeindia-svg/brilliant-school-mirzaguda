import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import { SESSION_COOKIE, verifySession, passwordHashForStorage } from "../../../lib/auth";

type Admin = { id: string; username: string; passwordHash: string; role: "admin" | "superuser"; enabled: boolean; permissions: string[] };

async function load() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GitHub publishing connection is not configured");
  const r = await fetch("https://api.github.com/repos/celestialbladeindia-svg/brilliant-school-mirzaguda/contents/data/admins.json", { headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" }, cache: "no-store" });
  if (!r.ok) throw new Error("Could not read administrator registry");
  const current = await r.json();
  return { current, data: JSON.parse(Buffer.from(current.content, "base64").toString("utf8")) as { admins: Admin[] } };
}
async function save(data: { admins: Admin[] }, current: { sha: string }) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GitHub publishing connection is not configured");
  const encoded = Buffer.from(JSON.stringify(data, null, 2) + "\n", "utf8").toString("base64");
  const r = await fetch("https://api.github.com/repos/celestialbladeindia-svg/brilliant-school-mirzaguda/contents/data/admins.json", { method: "PUT", headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "Content-Type": "application/json" }, body: JSON.stringify({ message: "Update Administrative Hall administrator registry", content: encoded, sha: current.sha, branch: "main" }) });
  if (!r.ok) throw new Error("Could not save administrator registry");
}
async function addAdmin(formData: FormData) {
  "use server";
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session || session.role !== "superuser") redirect("/ADMINISTRATIVEHALL");
  const username = String(formData.get("username") || "").trim();
  const password = String(formData.get("password") || "");
  const role = String(formData.get("role") || "admin") === "superuser" ? "superuser" : "admin";
  if (!username || username.length > 128 || password.length < 12 || password.length > 256) redirect("/ADMINISTRATIVEHALL/admins?error=validation");
  const { current, data } = await load();
  if (data.admins.some(a => a.username.toLowerCase() === username.toLowerCase())) redirect("/ADMINISTRATIVEHALL/admins?error=exists");
  data.admins.push({ id: `${username.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`, username, passwordHash: passwordHashForStorage(password), role, enabled: true, permissions: role === "superuser" ? ["all"] : ["honors", "houses", "media", "events", "content", "publish"] });
  await save(data, current);
  revalidatePath("/ADMINISTRATIVEHALL/admins");
  redirect("/ADMINISTRATIVEHALL/admins?saved=1");
}
async function toggleAdmin(formData: FormData) {
  "use server";
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session || session.role !== "superuser") redirect("/ADMINISTRATIVEHALL");
  const id = String(formData.get("id") || "");
  const { current, data } = await load();
  const target = data.admins.find(a => a.id === id);
  if (!target || target.username === session.sub) redirect("/ADMINISTRATIVEHALL/admins?error=protected");
  target.enabled = !target.enabled;
  await save(data, current);
  revalidatePath("/ADMINISTRATIVEHALL/admins");
  redirect("/ADMINISTRATIVEHALL/admins?saved=1");
}
async function deleteAdmin(formData: FormData) {
  "use server";
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session || session.role !== "superuser") redirect("/ADMINISTRATIVEHALL");
  const id = String(formData.get("id") || "");
  const { current, data } = await load();
  const target = data.admins.find(a => a.id === id);
  if (!target || target.username === session.sub) redirect("/ADMINISTRATIVEHALL/admins?error=protected");
  if (target.role === "superuser" && data.admins.filter(a => a.role === "superuser" && a.enabled).length <= 1) redirect("/ADMINISTRATIVEHALL/admins?error=lastsuper");
  data.admins = data.admins.filter(a => a.id !== id);
  await save(data, current);
  revalidatePath("/ADMINISTRATIVEHALL/admins");
  redirect("/ADMINISTRATIVEHALL/admins?saved=1");
}

export default async function AdministratorsPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session || session.role !== "superuser") redirect("/ADMINISTRATIVEHALL");
  const qs = await searchParams;
  let admins: Admin[] = [];
  try { admins = (await load()).data.admins; } catch {}
  return <main className="page"><div className="shell"><Link className="back" href="/ADMINISTRATIVEHALL">← Administrative Hall</Link><header><div><span>ACCESS CONTROL / SUPER ADMIN</span><h1>Administrators <em>Hall.</em></h1><p>Real account management for the Administrative Hall. Changes are stored in the repository registry and never depend on hidden frontend buttons.</p></div><strong>SUPER ADMIN</strong></header>{qs.saved && <div className="notice ok">Administrator registry updated.</div>}{qs.error && <div className="notice">Action blocked: {qs.error === "lastsuper" ? "the last enabled Super Admin cannot be removed." : qs.error === "protected" ? "your own account cannot be disabled or deleted here." : qs.error === "exists" ? "that username already exists." : "check the submitted account details."}</div>}<section className="panel"><div className="panel-head"><div><small>CREATE ACCOUNT</small><h2>Add an administrator</h2></div><p>Passwords use a unique random salt and scrypt. New administrators receive content-management and publishing permissions; access control remains Super Admin-only.</p></div><form action={addAdmin} className="create-form"><input name="username" placeholder="Username" required maxLength={128}/><input name="password" type="password" placeholder="Temporary password (12+ chars)" minLength={12} maxLength={256} required/><select name="role" defaultValue="admin"><option value="admin">Administrator</option><option value="superuser">Super Admin</option></select><button>Add account →</button></form></section><section className="panel"><div className="panel-head"><div><small>ACTIVE REGISTRY</small><h2>Accounts</h2></div></div><div className="accounts">{admins.map(a => <article className="account" key={a.id}><div><b>{a.username}</b><span>{a.role === "superuser" ? "SUPER ADMIN" : "ADMINISTRATOR"} · {a.enabled ? "ACTIVE" : "DISABLED"}</span><small>{a.permissions.includes("all") ? "All permissions" : a.permissions.join(" · ")}</small></div><div className="actions">{a.username !== session.sub && <><form action={toggleAdmin}><input type="hidden" name="id" value={a.id}/><button>{a.enabled ? "Disable" : "Enable"}</button></form><form action={deleteAdmin}><input type="hidden" name="id" value={a.id}/><button className="danger">Delete</button></form></>}</div></article>)}</div></section></div><style>{css}</style></main>;
}
const css=`*{box-sizing:border-box}.page{min-height:100vh;background:#f4f7f6;color:#102039;font-family:Arial,sans-serif}.shell{width:min(1080px,calc(100% - 34px));margin:auto;padding:40px 0 80px}.back{color:#0d67b6;font-size:12px;font-weight:800;text-decoration:none}.shell header{display:flex;justify-content:space-between;gap:30px;align-items:end;margin:42px 0 28px}.shell header span,.panel-head small{font-size:9px;letter-spacing:.18em;color:#b0831d;font-weight:900}.shell h1{font:800 clamp(42px,7vw,70px) Arial;letter-spacing:-.06em;margin:10px 0}.shell h1 em{font-style:normal;color:#0d67b6}.shell header p{color:#68788b;line-height:1.7;max-width:680px;margin:0}.shell header>strong{background:#071a35;color:#f2bd3f;padding:10px 13px;border-radius:999px;font-size:8px;letter-spacing:.14em;white-space:nowrap}.notice{padding:13px 15px;border-radius:11px;background:#fff0f0;color:#9d3434;font-size:12px;margin-bottom:13px}.notice.ok{background:#e8f7ed;color:#287248}.panel{background:#fff;border:1px solid #dfe6eb;border-radius:20px;padding:25px;margin:14px 0}.panel-head{display:flex;justify-content:space-between;gap:25px;align-items:end;margin-bottom:20px}.panel-head h2{font-size:24px;margin:8px 0 0}.panel-head p{max-width:380px;color:#748296;font-size:11px;line-height:1.6;margin:0}.create-form{display:grid;grid-template-columns:1.1fr 1.1fr .8fr auto;gap:10px}.create-form input,.create-form select{min-width:0;border:1px solid #d7e0e7;border-radius:10px;padding:12px;background:#fbfcfd}.create-form button,.actions button{border:0;border-radius:9px;padding:11px 14px;background:#0d67b6;color:#fff;font-weight:800;font-size:11px;cursor:pointer}.accounts{display:grid;gap:10px}.account{display:flex;justify-content:space-between;align-items:center;gap:15px;border:1px solid #e2e8ed;border-radius:13px;padding:16px}.account b{display:block;font-size:14px}.account span,.account small{display:block;color:#748296;font-size:9px;margin-top:4px}.account span{font-weight:800;letter-spacing:.08em}.actions{display:flex;gap:7px}.actions form{margin:0}.actions .danger{background:#a33f3f}@media(max-width:720px){.shell header,.panel-head{display:block}.shell header>strong{display:inline-block;margin-top:16px}.create-form{grid-template-columns:1fr}.account{align-items:flex-start;flex-direction:column}.actions{width:100%}.actions form{flex:1}.actions button{width:100%}}`;
