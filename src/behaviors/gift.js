// What a gift does: one open door for each full year of care.
import {$, $$, file} from './tools.js';

export default function start() {
  const lv = $$('.levels button'), gift = b => { const n = +b.dataset.n, pic = $('#gift'), word = {1: 'One open door, with a person walking through', 2: 'Two open doors, with a person walking through each one', 5: 'Five open doors, with a person walking through each one', 11: 'Eleven open doors, with a person walking through each one'}; lv.forEach(q => q.setAttribute('aria-pressed', q === b)); pic.removeAttribute('srcset'); pic.src = file(`img/p-3d-gift${n}${innerWidth < 820 ? '-m' : ''}.webp`); pic.alt = word[n]; $('#gift-say').innerHTML = `<strong>${n} full ${n === 1 ? 'year' : 'years'} of care</strong>One open door for each New Yorker with a doctor for the year.`; };
  lv.forEach(b => b.addEventListener('click', () => gift(b))); $('#gift-say').innerHTML = '<strong>5 full years of care</strong>One open door for each New Yorker with a doctor for the year.';
}
