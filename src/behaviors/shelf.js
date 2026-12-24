// The research shelf, by reader.
import {$, $$, press} from './tools.js';

export default function start() {
  const shelf = $('#shelf'), picks = $$('[data-pick]');
  picks.forEach(b => b.addEventListener('click', () => { press(picks, b); const k = b.dataset.pick; let n = 0; for (const li of shelf.children) { li.hidden = !!k && !li.dataset.who.split(' ').includes(k); n += !li.hidden; } $('#shelf-say').textContent = `${n} shown for ${b.textContent}`; }));
}
