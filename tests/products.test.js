const test = require("node:test");
const assert = require("node:assert/strict");
const handler = require("../api/products");
function response() {
  return { statusCode: 0, headers: {}, body: "", setHeader(k,v){this.headers[k]=v;}, end(v){this.body=v||"";}, json(){return this.body?JSON.parse(this.body):null;} };
}
function req(method="GET", body={}, query={}) {
  return { method, body, query, headers: { host:"localhost:3000", origin:"http://localhost:3000" } };
}
const envKeys=["SUPABASE_URL","SUPABASE_SERVICE_ROLE_KEY","ADMIN_EMAIL","ADMIN_SESSION_SECRET"];
const saved=Object.fromEntries(envKeys.map(k=>[k,process.env[k]]));
const oldFetch=global.fetch;
function adminToken() {
  const secret=process.env.ADMIN_SESSION_SECRET;
  const b64=Buffer.from(JSON.stringify({sub:process.env.ADMIN_EMAIL,role:"admin",exp:Math.floor(Date.now()/1000)+600})).toString("base64url");
  const sig=require("crypto").createHmac("sha256",secret).update(b64).digest("base64").replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_");
  return b64+"."+sig;
}
test("products API only returns published rows publicly", async t=>{
  process.env.SUPABASE_URL="https://project.example"; process.env.SUPABASE_SERVICE_ROLE_KEY="test";
  let requested="";
  global.fetch=async url=>{requested=url;return new Response(JSON.stringify([{slug:"demo",title:"Demo",price_pkr:900,garment:"Jeans",is_published:true}]),{status:200});};
  const res=response(); await handler(req(),res);
  assert.equal(res.statusCode,200); assert.match(requested,/is_published=eq\.true/);
  assert.equal(res.json().products[0].price,900);
  t.after(()=>{global.fetch=oldFetch; for(const k of envKeys){if(saved[k]===undefined)delete process.env[k];else process.env[k]=saved[k];}});
});
test("rejects product writes without a valid admin token", async()=>{
  const res=response(); await handler(req("POST",{title:"Test",slug:"test",garment:"Jeans",price:500}),res);
  assert.equal(res.statusCode,401);
});
test("admin creates products in Supabase", async t=>{
  process.env.SUPABASE_URL="https://project.example"; process.env.SUPABASE_SERVICE_ROLE_KEY="test";
  process.env.ADMIN_EMAIL="admin@example.com"; process.env.ADMIN_SESSION_SECRET="a-secret-at-least-32-characters-long";
  let inserted;
  global.fetch=async (url,options)=>{inserted=JSON.parse(options.body)[0];return new Response(JSON.stringify([{...inserted,id:"db-id"}]),{status:201});};
  const request=req("POST",{id:"new-shirt",title:"New Shirt",garment:"T-Shirt",price:1200,description:"Painted shirt"});
  request.headers.authorization="Bearer "+adminToken();
  const res=response(); await handler(request,res);
  assert.equal(res.statusCode,201); assert.equal(inserted.price_pkr,1200); assert.equal(res.json().product.id,"new-shirt");
  t.after(()=>{global.fetch=oldFetch; for(const k of envKeys){if(saved[k]===undefined)delete process.env[k];else process.env[k]=saved[k];}});
});

test("admin product image uploads are stored in Supabase Storage", async t=>{
  process.env.SUPABASE_URL="https://project.example"; process.env.SUPABASE_SERVICE_ROLE_KEY="test";
  process.env.ADMIN_EMAIL="admin@example.com"; process.env.ADMIN_SESSION_SECRET="a-secret-at-least-32-characters-long";
  let storageUrl="",inserted;
  global.fetch=async (url,options)=>{
    if(String(url).includes("/storage/v1/object/product-images/")){storageUrl=String(url);return new Response(JSON.stringify({Key:"products/test.png"}),{status:200});}
    inserted=JSON.parse(options.body)[0];return new Response(JSON.stringify([{...inserted,id:"db-image-id"}]),{status:201});
  };
  const request=req("POST",{id:"painted-cap",title:"Painted Cap",garment:"Other Clothing",price:1500,image:"data:image/png;base64,aGVsbG8="});
  request.headers.authorization="Bearer "+adminToken();
  const response=res();await handler(request,response);
  assert.equal(response.statusCode,201);
  assert.ok(storageUrl.includes("/storage/v1/object/product-images/products/painted-cap-"));
  assert.ok(inserted.image_path.includes("/storage/v1/object/public/product-images/"));
  t.after(()=>{global.fetch=oldFetch;for(const k of envKeys){if(saved[k]===undefined)delete process.env[k];else process.env[k]=saved[k];}});
});
