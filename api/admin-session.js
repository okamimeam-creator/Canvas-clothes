const crypto = require("crypto");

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
function b64(value) {
  return Buffer.from(value).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
function sign(value, secret) {
  return crypto.createHmac("sha256", secret).update(value).digest("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
module.exports = async function handler(req, res) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return reply(res, 405, { error: "Method not allowed" }); }
  if (!allowedOrigin(req)) return reply(res, 403, { error: "Origin not allowed" });
  const email = String(req.body?.email || "").trim().toLowerCase();
  const passcode = String(req.body?.passcode || "");
  const expectedEmail = String(process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const expectedPasscode = process.env.ADMIN_PASSCODE || "";
  const secret = process.env.ADMIN_SESSION_SECRET || "";
  if (!expectedEmail || !expectedPasscode || secret.length < 32) {
    return reply(res, 503, { error: "Admin sign-in is not configured on the server yet. Set ADMIN_EMAIL, ADMIN_PASSCODE and ADMIN_SESSION_SECRET in Vercel." });
  }
  const passHash = crypto.createHash("sha256").update(passcode).digest();
  const expectedHash = crypto.createHash("sha256").update(expectedPasscode).digest();
  if (email !== expectedEmail || passHash.length !== expectedHash.length || !crypto.timingSafeEqual(passHash, expectedHash)) {
    return reply(res, 401, { error: "Incorrect admin email or passcode." });
  }
  const now = Math.floor(Date.now() / 1000);
  const payload = b64(JSON.stringify({ sub: email, role: "admin", iat: now, exp: now + 8 * 60 * 60 }));
  const token = payload + "." + sign(payload, secret);
  return reply(res, 200, { ok: true, token, email, expiresAt: new Date((now + 8 * 60 * 60) * 1000).toISOString() });
};
