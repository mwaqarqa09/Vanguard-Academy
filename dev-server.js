// Local dev server that mimics Vercel: clean URLs (/student -> student.html) + /api/* functions.
// Run: node dev-server.js  (Vercel ignores this file in production)
const http = require('http'), fs = require('fs'), path = require('path');
const root = __dirname, PORT = process.env.PORT || 3000;
// Load .env.local if present (same variables as on Vercel)
try { for (const l of fs.readFileSync(path.join(root, '.env.local'), 'utf8').split('\n')) { const m = /^\s*([A-Z_]+)\s*=\s*(.*)\s*$/.exec(l); if (m && m[2]) process.env[m[1]] ??= m[2]; } } catch {}
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json' };
http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname.startsWith('/api/')) {
    const file = path.join(root, path.normalize(url.pathname) + '.js');
    if (!file.startsWith(path.join(root, 'api')) || !fs.existsSync(file)) return res.writeHead(404).end('{}');
    req.query = Object.fromEntries(url.searchParams);
    let body = '';
    req.on('data', c => (body += c)).on('end', () => {
      try { req.body = body ? JSON.parse(body) : {}; } catch { req.body = {}; }
      res.status = c => ((res.statusCode = c), res);
      res.json = o => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(o)); };
      require(file)(req, res);
    });
    return;
  }
  let p = url.pathname === '/' ? '/index.html' : url.pathname;
  if (!path.extname(p)) p += '.html';
  const file = path.join(root, path.normalize(p));
  if (!file.startsWith(root) || !fs.existsSync(file)) return res.writeHead(404).end('Not found');
  res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'text/plain', 'Cache-Control': 'no-cache' });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`Vanguard running at http://localhost:${PORT}`));
