const handler = require('../../lib/handler');
const { verify, sign, setSession } = require('../../lib/auth');
const db = require('../../lib/db');

module.exports = handler(['POST'], async (req, res) => {
  const { email, password, role } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Enter your email and password.' });
  const u = await db.userByEmail(email);
  if (!u || !verify(password, u.password_hash)) return res.status(401).json({ error: 'Invalid email or password.' });
  // Note: there is no parent role (independent parent login is not implemented).
  if (role && u.role !== role) return res.status(403).json({ error: `This account cannot sign in to the ${role} portal.` });
  await db.touch(u.id);
  const hours = req.body.remember ? 24 * 30 : 8; // "Remember me" keeps the session for 30 days
  setSession(res, sign(db.publicUser(u), hours), hours);
  res.json({ ok: true, ...db.publicUser(u) });
});
