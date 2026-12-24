// A plain local server for looking at the finished pages under the live site's own security policy: node scripts/serve.mjs [folder] [port]
import {createServer} from 'node:http';
import {createReadStream, existsSync, readFileSync, statSync} from 'node:fs';
import {extname, join, normalize} from 'node:path';
import {createGzip} from 'node:zlib';

const [dir = 'dist/client', port = 4173] = process.argv.slice(2);
const policy = readFileSync(new URL('../infra/cloudformation/parent-cloudfront.yml', import.meta.url), 'utf8').match(/ContentSecurityPolicy: "([^"]+)"/)[1].replace('; upgrade-insecure-requests', '');
const types = {'.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.vtt': 'text/vtt; charset=utf-8', '.pdf': 'application/pdf'};
const isFile = f => existsSync(f) && statSync(f).isFile();
createServer((q, r) => {
  const path = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  let f = [path, path + '.html', join(path, 'index.html')].map(p => join(dir, p)).find(isFile), code = 200;
  if (!f) { f = join(dir, '404.html'); code = 404; if (!isFile(f)) { r.writeHead(404); return r.end(); } }
  const type = types[extname(f)] || 'application/octet-stream', size = statSync(f).size, head = {'Content-Type': type, 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': policy};
  const range = /bytes=(\d+)-(\d*)/.exec(q.headers.range || '');
  if (range) { const a = +range[1], b = range[2] ? +range[2] : size - 1; r.writeHead(206, {...head, 'Content-Range': `bytes ${a}-${b}/${size}`, 'Content-Length': b - a + 1, 'Accept-Ranges': 'bytes'}); return createReadStream(f, {start: a, end: b}).pipe(r); }
  if (/text|javascript|json|xml|svg/.test(type) && /gzip/.test(q.headers['accept-encoding'] || '')) { r.writeHead(code, {...head, 'Content-Encoding': 'gzip'}); return createReadStream(f).pipe(createGzip()).pipe(r); }
  r.writeHead(code, {...head, 'Content-Length': size, 'Accept-Ranges': 'bytes'}); createReadStream(f).pipe(r);
}).listen(+port, () => console.log('http://localhost:' + port));
