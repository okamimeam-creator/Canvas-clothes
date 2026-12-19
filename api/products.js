const crypto = require("crypto");
const clean = (v, n = 500) => String(v ?? "").replace(/[<>\u0000-\u001f\u007f]/g, " ").trim().slice(0, n);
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
async function uploadProductImage(dataUrl, slug) {
  if (typeof dataUrl !== "string" || !dataUrl.startsWith("data:image/")) return dataUrl || "";
  const match = /^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
  if (!match) { const error = new Error("Use a PNG, JPG or WebP image."); error.status = 400; throw error; }
  const buffer = Buffer.from(match[2], "base64");
  if (!buffer.length || buffer.length > 3 * 1024 * 1024) {
    const error = new Error("Product images must be 3 MB or smaller."); error.status = 400; throw error;
  }
  const ext = match[1] === "jpeg" ? "jpg" : match[1];
  const path = "products/" + slug + "-" + Date.now() + "." + ext;
  const response = await fetch(base() + "/storage/v1/object/product-images/" + path, {
    method: "POST",
    headers: { apikey: key(), Authorization: "Bearer " + key(), "Content-Type": "image/" + match[1], "x-upsert": "true" },
    body: buffer
  });
  if (!response.ok) {
    const error = new Error("Supabase Storage could not save the product image.");
    error.status = 503; throw error;
  }
  return base() + "/storage/v1/object/public/product-images/" + path;
}
function fromRow(row) {
  return {
    id: row.slug || row.id, dbId: row.id, title: row.title, badge: row.badge || "",
    isNewArrival: row.is_new_arrival, price: row.price_pkr, discount: 0,
    garment: row.garment, wash: row.wash || "", tags: row.tags || [], theme: row.theme || "",
    placement: row.placement || "", fitDetail: row.fit_detail || "", medium: row.medium || "",
    care: row.care || "", summary: row.summary || "", description: row.description || "",
    image: row.image_path || "", isPublished: row.is_published, displayOrder: row.display_order
  };
}
function toRow(body, existing = {}) {
  const title = clean(body.title, 100);
  const garment = clean(body.garment, 60);
  const price = Math.round(Number(body.price));
  const slug = clean(body.slug || body.id, 80).toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  if (!title || !garment || !slug || !Number.isFinite(price) || price < 100 || price > 100000) {
    const error = new Error("Provide a title, garment type, valid slug and price between 100 and 100,000 PKR.");
    error.status = 400; throw error;
  }
  const image = clean(body.image, 500);
  return {
    slug, title, badge: clean(body.badge, 30) || "CUSTOM",
    is_new_arrival: Boolean(body.isNewArrival), price_pkr: price, garment,
    wash: clean(body.wash, 80) || null,
    tags: Array.isArray(body.tags) ? body.tags.slice(0, 12).map(x => clean(x, 30)).filter(Boolean) : [],
    theme: clean(body.theme, 80) || null, placement: clean(body.placement, 120) || null,
    fit_detail: clean(body.fitDetail, 160) || null, medium: clean(body.medium, 160) || null,
    care: clean(body.care, 160) || null, summary: clean(body.summary || body.description, 500) || null,
    description: clean(body.description, 2000) || null,
    image_path: image || existing.image_path || null,
    is_published: body.isPublished !== false, display_order: Number.isFinite(Number(body.displayOrder)) ? Number(body.displayOrder) : 0
  };
}
module.exports = async function handler(req, res) {
  if (!allowedOrigin(req)) return reply(res, 403, { error: "Origin not allowed." });
  try {
    if (req.method === "GET") {
      const admin = verifyAdmin(req);
      const visibility = admin ? "" : "&is_published=eq.true";
      const rows = await db("products?select=*&order=display_order.asc,created_at.asc" + visibility);
      return reply(res, 200, { ok: true, products: (rows || []).map(fromRow) });
    }
    const admin = verifyAdmin(req);
    if (!admin) return reply(res, 401, { error: "Admin session expired. Please sign in again." });
    if (req.method === "POST") {
      const row = toRow(req.body || {});
      if (String(req.body?.image || "").startsWith("data:")) row.image_path = await uploadProductImage(req.body.image, row.slug);
      const inserted = await db("products", { method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify([row]) });
      return reply(res, 201, { ok: true, product: fromRow(inserted[0]) });
    }
    if (req.method === "PATCH") {
      const slug = clean(req.body?.slug || req.body?.id, 80);
      if (!slug) return reply(res, 400, { error: "Product slug is required." });
      const existing = await db("products?slug=eq." + encodeURIComponent(slug) + "&select=*&limit=1");
      if (!existing?.[0]) return reply(res, 404, { error: "Product not found." });
      const row = toRow({ ...req.body, slug }, existing[0]);
      if (String(req.body?.image || "").startsWith("data:")) row.image_path = await uploadProductImage(req.body.image, row.slug);
      const updated = await db("products?slug=eq." + encodeURIComponent(slug), {
        method: "PATCH", headers: { Prefer: "return=representation" }, body: JSON.stringify(row)
      });
      return reply(res, 200, { ok: true, product: fromRow(updated[0]) });
    }
    if (req.method === "DELETE") {
      const slug = clean(req.query?.slug || req.body?.slug, 80);
      if (!slug) return reply(res, 400, { error: "Product slug is required." });
      const archived = await db("products?slug=eq." + encodeURIComponent(slug), {
        method: "PATCH", headers: { Prefer: "return=representation" }, body: JSON.stringify({ is_published: false })
      });
      if (!archived?.[0]) return reply(res, 404, { error: "Product not found." });
      return reply(res, 200, { ok: true, archived: true });
    }
    res.setHeader("Allow", "GET, POST, PATCH, DELETE");
    return reply(res, 405, { error: "Method not allowed." });
  } catch (error) {
    console.error("Products API error:", error.message);
    return reply(res, error.status || 503, { error: error.status === 400 ? error.message : "We could not update the product catalogue. Please try again." });
  }
};
