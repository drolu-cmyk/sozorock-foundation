import {asset, to} from '@/lib/site';

export default function Research() {
  return (<>
    <section className="hero flat navy ask-first">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href={to('home')}>Home</a></li>
            <li aria-current="page">{"Insights & Research"}</li>
          </ol>
        </nav>
        <h1>What do you need to decide?</h1>
        <p>Your premium jumped, your county plan is due, or an attack hit at 2 a.m. See what changed and what to do next, free and with no sign-up.</p>
        <p className="act cta"><a className="btn" href="#archive">View publications</a></p>
      </div>
      <div className="side">
        <a className="newest" href={to('security-review-2')}><img loading="lazy" src={asset('img/a-ssr2.webp')} srcSet={asset('img/a-ssr2-m.webp 800w, img/a-ssr2.webp 1800w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A county hall at night. Its doors are shut, and the entrance is roped off and empty" width="1800" height="1125" /><small>New: SozoRock Security Review, No. 2, December 21, 2026</small><b>Why stopping an AI-driven cyberattack is no longer enough</b></a>
      </div>
    </section>
    <section className="band line " id="policy-to-practice">
      <div className="head">
        <h2>Policy to Practice</h2>
        <p className="lead">Hard public problems, turned into plans you can use.</p>
      </div>
      <div className="now">
        <div className="current">
          <p className="tag"><b>Latest</b></p>
          <a className="tile mist" href={to('health-systems-assurance')}><img src={asset('img/a-hsa.webp')} srcSet={asset('img/a-hsa-m.webp 800w, img/a-hsa.webp 1440w')} sizes="(max-width: 819px) 60vw, 1200px" alt="An arch of nineteen blocks. Six are solid blue, thirteen are clear glass" width="1440" height="1080" loading="lazy" /><span className="tt"><small>Health Systems Assurance Series, Volume 1, 2026. By Dr. Oluwabiyi Adeyemo</small><b>When should we trust digital health?</b><span>Only 6 of 19 AI governance frameworks rest on primary studies. Read it for what to ask before patients depend on a new tool.</span></span></a>
        </div>
        <div className="past">
          <p className="tag"><b>Also in this collection</b></p>
          <ul>
            <li><a href={to('rural-governance')}><img src={asset('img/a-rrg.webp')} srcSet={asset('img/a-rrg-m.webp 800w, img/a-rrg.webp 1440w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1440" height="1080" loading="lazy" /><b>Your county already has the data. Put it to work.</b><span>In Delaware County, staff, budget and need sit in separate files. Read it for a way to plan from all three at once.</span><small>Rethinking Rural Governance, Volume 1, 2025</small></a></li>
            <li><a href={to('rural-equity')}><img src={asset('img/a-rebs.webp')} srcSet={asset('img/a-rebs-m.webp 800w, img/a-rebs.webp 1440w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1440" height="1080" loading="lazy" /><b>Why is care nearby still out of reach?</b><span>A clinic can be ten minutes away and still feel far. Read it for the four parts a county has to link.</span><small>Rural Equity Blueprint, Volume 1, 2025</small></a></li>
          </ul>
        </div>
      </div>
    </section>
    <section className="band line ice" id="outlooks">
      <div className="head">
        <h2>SozoRock Outlook</h2>
        <p className="lead">What the economy means for care, work and trust, and what to do about it.</p>
      </div>
      <div className="now">
        <div className="current">
          <p className="tag"><b>Latest</b></p>
          <a className="tile ice" href={to('outlook')}><img src={asset('img/a-outlook.webp')} srcSet={asset('img/a-outlook-m.webp 800w, img/a-outlook.webp 1620w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A stethoscope whose blue tube runs level, then climbs steeply" width="1440" height="1080" loading="lazy" /><span className="tt"><small>SozoRock Outlook, December 2026. By Dr. Oluwabiyi Adeyemo</small><b>What will health care cost you in 2027?</b><span>Premiums are up 41% in two years, so 2027 budgets need a plan now.</span></span></a>
        </div>
        <div className="past">
          <p className="tag"><b>Previous edition</b></p>
          <ul>
            <li><a href={to('outlook-october')}><img src={asset('img/a-oct.webp')} srcSet={asset('img/a-oct-m.webp 800w, img/a-oct.webp 1530w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1440" height="1080" loading="lazy" /><b>The economy is growing. Is it reaching you?</b><span>Workers at smaller firms pay $2,847 more a year for family coverage. Read it for three tests of who growth leaves out.</span><small>October 2026</small></a></li>
          </ul>
        </div>
      </div>
    </section>
    <section className="band line navy" id="security-reviews">
      <div className="head">
        <h2>SozoRock Security Review</h2>
        <p className="lead">What the latest attack teaches the people who run public services.</p>
      </div>
      <div className="now">
        <div className="current">
          <p className="tag"><b>Latest</b></p>
          <a className="tile navy" href={to('security-review-2')}><img src={asset('img/a-ssr2.webp')} srcSet={asset('img/a-ssr2-m.webp 800w, img/a-ssr2.webp 1800w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A county hall at night. Its doors are shut, and the entrance is roped off and empty" width="1440" height="900" loading="lazy" /><span className="tt"><small>SozoRock Security Review, No. 2, December 21, 2026. By Dr. Oluwabiyi Adeyemo</small><b>Why stopping an AI-driven cyberattack is no longer enough</b><span>The county contained the attack in a weekend. Getting services back took longer.</span></span></a>
        </div>
        <div className="past">
          <p className="tag"><b>Previous edition</b></p>
          <ul>
            <li><a href={to('security-review-1')}><img src={asset('img/a-ssr1.webp')} srcSet={asset('img/a-ssr1-m.webp 800w, img/a-ssr1.webp 1800w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1440" height="1080" loading="lazy" /><b>Attackers now move in hours. Most institutions still plan in weeks.</b><span>After one Microsoft fix, attacks on more than 1,000 organizations began in under a day. Read it for four questions to settle with your team.</span><small>No. 1, December 11, 2026</small></a></li>
          </ul>
        </div>
      </div>
    </section>
    <section className="band" id="archive">
      <div className="head">
        <div>
          <h2>Every edition, newest first.</h2>
          <p className="lead">We began in 2025 with one question: why is care nearby still out of reach? The answers led to the next: how counties plan, when to trust digital health, what care will cost, and how services come back after an attack.</p>
        </div>
        <div className="pick" role="group" aria-label="Show research for">
          <button type="button" data-pick="" aria-pressed="true">Everyone</button>
          <button type="button" data-pick="counties" aria-pressed="false">Counties and agencies</button>
          <button type="button" data-pick="systems" aria-pressed="false">Health systems</button>
          <button type="button" data-pick="community" aria-pressed="false">Community groups</button>
          <button type="button" data-pick="boards" aria-pressed="false">Boards</button>
        </div>
      </div>
      <ol className="archive" id="shelf">
        <li data-who="counties systems boards community"><a href={to('security-review-2')}><time>December 21, 2026</time><span className="what"><b>Why stopping an AI-driven cyberattack is no longer enough</b><small>SozoRock Security Review, No. 2</small></span><span className="shift">The county contained the attack in a weekend. Getting services back took longer.</span></a></li>
        <li data-who="counties systems boards"><a href={to('outlook')}><time>December 2026</time><span className="what"><b>What will health care cost you in 2027?</b><small>SozoRock Outlook, December 2026</small></span><span className="shift">Premiums are up 41% in two years, so 2027 budgets need a plan now.</span></a></li>
        <li data-who="counties systems boards"><a href={to('security-review-1')}><time>December 11, 2026</time><span className="what"><b>Attackers now move in hours. Most institutions still plan in weeks.</b><small>SozoRock Security Review, No. 1</small></span><span className="shift">After one Microsoft fix, attacks on more than 1,000 organizations began in under a day. Read it for four questions to settle with your team.</span></a></li>
        <li data-who="counties systems boards community"><a href={to('outlook-october')}><time>October 2026</time><span className="what"><b>The economy is growing. Is it reaching you?</b><small>SozoRock Outlook, October 2026</small></span><span className="shift">Workers at smaller firms pay $2,847 more a year for family coverage. Read it for three tests of who growth leaves out.</span></a></li>
        <li data-who="systems boards"><a href={to('health-systems-assurance')}><time>2026</time><span className="what"><b>When should we trust digital health?</b><small>Policy to Practice, Health Systems Assurance, Volume 1</small></span><span className="shift">Only 6 of 19 AI governance frameworks rest on primary studies. Read it for what to ask before patients depend on a new tool.</span></a></li>
        <li data-who="counties boards"><a href={to('rural-governance')}><time>2025</time><span className="what"><b>Your county already has the data. Put it to work.</b><small>Policy to Practice, Rethinking Rural Governance, Volume 1</small></span><span className="shift">In Delaware County, staff, budget and need sit in separate files. Read it for a way to plan from all three at once.</span></a></li>
        <li data-who="counties community systems"><a href={to('rural-equity')}><time>2025</time><span className="what"><b>Why is care nearby still out of reach?</b><small>Policy to Practice, Rural Equity Blueprint, Volume 1</small></span><span className="shift">A clinic can be ten minutes away and still feel far. Read it for the four parts a county has to link.</span></a></li>
      </ol>
      <p className="sr" role="status" id="shelf-say" />
      <p className="fine">{"Funding never buys a conclusion. We correct in public and keep the record. "}<a href={to('about', 'standards')}>Our standards</a></p>
    </section>
    <section className="band ice">
      <ul className="tiles two-up tools">
        <li className="h"><a className="tile navy" href={to('shelf-life')}><img src={asset('img/a-lock.webp')} srcSet={asset('img/a-lock-m.webp 800w, img/a-lock.webp 1600w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A glass padlock with a document inside it" width="1440" height="900" loading="lazy" /><span className="tt"><small>Free tool, Interactive tool</small><b>The Shelf-Life Test</b><span>Is your data already exposed? Three answers show where you stand.</span></span></a></li>
        <li className="h"><a className="tile photo" href={to('health-access', 'my-county')}><img src={asset('img/p-land.webp')} srcSet={asset('img/p-land-m.webp 800w, img/p-land.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Farms and hills seen from above" width="1200" height="900" loading="lazy" /><span className="tt"><small>Free data</small><b>Your county, in numbers</b><span>Health data and maps for every county, ready for a grant, a health plan or a board meeting.</span></span></a></li>
      </ul>
    </section>
  </>);
}
