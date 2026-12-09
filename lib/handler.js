// Wraps an API handler: method check + uniform error responses.
module.exports = (methods, fn) => async (req, res) => {
  if (!methods.includes(req.method)) return res.status(405).json({ error: 'Method not allowed' });
  try { await fn(req, res); }
  catch (e) { console.error(e); res.status(500).json({ error: 'Something went wrong. Please try again.' }); }
};
