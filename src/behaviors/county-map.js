// The county map: three measures for each of the 62 counties.
import {$, $$, press} from './tools.js';
import NY from './counties.json';

export default function start() {

  const {box, c} = NY, svg = $('#ny'), pick = $('#pick-county'), ms = $$('[data-m]'), dots = $$('#told-dots use');
  const words = ['have been told they have diabetes', 'lack a reliable ride', 'ages 18 to 64 have no health insurance'];
  let m = 0, at = c.findIndex(r => r[1] === 'Albany');
  svg.setAttribute('viewBox', box); svg.innerHTML = c.map((r, i) => `<path d="${r[6]}" data-i="${i}"><title>${r[1]}</title></path>`).join(''); const paths = $$('path', svg);
  pick.innerHTML = c.map((r, i) => `<option value="${i}">${r[1]}</option>`).join('');
  const draw = () => {
    const vals = c.map(r => r[3 + m][0]), sorted = [...vals].sort((a, b) => a - b), lo = sorted[0], hi = sorted.at(-1), cut = [.2, .4, .6, .8].map(q => sorted[Math.floor(q * sorted.length)]);
    paths.forEach(p => { const i = +p.dataset.i; p.setAttribute('class', 'v' + cut.filter(x => vals[i] >= x).length + (i === at ? ' me' : '')); }); svg.append(paths.find(p => +p.dataset.i === at));
    const r = c[at], [v, a, b] = r[3 + m], n = Math.round(v), rank = vals.filter(x => x > v).length + 1;
    dots.forEach((d, i) => d.classList.toggle('on', i < n)); $('#told-dots svg').setAttribute('aria-label', `${n} of every 100 adults`);
    $('#told-say').innerHTML = `<strong>About ${n} of every 100 adults</strong>${m < 2 ? 'in ' + r[1] + ' County ' + words[m] : 'in ' + r[1] + ' County, ' + words[2]}. Estimate ${v}%, likely range ${a}% to ${b}%. Across New York counties: ${lo}% to ${hi}%.`;
    $('#lo').textContent = lo + '%'; $('#hi').textContent = hi + '%'; pick.value = at; $('#told-link').href = `https://health.sozorockfoundation.org/explore?kind=county&geoid=${r[0]}`; $('#told-link').textContent = `Open ${r[1]} County’s full profile`;
  };
  $$('.scale i').forEach((e, i) => e.classList.add('v' + i));
  svg.addEventListener('click', e => { const p = e.target.closest('path'); if (p) { at = +p.dataset.i; draw(); } });
  pick.addEventListener('change', () => { at = +pick.value; draw(); }); ms.forEach(b => b.addEventListener('click', () => { press(ms, b); m = +b.dataset.m; draw(); })); draw();
}
