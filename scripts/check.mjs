// Reads every finished page: links and sections that lead nowhere, words the Foundation does not publish, and private details.
import {existsSync, readFileSync} from 'node:fs';
import {APP_ROUTES} from '../worker/index.js';

const file = r => `dist/client${r === '/' ? '/index' : r}.html`, html = Object.fromEntries([...APP_ROUTES].map(r => [r, readFileSync(file(r), 'utf8')])), bad = [];
const never = [/\bproof\b|\bprove[sd]?\b/i, /Google Scholar|ORCID|scholar\.google|linkedin\.com/i, /Athabasca|\bCanad(a|ian)\b/i, /Attorney General|Charities Bureau|(our|latest|request) annual report/i, /lorem ipsum|\bTODO\b|placeholder text|draft for approval|review copy/i, /\b(sponsor (a|an|our|us|this)|become a sponsor)\b/i, /up to 25\b|\$108,000/i, /SozoRock Health\b/, /@(gmail|sozorockfoundation\.org\.)/i, /oluadeyemo@/i];
for (const [r, h] of Object.entries(html)) {
  const text = h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<sup class="r">®<\/sup>/g, '®').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
  if (!r.endsWith('/full-review')) for (const n of never) { const m = n.exec(text); if (m) bad.push(`${r}: "${text.slice(Math.max(0, m.index - 40), m.index + 50)}"`); }
  for (const [, link] of h.matchAll(/<a\b[^>]*?href="([^"]+)"/g)) {
    if (/^(https:|mailto:)/.test(link)) continue;
    if (/^http:/.test(link)) { bad.push(`${r}: not secure ${link}`); continue; }
    const [path, id] = link.split('#'), to = path || r;
    if (!html[to] && !existsSync('dist/client' + to)) bad.push(`${r}: broken link ${link}`);
    else if (id && html[to] && !html[to].includes(`id="${id}"`) && !/^region-/.test(id)) bad.push(`${r}: no section ${link}`);
  }
}
console.log(bad.length ? bad.join('\n') : `${APP_ROUTES.size} pages: links, sections and words are clean`);
process.exitCode = bad.length ? 1 : 0;
