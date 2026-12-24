import {health, lab, to} from '@/lib/site';
import {groups, href, legal, slug} from '@/lib/nav';
import {Name} from './Name';
import {Social} from './Social';

const away = {rel: 'noopener noreferrer'};

export function Footer() {
  return (
    <footer className="band navy">
      <div className="f-top">
        <div>
          <p className="wordmark">The<b>SozoRock.</b>Foundation</p>
          <p className="stand">We open doors to care, to skills and to a say in AI.</p>
        </div>
        <form id="sub" noValidate data-form="">
          <label htmlFor="sub-email">Get new insights, research and event invitations by email.</label>
          <div className="join1">
            <input id="sub-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="Email address" required />
            <button className="btn">Subscribe</button>
          </div>
          <p className="trap" aria-hidden="true"><label htmlFor="sub-website">Leave this empty</label><input id="sub-website" name="website" tabIndex={-1} autoComplete="off" /></p>
          <p className="said" role="status">Unsubscribe at any time. <a href={to('privacy')}>Privacy Policy</a></p>
        </form>
      </div>
      <div className="groups">
        {groups.map(g => (
          <nav key={g.page} aria-label={`${g.label}, footer`}>
            <div className="fh">
              <a href={to(g.page)}>{g.label}</a>
              <button aria-expanded="false" aria-controls={`f-${slug(g.label)}`} aria-label={`${g.label}, more pages`} />
            </div>
            <div className="fl" id={`f-${slug(g.label)}`}>{g.items.map(i => <a key={i[1]} href={href(i)}><Name>{i[1]}</Name></a>)}</div>
          </nav>
        ))}
      </div>
      <div className="reach">
        <p><a className="btn" href={to('get-involved')}>Get involved</a></p>
        <p><a {...away} href={health}><Name>SozoRock Health website</Name></a><a {...away} href={lab}>SozoRock AI Lab website</a></p>
        <p className="follow"><Social /></p>
        <p><a href={to('contact')}>Contact us</a><span>Albany, NY</span></p>
      </div>
      <div className="base">
        <p>© 2026 The SozoRock Foundation, Inc. A 501(c)(3) public charity, EIN 39-4736725. Contributions are tax deductible.</p>
        <p><Name>SozoRock Health connects people with care. All care is delivered by licensed providers.</Name></p>
        <p>{legal.map(([p, t]) => <a key={p} href={to(p)}>{t}</a>)}</p>
      </div>
    </footer>
  );
}
