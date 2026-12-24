// Forms: checked in the browser, then sent to the Foundation's own message service on this same address.
import {$, $$} from './tools.js';

// The service takes one shape for every form: who is writing, where they are, and one message that carries every answer.
const body = f => {
  const v = n => ($(`[name=${n}]`, f)?.value || '').trim(), rest = $$('select, textarea, input', f).filter(q => !['name', 'email', 'website'].includes(q.name) && q.value.trim());
  const list = f.id === 'sub', title = list ? 'Email list' : $('h2', f).textContent;
  return {
    name: v('name') || 'Email subscriber', email: v('email'), role: v('who') || 'Individual or family', organization: 'Not given', stateOrCounty: v('place') || 'Not given', inquiryType: 'Partner with us', website: v('website'), consent: true,
    message: list ? 'Please add me to the email list for new insights, research and event invitations.' : [`${title} (${location.pathname})`, ...rest.map(q => `${$(`label[for="${q.id}"]`, f).textContent}: ${q.value.trim()}`)].join('\n').slice(0, 1990)
  };
};
const choice = {get: () => { try { return sessionStorage.getItem('choice') || ''; } catch { return ''; } }, set: v => { try { v ? sessionStorage.setItem('choice', v) : sessionStorage.removeItem('choice'); } catch {} }};

export default function start() {
  for (const f of $$('form[data-form]')) f.addEventListener('submit', async e => {
    e.preventDefault();
    if ($('[name=website]', f).value) return; // only software fills in the hidden field
    const n = $('[name=name]', f), m = $('[name=email]', f), said = $('.said', f), button = $('.btn', f);
    const t = $('textarea[required]', f);
    const bad = n && !n.value.trim() ? n : !m.value || !m.checkValidity() ? m : t && !t.value.trim() ? t : null;
    for (const q of [n, m, t]) if (q) { q.toggleAttribute('aria-invalid', q === bad); if (q === bad) q.setAttribute('aria-invalid', 'true'); }
    if (bad) { said.textContent = bad === n ? 'Enter your full name.' : bad === t ? 'Write your message.' : 'Enter an email address, such as name@example.org.'; bad.focus(); return; }
    button.disabled = true; said.textContent = 'Sending.';
    try {
      const r = await fetch('/api/contact', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body(f))});
      if (r.status === 429) { said.textContent = 'You have sent several messages in the last hour. Please try again later.'; button.disabled = false; return; }
      if (!r.ok) throw 0; f.reset(); said.textContent = f.id === 'sub' ? 'Thank you. We have your request.' : 'Thank you. We have your message and will reply by email.';
    } catch { said.textContent = 'We could not send this just now. Please try again in a few minutes.'; }
    button.disabled = false;
  });
  // A link that already knows the topic fills in the form it leads to, on this page or the next.
  const fill = v => { for (const s of $$('#build-area, #seat-topic')) if ([...s.options].some(o => o.text === v)) { s.value = v; choice.set(''); } };
  document.addEventListener('click', e => { const a = e.target.closest('[data-area],[data-topic]'); if (a) { choice.set(a.dataset.area || a.dataset.topic); fill(choice.get()); } });
  fill(choice.get());
}
