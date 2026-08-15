import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { randomBytes, createHash } from "node:crypto";
import { SESSION_COOKIE, verifySession } from "../../../../lib/auth";
import voting from "../../../../data/voting.json";
import honors from "../../../../data/honors.json";

const REPO="celestialbladeindia-svg/brilliant-school-mirzaguda";
const VOTE_PATH="data/voting.json";
const HONOR_PATH="data/honors.json";
const parse=(x:any)=>typeof x?.content==="string"?JSON.parse(x.content):x;
const hash=(x:string)=>createHash("sha256").update(x).digest("hex");
const code=()=>randomBytes(6).toString("hex").toUpperCase();
async function gh(path:string,token:string){const r=await fetch(`https://api.github.com/repos/${REPO}/contents/${path}`,{headers:{Authorization:`Bearer ${token}`,Accept:"application/vnd.github+json"},cache:"no-store"});if(!r.ok)throw new Error(`Could not read ${path}`);return r.json();}
async function put(path:string,token:string,current:any,value:any,message:string){const content=Buffer.from(JSON.stringify({content:JSON.stringify(value,null,2)+"\n"},null,2)+"\n").toString("base64");const r=await fetch(`https://api.github.com/repos/${REPO}/contents/${path}`,{method:"PUT",headers:{Authorization:`Bearer ${token}`,Accept:"application/vnd.github+json","Content-Type":"application/json"},body:JSON.stringify({message,content,sha:current.sha,branch:"main"})});if(!r.ok)throw new Error(`Could not write ${path}`);}
export async function POST(request:Request){
 const session=verifySession((await cookies()).get(SESSION_COOKIE)?.value); if(!session)return NextResponse.json({error:"Unauthorized"},{status:401});
 const token=process.env.GITHUB_TOKEN;if(!token)return NextResponse.json({error:"Publishing connection is not configured."},{status:503});
 try{const body=await request.json();const action=String(body.action||"");const current=await gh(VOTE_PATH,token);const state=parse(Buffer.from(current.content,"base64").toString("utf8"));
  if(action==="generate"){
   const grade=Number(body.grade);if(!Number.isInteger(grade)||grade<6||grade>12)return NextResponse.json({error:"Grade must be 6–12."},{status:400});
   const plain=code();state.voters=[...(state.voters||[]),{id:`v-${Date.now()}-${randomBytes(3).toString("hex")}`,grade,codeHash:hash(plain),used:false,createdAt:new Date().toISOString()}];await put(VOTE_PATH,token,current,state,"Issue Highest Honor voting credential");return NextResponse.json({code:plain,grade});
  }
  if(action==="open"){if(!(state.voters||[]).length)return NextResponse.json({error:"Issue at least one Class 6+ voting credential first."},{status:400});state.status="open";state.openedAt=new Date().toISOString();state.closedAt=null;await put(VOTE_PATH,token,current,state,"Open Highest Honor voting");return NextResponse.json({ok:true});}
  if(action==="close"){if(state.status!=="open")return NextResponse.json({error:"Voting is not open."},{status:400});state.status="closed";state.closedAt=new Date().toISOString();await put(VOTE_PATH,token,current,state,"Close Highest Honor voting");return NextResponse.json({ok:true});}
  if(action==="finalize"){
   if(state.status!=="closed")return NextResponse.json({error:"Close voting before finalizing."},{status:400});const entries=Object.entries(state.votes||{}).map(([name,count])=>({name,count:Number(count)})).sort((a,b)=>b.count-a.count);if(!entries.length)return NextResponse.json({error:"No votes were recorded."},{status:400});if(entries[1]&&entries[1].count===entries[0].count)return NextResponse.json({error:"The result is tied. Resolve the tie before finalization."},{status:409});
   const winner=entries[0].name;const honorCurrent=await gh(HONOR_PATH,token);const h=parse(Buffer.from(honorCurrent.content,"base64").toString("utf8"));const recipient=h.qualifyingHonors.find((x:any)=>x.winner===winner);if(!recipient)return NextResponse.json({error:"Winner is no longer a qualifying honor recipient."},{status:409});h.highestHonor={winner:recipient.winner,image:recipient.image||"",className:recipient.className||"",rollNumber:recipient.rollNumber||""};state.status="finalized";state.finalizedWinner=winner;await put(HONOR_PATH,token,honorCurrent,h,"Publish Highest Honor winner");await put(VOTE_PATH,token,current,state,"Finalize Highest Honor result");return NextResponse.json({ok:true,winner});
  }
  return NextResponse.json({error:"Unknown action."},{status:400});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Operation failed."},{status:500});}
}
