const { createRemoteJWKSet, jwtVerify } = require('jose');

function json(res, status, body) {
  res.status(status).setHeader('Content-Type', 'application/json; charset=utf-8').send(body);
}

function requiredEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing server configuration: ${name}`);
  return value;
}

async function getSupabase(path, options = {}) {
  const base = requiredEnv('SUPABASE_URL').replace(/\/$/, '');
  const key = requiredEnv('SUPABASE_SERVICE_ROLE_KEY');
  const response = await fetch(`${base}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      Prefer: options.prefer || 'return=representation',
      ...options.headers
    }
  });
  const text = await response.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!response.ok) {
    const error = new Error(data?.message || data?.hint || 'Database request failed');
    error.status = response.status;
    throw error;
  }
  return data;
}

async function verifyClerkToken(req) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  if (!token) return null;

  const issuer = requiredEnv('CLERK_JWT_ISSUER').replace(/\/$/, '');
  const jwksUrl = process.env.CLERK_JWKS_URL || `${issuer}/.well-known/jwks.json`;
  const jwks = createRemoteJWKSet(new URL(jwksUrl));
  const { payload } = await jwtVerify(token, jwks, { issuer });
  if (!payload.sub) throw new Error('Invalid Clerk session token');
  return { userId: String(payload.sub), claims: payload };
}

function isAdmin(user) {
  if (!user) return false;
  const ids = (process.env.ADMIN_CLERK_USER_IDS || '').split(',').map(x => x.trim()).filter(Boolean);
  return ids.includes(user.userId);
}

function methodNotAllowed(res, allowed) {
  res.setHeader('Allow', allowed.join(', '));
  return json(res, 405, { error: 'Method not allowed' });
}

module.exports = { json, requiredEnv, getSupabase, verifyClerkToken, isAdmin, methodNotAllowed };
