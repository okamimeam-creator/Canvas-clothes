const crypto=require("crypto");
const base=()=> (process.env.SUPABASE_URL||"").replace(/\/$/,"");
const key=()=>process.env.SUPABASE_SECRET_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY||"";
function reply(res,status,data){res.statusCode=status;res.setHeader("Content-Type","application/json; charset=utf-8");res.setHeader("Cache-Control","no-store");res.end(JSON.stringify(data));}
function admin(req){const secret=process.env.ADMIN_SESSION_SECRET||"",p=String(req.headers.authorization||"").replace(/^Bearer\s+/i,"").split(".");if(secret.length<32||p.length!==2)return false;const sig=crypto.createHmac("sha256",secret).update(p[0]).digest("base64").replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_");const a=Buffer.from(p[1]),b=Buffer.from(sig);if(a.length!==b.length||!crypto.timingSafeEqual(a,b))return false;try{const x=JSON.parse(Buffer.from(p[0],"base64url").toString());return x.role==="admin"&&x.sub===String(process.env.ADMIN_EMAIL||"").toLowerCase()&&x.exp>=Math.floor(Date.now()/1000);}catch{return false;}}
async function db(path){const r=await fetch(base()+"/rest/v1/"+path,{headers:{apikey:key(),Authorization:"Bearer "+key(),Accept:"application/json"}});const t=await r.text();let d=[];try{d=t?JSON.parse(t):[];}catch{}if(!r.ok)throw new Error("Analytics database query failed");return d;}
module.exports=async function handler(req,res){
 if(req.method!=="GET"){res.setHeader("Allow","GET");return reply(res,405,{error:"Method not allowed"});}
 if(!admin(req))return reply(res,401,{error:"Admin session expired. Please sign in again."});
 try{
  const today=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Karachi",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
  const refresh=await fetch(base()+"/rest/v1/rpc/refresh_daily_store_summary",{method:"POST",headers:{apikey:key(),Authorization:"Bearer "+key(),"Content-Type":"application/json"},body:JSON.stringify({target_date:today})});
  if(!refresh.ok)throw new Error("Daily summary refresh failed.");
  const since=new Date(Date.now()-30*86400000).toISOString();
  const [events,daily,orders,profiles]=await Promise.all([
   db("visitor_events?select=id,event_type,visitor_id,auth_user_id,email,page_path,referrer_host,country,region,city,device_type,order_id,order_status,created_at&created_at=gte."+encodeURIComponent(since)+"&order=created_at.desc&limit=1500"),
   db("daily_store_summaries?select=*&order=summary_date.desc&limit=30"),
   db("orders?select=id,order_number,customer_name,customer_email,customer_phone,city,status,total_pkr,created_at,tracking_code&order=created_at.desc&limit=150"),
   db("profiles?select=auth_user_id,email,full_name,phone,city,country,area_locality,created_at&order=created_at.desc&limit=500")
  ]);
  return reply(res,200,{ok:true,events:events||[],daily:daily||[],orders:orders||[],profiles:profiles||[]});
 }catch(e){console.error("Admin analytics:",e.message);return reply(res,503,{error:"Analytics could not be loaded. Apply the analytics database migration first."});}
};
