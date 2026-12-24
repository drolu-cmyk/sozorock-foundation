// After the build: the finished site is copied to dist/client, the folder the release publishes.
// Every script moves out of the page into a file of its own, so the site can refuse any script it did not ship.
import {createHash} from 'node:crypto';
import {cpSync, mkdirSync, readdirSync, readFileSync, writeFileSync} from 'node:fs';
import {dirname, join, relative} from 'node:path';

const from = 'out', to = 'dist/client';
// Next also writes page data for in-app navigation (.txt). Every link here opens a finished page, so that data stays behind.
const plain = /^(robots|llms|[0-9a-f]{32}|\.well-known\/security|licenses\/.*)\.txt$/;
const files = readdirSync(from, {recursive: true, withFileTypes: true}).filter(f => f.isFile()).map(f => relative(from, join(f.parentPath, f.name)));

let n = 0;
for (const f of files) {
  if (f.endsWith('.txt') && !plain.test(f)) continue;
  mkdirSync(dirname(join(to, f)), {recursive: true});
  if (!f.endsWith('.html')) { cpSync(join(from, f), join(to, f)); continue; }
  let code = '';
  const html = readFileSync(join(from, f), 'utf8').replace(/<script(?![^>]*\bsrc=)(?![^>]*ld\+json)[^>]*>([\s\S]*?)<\/script>/g, (_, js) => { code += js + ';\n'; return ''; });
  const name = `/_next/static/page/${createHash('sha256').update(code).digest('hex').slice(0, 20)}.js`;
  mkdirSync(join(to, '_next/static/page'), {recursive: true});
  writeFileSync(join(to, name), code);
  writeFileSync(join(to, f), html.replace('</body>', () => `<script src="${name}"></script></body>`));
  n++;
}

// The Sites package serves the same finished pages.
for (const d of ['dist/server', 'dist/.openai']) mkdirSync(d, {recursive: true});
cpSync('worker/index.js', 'dist/server/index.js');
cpSync('.openai/hosting.json', 'dist/.openai/hosting.json');
console.log(n, 'pages in', to);
