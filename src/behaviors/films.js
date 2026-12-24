// Films start only when asked, one at a time.
import {$, $$, calm} from './tools.js';

export default function start() {
  const all = $$('[data-film]').map(f => ({f, v: $('video', f), b: $('button', f)}));
  // Apple devices get the H.264 copy, which every iPhone plays. Any browser that stumbles on AV1 falls back to it.
  const apple = /Apple/.test(navigator.vendor);
  const plain = v => { const s = $('source:last-of-type', v); if (s && !v.src) v.src = s.src; };
  const play = ({f, v}) => { if (apple) plain(v); f.classList.add('on'); v.controls = true; v.play().catch(() => {}); v.focus({preventScroll: true}); };
  for (const one of all) {
    const {f, v, b} = one;
    b.addEventListener('click', () => play(one));
    v.addEventListener('error', () => { if (v.src) return; plain(v); v.play().catch(() => {}); });
    v.addEventListener('play', () => all.forEach(o => o.v !== v && o.v.pause()));
    v.addEventListener('ended', () => { f.classList.remove('on'); v.controls = false; v.load(); });
  }
  const go = el => el.scrollIntoView({behavior: calm ? 'instant' : 'smooth', block: 'center'});
  // "Watch our film" starts the film on this page. "More films" plays the chosen one in the same large player.
  for (const a of $$('[data-watch]')) a.addEventListener('click', e => {
    const one = all[0], pic = $('img', a); if (!one) return; e.preventDefault();
    if (pic) {
      const [plainCopy, small] = ['.mp4', '-av1.mp4'].map(x => pic.src.replace(/\.webp$/, x)), len = $('small', a).textContent, name = $('b', a).textContent, [av1, h264] = $$('source', one.v);
      one.v.pause(); one.v.removeAttribute('src'); av1.src = small; h264.src = plainCopy; one.v.poster = pic.src; one.v.title = name; $('small', one.b).textContent = len; one.b.setAttribute('aria-label', `Play the film ${len}: ${name}`); one.v.load();
    }
    go(one.f); play(one);
  });
}
