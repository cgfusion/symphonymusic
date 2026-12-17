// Tiny dependency-free static server for local preview: `npm run serve` -> http://localhost:8080
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const base = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(base, 'site');
const adminRoot = path.join(base, 'admin'); // private: served locally only, never deployed
const port = process.env.PORT || 8080;
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain', '.json': 'application/json' };

http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const isAdmin = p === '/admin' || p.startsWith('/admin/');
  if (p === '/admin') { res.writeHead(301, { Location: '/admin/' }).end(); return; }
  const dir = isAdmin ? adminRoot : root;
  const file = path.normalize(path.join(dir, isAdmin ? p.slice('/admin'.length) : p));
  if (!file.startsWith(dir)) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' }).end(data);
  });
}).listen(port, '127.0.0.1', () => console.log(`Site: http://localhost:${port}   Admin (local only): http://localhost:${port}/admin/`));
