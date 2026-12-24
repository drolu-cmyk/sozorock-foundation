// The menu, the footer groups on a phone, and the header over a dark opening.
import {$, $$} from './tools.js';

export default function start() {
  const menu = $('#menu'), nav = $('#nav'), root = document.documentElement, top = $('main section');
  const set = on => { menu.setAttribute('aria-expanded', on); nav.classList.toggle('on', on); menu.setAttribute('aria-label', on ? 'Close menu' : 'Menu'); };
  const drops = $$('.drop button'), shut = b => drops.forEach(d => d !== b && d.setAttribute('aria-expanded', false)), close = () => { shut(); set(false); };
  menu.addEventListener('click', () => set(menu.getAttribute('aria-expanded') !== 'true'));
  for (const b of drops) b.addEventListener('click', () => { shut(b); b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'); });
  document.addEventListener('click', e => { if (!e.target.closest('header')) close(); });
  addEventListener('keydown', e => { if (e.key !== 'Escape') return; const b = drops.find(d => d.getAttribute('aria-expanded') === 'true'); if (b) { shut(); b.focus(); } else if (nav.classList.contains('on')) { set(false); menu.focus(); } });

  // Footer groups open one by one on a phone.
  for (const b of $$('.fh button')) b.addEventListener('click', () => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'));


  // The header matches a dark opening until it has scrolled away. On Home, the town looks after this.
  if (top && !$('#stage')) { const shade = () => root.classList.toggle('night', top.matches('.navy') && scrollY < top.offsetHeight - 80); addEventListener('scroll', shade, {passive: true}); addEventListener('resize', shade); shade(); }
}
