'use client';
import {useEffect} from 'react';
import type {Page} from '@/lib/site';

// Each page is complete as plain HTML. These small scripts bring its tools to life, and a page fetches only the ones it uses.
type Behavior = [needs: string, load: () => Promise<{default?: () => void}>];
const behaviors: Behavior[] = [
  ['#menu', () => import('@/behaviors/menu.js')],
  ['form[data-form]', () => import('@/behaviors/forms.js')],
  ['[data-film]', () => import('@/behaviors/films.js')],
  ['[data-mail]', () => import('@/behaviors/mail.js')],
  ['.ribbon', () => import('@/behaviors/ribbon.js')],
  ['.glance', () => import('@/behaviors/glance.js')],
  ['#shelf', () => import('@/behaviors/shelf.js')],
  ['[data-copy]', () => import('@/behaviors/cite.js')],
  ['.wall', () => import('@/behaviors/wall.js')],
  ['#ny', () => import('@/behaviors/county-map.js')],
  ['.atlas', () => import('@/behaviors/regions.js')],
  ['#lab-stage', () => import('@/behaviors/lab.js')],
  ['[data-way]', () => import('@/behaviors/involved.js')],
  ['#gift', () => import('@/behaviors/gift.js')],
  ['#q-secret', () => import('@/behaviors/shelf-life.js')]
];
let started = false;

export function Behaviors({page}: {page?: Page}) {
  useEffect(() => {
    if (started) return; started = true;
    for (const [needs, load] of behaviors) if (document.querySelector(needs)) load().then(m => m.default?.());
    // The 3D town comes last, once the words and pictures are in.
    if (!document.querySelector('#stage, .scene')) return;
    const town = () => import('@/behaviors/town/index.js');
    const quiet = () => 'requestIdleCallback' in window ? requestIdleCallback(town, {timeout: 2500}) : setTimeout(town, 600);
    if (document.readyState === 'complete') quiet(); else addEventListener('load', quiet, {once: true});
  }, [page]);
  return null;
}
