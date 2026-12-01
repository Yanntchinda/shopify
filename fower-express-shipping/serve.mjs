import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('.', import.meta.url)));
const PORT = Number(process.env.PORT || 4391);
const TYPES = { '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp' };
http.createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const file = resolve(ROOT, `.${pathname === '/' ? '/index.html' : pathname}`);
    if (file !== ROOT && !file.startsWith(ROOT + sep)) throw new Error('forbidden');
    const info = await stat(file);
    if (!info.isFile()) throw new Error('not a file');
    const headers = { 'Content-Type':TYPES[extname(file)] || 'application/octet-stream','Cache-Control':'no-store','Accept-Ranges':'bytes' };
    const range = req.headers.range;
    if (range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (!match) { res.writeHead(416, { 'Content-Range':`bytes */${info.size}` }); return res.end(); }
      let start = match[1] ? Number(match[1]) : Math.max(0, info.size - Number(match[2]));
      let end = match[2] ? Number(match[2]) : info.size - 1;
      if (start >= info.size || end < start) { res.writeHead(416, { 'Content-Range':`bytes */${info.size}` }); return res.end(); }
      end = Math.min(end, info.size - 1);
      headers['Content-Range'] = `bytes ${start}-${end}/${info.size}`;
      headers['Content-Length'] = end - start + 1;
      res.writeHead(206, headers);
      return res.end(req.method === 'HEAD' ? undefined : (await readFile(file)).subarray(start, end + 1));
    }
    headers['Content-Length'] = info.size;
    res.writeHead(200, headers);
    res.end(req.method === 'HEAD' ? undefined : await readFile(file));
  } catch {
    res.writeHead(404, { 'Content-Type':'text/plain; charset=utf-8' });
    res.end('Fichier introuvable');
  }
}).listen(PORT, '0.0.0.0', () => console.log(`Fower Express Shipping preview on http://0.0.0.0:${PORT}`));
