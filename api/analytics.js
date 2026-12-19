const base=()=> (process.env.SUPABASE_URL||"").replace(/\/$/,"");
const key=()=>process.env.SUPABASE_SECRET_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY||"";
const publicKey=()=>process.env.SUPABASE_PUBLISHABLE_KEY||process.env.SUPABASE_ANON_KEY||"sb_publishable_D6t-hN_Wslur4r0YX5zZkw_kec092xM";
const clean=(v,n=180)=>String(v??"").replace(/[<>\u0000-\u001f\u007f]/g," ").trim().slice(0,n);
function reply(res,status,data){res.statusCode=status;res.setHeader("Content-Type","application/json; charset=utf-8");res.setHeader("Cache-Control","no-store");res.end(JSON.stringify(data));}
function allowedOrigin(req){const origin=req.headers.origin;if(!origin)return true;const host=req.headers["x-forwarded-host"]||req.headers.host;const proto=req.headers["x-forwarded-proto"]||"https";return process.env.APP_ORIGIN?origin===process.env.APP_ORIGIN:origin===proto+"://"+host||origin==="http://"+host;}
async function getUser(req){const token=String(req.headers.authorization||"").replace(/^Bearer\s+/i,"").trim();if(!token)return null;const r=await fetch(base()+"/auth/v1/user",{headers:{apikey:publicKey(),Authorization:"Bearer "+token}});if(!r.ok)return null;const u=await r.json();return u?.id?u:null;}
async function insert(row){const r=await fetch(base()+"/rest/v1/visitor_events",{method:"POST",headers:{apikey:key(),Authorization:"Bearer "+key(),"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify([row])});if(!r.ok)throw new Error("Analytics write failed");}
function header(req,name){return clean(req.headers[name]||"",80);}
module.exports=async function handler(req,res){
 if(req.method!=="POST"){res.setHeader("Allow","POST");return reply(res,405,{error:"Method not allowed"});}
 if(!allowedOrigin(req))return reply(res,403,{error:"Origin not allowed"});
 if(!base()||!key())return reply(res,503,{error:"Analytics is not configured."});
 const body=req.body&&typeof req.body==="object"?req.body:{};
 const eventType=clean(body.event_type,30);
 if(!["page_view","login"].includes(eventType))return reply(res,400,{error:"Unsupported analytics event."});
 const visitorId=clean(body.visitor_id,64);
 if(!/^[0-9a-f-]{36}$/i.test(visitorId))return reply(res,400,{error:"Invalid visitor identifier."});
 let user=null;
 if(req.headers.authorization)user=await getUser(req);
 if(eventType==="login"&&!user)return reply(res,401,{error:"A valid customer session is required."});
 const ua=String(req.headers["user-agent"]||"");
 const deviceType=/tablet|ipad/i.test(ua)?"tablet":/mobile|android|iphone/i.test(ua)?"mobile":"desktop";
 let referrerHost=null;try{referrerHost=body.referrer?new URL(String(body.referrer)).hostname.slice(0,120):null;}catch{}
 const city=header(req,"x-vercel-ip-city")||null;
 const region=header(req,"x-vercel-ip-country-region")||null;
 const country=header(req,"x-vercel-ip-country")||null;
 try{
  await insert({
   event_type:eventType,visitor_id:visitorId,
   auth_user_id:user?.id||null,email:user?.email?clean(user.email,160).toLowerCase():null,
   page_path:eventType==="page_view"?clean(body.page_path,200)||"/":null,
   referrer_host:eventType==="page_view"?referrerHost:null,
   country,region,city,device_type:deviceType
  });
  return reply(res,202,{ok:true});
 }catch(error){console.error("Analytics event:",error.message);return reply(res,503,{error:"Analytics event could not be saved."});}
};
