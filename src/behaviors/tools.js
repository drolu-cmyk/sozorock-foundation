// Small helpers every behavior shares.
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const press = (all, one) => all.forEach(b => b.setAttribute('aria-pressed', b === one));
// Pictures asked for by script.
export const file = path => '/' + path;
