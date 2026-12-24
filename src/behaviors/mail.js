// Our address is put together in the browser, so address collectors do not find it in the page.
import {$$} from './tools.js';

export default function start() {
  const to = ['contact', 'sozorockfoundation.org'].join(String.fromCharCode(64));
  for (const a of $$('[data-mail]')) { a.href = 'mai' + 'lto:' + to; a.textContent = to; }
}
