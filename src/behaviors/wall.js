// One thing at a time: a list on the left, what it opens on the right, or underneath on a phone.
import {$$, calm} from './tools.js';

export default function start() {
  for (const w of $$('.wall')) { const bs = $$('button', w); bs.forEach(b => b.addEventListener('click', () => { const small = matchMedia('(max-width: 999px)').matches, was = b.getAttribute('aria-expanded') === 'true'; if (was && !small) return; bs.forEach(q => { const on = q === b && !was; q.setAttribute('aria-expanded', on); document.getElementById(q.getAttribute('aria-controls')).hidden = !on; }); if (small) b.scrollIntoView({block: 'nearest', behavior: calm ? 'instant' : 'smooth'}); })); }
}
