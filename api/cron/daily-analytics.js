const base=()=> (process.env.SUPABASE_URL||"").replace(/\/$/,"");
const key=()=>process.env.SUPABASE_SECRET_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY||"";
function reply(res,status,data){res.statusCode=status;res.setHeader("Content-Type","application/json; charset=utf-8");res.setHeader("Cache-Control","no-store");res.end(JSON.stringify(data));}
module.exports=async function handler(req,res){
 if(req.method!=="GET"){res.setHeader("Allow","GET");return reply(res,405,{error:"Method not allowed"});}
 const secret=process.env.CRON_SECRET||"",auth=String(req.headers.authorization||"");
 if(secret.length<16||auth!=="Bearer "+secret)return reply(res,401,{error:"Unauthorized"});
 try{
  const date=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Karachi",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(Date.now()-86400000));
  const r=await fetch(base()+"/rest/v1/rpc/refresh_daily_store_summary",{method:"POST",headers:{apikey:key(),Authorization:"Bearer "+key(),"Content-Type":"application/json"},body:JSON.stringify({target_date:date})});
  const body=await r.text();if(!r.ok)throw new Error("Daily summary RPC failed: "+body.slice(0,200));
  return reply(res,200,{ok:true,date,summary:body?JSON.parse(body):null});
 }catch(e){console.error("Daily analytics summary:",e.message);return reply(res,503,{error:"Daily summary could not be generated."});}
};
