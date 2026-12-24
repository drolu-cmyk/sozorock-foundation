// AI Lab: six small demonstrations. Nothing leaves the page.
import {$, $$, calm, press, file} from './tools.js';

export default function start() {

  const st = $('#lab-stage'), tabs = $$('[data-demo]'); let ts = [];
  const later = (ms, f) => calm ? f() : ts.push(setTimeout(f, ms)), again = k => `<p class="act foot-act"><button class="btn quiet" type="button" data-again="${k}">Watch it again</button></p>`;
  const S = {
    agent() {
      st.innerHTML = `<p class="you">Fill Saturday’s food pantry shifts.</p><ul class="did">${['Read the sign-up sheet', 'Found 3 open shifts', 'Matched 3 volunteers who are free', 'Wrote a message to each one'].map(t => `<li>${t}</li>`).join('')}</ul><div class="gate hid" role="status"><b>Send these 3 messages?</b><p>The agent stops here. You decide.</p><p class="act"><button class="btn" type="button" id="yes">Yes, send them</button><button class="btn quiet" type="button" id="no">No, let me edit</button></p></div>`;
      const gate = $('.gate', st); $$('.did li', st).forEach((li, i) => later(600 + i * 750, () => li.classList.add('ok'))); later(3700, () => gate.classList.remove('hid'));
      const end = (h, p) => () => { gate.innerHTML = `<b>${h}</b><p>${p}</p><p class="act"><button class="btn quiet" type="button" data-again="agent">Watch it again</button></p>`; };
      $('#yes').onclick = end('Sent. You made the call.', 'Every step is logged, so the next coordinator can see what happened.'); $('#no').onclick = end('Stopped. Nothing was sent.', 'Change a name or a word, then ask again.');
    },
    voice() {
      const L = [['Spanish', 'es', '¿A qué hora abre la clínica?'], ['French', 'fr', 'À quelle heure ouvre la clinique ?'], ['Arabic', 'ar', 'متى تفتح العيادة؟'], ['Chinese', 'zh', '诊所几点开门？']];
      st.innerHTML = `<p class="heard">You say: “What time does the clinic open?”</p><div class="wave" aria-hidden="true">${Array.from({length: 36}, (_, i) => `<i style="--k:${i % 7};--h:${(.3 + .7 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .6))).toFixed(2)}"></i>`).join('')}</div><p class="said-in" role="status"></p><div class="foot-act"><p class="heard" style="margin-bottom:14px">They hear it in</p><div class="chips" style="display:flex;flex-wrap:wrap">${L.map((l, i) => `<button type="button" aria-pressed="${!i}">${l[0]}</button>`).join('')}</div></div>`;
      const out = $('.said-in', st), bs = $$('.chips button', st), say = i => { ts.forEach(clearTimeout); ts = []; press(bs, bs[i]); out.textContent = ''; st.classList.add('talking'); out.lang = L[i][1]; out.dir = L[i][1] === 'ar' ? 'rtl' : 'ltr'; const w = L[i][2].split(L[i][1] === 'zh' ? '' : ' '), j = L[i][1] === 'zh' ? '' : ' '; calm ? out.textContent = L[i][2] : w.forEach((_, n) => later(700 + n * 210, () => { out.textContent = w.slice(0, n + 1).join(j); })); later(1200 + w.length * 210, () => st.classList.remove('talking')); };
      bs.forEach((b, i) => b.onclick = () => say(i)); say(0);
    },
    video() {
      const F = [['c5', 'Shot 1. The question'], ['c3', 'Shot 2. The room fills'], ['c4', 'Shot 3. People get to work'], ['c2', 'Shot 4. The doors stay open']];
      st.innerHTML = `<p class="you">Make a 30-second film for our community forum.</p><div class="reel">${F.map(f => `<img src="${file(`img/${f[0]}.webp`)}" alt="">`).join('')}<p></p></div><label class="heard" for="scrub" style="margin:0">Drag through the film</label><input id="scrub" type="range" min="0" max="299" value="0"><p class="heard">Next: add a voice, captions and a label that says it was made with AI.</p>`;
      const im = $$('.reel img', st), r = $('#scrub'), show = () => { const i = Math.min(3, Math.floor(r.value / 75)); im.forEach((q, k) => q.classList.toggle('now', k === i)); $('.reel p', st).textContent = F[i][1]; r.setAttribute('aria-valuetext', F[i][1]); };
      r.oninput = () => { ts.forEach(clearTimeout); ts = []; show(); }; show(); if (!calm) for (let k = 1; k < 100; k++) later(k * 80, () => { r.value = k * 3; show(); });
    },
    app() {
      const O = ['Add a language choice', 'Make the text larger', 'Ask how many people'];
      st.innerHTML = `<p class="you">Make a sign-up page for our garden day.</p><div class="build"><div><p class="heard" style="margin-bottom:16px">Keep talking to it.</p><div class="chips">${O.map(o => `<button type="button" aria-pressed="false">${o}</button>`).join('')}</div></div><div class="phone" role="img" aria-label="The page it built"></div></div>`;
      const on = [0, 0, 0], ph = $('.phone', st), draw = () => { ph.className = 'phone' + (on[1] ? ' big' : ''); ph.innerHTML = `${on[0] ? '<div class="lang"><span>English</span><span>Español</span><span>العربية</span></div>' : ''}<b>Community garden day</b><span>Saturday, 10 am. Tools provided.</span><div class="f">Your name</div><div class="f">Your email</div>${on[2] ? '<div class="f">How many people?</div>' : ''}<div class="go2">Save my spot</div>`; };
      $$('.chips button', st).forEach((b, i) => b.onclick = () => { on[i] ^= 1; b.setAttribute('aria-pressed', !!on[i]); draw(); }); draw();
    },
    research() {
      const C = [['41% of people who use AI have tried an agent.', 'Menlo Ventures, State of Consumer AI, September 2026'], ['53% of U.S. employees use AI at work.', 'Gallup, August 2026'], ['26% say their employer has a clear plan for it.', 'Gallup, August 2026']];
      st.innerHTML = `<p class="you">How are people using AI at work? Show your sources.</p><ul class="claims">${C.map(c => `<li>${c[0]}<small>${c[1]}</small></li>`).join('')}<li class="bad"><span>“AI agents never make mistakes.”<small>No source found.</small></span><button class="btn" type="button">Remove it</button></li></ul><p class="heard" role="status"></p>`;
      $('.bad .btn', st).onclick = () => { $('.bad', st).remove(); $('.heard', st).innerHTML = 'Now every claim has a source you can open. That habit is half the class.'; $('.heard', st).insertAdjacentHTML('afterend', again('research')); };
    },
    private() {
      st.innerHTML = `<div class="wifi"><button type="button" role="switch" aria-checked="true" aria-label="Wi-Fi"></button><span role="status">Wi-Fi is on. Turn it off.</span></div><p class="you">Summarize my meeting notes in two lines.</p><p class="ans"></p>`;
      const b = $('.wifi button', st), sayS = $('.wifi span', st), ans = $('.ans', st), T = 'Three volunteers confirmed for Saturday. The library offers its back room if it rains.'.split(' ');
      b.onclick = () => { const off = b.getAttribute('aria-checked') === 'true'; b.setAttribute('aria-checked', !off); ts.forEach(clearTimeout); ts = []; if (!off) { sayS.textContent = 'Wi-Fi is on. Turn it off.'; ans.textContent = ''; return; } sayS.textContent = 'Wi-Fi is off. The model still answers, because it lives on the laptop.'; calm ? ans.textContent = T.join(' ') : T.forEach((_, i) => later(500 + i * 110, () => { ans.textContent = T.slice(0, i + 1).join(' '); })); };
    }
  };
  const show = k => { ts.forEach(clearTimeout); ts = []; st.classList.remove('talking'); tabs.forEach(t => { const on = t.dataset.demo === k; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; }); st.setAttribute('aria-labelledby', 'tab-' + k); S[k](); };
  tabs.forEach((t, i) => { t.addEventListener('click', () => show(t.dataset.demo)); t.addEventListener('keydown', e => { const d = {ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1}[e.key]; if (!d) return; e.preventDefault(); const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); show(n.dataset.demo); }); });
  st.addEventListener('click', e => { const b = e.target.closest('[data-again]'); if (b) { show(b.dataset.again); st.focus({preventScroll: true}); } });
  let begun = false; const io = new IntersectionObserver(es => { if (es[0].isIntersecting && !begun) { begun = true; show('agent'); } }, {threshold: .3}); io.observe(st); show('agent');
}
