const OWNER = "okamimeam@gmail.com";
const base = () => (process.env.SUPABASE_URL || "").replace(/\/$/, "");
const key = () => process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const clean = (v, n = 500) => String(v || "").replace(/[<>{}\u0000-\u001f\u007f]/g, " ").trim().slice(0, n);
const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const phoneOk = v => {
  let p = String(v || "").replace(/[^\d+]/g, "");
  if (p.startsWith("03") && p.length === 11) p = "+92" + p.slice(1);
  if (p.startsWith("92")) p = "+" + p;
  return /^\+[1-9]\d{7,14}$/.test(p) ? p.slice(1) : "";
};
function reply(res, code, data) {
  res.statusCode = code; res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store"); res.end(JSON.stringify(data));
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
  if (!base() || !key()) throw new Error("Supabase server credentials missing");
  const r = await fetch(base() + "/rest/v1/" + path, {
    ...options, headers: { apikey: key(), Authorization: "Bearer " + key(), "Content-Type": "application/json", ...(options.headers || {}) }
  });
  const t = await r.text(); let d = null; try { d = t ? JSON.parse(t) : null; } catch {}
  if (!r.ok) { const e = new Error(d?.message || "Database request failed"); e.status = r.status; e.code = d?.code; throw e; }
  return d;
}
async function uploadReferenceFile(file, inquiryKey, index) {
  const dataUrl = String(file?.dataUrl || "");
  if (!dataUrl) return { name: clean(file?.name, 80) || "reference file", path: null, content_type: null };
  const match = /^data:(image\/(?:png|jpeg|webp)|application\/pdf);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
  if (!match) { const error = new Error("A reference file has an unsupported format."); error.status = 400; throw error; }
  const contentType = match[1], buffer = Buffer.from(match[2], "base64");
  const max = contentType === "application/pdf" ? 1.5 * 1024 * 1024 : 3 * 1024 * 1024;
  if (!buffer.length || buffer.length > max) { const error = new Error("A reference file exceeds its upload size limit."); error.status = 413; throw error; }
  const ext = contentType === "application/pdf" ? "pdf" : contentType === "image/jpeg" ? "jpg" : contentType.split("/")[1];
  const path = "inquiries/" + inquiryKey + "/" + index + "-" + Date.now() + "." + ext;
  const response = await fetch(base() + "/storage/v1/object/order-reference-uploads/" + path, {
    method: "POST", headers: { apikey: key(), Authorization: "Bearer " + key(), "Content-Type": contentType, "x-upsert": "false" }, body: buffer
  });
  if (!response.ok) { const error = new Error("Supabase Storage could not save a reference file."); error.status = 503; throw error; }
  return { name: clean(file.name, 80) || ("reference." + ext), path, content_type: contentType };
}
async function notify(inquiryId, channel, recipient, template, send) {
  const rows = await db("notifications", { method: "POST", headers: { Prefer: "return=representation" },
    body: JSON.stringify([{ inquiry_id: inquiryId, channel, recipient, template_key: template, status: "pending", attempts: 0 }]) });
  const id = rows?.[0]?.id; if (!id) throw new Error("Notification log could not be created");
  try {
    const result = await send();
    await db("notifications?id=eq." + encodeURIComponent(id), { method: "PATCH",
      body: JSON.stringify({ status: "sent", provider_message_id: result?.id || result?.messages?.[0]?.id || null, attempts: 1, sent_at: new Date().toISOString(), error_message: null }) });
    return { channel, status: "sent" };
  } catch (e) {
    await db("notifications?id=eq." + encodeURIComponent(id), { method: "PATCH",
      body: JSON.stringify({ status: "failed", attempts: 1, error_message: clean(e.message, 250), next_attempt_at: new Date(Date.now() + 300000).toISOString() }) });
    return { channel, status: "failed" };
  }
}
async function gmailToken() {
  const form = new URLSearchParams({ client_id: process.env.GMAIL_CLIENT_ID || "", client_secret: process.env.GMAIL_CLIENT_SECRET || "",
    refresh_token: process.env.GMAIL_REFRESH_TOKEN || "", grant_type: "refresh_token" });
  const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: form });
  const d = await r.json(); if (!r.ok || !d.access_token) throw new Error("Gmail OAuth refresh failed"); return d.access_token;
}
function encode64url(s) { return Buffer.from(s, "utf8").toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, ""); }
async function sendMail(to, subject, text) {
  const token = await gmailToken(), from = process.env.GMAIL_SENDER_EMAIL || OWNER;
  const mime = ["From: Canvas & Clothes <" + from + ">", "To: " + to, "Subject: " + subject, "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8", "", text].join("\r\n");
  const r = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", { method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" }, body: JSON.stringify({ raw: encode64url(mime) }) });
  const d = await r.json(); if (!r.ok) throw new Error("Gmail API send failed"); return d;
}
async function sendWhatsApp(phone, data) {
  const version = process.env.META_GRAPH_API_VERSION || "v22.0", phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID || "";
  const token = process.env.WHATSAPP_ACCESS_TOKEN || "", template = process.env.OWNER_WHATSAPP_TEMPLATE_NAME || "";
  if (!phoneId || !token || !template) throw new Error("WhatsApp Cloud API/template not configured");
  const r = await fetch("https://graph.facebook.com/" + version + "/" + phoneId + "/messages", { method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify({ messaging_product: "whatsapp", to: phone, type: "template",
      template: { name: template, language: { code: process.env.WHATSAPP_TEMPLATE_LANGUAGE || "en" },
        components: [{ type: "body", parameters: [{ type: "text", text: data.customer_name },
          { type: "text", text: data.inquiry_number }, { type: "text", text: data.garment }, { type: "text", text: data.theme }] }] } }) });
  const d = await r.json(); if (!r.ok) throw new Error("WhatsApp Cloud API send failed"); return d;
}
module.exports = async function handler(req, res) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return reply(res, 405, { error: "Method not allowed" }); }
  const origin = req.headers.origin, host = req.headers["x-forwarded-host"] || req.headers.host;
  const proto = req.headers["x-forwarded-proto"] || "https", allowed = process.env.APP_ORIGIN;
  if (origin && (allowed ? origin !== allowed : origin !== proto + "://" + host && origin !== "http://" + host))
    return reply(res, 403, { error: "Origin not allowed" });
  if (!String(req.headers["content-type"] || "").includes("application/json")) return reply(res, 415, { error: "JSON required" });
  const customer = await getSupabaseUser(req);
  const b = req.body && typeof req.body === "object" ? req.body : {};
  if (clean(b.website, 120)) return reply(res, 200, { ok: true });
  const name = clean(b.name, 60), mail = clean(b.email, 120).toLowerCase(), phone = phoneOk(b.phone);
  const city = clean(b.city, 80), garment = clean(b.garment, 60), wash = clean(b.wash, 60);
  const theme = clean(b.theme, 80), placement = clean(b.placement, 100), brief = clean(b.designBrief, 1000);
  const payment = clean(b.payment, 30), budgetText = clean(b.budget, 40), idem = clean(b.idempotencyKey, 80);
  const budgetMatch = /^(\d{1,7})(?:\s*PKR)?$/i.exec(budgetText);
  const budget = budgetMatch ? Number(budgetMatch[1]) : null;
  const lahoreOnly = /^\s*lahore\b/i.test(city);
  if (!name || !emailOk(mail) || !phone || !city || !lahoreOnly || !garment || !wash || !theme || !placement || !brief ||
    payment !== "Cash on Delivery (COD)" || !/^[a-f0-9-]{36}$/i.test(idem) ||
    (budgetText !== "Quote Based on Custom Detail" && budget === null))
    return reply(res, 400, { error: "Please complete all required fields with valid details." });
  const number = "INQ-" + Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
  let referenceImages = [];
  try {
    const incoming = Array.isArray(b.referenceImages) ? b.referenceImages.slice(0, 4) : [];
    const totalBytes = incoming.reduce((sum, file) => sum + Math.ceil(String(file?.dataUrl || "").length * 0.75), 0);
    if (totalBytes > 3.5 * 1024 * 1024) return reply(res, 413, { error: "Please keep the combined reference uploads below 3.5 MB." });
    referenceImages = await Promise.all(incoming.map((file, index) => uploadReferenceFile(file, number.toLowerCase(), index + 1)));
  } catch (error) {
    return reply(res, error.status || 503, { error: error.status === 400 || error.status === 413 ? error.message : "Reference files could not be uploaded. Please try again." });
  }
  const row = { inquiry_number: number, idempotency_key: idem, clerk_user_id: customer?.id || null, customer_name: name, customer_email: mail, customer_phone: phone,
    city, garment, wash, theme, placement, budget_pkr: budget, payment_preference: payment, design_brief: brief,
    reference_images: referenceImages, status: "new" };
  let saved;
  try {
    const rows = await db("inquiries", { method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify([row]) });
    saved = rows?.[0];
  } catch (e) {
    if (e.status === 409 || e.code === "23505") {
      const rows = await db("inquiries?idempotency_key=eq." + encodeURIComponent(idem) + "&select=id,inquiry_number");
      if (rows?.[0]) return reply(res, 200, { ok: true, duplicate: true, inquiryNumber: rows[0].inquiry_number });
    }
    return reply(res, 503, { error: "We could not save your inquiry. Please try again shortly." });
  }

  if (!saved?.id) return reply(res, 503, { error: "Inquiry save could not be confirmed." });

  let linkedOrder = null;
  try {
    const price = budget === null ? 0 : budget;
    const orderRows = await db("orders", {
      method: "POST",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify([{
        inquiry_id: saved.id, auth_user_id: customer?.id || null, customer_name: name, customer_email: mail, customer_phone: "+" + phone,
        city, source: "custom_inquiry", status: "new", subtotal_pkr: price, total_pkr: price,
        payment_method: payment, customer_notes: brief
      }])
    });
    const order = orderRows?.[0];
    if (!order?.id || !order?.tracking_code) throw new Error("Linked order could not be created");
    await db("order_items", {
      method: "POST",
      body: JSON.stringify([{
        order_id: order.id, product_title: garment + " — " + theme,
        garment, wash, quantity: 1, unit_price_pkr: price, line_total_pkr: price,
        customization: { order_type: "custom", theme, placement, design_brief: brief,
          reference_images: row.reference_images, budget_is_quote: budget === null }
      }])
    });
    linkedOrder = { orderNumber: order.order_number, trackingCode: order.tracking_code, status: order.status };
  } catch (error) {
    console.error("Inquiry saved but linked order creation failed:", error.message);
    return reply(res, 503, { error: "Your inquiry was saved, but order tracking could not be created. Please contact the studio with inquiry " + saved.inquiry_number + "." });
  }
  const details = ["Canvas & Clothes — New customer inquiry", "Inquiry: " + saved.inquiry_number, "Name: " + name,
    "Email: " + mail, "Phone: +" + phone, "City: " + city, "Garment: " + garment + " (" + wash + ")",
    "Theme: " + theme, "Placement: " + placement, "Budget: " + (budget === null ? budgetText : budget + " PKR"),
    "Payment: " + payment, "Design brief: " + brief].join("\n");
  const gmailReady = process.env.GMAIL_CLIENT_ID && process.env.GMAIL_CLIENT_SECRET && process.env.GMAIL_REFRESH_TOKEN;
  const outcomes = [];
  outcomes.push(await notify(saved.id, "gmail", OWNER, "owner_inquiry", () => gmailReady
    ? sendMail(OWNER, "New Canvas & Clothes inquiry " + saved.inquiry_number, details)
    : Promise.reject(new Error("Gmail OAuth credentials are not configured"))));
  outcomes.push(await notify(saved.id, "gmail", mail, "customer_inquiry_confirmation", () => gmailReady
    ? sendMail(mail, "We received your Canvas & Clothes inquiry " + saved.inquiry_number,
      "Hi " + name + ",\n\nThank you for contacting Canvas & Clothes. We received your inquiry " + saved.inquiry_number +
      ".\n\n" + details + "\n\nOur Lahore studio will review your request and confirm availability, final pricing and timeline. Please wait for confirmation before sending payment.\n\nWhatsApp: +92 321 4149899\nInstagram: @okamimeam\nCanvas & Clothes — Wear Your Imagination.")
    : Promise.reject(new Error("Gmail OAuth credentials are not configured"))));
  const ownerWhatsApp = phoneOk(process.env.OWNER_WHATSAPP_NUMBER);
  const ownerWhatsAppTemplate = process.env.OWNER_WHATSAPP_TEMPLATE_NAME || "";
  outcomes.push(await notify(saved.id, "whatsapp", ownerWhatsApp ? "+" + ownerWhatsApp : "not-configured",
    ownerWhatsAppTemplate || "owner_inquiry",
    () => {
      if (!ownerWhatsApp) throw new Error("Owner WhatsApp number is not configured");
      if (!ownerWhatsAppTemplate) throw new Error("Owner WhatsApp template is not configured");
      return sendWhatsApp(ownerWhatsApp, { customer_name: name, inquiry_number: saved.inquiry_number, garment, theme });
    }));
  return reply(res, 201, { ok: true, inquiryNumber: saved.inquiry_number, order: linkedOrder, notifications: outcomes });
};
