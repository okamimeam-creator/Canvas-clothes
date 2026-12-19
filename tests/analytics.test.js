const test=require("node:test");
const assert=require("node:assert/strict");
const analytics=require("../api/analytics");
const adminAnalytics=require("../api/admin-analytics");
const daily=require("../api/cron/daily-analytics");
function response(){return{statusCode:0,headers:{},body:"",setHeader(k,v){this.headers[k]=v;},end(v){this.body=v||"";},json(){return this.body?JSON.parse(this.body):null;}};}
function restore(t,keys){const saved=Object.fromEntries(keys.map(k=>[k,process.env[k]]));const old=global.fetch;t.after(()=>{global.fetch=old;for(const k of keys){if(saved[k]===undefined)delete process.env[k];else process.env[k]=saved[k];}});}
test("anonymous analytics stores page view with coarse location and no IP field",async t=>{
 const keys=["SUPABASE_URL","SUPABASE_SECRET_KEY","APP_ORIGIN"];restore(t,keys);
 process.env.SUPABASE_URL="https://project.example";process.env.SUPABASE_SECRET_KEY="server-secret";
 let saved;global.fetch=async(_url,options)=>{saved=JSON.parse(options.body)[0];return new Response("",{status:201});};
 const req={method:"POST",headers:{origin:"https://store.example",host:"store.example","x-vercel-ip-city":"Lahore","x-vercel-ip-country":"PK","user-agent":"Mozilla/5.0"},body:{event_type:"page_view",visitor_id:"123e4567-e89b-12d3-a456-426614174000",page_path:"/collection"}};
 const res=response();await analytics(req,res);
 assert.equal(res.statusCode,202);assert.equal(saved.city,"Lahore");assert.equal(saved.country,"PK");assert.equal(saved.page_path,"/collection");assert.equal("ip_address" in saved,false);assert.equal(saved.email,null);
});
test("login analytics requires a verified customer session",async t=>{
 const keys=["SUPABASE_URL","SUPABASE_SECRET_KEY","SUPABASE_PUBLISHABLE_KEY"];restore(t,keys);
 process.env.SUPABASE_URL="https://project.example";process.env.SUPABASE_SECRET_KEY="server-secret";process.env.SUPABASE_PUBLISHABLE_KEY="public-key";
 global.fetch=async()=>new Response("{}",{status:401});
 const req={method:"POST",headers:{origin:"https://store.example",host:"store.example",authorization:"Bearer invalid"},body:{event_type:"login",visitor_id:"123e4567-e89b-12d3-a456-426614174000"}};
 const res=response();await analytics(req,res);assert.equal(res.statusCode,401);
});
test("admin analytics never returns data without a signed admin session",async t=>{
 const keys=["ADMIN_SESSION_SECRET","ADMIN_EMAIL"];restore(t,keys);
 process.env.ADMIN_SESSION_SECRET="long-test-secret-value-that-is-at-least-32-characters";process.env.ADMIN_EMAIL="owner@example.com";
 const res=response();await adminAnalytics({method:"GET",headers:{}},res);assert.equal(res.statusCode,401);
});
test("daily summary automation rejects requests without CRON_SECRET",async t=>{
 const keys=["CRON_SECRET"];restore(t,keys);delete process.env.CRON_SECRET;
 const res=response();await daily({method:"GET",headers:{}},res);assert.equal(res.statusCode,401);
});
test("login analytics records identity only from Supabase-verified user data",async t=>{
 const keys=["SUPABASE_URL","SUPABASE_SECRET_KEY","SUPABASE_PUBLISHABLE_KEY"];restore(t,keys);
 process.env.SUPABASE_URL="https://project.example";process.env.SUPABASE_SECRET_KEY="server-secret";process.env.SUPABASE_PUBLISHABLE_KEY="public-key";
 let saved;
 global.fetch=async(url,options)=>{
  if(String(url).includes("/auth/v1/user"))return new Response(JSON.stringify({id:"auth-user-1",email:"verified@example.com"}),{status:200});
  saved=JSON.parse(options.body)[0];return new Response("",{status:201});
 };
 const req={method:"POST",headers:{origin:"https://store.example",host:"store.example",authorization:"Bearer valid"},body:{event_type:"login",visitor_id:"123e4567-e89b-12d3-a456-426614174000",email:"forged@example.com"}};
 const res=response();await analytics(req,res);
 assert.equal(res.statusCode,202);assert.equal(saved.auth_user_id,"auth-user-1");assert.equal(saved.email,"verified@example.com");
});
