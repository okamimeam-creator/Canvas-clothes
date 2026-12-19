const crypto = require("crypto");
const STATUSES = ["new", "confirmed", "in_progress", "ready_for_dispatch", "dispatched", "delivered", "cancelled"];
const clean = (v, n = 500) => String(v ?? "").replace(/[<>\u0000-\u001f\u007f]/g, " ").trim().slice(0, n);
const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const base = () => (process.env.SUPABASE_URL || "").replace(/\/$/, "");
const key = () => process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "";
function reply(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(data));
}
function allowedOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  const proto = req.headers["x-forwarded-proto"] || "https";
  const allowed = process.env.APP_ORIGIN;
  return allowed ? origin === allowed : origin === proto + "://" + host || origin === "http://" + host;
}
async function getSupabaseUser(req) {
  const token = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "").trim();
  if (!token) return null;
  const response = await fetch(base() + "/auth/v1/user", {
    headers: {
      apikey: process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || "sb_publishable_D6t-hN_Wslur4r0YX5zZkw_kec092xM",
      Authorization: "Bearer " + token
    }
  });
  if (!response.ok) {
    const error = new Error("Your customer session has expired. Please sign in again.");
    error.status = 401;
    throw error;
  }
  const user = await response.json();
  return user && user.id ? user : null;
}
async function db(path, options = {}) {
  if (!base() || !key()) throw new Error("Supabase server credentials are missing.");
  const response = await fetch(base() + "/rest/v1/" + path, {
    ...options,
    headers: { apikey: key(), Authorization: "Bearer " + key(), "Content-Type": "application/json", ...(options.headers || {}) }
  });
  const raw = await response.text();
  let data = null;
  try { data = raw ? JSON.parse(raw) : null; } catch {}
  if (!response.ok) {
    const error = new Error(data?.message || "Database request failed.");
    error.status = response.status;
    throw error;
  }
  return data;
}
function verifyAdmin(req) {
  const secret = process.env.ADMIN_SESSION_SECRET || "";
  if (secret.length < 32) return null;
  const token = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const expected = crypto.createHmac("sha256", secret).update(parts[0]).digest("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  const a = Buffer.from(parts[1]), b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const payload = JSON.parse(Buffer.from(parts[0], "base64url").toString("utf8"));
    if (payload.role !== "admin" || payload.sub !== String(process.env.ADMIN_EMAIL || "").toLowerCase() || payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload.sub;
  } catch { return null; }
}
function normalizePhone(value) {
  let phone = String(value || "").replace(/[^\d+]/g, "");
  if (phone.startsWith("03") && phone.length === 11) phone = "+92" + phone.slice(1);
  if (phone.startsWith("92")) phone = "+" + phone;
  return /^\+[1-9]\d{7,14}$/.test(phone) ? phone : null;
}
async function createOrder(body, authUserId = null) {
  const name = clean(body.customerName, 80);
  const email = clean(body.customerEmail, 120).toLowerCase();
  const phone = normalizePhone(body.customerPhone);
  const city = clean(body.city || "Lahore, Pakistan", 100);
  const notes = clean(body.notes, 1000);
  const source = clean(body.source || "website_cart", 40);
  const payment = clean(body.paymentMethod || "Cash on Delivery (COD)", 40);
  const items = Array.isArray(body.items) ? body.items.slice(0, 20) : [];
  if (!name || !emailOk(email) || !phone || !/^\\s*lahore\\b/i.test(city) || !items.length || payment !== "Cash on Delivery (COD)") {
    const error = new Error("Please provide a valid name, email, delivery city and at least one item. Payment is Cash on Delivery only.");
    error.status = 400; throw error;
  }
  const normalized = await Promise.all(items.map(async item => {
    const title = clean(item.title, 120);
    const quantity = Math.max(0, Math.min(20, Math.floor(Number(item.quantity) || 0)));
    const customization = item.customization && typeof item.customization === "object" ? item.customization : {};
    let price = 0;
    let productId = null, productTitle = title, garment = null, wash = null;
    const slug = clean(customization.catalogPieceId, 80);
    if (!slug || !/^[a-z0-9-]+$/i.test(slug)) { const error = new Error("Each cart item must be a valid published catalogue product."); error.status = 400; throw error; }
    if (slug) {
      if (!/^[a-z0-9-]+$/i.test(slug)) { const error = new Error("One of the selected catalogue items is invalid."); error.status = 400; throw error; }
      const products = await db("products?slug=eq." + encodeURIComponent(slug) + "&is_published=eq.true&select=id,title,price_pkr,garment,wash&limit=1");
      if (!products?.[0]) { const error = new Error("A selected product is no longer available. Refresh the catalogue and try again."); error.status = 400; throw error; }
      productId = products[0].id; price = Number(products[0].price_pkr);
      productTitle = products[0].title + (customization.size ? " (Size " + clean(customization.size, 8) + ")" : "");
      garment = products[0].garment; wash = products[0].wash;
    }
    if (!title || quantity < 1 || !Number.isFinite(price) || price < 100) { const error = new Error("One of the order items is invalid."); error.status = 400; throw error; }
    return { product_id: productId, product_title: productTitle, garment, wash, quantity, unit_price_pkr: price, line_total_pkr: price * quantity, customization };
  }));
  const subtotal = normalized.reduce((sum, item) => sum + item.line_total_pkr, 0);
  const orderPayload = {
    customer_name: name, customer_email: email, customer_phone: phone,
    city, source, status: "new", subtotal_pkr: subtotal, total_pkr: subtotal,
    payment_method: payment, customer_notes: notes,
    inquiry_id: body.inquiryId || null,
    auth_user_id: authUserId
  };
  const inserted = await db("orders", { method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify([orderPayload]) });
  const order = inserted?.[0];
  if (!order?.id || !order?.tracking_code) throw new Error("Order could not be confirmed by the database.");
  try {
    await db("order_items", { method: "POST", body: JSON.stringify(normalized.map(item => ({ ...item, order_id: order.id }))) });
  } catch (error) {
    await db("orders?id=eq." + encodeURIComponent(order.id), { method: "DELETE" });
    throw error;
  }
  try {
    const ownerPhone = normalizePhone(process.env.OWNER_WHATSAPP_NUMBER);
    const notifications = [
      { order_id: order.id, channel: "gmail", recipient: process.env.OWNER_NOTIFICATION_EMAIL || "okamimeam@gmail.com", template_key: "owner_order", status: "pending", attempts: 0 },
      { order_id: order.id, channel: "gmail", recipient: email, template_key: "customer_order_confirmation", status: "pending", attempts: 0 }
    ];
    if (ownerPhone) notifications.push({ order_id: order.id, channel: "whatsapp", recipient: "+" + ownerPhone, template_key: process.env.OWNER_WHATSAPP_TEMPLATE_NAME || "owner_inquiry", status: "pending", attempts: 0 });
    await db("notifications", { method: "POST", body: JSON.stringify(notifications) });
  } catch (error) {
    console.error("Order saved but notification queueing failed:", error.message);
  }
  return { id: order.id, orderNumber: order.order_number, trackingCode: order.tracking_code, status: order.status, totalPkr: order.total_pkr, createdAt: order.created_at };
}
module.exports = async function handler(req, res) {
  if (!allowedOrigin(req)) return reply(res, 403, { error: "Origin not allowed." });
  try {
    if (req.method === "POST") {
      const customer = await getSupabaseUser(req);
      const order = await createOrder(req.body && typeof req.body === "object" ? req.body : {}, customer?.id || null);
      return reply(res, 201, { ok: true, order });
    }
    if (req.method === "GET") {
      const code = clean(req.query?.tracking_code, 40).toUpperCase();
      const email = clean(req.query?.email, 120).toLowerCase();
      if (code && email && emailOk(email)) {
        const rows = await db("orders?tracking_code=eq." + encodeURIComponent(code) + "&customer_email=eq." + encodeURIComponent(email) + "&select=id,order_number,tracking_code,status,created_at,updated_at,confirmed_at,dispatched_at,delivered_at,total_pkr,payment_method,order_status_history(new_status,note,created_at)&limit=1");
        if (!rows?.[0]) return reply(res, 404, { error: "No order matches that tracking code and email." });
        return reply(res, 200, { ok: true, order: rows[0] });
      }
      const customer = await getSupabaseUser(req);
      if (customer?.id) {
        const rows = await db("orders?auth_user_id=eq." + encodeURIComponent(customer.id) +
          "&select=*,order_items(*),order_status_history(*)&order=created_at.desc");
        return reply(res, 200, { ok: true, orders: rows || [] });
      }
      const admin = verifyAdmin(req);
      if (!admin) return reply(res, 401, { error: "Please sign in to view your orders." });
      const rows = await db("orders?select=*,order_items(*),order_status_history(*)&order=created_at.desc");
      return reply(res, 200, { ok: true, orders: rows || [] });
    }
    if (req.method === "PATCH") {
      const admin = verifyAdmin(req);
      if (!admin) return reply(res, 401, { error: "Admin session expired. Please sign in again." });
      const id = clean(req.body?.orderId, 80);
      const status = clean(req.body?.status, 40);
      const note = clean(req.body?.note, 500);
      if (!id || !STATUSES.includes(status)) return reply(res, 400, { error: "A valid order and status are required." });
      const currentRows = await db("orders?id=eq." + encodeURIComponent(id) + "&select=id,status&limit=1");
      if (!currentRows?.[0]) return reply(res, 404, { error: "Order not found." });
      if (currentRows[0].status === status) {
        return reply(res, 200, { ok: true, unchanged: true, message: "Order is already at this status." });
      }
      const changed = await db("orders?id=eq." + encodeURIComponent(id), {
        method: "PATCH", headers: { Prefer: "return=representation" }, body: JSON.stringify({ status })
      });
      if (!changed?.[0]) return reply(res, 404, { error: "Order not found." });
      // The database trigger inserts a fresh history row on every status transition.
      const history = await db("order_status_history?order_id=eq." + encodeURIComponent(id) +
        "&new_status=eq." + encodeURIComponent(status) + "&order=created_at.desc&limit=1");
      if (history?.[0]) {
        await db("order_status_history?id=eq." + encodeURIComponent(history[0].id), {
          method: "PATCH", body: JSON.stringify({ changed_by: admin, note: note || null })
        });
      }
      return reply(res, 200, { ok: true, order: changed[0] });
    }
    res.setHeader("Allow", "GET, POST, PATCH");
    return reply(res, 405, { error: "Method not allowed." });
  } catch (error) {
    console.error("Orders API error:", error.message);
    return reply(res, error.status || 503, { error: error.status === 400 ? error.message : "We could not complete the order request. Please try again shortly." });
  }
};
