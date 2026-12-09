const handler = require('../lib/handler');
const { requireRole } = require('../lib/auth');
const db = require('../lib/db');
module.exports = handler(['GET'], async (req, res) => { if (requireRole(req, res, 'admin')) res.json(await db.stats()); });
