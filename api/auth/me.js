const handler = require('../../lib/handler');
const { requireRole } = require('../../lib/auth');
module.exports = handler(['GET'], async (req, res) => { const u = requireRole(req, res); if (u) res.json(u); });
