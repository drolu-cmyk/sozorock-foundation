// Figures light up once, when they come into view.
import {$$, calm} from './tools.js';

export default function start() {
  if (!calm && 'IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('wait'); io.unobserve(e.target); } }), {threshold: .35}); $$('.glance>div').forEach(d => { d.classList.add('wait'); io.observe(d); }); }
}
