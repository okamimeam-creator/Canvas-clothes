const base=()=> (process.env.SUPABASE_URL||"").replace(/\/$/,"");
const key=()=>process.env.SUPABASE_SECRET_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY||"";
const clean=(v,n=160)=>String(v??"").replace(/[<>\u0000-\u001f\u007f]/g," ").trim().slice(0,n);
function reply(res,status,data){res.statusCode=status;res.setHeader("Content-Type","application/json; charset=utf-8");res.setHeader("Cache-Control","no-store");res.end(JSON.stringify(data));}
async function user(req){
 const token=String(req.headers.authorization||"").replace(/^Bearer\s+/i,"").trim();
 if(!token)return null;
 const r=await fetch(base()+"/auth/v1/user",{headers:{apikey:process.env.SUPABASE_PUBLISHABLE_KEY||process.env.SUPABASE_ANON_KEY||"sb_publishable_D6t-hN_Wslur4r0YX5zZkw_kec092xM",Authorization:"Bearer "+token}});
 if(!r.ok)return null; const u=await r.json(); return u?.id?u:null;
}
async function db(path,options={}){
 const r=await fetch(base()+"/rest/v1/"+path,{...options,headers:{apikey:key(),Authorization:"Bearer "+key(),"Content-Type":"application/json",...(options.headers||{})}});
 const raw=await r.text();let data=null;try{data=raw?JSON.parse(raw):null;}catch{}
 if(!r.ok){const e=new Error(data?.message||"Database request failed");e.status=r.status;throw e;}return data;
}
module.exports=async function handler(req,res){
 if(!["GET","PATCH"].includes(req.method)){res.setHeader("Allow","GET, PATCH");return reply(res,405,{error:"Method not allowed."});}
 try{
  const auth=await user(req);if(!auth)return reply(res,401,{error:"Please sign in to access your profile."});
  const id=encodeURIComponent(auth.id);
  if(req.method==="GET"){
   const rows=await db("profiles?auth_user_id=eq."+id+"&select=auth_user_id,email,full_name,phone,city,country,area_locality,postal_address,profile_picture_path,created_at,updated_at&limit=1");
   return reply(res,200,{ok:true,profile:rows?.[0]||null});
  }
  const b=req.body||{},metadata=auth.user_metadata||{};
  const values={
   clerk_user_id:"supabase:"+auth.id,auth_user_id:auth.id,email:clean(auth.email,160).toLowerCase(),
   full_name:clean(b.full_name??metadata.full_name,100),phone:clean(b.phone??metadata.phone,30),
   city:clean(b.city??metadata.city,80)||"Lahore",country:clean(b.country??metadata.country,80)||"Pakistan",
   area_locality:clean(b.area_locality??metadata.area_locality,120),
   postal_address:clean(b.postal_address??metadata.postal_address,300),role:"client"
  };
  const existing=await db("profiles?auth_user_id=eq."+id+"&select=clerk_user_id&limit=1");
  const rows=existing?.[0]
   ? await db("profiles?auth_user_id=eq."+id,{method:"PATCH",headers:{Prefer:"return=representation"},body:JSON.stringify(values)})
   : await db("profiles",{method:"POST",headers:{Prefer:"return=representation"},body:JSON.stringify([values])});
  return reply(res,200,{ok:true,profile:Array.isArray(rows)?rows[0]||null:rows});
 }catch(e){console.error("Profile API:",e.message);return reply(res,e.status||503,{error:"We could not sync your profile. Please try again."});}
};
