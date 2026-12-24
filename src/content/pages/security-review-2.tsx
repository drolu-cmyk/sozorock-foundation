import {asset, to} from '@/lib/site';
import {Film} from '@/components/Film';

export default function SecurityReview2() {
  return (<>
    <section className="split navy tall">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href={to('home')}>Home</a></li>
            <li><a href={to('research')}>{"Insights & Research"}</a></li>
            <li aria-current="page">Security Review No. 2</li>
          </ol>
        </nav>
        <img loading="lazy" className="ssr" src={asset('img/ssr-white.svg')} alt="SozoRock Security Review" width="260" height="86" />
        <h1>Why stopping an AI‑driven cyberattack is no longer enough</h1>
        <p>The county contained the attack in a weekend. Getting services back took longer.</p>
        <p className="act cta"><a className="btn" href={to('security-review-2-full')}>Read the full review</a></p>
        <p className="by">No. 2, December 21, 2026. By Dr. Oluwabiyi Adeyemo. 18-minute read.</p>
      </div>
      <figure>
        <img loading="lazy" src={asset('img/a-ssr2.webp')} srcSet={asset('img/a-ssr2-m.webp 800w, img/a-ssr2.webp 1800w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A county hall at night. Its doors are shut, and the entrance is roped off and empty" width="1800" height="1125" />
        <figcaption><b>The servers came back before the services did.</b>All 20 servers came back in about two days. People still waited for passwords.</figcaption>
      </figure>
    </section>
    <section className="band ice" id="sr2-film">
      <div className="two film-side">
        <div>
          <h2>Watch it unfold.</h2>
          <p className="lead">How one weekend moved from a phone system to every employee’s password.</p>
        </div>
        <Film id="ssr2" title="SozoRock Security Review No. 2" length="2 min 18 sec" />
      </div>
    </section>
    <section className="take">
      <div>
        <h2>Key takeaways</h2>
        <p className="why"><b>Why it matters</b>People need the Clerk’s Office for land records and business names. When its systems stall, a resident waits.</p>
      </div>
      <ul>
        <li><b>Stopping the attack is half the job.</b>{" Getting services back is the other half, and it takes longer."}</li>
        <li><b>One way in reached far.</b>{" A phone system led to 20 of more than 300 servers."}</li>
        <li><b>Recovery lands on people.</b>{" Every employee needed a new password before work could resume."}</li>
        <li><b>The gap is a decision, not a tool.</b>{" Someone must be able to act on a Saturday night."}</li>
      </ul>
    </section>
    <section className="band" id="sr2-day">
      <h2>How the county’s account changed in one Monday.</h2>
      <table className="day">
        <thead><tr><td /><th scope="col">Monday morning</th><th scope="col">Monday afternoon</th></tr></thead>
        <tbody>
          <tr>
            <th scope="row">The cause</th>
            <td data-l="Morning">A cyberattack.</td>
            <td data-l="Afternoon">An AI tool, ARTEX, according to the county executive.</td>
          </tr>
          <tr>
            <th scope="row">The way in</th>
            <td data-l="Morning">Not stated.</td>
            <td data-l="Afternoon">The phone system, then a Clerk’s Office server, then an internal system.</td>
          </tr>
          <tr>
            <th scope="row">The reach</th>
            <td data-l="Morning">Stopped before full compromise.</td>
            <td data-l="Afternoon">20 of more than 300 servers, including finance.</td>
          </tr>
          <tr>
            <th scope="row">The data</th>
            <td data-l="Morning">No ransom.</td>
            <td data-l="Afternoon">Staff credentials accessed. The county assumes data was taken.</td>
          </tr>
          <tr>
            <th scope="row">The service</th>
            <td data-l="Morning">Residents unaffected.</td>
            <td data-l="Afternoon">Four Clerk services down. Every employee needs a new password.</td>
          </tr>
        </tbody>
      </table>
      <p className="fine">Erie County statement, WIVB and WBEN, December 21, 2026. The ARTEX attribution is the county executive’s and has not been independently verified.</p>
    </section>
    <section className="band ">
      <h2>Four beliefs that did not survive the weekend.</h2>
      <ol className="flips">
        <li><h3>Contained means recovered.</h3><p>Servers came back in about two days. People still waited for passwords.</p><p className="do">Measure time to service, not only time to containment.</p></li>
        <li><h3>Outsourcing removes the risk.</h3><p>It moves the risk. Two vendor incidents slowed Long Island payments that same month.</p><p className="do">Put outage terms in every vendor contract.</p></li>
        <li><h3>Trained staff are the front line.</h3><p>This path began in a phone system, at night. Inbox training does not reach it.</p><p className="do">Separate phones from core records.</p></li>
        <li><h3>Resilience is a budget problem.</h3><p>New York already funds much of the technology. The gap is who decides.</p><p className="do">Name one owner with weekend authority.</p></li>
      </ol>
    </section>
    <section className="band ice">
      <h2>Four stages of readiness. No public case has reached the top.</h2>
      <ol className="stairs">
        <li><b>Reactive Exposure</b><p>No owner, no tested plan.</p><small>Suffolk County, 2022. Website down about 5 months.</small></li>
        <li><b>Perimeter-Only Defense</b><p>Your network holds. Your vendor’s does not.</p><small>Long Island vendors, December 2026.</small></li>
        <li className="here"><b>Contained-but-Stalled</b><p>The attack stops. So does the service.</p><small>Southold, 2025. Erie County, December 2026.</small></li>
        <li className="top"><b>Mission-Resilient Governance</b><p>Essential services keep running.</p><small>No public case yet.</small></li>
      </ol>
      <p className="fine">The Public-Sector Cyber Resilience Matrix. Stage placements are the author’s analysis.</p>
    </section>
    <section className="band ">
      <h2>90 days to get ready.</h2>
      <ol className="steps line">
        <li><b>By day 30</b><p>Name one owner with weekend authority. List every system and vendor. Print the contact list.</p></li>
        <li><b>By day 60</b><p>Separate phones from core records. Test backups. Add outage terms to vendor contracts.</p></li>
        <li><b>By day 90</b><p>Rehearse a full password reset. Run key services by hand. Practice a Saturday attack.</p></li>
      </ol>
    </section>
    <section className="band navy" id="sr2-questions">
      <h2>It is 2 a.m. on Saturday.</h2>
      <ol className="ask">
        <li>Who makes the first decision?</li>
        <li>Who steps in if they cannot?</li>
        <li>How does everyone else find out?</li>
        <li>If every employee needs a new password on Monday, how long do services stall?</li>
        <li>What stops an intruder in the phones from reaching your core records?</li>
      </ol>
      <p className="fine">The first three questions come from UnReady to Lead: How America’s Leaders Are Built (2025), page 32.</p>
    </section>
    <section className="band blue">
      <div className="two">
        <div>
          <h2>Practice it before it happens.</h2>
          <p className="act"><a className="btn" href={to('contact')}>Request a session</a></p>
        </div>
        <dl className="rows down">
          <div>
            <dt>90-Day Cyber Readiness Diagnostic</dt>
            <dd>A one-page executive scorecard for your county, agency or board.</dd>
          </div>
          <div>
            <dt>Weekend-Attack Tabletop Briefing</dt>
            <dd>A confidential 90-minute simulation for cabinets and boards.</dd>
          </div>
          <div>
            <dt>UnReady to Lead cohorts</dt>
            <dd>Leadership readiness workshops for executive teams.</dd>
          </div>
        </dl>
      </div>
    </section>
    <section className="band more">
      <h2>Read next.</h2>
      <ul className="tiles two-up">
        <li className="h"><a className="tile navy" href={to('security-review-1')}><img src={asset('img/a-ssr1.webp')} srcSet={asset('img/a-ssr1-m.webp 800w, img/a-ssr1.webp 1800w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Red dominoes falling fast toward blue ones. A gap protects the last few" width="1440" height="900" loading="lazy" /><span className="tt"><small>SozoRock Security Review, No. 1, December 11, 2026. By Dr. Oluwabiyi Adeyemo</small><b>Attackers now move in hours. Most institutions still plan in weeks.</b><span>After one Microsoft fix, attacks on more than 1,000 organizations began in under a day. Read it for four questions to settle with your team.</span></span></a></li>
        <li className="h"><a className="tile mist" href={to('health-systems-assurance')}><img src={asset('img/a-hsa.webp')} srcSet={asset('img/a-hsa-m.webp 800w, img/a-hsa.webp 1440w')} sizes="(max-width: 819px) 60vw, 1200px" alt="An arch of nineteen blocks. Six are solid blue, thirteen are clear glass" width="1440" height="1080" loading="lazy" /><span className="tt"><small>Health Systems Assurance Series, Volume 1, 2026. By Dr. Oluwabiyi Adeyemo</small><b>When should we trust digital health?</b><span>Only 6 of 19 AI governance frameworks rest on primary studies. Read it for what to ask before patients depend on a new tool.</span></span></a></li>
      </ul>
    </section>
  </>);
}
