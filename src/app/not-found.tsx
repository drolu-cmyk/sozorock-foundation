import type {Metadata} from 'next';
import {Shell} from '@/components/Shell';
import {to} from '@/lib/site';

export const metadata: Metadata = {title: 'Page not found | The SozoRock Foundation', robots: {index: false, follow: true}};

export default function NotFound() {
  return (
    <Shell>
      <section className="hero flat ice">
        <div className="say">
          <h1>This page has moved or no longer exists.</h1>
          <p>Try one of these, or use the menu above.</p>
          <p className="act cta"><a className="btn" href={to('work')}>Explore our work</a><a className="txt" href={to('research')}>Read our research</a></p>
        </div>
      </section>
    </Shell>
  );
}
