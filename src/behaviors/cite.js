// Copy a citation.
import {$, $$} from './tools.js';

export default function start() {
  for (const b of $$('[data-copy]')) b.addEventListener('click', async () => { const box = b.closest('.cite'), t = $('blockquote', box); try { await navigator.clipboard.writeText(t.textContent); $('.said', box).textContent = 'Copied.'; } catch { getSelection().selectAllChildren(t); $('.said', box).textContent = 'Selected. Press Control or Command and C to copy.'; } });
}
