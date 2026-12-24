// Who you are: one door at a time.
import {$$} from './tools.js';

export default function start() {
  const wb = $$('[data-way]'), ways = $$('.way .hub');
  wb.forEach((b, i) => b.addEventListener('click', () => { wb.forEach(q => q.setAttribute('aria-pressed', q === b)); ways.forEach((w, n) => { w.hidden = n !== i; }); }));
}
