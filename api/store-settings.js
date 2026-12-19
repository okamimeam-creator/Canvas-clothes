const crypto=require("crypto");
const base=()=> (process.env.SUPABASE_URL||"").replace(/\/$/,"");
const key=()=>process.env.SUPABASE_SECRET_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY||"";
const ALLOWED=new Set(["studio_notice","storefront_config","service_prices"]);
function reply(res,status,data){res.statusCode=status;res.setHeader("Content-Type","application/json; charset=utf-8");res.setHeader("Cache-Control","no-store");res.end(JSON.stringify(data));}
function verify(req){
 const secret=process.env.ADMIN_SESSION_SECRET||"",token=String(req.headers.authorization||"").replace(/^Bearer\s+/i,""),p=token.split(".");
 if(secret.length<32||p.length!==2)return false;
 const sig=crypto.createHmac("sha256",secret).update(p[0]).digest("base64").replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_");
 const a=Buffer.from(p[1]),b=Buffer.from(sig);if(a.length!==b.length||!crypto.timingSafeEqual(a,b))return false;
 try{const v=JSON.parse(Buffer.from(p[0],"base64url").toString());return v.role==="admin"&&v.sub===String(process.env.ADMIN_EMAIL||"").toLowerCase()&&v.exp>=Math.floor(Date.now()/1000);}catch{return false;}
}
async function db(path,options={}){const r=await fetch(base()+"/rest/v1/"+path,{...options,headers:{apikey:key(),Authorization:"Bearer "+key(),"Content-Type":"application/json",...(options.headers||{})}});const t=await r.text();let d=null;try{d=t?JSON.parse(t):null;}catch{}if(!r.ok){const e=new Error(d?.message||"Database request failed");e.status=r.status;throw e;}return d;}
module.exports=async function handler(req,res){
 try{
  if(req.method==="GET"){
   const rows=await db("store_settings?select=setting_key,setting_value,updated_at&setting_key=in.(studio_notice,storefront_config,service_prices)");
   return reply(res,200,{ok:true,settings:Object.fromEntries((rows||[]).map(x=>[x.setting_key,x.setting_value]))});
  }
  if(req.method==="PUT"){
   if(!verify(req))return reply(res,401,{error:"Admin session expired. Please sign in again."});
   const keyName=String(req.body?.key||"");if(!ALLOWED.has(keyName))return reply(res,400,{error:"Unsupported store setting."});
   let value=req.body?.value;
   if(keyName==="studio_notice"){value=String(value??"").replace(/[<>\\u0000-\\u001f\\u007f]/g," ").trim().slice(0,140);if(!value)return reply(res,400,{error:"Enter a store notice."});}
   if(keyName==="service_prices"&&(!value||typeof value!=="object"||Array.isArray(value)))return reply(res,400,{error:"Prices must be an object."});
   if(keyName==="storefront_config"&&(!value||typeof value!=="object"||Array.isArray(value)))return reply(res,400,{error:"Storefront settings must be an object."});
   const rows=await db("store_settings?on_conflict=setting_key",{method:"POST",headers:{Prefer:"resolution=merge-duplicates,return=representation"},body:JSON.stringify([{setting_key:keyName,setting_value:value,updated_at:new Date().toISOString()}])});
   return reply(res,200,{ok:true,setting:rows?.[0]||null});
  }
  res.setHeader("Allow","GET, PUT");return reply(res,405,{error:"Method not allowed."});
 }catch(e){console.error("Store settings API:",e.message);return reply(res,e.status||503,{error:"Store settings could not be saved."});}
};
