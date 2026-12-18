const test = require("node:test");
const assert = require("node:assert/strict");
const handler = require("../api/inquiries");

function response() {
  return {
    statusCode: 0, headers: {}, body: "",
    setHeader(k, v) { this.headers[k] = v; },
    end(v) { this.body = v || ""; },
    json() { return this.body ? JSON.parse(this.body) : null; }
  };
}
function request(method = "POST", body = {}) {
  return { method, body, headers: { "content-type": "application/json", host: "localhost:3000", origin: "http://localhost:3000" } };
}
const valid = () => ({
  name: "Test Customer", email: "customer@example.com", phone: "+923001234567",
  city: "Lahore", garment: "Denim Jacket", wash: "Classic Blue", theme: "Floral",
  placement: "Back panel", designBrief: "Paint a flower on the back.",
  payment: "Cash on Delivery (COD)", budget: "1000", idempotencyKey: "123e4567-e89b-42d3-a456-426614174000"
});

test("rejects methods other than POST", async () => {
  const res = response();
  await handler(request("GET"), res);
  assert.equal(res.statusCode, 405);
});
test("rejects non-JSON requests", async () => {
  const req = request(); req.headers["content-type"] = "text/plain";
  const res = response(); await handler(req, res);
  assert.equal(res.statusCode, 415);
});
test("rejects a foreign origin", async () => {
  const req = request(); req.headers.origin = "https://attacker.example";
  const res = response(); await handler(req, res);
  assert.equal(res.statusCode, 403);
});
test("rejects invalid required fields before touching providers", async () => {
  const res = response(); await handler(request("POST", { ...valid(), email: "bad-email" }), res);
  assert.equal(res.statusCode, 400);
});
test("rejects delivery cities outside Lahore", async () => {
  const res = response(); await handler(request("POST", { ...valid(), city: "Karachi" }), res);
  assert.equal(res.statusCode, 400);
});
test("accepts the storefront's Lahore delivery value", async () => {
  const res = response(); await handler(request("POST", { ...valid(), city: "Lahore, Pakistan", website: "x" }), res);
  assert.equal(res.statusCode, 200);
});
test("accepts honeypot submissions without storing them", async () => {
  const res = response(); await handler(request("POST", { ...valid(), website: "bot" }), res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.json().ok, true);
});
test("persists inquiry before recording failed notifications", async () => {
  process.env.SUPABASE_URL = "https://project.example";
  process.env.SUPABASE_SERVICE_ROLE_KEY = "test-only";
  delete process.env.GMAIL_CLIENT_ID; delete process.env.GMAIL_CLIENT_SECRET; delete process.env.GMAIL_REFRESH_TOKEN;
  delete process.env.WHATSAPP_PHONE_NUMBER_ID; delete process.env.WHATSAPP_ACCESS_TOKEN; delete process.env.OWNER_WHATSAPP_NUMBER; delete process.env.OWNER_WHATSAPP_TEMPLATE_NAME;
  const calls = [];
  global.fetch = async (url, options = {}) => {
    calls.push({ url, options });
    if (url.includes("/rest/v1/inquiries")) return new Response(JSON.stringify([{
      id: "inquiry-id", inquiry_number: "INQ-TEST", customer_name: "Test Customer",
      customer_email: "customer@example.com", customer_phone: "923001234567", city: "Lahore",
      garment: "Denim Jacket", wash: "Classic Blue", theme: "Floral", placement: "Back panel",
      budget_pkr: 1000, payment_preference: "Cash on Delivery (COD)", design_brief: "Paint a flower on the back."
    }]), { status: 201, headers: { "Content-Type": "application/json" } });
    if (url.includes("/rest/v1/orders") && options.method === "POST") return new Response(JSON.stringify([{
      id: "order-id", order_number: "CC-TEST", tracking_code: "TRACK-TEST", status: "new"
    }]), { status: 201 });
    if (url.includes("/rest/v1/order_items") && options.method === "POST") return new Response(null, { status: 201 });
    if (url.includes("/rest/v1/notifications") && options.method === "POST") return new Response(JSON.stringify([{ id: "notification-id" }]), { status: 201 });
    if (url.includes("/rest/v1/notifications") && options.method === "PATCH") return new Response(null, { status: 204 });
    throw new Error("Unexpected provider request: " + url);
  };
  const res = response();
  await handler(request("POST", valid()), res);
  assert.equal(res.statusCode, 201);
  assert.equal(res.json().inquiryNumber, "INQ-TEST");
  assert.equal(calls.filter(x => x.url.includes("/rest/v1/inquiries")).length, 1);
  assert.equal(calls.filter(x => x.url.includes("/rest/v1/notifications") && x.options.method === "PATCH").length, 3);
  assert.deepEqual(res.json().notifications.map(x => x.status), ["failed", "failed", "failed"]);
});


test("sends the WhatsApp inquiry alert to the configured studio owner", async () => {
  const envKeys = ["SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY", "GMAIL_CLIENT_ID", "GMAIL_CLIENT_SECRET",
    "GMAIL_REFRESH_TOKEN", "WHATSAPP_PHONE_NUMBER_ID", "WHATSAPP_ACCESS_TOKEN", "OWNER_WHATSAPP_NUMBER",
    "OWNER_WHATSAPP_TEMPLATE_NAME"];
  const previousEnv = Object.fromEntries(envKeys.map(key => [key, process.env[key]]));
  const previousFetch = global.fetch;
  process.env.SUPABASE_URL = "https://project.example";
  process.env.SUPABASE_SERVICE_ROLE_KEY = "test-only";
  process.env.OWNER_WHATSAPP_NUMBER = "+923214149899";
  process.env.WHATSAPP_PHONE_NUMBER_ID = "meta-phone-id";
  process.env.WHATSAPP_ACCESS_TOKEN = "test-token";
  process.env.OWNER_WHATSAPP_TEMPLATE_NAME = "studio_new_inquiry";
  delete process.env.GMAIL_CLIENT_ID;
  delete process.env.GMAIL_CLIENT_SECRET;
  delete process.env.GMAIL_REFRESH_TOKEN;

  const notificationRows = [];
  let notificationId = 0;
  let whatsappRequest;
  global.fetch = async (url, options = {}) => {
    if (url.includes("/rest/v1/inquiries")) return new Response(JSON.stringify([{
      id: "owner-alert-inquiry", inquiry_number: "INQ-OWNER-TEST", customer_name: "Test Customer",
      customer_email: "customer@example.com", customer_phone: "923001234567", city: "Lahore",
      garment: "Denim Jacket", wash: "Classic Blue", theme: "Floral", placement: "Back panel",
      budget_pkr: 1000, payment_preference: "Cash on Delivery (COD)", design_brief: "Paint a flower on the back."
    }]), { status: 201, headers: { "Content-Type": "application/json" } });
    if (url.includes("/rest/v1/orders") && options.method === "POST") return new Response(JSON.stringify([{
      id: "owner-alert-order", order_number: "CC-OWNER", tracking_code: "TRACK-OWNER", status: "new"
    }]), { status: 201 });
    if (url.includes("/rest/v1/order_items") && options.method === "POST") return new Response(null, { status: 201 });
    if (url.includes("/rest/v1/notifications") && options.method === "POST") {
      const row = JSON.parse(options.body)[0];
      notificationRows.push(row);
      return new Response(JSON.stringify([{ id: "notification-" + (++notificationId) }]), { status: 201 });
    }
    if (url.includes("/rest/v1/notifications") && options.method === "PATCH")
      return new Response(null, { status: 204 });
    if (url.includes("graph.facebook.com")) {
      whatsappRequest = JSON.parse(options.body);
      return new Response(JSON.stringify({ messages: [{ id: "wamid.owner-alert" }] }), { status: 200 });
    }
    throw new Error("Unexpected provider request: " + url);
  };

  try {
    const res = response();
    await handler(request("POST", valid()), res);
    assert.equal(res.statusCode, 201);
    assert.equal(res.json().notifications[2].status, "sent");
    assert.equal(whatsappRequest.to, "923214149899");
    assert.equal(whatsappRequest.template.name, "studio_new_inquiry");
    assert.deepEqual(whatsappRequest.template.components[0].parameters.map(item => item.text),
      ["Test Customer", "INQ-OWNER-TEST", "Denim Jacket", "Floral"]);
    const whatsappLog = notificationRows.find(row => row.channel === "whatsapp");
    assert.equal(whatsappLog.recipient, "+923214149899");
    assert.equal(whatsappLog.template_key, "studio_new_inquiry");
  } finally {
    global.fetch = previousFetch;
    for (const key of envKeys) {
      if (previousEnv[key] === undefined) delete process.env[key];
      else process.env[key] = previousEnv[key];
    }
  }
});
