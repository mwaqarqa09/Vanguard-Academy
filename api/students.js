const crypto = require('crypto');
const handler = require('../lib/handler');
const { requireRole } = require('../lib/auth');
const db = require('../lib/db');

module.exports = handler(['GET', 'POST'], async (req, res) => {
  if (!requireRole(req, res, 'admin')) return;
  if (req.method === 'GET') return res.json(await db.listStudents());
  const { name, email, track } = req.body || {};
  if (!name || !/^\S+@\S+\.\S+$/.test(email || '') || !db.TOTAL_LESSONS[track]) return res.status(400).json({ error: 'Enter a name, a valid email and a track.' });
  const tempPassword = crypto.randomBytes(6).toString('base64url'); // shown once to the admin
  try { await db.createStudent({ name: String(name).trim(), email, track, password: tempPassword }); }
  catch (e) { if (e.code === '23505') return res.status(409).json({ error: 'A user with this email already exists.' }); throw e; }
  res.status(201).json({ ok: true, tempPassword });
});
