const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const profile = require("../api/profile");
const settings = require("../api/store-settings");
const orders = require("../api/orders");
const retry = require("../api/cron/retry-notifications");

function res() {
  return { statusCode:0, headers:{}, body:"", setHeader(k,v){this.headers[k]=v;}, end(v){this.body=v||"";}, json(){return this.body?JSON.parse(this.body):null;} };
}
function adminToken(email,secret) {
  const payload=Buffer.from(JSON.stringify({sub:email,role:"admin",exp:Math.floor(Date.now()/1000)+600})).toString("base64url");
  const sig=crypto.createHmac("sha256",secret).update(payload).digest("base64").replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_");
  return payload+"."+sig;
}
function restore(t,keys) {
  const saved=Object.fromEntries(keys.map(k=>[k,process.env[k]]));
  const old=global.fetch;
  t.after(()=>{global.fetch=old;for(const k of keys){if(saved[k]===undefined)delete process.env[k];else process.env[k]=saved[k];}});
}

test("profile API syncs only the authenticated Supabase user's profile",async t=>{
  const keys=["SUPABASE_URL","SUPABASE_SECRET_KEY"];restore(t,keys);
  process.env.SUPABASE_URL="https://project.example";process.env.SUPABASE_SECRET_KEY="server-secret";
  let stored;
  global.fetch=async (url,options)=>{
    if(String(url).includes("/auth/v1/user"))return new Response(JSON.stringify({id:"user-1",email:"client@example.com",user_metadata:{full_name:"Client",city:"Lahore"}}),{status:200});
    if(!options.method || options.method==="GET")return new Response("[]",{status:200});
    stored=JSON.parse(options.body)[0];return new Response(JSON.stringify([stored]),{status:200});
  };
  const request={method:"PATCH",headers:{authorization:"Bearer valid-user-token"}};
  const response=res();await profile(request,response);
  assert.equal(response.statusCode,200);assert.equal(stored.auth_user_id,"user-1");assert.equal(stored.role,"client");
});

test("store settings writes require a valid server-signed admin session",async t=>{
  const keys=["SUPABASE_URL","SUPABASE_SECRET_KEY","ADMIN_EMAIL","ADMIN_SESSION_SECRET"];restore(t,keys);
  process.env.SUPABASE_URL="https://project.example";process.env.SUPABASE_SECRET_KEY="server-secret";
  process.env.ADMIN_EMAIL="admin@example.com";process.env.ADMIN_SESSION_SECRET="long-enough-test-secret-value-123456";
  let saved;
  global.fetch=async (_url,options)=>{saved=JSON.parse(options.body)[0];return new Response(JSON.stringify([saved]),{status:200});};
  const request={method:"PUT",headers:{authorization:"Bearer "+adminToken(process.env.ADMIN_EMAIL,process.env.ADMIN_SESSION_SECRET)},body:{key:"studio_notice",value:"New studio hours"}};
  const response=res();await settings(request,response);
  assert.equal(response.statusCode,200);assert.equal(saved.setting_key,"studio_notice");assert.equal(saved.setting_value,"New studio hours");
});

test("notification retry endpoint rejects requests without the cron secret",async t=>{
  const keys=["CRON_SECRET"];restore(t,keys);delete process.env.CRON_SECRET;
  const response=res();await retry({method:"GET",headers:{}},response);
  assert.equal(response.statusCode,401);
});

test("checkout rejects arbitrary prices without a catalogue product id",async t=>{
  const keys=["SUPABASE_URL","SUPABASE_SECRET_KEY"];restore(t,keys);
  process.env.SUPABASE_URL="https://project.example";process.env.SUPABASE_SECRET_KEY="server-secret";
  const request={method:"POST",headers:{},body:{customerName:"Test Customer",customerEmail:"test@example.com",customerPhone:"03214149899",city:"Lahore",items:[{title:"Fake Product",quantity:1,unitPricePkr:1,customization:{}}]}};
  const response=res();await orders(request,response);
  assert.equal(response.statusCode,400);
  assert.match(response.json().error,/published catalogue product/i);
});
