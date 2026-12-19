const OWNER="okamimeam@gmail.com";
const base=()=> (process.env.SUPABASE_URL||"").replace(/\/$/,"");
const key=()=>process.env.SUPABASE_SECRET_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY||"";
const clean=(v,n=250)=>String(v??"").replace(/[<>\u0000-\u001f\u007f]/g," ").trim().slice(0,n);
function reply(res,status,data){res.statusCode=status;res.setHeader("Content-Type","application/json; charset=utf-8");res.setHeader("Cache-Control","no-store");res.end(JSON.stringify(data));}
async function db(path,options={}){const r=await fetch(base()+"/rest/v1/"+path,{...options,headers:{apikey:key(),Authorization:"Bearer "+key(),"Content-Type":"application/json",...(options.headers||{})}});const t=await r.text();let d=null;try{d=t?JSON.parse(t):null;}catch{}if(!r.ok){const e=new Error(d?.message||"Database request failed");e.status=r.status;throw e;}return d;}
async function gmailToken(){const f=new URLSearchParams({client_id:process.env.GMAIL_CLIENT_ID||"",client_secret:process.env.GMAIL_CLIENT_SECRET||"",refresh_token:process.env.GMAIL_REFRESH_TOKEN||"",grant_type:"refresh_token"});const r=await fetch("https://oauth2.googleapis.com/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:f});const d=await r.json();if(!r.ok||!d.access_token)throw new Error("Gmail OAuth refresh failed");return d.access_token;}
function b64(s){return Buffer.from(s,"utf8").toString("base64").replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"");}
async function sendMail(to,subject,body){const token=await gmailToken(),from=process.env.GMAIL_SENDER_EMAIL||OWNER;const raw=["From: Canvas & Clothes <"+from+">","To: "+to,"Subject: "+subject,"MIME-Version: 1.0","Content-Type: text/plain; charset=UTF-8","",""+body].join("\r\n");const r=await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send",{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify({raw:b64(raw)})});const d=await r.json();if(!r.ok)throw new Error("Gmail send failed");return d;}
async function sendWhatsApp(notification,inquiry){const phone=String(notification.recipient||"").replace(/\D/g,"");const id=process.env.WHATSAPP_PHONE_NUMBER_ID||"",token=process.env.WHATSAPP_ACCESS_TOKEN||"",template=process.env.OWNER_WHATSAPP_TEMPLATE_NAME||notification.template_key||"";if(!phone||!id||!token||!template)throw new Error("WhatsApp credentials or template are not configured");const version=process.env.META_GRAPH_API_VERSION||"v22.0";const r=await fetch("https://graph.facebook.com/"+version+"/"+id+"/messages",{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify({messaging_product:"whatsapp",to:phone,type:"template",template:{name:template,language:{code:process.env.WHATSAPP_TEMPLATE_LANGUAGE||"en"},components:[{type:"body",parameters:[{type:"text",text:clean(inquiry.customer_name,60)},{type:"text",text:clean(inquiry.inquiry_number,50)},{type:"text",text:clean(inquiry.garment,60)},{type:"text",text:clean(inquiry.theme,80)}]}]}})});const d=await r.json();if(!r.ok)throw new Error("WhatsApp Cloud API send failed");return d;}
async function deliver(n){
 const inquiry=n.inquiry_id?(await db("inquiries?id=eq."+encodeURIComponent(n.inquiry_id)+"&select=*&limit=1"))?.[0]:null;
 const order=n.order_id?(await db("orders?id=eq."+encodeURIComponent(n.order_id)+"&select=*,order_items(*)&limit=1"))?.[0]:null;
 const record=inquiry||order;
 if(!record)throw new Error("Linked inquiry or order record is missing");
 const number=inquiry?.inquiry_number||order?.order_number||"";
 const garment=inquiry?.garment||(order?.order_items||[]).map(x=>x.garment||x.product_title).join(", ");
 const theme=inquiry?.theme||(order?.order_items||[]).map(x=>x.customization?.theme||"Cart order").join(", ");
 if(n.channel==="gmail"){
  if(!n.recipient)throw new Error("Notification recipient is missing");
  const summary=[
   "Canvas & Clothes — "+(inquiry?"Inquiry ":"Order ")+number,
   "Customer: "+record.customer_name,
   "Email: "+record.customer_email,
   "Phone: "+record.customer_phone,
   "City: "+record.city,
   "Garment: "+garment,
   "Theme: "+theme,
   "Details: "+(inquiry?.design_brief||record.customer_notes||"")
  ].join("\n");
  if(n.template_key==="customer_inquiry_confirmation"){
   return sendMail(n.recipient,"We received your Canvas & Clothes inquiry "+number,"Hi "+record.customer_name+",\n\nThank you for contacting Canvas & Clothes. We received your inquiry "+number+". Our Lahore studio will review your request and confirm pricing and timeline.\n\n"+summary+"\n\nCanvas & Clothes — Wear Your Imagination.");
  }
  if(n.template_key==="customer_order_confirmation"){
   return sendMail(n.recipient,"Your Canvas & Clothes order "+number+" is recorded","Hi "+record.customer_name+",\n\nYour Cash on Delivery order has been saved. Tracking code: "+record.tracking_code+". Total: "+record.total_pkr+" PKR.\n\n"+summary+"\n\nThank you, Canvas & Clothes.");
  }
  return sendMail(n.recipient,(inquiry?"New inquiry ":"New order ")+number,summary);
 }
 if(n.channel==="whatsapp"){
  const messageRecord={customer_name:record.customer_name,inquiry_number:number,garment,theme};
  return sendWhatsApp(n,messageRecord);
 }
 throw new Error("Unsupported notification channel");
}
module.exports=async function handler(req,res){
 if(req.method!=="POST"&&req.method!=="GET"){res.setHeader("Allow","GET, POST");return reply(res,405,{error:"Method not allowed"});}
 const secret=process.env.CRON_SECRET||"",auth=String(req.headers.authorization||"").replace(/^Bearer\s+/i,""),header=String(req.headers["x-cron-secret"]||"");
 if(!secret||!(auth===secret||header===secret))return reply(res,401,{error:"Unauthorized cron request"});
 try{
  const claimed=await db("rpc/claim_due_notifications",{method:"POST",body:JSON.stringify({p_limit:20})});
  const results=[];
  for(const n of claimed||[]){
   try{
    const sent=await deliver(n);
    await db("notifications?id=eq."+encodeURIComponent(n.id),{method:"PATCH",body:JSON.stringify({status:"sent",provider_message_id:sent?.id||sent?.messages?.[0]?.id||null,attempts:Number(n.attempts||0)+1,sent_at:new Date().toISOString(),next_attempt_at:null,locked_until:null,error_message:null})});
    results.push({id:n.id,status:"sent"});
   }catch(e){
    const attempts=Number(n.attempts||0)+1,delay=Math.min(24,Math.pow(2,Math.max(1,attempts)))*60*60*1000;
    await db("notifications?id=eq."+encodeURIComponent(n.id),{method:"PATCH",body:JSON.stringify({status:"failed",attempts,error_message:clean(e.message),next_attempt_at:attempts>=5?null:new Date(Date.now()+delay).toISOString(),locked_until:null})});
    results.push({id:n.id,status:"failed",attempts});
   }
  }
  return reply(res,200,{ok:true,processed:results.length,results});
 }catch(e){console.error("Notification retry:",e.message);return reply(res,503,{error:"Notification retry job failed"});}
};
