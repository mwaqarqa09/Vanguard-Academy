// Password hashing (scrypt) and signed session cookies (HMAC). No external dependencies.
const crypto = require('crypto');

// Prefer AUTH_SECRET. The fallback keeps the demo portals usable when it is not set yet.
const SECRET = process.env.AUTH_SECRET || 'local-dev-secret-change-me';

function hash(password, salt = crypto.randomBytes(16).toString('hex')) {
  return salt + ':' + crypto.scryptSync(password, salt, 32).toString('hex');
}

function verify(password, stored) {
  const [salt, h] = String(stored || '').split(':');
  if (!salt || !h || !/^[0-9a-f]+$/i.test(h)) return false;
  const actual = Buffer.from(h, 'hex');
  const expected = crypto.scryptSync(password, salt, 32);
  if (actual.length !== expected.length) return false;
  return crypto.timingSafeEqual(actual, expected);
}

function mac(body) {
  if (!SECRET) throw new Error('AUTH_SECRET environment variable is not set');
  return crypto.createHmac('sha256', SECRET).update(body).digest('base64url');
}

function sign(payload, hours = 8) {
  const body = Buffer.from(JSON.stringify({ ...payload, exp: Date.now() + hours * 3600e3 })).toString('base64url');
  return body + '.' + mac(body);
}

function readSession(req) {
  const m = /(?:^|;\s*)vea=([^;]+)/.exec(req.headers.cookie || '');
  if (!m) return null;
  const [body, sig] = m[1].split('.');
  if (!body || !sig) return null;
  const expected = mac(body);
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  const p = JSON.parse(Buffer.from(body, 'base64url').toString());
  return p.exp > Date.now() ? p : null;
}

function setSession(res, token, hours = 8) {
  const secure = process.env.VERCEL ? 'Secure; ' : '';
  res.setHeader('Set-Cookie', `vea=${token || ''}; Path=/; HttpOnly; SameSite=Lax; ${secure}Max-Age=${token ? hours * 3600 : 0}`);
}

// Returns the signed-in user, or sends 401/403 and returns null.
function requireRole(req, res, ...roles) {
  const u = readSession(req);
  if (!u) { res.status(401).json({ error: 'Please sign in.' }); return null; }
  if (roles.length && !roles.includes(u.role)) { res.status(403).json({ error: 'You do not have access to this.' }); return null; }
  return u;
}

module.exports = { hash, verify, sign, readSession, setSession, requireRole };
