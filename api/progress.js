// Student progress + server-side quiz grading.
const handler = require('../lib/handler');
const { requireRole } = require('../lib/auth');
const db = require('../lib/db');

module.exports = handler(['GET', 'POST'], async (req, res) => {
  const u = requireRole(req, res, 'student'); if (!u) return;
  if (req.method === 'POST') {
    const { question, answer } = req.body || {};
    const q = db.QUESTIONS[question];
    if (!q) return res.status(400).json({ error: 'Unknown question.' });
    const correct = Number(answer) === q.answer;
    await db.recordAttempt(u.id, question, correct);
    return res.json({ correct, ...(await db.progress(u.id)) });
  }
  res.json(await db.progress(u.id));
});
