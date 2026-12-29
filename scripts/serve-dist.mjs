// Servidor HTTP local, exclusivo para pruebas del resultado estático. No es un servidor de producción.
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { resolve, sep, extname } from 'node:path';
import config from '../astro.config.mjs';

const root = resolve('dist');
const base = config.base;
const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json', '.svg':'image/svg+xml', '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.webp':'image/webp', '.avif':'image/avif', '.woff2':'font/woff2', '.ttf':'font/ttf', '.ico':'image/x-icon' };
if (!existsSync(resolve(root,'index.html'))) throw new Error('Primero ejecuta npm run build');
createServer((req,res) => {
  try {
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
    const url = new URL(req.url ?? '/', 'http://127.0.0.1');
    if (url.pathname === base.slice(0, -1)) { res.writeHead(301, {Location:base}); return res.end(); }
    if (!url.pathname.startsWith(base)) { res.writeHead(404); return res.end('Not found'); }
    let file = resolve(root, decodeURIComponent(url.pathname.slice(base.length)));
    if (file !== root && !file.startsWith(root+sep)) { res.writeHead(403); return res.end(); }
    if (existsSync(file) && statSync(file).isDirectory()) file = resolve(file,'index.html');
    if (!existsSync(file) || !statSync(file).isFile()) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, {'Content-Type':mime[extname(file)] ?? 'application/octet-stream','Cache-Control':'no-store'});
    if (req.method === 'HEAD') return res.end();
    createReadStream(file).on('error',()=>res.destroy()).pipe(res);
  } catch { res.writeHead(400); res.end('Bad request'); }
}).listen(4321,'127.0.0.1',()=>console.log(`Static QA preview: http://127.0.0.1:4321${base}`));
