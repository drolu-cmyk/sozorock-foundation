import type {ReactNode} from 'react';
import type {Page} from '@/lib/site';
import {Behaviors} from './Behaviors';
import {Footer} from './Footer';
import {Header} from './Header';
import {Symbols} from './Symbols';

// What every page shares. A page brings only its own sections.
export function Shell({page, children}: {page?: Page; children: ReactNode}) {
  return (
    <>
      <Symbols />
      <a className="skip" href="#main">Skip to main content</a>
      <Header page={page} />
      <main id="main" tabIndex={-1}><div data-page={page ?? 'missing'} data-title="">{children}</div></main>
      <Footer />
      <Behaviors page={page} />
    </>
  );
}
