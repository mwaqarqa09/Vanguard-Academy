// Sign out: clears the session cookie. GET redirects to the sign-in page for the user's portal,
// so signing out never depends on page scripts; POST returns JSON for API clients.
const handler = require('../../lib/handler');
const { setSession, readSession } = require('../../lib/auth');
module.exports = handler(['GET', 'POST'], async (req, res) => {
  const role = readSession(req)?.role;
  setSession(res, null);
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET') { res.statusCode = 302; res.setHeader('Location', role ? `/login?role=${role}` : '/login'); return res.end(); }
  res.json({ ok: true });
});
