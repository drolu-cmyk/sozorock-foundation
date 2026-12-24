import {asset, to, type Page} from '@/lib/site';
import {groups, href, slug} from '@/lib/nav';
import {Name} from './Name';

export function Header({page}: {page?: Page}) {
  return (
    <header id="top">
      <a className="logo" href={to('home')}><img src={asset('img/mark.svg')} alt="" width="40" height="40" /><span>The <b>SozoRock.</b> Foundation</span></a>
      <button id="menu" aria-expanded="false" aria-controls="nav" aria-label="Menu"><i /><i /><i /></button>
      <nav id="nav" aria-label="Main">
        {groups.map(g => (
          <div key={g.page} className={g.page === page || g.items.some(i => i[0] === page && !i[2]) ? 'drop here' : 'drop'}>
            <a href={to(g.page)} aria-current={g.page === page ? 'page' : undefined}>{g.label}</a>
            <button aria-expanded="false" aria-controls={`d-${slug(g.label)}`} aria-label={`${g.label}, more pages`} />
            <div id={`d-${slug(g.label)}`}>
              {g.items.map(i => <a key={i[1]} href={href(i)} aria-current={i[0] === page && !i[2] ? 'page' : undefined}><Name>{i[1]}</Name></a>)}
            </div>
          </div>
        ))}
        <a className="btn" href={to('get-involved')} aria-current={page === 'get-involved' ? 'page' : undefined}>Get involved</a>
      </nav>
    </header>
  );
}
