// The Shelf-Life Test. Answers stay in the browser.
import {$} from './tools.js';

export default function start() {
  const q = ['secret', 'switch', 'day'], life = () => {
    const [s, w, d] = q.map(k => +$('#q-' + k).value), years = n => n + (n === 1 ? ' year' : ' years'), need = s + w, open = need - d;
    $('#o-secret').textContent = s === 50 ? 'A lifetime' : years(s); $('#o-switch').textContent = years(w); $('#o-day').textContent = 'In ' + years(d);
    $('#r-big').textContent = open > 0 ? 'Exposed today' : 'Safe, if you act in time';
    $('#r-say').textContent = open > 0 ? `For ${years(open)} after that day, some data that must stay secret could be read.` : `You have ${years(-open)} to spare.`;
    $('#r-safe').style.flexGrow = Math.min(d, need); $('#r-open').style.flexGrow = Math.max(0, open);
  };
  q.forEach(k => $('#q-' + k).addEventListener('input', life)); life();
}
