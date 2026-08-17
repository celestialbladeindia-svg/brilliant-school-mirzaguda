import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { SESSION_COOKIE, can, verifySession } from "../../../../lib/auth";

const REPO="celestialbladeindia-svg/brilliant-school-mirzaguda";
const HONOR_PATH="data/honors.json";
const parse=(x:any)=>typeof x?.content==="string"?JSON.parse(x.content):x;
async function gh(token:string){const r=await fetch(`https://api.github.com/repos/${REPO}/contents/${HONOR_PATH}`,{headers:{Authorization:`Bearer ${token}`,Accept:"application/vnd.github+json"},cache:"no-store"});if(!r.ok)throw new Error("Could not read Honors data.");return r.json();}
async function put(token:string,current:any,value:any,message:string){const content=Buffer.from(JSON.stringify({content:JSON.stringify(value,null,2)+"\n"},null,2)+"\n").toString("base64");const r=await fetch(`https://api.github.com/repos/${REPO}/contents/${HONOR_PATH}`,{method:"PUT",headers:{Authorization:`Bearer ${token}`,Accept:"application/vnd.github+json","Content-Type":"application/json"},body:JSON.stringify({message,content,sha:current.sha,branch:"main"})});if(!r.ok)throw new Error("Could not publish Honors data.");}
export async function POST(request:Request){
 const session=verifySession((await cookies()).get(SESSION_COOKIE)?.value);
 if(!can(session,"honors:write"))return NextResponse.json({error:"You do not have permission to manage Honors."},{status:403});
 const token=process.env.GITHUB_TOKEN;if(!token)return NextResponse.json({error:"Publishing connection is not configured."},{status:503});
 try{
  const body=await request.json();
  const winner=String(body.winner||"").trim();
  if(!winner)return NextResponse.json({error:"Select the Highest Honor recipient."},{status:400});
  const current=await gh(token);const state=parse(Buffer.from(current.content,"base64").toString("utf8"));
  const recipient=(state.qualifyingHonors||[]).find((x:any)=>x.winner===winner);
  if(!recipient)return NextResponse.json({error:"The recipient must be one of the six qualifying Honors."},{status:409});
  state.highestHonor={winner:recipient.winner,image:recipient.image||"",className:recipient.className||"",rollNumber:recipient.rollNumber||""};
  await put(token,current,state,"Set Highest Honor recipient from IRL school vote");
  return NextResponse.json({ok:true,winner:recipient.winner});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Operation failed."},{status:500});}
}
