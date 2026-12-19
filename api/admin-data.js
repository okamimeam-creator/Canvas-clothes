const crypto=require("crypto");
const base=()=> (process.env.SUPABASE_URL||"").replace(/\/$/,"");
const key=()=>process.env.SUPABASE_SECRET_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY||"";
function reply(res,status,data){res.statusCode=status;res.setHeader("Content-Type","application/json; charset=utf-8");res.setHeader("Cache-Control","no-store");res.end(JSON.stringify(data));}
function admin(req){const secret=process.env.ADMIN_SESSION_SECRET||"",p=String(req.headers.authorization||"").replace(/^Bearer\s+/i,"").split(".");if(secret.length<32||p.length!==2)return false;const sig=crypto.createHmac("sha256",secret).update(p[0]).digest("base64").replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_");const a=Buffer.from(p[1]),b=Buffer.from(sig);if(a.length!==b.length||!crypto.timingSafeEqual(a,b))return false;try{const x=JSON.parse(Buffer.from(p[0],"base64url").toString());return x.role==="admin"&&x.sub===String(process.env.ADMIN_EMAIL||"").toLowerCase()&&x.exp>=Math.floor(Date.now()/1000);}catch{return false;}}
async function db(path,options={}){const r=await fetch(base()+"/rest/v1/"+path,{...options,headers:{apikey:key(),Authorization:"Bearer "+key(),"Content-Type":"application/json",...(options.headers||{})}});const t=await r.text();let d=null;try{d=t?JSON.parse(t):null;}catch{}if(!r.ok){const e=new Error(d?.message||"Database request failed");e.status=r.status;throw e;}return d;}
async function signed(path){const r=await fetch(base()+"/storage/v1/object/sign/order-reference-uploads/"+path,{method:"POST",headers:{apikey:key(),Authorization:"Bearer "+key(),"Content-Type":"application/json"},body:JSON.stringify({expiresIn:3600})});const d=await r.json();if(!r.ok)throw new Error("Could not sign reference image");const url=d.signedURL||d.signedUrl||"";if(url.startsWith("http"))return url;return base()+(url.startsWith("/storage/v1/")?url:"/storage/v1"+(url.startsWith("/")?url:"/"+url));}
module.exports=async function handler(req,res){
 if(req.method!=="GET"){res.setHeader("Allow","GET");return reply(res,405,{error:"Method not allowed"});}
 if(!admin(req))return reply(res,401,{error:"Admin session expired. Please sign in again."});
 try{
  const [inquiries,profiles,notifications]=await Promise.all([
   db("inquiries?select=*&order=created_at.desc&limit=100"),
   db("profiles?select=auth_user_id,email,full_name,phone,city,country,area_locality,created_at&order=created_at.desc&limit=100"),
   db("notifications?select=id,inquiry_id,order_id,channel,recipient,template_key,status,attempts,next_attempt_at,sent_at,error_message,created_at&order=created_at.desc&limit=100")
  ]);
  const hydrated=await Promise.all((inquiries||[]).map(async row=>({...row,reference_images:await Promise.all((Array.isArray(row.reference_images)?row.reference_images:[]).map(async file=>({...file,signed_url:file.path?await signed(file.path):null}))) })));
  return reply(res,200,{ok:true,inquiries:hydrated,profiles:profiles||[],notifications:notifications||[]});
 }catch(e){console.error("Admin data API:",e.message);return reply(res,503,{error:"Admin records could not be loaded."});}
};
