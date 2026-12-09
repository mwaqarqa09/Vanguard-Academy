// Live lesson scheduling. Lessons use external meeting links (Zoom/Meet/Teams), not native video.
const handler = require('../lib/handler');
const { requireRole } = require('../lib/auth');
const db = require('../lib/db');

module.exports = handler(['GET', 'POST'], async (req, res) => {
  if (req.method === 'GET') {
    const u = requireRole(req, res); if (!u) return;
    return res.json(await db.listSessions(u.role === 'admin' ? null : u.track));
  }
  const u = requireRole(req, res, 'teacher', 'admin'); if (!u) return;
  const { title, track, link } = req.body || {};
  const day = Number(req.body?.day), hour = Number(req.body?.hour);
  // Teachers may only schedule their assigned course.
  if (u.role === 'teacher' && track !== u.track) return res.status(403).json({ error: `You can only schedule lessons for your assigned course (Track ${u.track}).` });
  if (!title || String(title).length > 120) return res.status(400).json({ error: 'Enter a lesson title (max 120 characters).' });
  if (!/^https:\/\/\S+$/.test(link || '')) return res.status(400).json({ error: 'Enter a valid https meeting link.' });
  if (!(day >= 0 && day <= 4) || !(hour >= 7 && hour <= 21)) return res.status(400).json({ error: 'Choose a valid day and time.' });
  res.status(201).json(await db.createSession({ title: String(title).trim(), track, day, hour, link, teacher_id: u.id }));
});
