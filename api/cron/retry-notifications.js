const OWNER = "okamimeam@gmail.com";
const base = () => (process.env.SUPABASE_URL || "").replace(/\\/$/, "");
const key = () => process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || "";
const clean = (v, n = 500) => String(v ?? "").replace(/[<>\\u0000-\\u001f\\u007f]/g, " ").trim().slice(0, n);
function reply(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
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
  if (!response.ok) throw new Error(data?.message || "Supabase request failed.");
  return data;
}
function encode64url(value) {
  return Buffer.from(value, "utf8").toString("base64").replace(/\\+/g, "-").replace(/\\//g, "_").replace(/=+$/g, "");
}
async function gmailToken() {
  const form = new URLSearchParams({
    client_id: process.env.GMAIL_CLIENT_ID || "",
    client_secret: process.env.GMAIL_CLIENT_SECRET || "",
    refresh_token: process.env.GMAIL_REFRESH_TOKEN || "",
    grant_type: "refresh_token"
  });
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: form
  });
  const data = await response.json();
  if (!response.ok || !data.access_token) throw new Error("Gmail OAuth refresh failed.");
  return data.access_token;
}
async function sendMail(to, subject, text) {
  const token = await gmailToken();
  const from = process.env.GMAIL_SENDER_EMAIL || OWNER;
  const mime = [
    "From: Canvas & Clothes <" + from + ">",
    "To: " + to,
    "Subject: " + subject,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "",
    text
  ].join("\\r\\n");
  const response = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify({ raw: encode64url(mime) })
  });
  const data = await response.json();
  if (!response.ok || !data.id) throw new Error("Gmail API send failed.");
  return data;
}
function normalizePhone(value) {
  let phone = String(value || "").replace(/[^\\d+]/g, "");
  if (phone.startsWith("03") && phone.length === 11) phone = "+92" + phone.slice(1);
  if (phone.startsWith("92")) phone = "+" + phone;
  return /^\\+[1-9]\\d{7,14}$/.test(phone) ? phone.slice(1) : "";
}
async function sendWhatsApp(phone, inquiry) {
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID || "";
  const token = process.env.WHATSAPP_ACCESS_TOKEN || "";
  const template = process.env.OWNER_WHATSAPP_TEMPLATE_NAME || "";
  if (!phoneId || !token || !template || !phone) throw new Error("WhatsApp Cloud API credentials, owner number, or approved template are missing.");
  const version = process.env.META_GRAPH_API_VERSION || "v22.0";
  const response = await fetch("https://graph.facebook.com/" + version + "/" + phoneId + "/messages", {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp", to: phone, type: "template",
      template: {
        name: template,
        language: { code: process.env.WHATSAPP_TEMPLATE_LANGUAGE || "en" },
        components: [{ type: "body", parameters: [
          { type: "text", text: inquiry.customer_name || "" },
          { type: "text", text: inquiry.inquiry_number || "" },
          { type: "text", text: inquiry.garment || "" },
          { type: "text", text: inquiry.theme || "" }
        ] }]
      }
    })
  });
  const data = await response.json();
  if (!response.ok || !data.messages?.[0]?.id) throw new Error("WhatsApp Cloud API send failed.");
  return data;
}
function inquiryDetails(inquiry) {
  return [
    "Canvas & Clothes — New customer inquiry",
    "Inquiry: " + (inquiry.inquiry_number || ""),
    "Name: " + (inquiry.customer_name || ""),
    "Email: " + (inquiry.customer_email || ""),
    "Phone: " + (inquiry.customer_phone || ""),
    "City: " + (inquiry.city || ""),
    "Garment: " + (inquiry.garment || "") + " (" + (inquiry.wash || "") + ")",
    "Theme: " + (inquiry.theme || ""),
    "Placement: " + (inquiry.placement || ""),
    "Budget: " + (inquiry.budget_pkr == null ? "Quote based on custom detail" : inquiry.budget_pkr + " PKR"),
    "Payment: " + (inquiry.payment_preference || ""),
    "Design brief: " + (inquiry.design_brief || "")
  ].join("\\n");
}
async function deliver(row, inquiry) {
  if (row.channel === "gmail") {
    const details = inquiryDetails(inquiry);
    if (row.template_key === "owner_inquiry") {
      return sendMail(OWNER, "New Canvas & Clothes inquiry " + inquiry.inquiry_number, details);
    }
    if (row.template_key === "customer_inquiry_confirmation") {
      const name = clean(inquiry.customer_name, 80);
      return sendMail(row.recipient, "We received your Canvas & Clothes inquiry " + inquiry.inquiry_number,
        "Hi " + name + ",\\n\\nThank you for contacting Canvas & Clothes. We received your inquiry " +
        inquiry.inquiry_number + ".\\n\\n" + details +
        "\\n\\nOur Lahore studio will review your request and confirm availability, final pricing and timeline. Please wait for confirmation before sending payment.\\n\\n" +
        "WhatsApp: +92 321 4149899\\nInstagram: @okamimeam\\nCanvas & Clothes — Wear Your Imagination.");
    }
    throw new Error("Unknown Gmail notification template.");
  }
  if (row.channel === "whatsapp") {
    return sendWhatsApp(normalizePhone(process.env.OWNER_WHATSAPP_NUMBER), inquiry);
  }
  throw new Error("Unsupported notification channel.");
}
module.exports = async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return reply(res, 405, { error: "Method not allowed." });
  }
  const secret = process.env.CRON_SECRET || "";
  const authorization = String(req.headers.authorization || "");
  if (secret.length < 32 || authorization !== "Bearer " + secret) {
    return reply(res, 401, { error: "Unauthorized." });
  }
  try {
    const claimed = await db("rpc/claim_due_notifications", {
      method: "POST",
      body: JSON.stringify({ p_limit: 20 })
    });
    const rows = Array.isArray(claimed) ? claimed : [];
    let sent = 0, failed = 0, skipped = 0;
    for (const row of rows) {
      try {
        if (!row.inquiry_id) throw new Error("Notification has no linked inquiry.");
        const inquiries = await db("inquiries?id=eq." + encodeURIComponent(row.inquiry_id) +
          "&select=id,inquiry_number,customer_name,customer_email,customer_phone,city,garment,wash,theme,placement,budget_pkr,payment_preference,design_brief&limit=1");
        const inquiry = inquiries?.[0];
        if (!inquiry) throw new Error("Linked inquiry could not be found.");
        const provider = await deliver(row, inquiry);
        await db("notifications?id=eq." + encodeURIComponent(row.id), {
          method: "PATCH",
          body: JSON.stringify({
            status: "sent",
            provider_message_id: provider?.id || provider?.messages?.[0]?.id || null,
            attempts: Number(row.attempts || 0) + 1,
            sent_at: new Date().toISOString(),
            next_attempt_at: null,
            locked_until: null,
            error_message: null
          })
        });
        sent++;
      } catch (error) {
        const attempts = Number(row.attempts || 0) + 1;
        const exhausted = attempts >= 5;
        const delayMinutes = Math.min(360, 5 * (2 ** Math.max(0, attempts - 1)));
        await db("notifications?id=eq." + encodeURIComponent(row.id), {
          method: "PATCH",
          body: JSON.stringify({
            status: "failed",
            attempts,
            error_message: clean(error.message, 250),
            next_attempt_at: exhausted ? null : new Date(Date.now() + delayMinutes * 60000).toISOString(),
            locked_until: null
          })
        });
        failed++;
      }
    }
    return reply(res, 200, { ok: true, processed: rows.length, sent, failed, skipped });
  } catch (error) {
    console.error("Notification retry worker failed:", error.message);
    return reply(res, 503, { error: "Notification retry worker could not complete." });
  }
};
