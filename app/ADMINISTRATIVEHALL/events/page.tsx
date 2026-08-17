import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import { SESSION_COOKIE, verifySession } from "../../../lib/auth";

const REPO = "celestialbladeindia-svg/brilliant-school-mirzaguda";
const PATH = "data/events.json";
type EventItem = { id: string; name: string; date: string; time: string; location: string; image: string; description: string; published: boolean };

function publishingToken() {
  return process.env.GITHUB_TOKEN || process.env.GITHUB_CONTENT_TOKEN || "";
}

function requirePublishingToken() {
  const token = publishingToken();
  if (!token) redirect("/ADMINISTRATIVEHALL/events?error=token");
  return token;
}

async function load() {
  const token = publishingToken();
  if (!token) return { current: null as null, events: [] as EventItem[] };
  const r = await fetch(`https://api.github.com/repos/${REPO}/contents/${PATH}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
    cache: "no-store",
  });
  if (!r.ok) throw new Error("Could not read events");
  const current = await r.json();
  const raw = JSON.parse(Buffer.from(current.content, "base64").toString("utf8"));
  return { current, events: (raw.events || []).map((e: any) => ({ ...e, published: e.published !== false })) as EventItem[] };
}

async function save(events: EventItem[], sha: string, message: string) {
  const token = requirePublishingToken();
  const content = Buffer.from(JSON.stringify({ events }, null, 2) + "\n").toString("base64");
  const r = await fetch(`https://api.github.com/repos/${REPO}/contents/${PATH}`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "Content-Type": "application/json" },
    body: JSON.stringify({ message, content, sha, branch: "main" }),
  });
  if (!r.ok) throw new Error("Could not save events");
}

async function addEvent(formData: FormData) {
  "use server";
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/ADMINISTRATIVEHALL");
  const name = String(formData.get("name") || "").trim();
  if (!name) redirect("/ADMINISTRATIVEHALL/events?error=name");
  const token = requirePublishingToken();
  const { current, events } = await load();
  if (!current) redirect("/ADMINISTRATIVEHALL/events?error=token");
  events.push({ id: `event-${Date.now()}`, name, date: String(formData.get("date") || ""), time: String(formData.get("time") || ""), location: String(formData.get("location") || ""), image: String(formData.get("image") || ""), description: String(formData.get("description") || ""), published: formData.get("published") === "on" });
  await save(events, current.sha, "Add public school event");
  revalidatePath("/ADMINISTRATIVEHALL/events"); revalidatePath("/events"); revalidatePath("/");
  redirect("/ADMINISTRATIVEHALL/events?saved=1");
}

async function deleteEvent(formData: FormData) {
  "use server";
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/ADMINISTRATIVEHALL");
  const token = requirePublishingToken();
  const id = String(formData.get("id") || "");
  const { current, events } = await load();
  if (!current) redirect("/ADMINISTRATIVEHALL/events?error=token");
  await save(events.filter((e) => e.id !== id), current.sha, "Remove public school event");
  revalidatePath("/ADMINISTRATIVEHALL/events"); revalidatePath("/events"); revalidatePath("/");
  redirect("/ADMINISTRATIVEHALL/events?saved=1");
}

async function toggleEvent(formData: FormData) {
  "use server";
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/ADMINISTRATIVEHALL");
  const token = requirePublishingToken();
  const id = String(formData.get("id") || "");
  const { current, events } = await load();
  if (!current) redirect("/ADMINISTRATIVEHALL/events?error=token");
  await save(events.map((e) => e.id === id ? { ...e, published: !e.published } : e), current.sha, "Change public event publication state");
  revalidatePath("/ADMINISTRATIVEHALL/events"); revalidatePath("/events"); revalidatePath("/");
  redirect("/ADMINISTRATIVEHALL/events?saved=1");
}

export default async function EventsManagement({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/ADMINISTRATIVEHALL");
  const qs = await searchParams;
  let events: EventItem[] = [];
  let connectionReady = Boolean(publishingToken());
  try { events = (await load()).events; } catch { connectionReady = false; }
  return <main className="page"><div className="shell"><Link className="back" href="/ADMINISTRATIVEHALL">← Administrative Hall</Link><span className="eyebrow">PUBLIC WEBSITE / EVENTS</span><h1>Events <em>control.</em></h1><p className="intro">Create, publish, unpublish and remove events visitors see on the public school website. No student database is involved.</p>{qs.saved && <div className="notice ok">Event registry updated and public routes revalidated.</div>}{qs.error === "name" && <div className="notice">Event name is required.</div>}{qs.error === "token" && <div className="notice">Publishing is not configured yet. Add <b>GITHUB_TOKEN</b> (or <b>GITHUB_CONTENT_TOKEN</b>) to the Vercel Production environment, then redeploy. The admin page itself will continue to load safely.</div>}{!connectionReady && !qs.error && <div className="notice">Publishing connection is not configured yet. Events can be viewed here, but publishing is disabled until the GitHub connection is added.</div>}<section className="panel"><div className="panel-head"><div><small>CREATE</small><h2>Add an event</h2></div><span>{events.filter((e) => e.published).length} published</span></div><form action={addEvent} className="form"><input name="name" placeholder="Event name" required/><input name="date" type="date"/><input name="time" type="time"/><input name="location" placeholder="Location"/><input name="image" placeholder="Featured image path"/><input name="description" placeholder="Short description"/><label className="check"><input type="checkbox" name="published"/> Publish immediately</label><button disabled={!connectionReady}>Add event →</button></form></section><section className="panel"><div className="panel-head"><div><small>EVENT REGISTRY</small><h2>Public events</h2></div></div>{events.length === 0 ? <div className="empty"><b>No events yet.</b><span>Create one above when the school has something to publish.</span></div> : <div className="list">{events.map((e) => <article key={e.id}><div><span className={e.published ? "live" : "draft"}>{e.published ? "PUBLISHED" : "DRAFT"}</span><b>{e.name}</b><small>{e.date || "Date TBD"}{e.time ? ` · ${e.time}` : ""}{e.location ? ` · ${e.location}` : ""}</small><p>{e.description || "No description"}</p></div><div className="actions"><form action={toggleEvent}><input type="hidden" name="id" value={e.id}/><button disabled={!connectionReady}>{e.published ? "Unpublish" : "Publish"}</button></form><form action={deleteEvent}><input type="hidden" name="id" value={e.id}/><button className="danger" disabled={!connectionReady}>Delete</button></form></div></article>)}</div>}</section></div><style>{css}</style></main>;
}

const css = `*{box-sizing:border-box}.page{min-height:100vh;background:#f4f7f6;color:#102039;font-family:Arial,sans-serif}.shell{width:min(1060px,calc(100% - 34px));margin:auto;padding:42px 0 80px}.back{color:#0d67b6;text-decoration:none;font-size:12px;font-weight:800}.eyebrow{display:block;margin-top:42px;color:#b0831d;font-size:9px;letter-spacing:.18em;font-weight:900}h1{font:800 clamp(48px,8vw,82px) Arial;letter-spacing:-.07em;margin:10px 0}h1 em{font-style:normal;color:#0d67b6}.intro{max-width:670px;color:#68788b;line-height:1.7;font-size:13px}.notice{padding:13px 15px;background:#fff0f0;color:#9d3434;border-radius:11px;font-size:12px;margin:18px 0}.notice.ok{background:#e8f7ed;color:#287248}.panel{background:#fff;border:1px solid #dfe6eb;border-radius:20px;padding:25px;margin:14px 0}.panel-head{display:flex;justify-content:space-between;gap:20px;align-items:end;margin-bottom:20px}.panel-head small{display:block;color:#b0831d;font-size:9px;letter-spacing:.17em;font-weight:900}.panel-head h2{font-size:24px;margin:7px 0 0}.panel-head>span{color:#748296;font-size:11px}.form{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.form input{border:1px solid #d7e0e7;border-radius:10px;padding:12px;background:#fbfcfd}.form .check{grid-column:1/-1;font-size:10px;color:#68788b;font-weight:800}.form .check input{width:auto;margin-right:6px}.form button{grid-column:1/-1;border:0;border-radius:10px;background:#0d67b6;color:#fff;padding:13px;font-weight:900;cursor:pointer}.form button:disabled,.actions button:disabled{opacity:.45;cursor:not-allowed}.list{display:grid;gap:10px}.list article{display:flex;justify-content:space-between;align-items:center;gap:15px;border:1px solid #e2e8ed;border-radius:13px;padding:16px}.list b,.list small,.list p{display:block}.list b{font-size:14px;margin-top:8px}.list small{color:#718095;font-size:10px;margin-top:5px}.list p{color:#8794a3;font-size:10px}.live,.draft{display:inline-block;font-size:7px;font-weight:900;letter-spacing:.14em;padding:5px 8px;border-radius:999px}.live{background:#e7f7ec;color:#287248}.draft{background:#eef1f4;color:#6e7c8c}.actions{display:flex;gap:7px}.actions button{border:0;border-radius:8px;padding:9px 11px;background:#0d67b6;color:#fff;font-weight:800;font-size:10px}.actions .danger{background:#a33f3f}.empty{border:1px dashed #d5dee5;border-radius:13px;padding:28px;text-align:center}.empty b,.empty span{display:block}.empty span{color:#7a8899;font-size:11px;margin-top:6px}@media(max-width:700px){.form{grid-template-columns:1fr}.form .check{grid-column:auto}.list article{align-items:flex-start;flex-direction:column}.actions{width:100%}.actions form{flex:1}.actions button{width:100%}.panel-head{display:block}.panel-head>span{display:block;margin-top:7px}}`;
