// Opens every finished page in a real browser, on a computer and a phone, under the live site's security policy.
// It fails on an access problem, a script error, a blocked or missing file, a missing picture or a page wider than the screen.
// Needs playwright-core and axe-core, which the audit workflow installs for itself: node scripts/audit-pages.mjs [address]
import {createRequire} from 'node:module';
import {mkdirSync, readFileSync} from 'node:fs';
import {APP_ROUTES} from '../worker/index.js';

const need = createRequire(import.meta.url), load = names => { for (const n of names) try { return need(n); } catch {} throw new Error('Install ' + names[0]); };
const {chromium} = load(['playwright-core', 'playwright']);
const axe = readFileSync(process.env.AXE || need.resolve('axe-core/axe.min.js'), 'utf8');
const base = process.argv[2] || 'http://127.0.0.1:4173', shots = 'audit-output', problems = [];
mkdirSync(shots, {recursive: true});
const browser = await chromium.launch(process.env.CHROME_CHANNEL ? {channel: process.env.CHROME_CHANNEL} : {});
for (const width of [1440, 390]) {
  const context = await browser.newContext({viewport: {width, height: 900}, hasTouch: width < 500, isMobile: width < 500, reducedMotion: 'reduce'});
  const page = await context.newPage();
  let at = '';
  const say = text => problems.push(`${at} at ${width}: ${text}`);
  page.on('pageerror', e => say('script error, ' + e.message));
  page.on('console', m => m.type() === 'error' && !(at === '/not-a-page' && /404/.test(m.text())) && say('console, ' + m.text()));
  page.on('response', r => r.status() >= 400 && at !== '/not-a-page' && say(`${r.status()} ${r.url()}`));
  for (const route of [...APP_ROUTES, '/not-a-page']) {
    at = route;
    await page.goto(base + route, {waitUntil: 'load'});
    const found = await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); }
      scrollTo(0, 0); await new Promise(r => setTimeout(r, 300));
      return {over: document.documentElement.scrollWidth - innerWidth, broken: [...document.images].filter(i => i.complete && !i.naturalWidth).map(i => i.src), h1: document.querySelectorAll('h1').length};
    });
    if (found.over > 0) say(`wider than the screen by ${found.over} pixels`);
    if (found.broken.length) say('missing pictures, ' + found.broken.join(' '));
    if (found.h1 !== 1) say(`${found.h1} main headings`);
    // The checker runs outside the page's own policy, so the policy stays as strict as it is live.
    await (await context.newCDPSession(page)).send('Runtime.evaluate', {expression: axe + ';0'});
    for (const v of await page.evaluate(() => window.axe.run(document, {runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']}).then(r => r.violations.map(v => `${v.id} (${v.impact}): ${v.nodes.slice(0, 3).map(n => n.target.join(' ')).join(' | ')}`)))) say('access, ' + v);
    await page.screenshot({path: `${shots}/${(route === '/' ? 'home' : route.slice(1).replaceAll('/', '-'))}-${width}.png`, fullPage: true});
  }
  await context.close();
}
await browser.close();
console.log(problems.length ? problems.join('\n') : `${APP_ROUTES.size + 1} pages clean at both widths`);
process.exitCode = problems.length ? 1 : 0;
