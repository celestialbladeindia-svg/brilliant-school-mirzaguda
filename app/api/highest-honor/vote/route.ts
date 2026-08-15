import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { getVoting } from "../../../../lib/voting";
import honors from "../../../../data/honors.json";

const REPO="celestialbladeindia-svg/brilliant-school-mirzaguda";
const PATH="data/voting.json";
const parse=(x:any)=>typeof x?.content==="string"?JSON.parse(x.content):x;
const hash=(x:string)=>createHash("sha256").update(x.trim().toUpperCase()).digest("hex");

export async function POST(request:Request){
  try {
    const body=await request.formData(); const code=String(body.get("code")||""); const nominee=String(body.get("nominee")||"");
    const token=process.env.GITHUB_TOKEN; if(!token) return NextResponse.json({error:"Voting service is not configured."},{status:503});
    const state=parse(getVoting()); const h=parse(honors); const allowed=new Set(h.qualifyingHonors.filter((x:any)=>x.winner).map((x:any)=>x.winner));
    if(state.status!=="open") return NextResponse.json({error:"Voting is not open."},{status:409});
    if(!allowed.has(nominee)) return NextResponse.json({error:"Invalid nominee."},{status:400});
    const voter=state.voters.find((v:any)=>v.codeHash===hash(code)&&!v.used&&Number(v.grade)>=6);
    if(!voter) return NextResponse.json({error:"Invalid, expired, or already-used voting code."},{status:403});
    const r=await fetch(`https://api.github.com/repos/${REPO}/contents/${PATH}`,{headers:{Authorization:`Bearer ${token}`,Accept:"application/vnd.github+json"},cache:"no-store"});
    if(!r.ok) throw new Error("Could not read voting state"); const current=await r.json(); const latest=parse(Buffer.from(current.content,"base64").toString("utf8"));
    const live=latest.voters.find((v:any)=>v.id===voter.id&&!v.used); if(!live) return NextResponse.json({error:"This ballot has already been used."},{status:409});
    live.used=true; live.usedAt=new Date().toISOString(); latest.votes={...(latest.votes||{}),[nominee]:Number(latest.votes?.[nominee]||0)+1};
    const content=Buffer.from(JSON.stringify({content:JSON.stringify(latest,null,2)+"\n"},null,2)+"\n").toString("base64");
    const put=await fetch(`https://api.github.com/repos/${REPO}/contents/${PATH}`,{method:"PUT",headers:{Authorization:`Bearer ${token}`,Accept:"application/vnd.github+json","Content-Type":"application/json"},body:JSON.stringify({message:"Cast anonymous Highest Honor ballot",content,sha:current.sha,branch:"main"})});
    if(!put.ok) throw new Error("Could not record ballot");
    return NextResponse.redirect(new URL("/highest-honor?voted=1",request.url));
  } catch(e){ return NextResponse.json({error:e instanceof Error?e.message:"Voting failed."},{status:500}); }
}
